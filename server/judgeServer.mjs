import http from 'node:http';
import crypto from 'node:crypto';

const PORT = Number(process.env.JUDGE_PORT || 8787);
const JUDGE0_URL = (process.env.JUDGE0_URL || 'https://ce.judge0.com').replace(/\/$/, '');
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';
const JUDGE0_CPP_LANGUAGE_ID = Number(process.env.JUDGE0_CPP_ID || 54); // C++ (GCC)
const JUDGE0_JAVA_LANGUAGE_ID = Number(process.env.JUDGE0_JAVA_ID || 62); // Java (OpenJDK)

// In-memory LRU-style result cache (PRD Section 7: "cached results for identical code")
const resultCache = new Map();
const MAX_CACHE = 400;

// Simple sliding-window rate limiter per IP (PRD Section 7: "Limits, queue")
const rateMap = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 30;

function checkRateLimit(ip) {
  const now = Date.now();
  const hits = (rateMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX_REQ) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  return true;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

async function runOnJudge0(code, testCases, languageId = JUDGE0_CPP_LANGUAGE_ID) {
  const cacheKey = crypto
    .createHash('sha256')
    .update(JSON.stringify({ code, testCases, languageId }))
    .digest('hex');

  if (resultCache.has(cacheKey)) {
    return { ...resultCache.get(cacheKey), cached: true };
  }

  const cases = Array.isArray(testCases) && testCases.length > 0 ? testCases : [{ input: '', expectedOutput: '' }];
  const testResults = [];
  let firstStdout = '';
  let firstStderr = '';
  let allOk = true;
  const started = Date.now();

  for (let i = 0; i < cases.length; i++) {
    const tc = cases[i];
    const headers = { 'Content-Type': 'application/json' };
    if (JUDGE0_API_KEY) {
      headers['X-RapidAPI-Key'] = JUDGE0_API_KEY;
    }

    const resp = await fetch(`${JUDGE0_URL}/submissions?base64_encoded=false&wait=true`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        source_code: code,
        language_id: languageId,
        stdin: tc.input || '',
        cpu_time_limit: 3,
        wall_time_limit: 5,
        memory_limit: 128000,
      }),
    });

    if (!resp.ok) {
      throw new Error(`Judge0 upstream returned ${resp.status}`);
    }

    const sub = await resp.json();
    const stdout = (sub.stdout || '').trim();
    const stderr = [sub.compile_output, sub.stderr, sub.message].filter(Boolean).join('\n').trim();
    const expected = (tc.expectedOutput || '').trim();
    const statusId = sub.status?.id || 0;
    // Judge0 status 3 = Accepted
    const passed = statusId === 3 && (expected === '' || stdout === expected);

    if (i === 0) {
      firstStdout = stdout;
      firstStderr = stderr;
    }
    if (!passed) allOk = false;

    testResults.push({
      label: tc.label || `Test ${i + 1}`,
      passed,
      hidden: Boolean(tc.hidden),
      input: tc.input || '',
      expected,
      actual: stdout,
    });

    // Stop early on compile error so we don't waste submissions
    if (statusId === 6) break;
  }

  const payload = {
    ok: allOk,
    stdout: firstStdout,
    stderr: firstStderr,
    runtimeMs: Date.now() - started,
    engine: 'judge0-server',
    testResults,
  };

  if (resultCache.size >= MAX_CACHE) {
    const oldest = resultCache.keys().next().value;
    resultCache.delete(oldest);
  }
  resultCache.set(cacheKey, payload);
  return payload;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  if (req.url === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, judge0Url: JUDGE0_URL, cachedEntries: resultCache.size });
    return;
  }

  if ((req.url === '/api/execute/cpp' || req.url === '/api/execute/java') && req.method === 'POST') {
    const ip = req.socket.remoteAddress || 'local';
    if (!checkRateLimit(ip)) {
      sendJson(res, 429, { error: 'Rate limit exceeded (max 30 runs/min). Wait a moment.' });
      return;
    }

    let bodyRaw = '';
    for await (const chunk of req) {
      bodyRaw += chunk;
      if (bodyRaw.length > 64_000) {
        sendJson(res, 413, { error: 'Code payload too large (64KB max).' });
        return;
      }
    }

    try {
      const { code, testCases } = JSON.parse(bodyRaw);
      if (typeof code !== 'string' || !code.trim()) {
        sendJson(res, 400, { error: 'Missing source code.' });
        return;
      }
      const langId = req.url === '/api/execute/java' ? JUDGE0_JAVA_LANGUAGE_ID : JUDGE0_CPP_LANGUAGE_ID;
      const result = await runOnJudge0(code, testCases, langId);
      sendJson(res, 200, result);
    } catch (err) {
      sendJson(res, 502, {
        error: err instanceof Error ? err.message : 'Judge0 sandbox unavailable',
      });
    }
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`CodeQuest Judge0 C++ proxy running on http://localhost:${PORT}`);
});
