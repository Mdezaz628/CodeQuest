/**
 * Pure TypeScript CSP-safe C++ / Java interpreter (ZERO `eval` / ZERO `new Function`).
 * Enforces strict execution step limits and browser global isolation.
 */

interface ValBox {
  v: unknown;
  isInt: boolean;
}

class ReturnSignal {
  constructor(public readonly value: ValBox | undefined) {}
}
class BreakSignal {}
class ContinueSignal {}

interface Tok {
  kind: 'num' | 'str' | 'char' | 'id' | 'op' | 'eof';
  val: string;
  line: number;
  isFloat?: boolean;
}

const MAX_STEPS = 120_000;

export function tokenizeCStyle(rawSrc: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  let line = 1;
  const n = rawSrc.length;

  const isAlpha = (c: string) => /[a-zA-Z_$]/.test(c);
  const isAlnum = (c: string) => /[a-zA-Z0-9_$]/.test(c);
  const isDigit = (c: string) => /[0-9]/.test(c);

  const threeOps = ['<<=', '>>='];
  const twoOps = [
    '<<',
    '>>',
    '++',
    '--',
    '+=',
    '-=',
    '*=',
    '/=',
    '%=',
    '^=',
    '&=',
    '|=',
    '<=',
    '>=',
    '==',
    '!=',
    '&&',
    '||',
    '->',
    '::',
  ];

  while (i < n) {
    const ch = rawSrc[i];
    if (ch === '\n') {
      line++;
      i++;
      continue;
    }
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // Line comments
    if (ch === '/' && rawSrc[i + 1] === '/') {
      while (i < n && rawSrc[i] !== '\n') i++;
      continue;
    }
    // Block comments
    if (ch === '/' && rawSrc[i + 1] === '*') {
      i += 2;
      while (i < n && !(rawSrc[i] === '*' && rawSrc[i + 1] === '/')) {
        if (rawSrc[i] === '\n') line++;
        i++;
      }
      i += 2;
      continue;
    }
    // Preprocessor lines (`#include ...`)
    if (ch === '#') {
      while (i < n && rawSrc[i] !== '\n') i++;
      continue;
    }
    // String literal
    if (ch === '"') {
      i++;
      let s = '';
      while (i < n && rawSrc[i] !== '"') {
        if (rawSrc[i] === '\\' && i + 1 < n) {
          const esc = rawSrc[i + 1];
          s += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc === 'r' ? '\r' : esc;
          i += 2;
        } else {
          if (rawSrc[i] === '\n') line++;
          s += rawSrc[i++];
        }
      }
      i++;
      toks.push({ kind: 'str', val: s, line });
      continue;
    }
    // Char literal
    if (ch === "'") {
      i++;
      let s = '';
      while (i < n && rawSrc[i] !== "'") {
        if (rawSrc[i] === '\\' && i + 1 < n) {
          const esc = rawSrc[i + 1];
          s += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
          i += 2;
        } else {
          s += rawSrc[i++];
        }
      }
      i++;
      toks.push({ kind: 'char', val: s, line });
      continue;
    }
    // Number literal
    if (isDigit(ch) || (ch === '.' && i + 1 < n && isDigit(rawSrc[i + 1]))) {
      let s = '';
      let isFloat = false;
      while (i < n && (isDigit(rawSrc[i]) || rawSrc[i] === '.')) {
        if (rawSrc[i] === '.') isFloat = true;
        s += rawSrc[i++];
      }
      // Scientific notation e.g. 1e9
      if (i < n && (rawSrc[i] === 'e' || rawSrc[i] === 'E')) {
        isFloat = true;
        s += rawSrc[i++];
        if (i < n && (rawSrc[i] === '+' || rawSrc[i] === '-')) s += rawSrc[i++];
        while (i < n && isDigit(rawSrc[i])) s += rawSrc[i++];
      }
      // Suffixes L, LL, U, ULL, f, F
      while (i < n && /[uUlLfF]/.test(rawSrc[i])) i++;
      toks.push({ kind: 'num', val: s, line, isFloat });
      continue;
    }
    // Identifier
    if (isAlpha(ch)) {
      let s = '';
      while (i < n && isAlnum(rawSrc[i])) s += rawSrc[i++];
      toks.push({ kind: 'id', val: s, line });
      continue;
    }
    // Multi-char operators
    const tri = rawSrc.slice(i, i + 3);
    if (threeOps.includes(tri)) {
      toks.push({ kind: 'op', val: tri, line });
      i += 3;
      continue;
    }
    const duo = rawSrc.slice(i, i + 2);
    if (twoOps.includes(duo)) {
      toks.push({ kind: 'op', val: duo, line });
      i += 2;
      continue;
    }
    toks.push({ kind: 'op', val: ch, line });
    i++;
  }
  toks.push({ kind: 'eof', val: '', line });
  return toks;
}

const PRIMITIVE_TYPES = new Set([
  'int',
  'long',
  'double',
  'float',
  'bool',
  'boolean',
  'char',
  'short',
  'byte',
  'size_t',
  'string',
  'String',
  'auto',
  'var',
  'void',
  'vector',
  'ArrayList',
  'HashMap',
  'HashSet',
  'ArrayDeque',
  'set',
  'map',
  'unordered_map',
  'unordered_set',
  'queue',
  'stack',
  'deque',
  'pair',
  'optional',
  'istringstream',
  'Scanner',
  'StringBuilder',
  'mutex',
  'lock_guard',
]);

const SKIP_TYPE_MODS = new Set([
  'const',
  'static',
  'public',
  'private',
  'protected',
  'final',
  'unsigned',
  'signed',
  'virtual',
  'override',
  'inline',
  'throws',
]);

interface FnDef {
  name: string;
  params: { name: string; byRef: boolean; isInt: boolean }[];
  bodyStart: number;
  bodyEnd: number;
}

interface StructDef {
  name: string;
  fields: { name: string; initTokens: Tok[]; isInt: boolean }[];
  methods: Map<string, FnDef>;
  constructors: FnDef[];
}

export function executeCStyleProgram(
  src: string,
  stdin: string,
  lang: 'cpp' | 'java'
): { ok: boolean; stdout: string; stderr: string } {
  const toks = tokenizeCStyle(src);
  let steps = 0;
  const tick = () => {
    if (++steps > MAX_STEPS) {
      throw new Error('Time Limit Exceeded (infinite loop detected).');
    }
  };

  const out: string[] = [];
  const stdinLines = stdin.replace(/\r\n/g, '\n').split('\n');
  let stdinLineIdx = 0;
  const stdinTokens = stdin.trim() ? stdin.trim().split(/\s+/) : [];
  let stdinTokIdx = 0;

  const readTok = () => (stdinTokIdx < stdinTokens.length ? stdinTokens[stdinTokIdx++] : '');
  const readInt = () => {
    const t = readTok();
    const n = parseInt(t, 10);
    return Number.isNaN(n) ? 0 : n;
  };
  const readNum = () => {
    const t = readTok();
    const n = Number(t);
    return Number.isNaN(n) ? 0 : n;
  };
  const readLine = () => {
    const ln = stdinLineIdx < stdinLines.length ? stdinLines[stdinLineIdx++] : '';
    // Keep token stream synced past read line words if needed
    const words = ln.trim() ? ln.trim().split(/\s+/) : [];
    stdinTokIdx += words.length;
    return ln;
  };

  const fns = new Map<string, FnDef>();
  const structs = new Map<string, StructDef>();
  let globalMainClass: { bodyStart: number; bodyEnd: number } | null = null;

  const findMatchingBrace = (openIdx: number): number => {
    let depth = 0;
    for (let k = openIdx; k < toks.length - 1; k++) {
      if (toks[k].kind === 'op' && toks[k].val === '{') depth++;
      else if (toks[k].kind === 'op' && toks[k].val === '}') {
        depth--;
        if (depth === 0) return k;
      }
    }
    throw new Error("Unclosed '{' — missing '}'");
  };

  const findMatchingParen = (openIdx: number): number => {
    let depth = 0;
    for (let k = openIdx; k < toks.length - 1; k++) {
      if (toks[k].kind === 'op' && toks[k].val === '(') depth++;
      else if (toks[k].kind === 'op' && toks[k].val === ')') {
        depth--;
        if (depth === 0) return k;
      }
    }
    throw new Error("Unclosed '(' — missing ')'");
  };

  const skipTypeAt = (idx: number, structNames: Set<string>): { next: number; baseType: string; isInt: boolean } | null => {
    let p = idx;
    while (toks[p]?.kind === 'id' && SKIP_TYPE_MODS.has(toks[p].val)) p++;
    if (toks[p]?.kind !== 'id') return null;
    let tname = toks[p].val;
    if (!PRIMITIVE_TYPES.has(tname) && !structNames.has(tname)) return null;
    p++;
    if (tname === 'long' && toks[p]?.kind === 'id' && toks[p].val === 'long') {
      tname = 'long long';
      p++;
    }
    // Generic angle brackets `<...>` handling nested `vector<vector<int>>`
    if (toks[p]?.kind === 'op' && toks[p].val === '<') {
      let depth = 0;
      while (p < toks.length - 1) {
        if (toks[p].kind === 'op' && toks[p].val === '<') depth++;
        else if (toks[p].kind === 'op' && toks[p].val === '>') {
          depth--;
          p++;
          if (depth === 0) break;
          continue;
        } else if (toks[p].kind === 'op' && toks[p].val === '>>') {
          depth -= 2;
          p++;
          if (depth <= 0) break;
          continue;
        }
        p++;
      }
    }
    while (toks[p]?.kind === 'op' && (toks[p].val === '&' || toks[p].val === '*')) p++;
    if (toks[p]?.kind === 'op' && toks[p].val === '[') {
      while (toks[p]?.kind === 'op' && toks[p].val === '[') {
        p++;
        while (p < toks.length && toks[p].val !== ']') p++;
        if (toks[p]?.val === ']') p++;
      }
    }
    const isInt = ['int', 'long', 'long long', 'short', 'byte', 'char', 'size_t'].includes(tname);
    return { next: p, baseType: tname, isInt };
  };

  // Pre-pass: strip `import ...;`, `package ...;`, `using namespace ...;`, `template<...>`
  // and discover structs/classes & top-level functions.
  const structNames = new Set<string>();
  for (let i = 0; i < toks.length - 1; i++) {
    if (toks[i].kind === 'id' && (toks[i].val === 'struct' || toks[i].val === 'class' || toks[i].val === 'typename')) {
      const nameTok = toks[i + 1];
      if (nameTok?.kind === 'id') structNames.add(nameTok.val);
    }
  }

  const parseParamList = (openParenIdx: number, closeParenIdx: number) => {
    const params: { name: string; byRef: boolean; isInt: boolean }[] = [];
    let p = openParenIdx + 1;
    while (p < closeParenIdx) {
      let byRef = false;
      let isInt = true;
      let paramName = '';
      // Collect tokens until top-level `,` or `)`
      const slice: Tok[] = [];
      let ang = 0;
      while (p < closeParenIdx) {
        const tk = toks[p];
        if (tk.val === '<') ang++;
        else if (tk.val === '>') ang = Math.max(0, ang - 1);
        else if (tk.val === '>>') ang = Math.max(0, ang - 2);
        else if (tk.val === ',' && ang === 0) {
          p++;
          break;
        }
        slice.push(tk);
        p++;
      }
      if (slice.length > 0) {
        const ids = slice.filter((t) => t.kind === 'id').map((t) => t.val);
        if (ids.length > 0) paramName = ids[ids.length - 1];
        if (slice.some((t) => t.kind === 'op' && t.val === '&')) byRef = true;
        if (slice.some((t) => t.kind === 'id' && (t.val === 'double' || t.val === 'float' || t.val === 'string' || t.val === 'String'))) {
          isInt = false;
        }
        if (paramName && paramName !== 'void') {
          params.push({ name: paramName, byRef, isInt });
        }
      }
    }
    return params;
  };

  const scanClassOrTop = (start: number, end: number, targetStruct?: StructDef) => {
    let p = start;
    while (p < end) {
      const t = toks[p];
      if (t.kind === 'id' && (t.val === 'using' || t.val === 'import' || t.val === 'package')) {
        while (p < end && !(toks[p].kind === 'op' && toks[p].val === ';')) p++;
        p++;
        continue;
      }
      if (t.kind === 'id' && t.val === 'template') {
        while (p < end && !(toks[p].kind === 'op' && toks[p].val === '>')) p++;
        p++;
        continue;
      }
      if (t.kind === 'id' && (t.val === 'public' || t.val === 'private' || toks[p].val === 'protected') && toks[p + 1]?.val === ':') {
        p += 2;
        continue;
      }
      if (t.kind === 'id' && SKIP_TYPE_MODS.has(t.val)) {
        p++;
        continue;
      }
      // Class / struct declaration
      if (t.kind === 'id' && (t.val === 'class' || t.val === 'struct') && toks[p + 1]?.kind === 'id') {
        const name = toks[p + 1].val;
        let q = p + 2;
        while (q < end && toks[q].val !== '{') q++;
        if (toks[q]?.val === '{') {
          const closeB = findMatchingBrace(q);
          if (lang === 'java' && name === 'Main' && !targetStruct) {
            globalMainClass = { bodyStart: q + 1, bodyEnd: closeB };
            scanClassOrTop(q + 1, closeB, undefined);
          } else {
            const stDef: StructDef = {
              name,
              fields: [],
              methods: new Map(),
              constructors: [],
            };
            structs.set(name, stDef);
            scanClassOrTop(q + 1, closeB, stDef);
          }
          p = closeB + 1;
          if (toks[p]?.val === ';') p++;
          continue;
        }
      }

      // Constructor inside struct/class
      if (targetStruct && t.kind === 'id' && t.val === targetStruct.name && toks[p + 1]?.val === '(') {
        const closeP = findMatchingParen(p + 1);
        const params = parseParamList(p + 1, closeP);
        let q = closeP + 1;
        // Handle `: field(param), field2(p2)` initializer list cleanly
        const initInits: { field: string; valTok: string }[] = [];
        if (toks[q]?.val === ':') {
          q++;
          while (q < end && toks[q].val !== '{') {
            if (toks[q].kind === 'id' && toks[q + 1]?.val === '(') {
              const fName = toks[q].val;
              const valTok = toks[q + 2]?.val || '';
              initInits.push({ field: fName, valTok });
              q = findMatchingParen(q + 1) + 1;
              if (toks[q]?.val === ',') q++;
              continue;
            }
            q++;
          }
        }
        if (toks[q]?.val === '{') {
          const closeB = findMatchingBrace(q);
          // Inject synthetic `this.field = val;` assignments as statements handled in ctor!
          const ctorDef: FnDef & { initAssigns?: { field: string; valTok: string }[] } = {
            name: targetStruct.name,
            params,
            bodyStart: q + 1,
            bodyEnd: closeB,
            initAssigns: initInits,
          };
          targetStruct.constructors.push(ctorDef);
          p = closeB + 1;
          continue;
        }
      }

      // Function or method definition: Type fnName(...) { ... }
      const ty = skipTypeAt(p, structNames);
      if (ty && toks[ty.next]?.kind === 'id' && toks[ty.next + 1]?.val === '(') {
        const fnName = toks[ty.next].val;
        const closeP = findMatchingParen(ty.next + 1);
        let q = closeP + 1;
        while (q < end && (toks[q].val === 'const' || toks[q].val === 'override' || toks[q].val === 'throws')) {
          q++;
          if (toks[q - 1].val === 'throws') {
            while (q < end && toks[q].val !== '{' && toks[q].val !== ';') q++;
          }
        }
        if (toks[q]?.val === '=') {
          // `= 0;` or `= default;` pure virtual declaration
          while (q < end && toks[q].val !== ';') q++;
          p = q + 1;
          continue;
        }
        if (toks[q]?.val === '{') {
          const closeB = findMatchingBrace(q);
          const fnDef: FnDef = {
            name: fnName,
            params: parseParamList(ty.next + 1, closeP),
            bodyStart: q + 1,
            bodyEnd: closeB,
          };
          if (targetStruct) targetStruct.methods.set(fnName, fnDef);
          else fns.set(fnName, fnDef);
          p = closeB + 1;
          continue;
        }
      }

      // Struct/Class member field declarations (`int x, y;` / `int score = 0;`)
      if (targetStruct && ty) {
        let q = ty.next;
        while (q < end && toks[q].val !== ';') {
          if (toks[q].kind === 'id') {
            const fname = toks[q].val;
            let initTokens: Tok[] = [];
            if (toks[q + 1]?.val === '=') {
              q += 2;
              while (q < end && toks[q].val !== ',' && toks[q].val !== ';') {
                initTokens.push(toks[q++]);
              }
            } else {
              q++;
            }
            targetStruct.fields.push({ name: fname, initTokens, isInt: ty.isInt });
            if (toks[q]?.val === ',') q++;
            continue;
          }
          q++;
        }
        p = q + 1;
        continue;
      }

      p++;
    }
  };

  scanClassOrTop(0, toks.length - 1);
  const mainCls = globalMainClass as { bodyStart: number; bodyEnd: number } | null;
  if (mainCls && !fns.has('main')) {
    // Allow top-level snippet if no explicit class Main wrapper
    fns.set('main', { name: 'main', params: [], bodyStart: mainCls.bodyStart, bodyEnd: mainCls.bodyEnd });
  }

  // Runtime environment frame
  type Env = Map<string, ValBox>;

  const lookupBox = (scopes: Env[], name: string): ValBox | null => {
    for (let s = scopes.length - 1; s >= 0; s--) {
      if (scopes[s].has(name)) return scopes[s].get(name)!;
    }
    return null;
  };

  const makeBox = (v: unknown, isInt = false): ValBox => ({ v, isInt });

  const isTruthy = (v: unknown): boolean => {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') return v.length > 0;
    return v !== null && v !== undefined;
  };

  const toNum = (v: unknown): number => {
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (typeof v === 'string') return v.length === 1 ? v.charCodeAt(0) : Number(v);
    return Number(v || 0);
  };

  const toText = (v: unknown): string => {
    if (v === null || v === undefined) return '';
    return String(v);
  };

  const makeCollectionWrapper = (typeName: string, initArg?: unknown): Record<string, unknown> => {
    if (typeName === 'Scanner') {
      return {
        __kind: 'scanner',
        nextInt: () => makeBox(readInt(), true),
        nextLong: () => makeBox(readInt(), true),
        nextDouble: () => makeBox(readNum(), false),
        next: () => makeBox(readTok(), false),
        nextLine: () => makeBox(readLine(), false),
      };
    }
    if (typeName === 'istringstream') {
      const words = String(initArg ?? '').trim() ? String(initArg ?? '').trim().split(/\s+/) : [];
      return {
        __kind: 'sstream',
        raw: String(initArg ?? ''),
        words,
        wi: 0,
        ci: 0,
      };
    }
    if (typeName === 'StringBuilder') {
      let buf = String(initArg ?? '');
      const sb: Record<string, unknown> = {
        __kind: 'sb',
        append: (val: unknown) => {
          buf += toText(val);
          return sb;
        },
        reverse: () => {
          buf = buf.split('').reverse().join('');
          return sb;
        },
        toString: () => makeBox(buf, false),
        length: () => makeBox(buf.length, true),
      };
      return sb;
    }
    if (typeName === 'HashMap' || typeName === 'map' || typeName === 'unordered_map') {
      const m = new Map<unknown, unknown>();
      return {
        __kind: 'map',
        __rawMap: m,
        put: (k: unknown, v: unknown) => {
          m.set(k, v);
          return makeBox(v, typeof v === 'number' && Number.isInteger(v));
        },
        get: (k: unknown) => makeBox(m.get(k), false),
        getOrDefault: (k: unknown, d: unknown) => {
          const val = m.has(k) ? m.get(k) : d;
          return makeBox(val, typeof val === 'number' && Number.isInteger(val));
        },
        containsKey: (k: unknown) => makeBox(m.has(k), false),
        size: () => makeBox(m.size, true),
        empty: () => makeBox(m.size === 0, false),
        isEmpty: () => makeBox(m.size === 0, false),
      };
    }
    if (typeName === 'HashSet' || typeName === 'set' || typeName === 'unordered_set') {
      const s = new Set<unknown>();
      return {
        __kind: 'set',
        __rawSet: s,
        add: (v: unknown) => makeBox(!s.has(v) ? (s.add(v), true) : false, false),
        insert: (v: unknown) => {
          s.add(v);
          return makeBox(true, false);
        },
        contains: (v: unknown) => makeBox(s.has(v), false),
        size: () => makeBox(s.size, true),
        empty: () => makeBox(s.size === 0, false),
        isEmpty: () => makeBox(s.size === 0, false),
      };
    }
    if (typeName === 'ArrayDeque' || typeName === 'stack' || typeName === 'queue' || typeName === 'deque') {
      const q: unknown[] = [];
      return {
        __kind: 'deque',
        __rawArr: q,
        push: (v: unknown) => {
          if (typeName === 'queue') q.push(v);
          else q.push(v);
          return makeBox(undefined);
        },
        offer: (v: unknown) => {
          q.push(v);
          return makeBox(true);
        },
        pop: () => {
          if (typeName === 'queue') return makeBox(q.shift());
          return makeBox(q.pop());
        },
        poll: () => makeBox(q.shift()),
        front: () => makeBox(q[0]),
        top: () => makeBox(q[q.length - 1]),
        peek: () => makeBox(q[q.length - 1]),
        back: () => makeBox(q[q.length - 1]),
        size: () => makeBox(q.length, true),
        empty: () => makeBox(q.length === 0),
        isEmpty: () => makeBox(q.length === 0),
      };
    }
    // Vector / ArrayList / Array
    const arr: unknown[] = Array.isArray(initArg) ? [...initArg] : [];
    return { __kind: 'list', __rawArr: arr };
  };

  // Recursive descent expression evaluator over tokens[cursor]
  class BlockRunner {
    private cur = 0;

    constructor(
      private scopes: Env[],
      private stream: Tok[],
      private endIdx: number
    ) {}

    private peek(offset = 0): Tok {
      const idx = this.cur + offset;
      if (idx >= this.endIdx) return { kind: 'eof', val: '', line: 0 };
      return this.stream[idx];
    }

    private next(): Tok {
      const t = this.peek(0);
      this.cur++;
      return t;
    }

    private matchOp(op: string): boolean {
      const t = this.peek();
      if (t.kind === 'op' && t.val === op) {
        this.cur++;
        return true;
      }
      return false;
    }

    public runRange(startIdx: number, endIdx: number): void {
      const prevStreamEnd = this.endIdx;
      const prevCur = this.cur;
      this.cur = startIdx;
      this.endIdx = endIdx;
      try {
        while (this.cur < this.endIdx) {
          this.execStmt();
        }
      } finally {
        this.cur = prevCur;
        this.endIdx = prevStreamEnd;
      }
    }

    private execBlock(): void {
      if (this.matchOp('{')) {
        const blockScope: Env = new Map();
        this.scopes.push(blockScope);
        try {
          while (this.cur < this.endIdx && !(this.peek().kind === 'op' && this.peek().val === '}')) {
            this.execStmt();
          }
          this.matchOp('}');
        } finally {
          this.scopes.pop();
        }
      } else {
        this.execStmt();
      }
    }

    private skipTypeInStmt(): { baseType: string; isInt: boolean; isVectorNested: boolean; hasPair: boolean } | null {
      let p = this.cur;
      while (p < this.endIdx && this.stream[p].kind === 'id' && SKIP_TYPE_MODS.has(this.stream[p].val)) {
        p++;
      }
      if (p >= this.endIdx || this.stream[p].kind !== 'id') return null;
      let tname = this.stream[p].val;
      if (tname === 'std' && this.stream[p + 1]?.val === '::') {
        p += 2;
        tname = this.stream[p]?.val || '';
      }
      if (!PRIMITIVE_TYPES.has(tname) && !structs.has(tname)) return null;
      p++;
      if (tname === 'long' && p < this.endIdx && this.stream[p].val === 'long') {
        tname = 'long long';
        p++;
      }
      let isVectorNested = false;
      let hasPair = false;
      if (p < this.endIdx && this.stream[p].val === '<') {
        let depth = 0;
        let inner = '';
        while (p < this.endIdx) {
          const tv = this.stream[p].val;
          inner += tv;
          if (tv === '<') depth++;
          else if (tv === '>') {
            depth--;
            p++;
            if (depth === 0) break;
            continue;
          } else if (tv === '>>') {
            depth -= 2;
            p++;
            if (depth <= 0) break;
            continue;
          }
          p++;
        }
        if (inner.includes('vector')) isVectorNested = true;
        if (inner.includes('pair')) hasPair = true;
      }
      while (p < this.endIdx && (this.stream[p].val === '&' || this.stream[p].val === '*')) p++;
      if (p < this.endIdx && this.stream[p].val === '[' && this.stream[p + 1]?.val === ']') {
        p += 2;
      }
      if (p >= this.endIdx || this.stream[p].kind !== 'id') return null;
      // Avoid confusing `max(a, b)` or `cin >> n` with declarations
      if (this.stream[p].val === 'cin' || this.stream[p].val === 'cout') return null;
      if (this.stream[p + 1]?.val === '(' && !structs.has(tname) && tname !== 'vector' && tname !== 'istringstream' && tname !== 'lock_guard') {
        return null;
      }
      this.cur = p;
      const isInt = ['int', 'long', 'long long', 'short', 'byte', 'char', 'size_t'].includes(tname);
      return { baseType: tname, isInt, isVectorNested, hasPair };
    }

    private execStmt(): void {
      tick();
      if (this.cur >= this.endIdx) return;
      if (this.matchOp(';')) return;
      if (this.peek().val === '{') {
        this.execBlock();
        return;
      }
      const t = this.peek();

      // `return expr;`
      if (t.kind === 'id' && t.val === 'return') {
        this.next();
        if (this.matchOp(';')) {
          throw new ReturnSignal(undefined);
        }
        const val = this.evalExpr();
        this.matchOp(';');
        throw new ReturnSignal(val);
      }
      if (t.kind === 'id' && t.val === 'break') {
        this.next();
        this.matchOp(';');
        throw new BreakSignal();
      }
      if (t.kind === 'id' && t.val === 'continue') {
        this.next();
        this.matchOp(';');
        throw new ContinueSignal();
      }

      // `if (...) stmt [else stmt]`
      if (t.kind === 'id' && t.val === 'if') {
        this.next();
        this.matchOp('(');
        const cond = this.evalExpr();
        this.matchOp(')');
        if (isTruthy(cond.v)) {
          this.execBlock();
          // Skip else branch cleanly if present
          if (this.peek().kind === 'id' && this.peek().val === 'else') {
            this.next();
            this.skipStmt();
          }
        } else {
          this.skipStmt();
          if (this.peek().kind === 'id' && this.peek().val === 'else') {
            this.next();
            this.execBlock();
          }
        }
        return;
      }

      // `while (...) stmt`
      if (t.kind === 'id' && t.val === 'while') {
        this.next();
        this.matchOp('(');
        const condStart = this.cur;
        // Find matching `)`
        let depth = 1;
        let q = condStart;
        while (q < this.endIdx && depth > 0) {
          if (this.stream[q].kind === 'op') {
            if (this.stream[q].val === '(') depth++;
            else if (this.stream[q].val === ')') depth--;
          }
          if (depth > 0) q++;
        }
        const condEnd = q;
        this.cur = condEnd + 1;
        const bodyStart = this.cur;
        this.skipStmt();
        const bodyEnd = this.cur;

        while (true) {
          tick();
          const c = this.evalSubExpr(condStart, condEnd);
          if (!isTruthy(c.v)) break;
          try {
            this.runRange(bodyStart, bodyEnd);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }

      // `for (...) stmt` (classic OR range-based `for (int x : arr)`)
      if (t.kind === 'id' && t.val === 'for') {
        this.next();
        this.matchOp('(');
        const parenStart = this.cur;
        let pDepth = 1;
        let pScan = parenStart;
        while (pScan < this.endIdx && pDepth > 0) {
          if (this.stream[pScan].kind === 'op') {
            if (this.stream[pScan].val === '(') pDepth++;
            else if (this.stream[pScan].val === ')') pDepth--;
          }
          if (pDepth > 0) pScan++;
        }
        const parenEnd = pScan;

        // Detect top-level `:` -> range-based for loop
        let colonIdx = -1;
        for (let k = parenStart; k < parenEnd; k++) {
          if (this.stream[k].kind === 'op' && this.stream[k].val === ':') {
            colonIdx = k;
            break;
          }
        }
        this.cur = parenEnd + 1;
        const bodyStart = this.cur;
        this.skipStmt();
        const bodyEnd = this.cur;

        const loopScope: Env = new Map();
        this.scopes.push(loopScope);
        try {
          if (colonIdx !== -1) {
            const varName = this.stream[colonIdx - 1]?.val || '_x';
            const iterable = this.evalSubExpr(colonIdx + 1, parenEnd).v;
            const items: unknown[] =
              typeof iterable === 'string'
                ? iterable.split('')
                : Array.isArray((iterable as Record<string, unknown>)?.__rawArr)
                ? ((iterable as Record<string, unknown>).__rawArr as unknown[])
                : Array.isArray(iterable)
                ? iterable
                : [];
            const isIntItem = typeof items[0] === 'number';
            for (const el of items) {
              tick();
              loopScope.set(varName, makeBox(el, isIntItem));
              try {
                this.runRange(bodyStart, bodyEnd);
              } catch (sig) {
                if (sig instanceof BreakSignal) break;
                if (sig instanceof ContinueSignal) continue;
                throw sig;
              }
            }
          } else {
            // Find the 2 `;` separating init; cond; update
            const semis: number[] = [];
            for (let k = parenStart; k < parenEnd; k++) {
              if (this.stream[k].kind === 'op' && this.stream[k].val === ';') semis.push(k);
            }
            const s1 = semis[0] ?? parenStart;
            const s2 = semis[1] ?? parenEnd;
            if (s1 > parenStart) this.runRange(parenStart, s1 + 1);
            while (true) {
              tick();
              if (s2 > s1 + 1) {
                const c = this.evalSubExpr(s1 + 1, s2);
                if (!isTruthy(c.v)) break;
              }
              try {
                this.runRange(bodyStart, bodyEnd);
              } catch (sig) {
                if (sig instanceof BreakSignal) break;
                if (sig instanceof ContinueSignal) {
                  if (parenEnd > s2 + 1) this.runCommaExprs(s2 + 1, parenEnd);
                  continue;
                }
                throw sig;
              }
              if (parenEnd > s2 + 1) this.runCommaExprs(s2 + 1, parenEnd);
            }
          }
        } finally {
          this.scopes.pop();
        }
        return;
      }

      // `cin >> ...;`
      if (t.kind === 'id' && (t.val === 'cin' || (t.val === 'std' && this.peek(2).val === 'cin'))) {
        if (t.val === 'std') this.cur += 2;
        this.next();
        while (this.matchOp('>>')) {
          const targetRef = this.evalLValueRef();
          const curVal = targetRef.get();
          if (typeof curVal.v === 'string') targetRef.set(makeBox(readTok(), false));
          else targetRef.set(makeBox(curVal.isInt ? readInt() : readNum(), curVal.isInt));
        }
        this.matchOp(';');
        return;
      }

      // `cout << ...;`
      if (t.kind === 'id' && (t.val === 'cout' || (t.val === 'std' && this.peek(2).val === 'cout'))) {
        if (t.val === 'std') this.cur += 2;
        this.next();
        while (this.matchOp('<<')) {
          const val = this.evalShiftArgExpr();
          if (val.v === '\n') out.push('\n');
          else out.push(toText(val.v));
        }
        this.matchOp(';');
        return;
      }

      // Declarations: `int a = 5, b = 10;`, `vector<int> a(n);`, `HashMap<String, Integer> freq = new HashMap<>();`, etc.
      const saved = this.cur;
      const declTy = this.skipTypeInStmt();
      if (declTy) {
        const curScope = this.scopes[this.scopes.length - 1];
        if (declTy.baseType === 'lock_guard') {
          while (this.cur < this.endIdx && this.peek().val !== ';') this.next();
          this.matchOp(';');
          return;
        }
        while (this.cur < this.endIdx) {
          if (this.peek().kind !== 'id') break;
          const vName = this.next().val;
          // Static C array: `int a[100]`
          if (this.matchOp('[')) {
            const sz = this.peek().val === ']' ? 0 : toNum(this.evalExpr().v);
            this.matchOp(']');
            if (this.matchOp('=')) {
              const arrInit = this.evalInitializerOrExpr();
              curScope.set(vName, makeBox(arrInit, false));
            } else {
              curScope.set(vName, makeBox(new Array(Math.max(0, sz)).fill(0), false));
            }
          } else if (this.matchOp('(')) {
            // Constructor call e.g. `vector<int> a(n)` or `vector<int> dist(n + 1, -1)` or `istringstream ss(line)` or `Hero h(h0)`
            const args: ValBox[] = [];
            if (!this.matchOp(')')) {
              do {
                args.push(this.evalExpr());
              } while (this.matchOp(','));
              this.matchOp(')');
            }
            if (declTy.baseType === 'vector') {
              const cnt = Math.max(0, toNum(args[0]?.v ?? 0));
              const fill = args[1]?.v;
              const arr = declTy.hasPair
                ? Array.from({ length: cnt }, () => ({ first: '', second: 0 }))
                : declTy.isVectorNested
                ? Array.from({ length: cnt }, () => makeCollectionWrapper('vector', []))
                : new Array(cnt).fill(fill ?? 0);
              curScope.set(vName, makeBox(makeCollectionWrapper('vector', arr), false));
            } else if (declTy.baseType === 'istringstream') {
              curScope.set(vName, makeBox(makeCollectionWrapper('istringstream', args[0]?.v), false));
            } else if (structs.has(declTy.baseType)) {
              curScope.set(vName, makeBox(this.instantiateStruct(declTy.baseType, args), false));
            } else {
              curScope.set(vName, makeBox(args[0]?.v ?? 0, declTy.isInt));
            }
          } else if (this.matchOp('=')) {
            if (this.peek().val === '{') {
              const arr = this.evalInitializerOrExpr();
              curScope.set(vName, makeBox(makeCollectionWrapper('vector', arr), false));
            } else {
              const rhs = this.evalExpr();
              curScope.set(vName, makeBox(rhs.v, declTy.isInt || rhs.isInt));
            }
          } else {
            // Default uninitialized declaration
            if (['vector', 'ArrayList', 'HashMap', 'HashSet', 'ArrayDeque', 'set', 'map', 'unordered_map', 'unordered_set', 'queue', 'stack', 'deque'].includes(declTy.baseType)) {
              curScope.set(vName, makeBox(makeCollectionWrapper(declTy.baseType), false));
            } else if (structs.has(declTy.baseType)) {
              curScope.set(vName, makeBox(this.instantiateStruct(declTy.baseType, []), false));
            } else if (declTy.baseType === 'string' || declTy.baseType === 'String') {
              curScope.set(vName, makeBox('', false));
            } else {
              curScope.set(vName, makeBox(0, declTy.isInt));
            }
          }
          if (!this.matchOp(',')) break;
        }
        this.matchOp(';');
        return;
      }
      this.cur = saved;

      // General expression statement
      this.evalExpr();
      this.matchOp(';');
    }

    private runCommaExprs(start: number, end: number): void {
      const prevEnd = this.endIdx;
      const prevCur = this.cur;
      this.cur = start;
      this.endIdx = end;
      try {
        while (this.cur < this.endIdx) {
          this.evalExpr();
          if (!this.matchOp(',')) break;
        }
      } finally {
        this.cur = prevCur;
        this.endIdx = prevEnd;
      }
    }

    private skipStmt(): void {
      if (this.cur >= this.endIdx) return;
      if (this.peek().kind === 'op' && this.peek().val === '{') {
        let d = 0;
        while (this.cur < this.endIdx) {
          const tk = this.next();
          if (tk.kind === 'op') {
            if (tk.val === '{') d++;
            else if (tk.val === '}') {
              d--;
              if (d === 0) break;
            }
          }
        }
        return;
      }
      if (this.peek().kind === 'id' && (this.peek().val === 'if' || this.peek().val === 'for' || this.peek().val === 'while')) {
        this.next();
        if (this.peek().kind === 'op' && this.peek().val === '(') {
          let d = 0;
          while (this.cur < this.endIdx) {
            const tk = this.next();
            if (tk.kind === 'op') {
              if (tk.val === '(') d++;
              else if (tk.val === ')') {
                d--;
                if (d === 0) break;
              }
            }
          }
        }
        this.skipStmt();
        if (this.peek().kind === 'id' && this.peek().val === 'else') {
          this.next();
          this.skipStmt();
        }
        return;
      }
      while (this.cur < this.endIdx && !(this.peek().kind === 'op' && this.peek().val === ';')) {
        this.next();
      }
      this.matchOp(';');
    }

    private evalInitializerOrExpr(): unknown[] {
      if (!this.matchOp('{')) {
        const res = this.evalExpr().v;
        return Array.isArray(res) ? res : [];
      }
      const items: unknown[] = [];
      if (!this.matchOp('}')) {
        do {
          items.push(this.evalExpr().v);
        } while (this.matchOp(','));
        this.matchOp('}');
      }
      return items;
    }

    private evalSubExpr(start: number, end: number): ValBox {
      const prevEnd = this.endIdx;
      const prevCur = this.cur;
      this.cur = start;
      this.endIdx = end;
      try {
        return this.evalExpr();
      } finally {
        this.cur = prevCur;
        this.endIdx = prevEnd;
      }
    }

    // Precedence inside `cout << arg` stops before unparenthesized `<<`
    private evalShiftArgExpr(): ValBox {
      return this.evalTernary();
    }

    private evalExpr(): ValBox {
      return this.evalAssign();
    }

    private evalLValueRef(): { get: () => ValBox; set: (b: ValBox) => void; targetName?: string } {
      // Handle `*ptr` dereference
      if (this.matchOp('*')) {
        const inner = this.evalLValueRef();
        const ptrBox = inner.get().v as { __kind?: string; targetRef?: { get: () => ValBox; set: (b: ValBox) => void } };
        if (ptrBox && ptrBox.__kind === 'ptr' && ptrBox.targetRef) {
          return ptrBox.targetRef;
        }
        return inner;
      }
      const name = this.next().val;
      const rootBox = lookupBox(this.scopes, name);
      const unwrapRef = (box: ValBox | undefined): ValBox => {
        let cur = box;
        while (cur && cur.v && typeof cur.v === 'object' && (cur.v as { __kind?: string }).__kind === 'ref') {
          cur = (cur.v as { targetRef: { get: () => ValBox } }).targetRef.get();
        }
        return cur || makeBox(0);
      };
      const baseRef: { get: () => ValBox; set: (b: ValBox) => void; targetName?: string } = rootBox
        ? {
            targetName: name,
            get: () => unwrapRef(rootBox),
            set: (b: ValBox) => {
              if (rootBox.v && typeof rootBox.v === 'object' && (rootBox.v as { __kind?: string }).__kind === 'ref') {
                (rootBox.v as { targetRef: { set: (b: ValBox) => void } }).targetRef.set(b);
                return;
              }
              rootBox.v = b.v;
              rootBox.isInt = b.isInt;
            },
          }
        : {
            targetName: name,
            get: () => makeBox(0, true),
            set: (b: ValBox) => {
              this.scopes[this.scopes.length - 1].set(name, b);
            },
          };

      let ref = baseRef;
      while (this.cur < this.endIdx && (this.peek().val === '[' || this.peek().val === '.')) {
        if (this.matchOp('[')) {
          const idx = toNum(this.evalExpr().v);
          this.matchOp(']');
          const prevRef = ref;
          ref = {
            get: () => {
              const col = prevRef.get().v as { __rawArr?: unknown[] } | unknown[] | string;
              const arr = Array.isArray((col as { __rawArr?: unknown[] })?.__rawArr)
                ? (col as { __rawArr: unknown[] }).__rawArr
                : Array.isArray(col)
                ? col
                : typeof col === 'string'
                ? col.split('')
                : [];
              const item = arr[idx];
              return makeBox(item, typeof item === 'number' && Number.isInteger(item));
            },
            set: (b: ValBox) => {
              const col = prevRef.get().v as { __rawArr?: unknown[] } | unknown[];
              const arr = Array.isArray((col as { __rawArr?: unknown[] })?.__rawArr)
                ? (col as { __rawArr: unknown[] }).__rawArr
                : Array.isArray(col)
                ? col
                : [];
              arr[idx] = b.v;
            },
          };
        } else if (this.matchOp('.')) {
          const prop = this.next().val;
          const prevRef = ref;
          ref = {
            get: () => {
              const obj = prevRef.get().v as Record<string, unknown>;
              const val = obj?.[prop];
              return makeBox(val, typeof val === 'number' && Number.isInteger(val));
            },
            set: (b: ValBox) => {
              const obj = prevRef.get().v as Record<string, unknown>;
              if (obj && typeof obj === 'object') obj[prop] = b.v;
            },
          };
        }
      }
      return ref;
    }

    private evalAssign(): ValBox {
      // Check if an assignment op exists directly on a simple LHS
      const assignOps = ['=', '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|='];
      const save = this.cur;
      if (this.peek().val === '*' || this.peek().kind === 'id') {
        const lref = this.evalLValueRef();
        const op = this.peek();
        if (op.kind === 'op' && assignOps.includes(op.val)) {
          this.next();
          const rhs = this.evalAssign();
          if (op.val === '=') {
            lref.set(makeBox(rhs.v, rhs.isInt));
            return rhs;
          }
          const cur = lref.get();
          let nextV: unknown;
          const nextIsInt = cur.isInt && rhs.isInt;
          if (op.val === '+=') {
            nextV = typeof cur.v === 'string' || typeof rhs.v === 'string'
              ? toText(cur.v) + toText(rhs.v)
              : toNum(cur.v) + toNum(rhs.v);
          } else if (op.val === '-=') nextV = toNum(cur.v) - toNum(rhs.v);
          else if (op.val === '*=') nextV = toNum(cur.v) * toNum(rhs.v);
          else if (op.val === '/=') {
            const q = toNum(cur.v) / toNum(rhs.v);
            nextV = nextIsInt ? Math.trunc(q) : q;
          } else if (op.val === '%=') nextV = toNum(cur.v) % toNum(rhs.v);
          else if (op.val === '^=') nextV = toNum(cur.v) ^ toNum(rhs.v);
          else if (op.val === '&=') nextV = toNum(cur.v) & toNum(rhs.v);
          else nextV = toNum(cur.v) | toNum(rhs.v);
          const outB = makeBox(nextV, nextIsInt);
          lref.set(outB);
          return outB;
        }
      }
      this.cur = save;
      return this.evalTernary();
    }

    private skipTernaryTrueBranch(): void {
      let depth = 0;
      let ternaryDepth = 0;
      while (this.cur < this.endIdx) {
        const tk = this.peek();
        if (tk.kind === 'op') {
          if (tk.val === '(' || tk.val === '[' || tk.val === '{') depth++;
          else if (tk.val === ')' || tk.val === ']' || tk.val === '}') {
            if (depth === 0) break;
            depth--;
          } else if (depth === 0) {
            if (tk.val === '?') ternaryDepth++;
            else if (tk.val === ':') {
              if (ternaryDepth === 0) break;
              ternaryDepth--;
            }
          }
        }
        this.next();
      }
    }

    private skipTernaryFalseBranch(): void {
      let depth = 0;
      let ternaryDepth = 0;
      while (this.cur < this.endIdx) {
        const tk = this.peek();
        if (tk.kind === 'op') {
          if (tk.val === '(' || tk.val === '[' || tk.val === '{') depth++;
          else if (tk.val === ')' || tk.val === ']' || tk.val === '}') {
            if (depth === 0) break;
            depth--;
          } else if (depth === 0) {
            if (tk.val === '?') ternaryDepth++;
            else if (tk.val === ':') {
              if (ternaryDepth === 0) break;
              ternaryDepth--;
            } else if (tk.val === ',' || tk.val === ';' || tk.val === '<<') {
              break;
            }
          }
        }
        this.next();
      }
    }

    private evalTernary(): ValBox {
      const cond = this.evalLogicalOr();
      if (this.matchOp('?')) {
        if (isTruthy(cond.v)) {
          const yes = this.evalExpr();
          this.matchOp(':');
          this.skipTernaryFalseBranch();
          return yes;
        }
        this.skipTernaryTrueBranch();
        this.matchOp(':');
        return this.evalTernary();
      }
      return cond;
    }

    private evalLogicalOr(): ValBox {
      let left = this.evalLogicalAnd();
      while (this.matchOp('||')) {
        if (isTruthy(left.v)) {
          this.skipBinaryRhs(false);
          left = makeBox(true, false);
          continue;
        }
        const right = this.evalLogicalAnd();
        left = makeBox(isTruthy(right.v), false);
      }
      return left;
    }

    private evalLogicalAnd(): ValBox {
      let left = this.evalBitOr();
      while (this.matchOp('&&')) {
        if (!isTruthy(left.v)) {
          this.skipBinaryRhs(true);
          left = makeBox(false, false);
          continue;
        }
        const right = this.evalBitOr();
        left = makeBox(isTruthy(right.v), false);
      }
      return left;
    }

    private skipBinaryRhs(stopOnAnd: boolean): void {
      let parens = 0;
      while (this.cur < this.endIdx) {
        const tk = this.peek();
        if (tk.kind === 'op') {
          if (tk.val === '(' || tk.val === '[') parens++;
          else if (tk.val === ')' || tk.val === ']') {
            if (parens === 0) break;
            parens--;
          } else if (
            parens === 0 &&
            (tk.val === ';' || tk.val === ',' || tk.val === '?' || tk.val === ':' || tk.val === '||' || (stopOnAnd && tk.val === '&&'))
          ) {
            break;
          }
        }
        this.next();
      }
    }

    private evalBitOr(): ValBox {
      let left = this.evalBitXor();
      while (this.matchOp('|')) {
        const r = this.evalBitXor();
        left = makeBox(toNum(left.v) | toNum(r.v), true);
      }
      return left;
    }

    private evalBitXor(): ValBox {
      let left = this.evalBitAnd();
      while (this.matchOp('^')) {
        const r = this.evalBitAnd();
        left = makeBox(toNum(left.v) ^ toNum(r.v), true);
      }
      return left;
    }

    private evalBitAnd(): ValBox {
      let left = this.evalEq();
      while (this.matchOp('&')) {
        const r = this.evalEq();
        left = makeBox(toNum(left.v) & toNum(r.v), true);
      }
      return left;
    }

    private evalEq(): ValBox {
      let left = this.evalRel();
      while (this.peek().val === '==' || this.peek().val === '!=') {
        const op = this.next().val;
        const right = this.evalRel();
        const eq =
          typeof left.v === 'string' && typeof right.v === 'string'
            ? left.v === right.v
            : typeof left.v === 'string' && typeof right.v === 'number'
            ? left.v.charCodeAt(0) === right.v
            : left.v === right.v;
        left = makeBox(op === '==' ? eq : !eq, false);
      }
      return left;
    }

    private evalRel(): ValBox {
      let left = this.evalAdd();
      while (['<', '<=', '>', '>='].includes(this.peek().val)) {
        const op = this.next().val;
        const right = this.evalAdd();
        const l = typeof left.v === 'string' && typeof right.v === 'string' ? left.v : toNum(left.v);
        const r = typeof left.v === 'string' && typeof right.v === 'string' ? right.v : toNum(right.v);
        const res = op === '<' ? l < r : op === '<=' ? l <= r : op === '>' ? l > r : l >= r;
        left = makeBox(res, false);
      }
      return left;
    }

    private evalAdd(): ValBox {
      let left = this.evalMul();
      while (this.peek().val === '+' || this.peek().val === '-') {
        const op = this.next().val;
        const right = this.evalMul();
        if (op === '+' && (typeof left.v === 'string' || typeof right.v === 'string')) {
          left = makeBox(toText(left.v) + toText(right.v), false);
        } else {
          const v = op === '+' ? toNum(left.v) + toNum(right.v) : toNum(left.v) - toNum(right.v);
          left = makeBox(v, left.isInt && right.isInt);
        }
      }
      return left;
    }

    private evalMul(): ValBox {
      let left = this.evalUnary();
      while (this.peek().val === '*' || this.peek().val === '/' || this.peek().val === '%') {
        const op = this.next().val;
        const right = this.evalUnary();
        if (op === '*') {
          left = makeBox(toNum(left.v) * toNum(right.v), left.isInt && right.isInt);
        } else if (op === '/') {
          const den = toNum(right.v);
          if (den === 0) throw new Error('Division by zero.');
          const q = toNum(left.v) / den;
          const isI = left.isInt && right.isInt;
          left = makeBox(isI ? Math.trunc(q) : q, isI);
        } else {
          left = makeBox(toNum(left.v) % toNum(right.v), true);
        }
      }
      return left;
    }

    private evalUnary(): ValBox {
      const t = this.peek();
      // C cast `(int) expr` / `(long) expr` / `(double) expr`
      if (t.val === '(' && this.peek(1).kind === 'id' && PRIMITIVE_TYPES.has(this.peek(1).val) && this.peek(2).val === ')') {
        this.next();
        const castT = this.next().val;
        this.next();
        const v = this.evalUnary();
        if (castT === 'double' || castT === 'float') return makeBox(toNum(v.v), false);
        return makeBox(Math.trunc(toNum(v.v)), true);
      }
      if (this.matchOp('-')) {
        const x = this.evalUnary();
        return makeBox(-toNum(x.v), x.isInt);
      }
      if (this.matchOp('+')) {
        return this.evalUnary();
      }
      if (this.matchOp('!')) {
        return makeBox(!isTruthy(this.evalUnary().v), false);
      }
      if (this.matchOp('~')) {
        return makeBox(~toNum(this.evalUnary().v), true);
      }
      if (this.matchOp('++') || this.matchOp('--')) {
        const isInc = t.val === '++';
        const ref = this.evalLValueRef();
        const cur = ref.get();
        const nxt = makeBox(toNum(cur.v) + (isInc ? 1 : -1), cur.isInt);
        ref.set(nxt);
        return nxt;
      }
      if (this.matchOp('&')) {
        // Address-of pointer `&x`
        const lref = this.evalLValueRef();
        return makeBox({ __kind: 'ptr', targetRef: lref }, false);
      }
      if (this.matchOp('*')) {
        const ptr = this.evalUnary().v;
        if (ptr && typeof ptr === 'object') {
          const pObj = ptr as { __kind?: string; targetRef?: { get: () => ValBox }; val?: unknown };
          if (pObj.__kind === 'ptr' && pObj.targetRef) return pObj.targetRef.get();
          if ('val' in pObj) return makeBox(pObj.val, typeof pObj.val === 'number' && Number.isInteger(pObj.val));
        }
        return makeBox(ptr, typeof ptr === 'number' && Number.isInteger(ptr));
      }
      return this.evalPostfix();
    }

    private evalPostfix(): ValBox {
      const save = this.cur;
      let val = this.evalPrimary();

      while (this.cur < this.endIdx) {
        if (this.matchOp('++') || this.matchOp('--')) {
          const isInc = this.stream[this.cur - 1].val === '++';
          const endAfter = this.cur;
          this.cur = save;
          const ref = this.evalLValueRef();
          this.cur = endAfter;
          const prev = ref.get();
          ref.set(makeBox(toNum(prev.v) + (isInc ? 1 : -1), prev.isInt));
          val = prev;
        } else if (this.matchOp('[')) {
          const idx = toNum(this.evalExpr().v);
          this.matchOp(']');
          const raw = val.v as { __rawArr?: unknown[] } | unknown[] | string;
          const arr = Array.isArray((raw as { __rawArr?: unknown[] })?.__rawArr)
            ? (raw as { __rawArr: unknown[] }).__rawArr
            : Array.isArray(raw)
            ? raw
            : typeof raw === 'string'
            ? raw
            : '';
          const item = arr[idx];
          val = makeBox(item, typeof item === 'number' && Number.isInteger(item));
        } else if (this.matchOp('.') || this.matchOp('->')) {
          const member = this.next().val;
          if (this.matchOp('(')) {
            const args: ValBox[] = [];
            if (!this.matchOp(')')) {
              do {
                args.push(this.evalExpr());
              } while (this.matchOp(','));
              this.matchOp(')');
            }
            val = this.invokeMethod(val, member, args);
          } else {
            const obj = val.v as Record<string, unknown>;
            if (member === 'length' && Array.isArray(obj)) {
              val = makeBox(obj.length, true);
            } else if (member === 'length' && obj && Array.isArray(obj.__rawArr)) {
              val = makeBox((obj.__rawArr as unknown[]).length, true);
            } else {
              const propVal = obj?.[member];
              val = makeBox(propVal, typeof propVal === 'number' && Number.isInteger(propVal));
            }
          }
        } else {
          break;
        }
      }
      return val;
    }

    private invokeMethod(targetBox: ValBox, method: string, args: ValBox[]): ValBox {
      const targetVal = targetBox.v;
      if (typeof targetVal === 'string') {
        if (method === 'equals') return makeBox(targetVal === toText(args[0]?.v), false);
        if (method === 'charAt') return makeBox(targetVal[toNum(args[0]?.v)] || '', false);
        if (method === 'length' || method === 'size') return makeBox(targetVal.length, true);
        if (method === 'empty' || method === 'isEmpty') return makeBox(targetVal.length === 0, false);
        if (method === 'substr' || method === 'substring') {
          const s = toNum(args[0]?.v);
          const len = args[1] ? toNum(args[1].v) : undefined;
          return makeBox(method === 'substr' && len !== undefined ? targetVal.slice(s, s + len) : targetVal.slice(s, len), false);
        }
      }
      const target = targetVal as Record<string, unknown>;
      if (target && typeof target[method] === 'function') {
        const res = (target[method] as (...a: unknown[]) => unknown)(...args.map((a) => a.v));
        if (res && typeof res === 'object' && 'v' in (res as Record<string, unknown>)) {
          return res as ValBox;
        }
        return makeBox(res, typeof res === 'number' && Number.isInteger(res));
      }
      if (target && target.__kind === 'list') {
        const arr = target.__rawArr as unknown[];
        if (method === 'push_back' || method === 'add') {
          arr.push(args[0]?.v);
          return makeBox(true, false);
        }
        if (method === 'pop_back') return makeBox(arr.pop());
        if (method === 'size') return makeBox(arr.length, true);
        if (method === 'empty' || method === 'isEmpty') return makeBox(arr.length === 0, false);
        if (method === 'get') {
          const item = arr[toNum(args[0]?.v)];
          return makeBox(item, typeof item === 'number' && Number.isInteger(item));
        }
        if (method === 'set') {
          arr[toNum(args[0]?.v)] = args[1]?.v;
          return makeBox(undefined);
        }
        if (method === 'begin' || method === 'end') return targetBox;
      }
      if (target && target.__kind === 'struct') {
        const sDef = structs.get(String(target.__typeName));
        const mDef = sDef?.methods.get(method);
        if (mDef) return this.callStructMethod(target, mDef, args);
      }
      // `res.has_value()` on `optional`
      if (method === 'has_value') return makeBox(target !== null && target !== undefined, false);
      return makeBox(undefined);
    }

    private evalPrimary(): ValBox {
      const t = this.peek();
      if (t.kind === 'num') {
        this.next();
        return makeBox(Number(t.val), !t.isFloat);
      }
      if (t.kind === 'str') {
        this.next();
        return makeBox(t.val, false);
      }
      if (t.kind === 'char') {
        this.next();
        return makeBox(t.val, false);
      }
      if (t.val === '(') {
        this.next();
        const e = this.evalExpr();
        this.matchOp(')');
        return e;
      }
      if (t.kind === 'id') {
        // Check `new ClassName<...>(...)` or `new int[n]`
        if (t.val === 'new') {
          this.next();
          const cls = this.next().val;
          if (this.matchOp('<')) {
            let d = 1;
            while (this.cur < this.endIdx && d > 0) {
              const tv = this.next().val;
              if (tv === '<') d++;
              else if (tv === '>') d--;
              else if (tv === '>>') d -= 2;
            }
          }
          if (this.matchOp('[')) {
            const len = Math.max(0, toNum(this.evalExpr().v));
            this.matchOp(']');
            return makeBox(makeCollectionWrapper('vector', new Array(len).fill(0)), false);
          }
          const args: ValBox[] = [];
          if (this.matchOp('(')) {
            if (!this.matchOp(')')) {
              do {
                // Handle `new Scanner(System.in)` cleanly without evaluating System.in error
                if (this.peek().val === 'System' && this.peek(2).val === 'in') {
                  this.cur += 3;
                  args.push(makeBox('stdin', false));
                } else {
                  args.push(this.evalExpr());
                }
              } while (this.matchOp(','));
              this.matchOp(')');
            }
          }
          return makeBox(makeCollectionWrapper(cls, args[0]?.v), false);
        }

        const name = this.next().val;
        if (name === 'true') return makeBox(true, false);
        if (name === 'false') return makeBox(false, false);
        if (name === 'endl') return makeBox('\n', false);
        if (name === 'null' || name === 'nullptr' || name === 'NULL' || name === 'nullopt') return makeBox(null, false);
        if (name === 'std' && this.matchOp('::')) {
          // Handle `std::move(x)` or `std::sort`
          const sub = this.next().val;
          if (sub === 'move') {
            this.matchOp('(');
            const arg = this.evalExpr();
            this.matchOp(')');
            return arg;
          }
          return this.evalNamedOrCall(sub);
        }
        return this.evalNamedOrCall(name);
      }
      this.next();
      return makeBox(0, true);
    }

    private evalNamedOrCall(name: string): ValBox {
      // Handle `Math.max` / `System.out.println` / `ss >> x` / static expressions
      if (name === 'System' && this.peek().val === '.' && this.peek(1).val === 'out') {
        this.cur += 2;
        this.matchOp('.');
        const fn = this.next().val;
        this.matchOp('(');
        const args: ValBox[] = [];
        if (!this.matchOp(')')) {
          do {
            args.push(this.evalExpr());
          } while (this.matchOp(','));
          this.matchOp(')');
        }
        const txt = args.map((a) => toText(a.v)).join('');
        out.push(fn === 'println' ? `${txt}\n` : txt);
        return makeBox(undefined);
      }

      if (name === 'Math' && this.peek().val === '.') {
        this.next();
        const m = this.next().val;
        this.matchOp('(');
        const args: ValBox[] = [];
        if (!this.matchOp(')')) {
          do {
            args.push(this.evalExpr());
          } while (this.matchOp(','));
          this.matchOp(')');
        }
        const nums = args.map((a) => toNum(a.v));
        const allInt = args.every((a) => a.isInt);
        if (m === 'max') return makeBox(Math.max(...nums), allInt);
        if (m === 'min') return makeBox(Math.min(...nums), allInt);
        if (m === 'abs') return makeBox(Math.abs(nums[0]), allInt);
        if (m === 'pow') return makeBox(Math.pow(nums[0], nums[1]), false);
        if (m === 'sqrt') return makeBox(Math.sqrt(nums[0]), false);
      }

      // Check C++ template function `make_unique<int>(x)`
      if (name === 'make_unique' && this.matchOp('<')) {
        while (this.cur < this.endIdx && this.next().val !== '>');
        this.matchOp('(');
        const val = this.evalExpr();
        this.matchOp(')');
        const box = makeBox(val.v, val.isInt);
        const targetRef = {
          get: () => box,
          set: (b: ValBox) => {
            box.v = b.v;
            box.isInt = b.isInt;
          },
        };
        return makeBox({ __kind: 'ptr', targetRef }, false);
      }

      // Check C++ `ss >> x` in `while (ss >> x)`
      if (this.peek().val === '>>') {
        const box = lookupBox(this.scopes, name);
        const ss = box?.v as { __kind?: string; words?: string[]; wi?: number };
        if (ss?.__kind === 'sstream' && this.matchOp('>>')) {
          const ref = this.evalLValueRef();
          if ((ss.wi ?? 0) >= (ss.words?.length ?? 0)) return makeBox(false, false);
          const tok = ss.words![ss.wi!++];
          const cur = ref.get();
          ref.set(makeBox(typeof cur.v === 'string' ? tok : Number(tok), cur.isInt));
          return makeBox(true, false);
        }
      }

      // Check function / builtin call
      if (this.peek().val === '(') {
        // Parse call arguments, keeping raw LValues for potential C++ `&` pass-by-reference or inline lambda!
        const callStart = this.cur;
        this.next();
        const argSlices: { start: number; end: number }[] = [];
        if (this.peek().val !== ')') {
          let argStart = this.cur;
          let depth = 0;
          let braceDepth = 0;
          while (this.cur < this.endIdx) {
            const tk = this.peek();
            if (tk.kind === 'op') {
              if (tk.val === '(' || tk.val === '[') depth++;
              else if (tk.val === '{') braceDepth++;
              else if (tk.val === '}') braceDepth--;
              else if (tk.val === ')' || tk.val === ']') {
                if (depth === 0 && tk.val === ')') break;
                depth--;
              } else if (tk.val === ',' && depth === 0 && braceDepth === 0) {
                argSlices.push({ start: argStart, end: this.cur });
                this.next();
                argStart = this.cur;
                continue;
              }
            }
            this.next();
          }
          argSlices.push({ start: argStart, end: this.cur });
        }
        this.matchOp(')');
        const callEnd = this.cur;

        // C++ `getline(cin, line)` or `getline(ss, tok, ',')`
        if (name === 'getline') {
          const streamName = this.stream[argSlices[0].start]?.val;
          this.cur = argSlices[1].start;
          const ref = this.evalLValueRef();
          if (streamName === 'cin') {
            ref.set(makeBox(readLine(), false));
            this.cur = callEnd;
            return makeBox(true, false);
          }
          const ssBox = lookupBox(this.scopes, streamName)?.v as {
            __kind?: string;
            raw?: string;
            ci?: number;
          };
          if (ssBox?.__kind === 'sstream') {
            const delim = argSlices[2] ? this.evalSubExpr(argSlices[2].start, argSlices[2].end).v : '\n';
            const raw = ssBox.raw || '';
            const startPos = ssBox.ci ?? 0;
            if (startPos > raw.length) {
              this.cur = callEnd;
              return makeBox(false, false);
            }
            const nextPos = raw.indexOf(String(delim), startPos);
            if (nextPos === -1) {
              ref.set(makeBox(raw.slice(startPos), false));
              ssBox.ci = raw.length + 1;
            } else {
              ref.set(makeBox(raw.slice(startPos, nextPos), false));
              ssBox.ci = nextPos + String(delim).length;
            }
            this.cur = callEnd;
            return makeBox(true, false);
          }
        }

        if (name === 'sort') {
          const arrObj = this.evalSubExpr(argSlices[0].start, argSlices[0].end).v as { __rawArr?: unknown[] };
          const arr = arrObj?.__rawArr;
          if (Array.isArray(arr)) {
            const cmpSlice = argSlices[2];
            if (cmpSlice && this.stream[cmpSlice.start]?.val === '[') {
              const fnDef = this.parseLambdaAt(cmpSlice.start, cmpSlice.end);
              arr.sort((x, y) => (isTruthy(this.callUserFn(fnDef, [makeBox(x), makeBox(y)]).v) ? -1 : 1));
            } else {
              arr.sort((x, y) => toNum(x) - toNum(y));
            }
          }
          this.cur = callEnd;
          return makeBox(undefined);
        }

        if (name === 'count_if') {
          const arrObj = this.evalSubExpr(argSlices[0].start, argSlices[0].end).v as { __rawArr?: unknown[] };
          const arr = arrObj?.__rawArr || [];
          const cmpSlice = argSlices[2];
          let cnt = 0;
          if (cmpSlice && this.stream[cmpSlice.start]?.val === '[') {
            const fnDef = this.parseLambdaAt(cmpSlice.start, cmpSlice.end);
            for (const item of arr) {
              if (isTruthy(this.callUserFn(fnDef, [makeBox(item, typeof item === 'number')]).v)) cnt++;
            }
          }
          this.cur = callEnd;
          return makeBox(cnt, true);
        }

        if (name === 'stoi') {
          const v = this.evalSubExpr(argSlices[0].start, argSlices[0].end);
          this.cur = callEnd;
          return makeBox(parseInt(toText(v.v), 10) || 0, true);
        }
        if (name === 'max' || name === 'min' || name === 'abs') {
          const vals = argSlices.map((s) => this.evalSubExpr(s.start, s.end));
          const allInt = vals.every((v) => v.isInt);
          const nums = vals.map((v) => toNum(v.v));
          this.cur = callEnd;
          return makeBox(
            name === 'max' ? Math.max(...nums) : name === 'min' ? Math.min(...nums) : Math.abs(nums[0]),
            allInt
          );
        }

        // User-defined function
        if (fns.has(name)) {
          const fn = fns.get(name)!;
          const args = argSlices.map((sl, i) => {
            if (fn.params[i]?.byRef && this.stream[sl.start]?.kind === 'id') {
              const pEnd = this.endIdx;
              const pCur = this.cur;
              this.cur = sl.start;
              this.endIdx = sl.end;
              const lref = this.evalLValueRef();
              this.cur = pCur;
              this.endIdx = pEnd;
              return makeBox({ __kind: 'ref', targetRef: lref }, false);
            }
            return this.evalSubExpr(sl.start, sl.end);
          });
          this.cur = callEnd;
          return this.callUserFn(fn, args);
        }

        // Constructor expression like `Rect(w, h)` inside call if any
        void callStart;
      }

      const box = lookupBox(this.scopes, name);
      if (!box) return makeBox(0, true);
      if ((box.v as { __kind?: string; targetRef?: { get: () => ValBox } })?.__kind === 'ref') {
        return (box.v as { targetRef: { get: () => ValBox } }).targetRef.get();
      }
      return box;
    }

    private parseLambdaAt(start: number, end: number): FnDef {
      let q = start;
      while (q < end && this.stream[q].val !== '(') q++;
      const closeP = findMatchingParen(q);
      const params = parseParamList(q, closeP);
      let bodyStart = closeP + 1;
      while (bodyStart < end && this.stream[bodyStart].val !== '{') bodyStart++;
      const closeB = findMatchingBrace(bodyStart);
      return { name: '__lambda', params, bodyStart: bodyStart + 1, bodyEnd: closeB };
    }

    private instantiateStruct(typeName: string, args: ValBox[]): Record<string, unknown> {
      const def = structs.get(typeName);
      const obj: Record<string, unknown> = { __kind: 'struct', __typeName: typeName };
      if (!def) return obj;
      const ctorScope: Env = new Map();
      this.scopes.push(ctorScope);
      try {
        for (const f of def.fields) {
          if (f.initTokens.length > 0) {
            const r = new BlockRunner([ctorScope], f.initTokens, f.initTokens.length);
            obj[f.name] = r.evalExpr().v;
          } else {
            obj[f.name] = f.isInt ? 0 : '';
          }
        }
        const ctor = def.constructors.find((c) => c.params.length === args.length) as
          | (FnDef & { initAssigns?: { field: string; valTok: string }[] })
          | undefined;
        if (ctor) {
          ctor.params.forEach((p, idx) => ctorScope.set(p.name, args[idx] || makeBox(0, p.isInt)));
          for (const ia of ctor.initAssigns || []) {
            const pBox = ctorScope.get(ia.valTok);
            obj[ia.field] = pBox ? pBox.v : Number(ia.valTok) || 0;
          }
          // Sync struct fields as mutable refs during constructor body
          for (const key of Object.keys(obj)) {
            if (!key.startsWith('__') && !ctorScope.has(key)) {
              ctorScope.set(key, {
                v: {
                  __kind: 'ref',
                  targetRef: {
                    get: () => makeBox(obj[key], typeof obj[key] === 'number'),
                    set: (b: ValBox) => {
                      obj[key] = b.v;
                    },
                  },
                },
                isInt: false,
              });
            }
          }
          const runner = new BlockRunner(this.scopes, this.stream, ctor.bodyEnd);
          try {
            runner.runRange(ctor.bodyStart, ctor.bodyEnd);
          } catch (sig) {
            if (!(sig instanceof ReturnSignal)) throw sig;
          }
        }
      } finally {
        this.scopes.pop();
      }
      return obj;
    }

    private callStructMethod(obj: Record<string, unknown>, mDef: FnDef, args: ValBox[]): ValBox {
      const fnScope: Env = new Map();
      for (const k of Object.keys(obj)) {
        if (!k.startsWith('__')) {
          fnScope.set(k, {
            v: {
              __kind: 'ref',
              targetRef: {
                get: () => makeBox(obj[k], typeof obj[k] === 'number'),
                set: (b: ValBox) => {
                  obj[k] = b.v;
                },
              },
            },
            isInt: false,
          });
        }
      }
      mDef.params.forEach((p, idx) => fnScope.set(p.name, args[idx] || makeBox(0, p.isInt)));
      this.scopes.push(fnScope);
      try {
        const runner = new BlockRunner(this.scopes, this.stream, mDef.bodyEnd);
        runner.runRange(mDef.bodyStart, mDef.bodyEnd);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value ?? makeBox(undefined);
        throw sig;
      } finally {
        this.scopes.pop();
      }
      return makeBox(undefined);
    }

    private callUserFn(fn: FnDef, args: ValBox[]): ValBox {
      const fnScope: Env = new Map();
      fn.params.forEach((p, idx) => fnScope.set(p.name, args[idx] || makeBox(0, p.isInt)));
      this.scopes.push(fnScope);
      try {
        const runner = new BlockRunner(this.scopes, this.stream, fn.bodyEnd);
        runner.runRange(fn.bodyStart, fn.bodyEnd);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value ?? makeBox(undefined);
        throw sig;
      } finally {
        this.scopes.pop();
      }
      return makeBox(undefined);
    }
  }

  try {
    const mainFn = fns.get('main');
    const globalScope: Env = new Map();
    if (!mainFn) {
      return { ok: false, stdout: '', stderr: 'Missing main() entry point.' };
    }
    const runner = new BlockRunner([globalScope], toks, mainFn.bodyEnd);
    try {
      runner.runRange(mainFn.bodyStart, mainFn.bodyEnd);
    } catch (sig) {
      if (!(sig instanceof ReturnSignal)) throw sig;
    }
    return { ok: true, stdout: out.join('').trim(), stderr: '' };
  } catch (err) {
    return {
      ok: false,
      stdout: out.join('').trim(),
      stderr: err instanceof Error ? err.message : String(err),
    };
  }
}
