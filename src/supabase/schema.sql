-- [ADI] Jalankan SEKALI di Supabase Dashboard -> SQL Editor -> New query -> Run

-- 1. Tabel trips (perjalanan yang disimpan user)
create table if not exists trips (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null default auth.uid(),
  city text not null,
  days integer not null,
  travelers integer not null default 1,
  categories text[] not null default '{}',
  total_per_person integer not null default 0,
  start_date date, -- tanggal berangkat (untuk pengingat H-3)
  status text not null default 'planned' check (status in ('planned', 'done')),
  created_at timestamptz not null default timezone('utc', now())
);

-- 2. Aktifkan Row Level Security
alter table trips enable row level security;

-- 3. Policy: user hanya boleh akses baris miliknya (auth.uid() = user_id)
drop policy if exists "read own trips" on trips;
create policy "read own trips" on trips for select using (auth.uid() = user_id);

drop policy if exists "insert own trips" on trips;
create policy "insert own trips" on trips for insert with check (auth.uid() = user_id);

drop policy if exists "update own trips" on trips;
create policy "update own trips" on trips for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "delete own trips" on trips;
create policy "delete own trips" on trips for delete using (auth.uid() = user_id);

-- [NEW] Kalau tabel trips SUDAH dibuat sebelumnya, jalankan baris ini sekali saja:
alter table trips add column if not exists start_date date;


-- [M6] Tabel push_tokens: ExponentPushToken tiap perangkat milik user (untuk push jarak jauh)
create table if not exists push_tokens (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null default auth.uid(),
  token text not null,
  platform text,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, token)
);

alter table push_tokens enable row level security;

drop policy if exists "read own tokens" on push_tokens;
create policy "read own tokens" on push_tokens for select using (auth.uid() = user_id);

drop policy if exists "insert own tokens" on push_tokens;
create policy "insert own tokens" on push_tokens for insert with check (auth.uid() = user_id);

drop policy if exists "update own tokens" on push_tokens;
create policy "update own tokens" on push_tokens for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "delete own tokens" on push_tokens;
create policy "delete own tokens" on push_tokens for delete using (auth.uid() = user_id);

-- =====================================================================
-- Role-based access control (Admin vs Traveler)
-- Jalankan SEKALI di Supabase -> SQL Editor (setelah tabel trips dibuat).
-- =====================================================================
create table if not exists user_roles (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null default 'traveler' check (role in ('admin', 'traveler'))
);
alter table user_roles enable row level security;

-- User hanya boleh MEMBACA role miliknya. Tidak ada policy insert/update/delete,
-- jadi role tidak bisa diubah dari aplikasi.
drop policy if exists "read own role" on user_roles;
create policy "read own role" on user_roles for select using (auth.uid() = user_id);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid() and role = 'admin');
$$;

-- Admin: melihat 100 trip terbaru dari semua user
create or replace function admin_list_trips()
returns table (id uuid, email text, city text, days integer, status text, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then
    raise exception 'Admin only';
  end if;
  return query
    select t.id, u.email::text, t.city, t.days, t.status, t.created_at
    from trips t join auth.users u on u.id = t.user_id
    order by t.created_at desc
    limit 100;
end;
$$;

-- Admin: menghapus trip milik siapa pun
create or replace function admin_delete_trip(trip_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then
    raise exception 'Admin only';
  end if;
  delete from trips where trips.id = trip_id;
end;
$$;

-- JADIKAN ADMIN: daftar dulu lewat aplikasi, ganti emailnya, lalu jalankan.
-- insert into user_roles (user_id, role)
-- select id, 'admin' from auth.users where email = 'admin@email.com'
-- on conflict (user_id) do update set role = 'admin';
