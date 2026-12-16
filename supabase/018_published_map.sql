-- Release snapshot only. Editing the Workshop or its internal atlas must never
-- implicitly publish a new project, brief, note or image.
create table public.y27_published_map (
  edition integer primary key check (edition = 2027),
  report jsonb not null check (
    jsonb_typeof(report) = 'object'
    and report ?& array['quarters', 'events', 'nodes', 'gallery', 'images', 'credits']
    and (report - array['quarters', 'events', 'nodes', 'gallery', 'images', 'credits']) = '{}'::jsonb
  ),
  projects jsonb not null check (
    jsonb_typeof(projects) = 'array'
    and not jsonb_path_exists(projects,
      '$[*].keyvalue().key ? (@ != "code" && @ != "tier" && @ != "name" && @ != "start" && @ != "end" && @ != "status")')
  )
);
alter table public.y27_published_map enable row level security;
revoke all on public.y27_published_map from public, anon, authenticated;
grant select (edition, report, projects) on public.y27_published_map to anon;
create policy "Read the published 2027 map" on public.y27_published_map
  for select to anon using (edition = 2027);
notify pgrst, 'reload schema';
