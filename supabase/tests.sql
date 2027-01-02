-- Citizen Codex — Transactional Security & RLS Verification Suite
-- Run after applying schema.sql. Entire script runs inside BEGIN ... ROLLBACK
-- so zero test data is left behind in the database.
--
-- Simulates two users (User A & User B) and anon using SET LOCAL ROLE +
-- request.jwt.claims (compatible with both live Supabase and local Postgres stand-in).

begin;

do $$
declare
  uid_a uuid := '11111111-1111-4111-8111-111111111111';
  uid_b uuid := '22222222-2222-4222-8222-222222222222';
  uid_c uuid := '33333333-3333-4333-8333-333333333333';
  res jsonb;
  grp_a jsonb;
  grp_b jsonb;
  code_a text;
  code_a2 text;
  code_b text;
  gid_a uuid;
  gid_b uuid;
  proj_a uuid;
  proj_b uuid;
  item_a uuid;
  item_b uuid;
  share_res jsonb;
  share_tok text;
  got_err boolean;
  cnt integer;
  rt_tables text[];
  priv_fn text;
begin
  -- ── Setup: create 3 auth.users (A = Discord, B = Email, C = Email) ─────────
  insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
  values
    (uid_a, 'alice@example.com', now(), '{"provider":"discord"}'::jsonb, '{"full_name":"PilotAlice"}'::jsonb),
    (uid_b, 'secret.bob@example.com', now(), '{"provider":"email"}'::jsonb, '{}'::jsonb),
    (uid_c, 'charlie@example.com', now(), '{"provider":"email"}'::jsonb, '{}'::jsonb);

  -- ── TEST 1 (Medium): Email user display_name is 'Citizen', never email local-part
  perform 1 from public.profiles where id = uid_a and display_name = 'PilotAlice' and privacy = 'private';
  if not found then raise exception 'FAIL T1a: Discord profile trigger mismatch'; end if;

  perform 1 from public.profiles where id = uid_b and display_name = 'Citizen' and privacy = 'private';
  if not found then raise exception 'FAIL T1b: Email profile leaked email local-part or wrong default'; end if;
  raise notice 'PASS T1: Profile trigger sets Discord name / Citizen default (never email)';

  -- ── TEST 2 (High #8): anon CANNOT execute privileged RPCs or private helpers
  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);

  foreach priv_fn in array array[
    'public.create_group(''x'')',
    'public.join_group(''XXXX-XXXX-XXXX'')',
    'public.leave_group()',
    'public.regenerate_invite_code()',
    'public.get_group()',
    'public.get_projects()',
    'public.save_user_state(''{}''::jsonb, 1)',
    'public.import_local_data(''{}''::jsonb, true)',
    'public.create_share(''fleet'', false, 30)',
    'public.revoke_share(null)',
    'public.delete_account()',
    'public.get_my_sign_ins()',
    'private.is_member(''11111111-1111-4111-8111-111111111111''::uuid)',
    'private.can_manage_project(''11111111-1111-4111-8111-111111111111''::uuid)'
  ] loop
    got_err := false;
    begin
      execute 'select ' || priv_fn;
    exception when insufficient_privilege then
      got_err := true;
    end;
    if not got_err then
      raise exception 'FAIL T2: anon was allowed to execute %', priv_fn;
    end if;
  end loop;
  raise notice 'PASS T2: anon blocked from all 14 privileged functions';

  -- ── TEST 3 (Medium): Direct revision edit blocked; save_user_state increments
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);

  got_err := false;
  begin
    update public.profiles set revision = 99 where id = uid_a;
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T3a: Direct revision UPDATE was not blocked'; end if;

  res := public.save_user_state(
    '{"profile":{"displayName":"PilotAlice","homeBase":"levski","mainSystem":"Nyx","loops":["Mining"],"privacy":"group"},"settings":{"defaultSystem":"Nyx","density":"comfortable","units":"metric"},"fleet":{"ships":["drak_vulture"],"notes":{}}}'::jsonb,
    1
  );
  if (res ->> 'revision')::integer <> 2 then raise exception 'FAIL T3b: save_user_state did not increment revision: %', res; end if;

  got_err := false;
  begin
    perform public.save_user_state('{}'::jsonb, 1);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T3c: Stale revision was not rejected'; end if;
  raise notice 'PASS T3: Revision trigger blocks direct edits; save_user_state optimistic concurrency works';

  -- ── TEST 4 (Critical #4 & High #7): create_group hashes invite code, direct writes denied
  grp_a := public.create_group('Alpha Squad');
  gid_a := (grp_a ->> 'id')::uuid;
  code_a := grp_a ->> 'code';
  if code_a is null or char_length(code_a) < 12 then raise exception 'FAIL T4a: create_group returned invalid code'; end if;

  -- Direct write to groups denied by RLS
  got_err := false;
  begin
    insert into public.groups (name, invite_code_hash, owner_id) values ('Hacked', 'abc', uid_a);
  exception when insufficient_privilege then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T4b: Direct INSERT into groups was allowed'; end if;

  -- Verify plaintext code is NOT stored in groups table
  reset role;
  perform 1 from public.groups where id = gid_a and invite_code_hash = code_a;
  if found then raise exception 'FAIL T4c: Plaintext invite code stored in groups table'; end if;
  raise notice 'PASS T4: create_group hashes invite code with expiry; direct group writes denied';

  -- ── TEST 5 (Critical #2): join_group 5-failure lockout actually commits & triggers
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);

  for cnt in 1..5 loop
    res := public.join_group('WRONG-CODE-000' || cnt);
    if (res ->> 'ok')::boolean is not false then
      raise exception 'FAIL T5a: Wrong code #% did not return ok:false: %', cnt, res;
    end if;
  end loop;

  -- 6th attempt even with VALID code must be rate-limited!
  res := public.join_group(code_a);
  if (res ->> 'ok')::boolean is not false or coalesce((res ->> 'rateLimited')::boolean, false) is not true then
    raise exception 'FAIL T5b: 6th join attempt was NOT rate-limited: %', res;
  end if;
  raise notice 'PASS T5: join_group rate limit commits failed attempts and locks out at 5 failures';

  -- Clear B's failed attempts (as superuser) so B can test joining and expiry
  reset role;
  delete from public.join_attempts where user_id = uid_b;

  -- Expire code_a and confirm join_group rejects expired code
  update public.groups set invite_expires_at = now() - interval '1 minute' where id = gid_a;
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);
  res := public.join_group(code_a);
  if (res ->> 'ok')::boolean is not false then
    raise exception 'FAIL T5c: Expired invite code was accepted: %', res;
  end if;

  -- Owner regenerates invite code; non-owner cannot
  got_err := false;
  begin
    perform public.regenerate_invite_code();
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T5d: Non-owner regenerated invite code'; end if;

  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  res := public.regenerate_invite_code();
  code_a2 := res ->> 'code';
  if code_a2 is null or code_a2 = code_a then raise exception 'FAIL T5e: regenerate_invite_code failed'; end if;

  -- User B joins with new code
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);
  res := public.join_group(code_a2);
  if coalesce((res ->> 'ok')::boolean, false) is not true then
    raise exception 'FAIL T5f: User B could not join with valid regenerated code: %', res;
  end if;
  raise notice 'PASS T5b: Expired code rejected, owner-only regenerate works, valid join succeeds';

  -- ── TEST 6 (Medium): Private profile display_name & fleet masked in get_group / get_projects
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  res := public.get_group();
  if not exists (
    select 1 from jsonb_array_elements(res -> 'members') m
    where (m ->> 'id')::uuid = uid_b and m ->> 'name' = 'Private member' and (m ->> 'hidden')::boolean = true
  ) then
    raise exception 'FAIL T6: Private member not masked in get_group(): %', res;
  end if;
  raise notice 'PASS T6: Private member name and fleet masked in get_group()';

  -- ── TEST 7 (Critical #3): Cross-group project hijacking blocked
  -- User C creates Group B and a project in Group B
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_c::text, 'role', 'authenticated')::text, true);
  grp_b := public.create_group('Bravo Squad');
  gid_b := (grp_b ->> 'id')::uuid;
  code_b := grp_b ->> 'code';
  insert into public.group_projects (group_id, title, source_type, created_by)
  values (gid_b, 'Bravo Project', 'custom', uid_c) returning id into proj_b;
  insert into public.project_items (project_id, name, required)
  values (proj_b, 'Bravo Ore', 10) returning id into item_b;

  -- User A creates a project in Group A, then tries to move it to Group B or change created_by
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  insert into public.group_projects (group_id, title, source_type, created_by)
  values (gid_a, 'Alpha Project', 'custom', uid_a) returning id into proj_a;

  got_err := false;
  begin
    update public.group_projects set group_id = gid_b where id = proj_a;
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T7a: Cross-group project_id hijack succeeded'; end if;

  got_err := false;
  begin
    update public.group_projects set created_by = uid_b where id = proj_a;
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T7b: created_by mutation succeeded'; end if;
  got_err := false;
  begin
    update public.group_projects set created_by = null where id = proj_a;
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T7c: created_by could be cleared outside delete_account'; end if;
  raise notice 'PASS T7: group_projects group_id and created_by immutable; cross-group hijack blocked';

  -- ── TEST 8 (High #9): Item management, composite FK integrity & former-member delete block
  -- User A (manager) inserts item into proj_a
  insert into public.project_items (project_id, name, required)
  values (proj_a, 'Quantainium', 24) returning id into item_a;

  -- User B (non-manager member of Group A) CANNOT insert items into User A's project
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);
  got_err := false;
  begin
    insert into public.project_items (project_id, name, required) values (proj_a, 'Injected Item', 1);
  exception when insufficient_privilege then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T8a: Non-manager member inserted item into another project'; end if;

  -- Cross-project contribution (item_b belongs to proj_b, not proj_a) must fail composite FK
  got_err := false;
  begin
    insert into public.project_contributions (project_id, item_id, member_id, amount)
    values (proj_a, item_b, uid_b, 5);
  exception when foreign_key_violation then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T8b: Cross-project item_id contribution succeeded'; end if;

  -- Valid contribution by User B succeeds
  insert into public.project_contributions (project_id, item_id, member_id, amount)
  values (proj_a, item_a, uid_b, 10);

  -- User B leaves group, then tries to DELETE their old contribution -> must affect 0 rows (RLS blocks)
  perform public.leave_group();
  delete from public.project_contributions where item_id = item_a and member_id = uid_b;
  get diagnostics cnt = row_count;
  if cnt <> 0 then raise exception 'FAIL T8c: Former member deleted contribution after leaving group'; end if;
  raise notice 'PASS T8: project_items manager-only, composite FK enforced, former member cannot delete contribution';

  -- ── TEST 9 (High #7): Share links privacy, shown-once, expiry, revoke
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);
  -- User B is private -> create_share returns null
  share_res := public.create_share('fleet', false, 30);
  if share_res is not null then raise exception 'FAIL T9a: Private profile created a share link'; end if;

  -- User A sets privacy = 'public', creates share
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  perform public.save_user_state(
    '{"profile":{"displayName":"PilotAlice","homeBase":"levski","mainSystem":"Nyx","loops":["Mining"],"privacy":"public"},"settings":{"defaultSystem":"Nyx","density":"comfortable","units":"metric"},"fleet":{"ships":["drak_vulture"],"notes":{}}}'::jsonb,
    2
  );
  share_res := public.create_share('fleet', false, 30);
  share_tok := share_res ->> 'token';
  if share_tok is null then raise exception 'FAIL T9b: create_share did not return raw token on creation'; end if;

  -- Second call without regenerate hides raw token
  share_res := public.create_share('fleet', false, 30);
  if (share_res ->> 'token') is not null or (share_res ->> 'hasToken')::boolean is not true then
    raise exception 'FAIL T9c: create_share re-exposed raw token: %', share_res;
  end if;

  -- anon can read public share
  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  res := public.get_share(share_tok);
  if res ->> 'name' <> 'PilotAlice' then raise exception 'FAIL T9d: anon could not read public share: %', res; end if;

  -- Owner revokes share -> anon rejected
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  perform public.revoke_share('fleet');

  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  got_err := false;
  begin
    perform public.get_share(share_tok);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T9e: Revoked share link still resolved'; end if;
  raise notice 'PASS T9: Share links enforce privacy, shown-once, anon public read, and revocation';

  -- ── TEST 10 (High #10): Realtime publication contains ONLY the 5 group-project tables
  reset role;
  select array_agg(tablename::text order by tablename) into rt_tables
  from pg_publication_tables
  where pubname = 'supabase_realtime' and schemaname = 'public';
  if rt_tables <> array['group_projects','project_activity','project_claims','project_contributions','project_items'] then
    raise exception 'FAIL T10: supabase_realtime publication mismatch: %', rt_tables;
  end if;
  raise notice 'PASS T10: supabase_realtime includes exactly the 5 group-project tables (0 private tables)';

  -- ── TEST 11 (Critical #4): import_local_data & delete_account
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_b::text, 'role', 'authenticated')::text, true);
  res := public.import_local_data('{"fleet":{"ships":["anvl_asgard"],"notes":{}},"profile":{"displayName":"Bob","privacy":"public"}}'::jsonb, true);
  if (res ->> 'imported')::boolean is not true or (res ->> 'revision')::integer <> 2 then
    raise exception 'FAIL T11a: import_local_data failed: %', res;
  end if;

  res := public.delete_account();
  if (res ->> 'deleted')::boolean is not true then
    raise exception 'FAIL T11b: delete_account failed: %', res;
  end if;

  reset role;
  perform 1 from auth.users where id = uid_b;
  if found then raise exception 'FAIL T11c: auth.users row still exists after delete_account'; end if;
  raise notice 'PASS T11: import_local_data and delete_account work end-to-end';

  -- ── TEST 12 (Round 3 High): delete_account for a user who created a group project
  reset role;
  perform 1 from public.group_projects where id = proj_a and created_by = uid_a;
  if not found then raise exception 'FAIL T12 setup: Alice does not own proj_a'; end if;
  -- Keep Alice's group alive so the project survives leave_group and the null-out path is exercised
  insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
  values ('44444444-4444-4444-8444-444444444444', 'dana@example.com', now(), '{"provider":"discord"}'::jsonb, '{"full_name":"PilotDana"}'::jsonb);
  insert into public.group_members (group_id, user_id)
  values (gid_a, '44444444-4444-4444-8444-444444444444');
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', uid_a::text, 'role', 'authenticated')::text, true);
  res := public.delete_account();
  if (res ->> 'deleted')::boolean is not true then
    raise exception 'FAIL T12a: delete_account failed for project creator: %', res;
  end if;
  reset role;
  perform 1 from auth.users where id = uid_a;
  if found then raise exception 'FAIL T12b: auth.users row still exists for project creator'; end if;
  perform 1 from public.group_projects where id = proj_a and created_by is not null;
  if found then raise exception 'FAIL T12c: proj_a still references deleted creator'; end if;
  perform 1 from public.group_projects where id = proj_a;
  if not found then raise exception 'FAIL T12d: proj_a should survive (group still has a member)'; end if;
  raise notice 'PASS T12: delete_account works for a user who created a group project';

  -- ── TEST 13: Explicit least-privilege table grants (anon none; authenticated exact set; no TRUNCATE/TRIGGER/REFERENCES)
  reset role;
  select count(*) into cnt from information_schema.role_table_grants
  where table_schema = 'public' and grantee = 'anon';
  if cnt <> 0 then raise exception 'FAIL T13a: anon has % table privileges in public', cnt; end if;

  select count(*) into cnt from information_schema.role_table_grants
  where table_schema = 'public' and grantee = 'authenticated'
    and privilege_type in ('TRUNCATE', 'TRIGGER', 'REFERENCES');
  if cnt <> 0 then raise exception 'FAIL T13b: authenticated has % TRUNCATE/TRIGGER/REFERENCES grants', cnt; end if;

  select count(*) into cnt from (
    select table_name::text t, privilege_type::text p from information_schema.role_table_grants
    where table_schema = 'public' and grantee = 'authenticated'
    except
    select * from (values
      ('profiles','SELECT'),('user_settings','SELECT'),('fleet_ships','SELECT'),('list_items','SELECT'),
      ('erkul_builds','SELECT'),('planner_queue','SELECT'),('wikelo_goals','SELECT'),('share_tokens','SELECT'),
      ('groups','SELECT'),('group_members','SELECT'),
      ('group_projects','SELECT'),('group_projects','INSERT'),('group_projects','UPDATE'),('group_projects','DELETE'),
      ('project_items','SELECT'),('project_items','INSERT'),('project_items','UPDATE'),('project_items','DELETE'),
      ('project_contributions','SELECT'),('project_contributions','INSERT'),('project_contributions','UPDATE'),('project_contributions','DELETE'),
      ('project_claims','SELECT'),('project_claims','INSERT'),('project_claims','UPDATE'),('project_claims','DELETE'),
      ('project_activity','SELECT'),('project_activity','INSERT')
    ) v(t, p)
  ) extra;
  if cnt <> 0 then raise exception 'FAIL T13c: authenticated has % unexpected table privileges', cnt; end if;

  select count(*) into cnt from information_schema.role_table_grants
  where table_schema = 'public' and grantee = 'authenticated' and table_name = 'join_attempts';
  if cnt <> 0 then raise exception 'FAIL T13d: authenticated can access join_attempts directly'; end if;
  raise notice 'PASS T13: Table grants are explicit and least-privilege (anon 0, no TRUNCATE/TRIGGER/REFERENCES)';


  -- ── TEST 14: RSI verification write protection (authenticated & anon blocked; save_user_state ignores RSI fields; service_role allowed)
  reset role;
  -- Create two fresh users for RSI tests (Eve & Frank)
  insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
  values
    ('55555555-5555-4555-8555-555555555555', 'eve@example.com', now(), '{"provider":"discord"}'::jsonb, '{"full_name":"PilotEve"}'::jsonb),
    ('66666666-6666-4666-8666-666666666666', 'frank@example.com', now(), '{"provider":"discord"}'::jsonb, '{"full_name":"PilotFrank"}'::jsonb);

  -- T14a: authenticated cannot directly UPDATE profiles RSI fields
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  got_err := false;
  begin
    update public.profiles set rsi_handle = 'ForgedHandle', rsi_org_name = 'ForgedOrg', rsi_org_sid = 'FORGE'
    where id = '55555555-5555-4555-8555-555555555555';
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T14a: authenticated directly updated profiles.rsi_handle'; end if;

  -- T14b: anon cannot directly UPDATE or SELECT profiles
  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  got_err := false;
  begin
    update public.profiles set rsi_handle = 'AnonForge' where id = '55555555-5555-4555-8555-555555555555';
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T14b: anon directly updated profiles.rsi_handle'; end if;

  -- T14c: save_user_state ignores forged RSI fields in p_payload
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  res := public.save_user_state(
    '{"profile":{"displayName":"Eve","privacy":"private","rsiHandle":"ForgedViaRpc","rsiOrgName":"FakeOrg","rsiOrgSid":"FAKE"},"fleet":{"ships":[],"notes":{}},"settings":{}}'::jsonb,
    1
  );
  if exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and (rsi_handle is not null or rsi_org_name is not null or rsi_org_sid is not null)) then
    raise exception 'FAIL T14c: save_user_state allowed forging RSI fields';
  end if;

  -- T14d: authenticated and anon have 0 grants on rsi_verification_challenges and rsi_verification_events
  reset role;
  select count(*) into cnt from information_schema.role_table_grants
  where table_schema = 'public'
    and grantee in ('anon', 'authenticated')
    and table_name in ('rsi_verification_challenges', 'rsi_verification_events');
  if cnt <> 0 then raise exception 'FAIL T14d: anon/authenticated has % grants on RSI verification tables', cnt; end if;

  -- T14e: service_role CAN write verified RSI fields
  set local role service_role;
  update public.profiles
  set rsi_handle = 'PilotEve_RSI',
      rsi_org_name = 'Nova Industrial',
      rsi_org_sid = 'NOVAI',
      rsi_avatar_url = 'https://robertsspaceindustries.com/media/abc/heap_infobox/eve.png',
      rsi_verified_at = now()
  where id = '55555555-5555-4555-8555-555555555555';
  reset role;
  if not exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'PilotEve_RSI' and rsi_org_sid = 'NOVAI') then
    raise exception 'FAIL T14e: service_role failed to write verified RSI fields';
  end if;
  raise notice 'PASS T14: RSI fields protected from authenticated/anon direct writes and RPC forgery; service_role allowed';

  -- ── TEST 15: One RSI handle per account + case-insensitive uniqueness + takeover move
  set local role service_role;
  got_err := false;
  begin
    update public.profiles set rsi_handle = 'piloteve_rsi', rsi_verified_at = now()
    where id = '66666666-6666-4666-8666-666666666666';
  exception when unique_violation then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T15a: Unique index allowed duplicate RSI handle (case-insensitive)'; end if;

  -- Takeover after fresh bio check: clear previous holder, then assign to new holder
  update public.profiles
  set rsi_handle = null, rsi_org_name = null, rsi_org_sid = null, rsi_avatar_url = null, rsi_verified_at = null
  where lower(rsi_handle) = lower('PilotEve_RSI') and id <> '66666666-6666-4666-8666-666666666666';
  update public.profiles
  set rsi_handle = 'PilotEve_RSI', rsi_org_name = 'Nova Industrial', rsi_org_sid = 'NOVAI', rsi_verified_at = now()
  where id = '66666666-6666-4666-8666-666666666666';
  reset role;
  if exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and rsi_handle is not null) then
    raise exception 'FAIL T15b: Previous holder still had rsi_handle after takeover';
  end if;
  if not exists (select 1 from public.profiles where id = '66666666-6666-4666-8666-666666666666' and rsi_handle = 'PilotEve_RSI') then
    raise exception 'FAIL T15c: New holder did not receive rsi_handle after takeover';
  end if;
  raise notice 'PASS T15: Case-insensitive unique RSI handle index and post-verification takeover move enforced';

  -- ── TEST 16: RSI bio code expiry (30 min) and single-use consumption
  set local role service_role;
  -- Expired challenge cannot be consumed
  insert into public.rsi_verification_challenges (user_id, rsi_handle, code_hash, expires_at)
  values ('55555555-5555-4555-8555-555555555555', 'ExpiredPilot', repeat('a', 64), now() - interval '1 minute');
  update public.rsi_verification_challenges
  set used_at = now()
  where user_id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'ExpiredPilot' and used_at is null and expires_at > now();
  get diagnostics cnt = row_count;
  if cnt <> 0 then raise exception 'FAIL T16a: Expired challenge was consumed'; end if;

  -- Active challenge is consumed once, then cannot be reused
  insert into public.rsi_verification_challenges (user_id, rsi_handle, code_hash, expires_at)
  values ('55555555-5555-4555-8555-555555555555', 'ActivePilot', repeat('b', 64), now() + interval '30 minutes');
  update public.rsi_verification_challenges
  set used_at = now()
  where user_id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'ActivePilot' and used_at is null and expires_at > now();
  get diagnostics cnt = row_count;
  if cnt <> 1 then raise exception 'FAIL T16b: Active challenge failed first consumption'; end if;

  update public.rsi_verification_challenges
  set used_at = now()
  where user_id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'ActivePilot' and used_at is null and expires_at > now();
  get diagnostics cnt = row_count;
  if cnt <> 0 then raise exception 'FAIL T16c: Single-use challenge was consumed twice'; end if;
  reset role;
  raise notice 'PASS T16: RSI bio verification challenges enforce 30-min expiry and single-use consumption';

  -- ── TEST 17: Privacy enforcement for verified RSI handle & org in get_group() and get_share()
  -- Frank currently owns PilotEve_RSI / Nova Industrial / NOVAI and starts with privacy = 'private'.
  -- Put Eve and Frank into a group together.
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  res := public.create_group('RSI Privacy Squad');
  code_a := res ->> 'code';

  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '66666666-6666-4666-8666-666666666666', 'role', 'authenticated')::text, true);
  res := public.join_group(code_a);
  if (res ->> 'ok')::boolean is not true then raise exception 'FAIL T17 setup: Frank failed to join group: %', res; end if;

  -- T17a: While Frank is private, Eve calling get_group() must NOT see Frank's rsiHandle or rsiOrgName
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  res := public.get_group();
  if exists (
    select 1 from jsonb_array_elements(res -> 'members') m
    where (m ->> 'id') = '66666666-6666-4666-8666-666666666666'
      and ((m ->> 'rsiHandle') is not null or (m ->> 'rsiOrgName') is not null or (m ->> 'rsiOrgSid') is not null)
  ) then
    raise exception 'FAIL T17a: Private member RSI handle/org leaked in get_group(): %', res;
  end if;

  -- T17b: Frank switches to privacy = 'group': Eve sees Frank's RSI handle & org in get_group() and get_share('profile'), while anon is blocked
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '66666666-6666-4666-8666-666666666666', 'role', 'authenticated')::text, true);
  perform public.save_user_state('{"profile":{"displayName":"Frank","privacy":"group"},"fleet":{"ships":[],"notes":{}},"settings":{}}'::jsonb, 1);
  res := public.create_share('profile', true, 30);
  share_tok := res ->> 'token';

  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  res := public.get_group();
  if not exists (
    select 1 from jsonb_array_elements(res -> 'members') m
    where (m ->> 'id') = '66666666-6666-4666-8666-666666666666'
      and (m ->> 'rsiHandle') = 'PilotEve_RSI'
      and (m ->> 'rsiOrgSid') = 'NOVAI'
  ) then
    raise exception 'FAIL T17b: Group member did not see group-privacy RSI handle/org in get_group(): %', res;
  end if;

  res := public.get_share(share_tok);
  if (res ->> 'rsiHandle') <> 'PilotEve_RSI' or (res ->> 'rsiOrgSid') <> 'NOVAI' then
    raise exception 'FAIL T17c: Group member did not see RSI handle/org in group profile share: %', res;
  end if;

  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  got_err := false;
  begin
    perform public.get_share(share_tok);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T17d: anon read group-only profile share with RSI handle'; end if;

  -- T17e: Frank switches to privacy = 'public': anon CAN read profile share with RSI handle & org
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '66666666-6666-4666-8666-666666666666', 'role', 'authenticated')::text, true);
  perform public.save_user_state('{"profile":{"displayName":"Frank","privacy":"public"},"fleet":{"ships":[],"notes":{}},"settings":{}}'::jsonb, 2);

  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  res := public.get_share(share_tok);
  if (res ->> 'rsiHandle') <> 'PilotEve_RSI' or (res ->> 'rsiOrgName') <> 'Nova Industrial' then
    raise exception 'FAIL T17e: anon did not see public profile share RSI handle/org: %', res;
  end if;

  -- T17f: Frank switches back to privacy = 'private': share token is auto-revoked and Eve can no longer see RSI handle
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '66666666-6666-4666-8666-666666666666', 'role', 'authenticated')::text, true);
  perform public.save_user_state('{"profile":{"displayName":"Frank","privacy":"private"},"fleet":{"ships":[],"notes":{}},"settings":{}}'::jsonb, 3);

  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  got_err := false;
  begin
    perform public.get_share(share_tok);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T17f: Share token still worked after switching back to private'; end if;
  raise notice 'PASS T17: Verified RSI handle and org strictly follow profile private/group/public privacy in get_group() and get_share()';


  -- ── TEST 18 (QC High #1): service_set_rsi_profile uses exact lower() match (no ILIKE _ / % wildcards) & is service_role-only
  reset role;
  -- Eve holds Pilot1One; Frank verifies Pilot_One -> Eve's Pilot1One MUST NOT be touched!
  set local role service_role;
  perform public.service_set_rsi_profile('55555555-5555-4555-8555-555555555555'::uuid, 'Pilot1One', 'OrgOne', 'ORG1', null, now());
  perform public.service_set_rsi_profile('66666666-6666-4666-8666-666666666666'::uuid, 'Pilot_One', 'OrgTwo', 'ORG2', null, now());
  reset role;
  if not exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'Pilot1One') then
    raise exception 'FAIL T18a: Pilot_One wiped lookalike Pilot1One';
  end if;
  if not exists (select 1 from public.profiles where id = '66666666-6666-4666-8666-666666666666' and rsi_handle = 'Pilot_One') then
    raise exception 'FAIL T18b: Pilot_One was not set on Frank';
  end if;

  -- Six underscores (______) must NOT wipe 6-char handles
  set local role service_role;
  perform public.service_set_rsi_profile('55555555-5555-4555-8555-555555555555'::uuid, 'Abc123', null, null, null, now());
  perform public.service_set_rsi_profile('66666666-6666-4666-8666-666666666666'::uuid, '______', null, null, null, now());
  reset role;
  if not exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and rsi_handle = 'Abc123') then
    raise exception 'FAIL T18c: ______ wiped 6-char handle Abc123';
  end if;

  -- Exact case-insensitive takeover DOES move Abc123 when verifying abc123
  set local role service_role;
  perform public.service_set_rsi_profile('66666666-6666-4666-8666-666666666666'::uuid, 'abc123', 'TakenOrg', 'TKN', null, now());
  reset role;
  if exists (select 1 from public.profiles where id = '55555555-5555-4555-8555-555555555555' and rsi_handle is not null) then
    raise exception 'FAIL T18d: Previous holder still had Abc123 after exact takeover';
  end if;
  if not exists (select 1 from public.profiles where id = '66666666-6666-4666-8666-666666666666' and rsi_handle = 'abc123') then
    raise exception 'FAIL T18e: New holder did not get abc123 after exact takeover';
  end if;

  -- anon & authenticated MUST NOT be able to execute service_set_rsi_profile
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '55555555-5555-4555-8555-555555555555', 'role', 'authenticated')::text, true);
  got_err := false;
  begin
    perform public.service_set_rsi_profile('55555555-5555-4555-8555-555555555555'::uuid, 'HackHandle', null, null, null, now());
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T18f: authenticated executed service_set_rsi_profile'; end if;

  set local role anon;
  perform pg_catalog.set_config('request.jwt.claims', '{}', true);
  got_err := false;
  begin
    perform public.service_set_rsi_profile('55555555-5555-4555-8555-555555555555'::uuid, 'AnonHandle', null, null, null, now());
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T18g: anon executed service_set_rsi_profile'; end if;
  raise notice 'PASS T18: service_set_rsi_profile uses exact lower() match (no _/%% wildcard wipe) and blocks anon/authenticated';

  -- ── TEST 19 (QC Low #6): Atomic rate-limit RPC service_check_rsi_rate_limit
  reset role;
  set local role service_role;
  for i in 1..5 loop
    if not public.service_check_rsi_rate_limit('55555555-5555-4555-8555-555555555555'::uuid, 'start', 5, 3600) then
      raise exception 'FAIL T19a: Rate limit rejected call % of 5', i;
    end if;
  end loop;
  if public.service_check_rsi_rate_limit('55555555-5555-4555-8555-555555555555'::uuid, 'start', 5, 3600) then
    raise exception 'FAIL T19b: Rate limit allowed 6th call within window';
  end if;

  set local role authenticated;
  got_err := false;
  begin
    perform public.service_check_rsi_rate_limit('55555555-5555-4555-8555-555555555555'::uuid, 'start', 5, 3600);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T19c: authenticated executed service_check_rsi_rate_limit'; end if;

  set local role anon;
  got_err := false;
  begin
    perform public.service_check_rsi_rate_limit('55555555-5555-4555-8555-555555555555'::uuid, 'start', 5, 3600);
  exception when others then
    got_err := true;
  end;
  if not got_err then raise exception 'FAIL T19d: anon executed service_check_rsi_rate_limit'; end if;
  raise notice 'PASS T19: service_check_rsi_rate_limit enforces exact atomic limit and blocks anon/authenticated';

  -- ── TEST 20 (QC Low #7): Profile guard trigger blocks BEFORE INSERT with forged RSI fields while normal user creation works
  reset role;
  -- Normal auth.users signup still creates profile cleanly via trigger
  insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
  values ('77777777-7777-4777-8777-777777777777', 'grace@example.com', now(), '{"provider":"discord"}'::jsonb, '{"full_name":"PilotGrace"}'::jsonb);
  if not exists (select 1 from public.profiles where id = '77777777-7777-4777-8777-777777777777' and rsi_handle is null) then
    raise exception 'FAIL T20a: Normal user creation failed with BEFORE INSERT OR UPDATE guard';
  end if;

  -- Defense-in-depth: even if INSERT were granted to authenticated, the trigger blocks setting RSI fields on INSERT
  delete from public.profiles where id = '77777777-7777-4777-8777-777777777777';
  grant insert on table public.profiles to authenticated;
  set local role authenticated;
  perform pg_catalog.set_config('request.jwt.claims', json_build_object('sub', '77777777-7777-4777-8777-777777777777', 'role', 'authenticated')::text, true);
  got_err := false;
  begin
    insert into public.profiles (id, display_name, rsi_handle) values ('77777777-7777-4777-8777-777777777777', 'Grace', 'ForgedOnInsert');
  exception when others then
    got_err := true;
  end;
  reset role;
  revoke insert on table public.profiles from authenticated;
  if not got_err then raise exception 'FAIL T20b: BEFORE INSERT trigger allowed authenticated to insert forged rsi_handle'; end if;
  raise notice 'PASS T20: Profile guard trigger blocks INSERT with RSI fields while normal signup works';

  raise notice 'ALL 20 SECURITY & RLS TESTS PASSED.';
end;
$$;

rollback;
