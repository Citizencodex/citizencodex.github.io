# RSI Handle Verification — Deployment Guide

This guide covers deploying the database schema updates and the `verify-rsi-handle` Supabase Edge Function for Citizen Codex (`https://citizencodex.github.io`, Supabase project ref `umkpeexkgwwnpteifyxp`).

## 1. Apply the Database Schema First

1. Open the Supabase Dashboard for project `umkpeexkgwwnpteifyxp` → **SQL Editor**.
2. Run the updated `site/supabase/schema.sql` (it is idempotent and safe to apply on top of the existing production schema).
   It adds:
   - 5 verified-RSI columns on `public.profiles` (`rsi_handle`, `rsi_org_name`, `rsi_org_sid`, `rsi_avatar_url`, `rsi_verified_at`) with format constraints and a case-insensitive unique index (`idx_profiles_rsi_handle_unique`).
   - Trigger guard in `private.guard_profile_revision()` blocking any non-`service_role` update to those 5 columns.
   - `public.rsi_verification_challenges` and `public.rsi_verification_events` with RLS enabled and **zero** grants to `anon` or `authenticated`.
   - Privacy-enforced RSI handle/org fields in `public.get_group()` and `public.get_share()`.
3. Optionally run `site/supabase/tests.sql` inside a transaction (it ends with `rollback;`) to confirm all 17 tests (T1–T17) pass.

## 2. Deploy the Edge Function (`verify-rsi-handle`)

`site/supabase/functions/verify-rsi-handle/index.ts` is a **self-contained single-file** Deno/TypeScript function with no relative imports, so both deployment routes below work.

### Route A — Supabase CLI (Recommended)

1. **Create a Supabase Personal Access Token (PAT):**
   - Go to **Supabase Dashboard → Account (top-right avatar) → Access Tokens** (`https://supabase.com/dashboard/account/tokens`).
   - Click **Generate new token**, give it a short-lived name (e.g. `codex-rsi-deploy`), and copy the `sbp_...` token.
2. **Deploy from the repo root (or `site/` where `supabase/` lives):**
   ```bash
   export SUPABASE_ACCESS_TOKEN="sbp_your_token_here"
   # Or run interactively: npx supabase login

   cd site
   npx supabase functions deploy verify-rsi-handle --project-ref umkpeexkgwwnpteifyxp
   ```
3. **Revoke the Personal Access Token** immediately after the deploy finishes in **Dashboard → Account → Access Tokens**.

### Route B — No-Token Route (Supabase Dashboard Edge Functions Editor)

Because `verify-rsi-handle/index.ts` is a single self-contained file:
1. Open **Supabase Dashboard → Edge Functions** for project `umkpeexkgwwnpteifyxp`.
2. Click **Deploy a new function → Via Editor**.
3. Set the function name to `verify-rsi-handle`.
4. Paste the entire contents of `site/supabase/functions/verify-rsi-handle/index.ts` into the editor.
5. Click **Deploy function**.

## 3. Secrets, Environment Variables & JWT Verification

- **Auto-provided secrets (no manual setup required):** Supabase automatically injects `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into every Edge Function. Do **not** paste the service role key into client code or `config.js`.
- **JWT Verification (`verify_jwt`):** **Keep JWT verification ON** (the default in both CLI and Dashboard). The function also validates the caller's `Authorization: Bearer <jwt>` token via `admin.auth.getUser(jwt)` and rejects any `user_id` / `userId` passed in the JSON body.
- **Origin Allowlist (`ALLOW_LOCAL_ORIGINS`):**
  - By default (when unset or not `"true"`), **only** `https://citizencodex.github.io` is allowed; all other `Origin` headers receive HTTP `403`.
  - Leave `ALLOW_LOCAL_ORIGINS` **unset** in production. Only set `ALLOW_LOCAL_ORIGINS=true` temporarily in a staging/local environment if testing against `http://localhost` or `http://127.0.0.1`.

## 4. Live Smoke Test

1. Sign in to `https://citizencodex.github.io` with Discord.
2. Open **Profile → RSI Account**.
3. Enter your RSI handle and click **Get verification code** — confirm a `CODEX-XXXXXXXX` code appears with a 30-minute expiry.
4. Paste the code into your public RSI bio at `https://robertsspaceindustries.com/account/profile` and save.
5. Click **Verify bio** — confirm the **Verified RSI handle** badge (and main org, if public on RSI) appears on your profile.
6. Remove the code from your RSI bio.
7. Verify privacy: while Profile privacy is **Private**, confirm another group member cannot see your RSI handle/org in Group view; switch to **Group** or **Public** and confirm it appears where permitted.
8. Test **Unlink RSI handle** and confirm the verified badge clears.

## 5. Rollback

If you need to revert RSI handle verification from production:

### 1. Delete the Edge Function
- **CLI:**
  ```bash
  npx supabase functions delete verify-rsi-handle --project-ref umkpeexkgwwnpteifyxp
  ```
- **Dashboard:** Open **Supabase Dashboard → Edge Functions → `verify-rsi-handle` → Delete**.

### 2. Revert the Database Schema
Run the following SQL in the Supabase SQL Editor:
```sql
drop function if exists public.service_set_rsi_profile(uuid, text, text, text, text, timestamptz);
drop function if exists public.service_check_rsi_rate_limit(uuid, text, integer, integer);
drop table if exists public.rsi_verification_challenges;
drop table if exists public.rsi_verification_events;
drop index if exists public.idx_profiles_rsi_handle_unique;
alter table public.profiles drop constraint if exists profiles_rsi_handle_fmt;
alter table public.profiles drop constraint if exists profiles_rsi_org_name_len;
alter table public.profiles drop constraint if exists profiles_rsi_org_sid_fmt;
alter table public.profiles drop constraint if exists profiles_rsi_avatar_url_fmt;
alter table public.profiles
  drop column if exists rsi_handle,
  drop column if exists rsi_org_name,
  drop column if exists rsi_org_sid,
  drop column if exists rsi_avatar_url,
  drop column if exists rsi_verified_at;
```

### 3. Restore Round 4 RPCs and Profile Guard
Re-apply the pre-RSI Round 4 schema (`schema-r4-1159.sql`, or `git show HEAD~1:supabase/schema.sql`) in the SQL Editor to restore `public.get_group()`, `public.get_share()`, and `private.guard_profile_revision()` to their pre-RSI state.
