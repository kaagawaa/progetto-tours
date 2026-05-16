create extension if not exists pgcrypto;

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  booking_reference text unique not null,
  locale text not null check (locale in ('en','it','fr','de','es')),
  full_name text not null,
  email text not null,
  preferred_language text not null,
  tour_date date not null,
  start_time time not null,
  duration_hours integer not null check (duration_hours between 1 and 3),
  guest_count integer not null check (guest_count >= 1),
  pickup_address text,
  total_price numeric(10,2) not null,
  booking_status text not null default 'pending',
  payment_status text not null default 'pending',
  created_at timestamptz not null default now()
);
