import { INITIAL_CHALLENGES } from '../data/challenges';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type {
  Challenge,
  ChallengeProgress,
  ChallengeReport,
  ExplanationLang,
  InterviewEvaluation,
  QuizSetAttempt,
  UserProfile,
} from '../types';

export interface AppSnapshot {
  version: number;
  profile: UserProfile;
  progress: Record<string, ChallengeProgress>;
  drafts: Record<string, string>;
  bookmarks: string[];
  notes: Record<string, string>;
  quizAttempts: QuizSetAttempt[];
  interviewEvaluations: Record<string, InterviewEvaluation>;
  reports: ChallengeReport[];
  customChallenges: Challenge[];
  lastChallengeId: string | null;
}

const STORAGE_KEY = 'codequest.studio.v2';

export function createDefaultProfile(): UserProfile {
  return {
    id: `stu-${Math.random().toString(36).slice(2, 10)}`,
    authenticated: false,
    displayName: 'Student',
    email: '',
    branch: 'B.Tech CSE (AI & ML)',
    role: 'admin',
    activeLanguage: 'python',
    preferredExplanationLang: 'english',
    fingerprintEnabled: false,
    xp: 0,
    xpByLanguage: { python: 0, cpp: 0, java: 0 },
    streak: 0,
    longestStreak: 0,
    lastSolveDate: null,
    solveDates: [],
    syncStatus: 'local-ready',
  };
}

export function createDefaultSnapshot(): AppSnapshot {
  return {
    version: 2,
    profile: createDefaultProfile(),
    progress: {},
    drafts: {},
    bookmarks: [],
    notes: {},
    quizAttempts: [],
    interviewEvaluations: {},
    reports: [],
    customChallenges: [],
    lastChallengeId: null,
  };
}

export function loadLocalSnapshot(): AppSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSnapshot();
    const parsed = JSON.parse(raw) as Partial<AppSnapshot>;
    const def = createDefaultSnapshot();
    return {
      ...def,
      ...parsed,
      profile: {
        ...def.profile,
        ...(parsed.profile || {}),
        xpByLanguage: {
          ...def.profile.xpByLanguage,
          ...(parsed.profile?.xpByLanguage || {}),
        },
      },
    };
  } catch {
    return createDefaultSnapshot();
  }
}

export function saveLocalSnapshot(snapshot: AppSnapshot): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors
  }
}

export function mergeChallenges(customChallenges: Challenge[]): Challenge[] {
  const byId = new Map<string, Challenge>();
  for (const ch of INITIAL_CHALLENGES) {
    byId.set(ch.id, ch);
  }
  for (const ch of customChallenges) {
    byId.set(ch.id, ch);
  }
  return Array.from(byId.values());
}

export async function syncSnapshotToSupabase(snapshot: AppSnapshot): Promise<{
  synced: boolean;
  reason?: string;
}> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    return { synced: false, reason: 'Local persistence active — connect Supabase when ready.' };
  }
  const { data: sessionData } = await client.auth.getSession();
  const user = sessionData?.session?.user;
  if (!user) {
    return { synced: false, reason: 'Sign in with Supabase credentials to sync across devices.' };
  }

  try {
    await client.from('profiles').upsert({
      id: user.id,
      display_name: snapshot.profile.displayName,
      college: snapshot.profile.branch,
      active_language: snapshot.profile.activeLanguage,
      xp: snapshot.profile.xp,
      streak: snapshot.profile.streak,
      longest_streak: snapshot.profile.longestStreak,
      last_solve_date: snapshot.profile.lastSolveDate,
    });

    const rows = Object.values(snapshot.progress).map((p) => ({
      user_id: user.id,
      challenge_id: p.challengeId,
      language: p.language,
      solved: p.solved,
      stars: p.stars,
      attempts: p.attempts,
      failed_attempts: p.failedAttempts,
      hints_used: p.hintsUsed,
      xp_awarded: p.xpAwarded,
      last_played_at: p.lastPlayedAt,
    }));
    if (rows.length > 0) {
      await client.from('user_progress').upsert(rows, { onConflict: 'user_id,challenge_id' });
    }
    return { synced: true };
  } catch (err) {
    return {
      synced: false,
      reason: err instanceof Error ? err.message : 'Sync failed',
    };
  }
}

export function getExplanationText(
  english: string,
  hinglish: string,
  lang: ExplanationLang
): string {
  return lang === 'hinglish' ? hinglish || english : english;
}
