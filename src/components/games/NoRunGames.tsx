import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Check } from 'lucide-react';
import type { Challenge } from '../../types';
import { CodeBlock } from '../CodeBlock';

interface NoRunGameProps {
  challenge: Challenge;
  onResult: (passed: boolean) => void;
  solved: boolean;
}

export const NoRunGames: React.FC<NoRunGameProps> = ({ challenge, onResult, solved }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [predictedText, setPredictedText] = useState<string>('');
  const [filledTokens, setFilledTokens] = useState<(string | null)[]>([]);
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [orderedLines, setOrderedLines] = useState<string[]>([]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<'idle' | 'wrong'>('idle');

  const blankCount = useMemo(
    () => (challenge.code ? challenge.code.split('___').length - 1 : 0),
    [challenge.code]
  );

  useEffect(() => {
    setSelectedOption('');
    setPredictedText('');
    setFilledTokens(Array(blankCount).fill(null));
    setActiveSlot(0);
    setOrderedLines(challenge.lines ? [...challenge.lines] : []);
    setStatusMsg('idle');
  }, [challenge.id, blankCount, challenge.lines]);

  const markWrong = () => {
    setStatusMsg('wrong');
    onResult(false);
  };

  const markCorrect = () => {
    setStatusMsg('idle');
    onResult(true);
  };

  if (challenge.type === 'quiz') {
    const options = challenge.options || [];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    return (
      <div className="space-y-3">
        <div className="space-y-2">
          {options.map((opt, idx) => {
            const active = selectedOption === opt;
            return (
              <button
                key={opt}
                type="button"
                disabled={solved}
                onClick={() => {
                  setSelectedOption(opt);
                  setStatusMsg('idle');
                }}
                className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                  active
                    ? 'border-[#2563EB] bg-[#EFF6FF] ring-2 ring-[#2563EB]/20'
                    : 'border-black/10 bg-white hover:border-black/25 hover:bg-[#FAFAF8]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                    active ? 'bg-[#2563EB] text-white' : 'bg-[#F3F2EE] text-[#5B5B66]'
                  }`}
                >
                  {letters[idx]}
                </span>
                <span className="font-medium leading-snug text-[#111113]">{opt}</span>
              </button>
            );
          })}
        </div>

        {statusMsg === 'wrong' && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
            <img src="/gifs/oops-bonk.gif" alt="Try again" className="h-6 w-6 shrink-0" />
            <span>Incorrect — stay here and try another option.</span>
          </div>
        )}

        {!solved && (
          <button
            type="button"
            disabled={!selectedOption}
            onClick={() => (selectedOption === challenge.answer ? markCorrect() : markWrong())}
            className="studio-btn w-full bg-[#111113] px-4 py-3 text-sm text-white hover:bg-[#27272A]"
          >
            <Check className="h-4 w-4" />
            <span>Check Answer</span>
          </button>
        )}
      </div>
    );
  }

  if (challenge.type === 'predict_output') {
    const normalizeOut = (s: string) =>
      s
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((ln) => ln.trimEnd())
        .join('\n')
        .trim();

    return (
      <div className="space-y-3">
        {challenge.code && <CodeBlock code={challenge.code} language={challenge.language} />}

        <div>
          <label
            htmlFor="predict-output-input"
            className="mb-1.5 block text-xs font-semibold text-[#5B5B66]"
          >
            Console Output
          </label>
          <textarea
            id="predict-output-input"
            rows={2}
            disabled={solved}
            value={predictedText}
            onChange={(e) => {
              setPredictedText(e.target.value);
              setStatusMsg('idle');
            }}
            placeholder="Type exact output..."
            className="w-full rounded-xl border border-black/15 bg-white p-3 font-mono text-sm font-medium text-[#111113] outline-none transition focus:border-[#2563EB]"
          />
        </div>

        {statusMsg === 'wrong' && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            Incorrect output — trace the code line by line and try again.
          </div>
        )}

        {!solved && (
          <button
            type="button"
            disabled={!predictedText.trim()}
            onClick={() =>
              normalizeOut(predictedText) === normalizeOut(String(challenge.answer || ''))
                ? markCorrect()
                : markWrong()
            }
            className="studio-btn w-full bg-[#111113] px-4 py-3 text-sm text-white hover:bg-[#27272A]"
          >
            <Check className="h-4 w-4" />
            <span>Check Output</span>
          </button>
        )}
      </div>
    );
  }

  if (challenge.type === 'fill_blank') {
    const codeParts = (challenge.code || '').split('___');
    const tokenBank = challenge.tokens || [];

    const handlePickToken = (tok: string) => {
      if (solved) return;
      setStatusMsg('idle');
      const next = [...filledTokens];
      let targetIdx = activeSlot;
      if (next[targetIdx] !== null) {
        const firstEmpty = next.findIndex((x) => x === null);
        targetIdx = firstEmpty === -1 ? activeSlot : firstEmpty;
      }
      next[targetIdx] = tok;
      setFilledTokens(next);
      const nextEmpty = next.findIndex((x) => x === null);
      if (nextEmpty !== -1) setActiveSlot(nextEmpty);
    };

    const handleClearSlot = (idx: number) => {
      if (solved) return;
      setStatusMsg('idle');
      const next = [...filledTokens];
      next[idx] = null;
      setFilledTokens(next);
      setActiveSlot(idx);
    };

    const allFilled = filledTokens.length === blankCount && filledTokens.every((t) => t !== null);

    return (
      <div className="space-y-3">
        <div className="studio-code-frame p-4 font-mono text-[13.5px] leading-7 text-zinc-100">
          <div className="overflow-x-auto whitespace-pre-wrap break-words">
            {codeParts.map((part, idx) => (
              <React.Fragment key={idx}>
                <span>{part}</span>
                {idx < blankCount && (
                  <button
                    type="button"
                    onClick={() =>
                      filledTokens[idx] !== null ? handleClearSlot(idx) : setActiveSlot(idx)
                    }
                    className={`mx-1 inline-flex min-w-[56px] items-center justify-center rounded-lg border px-2 py-0.5 font-mono text-xs font-semibold transition ${
                      filledTokens[idx]
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : activeSlot === idx
                        ? 'border-white/50 bg-white/15 text-white'
                        : 'border-dashed border-zinc-500 bg-white/5 text-zinc-400'
                    }`}
                  >
                    {filledTokens[idx] ?? `slot ${idx + 1}`}
                  </button>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B5B66]">
          <span>Tap a token for slot #{activeSlot + 1}</span>
          {!solved && (
            <button
              type="button"
              onClick={() => {
                setFilledTokens(Array(blankCount).fill(null));
                setActiveSlot(0);
              }}
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {tokenBank.map((tok, i) => (
            <button
              key={`${tok}-${i}`}
              type="button"
              disabled={solved}
              onClick={() => handlePickToken(tok)}
              className="studio-btn border border-black/15 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#111113] hover:border-[#2563EB]"
            >
              {tok}
            </button>
          ))}
        </div>

        {statusMsg === 'wrong' && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            Incorrect token placement — tap a slot to swap it.
          </div>
        )}

        {!solved && (
          <button
            type="button"
            disabled={!allFilled}
            onClick={() => {
              const expected = Array.isArray(challenge.answer)
                ? challenge.answer
                : [String(challenge.answer || '')];
              const ok =
                filledTokens.length === expected.length &&
                filledTokens.every((val, i) => val === expected[i]);
              ok ? markCorrect() : markWrong();
            }}
            className="studio-btn w-full bg-[#111113] px-4 py-3 text-sm text-white hover:bg-[#27272A]"
          >
            <Check className="h-4 w-4" />
            <span>Check Code</span>
          </button>
        )}
      </div>
    );
  }

  // Arrange lines
  const moveLine = (from: number, to: number) => {
    if (solved || to < 0 || to >= orderedLines.length) return;
    setStatusMsg('idle');
    const next = [...orderedLines];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setOrderedLines(next);
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {orderedLines.map((line, idx) => (
          <div
            key={`${idx}-${line}`}
            draggable={!solved}
            onDragStart={() => setDragIdx(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIdx !== null && dragIdx !== idx) moveLine(dragIdx, idx);
              setDragIdx(null);
            }}
            className={`flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#111318] px-3 py-2.5 text-zinc-100 ${
              dragIdx === idx ? 'opacity-60' : ''
            }`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span className="shrink-0 select-none font-mono text-xs text-zinc-500">{idx + 1}</span>
              <code className="overflow-x-auto whitespace-pre font-mono text-xs sm:text-[13px]">
                {line}
              </code>
            </div>

            {!solved && (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label="Move line up"
                  disabled={idx === 0}
                  onClick={() => moveLine(idx, idx - 1)}
                  className="rounded-lg border border-white/15 bg-white/8 p-1.5 text-white disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move line down"
                  disabled={idx === orderedLines.length - 1}
                  onClick={() => moveLine(idx, idx + 1)}
                  className="rounded-lg border border-white/15 bg-white/8 p-1.5 text-white disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {statusMsg === 'wrong' && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
          Order is off — adjust the sequence and check again.
        </div>
      )}

      {!solved && (
        <button
          type="button"
          onClick={() => {
            const expected = Array.isArray(challenge.answer) ? challenge.answer : [];
            const ok =
              orderedLines.length === expected.length &&
              orderedLines.every((ln, i) => ln === expected[i]);
            ok ? markCorrect() : markWrong();
          }}
          className="studio-btn w-full bg-[#111113] px-4 py-3 text-sm text-white hover:bg-[#27272A]"
        >
          <Check className="h-4 w-4" />
          <span>Verify Order</span>
        </button>
      )}
    </div>
  );
};
