create extension if not exists pgcrypto;

create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  target_per_week int not null default 3,
  latitude double precision,
  longitude double precision,
  location_label text,
  created_at timestamptz not null default now()
);

alter table public.habits enable row level security;

drop policy if exists "read own habits" on public.habits;
create policy "read own habits"
on public.habits
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "insert own habits" on public.habits;
create policy "insert own habits"
on public.habits
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "update own habits" on public.habits;
create policy "update own habits"
on public.habits
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "delete own habits" on public.habits;
create policy "delete own habits"
on public.habits
for delete
to authenticated
using (auth.uid() = user_id);
