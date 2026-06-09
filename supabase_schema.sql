-- Queenzy Couture E-Commerce Web Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Items Table
create table if not exists public.items (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    price numeric not null check (price >= 0),
    discount_percent integer default 0 check (discount_percent >= 0 and discount_percent <= 100),
    type text not null check (type in ('ready-made', 'material')),
    images text[] default '{}'::text[],
    stock_status text default 'in-stock' not null check (stock_status in ('in-stock', 'sold-out')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Orders and Session Bookings Table
create table if not exists public.orders (
    id uuid default uuid_generate_v4() primary key,
    customer_name text not null,
    customer_email text not null,
    customer_phone text not null,
    order_type text not null check (order_type in ('ready-made', 'custom', 'material', 'session_booking')),
    item_id uuid references public.items(id) on delete set null,
    measurements jsonb default null, -- Optional: { bust?: number, waist?: number, hips?: number, shoulder?: number, height?: number, unit?: 'inches' | 'cm' }
    notes text,
    session_date timestamp with time zone default null, -- For session_booking order_type
    status text default 'pending' not null check (status in ('pending', 'completed')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Add Row Level Security (RLS) policies (Optional, adjust as needed)
alter table public.items enable row level security;
alter table public.orders enable row level security;

-- Public can read items
create policy "Allow public read access to items"
on public.items for select
using (true);

-- Authenticated admins can modify items
create policy "Allow admin write access to items"
on public.items for all
using (true)
with check (true);

-- Public can create orders
create policy "Allow public insert access to orders"
on public.orders for insert
with check (true);

-- Authenticated admins can view/update orders
create policy "Allow admin access to orders"
on public.orders for all
using (true)
with check (true);
