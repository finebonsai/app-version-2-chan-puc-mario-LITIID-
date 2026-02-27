-- BetterMind Supabase Schema

-- Extensions
create extension if not exists "uuid-ossp";

-- 1. Users table (Extends Supabase auth.users)
-- We store role and profile info here
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text not null,
  role text check (role in ('user', 'professional', 'admin')) default 'user',
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Professionals table
-- Extended profile for users with role = 'professional'
create table public.professionals (
  id uuid references public.users(id) on delete cascade primary key,
  specialty text not null,
  bio text,
  experience_years integer,
  hourly_rate numeric(10,2),
  location text,
  is_verified boolean default false
);

-- 3. Blogs table
create table public.blogs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  content text not null,
  author_id uuid references public.professionals(id) on delete cascade not null,
  image_url text,
  published_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Messages table
create table public.messages (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  professional_id uuid references public.professionals(id) on delete cascade not null,
  sender_id uuid references public.users(id) on delete cascade not null, -- can be user_id or professional_id (user table handles both)
  content text not null,
  is_read boolean default false,
  sent_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Appointments table
create table public.appointments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  professional_id uuid references public.professionals(id) on delete cascade not null,
  appointment_date timestamp with time zone not null,
  status text check (status in ('pending', 'confirmed', 'completed', 'cancelled')) default 'pending',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Setup Row Level Security (RLS) policies (Basic placeholders for production setup)
alter table public.users enable row level security;
alter table public.professionals enable row level security;
alter table public.blogs enable row level security;
alter table public.messages enable row level security;
alter table public.appointments enable row level security;

-- Example broad policies for initial development (Should be tightened for production)
create policy "Public blogs are viewable by everyone." on public.blogs for select using (true);
create policy "Users can view their own profile." on public.users for select using (auth.uid() = id);
create policy "Public professionals are viewable by everyone." on public.professionals for select using (true);
