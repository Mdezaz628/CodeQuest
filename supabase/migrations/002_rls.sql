-- CodeQuest Row Level Security Policies (Migration 002)

alter table public.profiles enable row level security;
alter table public.challenges enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_drafts enable row level security;
alter table public.user_bookmarks_notes enable row level security;
alter table public.boss_attempts enable row level security;
alter table public.challenge_reports enable row level security;

-- Helper function checking if current user is editor or admin
create or replace function public.is_editorial_staff()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('editor', 'admin')
  );
$$;

-- Profiles: users read public leaderboard fields or manage their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_editorial_staff());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own safe profile fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Challenges: anyone reads published; editors/admins manage draft/review/published
create policy "Public reads published challenges"
  on public.challenges for select
  using (status = 'published' or public.is_editorial_staff());

create policy "Editors and admins insert challenges"
  on public.challenges for insert
  with check (public.is_editorial_staff());

create policy "Editors and admins update challenges"
  on public.challenges for update
  using (public.is_editorial_staff());

create policy "Admins delete challenges"
  on public.challenges for delete
  using (exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  ));

-- User Progress: users read/upsert their own progress
create policy "Users manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Drafts: strict owner-only access
create policy "Users manage own drafts"
  on public.user_drafts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Bookmarks & Notes: strict owner-only access
create policy "Users manage own bookmarks and notes"
  on public.user_bookmarks_notes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Boss Attempts: owner access
create policy "Users manage own boss attempts"
  on public.boss_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Challenge Reports: anyone signed in can report; editors/admins view & resolve
create policy "Authenticated users submit reports"
  on public.challenge_reports for insert
  with check (auth.uid() is not null);

create policy "Staff view and resolve reports"
  on public.challenge_reports for select
  using (public.is_editorial_staff() or auth.uid() = reporter_id);

create policy "Staff update reports"
  on public.challenge_reports for update
  using (public.is_editorial_staff());
