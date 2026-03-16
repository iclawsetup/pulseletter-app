create extension if not exists "pgcrypto";

create table if not exists public.creator_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  public_slug text not null unique,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  source text not null,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  unique (creator_id, email)
);

create table if not exists public.newsletter_issues (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  preview_text text,
  body text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.creator_profiles enable row level security;
alter table public.subscribers enable row level security;
alter table public.newsletter_issues enable row level security;

create policy "creator_profiles_select_own"
  on public.creator_profiles
  for select
  using (auth.uid() = id);

create policy "creator_profiles_insert_own"
  on public.creator_profiles
  for insert
  with check (auth.uid() = id);

create policy "creator_profiles_update_own"
  on public.creator_profiles
  for update
  using (auth.uid() = id);

create policy "subscribers_select_own"
  on public.subscribers
  for select
  using (auth.uid() = creator_id);

create policy "subscribers_insert_own"
  on public.subscribers
  for insert
  with check (auth.uid() = creator_id);

create policy "subscribers_update_own"
  on public.subscribers
  for update
  using (auth.uid() = creator_id);

create policy "newsletter_issues_select_own"
  on public.newsletter_issues
  for select
  using (auth.uid() = creator_id);

create policy "newsletter_issues_insert_own"
  on public.newsletter_issues
  for insert
  with check (auth.uid() = creator_id);

create policy "newsletter_issues_update_own"
  on public.newsletter_issues
  for update
  using (auth.uid() = creator_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.creator_profiles (id, display_name, public_slug)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    concat(
      trim(both '-' from regexp_replace(lower(split_part(new.email, '@', 1)), '[^a-z0-9]+', '-', 'g')),
      '-',
      left(replace(new.id::text, '-', ''), 6)
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
