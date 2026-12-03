import type { Challenge, Difficulty, Language, Level } from '../types';
import { CURRICULUM_TOPICS } from './curriculum';
import {
  DOMAIN_CONCEPTS,
  LANGUAGE_ARRANGE_TEMPLATES,
  LANGUAGE_FILL_BLANKS,
  VERIFIED_CODING_TEMPLATES,
  resolveTopicDomainKey,
  type ConceptSpec,
} from './topicExpansionSpecs';

const MIN_EASY_PER_TOPIC = 55;
const MIN_MEDIUM_PER_TOPIC = 55;
const MIN_HARD_PER_TOPIC = 52;
const MIN_TOTAL_PER_TOPIC = 162;

type ArchetypeKey = keyof typeof DOMAIN_CONCEPTS;

interface TraceDraft {
  title: string;
  prompt: string;
  code: string;
  answer: string;
  hints: [string, string, string];
  explanation: string;
  explanationHinglish: string;
}

function wrapProgram(lang: Language, pyBody: string, cppBody: string, javaBody: string): string {
  if (lang === 'python') return pyBody.trim();
  if (lang === 'cpp') {
    return `#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\nint main() {\n${cppBody}\n    return 0;\n}`;
  }
  return `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n${javaBody}\n    }\n}`;
}

function seededOffset(seedText: string): number {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 97;
}

function buildTraceForTopic(
  lang: Language,
  topicId: string,
  topicName: string,
  domain: ArchetypeKey,
  diff: Difficulty,
  variantIdx: number
): TraceDraft {
  const seed = seededOffset(`${lang}:${topicId}:${diff}`) + variantIdx * 7;
  const subPattern = variantIdx % 4;
  const a = 3 + ((seed * 5 + Math.floor(variantIdx / 4) * 3) % 29);
  const b = 2 + ((seed * 3 + Math.floor(variantIdx / 4) * 7) % 23);
  const c = 1 + ((seed * 7 + Math.floor(variantIdx / 3) * 5) % 19);
  const k = 2 + (variantIdx % 6);
  const arr5 = [
    2 + ((seed + variantIdx) % 11),
    4 + ((seed * 2 + 3) % 13),
    1 + ((seed * 3 + variantIdx * 5) % 9),
    5 + ((seed + 7) % 15),
    3 + ((seed * 5 + variantIdx) % 11),
  ];

  // -------------------- EASY TRACES --------------------
  if (diff === 'easy') {
    if (domain === 'syntax_vars' || domain === 'types_ops_io') {
      if (subPattern === 0) {
        const res = a + b * c;
        return {
          title: `${topicName}: Precedence & Evaluation #${variantIdx + 1}`,
          prompt: 'What single integer does this snippet print?',
          code: wrapProgram(
            lang,
            `a, b, c = ${a}, ${b}, ${c}\nres = a + b * c\nprint(res)`,
            `    int a = ${a}, b = ${b}, c = ${c};\n    int res = a + b * c;\n    cout << res;`,
            `        int a = ${a}, b = ${b}, c = ${c};\n        int res = a + b * c;\n        System.out.println(res);`
          ),
          answer: String(res),
          hints: [
            'Multiplication binds tighter than addition.',
            `Compute ${b} * ${c} first (= ${b * c}).`,
            `Add ${a} + ${b * c} to get ${res}.`,
          ],
          explanation: `Multiplication has higher precedence than addition, so ${a} + (${b} * ${c}) = ${res}.`,
          explanationHinglish: `Multiplication ki precedence addition se zyada hoti hai, isliye ${a} + (${b} * ${c}) = ${res} print hoga.`,
        };
      }
      if (subPattern === 1) {
        const div = Math.floor((a + b + 4) / 2);
        const mod = (a + c) % k;
        const ans = div + mod;
        return {
          title: `${topicName}: Integer Division & Remainder #${variantIdx + 1}`,
          prompt: 'Trace the integer arithmetic output.',
          code: wrapProgram(
            lang,
            `q = (${a} + ${b} + 4) // 2\nr = (${a} + ${c}) % ${k}\nprint(q + r)`,
            `    int q = (${a} + ${b} + 4) / 2;\n    int r = (${a} + ${c}) % ${k};\n    cout << q + r;`,
            `        int q = (${a} + ${b} + 4) / 2;\n        int r = (${a} + ${c}) % ${k};\n        System.out.println(q + r);`
          ),
          answer: String(ans),
          hints: [
            'Integer division discards decimals for positive integers.',
            `q = ${div} and r = (${a + c}) % ${k} = ${mod}.`,
            `Sum q + r = ${ans}.`,
          ],
          explanation: `Quotient is ${div} and remainder is ${mod}, producing ${ans}.`,
          explanationHinglish: `Integer division se quotient ${div} aur remainder ${mod} aata hai, dono ka sum ${ans} hai.`,
        };
      }
      if (subPattern === 2) {
        const res = a ^ b;
        return {
          title: `${topicName}: Bitwise XOR Check #${variantIdx + 1}`,
          prompt: 'What integer output is printed?',
          code: wrapProgram(
            lang,
            `x = ${a}\ny = ${b}\nprint(x ^ y)`,
            `    int x = ${a}, y = ${b};\n    cout << (x ^ y);`,
            `        int x = ${a}, y = ${b};\n        System.out.println(x ^ y);`
          ),
          answer: String(res),
          hints: [
            'XOR (`^`) yields 1 where corresponding binary bits differ.',
            `Convert ${a} and ${b} to binary and XOR bit-by-bit.`,
            `Result equals ${res}.`,
          ],
          explanation: `${a} XOR ${b} sets bits where binary digits differ, yielding ${res}.`,
          explanationHinglish: `Bitwise XOR (\`^\`) unhi bit positions par 1 deta hai jahan dono bits alag hon — answer ${res}.`,
        };
      }
      const res = a > b ? a * 2 + c : b * 2 + c;
      return {
        title: `${topicName}: Conditional Value Trace #${variantIdx + 1}`,
        prompt: 'What does this conditional expression print?',
        code: wrapProgram(
          lang,
          `a, b = ${a}, ${b}\nval = a * 2 + ${c} if a > b else b * 2 + ${c}\nprint(val)`,
          `    int a = ${a}, b = ${b};\n    int val = (a > b) ? (a * 2 + ${c}) : (b * 2 + ${c});\n    cout << val;`,
          `        int a = ${a}, b = ${b};\n        int val = (a > b) ? (a * 2 + ${c}) : (b * 2 + ${c});\n        System.out.println(val);`
        ),
        answer: String(res),
        hints: [
          `Compare a (${a}) > b (${b}).`,
          `Take max(${a}, ${b}) * 2.`,
          `Add ${c} to reach ${res}.`,
        ],
        explanation: `The ternary picks max(${a}, ${b}) * 2 + ${c} = ${res}.`,
        explanationHinglish: `Condition check karke bada number dubara double hota hai plus ${c}, isliye output ${res} hai.`,
      };
    }

    if (domain === 'conditions_loops') {
      const limit = 4 + (variantIdx % 18);
      const step = 1 + (Math.floor(variantIdx / 18) % 3);
      if (subPattern % 2 === 0) {
        let sum = 0;
        for (let i = 1; i <= limit; i += step) sum += i;
        return {
          title: `${topicName}: Loop Accumulation #${variantIdx + 1}`,
          prompt: 'Trace the final accumulated value printed.',
          code: wrapProgram(
            lang,
            `s = 0\nfor i in range(1, ${limit + 1}, ${step}):\n    s += i\nprint(s)`,
            `    int s = 0;\n    for (int i = 1; i <= ${limit}; i += ${step}) {\n        s += i;\n    }\n    cout << s;`,
            `        int s = 0;\n        for (int i = 1; i <= ${limit}; i += ${step}) {\n            s += i;\n        }\n        System.out.println(s);`
          ),
          answer: String(sum),
          hints: [
            `Loop starts at i = 1 with step +${step}.`,
            `Inclusive upper limit is ${limit}.`,
            `Adding visited i values gives ${sum}.`,
          ],
          explanation: `Adding every i from 1 to ${limit} with step ${step} yields ${sum}.`,
          explanationHinglish: `Loop 1 se ${limit} tak step ${step} se chalta hai aur saare values add hokar ${sum} bante hain.`,
        };
      }
      let n = 8 + ((variantIdx * 5 + seed) % 58);
      let steps = 0;
      const orig = n;
      while (n > 1) {
        n = Math.floor(n / 2);
        steps++;
      }
      return {
        title: `${topicName}: Halving Iteration Count #${variantIdx + 1}`,
        prompt: 'How many iterations does this `while` loop execute?',
        code: wrapProgram(
          lang,
          `n = ${orig}\nsteps = 0\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)`,
          `    int n = ${orig}, steps = 0;\n    while (n > 1) {\n        n /= 2;\n        steps++;\n    }\n    cout << steps;`,
          `        int n = ${orig}, steps = 0;\n        while (n > 1) {\n            n /= 2;\n            steps++;\n        }\n        System.out.println(steps);`
        ),
        answer: String(steps),
        hints: [
          `Start with n = ${orig} and divide by 2 each round.`,
          'Stop as soon as n <= 1.',
          `Count of halving steps is ${steps}.`,
        ],
        explanation: `Dividing ${orig} by 2 repeatedly until reaching <= 1 takes ${steps} logarithmic steps.`,
        explanationHinglish: `${orig} ko bar-bar 2 se divide karne par 1 tak pahunchne me ${steps} iterations lagti hain.`,
      };
    }

    if (domain === 'strings_arrays' || domain === 'collections_maps') {
      const idx = seed % 4;
      if (subPattern % 2 === 0) {
        const uniq = new Set(arr5).size;
        return {
          title: `${topicName}: Unique Element Count #${variantIdx + 1}`,
          prompt: 'How many distinct values remain after deduplicating the collection?',
          code: wrapProgram(
            lang,
            `nums = [${arr5.join(', ')}]\nprint(len(set(nums)))`,
            `    vector<int> a = {${arr5.join(', ')}};\n    int uniq = 0;\n    for (int i = 0; i < 5; i++) {\n        bool seen = false;\n        for (int j = 0; j < i; j++) if (a[j] == a[i]) seen = true;\n        if (!seen) uniq++;\n    }\n    cout << uniq;`,
            `        int[] a = {${arr5.join(', ')}};\n        HashSet<Integer> s = new HashSet<>();\n        for (int x : a) s.add(x);\n        System.out.println(s.size());`
          ),
          answer: String(uniq),
          hints: [
            `Inspect values [${arr5.join(', ')}].`,
            'Duplicates are counted only once.',
            `Unique count is ${uniq}.`,
          ],
          explanation: `Among [${arr5.join(', ')}], there are ${uniq} distinct integers.`,
          explanationHinglish: `[${arr5.join(', ')}] me duplicate hatane ke baad total ${uniq} unique numbers bachte hain.`,
        };
      }
      const val = arr5[idx] + arr5[4];
      return {
        title: `${topicName}: Endpoint Indexing #${variantIdx + 1}`,
        prompt: 'What integer sum is printed?',
        code: wrapProgram(
          lang,
          `a = [${arr5.join(', ')}]\nprint(a[${idx}] + a[len(a) - 1])`,
          `    int a[] = {${arr5.join(', ')}};\n    cout << a[${idx}] + a[4];`,
          `        int[] a = {${arr5.join(', ')}};\n        System.out.println(a[${idx}] + a[a.length - 1]);`
        ),
        answer: String(val),
        hints: [
          'Arrays use 0-based indexing.',
          `a[${idx}] = ${arr5[idx]} and last element a[4] = ${arr5[4]}.`,
          `Sum equals ${val}.`,
        ],
        explanation: `Adding 0-based index ${idx} (${arr5[idx]}) and last element (${arr5[4]}) gives ${val}.`,
        explanationHinglish: `Index ${idx} par ${arr5[idx]} hai aur aakhri index par ${arr5[4]} — dono ka sum ${val}.`,
      };
    }

    // Remaining Easy topics (OOP/functions/recursion/DSA/modern)
    const baseVal = a + b;
    const ans = baseVal + (c % 5) * k;
    return {
      title: `${topicName}: Core Pattern Trace #${variantIdx + 1}`,
      prompt: 'Trace the integer result output by this program.',
      code: wrapProgram(
        lang,
        `def apply_step(v):\n    return v + ${(c % 5) * k}\n\nprint(apply_step(${a} + ${b}))`,
        `    int base = ${a} + ${b};\n    int res = base + ${(c % 5) * k};\n    cout << res;`,
        `        int base = ${a} + ${b};\n        int res = base + ${(c % 5) * k};\n        System.out.println(res);`
      ),
      answer: String(ans),
      hints: [
        `Evaluate base = ${a} + ${b} = ${baseVal}.`,
        `Add delta ${(c % 5) * k}.`,
        `Output is ${ans}.`,
      ],
      explanation: `Combining base value ${baseVal} with offset ${(c % 5) * k} evaluates to ${ans}.`,
      explanationHinglish: `Base ${baseVal} me offset ${(c % 5) * k} add karne par output ${ans} aata hai.`,
    };
  }

  // -------------------- MEDIUM TRACES --------------------
  if (diff === 'medium') {
    if (domain === 'conditions_loops' || domain === 'syntax_vars' || domain === 'types_ops_io') {
      const m = 2 + (seed % 2);
      let s = 0;
      const nEnd = 6 + (seed % 4);
      for (let i = 1; i <= nEnd; i++) {
        if (i % m === 0) continue;
        s += i;
      }
      return {
        title: `${topicName}: continue Filter Loop #${variantIdx + 1}`,
        prompt: 'What sum is printed after skipping multiples cleanly?',
        code: wrapProgram(
          lang,
          `s = 0\nfor i in range(1, ${nEnd + 1}):\n    if i % ${m} == 0:\n        continue\n    s += i\nprint(s)`,
          `    int s = 0;\n    for (int i = 1; i <= ${nEnd}; i++) {\n        if (i % ${m} == 0) continue;\n        s += i;\n    }\n    cout << s;`,
          `        int s = 0;\n        for (int i = 1; i <= ${nEnd}; i++) {\n            if (i % ${m} == 0) continue;\n            s += i;\n        }\n        System.out.println(s);`
        ),
        answer: String(s),
        hints: [
          `Skip every i divisible by ${m}.`,
          `Iterate from 1 to ${nEnd} inclusive.`,
          `Remaining numbers sum to ${s}.`,
        ],
        explanation: `Skipping multiples of ${m} in 1..${nEnd} leaves sum ${s}.`,
        explanationHinglish: `1 se ${nEnd} tak ${m} ke multiples skip karke baaki sab add karne par ${s} milta hai.`,
      };
    }

    if (domain === 'strings_arrays' || domain === 'collections_maps') {
      if (subPattern % 2 === 0) {
        // Right shift array and query index 0 + index k
        const rot = seed % 5;
        const shifted = arr5.map((_, i) => arr5[(i - rot + 5) % 5]);
        const ans = shifted[0] + shifted[2];
        return {
          title: `${topicName}: Cyclic Shift State #${variantIdx + 1}`,
          prompt: 'After rotating elements right by k, what sum is printed?',
          code: wrapProgram(
            lang,
            `a = [${arr5.join(', ')}]\nk = ${rot}\nr = [a[(i - k) % 5] for i in range(5)]\nprint(r[0] + r[2])`,
            `    int a[] = {${arr5.join(', ')}};\n    int k = ${rot};\n    int r0 = a[(0 - k + 5) % 5];\n    int r2 = a[(2 - k + 5) % 5];\n    cout << r0 + r2;`,
            `        int[] a = {${arr5.join(', ')}};\n        int k = ${rot};\n        int r0 = a[(0 - k + 5) % 5];\n        int r2 = a[(2 - k + 5) % 5];\n        System.out.println(r0 + r2);`
          ),
          answer: String(ans),
          hints: [
            `Rotating right by ${rot} shifts index (i - ${rot} + 5) % 5 to i.`,
            `r[0] = ${shifted[0]} and r[2] = ${shifted[2]}.`,
            `r[0] + r[2] = ${ans}.`,
          ],
          explanation: `Right rotation puts [${shifted.join(', ')}] in place, so indices 0 and 2 sum to ${ans}.`,
          explanationHinglish: `Right rotation ke baad array [${shifted.join(', ')}] banta hai, jisme index 0 aur 2 ka sum ${ans} hai.`,
        };
      }
      // Frequency max value
      const seq = [arr5[0], arr5[1], arr5[0], arr5[2], arr5[0], arr5[1]];
      const freq = new Map<number, number>();
      for (const v of seq) freq.set(v, (freq.get(v) || 0) + 1);
      let maxF = 0;
      for (const count of freq.values()) maxF = Math.max(maxF, count);
      return {
        title: `${topicName}: Max Frequency Count #${variantIdx + 1}`,
        prompt: 'What is the highest frequency printed?',
        code: wrapProgram(
          lang,
          `nums = [${seq.join(', ')}]\nfreq = {}\nfor x in nums:\n    freq[x] = freq.get(x, 0) + 1\nprint(max(freq.values()))`,
          `    int nums[] = {${seq.join(', ')}};\n    int best = 0;\n    for (int i = 0; i < 6; i++) {\n        int f = 0;\n        for (int j = 0; j < 6; j++) if (nums[j] == nums[i]) f++;\n        if (f > best) best = f;\n    }\n    cout << best;`,
          `        int[] nums = {${seq.join(', ')}};\n        HashMap<Integer, Integer> m = new HashMap<>();\n        int best = 0;\n        for (int x : nums) {\n            int f = m.getOrDefault(x, 0) + 1;\n            m.put(x, f);\n            best = Math.max(best, f);\n        }\n        System.out.println(best);`
        ),
        answer: String(maxF),
        hints: [
          `Count occurrences in [${seq.join(', ')}].`,
          `${arr5[0]} repeats multiple times.`,
          `Maximum frequency is ${maxF}.`,
        ],
        explanation: `Counting frequencies yields maximum occurrence count ${maxF}.`,
        explanationHinglish: `Sabhi values count karne par sabse zyada repeat hone wale element ki frequency ${maxF} aati hai.`,
      };
    }

    if (domain === 'recursion_sort_search') {
      const sorted = [...arr5].sort((x, y) => x - y);
      const target = sorted[1] + (seed % 2);
      let lo = 0;
      let hi = sorted.length;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (sorted[mid] >= target) hi = mid;
        else lo = mid + 1;
      }
      return {
        title: `${topicName}: Lower Bound Index Trace #${variantIdx + 1}`,
        prompt: 'What index does lower-bound binary search return?',
        code: wrapProgram(
          lang,
          `a = [${sorted.join(', ')}]\nx = ${target}\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1\nprint(lo)`,
          `    int a[] = {${sorted.join(', ')}};\n    int x = ${target}, lo = 0, hi = 5;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] >= x) hi = mid;\n        else lo = mid + 1;\n    }\n    cout << lo;`,
          `        int[] a = {${sorted.join(', ')}};\n        int x = ${target}, lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= x) hi = mid;\n            else lo = mid + 1;\n        }\n        System.out.println(lo);`
        ),
        answer: String(lo),
        hints: [
          `Find first index i in [${sorted.join(', ')}] where a[i] >= ${target}.`,
          'hi shrinks to mid whenever a[mid] >= target.',
          `Answer index is ${lo}.`,
        ],
        explanation: `Lower bound returns the leftmost index (${lo}) with value >= ${target}.`,
        explanationHinglish: `Sorted array me pehla index jahan value >= ${target} ho, woh index ${lo} hai.`,
      };
    }

    if (domain === 'dsa_advanced_aiml') {
      // Climbing stairs / weighted 1D DP trace OR dot product
      const steps = 4 + (seed % 4);
      const dp = [1, 1];
      for (let i = 2; i <= steps; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
      }
      const ans = topicId === 'aiml_math' ? a * c + b * k : dp[steps];
      if (topicId === 'aiml_math') {
        return {
          title: `${topicName}: Dot Product + Bias #${variantIdx + 1}`,
          prompt: 'Compute the linear neuron pre-activation integer output.',
          code: wrapProgram(
            lang,
            `x = [${a}, ${b}]\nw = [${c}, ${k}]\ndot = x[0]*w[0] + x[1]*w[1]\nprint(dot)`,
            `    int dot = ${a} * ${c} + ${b} * ${k};\n    cout << dot;`,
            `        int dot = ${a} * ${c} + ${b} * ${k};\n        System.out.println(dot);`
          ),
          answer: String(ans),
          hints: [
            `Multiply x[0]*w[0] = ${a * c}.`,
            `Multiply x[1]*w[1] = ${b * k}.`,
            `Sum gives ${ans}.`,
          ],
          explanation: `Dot product sums element-wise products: ${a}*${c} + ${b}*${k} = ${ans}.`,
          explanationHinglish: `Dot product dono vectors ke elements multiply karke add karta hai: ${a}*${c} + ${b}*${k} = ${ans}.`,
        };
      }
      return {
        title: `${topicName}: 1D DP / Sequence State #${variantIdx + 1}`,
        prompt: `Trace dp[${steps}] after running the bottom-up recurrence.`,
        code: wrapProgram(
          lang,
          `n = ${steps}\ndp = [1, 1] + [0] * (n - 1)\nfor i in range(2, n + 1):\n    dp[i] = dp[i - 1] + dp[i - 2]\nprint(dp[n])`,
          `    int n = ${steps};\n    vector<int> dp(n + 1, 1);\n    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];\n    cout << dp[n];`,
          `        int n = ${steps};\n        int[] dp = new int[n + 1];\n        dp[0] = 1; dp[1] = 1;\n        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];\n        System.out.println(dp[n]);`
        ),
        answer: String(ans),
        hints: [
          'dp[0]=1, dp[1]=1, dp[2]=2, dp[3]=3...',
          `Compute step-by-step up to dp[${steps}].`,
          `Result equals ${ans}.`,
        ],
        explanation: `Applying dp[i] = dp[i-1] + dp[i-2] from i=2 to ${steps} produces ${ans}.`,
        explanationHinglish: `Har state pichhle do states ka sum hai (\`dp[i] = dp[i-1] + dp[i-2]\`), to \`dp[${steps}]\` = ${ans}.`,
      };
    }

    // Modern / OOP Medium trace
    const filteredSum = arr5.filter((x) => x >= 3).reduce((acc, v) => acc + v * k, 0);
    return {
      title: `${topicName}: Filter-Transform Pipeline #${variantIdx + 1}`,
      prompt: 'Trace the final transformed sum printed.',
      code: wrapProgram(
        lang,
        `nums = [${arr5.join(', ')}]\nres = sum(x * ${k} for x in nums if x >= 3)\nprint(res)`,
        `    int nums[] = {${arr5.join(', ')}};\n    int res = 0;\n    for (int x : nums) if (x >= 3) res += x * ${k};\n    cout << res;`,
        `        int[] nums = {${arr5.join(', ')}};\n        int res = Arrays.stream(nums).filter(x -> x >= 3).map(x -> x * ${k}).sum();\n        System.out.println(res);`
      ),
      answer: String(filteredSum),
      hints: [
        `Keep only values >= 3 from [${arr5.join(', ')}].`,
        `Multiply each kept value by ${k}.`,
        `Total sum is ${filteredSum}.`,
      ],
      explanation: `Filtering elements >= 3 and scaling by ${k} sums to ${filteredSum}.`,
      explanationHinglish: `3 ya usse bade elements filter karke ${k} se multiply karke sum nikalne par ${filteredSum} milta hai.`,
    };
  }

  // -------------------- HARD TRACES --------------------
  if (subPattern === 0 && domain === 'dsa_advanced_aiml') {
    // Hard 0/1 Knapsack trace over 3 items & capacity cap
    const wts = [2 + (seed % 2), 3, 4];
    const vals = [a + 2, a + b + 4, a + c + 6];
    const cap = 5 + (seed % 3);
    const dp = new Array(cap + 1).fill(0);
    for (let i = 0; i < 3; i++) {
      for (let w = cap; w >= wts[i]; w--) {
        dp[w] = Math.max(dp[w], dp[w - wts[i]] + vals[i]);
      }
    }
    return {
      title: `${topicName}: 0/1 Knapsack Optimal Value #${variantIdx + 1}`,
      prompt: `With capacity ${cap}, weights [${wts.join(', ')}], values [${vals.join(', ')}], what maximum value is printed?`,
      code: wrapProgram(
        lang,
        `wt = [${wts.join(', ')}]\nval = [${vals.join(', ')}]\nW = ${cap}\ndp = [0] * (W + 1)\nfor i in range(3):\n    for w in range(W, wt[i] - 1, -1):\n        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])\nprint(dp[W])`,
        `    int wt[] = {${wts.join(', ')}};\n    int val[] = {${vals.join(', ')}};\n    int W = ${cap};\n    vector<int> dp(W + 1, 0);\n    for (int i = 0; i < 3; i++)\n        for (int w = W; w >= wt[i]; w--)\n            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);\n    cout << dp[W];`,
        `        int[] wt = {${wts.join(', ')}};\n        int[] val = {${vals.join(', ')}};\n        int W = ${cap};\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < 3; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        System.out.println(dp[W]);`
      ),
      answer: String(dp[cap]),
      hints: [
        'Each item can be picked at most once (backward w loop).',
        `Check which combinations fit inside total weight <= ${cap}.`,
        `Maximum value is ${dp[cap]}.`,
      ],
      explanation: `0/1 Knapsack backward capacity transitions select best non-overlapping subset worth ${dp[cap]}.`,
      explanationHinglish: `Backward \`w\` loop har item ko sirf ek baar pick karne deta hai; capacity ${cap} me best total value ${dp[cap]} hai.`,
    };
  }

  if (subPattern === 0) {
    // Hard modular exponentiation / binary exponentiation trace
    const base = 2 + (seed % 4);
    const exp = 3 + (seed % 4);
    const mod = 1000;
    let res = 1;
    let cur = base % mod;
    let p = exp;
    while (p > 0) {
      if ((p & 1) === 1) res = (res * cur) % mod;
      cur = (cur * cur) % mod;
      p >>= 1;
    }
    return {
      title: `${topicName}: Binary Exponentiation Trace #${variantIdx + 1}`,
      prompt: `What does \`(${base}^${exp}) % ${mod}\` evaluate to via fast exponentiation?`,
      code: wrapProgram(
        lang,
        `res, cur, p, mod = 1, ${base}, ${exp}, ${mod}\nwhile p > 0:\n    if p & 1:\n        res = (res * cur) % mod\n    cur = (cur * cur) % mod\n    p >>= 1\nprint(res)`,
        `    long long res = 1, cur = ${base}, mod = ${mod};\n    int p = ${exp};\n    while (p > 0) {\n        if ((p & 1) == 1) res = (res * cur) % mod;\n        cur = (cur * cur) % mod;\n        p >>= 1;\n    }\n    cout << res;`,
        `        long res = 1, cur = ${base}, mod = ${mod};\n        int p = ${exp};\n        while (p > 0) {\n            if ((p & 1) == 1) res = (res * cur) % mod;\n            cur = (cur * cur) % mod;\n            p >>= 1;\n        }\n        System.out.println(res);`
      ),
      answer: String(res),
      hints: [
        'Square `cur` every step and halve `p` with `p >>= 1`.',
        'Multiply `res` only when lowest bit `(p & 1) == 1`.',
        `Result modulo ${mod} is ${res}.`,
      ],
      explanation: `Binary exponentiation computes (${base}^${exp}) % ${mod} = ${res} in O(log exp) multiplications.`,
      explanationHinglish: `Har bit par square karke \`p >>= 1\` karne se \`(${base}^${exp}) % ${mod} = ${res}\` sirf O(log exp) steps me milta hai.`,
    };
  }

  if (subPattern === 1) {
    // Monotonic stack Next Greater Count / surviving stack length
    const stack: number[] = [];
    for (const x of arr5) {
      while (stack.length && stack[stack.length - 1] < x) {
        stack.pop();
      }
      stack.push(x);
    }
    return {
      title: `${topicName}: Monotonic Stack Remaining Size #${variantIdx + 1}`,
      prompt: 'How many elements stay on the monotonic non-increasing stack at the end?',
      code: wrapProgram(
        lang,
        `nums = [${arr5.join(', ')}]\nst = []\nfor x in nums:\n    while st and st[-1] < x:\n        st.pop()\n    st.append(x)\nprint(len(st))`,
        `    int nums[] = {${arr5.join(', ')}};\n    vector<int> st;\n    for (int x : nums) {\n        while (!st.empty() && st.back() < x) st.pop_back();\n        st.push_back(x);\n    }\n    cout << st.size();`,
        `        int[] nums = {${arr5.join(', ')}};\n        ArrayDeque<Integer> st = new ArrayDeque<>();\n        for (int x : nums) {\n            while (!st.isEmpty() && st.peek() < x) st.pop();\n            st.push(x);\n        }\n        System.out.println(st.size());`
      ),
      answer: String(stack.length),
      hints: [
        'While top of stack < x, pop smaller elements before pushing x.',
        `Final stack holds [${stack.join(', ')}].`,
        `Stack size equals ${stack.length}.`,
      ],
      explanation: `Smaller left elements get popped when a larger value arrives, leaving ${stack.length} elements.`,
      explanationHinglish: `Jab bada element aata hai tab chhote tops pop ho jaate hain; end me stack par ${stack.length} elements bachte hain.`,
    };
  }

  if (subPattern === 2) {
    // Prefix-sum subarray equals K count
    const signed = [arr5[0], -arr5[1], arr5[1], arr5[2], arr5[0]];
    const targetSum = arr5[0];
    let pref = 0;
    let count = 0;
    const map = new Map<number, number>([[0, 1]]);
    for (const x of signed) {
      pref += x;
      count += map.get(pref - targetSum) || 0;
      map.set(pref, (map.get(pref) || 0) + 1);
    }
    return {
      title: `${topicName}: Prefix Sum Subarray Count #${variantIdx + 1}`,
      prompt: `How many contiguous subarrays sum to target ${targetSum}?`,
      code: wrapProgram(
        lang,
        `nums = [${signed.join(', ')}]\nT = ${targetSum}\npref = ans = 0\ncnt = {0: 1}\nfor x in nums:\n    pref += x\n    ans += cnt.get(pref - T, 0)\n    cnt[pref] = cnt.get(pref, 0) + 1\nprint(ans)`,
        `    int nums[] = {${signed.join(', ')}};\n    int T = ${targetSum}, ans = 0;\n    for (int i = 0; i < 5; i++) {\n        int s = 0;\n        for (int j = i; j < 5; j++) { s += nums[j]; if (s == T) ans++; }\n    }\n    cout << ans;`,
        `        int[] nums = {${signed.join(', ')}};\n        int T = ${targetSum}, pref = 0, ans = 0;\n        HashMap<Integer, Integer> cnt = new HashMap<>();\n        cnt.put(0, 1);\n        for (int x : nums) {\n            pref += x;\n            ans += cnt.getOrDefault(pref - T, 0);\n            cnt.put(pref, cnt.getOrDefault(pref, 0) + 1);\n        }\n        System.out.println(ans);`
      ),
      answer: String(count),
      hints: [
        `Track running prefix sum and check how often (pref - ${targetSum}) appeared earlier.`,
        'Remember seeded `cnt[0] = 1` for subarrays starting at index 0.',
        `Total matching subarrays = ${count}.`,
      ],
      explanation: `Prefix-sum lookup counts ${count} contiguous subarrays summing to ${targetSum} (including negative cancellations).`,
      explanationHinglish: `Negative cancellation hone ke bawajood \`cnt[pref - T]\` har valid subarray ko O(N) me pakadta hai — total ${count}.`,
    };
  }

  // Hard subPattern 3: Sliding Window Max Sum vs Kadane Max
  let curr = -999;
  let best = -999;
  const kadaneArr = [arr5[0], -(arr5[1] + 2), arr5[2] + 3, -1, arr5[3] + 2];
  for (const x of kadaneArr) {
    curr = Math.max(x, curr + x);
    best = Math.max(best, curr);
  }
  return {
    title: `${topicName}: Edge-Case Kadane Scan #${variantIdx + 1}`,
    prompt: 'What maximum contiguous subarray sum is printed?',
    code: wrapProgram(
      lang,
      `a = [${kadaneArr.join(', ')}]\ncurr = best = a[0]\nfor x in a[1:]:\n    curr = max(x, curr + x)\n    best = max(best, curr)\nprint(best)`,
      `    int a[] = {${kadaneArr.join(', ')}};\n    int curr = a[0], best = a[0];\n    for (int i = 1; i < 5; i++) {\n        curr = max(a[i], curr + a[i]);\n        best = max(best, curr);\n    }\n    cout << best;`,
      `        int[] a = {${kadaneArr.join(', ')}};\n        int curr = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            curr = Math.max(a[i], curr + a[i]);\n            best = Math.max(best, curr);\n        }\n        System.out.println(best);`
    ),
    answer: String(best),
    hints: [
      'Reset `curr` whenever extending the previous sum drops below starting fresh at `a[i]`.',
      `Track global peak across [${kadaneArr.join(', ')}].`,
      `Maximum subarray sum is ${best}.`,
    ],
    explanation: `Kadane picks the strongest non-empty segment across negative dips, giving ${best}.`,
    explanationHinglish: `Negative numbers ke baad naya segment shuru karna jab faydemand ho tab Kadane reset karta hai — maximum ${best}.`,
  };
}

function shuffleDeterministic<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = seededOffset(seedStr) + 17;
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deterministically expands every one of the 96 curriculum topics across Python, C++, and Java
 * to AT LEAST 162 challenges (>= 55 Easy, >= 55 Medium, >= 52 Hard), preserving all curated problems first.
 */
export function expandTopicChallengeBank(existing: Challenge[]): Challenge[] {
  const usedIds = new Set(existing.map((c) => c.id));
  const result = [...existing];

  for (const topicMeta of CURRICULUM_TOPICS) {
    const lang = topicMeta.language;
    const topicId = topicMeta.id;
    const level: Level = topicMeta.level;
    const domain = resolveTopicDomainKey(topicId);

    const existingTopic = existing.filter(
      (c) => c.status === 'published' && c.language === lang && c.level === level && c.topic === topicId
    );

    const counts: Record<Difficulty, number> = {
      easy: existingTopic.filter((c) => c.difficulty === 'easy').length,
      medium: existingTopic.filter((c) => c.difficulty === 'medium').length,
      hard: existingTopic.filter((c) => c.difficulty === 'hard').length,
    };

    let nextOrder =
      existingTopic.reduce((maxOrd, c) => Math.max(maxOrd, c.order), 0) + 1;

    const pushUnique = (ch: Challenge) => {
      if (usedIds.has(ch.id)) return;
      usedIds.add(ch.id);
      result.push(ch);
      counts[ch.difficulty]++;
    };

    const conceptPack: ConceptSpec[] = DOMAIN_CONCEPTS[domain] || DOMAIN_CONCEPTS.dsa_advanced_aiml;
    const fillPack =
      topicMeta.category === 'dsa' || level === 'advanced' || level === 'expert'
        ? LANGUAGE_FILL_BLANKS[lang].dsa
        : LANGUAGE_FILL_BLANKS[lang].foundation;
    const arrangePack = LANGUAGE_ARRANGE_TEMPLATES[lang];

    // 1. Add topic-contextualized Concept Checks (Easy / Medium / Hard)
    conceptPack.forEach((spec, cIdx) => {
      const id = `exp-${lang}-${topicId}-c-${cIdx + 1}`;
      pushUnique({
        id,
        language: lang,
        level,
        topic: topicId,
        type: 'quiz',
        title: `${topicMeta.name}: ${spec.title}`,
        prompt: spec.prompt,
        difficulty: spec.diff,
        status: 'published',
        order: nextOrder++,
        options: spec.options,
        answer: spec.answer,
        hints: [
          `Focus on ${topicMeta.name} rules (${topicMeta.tagline}).`,
          spec.exp.split(',')[0].trim() + '.',
          `Apply standard ${lang.toUpperCase()} semantics carefully.`,
        ],
        explanation: spec.exp,
        explanationHinglish: spec.hing,
      });
    });

    // 2. Add Fill-in-the-Blank & Arrange Lines drills
    fillPack.forEach((fb, fIdx) => {
      const id = `exp-${lang}-${topicId}-fb-${fIdx + 1}`;
      pushUnique({
        id,
        language: lang,
        level,
        topic: topicId,
        type: 'fill_blank',
        title: `${topicMeta.name}: ${fb.title}`,
        prompt: fb.prompt,
        difficulty: fb.diff,
        status: 'published',
        order: nextOrder++,
        code: fb.code,
        tokens: fb.tokens,
        answer: fb.answer,
        hints: [
          `Check ${fb.answer.length} missing token slot(s).`,
          `Recall ${topicMeta.name} syntax patterns.`,
          fb.exp,
        ],
        explanation: fb.exp,
        explanationHinglish: fb.hing,
      });
    });

    arrangePack.forEach((al, aIdx) => {
      const id = `exp-${lang}-${topicId}-al-${aIdx + 1}`;
      pushUnique({
        id,
        language: lang,
        level,
        topic: topicId,
        type: 'arrange_lines',
        title: `${topicMeta.name}: ${al.title}`,
        prompt: al.prompt,
        difficulty: al.diff,
        status: 'published',
        order: nextOrder++,
        lines: shuffleDeterministic(al.ordered, id),
        answer: al.ordered,
        hints: [
          'Start with initialization/header lines before loops or prints.',
          'Respect indentation and closing braces cleanly.',
          al.exp,
        ],
        explanation: al.exp,
        explanationHinglish: al.hing,
      });
    });

    // 3. Add Verified Coding & Bug Hunt tasks (Medium & Hard)
    VERIFIED_CODING_TEMPLATES.forEach((ct, tIdx) => {
      const id = `exp-${lang}-${topicId}-code-${tIdx + 1}`;
      pushUnique({
        id,
        language: lang,
        level,
        topic: topicId,
        type: ct.kind,
        title: `${topicMeta.name}: ${ct.title}`,
        prompt: ct.prompt,
        difficulty: ct.diff,
        status: 'published',
        order: nextOrder++,
        starterCode: ct.starter[lang],
        solutionCode: ct.solution[lang],
        testCases: ct.testCases,
        hints: [
          'Read stdin carefully using standard input helpers.',
          'Check edge cases like negative values, 0, or empty ranges.',
          ct.exp,
        ],
        explanation: ct.exp,
        explanationHinglish: ct.hing,
      });
    });

    // 4. Fill each tier deterministically with verified topic-aligned traces up to balanced minimums!
    const targets: [Difficulty, number][] = [
      ['easy', MIN_EASY_PER_TOPIC],
      ['medium', MIN_MEDIUM_PER_TOPIC],
      ['hard', MIN_HARD_PER_TOPIC],
    ];

    for (const [diff, targetCount] of targets) {
      let idx = 0;
      while (counts[diff] < targetCount) {
        const trace = buildTraceForTopic(lang, topicId, topicMeta.name, domain, diff, idx);
        const id = `exp-${lang}-${topicId}-${diff[0]}-${String(idx + 1).padStart(3, '0')}`;
        pushUnique({
          id,
          language: lang,
          level,
          topic: topicId,
          type: 'predict_output',
          title: trace.title,
          prompt: trace.prompt,
          difficulty: diff,
          status: 'published',
          order: nextOrder++,
          code: trace.code,
          answer: trace.answer,
          hints: trace.hints,
          explanation: trace.explanation,
          explanationHinglish: trace.explanationHinglish,
        });
        idx++;
      }
    }

    // Extra safety: guarantee total >= 162 even if custom balance skewed tiers
    let extraIdx = 0;
    while (counts.easy + counts.medium + counts.hard < MIN_TOTAL_PER_TOPIC) {
      const diff: Difficulty = extraIdx % 3 === 0 ? 'easy' : extraIdx % 3 === 1 ? 'medium' : 'hard';
      const trace = buildTraceForTopic(lang, topicId, topicMeta.name, domain, diff, 100 + extraIdx);
      const id = `exp-${lang}-${topicId}-x-${String(extraIdx + 1).padStart(3, '0')}`;
      pushUnique({
        id,
        language: lang,
        level,
        topic: topicId,
        type: 'predict_output',
        title: trace.title,
        prompt: trace.prompt,
        difficulty: diff,
        status: 'published',
        order: nextOrder++,
        code: trace.code,
        answer: trace.answer,
        hints: trace.hints,
        explanation: trace.explanation,
        explanationHinglish: trace.explanationHinglish,
      });
      extraIdx++;
    }
  }

  return result;
}
