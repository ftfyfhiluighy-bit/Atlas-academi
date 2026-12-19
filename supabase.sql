create table public.inscriptions (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  telephone text not null,
  email text not null,
  formation text not null,
  niveau text not null,
  created_at timestamptz default now()
);
alter table public.inscriptions enable row level security;
create policy "insertion publique" on public.inscriptions for insert to anon with check (true);
