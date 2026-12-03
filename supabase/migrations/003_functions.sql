-- CodeQuest Server-Side Authoritative Functions (Migration 003)
-- Enforces PRD Section 3 star/XP/streak rules on the database server.

create or replace function public.record_challenge_solve(
  p_challenge_id text,
  p_mistakes integer,
  p_hints_used integer
)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_user_id uuid := auth.uid();
  v_ch record;
  v_prev record;
  v_prof record;
  v_stars smallint;
  v_base_xp integer;
  v_mult numeric;
  v_awarded integer := 0;
  v_today date := current_date;
  v_new_streak integer := 1;
  v_freezes integer := 0;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  select * into v_ch from public.challenges where id = p_challenge_id and status = 'published';
  if not found then
    raise exception 'Published challenge not found';
  end if;

  -- Stars: 3 first-try no hints; 2 with 1 hint or 1 retry; else 1
  if p_mistakes = 0 and p_hints_used = 0 then
    v_stars := 3;
  elsif (p_mistakes + p_hints_used) = 1 then
    v_stars := 2;
  else
    v_stars := 1;
  end if;

  v_base_xp := case v_ch.type
    when 'quiz' then 5
    when 'predict_output' then 10
    when 'fill_blank' then 10
    when 'arrange_lines' then 15
    when 'bug_hunt' then 25
    when 'write_code' then 40
    else 5
  end;

  v_mult := case v_ch.level
    when 'basic' then 1.0
    when 'intermediate' then 1.5
    when 'advanced' then 2.0
    when 'expert' then 3.0
    else 1.0
  end;

  select * into v_prev from public.user_progress
    where user_id = v_user_id and challenge_id = p_challenge_id;

  if not found or coalesce(v_prev.xp_awarded, 0) = 0 then
    v_awarded := round(v_base_xp * v_mult);
  end if;

  insert into public.user_progress (
    user_id, challenge_id, language, solved, stars, attempts, hints_used, xp_awarded, last_played_at
  ) values (
    v_user_id, p_challenge_id, v_ch.language, true, v_stars, 1, p_hints_used, v_awarded, now()
  )
  on conflict (user_id, challenge_id) do update set
    solved = true,
    stars = greatest(public.user_progress.stars, excluded.stars),
    attempts = public.user_progress.attempts + 1,
    hints_used = greatest(public.user_progress.hints_used, excluded.hints_used),
    xp_awarded = public.user_progress.xp_awarded + v_awarded,
    last_played_at = now();

  select * into v_prof from public.profiles where id = v_user_id;
  v_freezes := coalesce(v_prof.streak_freezes, 0);

  if v_prof.last_solve_date = v_today then
    v_new_streak := greatest(1, coalesce(v_prof.streak, 1));
  else
    if v_prof.last_solve_date = v_today - 1 then
      v_new_streak := coalesce(v_prof.streak, 0) + 1;
    elsif v_prof.last_solve_date = v_today - 2 and v_freezes > 0 then
      v_freezes := v_freezes - 1;
      v_new_streak := coalesce(v_prof.streak, 0) + 1;
    else
      v_new_streak := 1;
    end if;

    if v_new_streak > 0 and mod(v_new_streak, 7) = 0 then
      v_freezes := v_freezes + 1;
    end if;
  end if;

  update public.profiles set
    xp = xp + v_awarded,
    xp_python = xp_python + (case when v_ch.language = 'python' then v_awarded else 0 end),
    xp_cpp = xp_cpp + (case when v_ch.language = 'cpp' then v_awarded else 0 end),
    xp_java = xp_java + (case when v_ch.language = 'java' then v_awarded else 0 end),
    streak = v_new_streak,
    longest_streak = greatest(longest_streak, v_new_streak),
    streak_freezes = v_freezes,
    last_solve_date = v_today,
    updated_at = now()
  where id = v_user_id;

  return jsonb_build_object(
    'stars', v_stars,
    'xp_awarded', v_awarded,
    'streak', v_new_streak,
    'streak_freezes', v_freezes
  );
end;
$$;
