import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Flag, Lightbulb } from 'lucide-react';
import { CodeRunnerGame } from '../components/games/CodeRunnerGame';
import { NoRunGames } from '../components/games/NoRunGames';
import { GAME_TYPE_META, LANGUAGE_META, LEVEL_META } from '../data/curriculum';
import { useGame } from '../context/GameContext';
import { getExplanationText } from '../services/dataService';
import type { Difficulty, ExecutionResult } from '../types';

export const ChallengeScreen: React.FC = () => {
  const {
    activeSession,
    snapshot,
    explanationLang,
    setExplanationLang,
    startTopicPlay,
    recordChallengeSolve,
    advanceSession,
    exitChallengeTo,
    saveDraft,
    toggleBookmark,
    saveNote,
    submitReport,
  } = useGame();

  const challenge = activeSession?.challenges[activeSession.currentIndex];
  const [phoneTab, setPhoneTab] = useState<'problem' | 'code' | 'result'>('problem');
  const [hintsOpenCount, setHintsOpenCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [solvedNow, setSolvedNow] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showReportBox, setShowReportBox] = useState(false);
  const [reportReason, setReportReason] = useState('Wrong answer or test case');
  const [reportDetails, setReportDetails] = useState('');
  const [latestExec, setLatestExec] = useState<ExecutionResult | null>(null);

  useEffect(() => {
    if (!challenge) return;
    setHintsOpenCount(0);
    setMistakes(0);
    setSolvedNow(false);
    setShowSolution(false);
    setShowReportBox(false);
    setLatestExec(null);
    setPhoneTab(challenge.type === 'bug_hunt' || challenge.type === 'write_code' ? 'code' : 'problem');
  }, [challenge?.id]);

  if (!activeSession || !challenge) {
    return (
      <div className="studio-card mx-auto max-w-md p-6 text-center">
        <p className="font-semibold">No active challenge selected.</p>
        <button
          type="button"
          onClick={() => exitChallengeTo('learn')}
          className="studio-btn mt-4 bg-[#111113] px-4 py-2 text-sm text-white"
        >
          Back to Learn
        </button>
      </div>
    );
  }

  const langInfo = LANGUAGE_META[challenge.language];
  const levelInfo = LEVEL_META[challenge.level];
  const gameInfo = GAME_TYPE_META[challenge.type];
  const isBookmarked = snapshot.bookmarks.includes(challenge.id);
  const noteVal = snapshot.notes[challenge.id] || '';
  const prevProgress = snapshot.progress[challenge.id];

  const handleResult = (passed: boolean) => {
    if (passed) {
      recordChallengeSolve(challenge, true, mistakes, hintsOpenCount);
      setSolvedNow(true);
    } else {
      setMistakes((m) => m + 1);
      recordChallengeSolve(challenge, false, mistakes + 1, hintsOpenCount);
    }
  };

  // Inline Correct Banner — NO big popup! Just clean Correct + English/Hinglish Explanation Tab + Next button.
  const correctInlineBanner = solvedNow ? (
    <div className="animate-subtle-pop rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
          <img src="/gifs/celebrate-win.gif" alt="Correct" className="h-7 w-7 shrink-0" />
          <span>✅ Correct!</span>
        </div>

        {/* English | Hinglish Toggle Tab */}
        <div className="inline-flex rounded-lg border border-emerald-300/80 bg-white p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setExplanationLang('english')}
            className={`rounded-md px-2.5 py-1 transition ${
              explanationLang === 'english' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
            }`}
          >
            🌐 English
          </button>
          <button
            type="button"
            onClick={() => setExplanationLang('hinglish')}
            className={`rounded-md px-2.5 py-1 transition ${
              explanationLang === 'hinglish' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
            }`}
          >
            🇮🇳 Hinglish
          </button>
        </div>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-[#111113]">
        {getExplanationText(challenge.explanation, challenge.explanationHinglish, explanationLang)}
      </p>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={advanceSession}
          className="studio-btn bg-emerald-600 px-5 py-2.5 text-sm text-white hover:bg-emerald-700"
        >
          <span>
            {activeSession.currentIndex + 1 < activeSession.challenges.length
              ? 'Next Question'
              : 'Finish Set'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  ) : null;

  const problemPane = (
    <div className="space-y-4">
      <div className="studio-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#5B5B66]">
            <span className="rounded-md bg-[#F3F2EE] px-2 py-0.5 text-[#111113]">{langInfo.name}</span>
            <span>·</span>
            <span>{levelInfo.label}</span>
            <span>·</span>
            <span>{gameInfo.label}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleBookmark(challenge.id)}
              title="Bookmark"
              className={`rounded-lg border p-1.5 transition ${
                isBookmarked
                  ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                  : 'border-black/10 bg-white text-[#5B5B66] hover:text-[#111113]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className="rounded-lg border border-black/10 bg-white px-2 py-1 text-[11px] font-semibold text-[#5B5B66] hover:text-[#111113]"
            >
              Note
            </button>
            <button
              type="button"
              onClick={() => setShowReportBox((v) => !v)}
              title="Report issue"
              className="rounded-lg border border-black/10 bg-white p-1.5 text-[#5B5B66] hover:text-rose-600"
            >
              <Flag className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <h1 className="mt-3 text-xl font-bold tracking-tight text-[#111113]">
          {challenge.title}
        </h1>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#5B5B66]">
          {challenge.prompt}
        </p>

        {prevProgress?.solved && !solvedNow && (
          <div className="mt-3 text-xs font-semibold text-emerald-700">
            Previously solved ({prevProgress.stars}/3 stars)
          </div>
        )}
      </div>

      {showNotes && (
        <div className="studio-card p-3.5">
          <div className="mb-1.5 text-xs font-semibold text-[#5B5B66]">Personal Note</div>
          <textarea
            rows={2}
            value={noteVal}
            onChange={(e) => saveNote(challenge.id, e.target.value)}
            placeholder="Write a quick reminder for this concept..."
            className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] p-2.5 text-xs outline-none focus:border-[#2563EB]"
          />
        </div>
      )}

      {showReportBox && (
        <div className="studio-card border-rose-200 bg-rose-50/50 p-3.5">
          <div className="text-xs font-semibold text-rose-800">Report Issue</div>
          <select
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            className="mt-2 w-full rounded-lg border border-black/15 bg-white px-2.5 py-1.5 text-xs"
          >
            <option>Wrong answer or test case</option>
            <option>Unclear prompt or typo</option>
            <option>Code runner bug</option>
          </select>
          <textarea
            rows={2}
            value={reportDetails}
            onChange={(e) => setReportDetails(e.target.value)}
            placeholder="Optional details..."
            className="mt-2 w-full rounded-lg border border-black/15 bg-white p-2 text-xs"
          />
          <button
            type="button"
            onClick={() => {
              submitReport(challenge.id, reportReason, reportDetails);
              setReportDetails('');
              setShowReportBox(false);
            }}
            className="studio-btn mt-2 bg-rose-600 px-3 py-1.5 text-xs text-white"
          >
            Submit Report
          </button>
        </div>
      )}

      {/* Progressive Hints + Solution Peek */}
      <div className="studio-card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5B66]">
            <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
            <span>Hints ({hintsOpenCount}/3)</span>
          </span>
          {hintsOpenCount < 3 && (
            <button
              type="button"
              onClick={() => setHintsOpenCount((c) => Math.min(3, c + 1))}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Show hint {hintsOpenCount + 1}
            </button>
          )}
        </div>

        {hintsOpenCount > 0 && (
          <div className="mt-2.5 space-y-1.5">
            {challenge.hints.slice(0, hintsOpenCount).map((h, i) => (
              <div
                key={i}
                className="rounded-xl border border-black/8 bg-[#FAFAF8] px-3 py-2 text-xs text-[#111113]"
              >
                <span className="mr-1.5 font-semibold text-[#5B5B66]">{i + 1}.</span>
                {h}
              </div>
            ))}
          </div>
        )}

        {(mistakes >= 1 || hintsOpenCount === 3 || prevProgress?.solved) && !solvedNow && (
          <div className="mt-3 border-t border-black/8 pt-2.5">
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              {showSolution ? 'Hide Explanation & Solution' : 'View Explanation & Solution'}
            </button>
            {showSolution && (
              <div className="mt-2.5 space-y-2 rounded-xl border border-black/8 bg-[#FAFAF8] p-3 text-xs">
                <div className="flex justify-end">
                  <div className="inline-flex rounded-lg border border-black/10 bg-white p-0.5 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setExplanationLang('english')}
                      className={`rounded px-2 py-0.5 ${
                        explanationLang === 'english' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setExplanationLang('hinglish')}
                      className={`rounded px-2 py-0.5 ${
                        explanationLang === 'hinglish' ? 'bg-[#111113] text-white' : 'text-[#5B5B66]'
                      }`}
                    >
                      Hinglish
                    </button>
                  </div>
                </div>
                <p className="leading-relaxed text-[#111113]">
                  {getExplanationText(
                    challenge.explanation,
                    challenge.explanationHinglish,
                    explanationLang
                  )}
                </p>
                {(challenge.solutionCode || challenge.answer) && (
                  <pre className="overflow-x-auto rounded-lg bg-[#111318] p-2.5 font-mono text-[11px] text-emerald-300">
                    {challenge.solutionCode
                      ? challenge.solutionCode
                      : Array.isArray(challenge.answer)
                      ? challenge.answer.join('\n')
                      : challenge.answer}
                  </pre>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const interactivePane = (
    <div className="space-y-4">
      {challenge.type === 'bug_hunt' || challenge.type === 'write_code' ? (
        <CodeRunnerGame
          challenge={challenge}
          draftCode={snapshot.drafts[challenge.id]}
          onSaveDraft={(code) => saveDraft(challenge.id, code)}
          onResult={handleResult}
          onExecutionComplete={(res) => setLatestExec(res)}
          solved={solvedNow}
        />
      ) : (
        <div className="studio-card p-4 sm:p-5">
          <NoRunGames challenge={challenge} onResult={handleResult} solved={solvedNow} />
        </div>
      )}

      {correctInlineBanner}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-4 pb-20 md:pb-8">
      {/* Clean Session Bar */}
      <div className="studio-card space-y-2.5 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => exitChallengeTo('learn')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5B66] hover:text-[#111113]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{activeSession.mode === 'topic' ? 'Topic' : 'Back'}</span>
          </button>

          <div className="truncate text-xs font-semibold capitalize text-[#111113]">
            {activeSession.title || 'Practice'} · {activeSession.currentIndex + 1} of{' '}
            {activeSession.challenges.length}
          </div>

          <button
            type="button"
            onClick={advanceSession}
            className="shrink-0 text-xs font-semibold text-[#5B5B66] hover:text-[#111113]"
          >
            Skip →
          </button>
        </div>

        {activeSession.mode === 'topic' && activeSession.topicMeta && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-2">
            <span className="text-[11px] font-semibold text-[#5B5B66]">Filter Topic Difficulty:</span>
            <div className="flex flex-wrap items-center gap-1">
              {(['all', 'easy', 'medium', 'hard'] as (Difficulty | 'all')[]).map((d) => {
                const active = activeSession.topicMeta?.difficulty === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() =>
                      startTopicPlay(
                        activeSession.topicMeta!.topicId,
                        activeSession.topicMeta!.level,
                        undefined,
                        d
                      )
                    }
                    className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold capitalize transition ${
                      active
                        ? d === 'easy'
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : d === 'medium'
                          ? 'border-amber-600 bg-amber-600 text-white'
                          : d === 'hard'
                          ? 'border-rose-700 bg-rose-700 text-white'
                          : 'border-[#111113] bg-[#111113] text-white'
                        : 'border-black/10 bg-[#FAFAF8] text-[#5B5B66] hover:text-[#111113]'
                    }`}
                  >
                    {d === 'all' ? 'All' : d}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Tabs (< md) */}
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-black/10 bg-[#F3F2EE] p-1 md:hidden">
        {(['problem', 'code', 'result'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setPhoneTab(tab)}
            className={`rounded-lg py-1.5 text-xs font-semibold capitalize transition ${
              phoneTab === tab ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Mobile View */}
      <div className="space-y-4 md:hidden">
        {phoneTab === 'problem' && (
          <>
            {problemPane}
            {correctInlineBanner}
            {!solvedNow && (
              <button
                type="button"
                onClick={() => setPhoneTab('code')}
                className="studio-btn w-full bg-[#111113] py-3 text-sm text-white"
              >
                Open Workspace →
              </button>
            )}
          </>
        )}
        {phoneTab === 'code' && (
          <>
            <div className="studio-card p-3.5 text-xs">
              <div className="font-bold text-[#111113]">{challenge.title}</div>
              <p className="mt-1 text-[#5B5B66]">{challenge.prompt}</p>
            </div>
            {interactivePane}
          </>
        )}
        {phoneTab === 'result' && (
          <div className="studio-card space-y-3 p-4 text-xs">
            <div className="font-bold text-[#111113]">Latest Output</div>
            {latestExec ? (
              <>
                <div className={latestExec.ok ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
                  {latestExec.ok ? 'All tests passed' : 'Needs fixes'}
                </div>
                {latestExec.stderr && (
                  <pre className="rounded-xl bg-rose-50 p-2.5 font-mono text-rose-800">{latestExec.stderr}</pre>
                )}
                {latestExec.stdout && (
                  <pre className="rounded-xl bg-[#111318] p-2.5 font-mono text-emerald-300">{latestExec.stdout}</pre>
                )}
              </>
            ) : (
              <p className="text-[#5B5B66]">Run your solution in the Code tab to inspect output.</p>
            )}
          </div>
        )}
      </div>

      {/* Desktop Split Panes */}
      <div className="hidden gap-5 md:grid md:grid-cols-12">
        <div className="md:col-span-5">{problemPane}</div>
        <div className="md:col-span-7">{interactivePane}</div>
      </div>
    </div>
  );
};
