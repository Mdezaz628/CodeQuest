import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Mic, Send } from 'lucide-react';
import { Scroll3DReveal, Tilt3DCard } from '../components/Motion3D';
import { useGame } from '../context/GameContext';
import { INTERVIEW_BANK } from '../data/interviewBank';
import { evaluateInterviewReply } from '../services/interviewEvaluator';
import type { InterviewCategory, InterviewEvaluation } from '../types';

const CATEGORY_LABELS: { id: InterviewCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Rounds' },
  { id: 'dsa', label: 'DSA & Algorithms' },
  { id: 'aiml', label: 'AI & ML Core' },
  { id: 'java_oop', label: '☕ Java & JVM' },
  { id: 'cpp_oop', label: '⚡ C++ & OOP' },
  { id: 'python_core', label: '🐍 Python Internals' },
  { id: 'cs_hr', label: 'CS Core & Project' },
];

export const InterviewScreen: React.FC = () => {
  const {
    snapshot,
    explanationLang,
    setExplanationLang,
    recordInterviewEval,
    showToast,
  } = useGame();

  const [category, setCategory] = useState<InterviewCategory | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(INTERVIEW_BANK[0].id);
  const [replyText, setReplyText] = useState('');
  const [latestEval, setLatestEval] = useState<InterviewEvaluation | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [listening, setListening] = useState(false);

  const filteredQuestions = useMemo(
    () =>
      INTERVIEW_BANK.filter((q) => category === 'all' || q.category === category),
    [category]
  );

  const activeQuestion = useMemo(
    () =>
      filteredQuestions.find((q) => q.id === selectedId) ||
      filteredQuestions[0] ||
      INTERVIEW_BANK[0],
    [filteredQuestions, selectedId]
  );

  const pastEval = snapshot.interviewEvaluations[activeQuestion.id];
  const displayEval = latestEval?.questionId === activeQuestion.id ? latestEval : pastEval || null;

  const avgMarks = useMemo(() => {
    const vals = Object.values(snapshot.interviewEvaluations);
    if (vals.length === 0) return null;
    const sum = vals.reduce((a, b) => a + b.marks, 0);
    return (sum / vals.length).toFixed(1);
  }, [snapshot.interviewEvaluations]);

  const handleSelectQuestion = (id: string) => {
    setSelectedId(id);
    setReplyText(snapshot.interviewEvaluations[id]?.userReply || '');
    setLatestEval(null);
    setShowModel(false);
  };

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    const ev = evaluateInterviewReply(activeQuestion, replyText);
    setLatestEval(ev);
    recordInterviewEval(ev);
    setShowModel(true);
  };

  const handleVoiceInput = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown })
        .webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Voice input not supported in this browser — type your reply directly.', 'info');
      return;
    }

    try {
      const rec = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      rec.lang = 'en-IN';
      rec.interimResults = false;
      setListening(true);
      rec.onresult = (ev) => {
        const transcript = ev.results[0]?.[0]?.transcript || '';
        setReplyText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const moveNextQuestion = () => {
    const idx = filteredQuestions.findIndex((q) => q.id === activeQuestion.id);
    const next = filteredQuestions[(idx + 1) % filteredQuestions.length];
    if (next) handleSelectQuestion(next.id);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-24 md:pb-10">
      <Scroll3DReveal>
        <div className="studio-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <img
              src="/gifs/mascot-coding.gif"
              alt="Interviewer"
              className="hidden h-14 w-14 shrink-0 rounded-xl border border-black/10 bg-[#FAFAF8] p-1 sm:block"
            />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                🎓 B.Tech CSE (AI &amp; ML) Placement Mock Simulator
              </div>
              <h1 className="mt-1 font-serif text-3xl text-[#111113]">
                🎙️ Interactive Interview Preparation
              </h1>
              <p className="mt-1 text-sm text-[#5B5B66]">
                Answer the interviewer in your own words. Your reply is graded out of 10 marks against real placement rubrics with English &amp; Hinglish model answers.
              </p>
            </div>
          </div>

          <div className="studio-tray flex shrink-0 items-center gap-4 px-4 py-3">
            <div>
              <div className="text-[11px] font-semibold text-[#5B5B66]">Answered</div>
              <div className="font-mono text-lg font-bold text-[#111113]">
                {Object.keys(snapshot.interviewEvaluations).length}/{INTERVIEW_BANK.length}
              </div>
            </div>
            <div className="h-8 w-px bg-black/10" />
            <div>
              <div className="text-[11px] font-semibold text-[#5B5B66]">Avg Marks</div>
              <div className="font-mono text-lg font-bold text-emerald-700">
                {avgMarks ? `${avgMarks}/10` : '—'}
              </div>
            </div>
          </div>
        </div>
      </Scroll3DReveal>

      {/* Round Tabs (wrap cleanly on 360px phones) */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_LABELS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setCategory(cat.id);
              const first = INTERVIEW_BANK.find((q) => cat.id === 'all' || q.category === cat.id);
              if (first) handleSelectQuestion(first.id);
            }}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              category === cat.id
                ? 'border-[#111113] bg-[#111113] text-white'
                : 'border-black/10 bg-white text-[#5B5B66] hover:text-[#111113]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Question List */}
        <div className="min-w-0 space-y-2.5 lg:col-span-4">
          {filteredQuestions.map((q) => {
            const ev = snapshot.interviewEvaluations[q.id];
            const active = q.id === activeQuestion.id;
            return (
              <Tilt3DCard
                key={q.id}
                maxTilt={3}
                onClick={() => handleSelectQuestion(q.id)}
                className={`cursor-pointer p-3.5 ${
                  active ? 'border-[#2563EB] ring-2 ring-[#2563EB]/15' : ''
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#5B5B66]">
                  <span>{q.roleTag}</span>
                  {ev ? (
                    <span className="font-mono font-bold text-emerald-700">
                      {ev.marks}/{q.maxMarks}
                    </span>
                  ) : (
                    <span className="capitalize">{q.difficulty}</span>
                  )}
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-[#111113]">
                  {q.question}
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Right Active Interview Desk */}
        <div className="min-w-0 space-y-4 lg:col-span-8">
          <div className="studio-card space-y-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5B5B66]">
              <span>{activeQuestion.roleTag}</span>
              <span className="rounded-md bg-[#F3F2EE] px-2 py-0.5 font-mono text-[#111113]">
                Max Marks: {activeQuestion.maxMarks}
              </span>
            </div>

            <h2 className="text-lg font-bold leading-snug text-[#111113] sm:text-xl">
              {activeQuestion.question}
            </h2>

            <p className="rounded-xl border border-black/8 bg-[#FAFAF8] px-3.5 py-2.5 text-xs text-[#5B5B66]">
              Interviewer expects: {activeQuestion.contextHint}
            </p>

            <form onSubmit={handleSubmitReply} className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#5B5B66]">Your Answer</label>
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                    listening
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : 'border-black/10 bg-white text-[#5B5B66] hover:text-[#111113]'
                  }`}
                >
                  <Mic className="h-3 w-3" />
                  <span>{listening ? 'Listening...' : 'Speak Answer'}</span>
                </button>
              </div>

              <textarea
                rows={5}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Explain your approach, complexity, edge cases, or trade-offs as if talking to an interviewer..."
                className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] p-3.5 text-sm leading-relaxed text-[#111113] outline-none transition focus:border-[#2563EB] focus:bg-white"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowModel((m) => !m)}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  {showModel ? 'Hide Model Answer' : 'View Model 10/10 Answer'}
                </button>

                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="studio-btn bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit &amp; Grade</span>
                </button>
              </div>
            </form>
          </div>

          {/* Evaluation Marks & Feedback Card */}
          {displayEval && (
            <div className="studio-card animate-subtle-pop space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-3">
                <div className="flex items-center gap-3">
                  {displayEval.marks >= 8 ? (
                    <img src="/gifs/celebrate-win.gif" alt="Strong Hire" className="h-12 w-12 shrink-0" />
                  ) : null}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111113] font-mono text-lg font-bold text-white">
                    {displayEval.marks}/{displayEval.maxMarks}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111113]">{displayEval.verdict}</div>
                    <div className="text-xs text-[#5B5B66]">
                      Rubric Evaluation · {displayEval.matchedConcepts.length} of{' '}
                      {displayEval.matchedConcepts.length + displayEval.missingConcepts.length} core points covered
                    </div>
                  </div>
                </div>

                {/* English | Hinglish Toggle */}
                <div className="inline-flex rounded-lg border border-black/10 bg-[#F3F2EE] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setExplanationLang('english')}
                    className={`rounded-md px-2.5 py-1 ${
                      explanationLang === 'english' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplanationLang('hinglish')}
                    className={`rounded-md px-2.5 py-1 ${
                      explanationLang === 'hinglish' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#111113]">
                {explanationLang === 'hinglish'
                  ? displayEval.feedbackHinglish
                  : displayEval.feedbackEnglish}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
                  <div className="font-bold text-emerald-800">Points Covered</div>
                  {displayEval.matchedConcepts.length === 0 ? (
                    <div className="mt-1 text-emerald-700/80">None matched yet</div>
                  ) : (
                    <ul className="mt-1.5 space-y-1 text-emerald-900">
                      {displayEval.matchedConcepts.map((pt) => (
                        <li key={pt} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs">
                  <div className="font-bold text-amber-900">Add for Full Marks</div>
                  {displayEval.missingConcepts.length === 0 ? (
                    <div className="mt-1 text-amber-800">All rubric points nailed!</div>
                  ) : (
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-amber-950">
                      {displayEval.missingConcepts.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={moveNextQuestion}
                  className="studio-btn bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <span>Next Interview Question</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Model Answer Card (with Hinglish/English tab!) */}
          {showModel && (
            <div className="studio-card space-y-2.5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5B5B66]">
                  Model 10/10 Answer
                </span>
                <div className="inline-flex rounded-lg border border-black/10 bg-[#F3F2EE] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setExplanationLang('english')}
                    className={`rounded-md px-2.5 py-0.5 ${
                      explanationLang === 'english' ? 'bg-white text-[#111113]' : 'text-[#5B5B66]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplanationLang('hinglish')}
                    className={`rounded-md px-2.5 py-0.5 ${
                      explanationLang === 'hinglish' ? 'bg-white text-[#111113]' : 'text-[#5B5B66]'
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#111113]">
                {explanationLang === 'hinglish'
                  ? activeQuestion.modelAnswerHinglish
                  : activeQuestion.modelAnswerEnglish}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
