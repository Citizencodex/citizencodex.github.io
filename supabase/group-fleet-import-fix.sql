-- Apply separately after review. Compatible with schema-r4-1159.sql and schema-rsi-0101.sql.
-- Fixes loss of existing account ships when importing data saved before sign-in.
-- Does not change any existing user data or share private fleets.
begin;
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
notify pgrst, 'reload schema';
commit;
