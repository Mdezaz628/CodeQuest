import React, { Suspense, lazy } from 'react';
import { BookOpen, BrainCircuit, Layers, User } from 'lucide-react';
import { GameProvider, useGame } from './context/GameContext';
import { AuthGate } from './screens/AuthGate';
import { LearnScreen } from './screens/LearnScreen';
import type { AppScreen, Language } from './types';

const AdminScreen = lazy(() => import('./screens/AdminScreen').then((m) => ({ default: m.AdminScreen })));
const ChallengeScreen = lazy(() => import('./screens/ChallengeScreen').then((m) => ({ default: m.ChallengeScreen })));
const InterviewScreen = lazy(() => import('./screens/InterviewScreen').then((m) => ({ default: m.InterviewScreen })));
const ProfileScreen = lazy(() => import('./screens/ProfileScreen').then((m) => ({ default: m.ProfileScreen })));
const QuizArenaScreen = lazy(() => import('./screens/QuizArenaScreen').then((m) => ({ default: m.QuizArenaScreen })));

const NAV_ITEMS: { id: AppScreen; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: 'learn', label: 'Learn', Icon: BookOpen },
  { id: 'quiz', label: 'Quiz Sets', Icon: Layers },
  { id: 'interview', label: 'Interview', Icon: BrainCircuit },
  { id: 'profile', label: 'Profile', Icon: User },
];

const AppShell: React.FC = () => {
  const {
    screen,
    setScreen,
    setEnteredTopic,
    activeLanguage,
    setActiveLanguage,
    snapshot,
    toast,
    isOnline,
    offlineReady,
  } = useGame();

  // Entry gate requiring Email+Password or Fingerprint Unlock
  if (!snapshot.profile.authenticated) {
    return <AuthGate />;
  }

  const renderScreen = () => {
    switch (screen) {
      case 'learn':
        return <LearnScreen />;
      case 'quiz':
        return <QuizArenaScreen />;
      case 'interview':
        return <InterviewScreen />;
      case 'challenge':
        return <ChallengeScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'admin':
        return <AdminScreen />;
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAFAF8] text-[#111113]">
      {/* Refined Top Bar */}
      <header className="sticky top-0 z-40 border-b border-black/8 bg-[#FAFAF8]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setEnteredTopic(null);
              setScreen('learn');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src="/favicon.png"
              alt="CodeQuest"
              className="h-7 w-7 rounded-lg border border-black/15"
            />
            <span className="text-base font-bold tracking-tight text-[#111113]">
              CodeQuest
            </span>
          </button>

          {/* Desktop 4-tab Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const active = screen === id || (screen === 'admin' && id === 'profile');
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScreen(id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#111113] text-white'
                      : 'text-[#5B5B66] hover:bg-black/5 hover:text-[#111113]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Language Switcher + Offline Status */}
          <div className="flex items-center gap-2">
            {!isOnline && (
              <span className="rounded-lg border border-amber-300 bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-800">
                📶 Offline
              </span>
            )}
            {isOnline && offlineReady && (
              <span className="hidden rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 sm:inline-block">
                ⚡ Offline Ready
              </span>
            )}
            <div className="inline-flex rounded-xl border border-black/10 bg-[#F3F2EE] p-0.5">
              {(['python', 'cpp', 'java'] as Language[]).map((lang) => {
                const active = activeLanguage === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setActiveLanguage(lang)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 ${
                      active
                        ? lang === 'python'
                          ? 'bg-[#2563EB] text-white shadow-xs'
                          : lang === 'java'
                          ? 'bg-[#EA580C] text-white shadow-xs'
                          : 'bg-[#BE123C] text-white shadow-xs'
                        : 'text-[#5B5B66] hover:text-[#111113]'
                    }`}
                  >
                    {lang === 'python' ? (
                      <>
                        🐍 <span className="hidden sm:inline">Python</span>
                        <span className="sm:hidden">PY</span>
                      </>
                    ) : lang === 'java' ? (
                      <>
                        ☕ <span>Java</span>
                      </>
                    ) : (
                      <>
                        ⚡ <span>C++</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-3.5 pt-5 sm:px-6 sm:pt-7">
        <Suspense
          fallback={
            <div className="studio-card mx-auto max-w-md p-6 text-center text-xs font-semibold text-[#5B5B66]">
              Loading module...
            </div>
          }
        >
          {renderScreen()}
        </Suspense>
      </main>

      {/* Mobile Sticky 4-Tab Dock (< md) */}
      {screen !== 'challenge' && (
        <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-[#FAFAF8]/95 px-2 pt-1.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-4 gap-1">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const active = screen === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScreen(id)}
                  className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-semibold transition ${
                    active ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="mt-0.5">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Subtle Toast */}
      {toast && (
        <div className="animate-subtle-pop fixed right-4 bottom-20 z-50 rounded-xl bg-[#111113] px-4 py-2.5 text-xs font-semibold text-white shadow-lg md:bottom-6">
          {toast.message}
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  );
};

export default App;
