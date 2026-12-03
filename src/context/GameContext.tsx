import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  enterWithEmailPassword,
  registerFingerprintCredential,
  verifyFingerprintUnlock,
} from '../services/authService';
import {
  type AppSnapshot,
  loadLocalSnapshot,
  mergeChallenges,
  saveLocalSnapshot,
  syncSnapshotToSupabase,
} from '../services/dataService';
import {
  calculateStars,
  calculateXp,
  getStreakTransition,
  todayIsoDate,
} from '../services/gameEngine';
import { warmupPythonSandbox } from '../services/codeRunner';
import type {
  ActiveSession,
  AppScreen,
  Challenge,
  ChallengeProgress,
  ChallengeReport,
  Difficulty,
  ExplanationLang,
  InterviewEvaluation,
  Language,
  Level,
  QuizSetAttempt,
} from '../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface GameContextValue {
  screen: AppScreen;
  setScreen: (s: AppScreen) => void;
  snapshot: AppSnapshot;
  challenges: Challenge[];
  publishedChallenges: Challenge[];
  activeLanguage: Language;
  setActiveLanguage: (lang: Language) => void;
  explanationLang: ExplanationLang;
  setExplanationLang: (lang: ExplanationLang) => void;
  enteredTopic: { topicId: string; level: Level } | null;
  setEnteredTopic: (t: { topicId: string; level: Level } | null) => void;
  topicDifficultyFilter: Difficulty | 'all';
  setTopicDifficultyFilter: (diff: Difficulty | 'all') => void;
  activeSession: ActiveSession | null;
  toast: { message: string; kind: 'ok' | 'info' | 'err' } | null;
  showToast: (message: string, kind?: 'ok' | 'info' | 'err') => void;

  // Auth & Biometric Lock
  loginOrSignupEmail: (
    email: string,
    password: string,
    name?: string
  ) => Promise<{ ok: boolean; email: string; displayName: string; error?: string }>;
  enableFingerprintForUser: (email: string, displayName: string) => Promise<boolean>;
  disableFingerprint: () => void;
  unlockFingerprint: () => Promise<boolean>;
  lockApp: () => void;
  signOutFull: () => void;

  // PWA Installation & Offline Status
  canInstallPwa: boolean;
  isStandalonePwa: boolean;
  isOnline: boolean;
  offlineReady: boolean;
  pyodideCached: boolean;
  cachePythonForOffline: () => Promise<boolean>;
  promptInstallPwa: () => Promise<void>;

  // Navigation / Launchers
  startTopicPlay: (
    topicId: string,
    level: Level,
    startChallengeId?: string,
    difficulty?: Difficulty | 'all'
  ) => void;
  startProblemSet: (list: Challenge[], title: string, startIndex?: number) => void;
  startMistakeRevision: (topicId?: string) => void;
  advanceSession: () => void;
  exitChallengeTo: (target: AppScreen) => void;

  // Challenge Actions
  recordChallengeSolve: (
    challenge: Challenge,
    passed: boolean,
    mistakesBeforePass: number,
    hintsUsed: number
  ) => { stars: 0 | 1 | 2 | 3; xpEarned: number };
  saveDraft: (challengeId: string, code: string) => void;
  toggleBookmark: (challengeId: string) => void;
  saveNote: (challengeId: string, note: string) => void;
  submitReport: (challengeId: string, reason: string, details: string) => void;

  // Quiz Arena & Interview Prep
  recordQuizSetAttempt: (attempt: QuizSetAttempt) => void;
  recordInterviewEval: (ev: InterviewEvaluation) => void;

  // Cloud Sync & Admin
  triggerManualSync: () => Promise<void>;
  upsertChallenge: (ch: Challenge) => void;
  resolveReport: (reportId: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [snapshot, setSnapshot] = useState<AppSnapshot>(() => loadLocalSnapshot());
  const [screen, setScreen] = useState<AppScreen>('learn');
  const [enteredTopic, setEnteredTopic] = useState<{ topicId: string; level: Level } | null>(null);
  const [topicDifficultyFilter, setTopicDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [toast, setToast] = useState<{ message: string; kind: 'ok' | 'info' | 'err' } | null>(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineReady, setOfflineReady] = useState<boolean>(() =>
    Capacitor.isNativePlatform()
  );
  const [pyodideCached, setPyodideCached] = useState<boolean>(false);

  const isStandalonePwa = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone)
    );
  }, []);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onSwReady = () => setOfflineReady(true);

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('codequest:offline-ready', onSwReady);

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setOfflineReady(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('codequest:offline-ready', onSwReady);
    };
  }, []);

  const cachePythonForOffline = useCallback(async () => {
    const ok = await warmupPythonSandbox();
    setPyodideCached(ok);
    setToast({
      message: ok
        ? '🐍 Python WASM sandbox cached for 100% offline coding!'
        : 'Connect online briefly once to cache Python WASM.',
      kind: ok ? 'ok' : 'info',
    });
    return ok;
  }, []);

  const promptInstallPwa = useCallback(async () => {
    if (!deferredInstallPrompt) return;
    await deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setToast({ message: 'CodeQuest installed on your device.', kind: 'ok' });
      setDeferredInstallPrompt(null);
    }
  }, [deferredInstallPrompt]);

  const showToast = useCallback((message: string, kind: 'ok' | 'info' | 'err' = 'info') => {
    setToast({ message, kind });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    saveLocalSnapshot(snapshot);
  }, [snapshot]);

  const challenges = useMemo(
    () => mergeChallenges(snapshot.customChallenges),
    [snapshot.customChallenges]
  );

  const publishedChallenges = useMemo(
    () => challenges.filter((c) => c.status === 'published'),
    [challenges]
  );

  const activeLanguage = snapshot.profile.activeLanguage;
  const explanationLang = snapshot.profile.preferredExplanationLang || 'english';

  const setActiveLanguage = useCallback((lang: Language) => {
    setEnteredTopic(null);
    setTopicDifficultyFilter('all');
    setSnapshot((prev) => ({
      ...prev,
      profile: { ...prev.profile, activeLanguage: lang },
    }));
  }, []);

  const setExplanationLang = useCallback((lang: ExplanationLang) => {
    setSnapshot((prev) => ({
      ...prev,
      profile: { ...prev.profile, preferredExplanationLang: lang },
    }));
  }, []);

  // Auth Actions
  const loginOrSignupEmail = useCallback(
    async (email: string, password: string, name?: string) => {
      const res = await enterWithEmailPassword(email, password, name);
      if (res.ok) {
        setSnapshot((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            authenticated: true,
            email: res.email,
            displayName: res.displayName,
          },
        }));
      }
      return res;
    },
    []
  );

  const enableFingerprintForUser = useCallback(async (email: string, displayName: string) => {
    const reg = await registerFingerprintCredential(email, displayName);
    if (!reg.ok) return false;
    setSnapshot((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        fingerprintEnabled: true,
        fingerprintCredentialId: reg.credentialId,
      },
    }));
    showToast('Fingerprint unlock enabled.', 'ok');
    return true;
  }, [showToast]);

  const disableFingerprint = useCallback(() => {
    setSnapshot((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        fingerprintEnabled: false,
        fingerprintCredentialId: undefined,
      },
    }));
    showToast('Fingerprint unlock turned off.', 'info');
  }, [showToast]);

  const unlockFingerprint = useCallback(async () => {
    const res = await verifyFingerprintUnlock(snapshot.profile.fingerprintCredentialId);
    if (!res.ok) return false;
    setSnapshot((prev) => ({
      ...prev,
      profile: { ...prev.profile, authenticated: true },
    }));
    return true;
  }, [snapshot.profile.fingerprintCredentialId]);

  const lockApp = useCallback(() => {
    setSnapshot((prev) => ({
      ...prev,
      profile: { ...prev.profile, authenticated: false },
    }));
    setActiveSession(null);
  }, []);

  const signOutFull = useCallback(() => {
    setSnapshot((prev) => ({
      ...prev,
      profile: { ...prev.profile, authenticated: false },
    }));
    setActiveSession(null);
  }, []);

  // Session Launchers
  const startProblemSet = useCallback(
    (list: Challenge[], title: string, startIndex = 0) => {
      if (list.length === 0) {
        showToast('No challenges match this selection.', 'info');
        return;
      }
      setActiveSession({
        mode: 'problem_bank',
        challenges: list,
        currentIndex: Math.max(0, Math.min(startIndex, list.length - 1)),
        title,
      });
      setSnapshot((prev) => ({ ...prev, lastChallengeId: list[startIndex]?.id || list[0].id }));
      setScreen('challenge');
    },
    [showToast]
  );

  const startTopicPlay = useCallback(
    (
      topicId: string,
      level: Level,
      startChallengeId?: string,
      difficulty: Difficulty | 'all' = 'all'
    ) => {
      const list = publishedChallenges
        .filter(
          (c) =>
            c.language === activeLanguage &&
            c.level === level &&
            c.topic === topicId &&
            (difficulty === 'all' || c.difficulty === difficulty)
        )
        .sort((a, b) => a.order - b.order);

      if (list.length === 0) {
        showToast('No challenges found matching this difficulty in this topic yet.', 'info');
        return;
      }
      setEnteredTopic({ topicId, level });
      setTopicDifficultyFilter(difficulty);

      const idx = startChallengeId
        ? Math.max(0, list.findIndex((c) => c.id === startChallengeId))
        : Math.max(0, list.findIndex((c) => !snapshot.progress[c.id]?.solved));

      setActiveSession({
        mode: 'topic',
        challenges: list,
        currentIndex: idx === -1 ? 0 : idx,
        title: topicId.replace(/_/g, ' '),
        topicMeta: { topicId, level, difficulty },
      });
      setSnapshot((prev) => ({ ...prev, lastChallengeId: list[idx === -1 ? 0 : idx].id }));
      setScreen('challenge');
    },
    [activeLanguage, publishedChallenges, showToast, snapshot.progress]
  );

  const startMistakeRevision = useCallback(
    (topicId?: string) => {
      const failed = publishedChallenges.filter((c) => {
        if (c.language !== activeLanguage) return false;
        if (topicId && c.topic !== topicId) return false;
        const p = snapshot.progress[c.id];
        return Boolean(p && p.failedAttempts > 0);
      });
      if (failed.length === 0) {
        showToast('No missed challenges to revise right now.', 'ok');
        return;
      }
      setActiveSession({
        mode: 'mistakes',
        challenges: failed,
        currentIndex: 0,
        title: 'Mistake Revision',
      });
      setScreen('challenge');
    },
    [activeLanguage, publishedChallenges, showToast, snapshot.progress]
  );

  const recordChallengeSolve = useCallback(
    (
      challenge: Challenge,
      passed: boolean,
      mistakesBeforePass: number,
      hintsUsed: number
    ) => {
      const prevProg: ChallengeProgress = snapshot.progress[challenge.id] || {
        challengeId: challenge.id,
        language: challenge.language,
        solved: false,
        stars: 0,
        attempts: 0,
        failedAttempts: 0,
        hintsUsed: 0,
        xpAwarded: 0,
        lastPlayedAt: new Date().toISOString(),
      };

      if (!passed) {
        const updatedProg: ChallengeProgress = {
          ...prevProg,
          attempts: prevProg.attempts + 1,
          failedAttempts: prevProg.failedAttempts + 1,
          hintsUsed: Math.max(prevProg.hintsUsed, hintsUsed),
          lastPlayedAt: new Date().toISOString(),
        };
        setSnapshot((prev) => ({
          ...prev,
          progress: { ...prev.progress, [challenge.id]: updatedProg },
          lastChallengeId: challenge.id,
        }));
        return { stars: 0 as const, xpEarned: 0 };
      }

      const stars = calculateStars(mistakesBeforePass, hintsUsed);
      const alreadyPaid = prevProg.xpAwarded > 0;
      const xpEarned = calculateXp(challenge.type, challenge.level, alreadyPaid);
      const bestStars = Math.max(prevProg.stars, stars) as 0 | 1 | 2 | 3;

      const updatedProg: ChallengeProgress = {
        ...prevProg,
        solved: true,
        stars: bestStars,
        attempts: prevProg.attempts + 1,
        hintsUsed: Math.max(prevProg.hintsUsed, hintsUsed),
        xpAwarded: prevProg.xpAwarded + xpEarned,
        lastPlayedAt: new Date().toISOString(),
      };

      const today = todayIsoDate();
      const streakRes = getStreakTransition(
        snapshot.profile.lastSolveDate,
        snapshot.profile.streak,
        snapshot.profile.longestStreak,
        today
      );

      setSnapshot((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpEarned,
          xpByLanguage: {
            ...prev.profile.xpByLanguage,
            [challenge.language]: (prev.profile.xpByLanguage[challenge.language] || 0) + xpEarned,
          },
          streak: streakRes.streak,
          longestStreak: streakRes.longestStreak,
          lastSolveDate: today,
          solveDates: prev.profile.solveDates.includes(today)
            ? prev.profile.solveDates
            : [...prev.profile.solveDates, today],
          syncStatus: 'pending-sync',
        },
        progress: { ...prev.progress, [challenge.id]: updatedProg },
        lastChallengeId: challenge.id,
      }));

      return { stars, xpEarned };
    },
    [snapshot.profile, snapshot.progress]
  );

  const advanceSession = useCallback(() => {
    if (!activeSession) {
      setScreen('learn');
      return;
    }
    if (activeSession.currentIndex + 1 < activeSession.challenges.length) {
      const nextIdx = activeSession.currentIndex + 1;
      setActiveSession({ ...activeSession, currentIndex: nextIdx });
      setSnapshot((prev) => ({ ...prev, lastChallengeId: activeSession.challenges[nextIdx].id }));
    } else {
      setActiveSession(null);
      setScreen('learn');
      showToast('Set complete.', 'ok');
    }
  }, [activeSession, showToast]);

  const exitChallengeTo = useCallback((target: AppScreen) => {
    setActiveSession(null);
    setScreen(target);
  }, []);

  const saveDraft = useCallback((challengeId: string, code: string) => {
    setSnapshot((prev) => {
      if (prev.drafts[challengeId] === code) return prev;
      return { ...prev, drafts: { ...prev.drafts, [challengeId]: code } };
    });
  }, []);

  const toggleBookmark = useCallback(
    (challengeId: string) => {
      setSnapshot((prev) => {
        const exists = prev.bookmarks.includes(challengeId);
        const next = exists
          ? prev.bookmarks.filter((id) => id !== challengeId)
          : [...prev.bookmarks, challengeId];
        showToast(exists ? 'Bookmark removed.' : 'Saved to bookmarks.', 'info');
        return { ...prev, bookmarks: next };
      });
    },
    [showToast]
  );

  const saveNote = useCallback((challengeId: string, note: string) => {
    setSnapshot((prev) => ({
      ...prev,
      notes: { ...prev.notes, [challengeId]: note },
    }));
  }, []);

  const submitReport = useCallback(
    (challengeId: string, reason: string, details: string) => {
      const rep: ChallengeReport = {
        id: `rep-${Date.now()}`,
        challengeId,
        reason,
        details,
        createdAt: new Date().toISOString(),
        resolved: false,
      };
      setSnapshot((prev) => ({ ...prev, reports: [rep, ...prev.reports] }));
      showToast('Issue logged for review.', 'ok');
    },
    [showToast]
  );

  const recordQuizSetAttempt = useCallback((attempt: QuizSetAttempt) => {
    setSnapshot((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 200),
      profile: {
        ...prev.profile,
        xp: prev.profile.xp + attempt.score * 2,
      },
    }));
  }, []);

  const recordInterviewEval = useCallback((ev: InterviewEvaluation) => {
    setSnapshot((prev) => ({
      ...prev,
      interviewEvaluations: {
        ...prev.interviewEvaluations,
        [ev.questionId]: ev,
      },
      profile: {
        ...prev.profile,
        xp: prev.profile.xp + ev.marks * 3,
      },
    }));
  }, []);

  const triggerManualSync = useCallback(async () => {
    const res = await syncSnapshotToSupabase(snapshot);
    if (res.synced) {
      setSnapshot((prev) => ({
        ...prev,
        profile: { ...prev.profile, syncStatus: 'synced' },
      }));
      showToast('Synced to cloud.', 'ok');
    } else {
      showToast(res.reason || 'Saved locally.', 'info');
    }
  }, [showToast, snapshot]);

  const upsertChallenge = useCallback(
    (ch: Challenge) => {
      setSnapshot((prev) => ({
        ...prev,
        customChallenges: [ch, ...prev.customChallenges.filter((x) => x.id !== ch.id)],
      }));
      showToast(`Saved "${ch.title}"`, 'ok');
    },
    [showToast]
  );

  const resolveReport = useCallback(
    (reportId: string) => {
      setSnapshot((prev) => ({
        ...prev,
        reports: prev.reports.map((r) => (r.id === reportId ? { ...r, resolved: true } : r)),
      }));
      showToast('Report resolved.', 'ok');
    },
    [showToast]
  );

  const value: GameContextValue = {
    screen,
    setScreen,
    snapshot,
    challenges,
    publishedChallenges,
    activeLanguage,
    setActiveLanguage,
    explanationLang,
    setExplanationLang,
    enteredTopic,
    setEnteredTopic,
    topicDifficultyFilter,
    setTopicDifficultyFilter,
    activeSession,
    toast,
    showToast,
    loginOrSignupEmail,
    enableFingerprintForUser,
    disableFingerprint,
    unlockFingerprint,
    lockApp,
    signOutFull,
    canInstallPwa: Boolean(deferredInstallPrompt),
    isStandalonePwa,
    isOnline,
    offlineReady,
    pyodideCached,
    cachePythonForOffline,
    promptInstallPwa,
    startTopicPlay,
    startProblemSet,
    startMistakeRevision,
    advanceSession,
    exitChallengeTo,
    recordChallengeSolve,
    saveDraft,
    toggleBookmark,
    saveNote,
    submitReport,
    recordQuizSetAttempt,
    recordInterviewEval,
    triggerManualSync,
    upsertChallenge,
    resolveReport,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
