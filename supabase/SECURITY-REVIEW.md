# Citizen Codex — Supabase Schema Security Review

- **Schema:** `site/supabase/schema.sql`
- **Test Plan:** `site/supabase/tests.sql` (transactional `BEGIN ... ROLLBACK`, two simulated users + `anon`)
- **Validation:** Applied cleanly to local PostgreSQL 17 with Supabase stand-in (`auth` schema, `auth.uid()`, `anon`/`authenticated` roles, `supabase_realtime` publication); all 11 security & RLS tests passed.

---

## 1. Report Finding Traceability

| Report Item | Severity | Fix in `schema.sql` | Verified by `tests.sql` |
|---|---|---|---|
| **#2** `join_group` lockout rolled back on exception | Critical | `public.join_group()` returns `{ ok: false, error, rateLimited }` JSON instead of `RAISE EXCEPTION`, so `join_attempts` INSERT commits and locks out after 5 failures in 15 min. | T5 |
| **#3** Cross-group project hijacking | Critical | `gp_update` `WITH CHECK` validates `private.is_member(group_id) and private.can_manage_project(id)` + `BEFORE UPDATE` trigger `private.guard_group_project_immutable()` rejects any change to `group_id` or `created_by`. | T7 |
| **#4** Missing RPCs & group write policies | Critical | Added `create_group`, `leave_group`, `regenerate_invite_code`, `get_group`, `create_share`, `get_share`, `revoke_share`, `import_local_data`, `delete_account`. Direct INSERT/UPDATE/DELETE on `groups`, `group_members`, `join_attempts` denied by RLS (RPC-only). | T4, T5b, T9, T11 |
| **#7** Plaintext/non-expiring invites; non-expiring/non-revocable shares | High | `groups` stores `invite_code_hash` (SHA-256) + `invite_expires_at` (7 days); raw code returned once to owner only. `share_tokens` adds `expires_at` (30 days) + `revoked_at`. | T4, T5b, T9 |
| **#8** Missing `REVOKE` on privileged functions | High | Every `private.*` and `public.*` function explicitly runs `REVOKE ALL ... FROM public, anon, authenticated`; only `authenticated` gets `EXECUTE` (except `public.get_share`, which grants `anon, authenticated` for public links). All `SECURITY DEFINER` functions set `search_path = ''`. | T2 |
| **#9** Contribution/item integrity & former-member deletes | High | `project_items` adds `UNIQUE (id, project_id)`, self-FK `(parent_item_id, project_id)`, and restricts `pi_insert`/`pi_update`/`pi_delete` to `private.can_manage_project(project_id)`. `project_contributions` adds composite FK `(item_id, project_id)` and enforces current-member check in `pc_own_write` `USING` + `WITH CHECK` (and `pcl_own_write` for claims). | T8 |
| **#10** Realtime publication missing | High | Idempotent `DO` block adds ONLY `group_projects`, `project_items`, `project_contributions`, `project_claims`, `project_activity` to `supabase_realtime`. All personal tables remain excluded. | T10 |
| **Medium** Email-derived display name on private profiles | Medium | `private.create_profile_for_new_user()` defaults non-Discord users to `'Citizen'` (never copies email local-part). `get_group()` and `get_projects()` mask `display_name` as `'Private member'` when `privacy = 'private'` for other viewers. | T1, T6 |
| **Medium** Client-editable `profiles.revision` | Medium | `BEFORE UPDATE` trigger `private.guard_profile_revision()` rejects any direct `revision` change unless transaction-local GUC `citizen_codex.allow_revision_update = 'on'` (set only inside `save_user_state()` / `import_local_data()`). | T3 |

---

## 2. Per-Table RLS Policy Summary (16/16 Tables RLS-Enabled)

| Table | RLS | SELECT | INSERT / UPDATE / DELETE | Notes |
|---|---|---|---|---|
| `profiles` | ON | Owner (`id = auth.uid()`) | Owner only | `trg_profiles_guard_revision` blocks direct `revision` edits |
| `user_settings` | ON | Owner | Owner | Stores `state_json` synced by `save_user_state()` |
| `fleet_ships` | ON | Owner | Owner | Kept in sync by `save_user_state()` for group/share RPCs |
| `list_items` | ON | Owner | Owner | — |
| `erkul_builds` | ON | Owner | Owner | `url ~ '^https://(www\.)?erkul\.games/'` CHECK |
| `planner_queue` | ON | Owner | Owner | `qty` 1..999 CHECK |
| `wikelo_goals` | ON | Owner | Owner | — |
| `share_tokens` | ON | Owner | Owner | `token_hash` unique; `expires_at` + `revoked_at` |
| `groups` | ON | Members (`private.is_member(id)`) | **Denied** (RPC-only) | Stores `invite_code_hash` only, never plaintext |
| `group_members` | ON | Members (`private.is_member(group_id)`) | **Denied** (RPC-only) | `UNIQUE (user_id)` enforces 1 group per user |
| `join_attempts` | ON | **Denied** (RPC-only) | **Denied** (RPC-only) | Written only by `public.join_group()` |
| `group_projects` | ON | Members | INSERT: member + `created_by = auth.uid()`; UPDATE/DELETE: `can_manage_project(id)` + `WITH CHECK is_member(group_id)` | `trg_group_projects_immutable` locks `group_id`, `created_by` |
| `project_items` | ON | Members | INSERT/UPDATE/DELETE: `can_manage_project(project_id)` | Composite self-FK `(parent_item_id, project_id)` |
| `project_contributions` | ON | Members | Own row (`member_id = auth.uid()`) AND current group member in BOTH `USING` and `WITH CHECK` | Composite FK `(item_id, project_id)` |
| `project_claims` | ON | Members | Own row (`member_id = auth.uid()`) AND current group member in BOTH `USING` and `WITH CHECK` | — |
| `project_activity` | ON | Members | INSERT: `actor_id = auth.uid()` AND current group member | — |

---

## 3. Per-Function Security & Grant Summary

All `SECURITY DEFINER` functions set `search_path = ''` and use schema-qualified references (`public.*`, `private.*`, `pg_catalog.*`).

| Function | Definer | Grants (`PUBLIC` / `anon` / `authenticated`) | Purpose |
|---|---|---|---|
| `private.sha256_hex(text)` | Invoker | None / None / None | Built-in `pg_catalog.sha256` hex helper |
| `private.gen_invite_code()` | Invoker | None / None / None | 12-char high-entropy code (`XXXX-XXXX-XXXX`) |
| `private.gen_share_token()` | Invoker | None / None / None | 24-char high-entropy share token |
| `private.is_member(uuid)` | Definer | None / None / **authenticated** | Group membership predicate for RLS |
| `private.can_manage_project(uuid)` | Definer | None / None / **authenticated** | Project creator or group owner predicate |
| `private.guard_profile_revision()` | Invoker | None / None / None | Trigger blocking direct `profiles.revision` edits |
| `private.guard_group_project_immutable()` | Invoker | None / None / None | Trigger locking `group_id` & `created_by` |
| `private.create_profile_for_new_user()` | Definer | None / None / None | `auth.users` trigger; defaults email users to `'Citizen'` |
| `public.create_group(text)` | Definer | None / None / **authenticated** | Creates group with hashed 7-day invite code (returned once) |
| `public.join_group(text)` | Definer | None / None / **authenticated** | Rate-limited (5/15m) join; returns JSON errors so attempts commit |
| `public.leave_group()` | Definer | None / None / **authenticated** | Removes member, cleans claims, transfers ownership or deletes empty group |
| `public.regenerate_invite_code()` | Definer | None / None / **authenticated** | Owner-only invite rotation (7-day expiry, returned once) |
| `public.get_group()` | Definer | None / None / **authenticated** | Member directory + shared fleets; masks private profiles; never exposes hash |
| `public.get_projects()` | Definer | None / None / **authenticated** | Group projects + items + contributions + activity; masks private profiles |
| `public.create_share(text, boolean, integer)` | Definer | None / None / **authenticated** | Creates/regenerates hashed 30-day share token (shown once); blocks private profiles |
| `public.get_share(text)` | Definer | None / **anon** / **authenticated** | Resolves hashed token; enforces privacy (`public`/`group`/`owner`), expiry, revocation |
| `public.revoke_share(text)` | Definer | None / None / **authenticated** | Marks user's share token(s) revoked (`revoked_at = now()`) |
| `public.save_user_state(jsonb, integer)` | Definer | None / None / **authenticated** | Optimistic-concurrency save; syncs `profiles`, `user_settings`, `fleet_ships`; revokes shares on `private` |
| `public.import_local_data(jsonb, boolean)` | Definer | None / None / **authenticated** | Transactional guest-to-account merge preserving default `private` privacy |
| `public.delete_account()` | Definer | None / None / **authenticated** | Leaves group, purges all personal rows, deletes `auth.users` row (Note: if Supabase restricts `postgres` delete on `auth.users`, pair with an Edge Function using `service_role`.) |
| `public.get_my_sign_ins()` | Definer | None / None / **authenticated** | Lists own linked Discord/email identities |

---

## 4. Realtime Publication

`supabase_realtime` includes **only**:
- `public.group_projects`
- `public.project_items`
- `public.project_contributions`
- `public.project_claims`
- `public.project_activity`

All personal tables (`profiles`, `user_settings`, `fleet_ships`, `list_items`, `erkul_builds`, `planner_queue`, `wikelo_goals`, `share_tokens`, `join_attempts`) are **excluded**.

## Round 3 fixes
- `private.guard_group_project_immutable()`: `created_by` may change only to NULL, and only when the transaction-local flag `citizen_codex.allow_project_cleanup` is `on` (missing flag is treated as off via `coalesce`). `public.delete_account()` sets the flag at its start, covering both its explicit update and the `ON DELETE SET NULL` cascade from `auth.users`. Reassignment to another user stays blocked.
- `tests.sql`: T7c (clearing `created_by` outside delete_account is blocked) and T12 (a project creator can delete their account; the project survives with `created_by` NULL). 12/12 pass on local PostgreSQL 17.

## Round 4: explicit table privileges
- `revoke all on all tables in schema public from public, anon, authenticated;` then explicit grants to `authenticated` only:
  - Personal tables (profiles, user_settings, fleet_ships, list_items, erkul_builds, planner_queue, wikelo_goals, share_tokens): SELECT only. Writes go through SECURITY DEFINER functions.
  - groups, group_members: SELECT only.
  - join_attempts: none.
  - group_projects, project_items, project_contributions, project_claims: SELECT, INSERT, UPDATE, DELETE.
  - project_activity: SELECT, INSERT.
- anon: no table privileges (share links via `get_share`). No sequence grants. Default privileges unchanged.
- T13 checks the exact grant set. `local-test-stubs.sql` mirrors the live starting grants (auto-expose off; TRUNCATE/TRIGGER/REFERENCES by default; no sequence grants). Under it the previous schema fails T7 with `permission denied for table group_projects`, matching live; the new schema passes 13/13 and applies cleanly twice.
