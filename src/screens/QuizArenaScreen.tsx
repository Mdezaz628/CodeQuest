import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Shuffle } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { Scroll3DReveal, Tilt3DCard } from '../components/Motion3D';
import { useGame } from '../context/GameContext';
import { QUIZ_BANK } from '../data/quizBank';
import { getExplanationText } from '../services/dataService';
import {
  QUIZ_QUESTIONS_PER_SET,
  TOTAL_QUIZ_SETS,
  buildQuizSetQuestions,
} from '../services/gameEngine';
import type { QuizQuestion } from '../types';

export const QuizArenaScreen: React.FC = () => {
  const {
    snapshot,
    explanationLang,
    setExplanationLang,
    recordQuizSetAttempt,
  } = useGame();

  const [activeSet, setActiveSet] = useState<number | null>(null);
  const [rerollSalt, setRerollSalt] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  const [hadWrongOnCurrent, setHadWrongOnCurrent] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'todo' | 'done'>('all');

  const questions: QuizQuestion[] = useMemo(() => {
    if (activeSet === null) return [];
    return buildQuizSetQuestions(QUIZ_BANK, activeSet, rerollSalt, QUIZ_QUESTIONS_PER_SET);
  }, [activeSet, rerollSalt]);

  const bestScoreBySet = useMemo(() => {
    const map: Record<number, number> = {};
    for (const att of snapshot.quizAttempts) {
      map[att.setNumber] = Math.max(map[att.setNumber] || 0, att.score);
    }
    return map;
  }, [snapshot.quizAttempts]);

  const startSet = (setNum: number, customSalt = 0) => {
    setActiveSet(setNum);
    setRerollSalt(customSalt);
    setQIndex(0);
    setSelectedOpt('');
    setIsCorrect(false);
    setIsWrong(false);
    setHadWrongOnCurrent(false);
    setScore(0);
    setFinished(false);
  };

  const currentQ = questions[qIndex];

  const handleCheck = (opt: string) => {
    if (!currentQ || isCorrect) return;
    setSelectedOpt(opt);
    if (opt === currentQ.answer) {
      setIsWrong(false);
      setIsCorrect(true);
      if (!hadWrongOnCurrent) {
        setScore((s) => s + 1);
      }
    } else {
      setHadWrongOnCurrent(true);
      setIsWrong(true);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setSelectedOpt('');
      setIsCorrect(false);
      setIsWrong(false);
      setHadWrongOnCurrent(false);
    } else {
      if (activeSet !== null) {
        recordQuizSetAttempt({
          setNumber: activeSet,
          score,
          total: questions.length,
          completedAt: new Date().toISOString(),
        });
      }
      setFinished(true);
    }
  };

  // ==================== ACTIVE QUIZ VIEW ====================
  if (activeSet !== null) {
    if (finished) {
      const pct = Math.round((score / Math.max(1, questions.length)) * 100);
      return (
        <div className="mx-auto max-w-2xl pb-24 md:pb-10">
          <div className="studio-card space-y-5 p-6 text-center sm:p-8">
            <img
              src="/gifs/celebrate-win.gif"
              alt="Completed"
              className="mx-auto h-20 w-20 object-contain"
            />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5B5B66]">
                Quiz Set #{activeSet} Complete
              </div>
              <h2 className="mt-1 font-serif text-3xl text-[#111113]">
                {score} / {questions.length} first-try accurate ({pct}%)
              </h2>
              <p className="mt-1 text-sm text-[#5B5B66]">
                Unlimited attempts — pick the next set or reshuffle another 30 random questions anytime.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveSet(null)}
                className="studio-btn border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold"
              >
                All 90 Sets
              </button>
              <button
                type="button"
                onClick={() => startSet(activeSet, rerollSalt + 1)}
                className="studio-btn border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>New Random 30</span>
              </button>
              {activeSet < TOTAL_QUIZ_SETS && (
                <button
                  type="button"
                  onClick={() => startSet(activeSet + 1, 0)}
                  className="studio-btn bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Start Set #{activeSet + 1}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (!currentQ) return null;

    return (
      <div className="mx-auto max-w-3xl space-y-4 pb-24 md:pb-10">
        {/* Top Progress Header */}
        <div className="studio-card flex items-center justify-between gap-2 px-4 py-3">
          <button
            type="button"
            onClick={() => setActiveSet(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5B66] hover:text-[#111113]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Sets</span>
          </button>

          <div className="text-xs font-bold text-[#111113]">
            Set #{activeSet} · Question {qIndex + 1} / {questions.length}
          </div>

          <div className="font-mono text-xs font-semibold text-[#5B5B66]">
            Score {score}
          </div>
        </div>

        {/* Thin Progress Line */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3F2EE]">
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${((qIndex + (isCorrect ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="studio-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#5B5B66]">
            <span className="rounded-md bg-[#F3F2EE] px-2 py-0.5 uppercase text-[#111113]">
              {currentQ.language === 'cpp'
                ? '⚡ C++'
                : currentQ.language === 'java'
                ? '☕ Java'
                : currentQ.language === 'python'
                ? '🐍 Python'
                : currentQ.language.toUpperCase()}
            </span>
            <span className="capitalize">
              {currentQ.topic.replace(/_/g, ' ')} · {currentQ.difficulty}
            </span>
          </div>

          <h2 className="text-base font-bold leading-snug text-[#111113] sm:text-lg">
            {currentQ.prompt}
          </h2>

          {currentQ.code && (
            <CodeBlock
              code={currentQ.code}
              language={
                currentQ.language === 'cpp'
                  ? 'cpp'
                  : currentQ.language === 'java'
                  ? 'java'
                  : 'python'
              }
            />
          )}

          {/* Option Buttons — tap checks directly for clean, instant zero-friction flow! */}
          <div className="space-y-2">
            {currentQ.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const picked = selectedOpt === opt;
              const showGood = isCorrect && opt === currentQ.answer;
              const showBad = isWrong && picked && opt !== currentQ.answer;
              return (
                <button
                  key={`${opt}-${idx}`}
                  type="button"
                  disabled={isCorrect}
                  onClick={() => handleCheck(opt)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                    showGood
                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                      : showBad
                      ? 'border-rose-300 bg-rose-50 text-rose-800'
                      : 'border-black/10 bg-white hover:border-[#2563EB]/50 hover:bg-[#FAFAF8]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                      showGood
                        ? 'bg-emerald-600 text-white'
                        : showBad
                        ? 'bg-rose-600 text-white'
                        : 'bg-[#F3F2EE] text-[#5B5B66]'
                    }`}
                  >
                    {letters[idx]}
                  </span>
                  <span className="font-mono text-xs sm:text-sm">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Incorrect -> Stay silently with simple inline cue (NO big popup!) */}
          {isWrong && !isCorrect && (
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              <img src="/gifs/oops-bonk.gif" alt="Try again" className="h-7 w-7 shrink-0" />
              <span>Incorrect — stay on this question and try another option.</span>
            </div>
          )}

          {/* Correct -> Show simple Correct + English/Hinglish Explanation tab + Move Next */}
          {isCorrect && (
            <div className="animate-subtle-pop rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                  <img src="/gifs/celebrate-win.gif" alt="Correct" className="h-7 w-7 shrink-0" />
                  <span>✅ Correct!</span>
                </div>

                <div className="inline-flex rounded-lg border border-emerald-300 bg-white p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setExplanationLang('english')}
                    className={`rounded-md px-2.5 py-0.5 ${
                      explanationLang === 'english' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
                    }`}
                  >
                    🌐 English
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplanationLang('hinglish')}
                    className={`rounded-md px-2.5 py-0.5 ${
                      explanationLang === 'hinglish' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
                    }`}
                  >
                    🇮🇳 Hinglish
                  </button>
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#111113]">
                {getExplanationText(currentQ.explanation, currentQ.explanationHinglish, explanationLang)}
              </p>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="studio-btn bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <span>{qIndex + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== 90 SETS LOBBY ====================
  const allSetNumbers = Array.from({ length: TOTAL_QUIZ_SETS }, (_, i) => i + 1);
  const visibleSets = allSetNumbers.filter((n) => {
    const done = bestScoreBySet[n] !== undefined;
    if (filterMode === 'done') return done;
    if (filterMode === 'todo') return !done;
    return true;
  });

  const completedSetsCount = Object.keys(bestScoreBySet).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-24 md:pb-10">
      <Scroll3DReveal>
        <div className="studio-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <img
              src="/gifs/level-up.gif"
              alt="Quiz Arena"
              className="hidden h-14 w-14 shrink-0 rounded-xl border border-black/10 bg-[#FAFAF8] p-1 sm:block"
            />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                ⚡ Unlimited Daily Attempts · All Topics
              </div>
              <h1 className="mt-1 font-serif text-3xl text-[#111113]">
                🎯 90-Set Random Quiz Arena
              </h1>
              <p className="mt-1 text-sm text-[#5B5B66]">
                Each set draws 30 randomized questions across Python, C++, Placement DSA &amp; AI/ML from {QUIZ_BANK.length} verified questions. {completedSetsCount}/90 completed.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => startSet(Math.floor(Math.random() * TOTAL_QUIZ_SETS) + 1, Date.now() % 1000)}
            className="studio-btn shrink-0 bg-[#111113] px-5 py-3 text-xs font-semibold text-white hover:bg-[#27272A]"
          >
            <Shuffle className="h-4 w-4" />
            <span>Random 30-Question Quiz</span>
          </button>
        </div>
      </Scroll3DReveal>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex w-full flex-wrap gap-1 rounded-xl border border-black/10 bg-[#F3F2EE] p-1 text-xs font-semibold sm:inline-flex sm:w-auto">
          {([
            ['all', `All (${TOTAL_QUIZ_SETS})`],
            ['todo', `Todo (${TOTAL_QUIZ_SETS - completedSetsCount})`],
            ['done', `Done (${completedSetsCount})`],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setFilterMode(val)}
              className={`flex-1 rounded-lg px-2.5 py-1.5 transition sm:flex-none ${
                filterMode === val ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#5B5B66]">
          Attempts made: <strong className="text-[#111113]">{snapshot.quizAttempts.length}</strong> (No daily cap)
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
        {visibleSets.map((setNum) => {
          const best = bestScoreBySet[setNum];
          return (
            <Tilt3DCard
              key={setNum}
              onClick={() => startSet(setNum, 0)}
              className={`flex cursor-pointer flex-col justify-between p-3.5 ${
                best !== undefined ? 'border-emerald-200 bg-emerald-50/35' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#111113]">
                  Set {String(setNum).padStart(2, '0')}
                </span>
                {best !== undefined ? (
                  <span className="text-[11px] font-bold text-emerald-700">
                    {best}/30
                  </span>
                ) : (
                  <span className="text-[11px] text-[#5B5B66]">30 Qs</span>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
                <span className="text-[#5B5B66]">All Topics</span>
                <span className="inline-flex items-center gap-1 text-[#2563EB]">
                  {best !== undefined ? <RotateCcw className="h-3 w-3" /> : null}
                  {best !== undefined ? 'Retake' : 'Start →'}
                </span>
              </div>
            </Tilt3DCard>
          );
        })}
      </div>
    </div>
  );
};
