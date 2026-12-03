import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Search, Shuffle } from 'lucide-react';
import { Scroll3DReveal, Tilt3DCard } from '../components/Motion3D';
import { useGame } from '../context/GameContext';
import {
  CURRICULUM_TOPICS,
  GAME_TYPE_META,
  LANGUAGE_META,
  LEVELS_ORDER,
  LEVEL_META,
  getTopicsFor,
} from '../data/curriculum';
import { buildTopicStatsMap, getWeakTopics } from '../services/gameEngine';
import type { Difficulty, GameType, Level } from '../types';

export const LearnScreen: React.FC = () => {
  const {
    snapshot,
    publishedChallenges,
    activeLanguage,
    setActiveLanguage,
    enteredTopic,
    setEnteredTopic,
    topicDifficultyFilter,
    setTopicDifficultyFilter,
    startTopicPlay,
    startProblemSet,
    startMistakeRevision,
    setScreen,
    canInstallPwa,
    isStandalonePwa,
    promptInstallPwa,
  } = useGame();

  const [viewMode, setViewMode] = useState<'topics' | 'problems'>('topics');
  const [selectedLevel, setSelectedLevel] = useState<Level | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<GameType | 'all'>('all');
  const [selectedDiff, setSelectedDiff] = useState<Difficulty | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unsolved' | 'solved' | 'bookmarked'>('all');
  const [search, setSearch] = useState('');
  const [bankPageLimit, setBankPageLimit] = useState(60);

  // Inside an entered topic view
  const [topicTypeFilter, setTopicTypeFilter] = useState<GameType | 'all'>('all');
  const [topicStatusFilter, setTopicStatusFilter] = useState<'all' | 'unsolved' | 'solved' | 'bookmarked'>('all');
  const [topicSearch, setTopicSearch] = useState('');
  const [topicPageLimit, setTopicPageLimit] = useState(36);

  const openTopic = (topicId: string, level: Level) => {
    setEnteredTopic({ topicId, level });
    setTopicDifficultyFilter('all');
    setTopicTypeFilter('all');
    setTopicStatusFilter('all');
    setTopicSearch('');
    setTopicPageLimit(36);
  };

  const langProblems = useMemo(
    () => publishedChallenges.filter((c) => c.language === activeLanguage),
    [publishedChallenges, activeLanguage]
  );

  const topicStatsMap = useMemo(
    () => buildTopicStatsMap(publishedChallenges, activeLanguage, snapshot.progress),
    [publishedChallenges, activeLanguage, snapshot.progress]
  );

  const enteredTopicMeta = useMemo(() => {
    if (!enteredTopic) return null;
    return (
      CURRICULUM_TOPICS.find(
        (t) =>
          t.language === activeLanguage &&
          t.id === enteredTopic.topicId &&
          t.level === enteredTopic.level
      ) || null
    );
  }, [activeLanguage, enteredTopic]);

  const enteredTopicChallenges = useMemo(() => {
    if (!enteredTopic) return [];
    const q = topicSearch.trim().toLowerCase();
    return langProblems
      .filter((c) => {
        if (c.topic !== enteredTopic.topicId || c.level !== enteredTopic.level) return false;
        if (topicDifficultyFilter !== 'all' && c.difficulty !== topicDifficultyFilter) return false;
        if (topicTypeFilter !== 'all' && c.type !== topicTypeFilter) return false;
        const isSolved = Boolean(snapshot.progress[c.id]?.solved);
        if (topicStatusFilter === 'solved' && !isSolved) return false;
        if (topicStatusFilter === 'unsolved' && isSolved) return false;
        if (topicStatusFilter === 'bookmarked' && !snapshot.bookmarks.includes(c.id)) return false;
        if (
          q &&
          !c.title.toLowerCase().includes(q) &&
          !c.prompt.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.order - b.order);
  }, [
    enteredTopic,
    langProblems,
    topicDifficultyFilter,
    topicTypeFilter,
    topicStatusFilter,
    topicSearch,
    snapshot.progress,
    snapshot.bookmarks,
  ]);

  const solvedCount = useMemo(
    () => langProblems.filter((c) => snapshot.progress[c.id]?.solved).length,
    [langProblems, snapshot.progress]
  );

  const weakTopics = useMemo(
    () => getWeakTopics(activeLanguage, publishedChallenges, snapshot.progress),
    [activeLanguage, publishedChallenges, snapshot.progress]
  );

  const allTopics = useMemo(
    () => getTopicsFor(activeLanguage, selectedLevel === 'all' ? undefined : selectedLevel),
    [activeLanguage, selectedLevel]
  );

  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return langProblems.filter((c) => {
      if (selectedLevel !== 'all' && c.level !== selectedLevel) return false;
      if (selectedTopic !== 'all' && c.topic !== selectedTopic) return false;
      if (selectedType !== 'all' && c.type !== selectedType) return false;
      if (selectedDiff !== 'all' && c.difficulty !== selectedDiff) return false;
      const isSolved = Boolean(snapshot.progress[c.id]?.solved);
      if (statusFilter === 'solved' && !isSolved) return false;
      if (statusFilter === 'unsolved' && isSolved) return false;
      if (statusFilter === 'bookmarked' && !snapshot.bookmarks.includes(c.id)) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.prompt.toLowerCase().includes(q) &&
        !c.topic.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    langProblems,
    search,
    selectedLevel,
    selectedTopic,
    selectedType,
    selectedDiff,
    statusFilter,
    snapshot.progress,
    snapshot.bookmarks,
  ]);

  const startRandomShuffle = (pool = filteredProblems, customTitle?: string) => {
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    startProblemSet(
      copy.slice(0, 25),
      customTitle || `${LANGUAGE_META[activeLanguage].name} Practice Mix`
    );
  };

  // ==================== TOPIC ENTRY VIEW (WITH EASY / MEDIUM / HARD FILTERS) ====================
  if (enteredTopic && enteredTopicMeta) {
    const tStats = topicStatsMap[`${enteredTopic.level}:${enteredTopic.topicId}`] || {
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
    const tPct = tStats.total > 0 ? Math.round((tStats.solved / tStats.total) * 100) : 0;

    return (
      <div className="mx-auto max-w-6xl space-y-5 pb-24 md:pb-10">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setEnteredTopic(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#111113] shadow-xs transition hover:bg-[#F3F2EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Topics</span>
          </button>

          <div className="text-xs font-semibold text-[#5B5B66]">
            {LANGUAGE_META[activeLanguage].name} · {LEVEL_META[enteredTopic.level].label} ·{' '}
            <span className="text-[#111113]">{enteredTopicMeta.name}</span>
          </div>
        </div>

        {/* Topic Hero Header */}
        <div className="studio-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#5B5B66]">
                <span className="rounded-md bg-[#F3F2EE] px-2 py-0.5 text-[#111113]">
                  {enteredTopicMeta.category === 'dsa'
                    ? 'Placement DSA'
                    : enteredTopicMeta.category === 'aiml'
                    ? 'AI & ML'
                    : 'Core'}
                </span>
                <span>·</span>
                <span>{tStats.total} Questions</span>
                <span>·</span>
                <span className="text-emerald-700">{tStats.solved} Solved ({tPct}%)</span>
              </div>

              <h1 className="font-serif text-3xl tracking-tight text-[#111113]">
                {enteredTopicMeta.name}
              </h1>
              <p className="text-sm text-[#5B5B66]">{enteredTopicMeta.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {enteredTopicChallenges.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      startRandomShuffle(
                        enteredTopicChallenges,
                        `${enteredTopicMeta.name} (${
                          topicDifficultyFilter === 'all' ? 'Mix' : topicDifficultyFilter
                        })`
                      )
                    }
                    className="studio-btn border border-black/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#111113] hover:bg-[#F3F2EE]"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Shuffle 25</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      startTopicPlay(
                        enteredTopic.topicId,
                        enteredTopic.level,
                        enteredTopicChallenges[0].id,
                        topicDifficultyFilter
                      )
                    }
                    className="studio-btn bg-[#111113] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A]"
                  >
                    <span>
                      Practice{' '}
                      {topicDifficultyFilter === 'all'
                        ? 'All'
                        : topicDifficultyFilter.charAt(0).toUpperCase() +
                          topicDifficultyFilter.slice(1)}{' '}
                      ({enteredTopicChallenges.length})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F2EE]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${tPct}%`,
                backgroundColor: LANGUAGE_META[activeLanguage].accent,
              }}
            />
          </div>
        </div>

        {/* Prominent Easy / Medium / Hard Filter Controls inside Topic */}
        <div className="studio-card space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${tStats.total})`, tone: 'dark' },
                  { id: 'easy', label: `🟢 Easy (${tStats.easyTotal})`, tone: 'easy' },
                  { id: 'medium', label: `🟡 Medium (${tStats.mediumTotal})`, tone: 'medium' },
                  { id: 'hard', label: `🔴 Hard (${tStats.hardTotal})`, tone: 'hard' },
                ] as const
              ).map((tab) => {
                const active = topicDifficultyFilter === tab.id;
                const activeStyle =
                  tab.tone === 'easy'
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : tab.tone === 'medium'
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : tab.tone === 'hard'
                    ? 'border-rose-700 bg-rose-700 text-white'
                    : 'border-[#111113] bg-[#111113] text-white';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setTopicDifficultyFilter(tab.id);
                      setTopicPageLimit(36);
                    }}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? activeStyle
                        : 'border-black/10 bg-[#FAFAF8] text-[#5B5B66] hover:text-[#111113]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-[#5B5B66]">
              Showing <strong className="text-[#111113]">{enteredTopicChallenges.length}</strong>{' '}
              questions
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#5B5B66]" />
              <input
                type="text"
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                placeholder={`Search ${enteredTopicMeta.name} questions...`}
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] py-2 pr-3 pl-8 text-xs font-medium outline-none focus:border-[#2563EB]"
              />
            </div>

            <select
              value={topicTypeFilter}
              onChange={(e) => setTopicTypeFilter(e.target.value as GameType | 'all')}
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">All Formats</option>
              {(Object.keys(GAME_TYPE_META) as GameType[]).map((gt) => (
                <option key={gt} value={gt}>
                  {GAME_TYPE_META[gt].label}
                </option>
              ))}
            </select>

            <select
              value={topicStatusFilter}
              onChange={(e) =>
                setTopicStatusFilter(
                  e.target.value as 'all' | 'unsolved' | 'solved' | 'bookmarked'
                )
              }
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Unsolved Only</option>
              <option value="solved">Solved Only</option>
              <option value="bookmarked">Bookmarked</option>
            </select>
          </div>
        </div>

        {/* Filtered Questions List */}
        {enteredTopicChallenges.length === 0 ? (
          <div className="studio-card p-6 text-center text-sm text-[#5B5B66]">
            No questions match this filter combination. Try switching to All Difficulty or All Status.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {enteredTopicChallenges.slice(0, topicPageLimit).map((ch, idx) => {
                const prog = snapshot.progress[ch.id];
                const diffBadge =
                  ch.difficulty === 'easy'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : ch.difficulty === 'medium'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200';
                return (
                  <Tilt3DCard
                    key={ch.id}
                    onClick={() =>
                      startTopicPlay(
                        enteredTopic.topicId,
                        enteredTopic.level,
                        ch.id,
                        topicDifficultyFilter
                      )
                    }
                    className="flex cursor-pointer flex-col justify-between p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="text-[#5B5B66]">
                          #{idx + 1} · {GAME_TYPE_META[ch.type].label}
                        </span>
                        <span className={`rounded-md border px-2 py-0.5 capitalize ${diffBadge}`}>
                          {ch.difficulty}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-[#111113]">{ch.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#5B5B66]">{ch.prompt}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-black/6 pt-2 text-[11px] font-semibold">
                      <span className="text-[#5B5B66]">{GAME_TYPE_META[ch.type].short}</span>
                      <span className={prog?.solved ? 'text-emerald-700' : 'text-[#2563EB]'}>
                        {prog?.solved ? `Solved (${prog.stars}★)` : 'Solve →'}
                      </span>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>

            {enteredTopicChallenges.length > topicPageLimit && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTopicPageLimit((n) => n + 36)}
                  className="studio-btn border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#111113] hover:bg-[#F3F2EE]"
                >
                  Show 36 More ({enteredTopicChallenges.length - topicPageLimit} remaining)
                </button>
                <button
                  type="button"
                  onClick={() => setTopicPageLimit(enteredTopicChallenges.length)}
                  className="studio-btn border border-black/15 bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#5B5B66] hover:text-[#111113]"
                >
                  Show All ({enteredTopicChallenges.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-24 md:pb-10">
      {/* Top Studio Hero */}
      <Scroll3DReveal>
        <div className="studio-card p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <img
                src="/gifs/mascot-coding.gif"
                alt="Coding mascot"
                className="hidden h-16 w-16 shrink-0 rounded-2xl border border-black/10 bg-[#FAFAF8] p-1 sm:block"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5B5B66]">
                  <span>🎓 {snapshot.profile.branch}</span>
                  <span>·</span>
                  <span>📚 {publishedChallenges.length} problems</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <img src="/gifs/streak-fire.gif" alt="Streak" className="h-4 w-4" />
                    {snapshot.profile.streak}d streak
                  </span>
                </div>

                <h1 className="font-serif text-3xl tracking-tight text-[#111113] sm:text-4xl">
                  {activeLanguage === 'python'
                    ? '🐍 Python'
                    : activeLanguage === 'java'
                    ? '☕ Java'
                    : '⚡ C++'}{' '}
                  &amp; Placement DSA
                </h1>

                <p className="max-w-xl text-sm text-[#5B5B66]">
                  {solvedCount} of {langProblems.length} challenges solved. Step-by-step hints plus English &amp; Hinglish explanations — works offline too.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {canInstallPwa && !isStandalonePwa && (
                <button
                  type="button"
                  onClick={promptInstallPwa}
                  className="studio-btn border border-black/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111113] hover:bg-[#F3F2EE]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install App</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => startRandomShuffle(langProblems)}
                className="studio-btn border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#111113] hover:bg-[#F3F2EE]"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Random Mix</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const firstUnsolved = langProblems.find((c) => !snapshot.progress[c.id]?.solved) || langProblems[0];
                  if (firstUnsolved) startTopicPlay(firstUnsolved.topic, firstUnsolved.level, firstUnsolved.id);
                }}
                className="studio-btn bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A]"
              >
                <span>{solvedCount > 0 ? 'Continue Learning' : 'Start First Problem'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Quick Shortcuts Strip */}
          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-black/8 pt-4 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setScreen('quiz')}
              className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-black/8 bg-[#FAFAF8] px-3.5 py-2.5 text-left transition hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/40"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img src="/gifs/level-up.gif" alt="Quiz sets" className="h-8 w-8 shrink-0" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#111113]">🎯 90-Set Quiz Arena</div>
                  <div className="truncate text-[11px] text-[#5B5B66]">30 random Qs/set · Unlimited</div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#5B5B66]" />
            </button>

            <button
              type="button"
              onClick={() => setScreen('interview')}
              className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-black/8 bg-[#FAFAF8] px-3.5 py-2.5 text-left transition hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/40"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img src="/gifs/mascot-coding.gif" alt="Interview" className="h-8 w-8 shrink-0" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#111113]">🎙️ AI &amp; ML Interview Prep</div>
                  <div className="truncate text-[11px] text-[#5B5B66]">Reply &amp; get marks / 10</div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#5B5B66]" />
            </button>

            <button
              type="button"
              disabled={weakTopics.length === 0}
              onClick={() => startMistakeRevision()}
              className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-black/8 bg-[#FAFAF8] px-3.5 py-2.5 text-left transition hover:border-rose-300 disabled:opacity-60"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img src="/gifs/bug-squash.gif" alt="Mistakes" className="h-8 w-8 shrink-0" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#111113]">
                    {weakTopics.length > 0 ? `🐛 Revise ${weakTopics[0].topic.name}` : '✨ Zero Missed Problems'}
                  </div>
                  <div className="truncate text-[11px] text-[#5B5B66]">
                    {weakTopics.length > 0
                      ? `${weakTopics[0].failedAttempts} failed attempts queued`
                      : 'Missed questions collect here'}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#5B5B66]" />
            </button>
          </div>
        </div>
      </Scroll3DReveal>

      {/* Clean View Switcher: Topics Roadmap vs Full 1,100+ Problem Bank */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full rounded-xl border border-black/10 bg-[#F3F2EE] p-1 sm:inline-flex sm:w-auto">
          <button
            type="button"
            onClick={() => setViewMode('topics')}
            className={`flex-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:flex-none ${
              viewMode === 'topics' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
            }`}
          >
            Topics ({allTopics.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('problems')}
            className={`flex-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:flex-none ${
              viewMode === 'problems' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
            }`}
          >
            Problem Bank ({langProblems.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', ...LEVELS_ORDER] as (Level | 'all')[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setSelectedLevel(lvl);
                setSelectedTopic('all');
              }}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                selectedLevel === lvl
                  ? 'border-[#111113] bg-[#111113] text-white'
                  : 'border-black/10 bg-white text-[#5B5B66] hover:text-[#111113]'
              }`}
            >
              {lvl === 'all' ? 'All Tiers' : LEVEL_META[lvl].label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW 1: Clean Topics Grid with 3D Hover + Scroll Reveal */}
      {viewMode === 'topics' ? (
        <div className="space-y-8">
          {LEVELS_ORDER.filter((l) => selectedLevel === 'all' || selectedLevel === l).map((lvl) => {
            const topics = getTopicsFor(activeLanguage, lvl);
            const meta = LEVEL_META[lvl];
            return (
              <section key={lvl} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-black/8 pb-2">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-[#111113]">
                      {meta.label}
                    </h2>
                    <p className="text-xs text-[#5B5B66]">{meta.tagline}</p>
                  </div>
                  <span className="text-xs font-medium text-[#5B5B66]">{topics.length} topics</span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {topics.map((topic, idx) => {
                    const stats = topicStatsMap[`${lvl}:${topic.id}`] || {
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
                    const pct = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;

                    return (
                      <Scroll3DReveal key={`${lvl}-${topic.id}`} delayMs={(idx % 6) * 40}>
                        <Tilt3DCard
                          onClick={() => openTopic(topic.id, lvl)}
                          className="flex h-full cursor-pointer flex-col justify-between p-4"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B5B66]">
                                {topic.category === 'dsa'
                                  ? 'Placement DSA'
                                  : topic.category === 'aiml'
                                  ? 'AI & ML'
                                  : 'Core'}
                              </span>
                              <span className="font-mono text-xs font-semibold text-[#111113]">
                                {stats.solved}/{stats.total}
                              </span>
                            </div>
                            <h3 className="mt-1.5 text-base font-bold text-[#111113]">
                              {topic.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#5B5B66]">{topic.tagline}</p>
                            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold text-[#5B5B66]">
                              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                                E {stats.easyTotal}
                              </span>
                              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-800">
                                M {stats.mediumTotal}
                              </span>
                              <span className="rounded bg-rose-50 px-1.5 py-0.5 text-rose-700">
                                H {stats.hardTotal}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 space-y-2">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3F2EE]">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${pct}%`,
                                  backgroundColor: LANGUAGE_META[activeLanguage].accent,
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-[11px] font-semibold">
                              <span className="text-[#5B5B66]">{pct}% solved</span>
                              <span className="text-[#2563EB]">Enter Topic →</span>
                            </div>
                          </div>
                        </Tilt3DCard>
                      </Scroll3DReveal>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* VIEW 2: Full Problem Bank Browser (15,500+ challenges across Python, C++ & Java) */
        <div className="space-y-4">
          <div className="studio-card grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="relative lg:col-span-2">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#5B5B66]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any topic or concept..."
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] py-2 pr-3 pl-8 text-xs font-medium outline-none focus:border-[#2563EB]"
              />
            </div>

            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">All Topics</option>
              {allTopics.map((t) => (
                <option key={`${t.level}-${t.id}`} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as GameType | 'all')}
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">All Formats</option>
              {(Object.keys(GAME_TYPE_META) as GameType[]).map((gt) => (
                <option key={gt} value={gt}>
                  {GAME_TYPE_META[gt].label}
                </option>
              ))}
            </select>

            <select
              value={selectedDiff}
              onChange={(e) => setSelectedDiff(e.target.value as Difficulty | 'all')}
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">Any Difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'unsolved' | 'solved' | 'bookmarked')
              }
              className="rounded-xl border border-black/15 bg-[#FAFAF8] px-2.5 py-2 text-xs font-medium"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Unsolved</option>
              <option value="solved">Solved</option>
              <option value="bookmarked">Bookmarked</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B5B66]">
            <span>
              Showing <strong className="text-[#111113]">{filteredProblems.length}</strong> matching problems
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const order = ['python', 'cpp', 'java'] as const;
                  const next = order[(order.indexOf(activeLanguage) + 1) % order.length];
                  setActiveLanguage(next);
                }}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Next Language ({activeLanguage === 'python' ? 'C++' : activeLanguage === 'cpp' ? 'Java' : 'Python'})
              </button>
              {filteredProblems.length > 0 && (
                <button
                  type="button"
                  onClick={() => startRandomShuffle(filteredProblems)}
                  className="font-semibold text-[#111113] hover:underline"
                >
                  Shuffle &amp; Play 25 →
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProblems.slice(0, bankPageLimit).map((ch, idx) => {
              const prog = snapshot.progress[ch.id];
              return (
                <Tilt3DCard
                  key={ch.id}
                  onClick={() => startProblemSet(filteredProblems, 'Problem Bank', idx)}
                  className="flex cursor-pointer flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#5B5B66]">
                      <span>{GAME_TYPE_META[ch.type].label}</span>
                      <span className="capitalize">{ch.difficulty}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold text-[#111113]">{ch.title}</h4>
                    <p className="mt-1 line-clamp-2 text-xs text-[#5B5B66]">{ch.prompt}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-black/6 pt-2 text-[11px] font-semibold">
                    <span className="capitalize text-[#5B5B66]">{ch.topic.replace(/_/g, ' ')}</span>
                    <span className={prog?.solved ? 'text-emerald-700' : 'text-[#2563EB]'}>
                      {prog?.solved ? `Solved (${prog.stars}★)` : 'Solve →'}
                    </span>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>

          {filteredProblems.length > bankPageLimit && (
            <div className="flex flex-wrap items-center justify-center gap-2 py-2 text-xs text-[#5B5B66]">
              <span>
                Showing {bankPageLimit} of {filteredProblems.length} matches
              </span>
              <button
                type="button"
                onClick={() => setBankPageLimit((n) => n + 60)}
                className="studio-btn border border-black/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111113] hover:bg-[#F3F2EE]"
              >
                Load 60 More
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
