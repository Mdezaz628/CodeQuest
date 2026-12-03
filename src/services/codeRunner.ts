import type { ExecutionResult, Language, TestCase } from '../types';
import { runCppLocalFallback } from './cppLocalRunner';
import { runJavaLocalFallback } from './javaLocalRunner';
import { executePythonProgram } from './safePythonInterpreter';

const WORKER_TIMEOUT_MS = 5000;

class PyodideWorkerPool {
  private worker: Worker | null = null;
  private reqCounter = 0;
  private pyodideWarmed = false;

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker('/workers/pyodideWorker.js');
    }
    return this.worker;
  }

  private resetWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.pyodideWarmed = false;
  }

  public async warmup(): Promise<boolean> {
    if (this.pyodideWarmed) return true;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
    return new Promise((resolve) => {
      try {
        const w = this.getWorker();
        const id = ++this.reqCounter;
        const timer = window.setTimeout(() => resolve(false), 6000);
        const handler = (ev: MessageEvent) => {
          if (ev.data?.id === id) {
            clearTimeout(timer);
            w.removeEventListener('message', handler);
            const ok = Boolean(ev.data?.ok);
            if (ok) this.pyodideWarmed = true;
            resolve(ok);
          }
        };
        w.addEventListener('message', handler);
        w.postMessage({ id, type: 'warmup' });
      } catch {
        resolve(false);
      }
    });
  }

  public async run(code: string, testCases: TestCase[]): Promise<ExecutionResult> {
    const started = performance.now();
    // Instant CSP-safe pure TS Python runner when offline without cached WASM or in non-browser tests
    if (typeof Worker === 'undefined' || (typeof navigator !== 'undefined' && !navigator.onLine && !this.pyodideWarmed)) {
      return runPythonLocalFallback(code, testCases, started);
    }

    return new Promise((resolve) => {
      let w: Worker;
      try {
        w = this.getWorker();
      } catch {
        resolve(runPythonLocalFallback(code, testCases, started));
        return;
      }

      const id = ++this.reqCounter;
      const waitMs = this.pyodideWarmed ? WORKER_TIMEOUT_MS : 6500;
      const timer = window.setTimeout(() => {
        this.resetWorker();
        // If WASM CDN stalled on slow mobile connection, fail gracefully to local Python interpreter
        resolve(runPythonLocalFallback(code, testCases, started));
      }, waitMs);

      const onMsg = (ev: MessageEvent) => {
        if (ev.data?.id !== id) return;
        clearTimeout(timer);
        w.removeEventListener('message', onMsg);

        if (!ev.data.ok) {
          resolve(runPythonLocalFallback(code, testCases, started));
          return;
        }
        this.pyodideWarmed = true;

        const rawResults = (ev.data.results || []) as {
          label: string;
          hidden: boolean;
          input: string;
          expected: string;
          actual: string;
          stderr: string;
          ok: boolean;
        }[];

        const mapped = rawResults.map((r) => ({
          label: r.label,
          hidden: r.hidden,
          input: r.input,
          expected: r.expected,
          actual: r.actual,
          passed: r.ok && (r.expected === '' || r.actual === r.expected),
        }));

        resolve({
          ok: mapped.every((m) => m.passed),
          stdout: rawResults[0]?.actual || '',
          stderr: rawResults.find((r) => r.stderr)?.stderr || '',
          runtimeMs: Math.max(1, Math.round(performance.now() - started)),
          engine: 'pyodide-worker',
          testResults: mapped,
        });
      };

      w.addEventListener('message', onMsg);
      w.postMessage({ id, type: 'run', code, testCases });
    });
  }
}

const pyPool = new PyodideWorkerPool();

export function warmupPythonSandbox(): Promise<boolean> {
  return pyPool.warmup();
}

/**
 * Pure TypeScript CSP-safe Python evaluator (runs cleanly offline or when Pyodide WASM isn't cached yet).
 */
export function runPythonLocalFallback(
  code: string,
  testCases: TestCase[],
  started = performance.now()
): ExecutionResult {
  if (/\b(window|document|localStorage|sessionStorage|fetch|eval|exec|__import__\(['"]os['"])\b/.test(code)) {
    return {
      ok: false,
      stdout: '',
      stderr: 'SecurityError: restricted browser or OS module inside sandbox.',
      runtimeMs: 2,
      engine: 'local-sandbox-fallback',
    };
  }
  const cases = testCases.length > 0 ? testCases : [{ input: '', expectedOutput: '' }];
  const lines = code.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || t.startsWith('#')) continue;
    if (/^(if|elif|else|for|while|def|class|try|except|finally)\b/.test(t) && !t.includes(':') && !t.endsWith(':')) {
      return {
        ok: false,
        stdout: '',
        stderr: `SyntaxError: expected ':' on line ${i + 1}`,
        runtimeMs: 4,
        engine: 'local-sandbox-fallback',
      };
    }
  }

  let firstStderr = '';
  const testResults = cases.map((tc, idx) => {
    const actual = executePythonProgram(code, tc.input || '');
    if (idx === 0 && actual.stderr) firstStderr = actual.stderr;
    const expected = (tc.expectedOutput || '').trim();
    return {
      label: tc.label || `Test ${idx + 1}`,
      hidden: Boolean(tc.hidden),
      input: tc.input || '',
      expected,
      actual: actual.stdout,
      passed: actual.ok && (expected === '' || actual.stdout === expected),
    };
  });

  return {
    ok: testResults.every((t) => t.passed),
    stdout: testResults[0]?.actual || '',
    stderr: firstStderr,
    runtimeMs: Math.max(1, Math.round(performance.now() - started)),
    engine: 'local-sandbox-fallback',
    testResults,
  };
}

export async function executeCode(
  language: Language,
  code: string,
  testCases: TestCase[] = []
): Promise<ExecutionResult> {
  if (language === 'python') {
    return pyPool.run(code, testCases);
  }

  // Try optional backend Judge0 sandbox proxy first (/api/execute/cpp or /api/execute/java)
  const started = performance.now();
  const endpoint = language === 'java' ? '/api/execute/java' : '/api/execute/cpp';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, testCases }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (resp.ok && resp.headers.get('content-type')?.includes('application/json')) {
      const data = (await resp.json()) as ExecutionResult;
      if (data && data.engine === 'judge0-server') {
        return {
          ...data,
          runtimeMs: data.runtimeMs || Math.round(performance.now() - started),
        };
      }
    }
  } catch {
    // Judge0 server not running — cleanly fall back to CSP-safe local interpreter
  }

  return language === 'java'
    ? runJavaLocalFallback(code, testCases)
    : runCppLocalFallback(code, testCases);
}
