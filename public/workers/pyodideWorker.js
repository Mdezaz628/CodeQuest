/* eslint-disable no-restricted-globals */
// Isolated Web Worker for Python execution via lazy-loaded Pyodide WASM
let pyodideReadyPromise = null;
let pyodideInstance = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideReadyPromise) {
    pyodideReadyPromise = (async () => {
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js');
      const py = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
      });
      pyodideInstance = py;
      return py;
    })();
  }
  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const { id, type, code, testCases } = event.data;

  if (type === 'warmup') {
    try {
      await ensurePyodide();
      self.postMessage({ id, ok: true, warmed: true });
    } catch (err) {
      self.postMessage({ id, ok: false, error: err ? String(err) : 'Pyodide load failed' });
    }
    return;
  }

  try {
    const py = await ensurePyodide();
    const cases = Array.isArray(testCases) && testCases.length > 0 ? testCases : [{ input: '', expectedOutput: '' }];
    const results = [];

    for (let idx = 0; idx < cases.length; idx++) {
      const tc = cases[idx];
      py.globals.set('__cq_code', code);
      py.globals.set('__cq_stdin', tc.input || '');

      const runnerPy = `
import sys, io, traceback
_old_in, _old_out, _old_err = sys.stdin, sys.stdout, sys.stderr
_out = io.StringIO()
_err = io.StringIO()
sys.stdin = io.StringIO(__cq_stdin)
sys.stdout = _out
sys.stderr = _err
_ok = True
try:
    exec(compile(__cq_code, '<challenge.py>', 'exec'), {'__name__': '__main__'})
except BaseException:
    _ok = False
    traceback.print_exc(file=_err)
finally:
    sys.stdin, sys.stdout, sys.stderr = _old_in, _old_out, _old_err
(_ok, _out.getvalue(), _err.getvalue())
`;
      const resProxy = await py.runPythonAsync(runnerPy);
      const [ok, stdout, stderr] = resProxy.toJs();
      resProxy.destroy();

      results.push({
        label: tc.label || `Test ${idx + 1}`,
        hidden: Boolean(tc.hidden),
        input: tc.input || '',
        expected: (tc.expectedOutput || '').trim(),
        actual: String(stdout || '').trim(),
        stderr: String(stderr || ''),
        ok: Boolean(ok),
      });
    }

    self.postMessage({ id, ok: true, results });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
