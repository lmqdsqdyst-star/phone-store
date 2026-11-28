-- Run this whole file in Supabase > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'هواتف',
  price numeric(10,2) not null check (price >= 0),
  old_price numeric(10,2),
  image_url text,
  description text,
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.products enable row level security;
drop policy if exists "public can read active products" on public.products;
create policy "public can read active products" on public.products for select using (active = true or exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));
drop policy if exists "admins manage products" on public.products;
create policy "admins manage products" on public.products for all using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin)) with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));
drop policy if exists "users read own profile" on public.profiles;
create policy "users read own profile" on public.profiles for select using (id = auth.uid());
-- After creating your admin user in Supabase Authentication > Users, run:
-- insert into public.profiles (id,is_admin)
-- values ('PASTE-ADMIN-USER-UUID-HERE', true)
-- on conflict (id) do update set is_admin = true;
