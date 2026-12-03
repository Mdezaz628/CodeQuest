import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Play, Send } from 'lucide-react';
import { executeCode, warmupPythonSandbox } from '../../services/codeRunner';
import type { Challenge, ExecutionResult } from '../../types';

const CodeEditor = lazy(() =>
  import('../CodeEditor').then((m) => ({ default: m.CodeEditor }))
);

interface CodeRunnerGameProps {
  challenge: Challenge;
  draftCode?: string;
  onSaveDraft: (code: string) => void;
  onResult: (passed: boolean) => void;
  onExecutionComplete?: (res: ExecutionResult) => void;
  solved: boolean;
}

export const CodeRunnerGame: React.FC<CodeRunnerGameProps> = ({
  challenge,
  draftCode,
  onSaveDraft,
  onResult,
  onExecutionComplete,
  solved,
}) => {
  const starter = challenge.starterCode || '';
  const [code, setCode] = useState<string>(draftCode ?? starter);
  const [running, setRunning] = useState(false);
  const [loadingPy, setLoadingPy] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [draftSaved, setDraftSaved] = useState(Boolean(draftCode && draftCode !== starter));

  useEffect(() => {
    const initial = draftCode ?? challenge.starterCode ?? '';
    setCode(initial);
    setResult(null);
    setDraftSaved(Boolean(draftCode && draftCode !== (challenge.starterCode ?? '')));
    if (challenge.language === 'python') {
      setLoadingPy(true);
      warmupPythonSandbox().finally(() => setLoadingPy(false));
    } else {
      setLoadingPy(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.id]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    onSaveDraft(next);
    setDraftSaved(true);
  };

  const handleRunTests = async (submitMode: boolean) => {
    setRunning(true);
    const allTests = challenge.testCases || [];
    const testsToRun = submitMode
      ? allTests
      : allTests.filter((t) => !t.hidden).length > 0
      ? allTests.filter((t) => !t.hidden)
      : allTests.slice(0, 1);

    try {
      const res = await executeCode(challenge.language, code, testsToRun);
      setResult(res);
      onExecutionComplete?.(res);
      if (submitMode) {
        onResult(res.ok);
      }
    } finally {
      setRunning(false);
    }
  };

  const sampleTests = (challenge.testCases || []).filter((t) => !t.hidden);
  const hiddenCount = (challenge.testCases || []).filter((t) => t.hidden).length;

  return (
    <div className="space-y-3">
      {loadingPy && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800">
          Preparing Python WASM sandbox (cached offline after first load)...
        </div>
      )}

      <Suspense
        fallback={
          <div className="studio-code-frame flex h-[240px] items-center justify-center font-mono text-xs text-zinc-400">
            Loading editor...
          </div>
        }
      >
        <CodeEditor
          value={code}
          language={challenge.language}
          onChange={handleCodeChange}
          onReset={() => {
            setCode(starter);
            onSaveDraft(starter);
            setDraftSaved(false);
            setResult(null);
          }}
          draftSaved={draftSaved}
        />
      </Suspense>

      {!solved && (
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            disabled={running}
            onClick={() => handleRunTests(false)}
            className="studio-btn flex-1 border border-black/15 bg-white px-4 py-2.5 text-sm text-[#111113] hover:bg-[#F3F2EE]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{running ? 'Running...' : 'Run Sample'}</span>
          </button>
          <button
            type="button"
            disabled={running}
            onClick={() => handleRunTests(true)}
            className="studio-btn flex-1 bg-[#111113] px-4 py-2.5 text-sm text-white hover:bg-[#27272A]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{running ? 'Judging...' : `Submit (${sampleTests.length + hiddenCount} tests)`}</span>
          </button>
        </div>
      )}

      {/* Test Cases & Output */}
      <div className="studio-card space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#5B5B66]">
            Test Cases ({sampleTests.length} sample, {hiddenCount} hidden)
          </span>
          {result && (
            <span className="rounded-md bg-[#F3F2EE] px-2 py-0.5 font-mono text-[10px] font-medium text-[#5B5B66]">
              {result.engine} · {result.runtimeMs}ms
            </span>
          )}
        </div>

        {result?.stderr && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-mono text-xs text-rose-800">
            <pre className="whitespace-pre-wrap break-words">{result.stderr}</pre>
          </div>
        )}

        {result?.testResults ? (
          <div className="space-y-2">
            {result.testResults.map((tr, i) => (
              <div
                key={i}
                className={`rounded-xl border p-2.5 text-xs ${
                  tr.passed
                    ? 'border-emerald-200 bg-emerald-50/70'
                    : 'border-rose-200 bg-rose-50/70'
                }`}
              >
                <div className="flex items-center justify-between font-semibold">
                  <span>
                    {tr.label} {tr.hidden ? '(Hidden)' : ''}
                  </span>
                  <span className={tr.passed ? 'text-emerald-700' : 'text-rose-700'}>
                    {tr.passed ? 'Passed' : 'Failed'}
                  </span>
                </div>
                {!tr.hidden && (
                  <div className="mt-1.5 grid grid-cols-1 gap-1.5 font-mono text-[11px] sm:grid-cols-3">
                    <div className="rounded-lg bg-white/80 p-1.5">
                      <div className="text-[10px] text-[#5B5B66]">Input</div>
                      <pre className="whitespace-pre-wrap">{tr.input.trim() || '(none)'}</pre>
                    </div>
                    <div className="rounded-lg bg-white/80 p-1.5">
                      <div className="text-[10px] text-[#5B5B66]">Expected</div>
                      <pre className="whitespace-pre-wrap">{tr.expected}</pre>
                    </div>
                    <div className="rounded-lg bg-white/80 p-1.5">
                      <div className="text-[10px] text-[#5B5B66]">Output</div>
                      <pre className="whitespace-pre-wrap">{tr.actual || '(empty)'}</pre>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {sampleTests.map((tc, i) => (
              <div
                key={i}
                className="grid grid-cols-1 gap-2 rounded-xl border border-black/8 bg-[#FAFAF8] p-2.5 font-mono text-xs sm:grid-cols-2"
              >
                <div>
                  <div className="text-[10px] text-[#5B5B66]">Sample Input</div>
                  <pre className="mt-0.5 whitespace-pre-wrap">{tc.input.trim() || '(none)'}</pre>
                </div>
                <div>
                  <div className="text-[10px] text-[#5B5B66]">Expected Output</div>
                  <pre className="mt-0.5 whitespace-pre-wrap">{tc.expectedOutput}</pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
