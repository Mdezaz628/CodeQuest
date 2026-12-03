# CodeQuest — Step-by-Step Database & Judge0 Connection Guide

Right now, **CodeQuest runs 100% locally** (`localStorage` + Pyodide Web Worker + Browser C++ sandbox fallback) so you can play every screen and all 414+ challenges immediately.

When you're ready to connect the live database & C++ sandbox server step by step:

## Step 1 — Create Supabase Project & Run SQL Migrations
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run these 3 migrations in order:
   - `supabase/migrations/001_schema.sql`
   - `supabase/migrations/002_rls.sql`
   - `supabase/migrations/003_functions.sql`

## Step 2 — Seed the 414 Challenges into Postgres
1. Export challenges or load `src/data/pythonChallenges.ts` & `src/data/cppChallenges.ts` into `public.challenges`.
2. Promote your account row in `public.profiles` (`role = 'admin'`) to manage Draft / Review / Published challenges in the Admin Panel.

## Step 3 — Connect Frontend `.env`
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Enable **Google** and **Email Magic Link** under **Authentication → Providers** in Supabase.
4. Restart `pnpm dev` — `src/lib/supabase.ts` and `src/services/dataService.ts` will automatically activate cloud sync!

## Step 4 — Start the Judge0 C++ Sandbox Proxy Server
1. Run:
   ```bash
   pnpm run judge-server
   ```
2. Vite proxies `/api/*` directly to `http://localhost:8787`, upgrading C++ execution from the local browser fallback to sandboxed Judge0 (`g++`) with rate-limiting and SHA-256 result caching.
