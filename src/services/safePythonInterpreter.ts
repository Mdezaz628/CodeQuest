/**
 * Pure TypeScript CSP-safe Python 3 educational interpreter (ZERO `eval` / ZERO `new Function`).
 * Used automatically whenever Pyodide WASM is offline, slow on mobile CDN, or blocked.
 */

class PyReturn {
  constructor(public readonly value: unknown) {}
}
class PyBreak {}
class PyContinue {}
class PyValueError extends Error {}
class PyStopIteration extends Error {}

interface PyTok {
  kind: 'num' | 'str' | 'fstr' | 'id' | 'op' | 'eof';
  val: string;
}

const PY_MAX_STEPS = 120_000;

interface PyCallable {
  __pyfn: true;
  params: { name: string; defaultVal?: unknown; star?: boolean; kwstar?: boolean }[];
  call: (posArgs: unknown[], kwArgs?: Record<string, unknown>) => unknown;
}

interface PyTuple {
  __tuple: true;
  items: unknown[];
}

interface PyDict {
  __dict: true;
  map: Map<unknown, unknown>;
}

interface PySet {
  __set: true;
  set: Set<unknown>;
}

function isTuple(v: unknown): v is PyTuple {
  return Boolean(v && typeof v === 'object' && (v as PyTuple).__tuple);
}
function mkTuple(items: unknown[]): PyTuple {
  return { __tuple: true, items };
}
function isDict(v: unknown): v is PyDict {
  return Boolean(v && typeof v === 'object' && (v as PyDict).__dict);
}
function mkDict(entries?: [unknown, unknown][]): PyDict {
  return { __dict: true, map: new Map(entries) };
}
function isSet(v: unknown): v is PySet {
  return Boolean(v && typeof v === 'object' && (v as PySet).__set);
}
function mkSet(vals?: Iterable<unknown>): PySet {
  return { __set: true, set: new Set(vals) };
}

function pyIterable(val: unknown): unknown[] {
  if (Array.isArray(val)) return val;
  if (isTuple(val)) return val.items;
  if (isSet(val)) return Array.from(val.set);
  if (isDict(val)) return Array.from(val.map.keys());
  if (typeof val === 'string') return val.split('');
  if (val && typeof val === 'object' && typeof (val as { __nextAll?: () => unknown[] }).__nextAll === 'function') {
    return (val as { __nextAll: () => unknown[] }).__nextAll();
  }
  if (val && typeof val === 'object' && typeof (val as { __iter?: () => unknown[] }).__iter === 'function') {
    return (val as { __iter: () => unknown[] }).__iter();
  }
  return [];
}

function pyRepr(val: unknown): string {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return `'${val}'`;
  if (Array.isArray(val)) return `[${val.map(pyRepr).join(', ')}]`;
  if (isTuple(val)) {
    if (val.items.length === 1) return `(${pyRepr(val.items[0])},)`;
    return `(${val.items.map(pyRepr).join(', ')})`;
  }
  if (isSet(val)) return `{${Array.from(val.set).map(pyRepr).join(', ')}}`;
  if (isDict(val)) {
    return `{${Array.from(val.map.entries()).map(([k, v]) => `${pyRepr(k)}: ${pyRepr(v)}`).join(', ')}}`;
  }
  return String(val);
}

function pyStr(val: unknown): string {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (typeof val === 'string') return val;
  if (Array.isArray(val) || isTuple(val) || isSet(val) || isDict(val)) return pyRepr(val);
  return String(val);
}

function pyBool(val: unknown): boolean {
  if (val === null || val === undefined || val === false || val === 0 || val === '') return false;
  if (Array.isArray(val)) return val.length > 0;
  if (isTuple(val)) return val.items.length > 0;
  if (isSet(val)) return val.set.size > 0;
  if (isDict(val)) return val.map.size > 0;
  if (val && typeof val === 'object' && '__rawArr' in (val as Record<string, unknown>)) {
    return ((val as { __rawArr: unknown[] }).__rawArr).length > 0;
  }
  return Boolean(val);
}

function pyEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => pyEqual(x, b[i]));
  }
  if (isTuple(a) && isTuple(b)) {
    return a.items.length === b.items.length && a.items.every((x, i) => pyEqual(x, b.items[i]));
  }
  if (isDict(a) && isDict(b)) {
    if (a.map.size !== b.map.size) return false;
    for (const [k, v] of a.map.entries()) {
      if (!b.map.has(k) || !pyEqual(v, b.map.get(k))) return false;
    }
    return true;
  }
  if (isSet(a) && isSet(b)) {
    if (a.set.size !== b.set.size) return false;
    for (const v of a.set) if (!b.set.has(v)) return false;
    return true;
  }
  return false;
}

function pyCompare(a: unknown, b: unknown): number {
  if (isTuple(a) && isTuple(b)) {
    const len = Math.min(a.items.length, b.items.length);
    for (let i = 0; i < len; i++) {
      const c = pyCompare(a.items[i], b.items[i]);
      if (c !== 0) return c;
    }
    return a.items.length - b.items.length;
  }
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  const sa = pyStr(a);
  const sb = pyStr(b);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

function tokenizePyExpr(src: string): PyTok[] {
  const toks: PyTok[] = [];
  let i = 0;
  const n = src.length;
  const twoOps = ['//', '**', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|='];
  while (i < n) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '#') break;
    // f-string
    if ((ch === 'f' || ch === 'F') && (src[i + 1] === "'" || src[i + 1] === '"')) {
      const quote = src[i + 1];
      i += 2;
      let raw = '';
      while (i < n && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < n) {
          const esc = src[i + 1];
          raw += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
          i += 2;
        } else {
          raw += src[i++];
        }
      }
      i++;
      toks.push({ kind: 'fstr', val: raw });
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i++;
      let s = '';
      while (i < n && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < n) {
          const esc = src[i + 1];
          s += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
          i += 2;
        } else {
          s += src[i++];
        }
      }
      i++;
      toks.push({ kind: 'str', val: s });
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let s = '';
      while (i < n && /[0-9.]/.test(src[i])) s += src[i++];
      toks.push({ kind: 'num', val: s });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let s = '';
      while (i < n && /[a-zA-Z0-9_]/.test(src[i])) s += src[i++];
      toks.push({ kind: 'id', val: s });
      continue;
    }
    const duo = src.slice(i, i + 2);
    if (twoOps.includes(duo)) {
      toks.push({ kind: 'op', val: duo });
      i += 2;
      continue;
    }
    toks.push({ kind: 'op', val: ch });
    i++;
  }
  toks.push({ kind: 'eof', val: '' });
  return toks;
}

interface PyStmtNode {
  indent: number;
  text: string;
  lineNo: number;
}

interface PyBlockNode {
  kind: 'block';
  stmts: PyCompiledStmt[];
}
type PyCompiledStmt =
  | { kind: 'simple'; text: string; decorators?: string[]; lineNo: number }
  | { kind: 'if'; cond: string; body: PyBlockNode; elifs: { cond: string; body: PyBlockNode }[]; elseBody?: PyBlockNode }
  | { kind: 'for'; target: string; iterExpr: string; body: PyBlockNode }
  | { kind: 'while'; cond: string; body: PyBlockNode }
  | { kind: 'def'; name: string; paramsRaw: string; body: PyBlockNode; isAsync?: boolean; decorators: string[] }
  | { kind: 'class'; name: string; base?: string; metaclass?: string; body: PyBlockNode }
  | { kind: 'try'; body: PyBlockNode; exceptVar?: string; exceptBody?: PyBlockNode; finallyBody?: PyBlockNode }
  | { kind: 'with'; expr: string; varName?: string; body: PyBlockNode };

function splitStatementsOnLine(line: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let quote: string | null = null;
  let depth = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      cur += ch;
      if (ch === '\\') cur += line[++i] || '';
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      cur += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      cur += ch;
    } else if (ch === '#' && depth === 0) {
      break;
    } else if (ch === ';' && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function buildPythonAst(src: string): PyBlockNode {
  const rawLines = src.replace(/\r\n/g, '\n').split('\n');
  const flat: PyStmtNode[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const ln = rawLines[i];
    // Strip trailing comment safely
    let stripped = '';
    let q: string | null = null;
    for (let j = 0; j < ln.length; j++) {
      const c = ln[j];
      if (q) {
        stripped += c;
        if (c === '\\') stripped += ln[++j] || '';
        else if (c === q) q = null;
      } else {
        if (c === "'" || c === '"') {
          q = c;
          stripped += c;
        } else if (c === '#') break;
        else stripped += c;
      }
    }
    if (!stripped.trim()) continue;
    const indent = stripped.search(/\S/);
    flat.push({ indent, text: stripped.trim(), lineNo: i + 1 });
  }

  let idx = 0;
  const parseBlock = (minIndent: number): PyBlockNode => {
    const stmts: PyCompiledStmt[] = [];
    let pendingDecorators: string[] = [];

    while (idx < flat.length && flat[idx].indent >= minIndent) {
      const cur = flat[idx];
      if (cur.text.startsWith('@')) {
        pendingDecorators.push(cur.text.slice(1).trim());
        idx++;
        continue;
      }

      if (cur.text.startsWith('if ') && cur.text.endsWith(':')) {
        const cond = cur.text.slice(3, -1).trim();
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        const elifs: { cond: string; body: PyBlockNode }[] = [];
        let elseBody: PyBlockNode | undefined;
        while (idx < flat.length && flat[idx].indent === cur.indent && flat[idx].text.startsWith('elif ') && flat[idx].text.endsWith(':')) {
          const ec = flat[idx].text.slice(5, -1).trim();
          idx++;
          const eb = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
          elifs.push({ cond: ec, body: eb });
        }
        if (idx < flat.length && flat[idx].indent === cur.indent && /^else\s*:$/.test(flat[idx].text)) {
          idx++;
          elseBody = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        }
        stmts.push({ kind: 'if', cond, body, elifs, elseBody });
        continue;
      }

      if (cur.text.startsWith('for ') && cur.text.endsWith(':')) {
        const header = cur.text.slice(4, -1).trim();
        const inPos = header.search(/\s+in\s+/);
        const target = header.slice(0, inPos).trim();
        const iterExpr = header.slice(inPos + 4).trim();
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        stmts.push({ kind: 'for', target, iterExpr, body });
        continue;
      }

      if (cur.text.startsWith('while ') && cur.text.endsWith(':')) {
        const cond = cur.text.slice(6, -1).trim();
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        stmts.push({ kind: 'while', cond, body });
        continue;
      }

      if ((cur.text.startsWith('def ') || cur.text.startsWith('async def ')) && cur.text.endsWith(':')) {
        const isAsync = cur.text.startsWith('async ');
        const rest = cur.text.slice(isAsync ? 10 : 4, -1).trim();
        const openP = rest.indexOf('(');
        const closeP = rest.lastIndexOf(')');
        const name = rest.slice(0, openP).trim();
        const paramsRaw = rest.slice(openP + 1, closeP).trim();
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        stmts.push({ kind: 'def', name, paramsRaw, body, isAsync, decorators: pendingDecorators });
        pendingDecorators = [];
        continue;
      }

      if (cur.text.startsWith('class ') && cur.text.endsWith(':')) {
        const rest = cur.text.slice(6, -1).trim();
        const openP = rest.indexOf('(');
        const name = (openP === -1 ? rest : rest.slice(0, openP)).trim();
        const inside = openP !== -1 ? rest.slice(openP + 1, rest.lastIndexOf(')')) : '';
        let base: string | undefined;
        let metaclass: string | undefined;
        if (inside.includes('metaclass=')) metaclass = inside.split('metaclass=')[1].split(',')[0].trim();
        else if (inside.trim()) base = inside.trim();
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        stmts.push({ kind: 'class', name, base, metaclass, body });
        pendingDecorators = [];
        continue;
      }

      if (/^try\s*:$/.test(cur.text)) {
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        let exceptBody: PyBlockNode | undefined;
        let finallyBody: PyBlockNode | undefined;
        if (idx < flat.length && flat[idx].indent === cur.indent && /^except\b.*:$/.test(flat[idx].text)) {
          idx++;
          exceptBody = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        }
        if (idx < flat.length && flat[idx].indent === cur.indent && /^finally\s*:$/.test(flat[idx].text)) {
          idx++;
          finallyBody = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        }
        stmts.push({ kind: 'try', body, exceptBody, finallyBody });
        continue;
      }

      if (cur.text.startsWith('with ') && cur.text.endsWith(':')) {
        const rest = cur.text.slice(5, -1).trim();
        const asMatch = rest.match(/^([\s\S]+)\s+as\s+(\w+)$/);
        const expr = asMatch ? asMatch[1].trim() : rest;
        const varName = asMatch ? asMatch[2].trim() : undefined;
        idx++;
        const body = idx < flat.length && flat[idx].indent > cur.indent ? parseBlock(flat[idx].indent) : { kind: 'block' as const, stmts: [] };
        stmts.push({ kind: 'with', expr, varName, body });
        continue;
      }

      // Single-line suite shorthand like `if a == b: ans = 1`
      const singleColonMatch = cur.text.match(/^(if|elif|else|for|while)\b([^:]*):\s+(.+)$/);
      if (singleColonMatch) {
        const [, kw, head, inlineBodyText] = singleColonMatch;
        const subStmts: PyCompiledStmt[] = splitStatementsOnLine(inlineBodyText).map((s) => ({
          kind: 'simple',
          text: s,
          lineNo: cur.lineNo,
        }));
        const inlineBlock: PyBlockNode = { kind: 'block', stmts: subStmts };
        idx++;
        if (kw === 'if') {
          const elifs: { cond: string; body: PyBlockNode }[] = [];
          let elseBody: PyBlockNode | undefined;
          while (idx < flat.length && flat[idx].indent === cur.indent) {
            const nxt = flat[idx].text;
            const mElif = nxt.match(/^elif\s+([^:]+):\s*(.*)$/);
            const mElse = nxt.match(/^else\s*:\s*(.*)$/);
            if (mElif) {
              idx++;
              const eb = mElif[2].trim()
                ? { kind: 'block' as const, stmts: splitStatementsOnLine(mElif[2]).map((s) => ({ kind: 'simple' as const, text: s, lineNo: cur.lineNo })) }
                : idx < flat.length && flat[idx].indent > cur.indent
                ? parseBlock(flat[idx].indent)
                : { kind: 'block' as const, stmts: [] };
              elifs.push({ cond: mElif[1].trim(), body: eb });
            } else if (mElse) {
              idx++;
              elseBody = mElse[1].trim()
                ? { kind: 'block' as const, stmts: splitStatementsOnLine(mElse[1]).map((s) => ({ kind: 'simple' as const, text: s, lineNo: cur.lineNo })) }
                : idx < flat.length && flat[idx].indent > cur.indent
                ? parseBlock(flat[idx].indent)
                : { kind: 'block' as const, stmts: [] };
              break;
            } else break;
          }
          stmts.push({ kind: 'if', cond: head.trim(), body: inlineBlock, elifs, elseBody });
          continue;
        }
        if (kw === 'for') {
          const inPos = head.search(/\s+in\s+/);
          stmts.push({ kind: 'for', target: head.slice(0, inPos).trim(), iterExpr: head.slice(inPos + 4).trim(), body: inlineBlock });
          continue;
        }
        if (kw === 'while') {
          stmts.push({ kind: 'while', cond: head.trim(), body: inlineBlock });
          continue;
        }
      }

      for (const part of splitStatementsOnLine(cur.text)) {
        stmts.push({ kind: 'simple', text: part, decorators: pendingDecorators, lineNo: cur.lineNo });
      }
      pendingDecorators = [];
      idx++;
    }
    return { kind: 'block', stmts };
  };

  return parseBlock(0);
}

export function executePythonProgram(
  src: string,
  stdin: string
): { ok: boolean; stdout: string; stderr: string } {
  const stdinLines = stdin.replace(/\r\n/g, '\n').split('\n');
  let lineIdx = 0;
  const outLines: string[] = [];
  let steps = 0;
  const tick = () => {
    if (++steps > PY_MAX_STEPS) {
      throw new Error('Time Limit Exceeded (infinite loop detected).');
    }
  };

  type PyScope = Map<string, unknown>;
  const rootScope: PyScope = new Map();

  // Builtins & modules
  const mathMod = {
    gcd: (a: number, b: number): number => (b === 0 ? Math.abs(a) : mathMod.gcd(b, a % b)),
    lcm: (a: number, b: number): number => Math.abs((a * b) / (mathMod.gcd(a, b) || 1)),
    sqrt: (x: number) => Math.sqrt(x),
    exp: (x: number) => Math.exp(x),
  };

  const collectionsMod = {
    deque: (init?: unknown): Record<string, unknown> => {
      const q = init ? [...pyIterable(init)] : [];
      return {
        __rawArr: q,
        append: (v: unknown) => q.push(v),
        popleft: () => q.shift(),
        pop: () => q.pop(),
        __iter: () => q,
      };
    },
    Counter: (init?: unknown): PyDict => {
      const d = mkDict();
      for (const item of pyIterable(init ?? [])) {
        d.map.set(item, Number(d.map.get(item) || 0) + 1);
      }
      return d;
    },
  };

  const bisectMod = {
    bisect_left: (arr: unknown[], x: unknown): number => {
      let lo = 0;
      let hi = arr.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pyCompare(arr[mid], x) < 0) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    },
  };

  const heapqMod = {
    nlargest: (k: number, arr: unknown[]): unknown[] =>
      [...arr].sort((a, b) => pyCompare(b, a)).slice(0, k),
  };

  const ioMod = {
    StringIO: (text = ''): Record<string, unknown> => {
      const lines = String(text).split('\n');
      let pos = 0;
      return {
        readline: () => (pos < lines.length ? lines[pos++] : ''),
        __iter: () => lines,
      };
    },
  };

  const queueMod = {
    Queue: (): Record<string, unknown> => {
      const q: unknown[] = [];
      return {
        put: (x: unknown) => q.push(x),
        get: () => q.shift(),
        empty: () => q.length === 0,
      };
    },
  };

  const asyncioMod = {
    sleep: () => null,
    gather: (...args: unknown[]) => args,
    run: (val: unknown) => val,
  };

  const contextlibMod = {
    contextmanager: {
      __pyfn: true as const,
      params: [{ name: 'fn' }],
      call: (pos: unknown[]): PyCallable => {
        const fn = pos[0] as PyCallable;
        return {
          __pyfn: true,
          params: fn?.params || [],
          call: (cPos, cKw) => ({ __pycmFn: fn, pos: cPos, kw: cKw }),
        };
      },
    },
  };

  const lookup = (scopes: PyScope[], name: string): { found: boolean; val: unknown } => {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) return { found: true, val: scopes[i].get(name) };
    }
    return { found: false, val: undefined };
  };

  const assignTarget = (scopes: PyScope[], targetStr: string, val: unknown) => {
    const clean = targetStr.replace(/^\((.*)\)$/, '$1').trim();
    const parts = splitTopLevelComma(clean);
    if (parts.length > 1) {
      const items = pyIterable(val);
      parts.forEach((p, idx) => assignTarget(scopes, p, items[idx]));
      return;
    }
    // Check subscript assign `arr[i] = val` or `obj.prop = val`
    const subMatch = clean.match(/^(.+)\[([^\]]+)\]$/);
    if (subMatch) {
      const col = evalPyExpr(scopes, subMatch[1]);
      const idx = evalPyExpr(scopes, subMatch[2]);
      if (Array.isArray(col)) {
        const i = Number(idx);
        col[i < 0 ? col.length + i : i] = val;
      } else if (isDict(col)) {
        col.map.set(idx, val);
      } else if (col && typeof col === 'object') {
        (col as Record<string, unknown>)[pyStr(idx)] = val;
      }
      return;
    }
    const attrMatch = clean.match(/^(.+)\.(\w+)$/);
    if (attrMatch) {
      const obj = evalPyExpr(scopes, attrMatch[1]) as Record<string, unknown>;
      if (obj && typeof obj === 'object') obj[attrMatch[2]] = val;
      return;
    }
    scopes[scopes.length - 1].set(clean, val);
  };

  function splitTopLevelComma(text: string): string[] {
    const out: string[] = [];
    let cur = '';
    let q: string | null = null;
    let d = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        cur += c;
        if (c === '\\') cur += text[++i] || '';
        else if (c === q) q = null;
        continue;
      }
      if (c === "'" || c === '"') {
        q = c;
        cur += c;
      } else if ('([{'.includes(c)) {
        d++;
        cur += c;
      } else if (')]}'.includes(c)) {
        d--;
        cur += c;
      } else if (c === ',' && d === 0) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += c;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function formatPyString(scopes: PyScope[], template: string): string {
    let res = '';
    let i = 0;
    while (i < template.length) {
      if (template[i] === '{') {
        let j = i + 1;
        let d = 1;
        while (j < template.length && d > 0) {
          if (template[j] === '{') d++;
          else if (template[j] === '}') d--;
          if (d > 0) j++;
        }
        const inside = template.slice(i + 1, j);
        const colonIdx = inside.lastIndexOf(':');
        const exprPart = colonIdx !== -1 && /\.\d+f$/.test(inside.slice(colonIdx + 1)) ? inside.slice(0, colonIdx) : inside;
        const specPart = colonIdx !== -1 && /\.\d+f$/.test(inside.slice(colonIdx + 1)) ? inside.slice(colonIdx + 1) : '';
        const val = evalPyExpr(scopes, exprPart);
        if (specPart) {
          const digits = parseInt(specPart.slice(1, -1), 10);
          res += Number(val).toFixed(digits);
        } else {
          res += pyStr(val);
        }
        i = j + 1;
      } else {
        res += template[i++];
      }
    }
    return res;
  }

  function makeBuiltin(name: string): PyCallable | undefined {
    const fnMap: Record<string, PyCallable['call']> = {
      input: () => (lineIdx < stdinLines.length ? stdinLines[lineIdx++] : ''),
      int: (args) => {
        const raw = args[0];
        if (typeof raw === 'number') return Math.trunc(raw);
        if (typeof raw === 'boolean') return raw ? 1 : 0;
        const s = String(raw).trim();
        if (!/^-?\d+$/.test(s)) throw new PyValueError(`invalid literal for int(): '${s}'`);
        return parseInt(s, 10);
      },
      float: (args) => {
        const n = Number(args[0]);
        if (Number.isNaN(n)) throw new PyValueError('invalid literal for float()');
        return n;
      },
      str: (args) => pyStr(args[0]),
      bool: (args) => pyBool(args[0]),
      round: (args) => {
        const val = Number(args[0]);
        const d = Number(args[1] ?? 0);
        const f = 10 ** d;
        const scaled = val * f;
        const fl = Math.floor(scaled);
        const diff = scaled - fl;
        const r = Math.abs(diff - 0.5) < 1e-9 ? (fl % 2 === 0 ? fl : fl + 1) : Math.round(scaled);
        return d <= 0 ? r : Number((r / f).toFixed(d));
      },
      abs: (args) => Math.abs(Number(args[0])),
      len: (args) => pyIterable(args[0]).length,
      range: (args) => {
        let start = 0;
        let stop = 0;
        let step = 1;
        if (args.length === 1) stop = Number(args[0]);
        else if (args.length === 2) {
          start = Number(args[0]);
          stop = Number(args[1]);
        } else {
          start = Number(args[0]);
          stop = Number(args[1]);
          step = Number(args[2]);
        }
        const res: number[] = [];
        if (step > 0) for (let k = start; k < stop; k += step) res.push(k);
        else if (step < 0) for (let k = start; k > stop; k += step) res.push(k);
        return res;
      },
      list: (args) => (args.length === 0 ? [] : [...pyIterable(args[0])]),
      tuple: (args) => mkTuple(args.length === 0 ? [] : [...pyIterable(args[0])]),
      set: (args) => mkSet(args.length === 0 ? [] : pyIterable(args[0])),
      dict: () => mkDict(),
      enumerate: (args) => pyIterable(args[0]).map((v, idx) => mkTuple([idx, v])),
      zip: (args) => {
        const cols = args.map(pyIterable);
        const minLen = cols.length ? Math.min(...cols.map((c) => c.length)) : 0;
        const out: PyTuple[] = [];
        for (let i = 0; i < minLen; i++) out.push(mkTuple(cols.map((c) => c[i])));
        return out;
      },
      map: (args) => {
        const fn = args[0] as PyCallable;
        const items = pyIterable(args[1]);
        return items.map((item) => fn.call([item]));
      },
      sum: (args) => pyIterable(args[0]).reduce((acc: number, x) => acc + Number(x), 0),
      min: (args, kw) => {
        const items = args.length === 1 && (Array.isArray(args[0]) || isTuple(args[0]) || isSet(args[0]) || isDict(args[0]) || typeof (args[0] as { __iter?: unknown })?.__iter === 'function')
          ? pyIterable(args[0])
          : args;
        const keyFn = kw?.key as PyCallable | undefined;
        return items.reduce((best, x) => {
          const kb = keyFn ? keyFn.call([best]) : best;
          const kx = keyFn ? keyFn.call([x]) : x;
          return pyCompare(kx, kb) < 0 ? x : best;
        });
      },
      max: (args, kw) => {
        const items = args.length === 1 && (Array.isArray(args[0]) || isTuple(args[0]) || isSet(args[0]) || isDict(args[0]) || typeof (args[0] as { __iter?: unknown })?.__iter === 'function')
          ? pyIterable(args[0])
          : args;
        const keyFn = kw?.key as PyCallable | undefined;
        return items.reduce((best, x) => {
          const kb = keyFn ? keyFn.call([best]) : best;
          const kx = keyFn ? keyFn.call([x]) : x;
          return pyCompare(kx, kb) > 0 ? x : best;
        });
      },
      sorted: (args, kw) => {
        const copy = [...pyIterable(args[0])];
        const keyFn = kw?.key as PyCallable | undefined;
        const rev = Boolean(kw?.reverse);
        copy.sort((a, b) => {
          const ka = keyFn ? keyFn.call([a]) : a;
          const kb = keyFn ? keyFn.call([b]) : b;
          return rev ? pyCompare(kb, ka) : pyCompare(ka, kb);
        });
        return copy;
      },
      next: (args) => {
        const items = pyIterable(args[0]);
        if (items.length > 0) return items[0];
        if (args.length > 1) return args[1];
        throw new PyStopIteration();
      },
      print: (args, kw) => {
        const sep = kw?.sep !== undefined ? String(kw.sep) : ' ';
        outLines.push(args.map(pyStr).join(sep));
        return null;
      },
    };
    const fn = fnMap[name];
    return fn ? { __pyfn: true, params: [], call: fn } : undefined;
  }

  function evalPyExpr(scopes: PyScope[], rawExpr: string): unknown {
    const toks = tokenizePyExpr(rawExpr.trim());
    let cur = 0;

    const peek = (off = 0) => toks[Math.min(cur + off, toks.length - 1)];
    const next = () => toks[cur++];
    const matchOp = (op: string) => (peek().kind === 'op' && peek().val === op ? (cur++, true) : false);
    const matchId = (id: string) => (peek().kind === 'id' && peek().val === id ? (cur++, true) : false);

    // Handle generator/comprehension inside parens or brackets cleanly!
    const evalGenComp = (exprStr: string, targetStr: string, iterStr: string, filterStr?: string): unknown[] => {
      const iterItems = pyIterable(evalPyExpr(scopes, iterStr));
      const res: unknown[] = [];
      const compScope: PyScope = new Map();
      scopes.push(compScope);
      try {
        for (const item of iterItems) {
          tick();
          assignTarget([compScope], targetStr, item);
          if (filterStr && !pyBool(evalPyExpr(scopes, filterStr))) continue;
          res.push(evalPyExpr(scopes, exprStr));
        }
      } finally {
        scopes.pop();
      }
      return res;
    };

    const parseTop = (): unknown => parseLambda();

    const parseLambda = (): unknown => {
      if (peek().kind === 'id' && peek().val === 'lambda') {
        next();
        const paramNames: string[] = [];
        while (peek().val !== ':') {
          if (peek().kind === 'id') paramNames.push(next().val);
          if (!matchOp(',')) break;
        }
        matchOp(':');
        const bodyTokens: string[] = [];
        let d = 0;
        while (peek().kind !== 'eof') {
          const tk = peek();
          if ('([{'.includes(tk.val)) d++;
          else if (')]}'.includes(tk.val)) {
            if (d === 0) break;
            d--;
          } else if (tk.val === ',' && d === 0) break;
          bodyTokens.push(tk.kind === 'str' ? JSON.stringify(tk.val) : tk.val);
          next();
        }
        const bodyExpr = bodyTokens.join(' ');
        return {
          __pyfn: true,
          params: paramNames.map((n) => ({ name: n })),
          call: (posArgs) => {
            const fnScope: PyScope = new Map();
            paramNames.forEach((p, idx) => fnScope.set(p, posArgs[idx]));
            scopes.push(fnScope);
            try {
              return evalPyExpr(scopes, bodyExpr);
            } finally {
              scopes.pop();
            }
          },
        } as PyCallable;
      }
      return parseTernary();
    };

    const skipExprUntil = (stopIds: Set<string>) => {
      let d = 0;
      while (cur < toks.length - 1) {
        const tk = peek();
        if (tk.kind === 'op') {
          if (tk.val === '(' || tk.val === '[' || tk.val === '{') d++;
          else if (tk.val === ')' || tk.val === ']' || tk.val === '}') {
            if (d === 0) break;
            d--;
          } else if (d === 0 && (tk.val === ',' || tk.val === ':')) break;
        } else if (tk.kind === 'eof') {
          break;
        } else if (d === 0 && tk.kind === 'id' && stopIds.has(tk.val)) {
          break;
        }
        next();
      }
    };

    const parseTernary = (): unknown => {
      const startCur = cur;
      let d = 0;
      let ifIdx = -1;
      let elseIdx = -1;
      let ternDepth = 0;
      let scan = startCur;
      while (scan < toks.length - 1) {
        const tk = toks[scan];
        if (tk.kind === 'op') {
          if (tk.val === '(' || tk.val === '[' || tk.val === '{') d++;
          else if (tk.val === ')' || tk.val === ']' || tk.val === '}') {
            if (d === 0) break;
            d--;
          } else if (d === 0 && (tk.val === ',' || tk.val === ':')) {
            break;
          }
        } else if (d === 0 && tk.kind === 'id') {
          if (tk.val === 'for') break;
          if (tk.val === 'if') {
            if (ifIdx === -1) ifIdx = scan;
            else ternDepth++;
          } else if (tk.val === 'else') {
            if (ifIdx !== -1) {
              if (ternDepth === 0) {
                elseIdx = scan;
                break;
              }
              ternDepth--;
            }
          }
        }
        scan++;
      }
      if (ifIdx !== -1 && elseIdx !== -1) {
        cur = ifIdx + 1;
        const cond = parseOr();
        if (pyBool(cond)) {
          cur = startCur;
          const yes = parseOr();
          cur = elseIdx + 1;
          skipExprUntil(new Set(['for']));
          return yes;
        }
        cur = elseIdx + 1;
        return parseTernary();
      }
      cur = startCur;
      return parseOr();
    };

    const parseOr = (): unknown => {
      let left = parseAnd();
      while (peek().kind === 'id' && peek().val === 'or') {
        next();
        if (pyBool(left)) {
          skipExprUntil(new Set(['if', 'else', 'for', 'or']));
          continue;
        }
        left = parseAnd();
      }
      return left;
    };

    const parseAnd = (): unknown => {
      let left = parseNot();
      while (peek().kind === 'id' && peek().val === 'and') {
        next();
        if (!pyBool(left)) {
          skipExprUntil(new Set(['if', 'else', 'for', 'or', 'and']));
          continue;
        }
        left = parseNot();
      }
      return left;
    };

    const parseNot = (): unknown => {
      if (peek().kind === 'id' && peek().val === 'not') {
        next();
        return !pyBool(parseNot());
      }
      return parseComp();
    };

    const parseComp = (): unknown => {
      let left = parseBitOr();
      while (
        ['==', '!=', '<', '<=', '>', '>='].includes(peek().val) ||
        (peek().kind === 'id' && (peek().val === 'in' || peek().val === 'not'))
      ) {
        if (peek().kind === 'id' && peek().val === 'not' && peek(1).val === 'in') {
          cur += 2;
          const right = parseBitOr();
          left = !checkIn(left, right);
        } else if (matchId('in')) {
          const right = parseBitOr();
          left = checkIn(left, right);
        } else {
          const op = next().val;
          const right = parseBitOr();
          if (op === '==') left = pyEqual(left, right);
          else if (op === '!=') left = !pyEqual(left, right);
          else if (op === '<') left = pyCompare(left, right) < 0;
          else if (op === '<=') left = pyCompare(left, right) <= 0;
          else if (op === '>') left = pyCompare(left, right) > 0;
          else left = pyCompare(left, right) >= 0;
        }
      }
      return left;
    };

    const checkIn = (needle: unknown, hay: unknown): boolean => {
      if (typeof hay === 'string') return hay.includes(pyStr(needle));
      if (isSet(hay)) return hay.set.has(needle);
      if (isDict(hay)) return hay.map.has(needle);
      return pyIterable(hay).some((x) => pyEqual(x, needle));
    };

    const parseBitOr = (): unknown => {
      let l = parseBitAnd();
      while (matchOp('|')) l = Number(l) | Number(parseBitAnd());
      return l;
    };

    const parseBitAnd = (): unknown => {
      let l = parseAdd();
      while (matchOp('&')) {
        const r = parseAdd();
        if (isSet(l) && isSet(r)) {
          const inter = mkSet();
          for (const v of l.set) if (r.set.has(v)) inter.set.add(v);
          l = inter;
        } else {
          l = Number(l) & Number(r);
        }
      }
      return l;
    };

    const parseAdd = (): unknown => {
      let l = parseMul();
      while (peek().val === '+' || peek().val === '-') {
        const op = next().val;
        const r = parseMul();
        if (op === '+') {
          if (Array.isArray(l) && Array.isArray(r)) l = [...l, ...r];
          else if (typeof l === 'string' || typeof r === 'string') l = pyStr(l) + pyStr(r);
          else l = Number(l) + Number(r);
        } else {
          l = Number(l) - Number(r);
        }
      }
      return l;
    };

    const parseMul = (): unknown => {
      let l = parseUnary();
      while (['*', '/', '//', '%'].includes(peek().val)) {
        const op = next().val;
        const r = parseUnary();
        if (op === '*') {
          if (Array.isArray(l)) {
            const cnt = Math.max(0, Number(r));
            const res: unknown[] = [];
            for (let k = 0; k < cnt; k++) res.push(...l);
            l = res;
          } else {
            l = Number(l) * Number(r);
          }
        } else if (op === '/') l = Number(l) / Number(r);
        else if (op === '//') l = Math.floor(Number(l) / Number(r));
        else {
          const m = Number(r);
          l = ((Number(l) % m) + m) % m;
        }
      }
      return l;
    };

    const parseUnary = (): unknown => {
      if (matchOp('-')) return -Number(parseUnary());
      if (matchOp('+')) return Number(parseUnary());
      return parsePower();
    };

    const parsePower = (): unknown => {
      const l = parsePostfix();
      if (matchOp('**')) return Number(l) ** Number(parseUnary());
      return l;
    };

    const parsePostfix = (): unknown => {
      let val = parsePrimary();
      while (cur < toks.length - 1) {
        if (matchOp('[')) {
          // Check slice `a[start:end:step]` vs index `a[i]`
          let sliceParts = 0;
          let depth = 0;
          let scan = cur;
          while (scan < toks.length - 1) {
            if (toks[scan].val === '[') depth++;
            else if (toks[scan].val === ']') {
              if (depth === 0) break;
              depth--;
            } else if (toks[scan].val === ':' && depth === 0) sliceParts++;
            scan++;
          }
          if (sliceParts > 0) {
            const rawSlice = collectRawBetween(toks, cur, scan);
            cur = scan + 1;
            const segs = rawSlice.split(':');
            const arr = typeof val === 'string' ? val.split('') : pyIterable(val);
            const len = arr.length;
            const normIdx = (n: number) => (n < 0 ? Math.max(0, len + n) : Math.min(len, n));
            const step = segs[2]?.trim() ? Number(evalPyExpr(scopes, segs[2])) : 1;
            if (step === -1 && !segs[0]?.trim() && !segs[1]?.trim()) {
              const rev = [...arr].reverse();
              val = typeof val === 'string' ? rev.join('') : rev;
            } else {
              const start = segs[0]?.trim() ? normIdx(Number(evalPyExpr(scopes, segs[0]))) : 0;
              const stop = segs[1]?.trim() ? normIdx(Number(evalPyExpr(scopes, segs[1]))) : len;
              const sliced = arr.slice(start, stop);
              val = typeof val === 'string' ? sliced.join('') : sliced;
            }
          } else {
            const idxVal = parseTop();
            matchOp(']');
            if (
              Array.isArray(val) ||
              isTuple(val) ||
              typeof val === 'string' ||
              (val && typeof val === 'object' && Array.isArray((val as { __rawArr?: unknown[] }).__rawArr))
            ) {
              const items = Array.isArray(val)
                ? val
                : isTuple(val)
                ? val.items
                : typeof val === 'string'
                ? val
                : (val as { __rawArr: unknown[] }).__rawArr;
              const rawIdx = Number(idxVal);
              const pos = rawIdx < 0 ? items.length + rawIdx : rawIdx;
              val = items[pos];
            } else if (isDict(val)) {
              val = val.map.get(idxVal);
            }
          }
        } else if (matchOp('.')) {
          const prop = next().val;
          if (matchOp('(')) {
            const { posArgs, kwArgs } = parseCallArgs();
            val = callPyMethod(val, prop, posArgs, kwArgs);
          } else {
            val = (val as Record<string, unknown>)?.[prop];
          }
        } else if (matchOp('(')) {
          const { posArgs, kwArgs } = parseCallArgs();
          const fn = val as PyCallable;
          val = fn?.__pyfn
            ? fn.call(posArgs, kwArgs)
            : typeof fn === 'function'
            ? (fn as (...a: unknown[]) => unknown)(...posArgs)
            : val;
        } else {
          break;
        }
      }
      return val;
    };

    const parseCallArgs = () => {
      const posArgs: unknown[] = [];
      const kwArgs: Record<string, unknown> = {};
      if (!matchOp(')')) {
        // Check generator expression argument `sum(expr for target in iter [if cond])`
        const genCheck = tryParseGenInside(toks, cur);
        if (genCheck) {
          cur = genCheck.afterClose;
          posArgs.push(evalGenComp(genCheck.exprStr, genCheck.targetStr, genCheck.iterStr, genCheck.filterStr));
          return { posArgs, kwArgs };
        }
        do {
          if (peek().kind === 'id' && peek(1).val === '=') {
            const kw = next().val;
            next();
            kwArgs[kw] = parseTop();
          } else if (matchOp('**')) {
            const d = parseTop();
            if (isDict(d)) {
              for (const [k, v] of d.map.entries()) kwArgs[pyStr(k)] = v;
            } else if (d && typeof d === 'object') {
              Object.assign(kwArgs, d as Record<string, unknown>);
            }
          } else if (matchOp('*')) {
            posArgs.push(...pyIterable(parseTop()));
          } else {
            posArgs.push(parseTop());
          }
        } while (matchOp(','));
        matchOp(')');
      }
      return { posArgs, kwArgs };
    };

    const parsePrimary = (): unknown => {
      const t = peek();
      if (t.kind === 'num') {
        next();
        return Number(t.val);
      }
      if (t.kind === 'str') {
        next();
        return t.val;
      }
      if (t.kind === 'fstr') {
        next();
        return formatPyString(scopes, t.val);
      }
      if (t.kind === 'id') {
        const id = next().val;
        if (id === 'True') return true;
        if (id === 'False') return false;
        if (id === 'None') return null;
        if (id === 'await') return parseUnary();
        const found = lookup(scopes, id);
        if (found.found) return found.val;
        const builtin = makeBuiltin(id);
        if (builtin) return builtin;
        return undefined;
      }
      if (matchOp('(')) {
        if (matchOp(')')) return mkTuple([]);
        const genCheck = tryParseGenInside(toks, cur);
        if (genCheck) {
          cur = genCheck.afterClose;
          return evalGenComp(genCheck.exprStr, genCheck.targetStr, genCheck.iterStr, genCheck.filterStr);
        }
        const first = parseTop();
        if (matchOp(',')) {
          const items = [first];
          if (!matchOp(')')) {
            do {
              items.push(parseTop());
            } while (matchOp(','));
            matchOp(')');
          }
          return mkTuple(items);
        }
        matchOp(')');
        return first;
      }
      if (matchOp('[')) {
        if (matchOp(']')) return [];
        const genCheck = tryParseGenInside(toks, cur, ']');
        if (genCheck) {
          cur = genCheck.afterClose;
          return evalGenComp(genCheck.exprStr, genCheck.targetStr, genCheck.iterStr, genCheck.filterStr);
        }
        const items: unknown[] = [];
        do {
          items.push(parseTop());
        } while (matchOp(','));
        matchOp(']');
        return items;
      }
      if (matchOp('{')) {
        if (matchOp('}')) return mkDict();
        const entries: [unknown, unknown][] = [];
        const k1 = parseTop();
        if (matchOp(':')) {
          const v1 = parseTop();
          entries.push([k1, v1]);
          while (matchOp(',')) {
            if (peek().kind === 'op' && peek().val === '}') break;
            const k = parseTop();
            matchOp(':');
            const v = parseTop();
            entries.push([k, v]);
          }
          matchOp('}');
          return mkDict(entries);
        }
        const setItems = [k1];
        while (matchOp(',')) {
          if (peek().kind === 'op' && peek().val === '}') break;
          setItems.push(parseTop());
        }
        matchOp('}');
        return mkSet(setItems);
      }
      next();
      return undefined;
    };

    // Detect `a, b` bare tuple return expressions
    const first = parseTop();
    if (cur < toks.length - 1 && matchOp(',')) {
      const items = [first];
      while (cur < toks.length - 1) {
        items.push(parseTop());
        if (!matchOp(',')) break;
      }
      return mkTuple(items);
    }
    return first;
  }

  function collectRawBetween(toks: PyTok[], start: number, end: number): string {
    const out: string[] = [];
    for (let i = start; i < end; i++) {
      const t = toks[i];
      if (t.kind === 'str') out.push(JSON.stringify(t.val));
      else if (t.kind === 'fstr') out.push(`f${JSON.stringify(t.val)}`);
      else out.push(t.val);
    }
    return out.join(' ');
  }

  function tryParseGenInside(toks: PyTok[], start: number, closingChar = ')'): {
    exprStr: string;
    targetStr: string;
    iterStr: string;
    filterStr?: string;
    afterClose: number;
  } | null {
    let depth = 0;
    let forIdx = -1;
    let inIdx = -1;
    let ifIdx = -1;
    let endIdx = -1;
    for (let k = start; k < toks.length - 1; k++) {
      const tk = toks[k];
      if (tk.kind === 'op') {
        if ('([{'.includes(tk.val)) depth++;
        else if (')]}'.includes(tk.val)) {
          if (depth === 0 && tk.val === closingChar) {
            endIdx = k;
            break;
          }
          depth--;
        } else if (depth === 0 && tk.val === ',' && (forIdx === -1 || inIdx !== -1)) {
          return null;
        }
      } else if (depth === 0 && tk.kind === 'id') {
        if (tk.val === 'for' && forIdx === -1) forIdx = k;
        else if (tk.val === 'in' && forIdx !== -1 && inIdx === -1) inIdx = k;
        else if (tk.val === 'if' && inIdx !== -1 && ifIdx === -1) ifIdx = k;
      }
    }
    if (forIdx === -1 || inIdx === -1 || endIdx === -1) return null;
    const exprStr = collectRawBetween(toks, start, forIdx);
    const targetStr = collectRawBetween(toks, forIdx + 1, inIdx);
    const iterStr = collectRawBetween(toks, inIdx + 1, ifIdx !== -1 ? ifIdx : endIdx);
    const filterStr = ifIdx !== -1 ? collectRawBetween(toks, ifIdx + 1, endIdx) : undefined;
    return { exprStr, targetStr, iterStr, filterStr, afterClose: endIdx + 1 };
  }

  function callPyMethod(target: unknown, method: string, posArgs: unknown[], kwArgs: Record<string, unknown>): unknown {
    if (typeof target === 'string') {
      if (method === 'strip') return target.trim();
      if (method === 'lower') return target.toLowerCase();
      if (method === 'capitalize') return target ? target[0].toUpperCase() + target.slice(1).toLowerCase() : '';
      if (method === 'split') {
        const sep = posArgs[0];
        if (sep === undefined) return target.trim() ? target.trim().split(/\s+/) : [];
        return target.split(String(sep));
      }
      if (method === 'startswith') return target.startsWith(String(posArgs[0]));
      if (method === 'join') return pyIterable(posArgs[0]).map(pyStr).join(target);
    }
    if (Array.isArray(target)) {
      if (method === 'append') {
        target.push(posArgs[0]);
        return null;
      }
      if (method === 'extend') {
        target.push(...pyIterable(posArgs[0]));
        return null;
      }
      if (method === 'pop') return posArgs.length ? target.splice(Number(posArgs[0]), 1)[0] : target.pop();
      if (method === 'sort') {
        const keyFn = kwArgs?.key as PyCallable | undefined;
        const rev = Boolean(kwArgs?.reverse);
        target.sort((a, b) => {
          const ka = keyFn ? keyFn.call([a]) : a;
          const kb = keyFn ? keyFn.call([b]) : b;
          return rev ? pyCompare(kb, ka) : pyCompare(ka, kb);
        });
        return null;
      }
    }
    if (isSet(target)) {
      if (method === 'add') {
        target.set.add(posArgs[0]);
        return null;
      }
    }
    if (isDict(target)) {
      if (method === 'get') return target.map.has(posArgs[0]) ? target.map.get(posArgs[0]) : posArgs[1] ?? null;
      if (method === 'keys') return Array.from(target.map.keys());
      if (method === 'values') return Array.from(target.map.values());
    }
    if (target && typeof target === 'object') {
      const rec = target as Record<string, unknown>;
      const member = rec[method];
      if (typeof member === 'function') return member(...posArgs);
      if (member && typeof member === 'object' && (member as PyCallable).__pyfn) {
        return (member as PyCallable).call(posArgs, kwArgs);
      }
    }
    return undefined;
  }

  function execBlock(scopes: PyScope[], block: PyBlockNode, onYield?: (val: unknown) => void): void {
    for (const stmt of block.stmts) {
      tick();
      if (stmt.kind === 'simple') {
        const t = stmt.text.trim();
        if (!t || t === 'pass') continue;
        if (t === 'break') throw new PyBreak();
        if (t === 'continue') throw new PyContinue();
        if (t === 'raise' || t.startsWith('raise ')) {
          const rExpr = t.slice(5).trim();
          if (rExpr === 'StopIteration' || rExpr.startsWith('StopIteration(')) {
            throw new PyStopIteration();
          }
          throw new PyValueError(rExpr);
        }
        if (t === 'return' || t.startsWith('return ')) {
          const expr = t.slice(6).trim();
          throw new PyReturn(expr ? evalPyExpr(scopes, expr) : null);
        }
        if (t === 'yield' || t.startsWith('yield ')) {
          const expr = t.slice(5).trim();
          const val = expr ? evalPyExpr(scopes, expr) : null;
          if (onYield) {
            onYield(val);
          } else {
            const yieldBucket = lookup(scopes, '__yields');
            if (yieldBucket.found && Array.isArray(yieldBucket.val)) {
              yieldBucket.val.push(val);
            }
          }
          continue;
        }

        if (t.startsWith('import ') || t.startsWith('from ')) {
          const impMatch = t.match(/^import\s+(\w+)/);
          const fromMatch = t.match(/^from\s+(\w+)\s+import\s+(.+)$/);
          if (impMatch) {
            const m = impMatch[1];
            const modMap: Record<string, unknown> = { math: mathMod, io: ioMod, queue: queueMod, asyncio: asyncioMod, bisect: bisectMod, heapq: heapqMod };
            if (modMap[m]) rootScope.set(m, modMap[m]);
          } else if (fromMatch) {
            const [, m, names] = fromMatch;
            const modMap: Record<string, Record<string, unknown>> = { collections: collectionsMod, contextlib: contextlibMod, math: mathMod };
            for (const nm of names.split(',').map((s) => s.trim())) {
              if (modMap[m]?.[nm]) rootScope.set(nm, modMap[m][nm]);
            }
          }
          continue;
        }

        // Augmented assignment (`+=`, `-=`, `*=`, `//=`, `/=`, `%=`, `&=`)
        const augMatch = t.match(/^(.+?)\s*(\+=|-=|\*=|\/\/=|\/=|%=|&=)\s*(.+)$/);
        if (augMatch) {
          const [, lhs, op, rhsStr] = augMatch;
          const curVal = evalPyExpr(scopes, lhs);
          const rhsVal = evalPyExpr(scopes, rhsStr);
          let nextVal: unknown;
          if (op === '+=') nextVal = Number(curVal) + Number(rhsVal);
          else if (op === '-=') nextVal = Number(curVal) - Number(rhsVal);
          else if (op === '*=') nextVal = Number(curVal) * Number(rhsVal);
          else if (op === '//=') nextVal = Math.floor(Number(curVal) / Number(rhsVal));
          else if (op === '/=') nextVal = Number(curVal) / Number(rhsVal);
          else if (op === '%=') nextVal = Number(curVal) % Number(rhsVal);
          else nextVal = Number(curVal) & Number(rhsVal);
          assignTarget(scopes, lhs, nextVal);
          continue;
        }

        // Chained / single assignment (`prev2 = prev1 = 0` or `a, b = ...`)
        const eqIdx = findTopLevelAssign(t);
        if (eqIdx !== -1) {
          const lhs = t.slice(0, eqIdx).trim();
          const rhsStr = t.slice(eqIdx + 1).trim();
          const nestedEq = findTopLevelAssign(rhsStr);
          if (nestedEq !== -1) {
            const v = evalPyExpr(scopes, rhsStr.slice(nestedEq + 1).trim());
            assignTarget(scopes, rhsStr.slice(0, nestedEq).trim(), v);
            assignTarget(scopes, lhs, v);
          } else {
            const v = evalPyExpr(scopes, rhsStr);
            assignTarget(scopes, lhs, v);
          }
          continue;
        }

        evalPyExpr(scopes, t);
      } else if (stmt.kind === 'if') {
        if (pyBool(evalPyExpr(scopes, stmt.cond))) {
          execBlock(scopes, stmt.body, onYield);
        } else {
          let matched = false;
          for (const ef of stmt.elifs) {
            if (pyBool(evalPyExpr(scopes, ef.cond))) {
              execBlock(scopes, ef.body, onYield);
              matched = true;
              break;
            }
          }
          if (!matched && stmt.elseBody) {
            execBlock(scopes, stmt.elseBody, onYield);
          }
        }
      } else if (stmt.kind === 'for') {
        const items = pyIterable(evalPyExpr(scopes, stmt.iterExpr));
        for (const item of items) {
          tick();
          assignTarget(scopes, stmt.target, item);
          try {
            execBlock(scopes, stmt.body, onYield);
          } catch (sig) {
            if (sig instanceof PyBreak) break;
            if (sig instanceof PyContinue) continue;
            throw sig;
          }
        }
      } else if (stmt.kind === 'while') {
        while (pyBool(evalPyExpr(scopes, stmt.cond))) {
          tick();
          try {
            execBlock(scopes, stmt.body, onYield);
          } catch (sig) {
            if (sig instanceof PyBreak) break;
            if (sig instanceof PyContinue) continue;
            throw sig;
          }
        }
      } else if (stmt.kind === 'def') {
        const params = splitTopLevelComma(stmt.paramsRaw).map((p) => {
          const eq = p.indexOf('=');
          if (eq !== -1) return { name: p.slice(0, eq).trim(), defaultVal: evalPyExpr(scopes, p.slice(eq + 1)) };
          if (p.startsWith('**')) return { name: p.slice(2).trim(), kwstar: true };
          if (p.startsWith('*')) return { name: p.slice(1).trim(), star: true };
          return { name: p.trim() };
        });
        const defScopes = [...scopes];
        const buildFnScope = (posArgs: unknown[], kwArgs: Record<string, unknown> = {}): PyScope => {
          const fnScope: PyScope = new Map();
          let posIdx = 0;
          for (const pr of params) {
            if (pr.star) {
              fnScope.set(pr.name, mkTuple(posArgs.slice(posIdx)));
              posIdx = posArgs.length;
            } else if (pr.kwstar) {
              fnScope.set(pr.name, mkDict(Object.entries(kwArgs)));
            } else if (posIdx < posArgs.length) {
              fnScope.set(pr.name, posArgs[posIdx++]);
            } else if (pr.name in kwArgs) {
              fnScope.set(pr.name, kwArgs[pr.name]);
            } else if ('defaultVal' in pr) {
              fnScope.set(pr.name, pr.defaultVal);
            }
          }
          return fnScope;
        };
        const hasYield = JSON.stringify(stmt.body).includes('yield');
        let fnObj: PyCallable & { __pyMeta?: unknown } = {
          __pyfn: true,
          params,
          __pyMeta: { body: stmt.body, defScopes, buildFnScope },
          call: (posArgs, kwArgs) => {
            const fnScope = buildFnScope(posArgs, kwArgs);
            const runScopes = [...defScopes, fnScope];
            if (hasYield) {
              const yielded: unknown[] = [];
              fnScope.set('__yields', yielded);
              try {
                execBlock(runScopes, stmt.body);
              } catch (sig) {
                if (!(sig instanceof PyReturn)) throw sig;
              }
              return { __iter: () => yielded };
            }
            try {
              execBlock(runScopes, stmt.body);
            } catch (sig) {
              if (sig instanceof PyReturn) return sig.value;
              throw sig;
            }
            return null;
          },
        };
        for (const dec of [...stmt.decorators].reverse()) {
          const decFn = evalPyExpr(scopes, dec) as PyCallable;
          if (decFn?.__pyfn) fnObj = decFn.call([fnObj]) as PyCallable;
        }
        scopes[scopes.length - 1].set(stmt.name, fnObj);
      } else if (stmt.kind === 'class') {
        const clsScope: PyScope = new Map();
        const baseObj = stmt.base ? (lookup(scopes, stmt.base).val as Record<string, unknown> | undefined) : undefined;
        scopes.push(clsScope);
        try {
          execBlock(scopes, stmt.body);
        } finally {
          scopes.pop();
        }
        const classDict: Record<string, unknown> = {};
        if (baseObj && baseObj.__methods) {
          Object.assign(classDict, baseObj.__methods as Record<string, unknown>);
        }
        for (const [k, v] of clsScope.entries()) classDict[k] = v;
        if (stmt.metaclass) {
          classDict.created_by = 'codequest';
        }
        const clsCallable: PyCallable & Record<string, unknown> = {
          ...classDict,
          __methods: classDict,
          __pyfn: true,
          params: [],
          call: (ctorArgs) => {
            const instance: Record<string, unknown> = {
              __iter: () => {
                const res: unknown[] = [];
                while (true) {
                  try {
                    const nx = instance.__next__ as PyCallable;
                    res.push(nx.call([]));
                  } catch (err) {
                    if (err instanceof PyStopIteration) break;
                    throw err;
                  }
                }
                return res;
              },
            };
            // Bind methods to `instance`
            for (const [mName, mVal] of Object.entries(classDict)) {
              if (mVal && typeof mVal === 'object' && (mVal as PyCallable).__pyfn) {
                instance[mName] = {
                  __pyfn: true,
                  params: [],
                  call: (args: unknown[], kw?: Record<string, unknown>) => (mVal as PyCallable).call([instance, ...args], kw),
                };
              } else {
                instance[mName] = mVal;
              }
            }
            if (instance.__init__ && (instance.__init__ as PyCallable).__pyfn) {
              // Provide lightweight `super().__init__()` hook if base exists
              if (baseObj?.__init__) {
                rootScope.set('super', {
                  __pyfn: true,
                  params: [],
                  call: () => ({
                    __init__: {
                      __pyfn: true,
                      params: [],
                      call: (sArgs: unknown[]) => (baseObj.__init__ as PyCallable).call([instance, ...sArgs]),
                    },
                  }),
                });
              }
              (instance.__init__ as PyCallable).call(ctorArgs);
            }
            return instance;
          },
        };
        scopes[scopes.length - 1].set(stmt.name, clsCallable);
      } else if (stmt.kind === 'try') {
        try {
          execBlock(scopes, stmt.body, onYield);
        } catch (err) {
          if (err instanceof PyReturn || err instanceof PyBreak || err instanceof PyContinue) throw err;
          if (stmt.exceptBody) execBlock(scopes, stmt.exceptBody, onYield);
        } finally {
          if (stmt.finallyBody) execBlock(scopes, stmt.finallyBody, onYield);
        }
      } else if (stmt.kind === 'with') {
        const res = evalPyExpr(scopes, stmt.expr) as {
          __pycmFn?: PyCallable & {
            __pyMeta?: {
              body: PyBlockNode;
              defScopes: PyScope[];
              buildFnScope: (pos: unknown[], kw?: Record<string, unknown>) => PyScope;
            };
          };
          pos?: unknown[];
          kw?: Record<string, unknown>;
        };
        if (res && res.__pycmFn?.__pyMeta) {
          const meta = res.__pycmFn.__pyMeta;
          const cmScope = meta.buildFnScope(res.pos || [], res.kw);
          execBlock([...meta.defScopes, cmScope], meta.body, (yieldVal) => {
            if (stmt.varName) scopes[scopes.length - 1].set(stmt.varName, yieldVal);
            execBlock(scopes, stmt.body, onYield);
          });
        } else {
          if (stmt.varName) scopes[scopes.length - 1].set(stmt.varName, res);
          execBlock(scopes, stmt.body, onYield);
        }
      }
    }
  }

  function findTopLevelAssign(text: string): number {
    let q: string | null = null;
    let d = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '\\') i++;
        else if (c === q) q = null;
        continue;
      }
      if (c === "'" || c === '"') q = c;
      else if ('([{'.includes(c)) d++;
      else if (')]}'.includes(c)) d--;
      else if (c === '=' && d === 0) {
        const prev = text[i - 1] || '';
        const next = text[i + 1] || '';
        if (!'<>=!+-*/%&|'.includes(prev) && next !== '=') return i;
      }
    }
    return -1;
  }

  try {
    const ast = buildPythonAst(src);
    execBlock([rootScope], ast);
    return { ok: true, stdout: outLines.join('\n').trim(), stderr: '' };
  } catch (err) {
    return {
      ok: false,
      stdout: outLines.join('\n').trim(),
      stderr: err instanceof Error ? err.message : String(err),
    };
  }
}
