-- Read-only editorial projection. Keep raw assets, event descriptions and
-- partners in the private schema, never in the static export or repository.
create table y27_private.annual_atlas (
  edition integer primary key check (edition = 2027),
  content jsonb not null check (jsonb_typeof(content) = 'object')
);
alter table y27_private.annual_atlas enable row level security;
revoke all on y27_private.annual_atlas from public, anon, authenticated;

create function y27_private.read_annual_atlas(session_token text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare result jsonb;
begin
  if session_token is null or session_token !~ '^[a-f0-9]{64}$'
    or not exists (
      select 1 from y27_private.sessions s
      join y27_private.accounts a on a.login = s.login
      where s.token_hash = extensions.digest(session_token, 'sha256')
        and s.expires_at > now() and a.role in ('owner', 'viewer')
    ) then
    return jsonb_build_object('error','请重新登录后查看年度地图。','code','auth');
  end if;
  select content into result from y27_private.annual_atlas where edition = 2027;
  return coalesce(result, jsonb_build_object('error','年度地图暂时无法加载，请重试。'));
end;
$$;
revoke all on function y27_private.read_annual_atlas(text) from public, anon, authenticated;
grant execute on function y27_private.read_annual_atlas(text) to anon;

-- Resolve the private function at definition time. No schema usage or table
-- access is granted to web visitors.
create function public.y27_annual_atlas(session_token text)
returns jsonb language sql stable security invoker set search_path = ''
return y27_private.read_annual_atlas(session_token);
revoke all on function public.y27_annual_atlas(text) from public, anon, authenticated;
grant execute on function public.y27_annual_atlas(text) to anon;
notify pgrst, 'reload schema';
