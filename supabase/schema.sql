-- Citizen Codex (https://citizencodex.github.io/) — Production Supabase Schema
-- Database & Security Setup (Round 2 Hardened)
-- Project URL: https://umkpeexkgwwnpteifyxp.supabase.co
--
-- Security & Integrity Summary:
--   - RLS enabled on all 16 public tables; zero demo/example bypasses.
--   - All SECURITY DEFINER functions set search_path = '' and explicitly REVOKE ALL
--     from public, anon, authenticated before granting minimal EXECUTE privileges.
--   - join_group() returns JSON errors instead of raising, so failed join_attempts commit
--     and the 5-failures / 15-minute lockout is enforced.
--   - group_projects enforces membership in WITH CHECK + BEFORE UPDATE trigger locking
--     group_id and created_by against cross-group hijacking.
--   - Invite codes are SHA-256 hashed at rest with 7-day expiry (owner-only via RPC);
--     share_tokens have 30-day expiry + revoked_at support.
--   - project_items enforces same-project parent_item_id FK and restricts INSERT/UPDATE/DELETE
--     to private.can_manage_project(); project_contributions enforces composite (item_id, project_id)
--     FK and current-member checks on all writes/deletes.
--   - Private profiles never leak email-derived display names ('Citizen' default + masked in RPCs).
--   - profiles.revision is protected by a BEFORE UPDATE trigger (only save_user_state / import_local_data).
--   - Realtime enabled exclusively for the 5 group-project tables.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

-- ── Profiles & Optimistic Concurrency State ──────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Citizen' check (char_length(display_name) <= 32),
  home_base text not null default '' check (char_length(home_base) <= 40),
  main_system text not null default '' check (main_system in ('', 'Stanton', 'Pyro', 'Nyx')),
  loops text[] not null default '{}',
  privacy text not null default 'private' check (privacy in ('private', 'group', 'public')),
  revision integer not null default 1 check (revision >= 1),
  rsi_handle text default null check (rsi_handle is null or rsi_handle ~ '^[A-Za-z0-9_-]{3,60}$'),
  rsi_org_name text default null check (rsi_org_name is null or char_length(rsi_org_name) <= 120),
  rsi_org_sid text default null check (rsi_org_sid is null or rsi_org_sid ~ '^[A-Za-z0-9_-]{1,20}$'),
  rsi_avatar_url text default null check (rsi_avatar_url is null or (char_length(rsi_avatar_url) <= 300 and rsi_avatar_url ~ '^https://(cdn\.)?robertsspaceindustries\.com/')),
  rsi_verified_at timestamptz default null,
  updated_at timestamptz not null default now()
);

-- Idempotent RSI column additions for existing databases
alter table public.profiles add column if not exists rsi_handle text default null;
alter table public.profiles add column if not exists rsi_org_name text default null;
alter table public.profiles add column if not exists rsi_org_sid text default null;
alter table public.profiles add column if not exists rsi_avatar_url text default null;
alter table public.profiles add column if not exists rsi_verified_at timestamptz default null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_rsi_handle_fmt' and conrelid = 'public.profiles'::regclass) then
    alter table public.profiles add constraint profiles_rsi_handle_fmt check (rsi_handle is null or rsi_handle ~ '^[A-Za-z0-9_-]{3,60}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_rsi_org_name_len' and conrelid = 'public.profiles'::regclass) then
    alter table public.profiles add constraint profiles_rsi_org_name_len check (rsi_org_name is null or char_length(rsi_org_name) <= 120);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_rsi_org_sid_fmt' and conrelid = 'public.profiles'::regclass) then
    alter table public.profiles add constraint profiles_rsi_org_sid_fmt check (rsi_org_sid is null or rsi_org_sid ~ '^[A-Za-z0-9_-]{1,20}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_rsi_avatar_url_fmt' and conrelid = 'public.profiles'::regclass) then
    alter table public.profiles add constraint profiles_rsi_avatar_url_fmt check (rsi_avatar_url is null or (char_length(rsi_avatar_url) <= 300 and rsi_avatar_url ~ '^https://(cdn\.)?robertsspaceindustries\.com/'));
  end if;
end;
$$;

-- One verified RSI handle per account, and one account per verified RSI handle (case-insensitive)
create unique index if not exists idx_profiles_rsi_handle_unique
  on public.profiles (lower(rsi_handle))
  where rsi_handle is not null;

create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  default_system text not null default 'All',
  density text not null default 'comfortable' check (density in ('comfortable', 'compact')),
  units text not null default 'metric' check (units in ('metric', 'imperial')),
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.fleet_ships (
  user_id uuid not null references auth.users(id) on delete cascade,
  ship_id text not null check (char_length(ship_id) between 1 and 80),
  note text not null default '' check (char_length(note) <= 500),
  primary key (user_id, ship_id)
);

create table if not exists public.list_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 120),
  name text not null check (char_length(name) between 1 and 160),
  category text not null default '',
  have numeric not null default 0 check (have >= 0),
  need numeric not null default 1 check (need >= 1),
  primary key (user_id, item_id)
);

create table if not exists public.erkul_builds (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  ship_id text not null default '' check (char_length(ship_id) <= 80),
  url text not null check (url ~ '^https://(www\.)?erkul\.games/'),
  created_at timestamptz not null default now()
);

create table if not exists public.planner_queue (
  user_id uuid not null references auth.users(id) on delete cascade,
  recipe_id text not null,
  qty integer not null default 1 check (qty >= 1 and qty <= 999),
  primary key (user_id, recipe_id)
);

create table if not exists public.wikelo_goals (
  user_id uuid not null references auth.users(id) on delete cascade,
  trade_id text not null,
  primary key (user_id, trade_id)
);

-- ── Share Tokens (hashed at rest, expiring, revocable) ───────────────────────
create table if not exists public.share_tokens (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('fleet', 'profile')),
  token_hash text not null unique,
  expires_at timestamptz not null default (now() + interval '30 days'),
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (owner_id, kind)
);

-- ── Groups, Members & Join Rate Limit ────────────────────────────────────────
-- Invite codes are stored only as SHA-256 hashes with a 7-day expiry.
-- Raw invite codes are returned once to the group owner on create_group() / regenerate_invite_code().
create table if not exists public.groups (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 48),
  invite_code_hash text not null unique,
  invite_expires_at timestamptz not null default (now() + interval '7 days'),
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.group_members (
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id),
  unique (user_id)
);

create table if not exists public.join_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  attempted_at timestamptz not null default now(),
  succeeded boolean not null default false
);
create index if not exists idx_join_attempts_user_time on public.join_attempts (user_id, attempted_at desc);

-- ── RSI Handle Verification (service_role only; zero client access) ──────────
create table if not exists public.rsi_verification_challenges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  rsi_handle text not null check (rsi_handle ~ '^[A-Za-z0-9_-]{3,60}$'),
  code_hash text not null check (code_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at timestamptz default null
);
create index if not exists idx_rsi_challenges_user_created
  on public.rsi_verification_challenges (user_id, created_at desc);

create table if not exists public.rsi_verification_events (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  action text not null check (action in ('start', 'check', 'unlink')),
  created_at timestamptz not null default now()
);
create index if not exists idx_rsi_events_user_action_time
  on public.rsi_verification_events (user_id, action, created_at desc);

-- ── Group Projects, Items, Contributions & Claims ────────────────────────────
create table if not exists public.group_projects (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  source_type text not null default 'custom' check (source_type in ('wikelo', 'crafting', 'custom', 'list')),
  source_id text,
  quantity integer not null default 1 check (quantity >= 1),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_items (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  project_id uuid not null references public.group_projects(id) on delete cascade,
  parent_item_id uuid,
  name text not null check (char_length(name) between 1 and 160),
  unit text not null default '×',
  required numeric not null check (required > 0),
  min_quality integer not null default 0,
  note text not null default '' check (char_length(note) <= 200),
  sort_order integer not null default 0,
  unique (id, project_id),
  foreign key (parent_item_id, project_id) references public.project_items(id, project_id) on delete cascade
);

create table if not exists public.project_contributions (
  project_id uuid not null references public.group_projects(id) on delete cascade,
  item_id uuid not null,
  member_id uuid not null references auth.users(id) on delete cascade,
  amount numeric not null default 0 check (amount >= 0),
  updated_at timestamptz not null default now(),
  primary key (item_id, member_id),
  foreign key (item_id, project_id) references public.project_items(id, project_id) on delete cascade
);

create table if not exists public.project_claims (
  item_id uuid not null references public.project_items(id) on delete cascade,
  member_id uuid not null references auth.users(id) on delete cascade,
  claimed_at timestamptz not null default now(),
  primary key (item_id, member_id)
);

create table if not exists public.project_activity (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  project_id uuid not null references public.group_projects(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  text text not null check (char_length(text) <= 240),
  created_at timestamptz not null default now()
);

-- ── Private Security Helpers & Integrity Triggers ────────────────────────────
create or replace function private.sha256_hex(raw text) returns text
language sql immutable strict set search_path = '' as $$
  select pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(raw, 'UTF8')), 'hex');
$$;
revoke all on function private.sha256_hex(text) from public, anon, authenticated;

create or replace function private.gen_invite_code() returns text
language plpgsql volatile set search_path = '' as $$
declare
  abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  h bytea := pg_catalog.sha256(pg_catalog.convert_to(pg_catalog.gen_random_uuid()::text || pg_catalog.gen_random_uuid()::text, 'UTF8'));
  out_code text := '';
  i integer;
begin
  for i in 0..11 loop
    if i > 0 and i % 4 = 0 then
      out_code := out_code || '-';
    end if;
    out_code := out_code || pg_catalog.substr(abc, (pg_catalog.get_byte(h, i) % 32) + 1, 1);
  end loop;
  return out_code;
end;
$$;
revoke all on function private.gen_invite_code() from public, anon, authenticated;

create or replace function private.gen_share_token() returns text
language plpgsql volatile set search_path = '' as $$
declare
  abc text := 'abcdefghjkmnpqrstuvwxyz23456789';
  h bytea := pg_catalog.sha256(pg_catalog.convert_to(pg_catalog.gen_random_uuid()::text || pg_catalog.gen_random_uuid()::text, 'UTF8'));
  out_tok text := '';
  i integer;
begin
  for i in 0..23 loop
    out_tok := out_tok || pg_catalog.substr(abc, (pg_catalog.get_byte(h, i) % 31) + 1, 1);
  end loop;
  return out_tok;
end;
$$;
revoke all on function private.gen_share_token() from public, anon, authenticated;

create or replace function private.is_member(gid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.group_members gm
    where gm.group_id = gid and gm.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_member(uuid) from public, anon, authenticated;
grant execute on function private.is_member(uuid) to authenticated;

create or replace function private.can_manage_project(pid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.group_projects gp
    join public.groups g on g.id = gp.group_id
    where gp.id = pid
      and private.is_member(gp.group_id)
      and (gp.created_by = (select auth.uid()) or g.owner_id = (select auth.uid()))
  );
$$;
revoke all on function private.can_manage_project(uuid) from public, anon, authenticated;
grant execute on function private.can_manage_project(uuid) to authenticated;

-- Prevent direct client edits to profiles.revision outside save_user_state() / import_local_data()
create or replace function private.guard_profile_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if (
      new.rsi_handle is not null or
      new.rsi_org_name is not null or
      new.rsi_org_sid is not null or
      new.rsi_avatar_url is not null or
      new.rsi_verified_at is not null
    ) and current_user not in ('service_role', 'postgres', 'supabase_admin') then
      raise exception 'RSI verification fields can only be set by the verification service.';
    end if;
    return new;
  end if;

  if new.revision is distinct from old.revision
     and pg_catalog.current_setting('citizen_codex.allow_revision_update', true) is distinct from 'on' then
    raise exception 'Direct revision modification is not allowed. Use save_user_state().';
  end if;
  if (
    new.rsi_handle is distinct from old.rsi_handle or
    new.rsi_org_name is distinct from old.rsi_org_name or
    new.rsi_org_sid is distinct from old.rsi_org_sid or
    new.rsi_avatar_url is distinct from old.rsi_avatar_url or
    new.rsi_verified_at is distinct from old.rsi_verified_at
  ) and current_user not in ('service_role', 'postgres', 'supabase_admin') then
    raise exception 'RSI verification fields can only be modified by the verification service.';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_profile_revision() from public, anon, authenticated;

drop trigger if exists trg_profiles_guard_revision on public.profiles;
create trigger trg_profiles_guard_revision
  before insert or update on public.profiles
  for each row execute function private.guard_profile_revision();

-- Prevent cross-group project hijacking or ownership tampering on group_projects
create or replace function private.guard_group_project_immutable() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.group_id is distinct from old.group_id then
    raise exception 'group_id is immutable on group_projects.';
  end if;
  if new.created_by is distinct from old.created_by then
    -- Only exception: account deletion may clear (never reassign) the creator.
    -- The flag is transaction-local and set only inside public.delete_account().
    if not (new.created_by is null
            and coalesce(pg_catalog.current_setting('citizen_codex.allow_project_cleanup', true), '') = 'on') then
      raise exception 'created_by is immutable on group_projects.';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function private.guard_group_project_immutable() from public, anon, authenticated;

drop trigger if exists trg_group_projects_immutable on public.group_projects;
create trigger trg_group_projects_immutable
  before update on public.group_projects
  for each row execute function private.guard_group_project_immutable();

-- ── Enable RLS on All 16 Tables ──────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.fleet_ships enable row level security;
alter table public.list_items enable row level security;
alter table public.erkul_builds enable row level security;
alter table public.planner_queue enable row level security;
alter table public.wikelo_goals enable row level security;
alter table public.share_tokens enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.join_attempts enable row level security;
alter table public.rsi_verification_challenges enable row level security;
alter table public.rsi_verification_events enable row level security;
alter table public.group_projects enable row level security;
alter table public.project_items enable row level security;
alter table public.project_contributions enable row level security;
alter table public.project_claims enable row level security;
alter table public.project_activity enable row level security;

-- Personal tables: strict owner-only access
drop policy if exists "profiles_own" on public.profiles;
create policy "profiles_own" on public.profiles for all
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists "user_settings_own" on public.user_settings;
create policy "user_settings_own" on public.user_settings for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "fleet_ships_own" on public.fleet_ships;
create policy "fleet_ships_own" on public.fleet_ships for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "list_items_own" on public.list_items;
create policy "list_items_own" on public.list_items for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "erkul_builds_own" on public.erkul_builds;
create policy "erkul_builds_own" on public.erkul_builds for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "planner_queue_own" on public.planner_queue;
create policy "planner_queue_own" on public.planner_queue for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "wikelo_goals_own" on public.wikelo_goals;
create policy "wikelo_goals_own" on public.wikelo_goals for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "share_tokens_own" on public.share_tokens;
create policy "share_tokens_own" on public.share_tokens for all
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

-- Groups & members: read only own group; all INSERT/UPDATE/DELETE denied by RLS (RPC-only)
drop policy if exists "groups_member_select" on public.groups;
create policy "groups_member_select" on public.groups for select
  using (private.is_member(id));

drop policy if exists "group_members_member_select" on public.group_members;
create policy "group_members_member_select" on public.group_members for select
  using (private.is_member(group_id));

-- join_attempts: zero client policies (RPC-only via SECURITY DEFINER join_group)

-- Group projects: members read/insert; ONLY creator or group owner can UPDATE/DELETE;
-- WITH CHECK validates membership on NEW.group_id + trigger locks group_id & created_by.
drop policy if exists "gp_select" on public.group_projects;
create policy "gp_select" on public.group_projects for select
  using (private.is_member(group_id));

drop policy if exists "gp_insert" on public.group_projects;
create policy "gp_insert" on public.group_projects for insert
  with check (private.is_member(group_id) and created_by = (select auth.uid()));

drop policy if exists "gp_update" on public.group_projects;
create policy "gp_update" on public.group_projects for update
  using (private.can_manage_project(id))
  with check (private.is_member(group_id) and private.can_manage_project(id));

drop policy if exists "gp_delete" on public.group_projects;
create policy "gp_delete" on public.group_projects for delete
  using (private.can_manage_project(id));

-- Project items: members read; ONLY can_manage_project can INSERT, UPDATE, or DELETE
drop policy if exists "pi_select" on public.project_items;
create policy "pi_select" on public.project_items for select using (
  exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
);

drop policy if exists "pi_insert" on public.project_items;
create policy "pi_insert" on public.project_items for insert with check (
  private.can_manage_project(project_id)
);

drop policy if exists "pi_update" on public.project_items;
create policy "pi_update" on public.project_items for update
  using (private.can_manage_project(project_id))
  with check (private.can_manage_project(project_id));

drop policy if exists "pi_delete" on public.project_items;
create policy "pi_delete" on public.project_items for delete
  using (private.can_manage_project(project_id));

-- Contributions: members read; ONLY current group members may write/update/delete their own row
drop policy if exists "pc_select" on public.project_contributions;
create policy "pc_select" on public.project_contributions for select using (
  exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
);

drop policy if exists "pc_own_write" on public.project_contributions;
create policy "pc_own_write" on public.project_contributions for all
  using (
    member_id = (select auth.uid())
    and exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
  )
  with check (
    member_id = (select auth.uid())
    and exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
  );

-- Claims: members read; ONLY current group members may write/delete their own claim
drop policy if exists "pcl_select" on public.project_claims;
create policy "pcl_select" on public.project_claims for select using (
  exists (
    select 1 from public.project_items pi
    join public.group_projects gp on gp.id = pi.project_id
    where pi.id = item_id and private.is_member(gp.group_id)
  )
);

drop policy if exists "pcl_own_write" on public.project_claims;
create policy "pcl_own_write" on public.project_claims for all
  using (
    member_id = (select auth.uid())
    and exists (
      select 1 from public.project_items pi
      join public.group_projects gp on gp.id = pi.project_id
      where pi.id = item_id and private.is_member(gp.group_id)
    )
  )
  with check (
    member_id = (select auth.uid())
    and exists (
      select 1 from public.project_items pi
      join public.group_projects gp on gp.id = pi.project_id
      where pi.id = item_id and private.is_member(gp.group_id)
    )
  );

-- Activity: members read & insert own actor_id
drop policy if exists "pa_select" on public.project_activity;
create policy "pa_select" on public.project_activity for select using (
  exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
);

drop policy if exists "pa_insert" on public.project_activity;
create policy "pa_insert" on public.project_activity for insert with check (
  actor_id = (select auth.uid())
  and exists (select 1 from public.group_projects gp where gp.id = project_id and private.is_member(gp.group_id))
);

-- ── Group Lifecycle RPCs ─────────────────────────────────────────────────────

create or replace function public.create_group(p_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  clean_name text;
  raw_code text;
  code_hash text;
  new_gid uuid;
  exp_at timestamptz := now() + interval '7 days';
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if exists (select 1 from public.group_members where user_id = uid) then
    raise exception 'Leave your current group first.';
  end if;

  clean_name := pg_catalog.left(coalesce(nullif(pg_catalog.btrim(p_name), ''), 'My Group'), 48);
  raw_code := private.gen_invite_code();
  code_hash := private.sha256_hex(pg_catalog.upper(raw_code));

  insert into public.groups (name, invite_code_hash, invite_expires_at, owner_id)
  values (clean_name, code_hash, exp_at, uid)
  returning id into new_gid;

  insert into public.group_members (group_id, user_id) values (new_gid, uid);

  return jsonb_build_object(
    'id', new_gid,
    'name', clean_name,
    'code', raw_code,
    'ownerId', uid,
    'inviteExpiresAt', exp_at
  );
end;
$$;
revoke all on function public.create_group(text) from public, anon, authenticated;
grant execute on function public.create_group(text) to authenticated;

-- Rate-limited join_group RPC (max 5 failures per 15 min).
-- Returns JSON { ok: false, error: ... } instead of raising so failed join_attempts commit!
create or replace function public.join_group(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  fail_count integer;
  clean_code text := pg_catalog.upper(pg_catalog.btrim(coalesce(p_code, '')));
  code_hash text;
  target_gid uuid;
  target_name text;
begin
  if uid is null then
    return jsonb_build_object('ok', false, 'error', 'Authentication required.');
  end if;

  if exists (select 1 from public.group_members where user_id = uid) then
    return jsonb_build_object('ok', false, 'error', 'Leave your current group first.');
  end if;

  select count(*) into fail_count
  from public.join_attempts
  where user_id = uid and not succeeded and attempted_at > now() - interval '15 minutes';

  if fail_count >= 5 then
    return jsonb_build_object(
      'ok', false,
      'rateLimited', true,
      'error', 'Too many failed join attempts (5 per 15 minutes). Please wait and try again.'
    );
  end if;

  code_hash := private.sha256_hex(clean_code);

  select id, name into target_gid, target_name
  from public.groups
  where invite_code_hash = code_hash
    and invite_expires_at > now()
  limit 1;

  if target_gid is null then
    insert into public.join_attempts (user_id, succeeded) values (uid, false);
    return jsonb_build_object('ok', false, 'error', 'Group code not found or expired.');
  end if;

  insert into public.join_attempts (user_id, succeeded) values (uid, true);
  insert into public.group_members (group_id, user_id) values (target_gid, uid);

  return jsonb_build_object('ok', true, 'groupId', target_gid, 'name', target_name);
end;
$$;
revoke all on function public.join_group(text) from public, anon, authenticated;
grant execute on function public.join_group(text) to authenticated;

create or replace function public.leave_group() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  gid uuid;
  cur_owner uuid;
  next_owner uuid;
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select gm.group_id, g.owner_id into gid, cur_owner
  from public.group_members gm
  join public.groups g on g.id = gm.group_id
  where gm.user_id = uid
  limit 1;

  if gid is null then
    return jsonb_build_object('ok', true, 'left', false);
  end if;

  delete from public.project_claims pc
  using public.project_items pi, public.group_projects gp
  where pc.item_id = pi.id and pi.project_id = gp.id
    and gp.group_id = gid and pc.member_id = uid;

  delete from public.group_members where group_id = gid and user_id = uid;

  select user_id into next_owner
  from public.group_members
  where group_id = gid
  order by joined_at asc
  limit 1;

  if next_owner is null then
    delete from public.groups where id = gid;
  elsif cur_owner = uid then
    update public.groups set owner_id = next_owner where id = gid;
  end if;

  return jsonb_build_object('ok', true, 'left', true);
end;
$$;
revoke all on function public.leave_group() from public, anon, authenticated;
grant execute on function public.leave_group() to authenticated;

create or replace function public.regenerate_invite_code() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  gid uuid;
  raw_code text;
  code_hash text;
  exp_at timestamptz := now() + interval '7 days';
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select id into gid from public.groups where owner_id = uid limit 1;
  if gid is null then
    raise exception 'Only the group owner can regenerate the invite code.';
  end if;

  raw_code := private.gen_invite_code();
  code_hash := private.sha256_hex(pg_catalog.upper(raw_code));

  update public.groups
  set invite_code_hash = code_hash, invite_expires_at = exp_at
  where id = gid;

  return jsonb_build_object('ok', true, 'code', raw_code, 'inviteExpiresAt', exp_at);
end;
$$;
revoke all on function public.regenerate_invite_code() from public, anon, authenticated;
grant execute on function public.regenerate_invite_code() to authenticated;

create or replace function public.get_group() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  g_row record;
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select g.id, g.name, g.owner_id, g.invite_expires_at into g_row
  from public.group_members gm
  join public.groups g on g.id = gm.group_id
  where gm.user_id = uid
  limit 1;

  if g_row.id is null then return null; end if;

  return jsonb_build_object(
    'id', g_row.id,
    'name', g_row.name,
    'ownerId', g_row.owner_id,
    'isOwner', (g_row.owner_id = uid),
    'inviteExpiresAt', g_row.invite_expires_at,
    'code', null,
    'members', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', gm.user_id,
        'name', case
          when pr.privacy = 'private' and gm.user_id <> uid then 'Private member'
          else coalesce(nullif(pr.display_name, ''), 'Citizen')
        end,
        'example', false,
        'avatarUrl', null,
        'hidden', (pr.privacy = 'private'),
        'ships', case
          when pr.privacy = 'private' then '[]'::jsonb
          else coalesce((select jsonb_agg(fs.ship_id order by fs.ship_id) from public.fleet_ships fs where fs.user_id = gm.user_id), '[]'::jsonb)
        end,
        'rsiHandle', case
          when pr.privacy = 'private' and gm.user_id <> uid then null
          else pr.rsi_handle
        end,
        'rsiOrgName', case
          when pr.privacy = 'private' and gm.user_id <> uid then null
          else pr.rsi_org_name
        end,
        'rsiOrgSid', case
          when pr.privacy = 'private' and gm.user_id <> uid then null
          else pr.rsi_org_sid
        end
      ) order by gm.joined_at asc)
      from public.group_members gm
      left join public.profiles pr on pr.id = gm.user_id
      where gm.group_id = g_row.id
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.get_group() from public, anon, authenticated;
grant execute on function public.get_group() to authenticated;

-- ── Group Projects Reader RPC ────────────────────────────────────────────────
create or replace function public.get_projects() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  gid uuid;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  select group_id into gid from public.group_members where user_id = uid limit 1;
  if gid is null then return '[]'::jsonb; end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', gp.id,
      'groupId', gp.group_id,
      'name', gp.title,
      'title', gp.title,
      'type', gp.source_type,
      'sourceType', gp.source_type,
      'sourceId', gp.source_id,
      'quantity', gp.quantity,
      'createdBy', gp.created_by,
      'createdAt', gp.created_at,
      'members', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', gm.user_id,
          'name', case
            when pr.privacy = 'private' and gm.user_id <> uid then 'Private member'
            else coalesce(nullif(pr.display_name, ''), 'Citizen')
          end
        ))
        from public.group_members gm
        left join public.profiles pr on pr.id = gm.user_id
        where gm.group_id = gid
      ), '[]'::jsonb),
      'items', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', pi.id, 'parentId', pi.parent_item_id, 'parentItemId', pi.parent_item_id, 'name', pi.name,
          'unit', pi.unit, 'required', pi.required, 'minQuality', pi.min_quality, 'note', pi.note,
          'position', pi.sort_order,
          'claims', coalesce((select jsonb_agg(cl.member_id) from public.project_claims cl where cl.item_id = pi.id), '[]'::jsonb)
        ) order by pi.sort_order, pi.name)
        from public.project_items pi where pi.project_id = gp.id
      ), '[]'::jsonb),
      'contributions', coalesce((
        select jsonb_agg(jsonb_build_object(
          'itemId', pc.item_id, 'memberId', pc.member_id, 'amount', pc.amount, 'updatedAt', pc.updated_at
        ))
        from public.project_contributions pc where pc.project_id = gp.id
      ), '[]'::jsonb),
      'activity', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', pa.id, 'actorId', pa.actor_id, 'text', pa.text, 'at', pa.created_at
        ) order by pa.created_at desc)
        from (
          select id, actor_id, text, created_at
          from public.project_activity
          where project_id = gp.id
          order by created_at desc
          limit 50
        ) pa
      ), '[]'::jsonb)
    ) order by gp.created_at desc)
    from public.group_projects gp where gp.group_id = gid
  ), '[]'::jsonb);
end;
$$;
revoke all on function public.get_projects() from public, anon, authenticated;
grant execute on function public.get_projects() to authenticated;

-- ── Share Link RPCs (hashed, expiring, revocable) ────────────────────────────

create or replace function public.create_share(p_kind text, p_regenerate boolean default false, p_ttl_days integer default 30) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  clean_kind text := case when p_kind = 'fleet' then 'fleet' else 'profile' end;
  ttl integer := greatest(1, least(coalesce(p_ttl_days, 30), 365));
  priv text;
  existing record;
  raw_tok text;
  tok_hash text;
  exp_at timestamptz;
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select privacy into priv from public.profiles where id = uid;
  if priv is null or priv = 'private' then
    return null;
  end if;

  select id, expires_at, revoked_at into existing
  from public.share_tokens
  where owner_id = uid and kind = clean_kind;

  if existing.id is not null and not coalesce(p_regenerate, false)
     and existing.revoked_at is null and existing.expires_at > now() then
    return jsonb_build_object(
      'token', null,
      'hasToken', true,
      'shown', true,
      'kind', clean_kind,
      'expiresAt', existing.expires_at
    );
  end if;

  raw_tok := private.gen_share_token();
  tok_hash := private.sha256_hex(raw_tok);
  exp_at := now() + pg_catalog.make_interval(days => ttl);

  insert into public.share_tokens (owner_id, kind, token_hash, expires_at, revoked_at, created_at)
  values (uid, clean_kind, tok_hash, exp_at, null, now())
  on conflict (owner_id, kind) do update
    set token_hash = excluded.token_hash,
        expires_at = excluded.expires_at,
        revoked_at = null,
        created_at = now();

  return jsonb_build_object(
    'token', raw_tok,
    'hasToken', true,
    'justCreated', true,
    'regenerated', coalesce(p_regenerate, false),
    'kind', clean_kind,
    'expiresAt', exp_at
  );
end;
$$;
revoke all on function public.create_share(text, boolean, integer) from public, anon, authenticated;
grant execute on function public.create_share(text, boolean, integer) to authenticated;

-- Publicly resolvable share link reader (grants anon + authenticated; enforces privacy/expiry/revocation)
create or replace function public.get_share(p_token text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  tok_hash text := private.sha256_hex(pg_catalog.btrim(coalesce(p_token, '')));
  st record;
  pr record;
  is_owner boolean;
  same_group boolean;
  ships_json jsonb;
  out_json jsonb;
begin
  select id, owner_id, kind, expires_at, revoked_at into st
  from public.share_tokens
  where token_hash = tok_hash;

  if st.id is null or st.revoked_at is not null or st.expires_at <= now() then
    raise exception 'This shared link is unavailable or has been revoked.';
  end if;

  select display_name, home_base, main_system, loops, privacy,
         rsi_handle, rsi_org_name, rsi_org_sid, rsi_verified_at into pr
  from public.profiles
  where id = st.owner_id;

  if pr.privacy is null then
    raise exception 'This shared link is unavailable or has been revoked.';
  end if;

  is_owner := (uid is not null and uid = st.owner_id);
  same_group := (uid is not null and exists (
    select 1
    from public.group_members a
    join public.group_members b on a.group_id = b.group_id
    where a.user_id = st.owner_id and b.user_id = uid
  ));

  if not is_owner and pr.privacy <> 'public' and not (pr.privacy = 'group' and same_group) then
    raise exception 'This shared content is not available to you.';
  end if;

  select coalesce(jsonb_agg(ship_id order by ship_id), '[]'::jsonb) into ships_json
  from public.fleet_ships
  where user_id = st.owner_id;

  out_json := jsonb_build_object(
    'kind', st.kind,
    'privacy', pr.privacy,
    'name', coalesce(nullif(pr.display_name, ''), 'Citizen'),
    'ships', ships_json
  );

  if st.kind = 'profile' then
    out_json := out_json || jsonb_build_object(
      'avatarUrl', null,
      'homeBase', pr.home_base,
      'mainSystem', pr.main_system,
      'loops', to_jsonb(pr.loops),
      'rsiHandle', case when pr.privacy = 'private' and not is_owner then null else pr.rsi_handle end,
      'rsiOrgName', case when pr.privacy = 'private' and not is_owner then null else pr.rsi_org_name end,
      'rsiOrgSid', case when pr.privacy = 'private' and not is_owner then null else pr.rsi_org_sid end,
      'rsiVerifiedAt', case when pr.privacy = 'private' and not is_owner then null else pr.rsi_verified_at end
    );
  end if;

  return out_json;
end;
$$;
revoke all on function public.get_share(text) from public, anon, authenticated;
grant execute on function public.get_share(text) to anon, authenticated;

create or replace function public.revoke_share(p_kind text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  cnt integer;
begin
  if uid is null then raise exception 'Authentication required'; end if;

  update public.share_tokens
  set revoked_at = now()
  where owner_id = uid
    and revoked_at is null
    and (p_kind is null or kind = p_kind);

  get diagnostics cnt = row_count;
  return jsonb_build_object('ok', true, 'revokedCount', cnt);
end;
$$;
revoke all on function public.revoke_share(text) from public, anon, authenticated;
grant execute on function public.revoke_share(text) to authenticated;

-- ── Optimistic Concurrency Save, Local Import & Account Deletion RPCs ────────

create or replace function public.save_user_state(p_payload jsonb, p_expected_revision integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  next_rev integer;
  prof jsonb := coalesce(p_payload -> 'profile', '{}'::jsonb);
  sett jsonb := coalesce(p_payload -> 'settings', '{}'::jsonb);
  new_priv text := case when (prof ->> 'privacy') in ('private', 'group', 'public') then (prof ->> 'privacy') else 'private' end;
  new_sys text := case when (prof ->> 'mainSystem') in ('', 'Stanton', 'Pyro', 'Nyx') then (prof ->> 'mainSystem') else '' end;
  new_loops text[];
  new_density text := case when (sett ->> 'density') in ('comfortable', 'compact') then (sett ->> 'density') else 'comfortable' end;
  new_units text := case when (sett ->> 'units') in ('metric', 'imperial') then (sett ->> 'units') else 'metric' end;
  new_def_sys text := coalesce(nullif(sett ->> 'defaultSystem', ''), 'All');
  ship_elem text;
  ship_notes jsonb := coalesce(p_payload -> 'fleet' -> 'notes', '{}'::jsonb);
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select coalesce(array_agg(x), '{}'::text[]) into new_loops
  from jsonb_array_elements_text(coalesce(prof -> 'loops', '[]'::jsonb)) as x;

  perform pg_catalog.set_config('citizen_codex.allow_revision_update', 'on', true);

  update public.profiles
  set display_name = pg_catalog.left(coalesce(prof ->> 'displayName', display_name), 32),
      home_base = pg_catalog.left(coalesce(prof ->> 'homeBase', home_base), 40),
      main_system = new_sys,
      loops = new_loops,
      privacy = new_priv,
      revision = revision + 1,
      updated_at = now()
  where id = uid and revision = p_expected_revision
  returning revision into next_rev;

  if next_rev is null then
    raise exception 'Revision conflict: data was modified in another session. Reload and retry.';
  end if;

  if new_priv = 'private' then
    update public.share_tokens set revoked_at = now() where owner_id = uid and revoked_at is null;
  end if;

  insert into public.user_settings (user_id, default_system, density, units, state_json, updated_at)
  values (uid, new_def_sys, new_density, new_units, p_payload, now())
  on conflict (user_id) do update
    set default_system = excluded.default_system,
        density = excluded.density,
        units = excluded.units,
        state_json = excluded.state_json,
        updated_at = now();

  -- Keep relational fleet_ships in sync for get_group() and get_share()
  delete from public.fleet_ships where user_id = uid;
  for ship_elem in
    select distinct pg_catalog.left(pg_catalog.btrim(s), 80)
    from jsonb_array_elements_text(coalesce(p_payload -> 'fleet' -> 'ships', '[]'::jsonb)) as s
    where pg_catalog.btrim(s) <> ''
  loop
    insert into public.fleet_ships (user_id, ship_id, note)
    values (uid, ship_elem, pg_catalog.left(coalesce(ship_notes ->> ship_elem, ''), 500))
    on conflict (user_id, ship_id) do update set note = excluded.note;
  end loop;

  return jsonb_build_object('status', 'synced', 'revision', next_rev);
end;
$$;
revoke all on function public.save_user_state(jsonb, integer) from public, anon, authenticated;
grant execute on function public.save_user_state(jsonb, integer) to authenticated;

create or replace function public.import_local_data(p_local_data jsonb, p_accept boolean default true) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
  cur_state jsonb;
  cur_rev integer;
  cur_priv text;
  merged jsonb;
  save_res jsonb;
begin
  if uid is null then raise exception 'Authentication required'; end if;

  select revision, privacy into cur_rev, cur_priv from public.profiles where id = uid for update;
  select coalesce(state_json, '{}'::jsonb) into cur_state from public.user_settings where user_id = uid;

  if cur_rev is null then
    raise exception 'Profile not found.';
  end if;

  if not coalesce(p_accept, false) or p_local_data is null then
    return jsonb_build_object('ok', true, 'imported', false, 'revision', cur_rev, 'state', cur_state);
  end if;

  -- Merge local payload into existing server state (preserving privacy = private when unset)
  merged := cur_state || p_local_data;
  if (merged -> 'profile') is not null then
    merged := jsonb_set(
      merged,
      '{profile,privacy}',
      to_jsonb(coalesce(cur_priv, 'private')),
      true
    );
  end if;

  -- Importing local data adds ships to the account; it must not replace existing ships.
  if pg_catalog.jsonb_typeof(cur_state -> 'fleet') = 'object'
     and pg_catalog.jsonb_typeof(p_local_data -> 'fleet') = 'object' then
    merged := pg_catalog.jsonb_set(
      merged,
      '{fleet}',
      (cur_state -> 'fleet') || (p_local_data -> 'fleet') || pg_catalog.jsonb_build_object(
        'ships', (
          select coalesce(pg_catalog.jsonb_agg(q.e order by q.first_ord), '[]'::jsonb)
          from (
            select t.e, min(t.ord) as first_ord
            from pg_catalog.jsonb_array_elements(
              (case when pg_catalog.jsonb_typeof(cur_state #> '{fleet,ships}') = 'array'
                    then cur_state #> '{fleet,ships}' else '[]'::jsonb end)
              ||
              (case when pg_catalog.jsonb_typeof(p_local_data #> '{fleet,ships}') = 'array'
                    then p_local_data #> '{fleet,ships}' else '[]'::jsonb end)
            ) with ordinality as t(e, ord)
            group by t.e
          ) q
        ),
        'notes',
          (case when pg_catalog.jsonb_typeof(p_local_data #> '{fleet,notes}') = 'object'
                then p_local_data #> '{fleet,notes}' else '{}'::jsonb end)
          ||
          (case when pg_catalog.jsonb_typeof(cur_state #> '{fleet,notes}') = 'object'
                then cur_state #> '{fleet,notes}' else '{}'::jsonb end)
      ),
      true
    );
  end if;

  if cur_priv is not null and not (merged ? 'profile') then
    merged := merged || pg_catalog.jsonb_build_object('profile', pg_catalog.jsonb_build_object('privacy', cur_priv));
  end if;

  save_res := public.save_user_state(merged, cur_rev);
  return jsonb_build_object(
    'ok', true,
    'imported', true,
    'revision', (save_res ->> 'revision')::integer,
    'state', merged
  );
end;
$$;
revoke all on function public.import_local_data(jsonb, boolean) from public, anon, authenticated;
grant execute on function public.import_local_data(jsonb, boolean) to authenticated;

-- Account deletion RPC: removes group membership (transferring ownership or removing empty group),
-- revokes shares, deletes user contributions/claims/personal data, and deletes the auth.users row.
create or replace function public.delete_account() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then raise exception 'Authentication required'; end if;

  -- Allow private.guard_group_project_immutable() to null created_by for this transaction only
  -- (covers the explicit update below and the ON DELETE SET NULL cascade from auth.users).
  perform pg_catalog.set_config('citizen_codex.allow_project_cleanup', 'on', true);

  perform public.leave_group();

  delete from public.project_contributions where member_id = uid;
  delete from public.project_claims where member_id = uid;
  update public.group_projects set created_by = null where created_by = uid;
  update public.project_activity set actor_id = null where actor_id = uid;

  delete from public.share_tokens where owner_id = uid;
  delete from public.join_attempts where user_id = uid;
  delete from public.fleet_ships where user_id = uid;
  delete from public.list_items where user_id = uid;
  delete from public.erkul_builds where user_id = uid;
  delete from public.planner_queue where user_id = uid;
  delete from public.wikelo_goals where user_id = uid;
  delete from public.user_settings where user_id = uid;
  delete from public.profiles where id = uid;

  -- Delete the auth.users record (cascades auth.identities).
  delete from auth.users where id = uid;

  return jsonb_build_object('ok', true, 'deleted', true);
end;
$$;
revoke all on function public.delete_account() from public, anon, authenticated;
grant execute on function public.delete_account() to authenticated;

-- ── Email Magic Links & Linked Sign-ins ──────────────────────────────────────
-- Supabase Auth owns auth.users and auth.identities. Never copy email addresses
-- or email local-parts into public.profiles.

create or replace function private.create_profile_for_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  provider text := coalesce(new.raw_app_meta_data ->> 'provider', '');
  initial_name text;
begin
  if provider = 'discord' then
    initial_name := nullif(pg_catalog.btrim(coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      new.raw_user_meta_data ->> 'user_name', ''
    )), '');
  else
    -- Never derive display_name from email address
    initial_name := 'Citizen';
  end if;
  initial_name := pg_catalog.left(coalesce(initial_name, 'Citizen'), 32);

  insert into public.profiles (id, display_name, home_base, main_system, privacy)
  values (new.id, initial_name, '', '', 'private')
  on conflict (id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;
revoke all on function private.create_profile_for_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_citizen_codex on auth.users;
create trigger on_auth_user_created_citizen_codex
  after insert on auth.users
  for each row execute function private.create_profile_for_new_user();

create or replace function public.get_my_sign_ins() returns table (
  provider text,
  email text,
  verified boolean,
  linked_at timestamptz
)
language sql stable security definer set search_path = '' as $$
  select i.provider::text,
         case when i.provider = 'email' then coalesce(i.identity_data ->> 'email', u.email) else null end::text,
         case when i.provider = 'email' then u.email_confirmed_at is not null else true end,
         i.created_at::timestamptz
  from auth.identities i
  join auth.users u on u.id = i.user_id
  where i.user_id = (select auth.uid())
    and i.provider in ('discord', 'email')
  order by i.created_at;
$$;
revoke all on function public.get_my_sign_ins() from public, anon, authenticated;
grant execute on function public.get_my_sign_ins() to authenticated;

-- ── RSI Verification Service-Role-Only Atomic RPCs ───────────────────────────
-- Exact case-insensitive takeover + set in one atomic transaction (avoids ILIKE wildcard injection and unique-index races).
create or replace function public.service_set_rsi_profile(
  p_user_id uuid,
  p_handle text,
  p_org_name text,
  p_org_sid text,
  p_avatar_url text,
  p_verified_at timestamptz
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_user_id is null or p_handle is null or p_handle !~ '^[A-Za-z0-9_-]{3,60}$' then
    raise exception 'Invalid RSI profile verification payload.';
  end if;

  update public.profiles
  set rsi_handle = null,
      rsi_org_name = null,
      rsi_org_sid = null,
      rsi_avatar_url = null,
      rsi_verified_at = null,
      updated_at = now()
  where lower(rsi_handle) = lower(p_handle)
    and id <> p_user_id;

  update public.profiles
  set rsi_handle = p_handle,
      rsi_org_name = p_org_name,
      rsi_org_sid = p_org_sid,
      rsi_avatar_url = p_avatar_url,
      rsi_verified_at = coalesce(p_verified_at, now()),
      updated_at = now()
  where id = p_user_id;
end;
$$;
revoke all on function public.service_set_rsi_profile(uuid, text, text, text, text, timestamptz) from public, anon, authenticated;
grant execute on function public.service_set_rsi_profile(uuid, text, text, text, text, timestamptz) to service_role;

-- Atomic per-user rate limit check + event insert using transaction-scoped advisory lock.
create or replace function public.service_check_rsi_rate_limit(
  p_user_id uuid,
  p_action text,
  p_limit integer,
  p_window_seconds integer default 3600
) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  recent_count integer;
begin
  if p_user_id is null or p_action not in ('start', 'check', 'unlink') or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate limit arguments.';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtext('rsi_rl:' || p_user_id::text || ':' || p_action)
  );

  select count(*) into recent_count
  from public.rsi_verification_events
  where user_id = p_user_id
    and action = p_action
    and created_at >= now() - pg_catalog.make_interval(secs => p_window_seconds);

  if recent_count >= p_limit then
    return false;
  end if;

  insert into public.rsi_verification_events (user_id, action)
  values (p_user_id, p_action);

  return true;
end;
$$;
revoke all on function public.service_check_rsi_rate_limit(uuid, text, integer, integer) from public, anon, authenticated;
grant execute on function public.service_check_rsi_rate_limit(uuid, text, integer, integer) to service_role;

-- ── Table Privileges (explicit, least privilege) ────────────────────────────
-- RLS only filters privileges that have been granted. Start from zero on every table, then grant
-- signed-in users only the commands the site uses directly. Signed-out visitors get no table access
-- (public share links go through public.get_share). Personal data is written only through the
-- SECURITY DEFINER functions (save_user_state, import_local_data, delete_account, create_share,
-- revoke_share, group functions), so personal tables are read-only for clients.
-- Default privileges for future tables are intentionally left unchanged.
revoke all on all tables in schema public from public, anon, authenticated;

-- Personal tables: owner read only (RLS *_own restricts rows to auth.uid()).
grant select on table
  public.profiles, public.user_settings, public.fleet_ships, public.list_items,
  public.erkul_builds, public.planner_queue, public.wikelo_goals, public.share_tokens
  to authenticated;

-- Groups: members read; all writes go through create_group / join_group / leave_group / regenerate_invite_code.
grant select on table public.groups, public.group_members to authenticated;

-- join_attempts: no client access (written only by join_group).
-- rsi_verification_challenges, rsi_verification_events: no client access (service_role Edge Function only).

-- Group projects (RLS gp_*, pi_*, pc_*, pcl_*, pa_* and the immutability trigger apply).
grant select, insert, update, delete on table public.group_projects to authenticated;
grant select, insert, update, delete on table public.project_items to authenticated;
grant select, insert, update, delete on table public.project_contributions to authenticated;
grant select, insert, update, delete on table public.project_claims to authenticated;
grant select, insert on table public.project_activity to authenticated;

-- No sequence grants: the only identity column (join_attempts.id) is written by a SECURITY DEFINER function.

-- ── Realtime Publication (group projects only; private tables excluded) ──────
do $$
declare
  tbl text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach tbl in array array[
      'group_projects',
      'project_items',
      'project_contributions',
      'project_claims',
      'project_activity'
    ] loop
      if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = tbl
      ) then
        execute format('alter publication supabase_realtime add table public.%I', tbl);
      end if;
    end loop;
  end if;
end;
$$;
