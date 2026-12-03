import { CURRICULUM_TOPICS, GAME_TYPE_META, LEVEL_META } from '../data/curriculum';
import type {
  Challenge,
  ChallengeProgress,
  Difficulty,
  GameType,
  Language,
  Level,
  QuizQuestion,
  TopicMeta,
} from '../types';

export function todayIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function diffDays(isoA: string, isoB: string): number {
  const [ya, ma, da] = isoA.split('-').map(Number);
  const [yb, mb, db] = isoB.split('-').map(Number);
  return Math.round((Date.UTC(yb, mb - 1, db) - Date.UTC(ya, ma - 1, da)) / 86_400_000);
}

export function calculateStars(mistakes: number, hintsUsed: number): 1 | 2 | 3 {
  if (mistakes === 0 && hintsUsed === 0) return 3;
  if (mistakes + hintsUsed === 1) return 2;
  return 1;
}

export function calculateXp(
  type: GameType,
  level: Level,
  alreadyPaidXp: boolean
): number {
  if (alreadyPaidXp) return 0;
  return Math.round(GAME_TYPE_META[type].baseXp * LEVEL_META[level].multiplier);
}

export interface TopicProgressBreakdown {
  solved: number;
  total: number;
  stars: number;
  maxStars: number;
  easyTotal: number;
  easySolved: number;
  mediumTotal: number;
  mediumSolved: number;
  hardTotal: number;
  hardSolved: number;
}

export function getTopicChallenges(
  challenges: Challenge[],
  language: Language,
  level: Level,
  topicId: string,
  difficulty: Difficulty | 'all' = 'all'
): Challenge[] {
  return challenges
    .filter(
      (c) =>
        c.status === 'published' &&
        c.language === language &&
        c.level === level &&
        c.topic === topicId &&
        (difficulty === 'all' || c.difficulty === difficulty)
    )
    .sort((a, b) => a.order - b.order);
}

/**
 * Single O(N) pass across all published challenges for the active language,
 * computing total & per-difficulty solved stats for every topic key `${level}:${topic}`.
 */
export function buildTopicStatsMap(
  challenges: Challenge[],
  language: Language,
  progressMap: Record<string, ChallengeProgress>
): Record<string, TopicProgressBreakdown> {
  const map: Record<string, TopicProgressBreakdown> = {};
  for (const ch of challenges) {
    if (ch.status !== 'published' || ch.language !== language) continue;
    const key = `${ch.level}:${ch.topic}`;
    let entry = map[key];
    if (!entry) {
      entry = {
        solved: 0,
        total: 0,
        stars: 0,
        maxStars: 0,
        easyTotal: 0,
        easySolved: 0,
        mediumTotal: 0,
        mediumSolved: 0,
        hardTotal: 0,
        hardSolved: 0,
      };
      map[key] = entry;
    }
    const p = progressMap[ch.id];
    const isSolved = Boolean(p?.solved);
    entry.total++;
    entry.maxStars += 3;
    if (isSolved) entry.solved++;
    if (p) entry.stars += p.stars;
    if (ch.difficulty === 'easy') {
      entry.easyTotal++;
      if (isSolved) entry.easySolved++;
    } else if (ch.difficulty === 'medium') {
      entry.mediumTotal++;
      if (isSolved) entry.mediumSolved++;
    } else {
      entry.hardTotal++;
      if (isSolved) entry.hardSolved++;
    }
  }
  return map;
}

export function getTopicProgressStats(
  topicId: string,
  language: Language,
  level: Level,
  challenges: Challenge[],
  progressMap: Record<string, ChallengeProgress>
): { solved: number; total: number; stars: number; maxStars: number } {
  const list = getTopicChallenges(challenges, language, level, topicId);
  let solved = 0;
  let stars = 0;
  for (const ch of list) {
    const p = progressMap[ch.id];
    if (p?.solved) solved++;
    if (p) stars += p.stars;
  }
  return { solved, total: list.length, stars, maxStars: list.length * 3 };
}

export function getWeakTopics(
  language: Language,
  challenges: Challenge[],
  progressMap: Record<string, ChallengeProgress>
): { topic: TopicMeta; failedAttempts: number; failedChallenges: Challenge[] }[] {
  const map: Record<string, { failedAttempts: number; failedChallenges: Challenge[] }> = {};
  for (const ch of challenges) {
    if (ch.language !== language || ch.status !== 'published') continue;
    const p = progressMap[ch.id];
    if (p && p.failedAttempts > 0) {
      if (!map[ch.topic]) map[ch.topic] = { failedAttempts: 0, failedChallenges: [] };
      map[ch.topic].failedAttempts += p.failedAttempts;
      map[ch.topic].failedChallenges.push(ch);
    }
  }

  return Object.entries(map)
    .map(([topicId, info]) => {
      const meta = CURRICULUM_TOPICS.find(
        (t) => t.language === language && t.id === topicId
      );
      return meta ? { topic: meta, ...info } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .sort((a, b) => b.failedAttempts - a.failedAttempts);
}

export function getStreakTransition(
  lastSolveDate: string | null,
  currentStreak: number,
  currentLongest: number,
  todayStr = todayIsoDate()
): { streak: number; longestStreak: number } {
  if (lastSolveDate === todayStr) {
    return {
      streak: Math.max(1, currentStreak),
      longestStreak: Math.max(1, currentLongest),
    };
  }
  const gap = lastSolveDate ? diffDays(lastSolveDate, todayStr) : 999;
  const nextStreak = gap === 1 ? currentStreak + 1 : 1;
  return {
    streak: nextStreak,
    longestStreak: Math.max(currentLongest, nextStreak),
  };
}

/**
 * Mulberry32 deterministic PRNG for building 90 distinct 30-question random quiz sets across ALL topics.
 */
function seededRandom(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const TOTAL_QUIZ_SETS = 90;
export const QUIZ_QUESTIONS_PER_SET = 30;

export function buildQuizSetQuestions(
  quizBank: QuizQuestion[],
  setNumber: number,
  rerollSalt = 0,
  count = QUIZ_QUESTIONS_PER_SET
): QuizQuestion[] {
  if (quizBank.length === 0) return [];
  const rand = seededRandom(setNumber * 104729 + rerollSalt * 7919 + 17);
  const copy = [...quizBank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}
