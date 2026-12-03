-- CodeQuest Supabase Schema (Migration 001)
-- Supports C++ & Python separate progress, 6 game modes, drafts, bookmarks, boss battles, and editorial review workflow.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Coder',
  avatar_emoji text not null default '🕹️',
  college text,
  role text not null default 'learner' check (role in ('learner', 'editor', 'admin')),
  active_language text not null default 'python' check (active_language in ('python', 'cpp', 'java')),
  xp integer not null default 0,
  xp_python integer not null default 0,
  xp_cpp integer not null default 0,
  xp_java integer not null default 0,
  streak integer not null default 0,
  longest_streak integer not null default 0,
  streak_freezes integer not null default 0,
  last_solve_date date,
  earned_badges jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.challenges (
  id text primary key,
  language text not null check (language in ('python', 'cpp', 'java')),
  level text not null check (level in ('basic', 'intermediate', 'advanced', 'expert')),
  topic text not null,
  type text not null check (type in ('quiz', 'predict_output', 'fill_blank', 'arrange_lines', 'bug_hunt', 'write_code')),
  title text not null,
  prompt text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  status text not null default 'draft' check (status in ('draft', 'review', 'published')),
  sort_order integer not null default 1,
  code text,
  options jsonb,
  tokens jsonb,
  lines jsonb,
  answer jsonb,
  starter_code text,
  solution_code text,
  test_cases jsonb,
  hints jsonb not null default '[]'::jsonb,
  explanation text not null,
  created_by uuid references public.profiles(id),
  reviewed_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_challenges_filter
  on public.challenges (status, language, level, topic, type);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null references public.challenges(id) on delete cascade,
  language text not null check (language in ('python', 'cpp', 'java')),
  solved boolean not null default false,
  stars smallint not null default 0 check (stars between 0 and 3),
  attempts integer not null default 0,
  failed_attempts integer not null default 0,
  hints_used integer not null default 0,
  xp_awarded integer not null default 0,
  last_played_at timestamptz not null default now(),
  unique (user_id, challenge_id)
);

create index if not exists idx_user_progress_user_lang
  on public.user_progress (user_id, language, solved);

create table if not exists public.user_drafts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null references public.challenges(id) on delete cascade,
  code text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, challenge_id)
);

create table if not exists public.user_bookmarks_notes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null references public.challenges(id) on delete cascade,
  bookmarked boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, challenge_id)
);

create table if not exists public.boss_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  language text not null check (language in ('python', 'cpp', 'java')),
  level text not null check (level in ('basic', 'intermediate', 'advanced', 'expert')),
  passed boolean not null default false,
  best_score smallint not null default 0 check (best_score between 0 and 5),
  completed_at timestamptz not null default now(),
  unique (user_id, language, level)
);

create table if not exists public.challenge_reports (
  id uuid primary key default gen_random_uuid(),
  challenge_id text not null references public.challenges(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reason text not null,
  details text,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
