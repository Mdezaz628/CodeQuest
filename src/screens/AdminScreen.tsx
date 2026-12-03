import React, { useMemo, useState } from 'react';
import {
  GAME_TYPE_META,
  LANGUAGE_META,
  LEVEL_META,
  LEVELS_ORDER,
  getTopicsFor,
} from '../data/curriculum';
import { useGame } from '../context/GameContext';
import { executeCode } from '../services/codeRunner';
import type { Challenge, ChallengeStatus, Difficulty, GameType, Language, Level } from '../types';

export const AdminScreen: React.FC = () => {
  const { challenges, snapshot, upsertChallenge, resolveReport, showToast, setScreen } = useGame();
  const [statusFilter, setStatusFilter] = useState<ChallengeStatus | 'all'>('all');
  const [langFilter, setLangFilter] = useState<Language | 'all'>('all');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'challenges' | 'reports'>('challenges');
  const [testRunOut, setTestRunOut] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);

  const [draft, setDraft] = useState<Challenge>(() => ({
    id: `custom-py-${Date.now().toString(36)}`,
    language: 'python',
    level: 'basic',
    topic: 'loops',
    type: 'predict_output',
    title: 'New Custom Challenge',
    prompt: 'What does this print?',
    difficulty: 'easy',
    status: 'draft',
    order: 99,
    code: 'for i in range(2):\n    print(i)',
    answer: '0\n1',
    hints: ['range(2) starts at 0', 'Stops before 2', 'Prints one item per line'],
    explanation: 'range(2) produces 0 and 1 on consecutive lines.',
    explanationHinglish: 'range(2) 0 aur 1 ko alag lines par print karta hai.',
  }));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return challenges.filter((c) => {
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (langFilter !== 'all' && c.language !== langFilter) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.id.toLowerCase().includes(q) &&
        !c.topic.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [challenges, langFilter, search, statusFilter]);

  const counts = useMemo(() => {
    const out = { draft: 0, review: 0, published: 0 };
    for (const c of challenges) out[c.status]++;
    return out;
  }, [challenges]);

  const topicsForDraft = getTopicsFor(draft.language, draft.level);

  const createBlank = () => {
    setTestRunOut(null);
    setDraft({
      id: `custom-${draft.language}-${Date.now().toString(36)}`,
      language: draft.language,
      level: 'basic',
      topic: getTopicsFor(draft.language, 'basic')[0]?.id || 'loops',
      type: 'write_code',
      title: 'Untitled Challenge',
      prompt: 'Describe the problem and expected output clearly.',
      difficulty: 'medium',
      status: 'draft',
      order: 99,
      starterCode:
        draft.language === 'python'
          ? 'n = int(input())\nprint(n)\n'
          : draft.language === 'java'
          ? 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(n);\n    }\n}'
          : '#include <iostream>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    cout << n;\n    return 0;\n}',
      solutionCode:
        draft.language === 'python'
          ? 'n = int(input())\nprint(n * 2)\n'
          : draft.language === 'java'
          ? 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(n * 2);\n    }\n}'
          : '#include <iostream>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    cout << n * 2;\n    return 0;\n}',
      testCases: [{ input: '5\n', expectedOutput: '10', label: 'Sample' }],
      hints: ['Read the input integer.', 'Double the value.', 'Print the result.'],
      explanation: 'Multiplying the parsed input by 2 yields the expected answer.',
      explanationHinglish: 'Input number ko 2 se multiply karne par expected output milta hai.',
    });
  };

  const runSandboxVerification = async () => {
    setTesting(true);
    setTestRunOut(null);
    try {
      if (draft.type === 'bug_hunt' || draft.type === 'write_code') {
        const res = await executeCode(
          draft.language,
          draft.solutionCode || draft.starterCode || '',
          draft.testCases || []
        );
        setTestRunOut(
          `${res.ok ? 'Verified PASS' : 'Failed'} (${res.engine}, ${res.runtimeMs}ms)${
            res.stderr ? ` — ${res.stderr}` : ` — Output: "${res.stdout}"`
          }`
        );
      } else if (draft.type === 'predict_output') {
        const res = await executeCode(draft.language, draft.code || '', [
          { input: '', expectedOutput: String(draft.answer || '') },
        ]);
        setTestRunOut(
          `${res.ok ? 'Output Matches Answer' : 'Output Mismatch'} — Actual: "${res.stdout}"`
        );
      } else {
        const validHints = draft.hints.every((h) => h.trim().length > 0);
        setTestRunOut(
          validHints && draft.explanation.trim()
            ? 'Schema & 3 hints verified.'
            : 'Fill all 3 hints & explanation first.'
        );
      }
    } finally {
      setTesting(false);
    }
  };

  const saveWithStatus = (nextStatus: ChallengeStatus) => {
    if (!draft.title.trim() || !draft.prompt.trim() || !draft.explanation.trim()) {
      showToast('Title, prompt, and explanation are required.', 'err');
      return;
    }
    const updated: Challenge = { ...draft, status: nextStatus };
    setDraft(updated);
    upsertChallenge(updated);
  };

  const openReports = snapshot.reports.filter((r) => !r.resolved);

  return (
    <div className="mx-auto max-w-7xl space-y-4 pb-24 md:pb-8">
      <div className="studio-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <button
            type="button"
            onClick={() => setScreen('profile')}
            className="text-xs font-semibold text-[#5B5B66] hover:text-[#111113]"
          >
            ← Back to Profile
          </button>
          <h1 className="mt-1 text-xl font-bold text-[#111113]">Challenge Studio</h1>
          <p className="text-xs text-[#5B5B66]">
            Published: {counts.published} · Review: {counts.review} · Draft: {counts.draft}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('challenges')}
            className={`studio-btn px-3 py-2 text-xs ${
              activeTab === 'challenges'
                ? 'bg-[#111113] text-white'
                : 'border border-black/15 bg-white text-[#111113]'
            }`}
          >
            Challenges ({challenges.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reports')}
            className={`studio-btn px-3 py-2 text-xs ${
              activeTab === 'reports'
                ? 'bg-rose-600 text-white'
                : 'border border-black/15 bg-white text-[#111113]'
            }`}
          >
            Reports ({openReports.length})
          </button>
          <button
            type="button"
            onClick={createBlank}
            className="studio-btn bg-[#2563EB] px-3 py-2 text-xs text-white"
          >
            + New Challenge
          </button>
        </div>
      </div>

      {activeTab === 'reports' ? (
        <div className="studio-card p-5">
          <h2 className="text-base font-bold text-[#111113]">Learner Flagged Reports</h2>
          {snapshot.reports.length === 0 ? (
            <p className="mt-2 text-xs text-[#5B5B66]">No reports submitted yet.</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {snapshot.reports.map((rep) => (
                <div
                  key={rep.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-black/10 bg-[#FAFAF8] p-3 text-xs"
                >
                  <div>
                    <div className="font-bold">
                      {rep.challengeId} — {rep.reason}
                    </div>
                    <div className="mt-0.5 text-[#5B5B66]">{rep.details || '(No extra notes)'}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const found = challenges.find((c) => c.id === rep.challengeId);
                        if (found) {
                          setDraft(found);
                          setActiveTab('challenges');
                        }
                      }}
                      className="studio-btn border border-black/15 bg-white px-2.5 py-1 text-xs"
                    >
                      Edit
                    </button>
                    {!rep.resolved && (
                      <button
                        type="button"
                        onClick={() => resolveReport(rep.id)}
                        className="studio-btn bg-emerald-600 px-2.5 py-1 text-xs text-white"
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="studio-card space-y-3 p-4 lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Search id, title, topic..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 rounded-xl border border-black/15 bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium"
              />
              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value as Language | 'all')}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2 py-1.5 text-xs font-semibold"
              >
                <option value="all">All Langs</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'draft', 'review', 'published'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                    statusFilter === st ? 'border-[#111113] bg-[#111113] text-white' : 'border-black/10 bg-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="max-h-[480px] space-y-1.5 overflow-y-auto pr-1">
              {filtered.slice(0, 80).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setDraft(c);
                    setTestRunOut(null);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                    draft.id === c.id
                      ? 'border-[#2563EB] bg-[#EFF6FF]'
                      : 'border-black/8 bg-white hover:border-black/25'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#111113]">
                      {LANGUAGE_META[c.language].short} · {c.title}
                    </div>
                    <div className="truncate font-mono text-[10px] text-[#5B5B66]">
                      {c.id} · {c.topic}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#F3F2EE] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#5B5B66]">
                    {c.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="studio-card space-y-3 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold text-[#5B5B66]">ID: {draft.id}</div>
              <span className="rounded-md bg-[#F3F2EE] px-2.5 py-0.5 text-xs font-semibold uppercase">
                {draft.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <select
                value={draft.language}
                onChange={(e) => {
                  const lang = e.target.value as Language;
                  const firstTopic = getTopicsFor(lang, draft.level)[0]?.id || 'loops';
                  setDraft({ ...draft, language: lang, topic: firstTopic });
                }}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-semibold"
              >
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>

              <select
                value={draft.level}
                onChange={(e) => {
                  const lvl = e.target.value as Level;
                  const firstTopic = getTopicsFor(draft.language, lvl)[0]?.id || draft.topic;
                  setDraft({ ...draft, level: lvl, topic: firstTopic });
                }}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-semibold"
              >
                {LEVELS_ORDER.map((l) => (
                  <option key={l} value={l}>
                    {LEVEL_META[l].label}
                  </option>
                ))}
              </select>

              <select
                value={draft.topic}
                onChange={(e) => setDraft({ ...draft, topic: e.target.value })}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-semibold"
              >
                {topicsForDraft.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>

              <select
                value={draft.difficulty}
                onChange={(e) => setDraft({ ...draft, difficulty: e.target.value as Difficulty })}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-semibold"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="Challenge title"
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-3 py-2 text-xs font-semibold sm:col-span-2"
              />
              <select
                value={draft.type}
                onChange={(e) => setDraft({ ...draft, type: e.target.value as GameType })}
                className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-semibold"
              >
                {(Object.keys(GAME_TYPE_META) as GameType[]).map((gt) => (
                  <option key={gt} value={gt}>
                    {GAME_TYPE_META[gt].label}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={2}
              value={draft.prompt}
              onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
              placeholder="Prompt"
              className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] p-2.5 text-xs"
            />

            {(draft.type === 'predict_output' || draft.type === 'fill_blank') && (
              <textarea
                rows={4}
                value={draft.code || ''}
                onChange={(e) => setDraft({ ...draft, code: e.target.value })}
                className="w-full rounded-xl bg-[#111318] p-2.5 font-mono text-xs text-zinc-100"
              />
            )}

            {(draft.type === 'bug_hunt' || draft.type === 'write_code') && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <textarea
                  rows={5}
                  value={draft.starterCode || ''}
                  onChange={(e) => setDraft({ ...draft, starterCode: e.target.value })}
                  className="w-full rounded-xl bg-[#111318] p-2.5 font-mono text-xs text-zinc-100"
                />
                <textarea
                  rows={5}
                  value={draft.solutionCode || ''}
                  onChange={(e) => setDraft({ ...draft, solutionCode: e.target.value })}
                  className="w-full rounded-xl bg-[#111318] p-2.5 font-mono text-xs text-emerald-300"
                />
              </div>
            )}

            {(draft.type === 'quiz' || draft.type === 'predict_output') && (
              <input
                type="text"
                value={String(draft.answer || '')}
                onChange={(e) => setDraft({ ...draft, answer: e.target.value })}
                placeholder="Expected answer"
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] px-3 py-2 font-mono text-xs"
              />
            )}

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <textarea
                rows={2}
                value={draft.explanation}
                onChange={(e) => setDraft({ ...draft, explanation: e.target.value })}
                placeholder="English explanation"
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] p-2.5 text-xs"
              />
              <textarea
                rows={2}
                value={draft.explanationHinglish}
                onChange={(e) => setDraft({ ...draft, explanationHinglish: e.target.value })}
                placeholder="Hinglish explanation"
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] p-2.5 text-xs"
              />
            </div>

            {testRunOut && (
              <div className="rounded-xl border border-black/10 bg-[#FAFAF8] p-2.5 font-mono text-xs font-semibold">
                {testRunOut}
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={testing}
                onClick={runSandboxVerification}
                className="studio-btn border border-black/15 bg-white px-3 py-2 text-xs"
              >
                {testing ? 'Checking...' : 'Run & Verify'}
              </button>
              <button
                type="button"
                onClick={() => saveWithStatus('draft')}
                className="studio-btn border border-black/15 bg-white px-3 py-2 text-xs"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => saveWithStatus('review')}
                className="studio-btn border border-black/15 bg-amber-50 px-3 py-2 text-xs text-amber-900"
              >
                Move to Review
              </button>
              <button
                type="button"
                onClick={() => saveWithStatus('published')}
                className="studio-btn bg-emerald-600 px-4 py-2 text-xs text-white"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
