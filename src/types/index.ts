export type Language = 'python' | 'cpp' | 'java';

export type Level = 'basic' | 'intermediate' | 'advanced' | 'expert';

export type GameType =
  | 'quiz'
  | 'predict_output'
  | 'fill_blank'
  | 'arrange_lines'
  | 'bug_hunt'
  | 'write_code';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type ChallengeStatus = 'draft' | 'review' | 'published';

export type ExplanationLang = 'english' | 'hinglish';

export interface TestCase {
  input: string;
  expectedOutput: string;
  hidden?: boolean;
  label?: string;
}

export interface Challenge {
  id: string;
  language: Language;
  level: Level;
  topic: string;
  type: GameType;
  title: string;
  prompt: string;
  difficulty: Difficulty;
  status: ChallengeStatus;
  order: number;
  code?: string;
  options?: string[];
  tokens?: string[];
  lines?: string[];
  answer?: string | string[];
  starterCode?: string;
  solutionCode?: string;
  testCases?: TestCase[];
  hints: [string, string, string];
  explanation: string;
  explanationHinglish: string;
}

export interface TopicMeta {
  id: string;
  name: string;
  level: Level;
  language: Language;
  tagline: string;
  order: number;
  category?: 'core' | 'dsa' | 'aiml';
}

export interface ChallengeProgress {
  challengeId: string;
  language: Language;
  solved: boolean;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
  failedAttempts: number;
  hintsUsed: number;
  xpAwarded: number;
  lastPlayedAt: string;
}

export interface ChallengeReport {
  id: string;
  challengeId: string;
  reason: string;
  details: string;
  createdAt: string;
  resolved: boolean;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  language: Language | 'dsa' | 'aiml';
  difficulty: Difficulty;
  prompt: string;
  code?: string;
  options: string[];
  answer: string;
  explanation: string;
  explanationHinglish: string;
}

export interface QuizSetAttempt {
  setNumber: number; // 1..90
  score: number;
  total: number;
  completedAt: string;
}

export type InterviewCategory = 'dsa' | 'cpp_oop' | 'java_oop' | 'python_core' | 'aiml' | 'cs_hr';

export interface InterviewConceptGroup {
  label: string;
  keywords: string[];
  weight: number;
}

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  difficulty: Difficulty;
  roleTag: string;
  question: string;
  contextHint: string;
  maxMarks: number;
  conceptGroups: InterviewConceptGroup[];
  modelAnswerEnglish: string;
  modelAnswerHinglish: string;
}

export interface InterviewEvaluation {
  questionId: string;
  userReply: string;
  marks: number;
  maxMarks: number;
  verdict: 'Strong Hire' | 'Good — Add Depth' | 'Needs Polish' | 'Review Concept';
  matchedConcepts: string[];
  missingConcepts: string[];
  feedbackEnglish: string;
  feedbackHinglish: string;
  answeredAt: string;
}

export interface UserProfile {
  id: string;
  authenticated: boolean;
  displayName: string;
  email: string;
  branch: string;
  role: 'learner' | 'editor' | 'admin';
  activeLanguage: Language;
  preferredExplanationLang: ExplanationLang;
  fingerprintEnabled: boolean;
  fingerprintCredentialId?: string;
  xp: number;
  xpByLanguage: Record<Language, number>;
  streak: number;
  longestStreak: number;
  lastSolveDate: string | null;
  solveDates: string[];
  syncStatus: 'local-ready' | 'synced' | 'pending-sync';
}

export interface ExecutionResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  runtimeMs: number;
  engine: 'pyodide-worker' | 'judge0-server' | 'local-sandbox-fallback';
  testResults?: {
    label: string;
    passed: boolean;
    hidden: boolean;
    input: string;
    expected: string;
    actual: string;
  }[];
}

export type AppScreen =
  | 'learn'
  | 'quiz'
  | 'interview'
  | 'challenge'
  | 'profile'
  | 'admin';

export interface ActiveSession {
  mode: 'topic' | 'problem_bank' | 'mistakes';
  challenges: Challenge[];
  currentIndex: number;
  title?: string;
  topicMeta?: {
    topicId: string;
    level: Level;
    difficulty: Difficulty | 'all';
  };
}
