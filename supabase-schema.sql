-- Interview Tracker — Supabase schema
-- Paste into Supabase SQL editor, then set VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY in .env.local

drop table if exists interviews;
drop table if exists settings;

create table interviews (
  id          text primary key,
  date        date not null,
  start_time  text not null,
  end_time    text,
  company     text not null,
  position    text not null,
  round       text not null,
  mode        text not null,
  status      text not null check (status in ('pending','passed','offer','dropped')),
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index idx_interviews_date on interviews(date);
create index idx_interviews_status on interviews(status);

create table settings (
  id          text primary key default 'default',
  intention   text default '',
  start_date  date,
  updated_at  timestamptz not null default now()
);

-- Row Level Security — anon read/write (single-user personal tool)
alter table interviews enable row level security;
alter table settings   enable row level security;

create policy "interviews_all" on interviews for all to anon using (true) with check (true);
create policy "settings_all"   on settings   for all to anon using (true) with check (true);
