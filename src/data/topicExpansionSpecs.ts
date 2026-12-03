import type { Difficulty, Language, TestCase } from '../types';

export interface ConceptSpec {
  diff: Difficulty;
  title: string;
  prompt: string;
  options: [string, string, string, string];
  answer: string;
  exp: string;
  hing: string;
}

export interface FillBlankSpec {
  diff: Difficulty;
  title: string;
  prompt: string;
  code: string;
  tokens: string[];
  answer: string[];
  exp: string;
  hing: string;
}

export interface ArrangeSpec {
  diff: Difficulty;
  title: string;
  prompt: string;
  ordered: string[];
  exp: string;
  hing: string;
}

export interface CodeTaskSpec {
  diff: Difficulty;
  kind: 'write_code' | 'bug_hunt';
  title: string;
  prompt: string;
  starter: Record<Language, string>;
  solution: Record<Language, string>;
  testCases: TestCase[];
  exp: string;
  hing: string;
}

/**
 * Shared placement concept drills organized by canonical topic group so EVERY one of the 96
 * curriculum topics receives domain-accurate Easy / Medium / Hard questions alongside parameterized
 * language-specific code traces and interactive coding tasks.
 */
export const DOMAIN_CONCEPTS: Record<string, ConceptSpec[]> = {
  syntax_vars: [
    {
      diff: 'easy',
      title: 'Identifier Naming Rule',
      prompt: 'Which rule applies cleanly across Python, C++, and Java variable names?',
      options: [
        'Must not start with a digit 0–9',
        'Must always be uppercase',
        'Spaces are allowed inside names',
        'Keywords can always be reused as names',
      ],
      answer: 'Must not start with a digit 0–9',
      exp: 'Identifiers can start with a letter or underscore, never with a digit or language keyword.',
      hing: 'Variable naam letter ya underscore se shuru ho sakta hai, digit (0-9) ya reserved keyword se kabhi nahi.',
    },
    {
      diff: 'easy',
      title: 'Variable Scope Basics',
      prompt: 'Where is a variable declared inside a function or block accessible?',
      options: [
        'Only within that enclosing function or block scope',
        'Across every file globally automatically',
        'Only before its declaration line',
        'Only inside the standard library',
      ],
      answer: 'Only within that enclosing function or block scope',
      exp: 'Local variables live only inside their declaring block/function scope.',
      hing: 'Local variable sirf usi block ya function ke andar accessible hota hai jahan use declare kiya gaya hai.',
    },
    {
      diff: 'medium',
      title: 'Shadowing Outer Variables',
      prompt: 'What happens if an inner scope declares a variable with the same name as an outer variable?',
      options: [
        'The inner declaration temporarily shadows the outer variable inside that scope',
        'The program deletes the outer variable forever',
        'Both variables merge into a tuple',
        'It always corrupts the heap',
      ],
      answer: 'The inner declaration temporarily shadows the outer variable inside that scope',
      exp: 'Name shadowing hides the outer binding within the inner block without altering the outer variable when the block exits.',
      hing: 'Inner scope me same naam ka variable outer variable ko temporary shadow karta hai, block khatam hone par outer waisa hi rehta hai.',
    },
    {
      diff: 'medium',
      title: 'Immutability vs Rebinding',
      prompt: 'Why should placement code mark true constants with `const` / `final` (or uppercase naming in Python)?',
      options: [
        'Prevents accidental reassignment bugs and communicates intent clearly',
        'Doubles CPU clock speed automatically',
        'Forces variables onto disk storage',
        'Disables all compiler warnings',
      ],
      answer: 'Prevents accidental reassignment bugs and communicates intent clearly',
      exp: 'Explicit constants prevent accidental state mutations and catch bugs early at compile or review time.',
      hing: 'Constants use karne se galti se value overwrite hone ke bugs rukte hain aur code readable banta hai.',
    },
    {
      diff: 'hard',
      title: 'Uninitialized Read Hazard',
      prompt: 'In statically typed languages like C++ and Java, reading an uninitialized local primitive inside a function leads to:',
      options: [
        'Indeterminate garbage (C++) or a compile-time error (Java)',
        'Automatic 0 assignment everywhere in C++ too',
        'Runtime floating-point rounding',
        'Instant garbage collection',
      ],
      answer: 'Indeterminate garbage (C++) or a compile-time error (Java)',
      exp: 'Java forbids reading unassigned local variables at compile time; C++ leaves automatic primitives with indeterminate bits (UB).',
      hing: 'Java uninitialized local read par compile error deta hai, jabki C++ me garbage value read hokar Undefined Behavior aa sakta hai.',
    },
    {
      diff: 'hard',
      title: 'Swap Without Temporary Overflow',
      prompt: 'Why can arithmetic swap `a = a + b; b = a - b; a = a - b;` fail in interviews compared to XOR or a temp variable?',
      options: [
        '`a + b` can signed-overflow 32-bit/64-bit integer bounds',
        'Subtraction works only on strings',
        'It allocates O(N) heap memory',
        'It runs in O(N log N) time',
      ],
      answer: '`a + b` can signed-overflow 32-bit/64-bit integer bounds',
      exp: 'Adding two large integers overflows fixed-width `int`; a simple temp variable swap is safe, faster, and clearer.',
      hing: '`a + b` karne par bade integers signed overflow kar sakte hain; isliye temp variable use karna zyada safe hai.',
    },
  ],

  types_ops_io: [
    {
      diff: 'easy',
      title: 'Integer Division Behavior',
      prompt: 'In C++ and Java, what does `7 / 2` evaluate to when both operands are `int`?',
      options: ['3', '3.5', '4', '0'],
      answer: '3',
      exp: 'Dividing two integers discards the fractional part cleanly (`7 / 2 == 3`).',
      hing: 'C++ aur Java me do `int` ko divide karne par fractional part hat jaata hai, isliye `7 / 2` equal `3` hota hai.',
    },
    {
      diff: 'easy',
      title: 'Logical Short-Circuiting',
      prompt: 'When evaluating `A && B` (or `A and B`) and `A` is false, what happens to `B`?',
      options: [
        '`B` is not evaluated at all (short-circuit)',
        '`B` always runs twice',
        '`B` throws a syntax error',
        'Both sides convert to strings',
      ],
      answer: '`B` is not evaluated at all (short-circuit)',
      exp: 'Logical AND short-circuits when the left side is falsy, which safely guards bounds checks like `i < n && arr[i] > 0`.',
      hing: 'Agar left condition false ho to `&&` / `and` right side evaluate hi nahi karta — bounds check guards ke liye ye bahut zaroori hai.',
    },
    {
      diff: 'medium',
      title: 'Avoiding 32-Bit Multiplication Overflow',
      prompt: 'If `int a = 100000, b = 100000;`, why is `long res = a * b;` still buggy in Java/C++?',
      options: [
        '`a * b` overflows in 32-bit `int` BEFORE widening to `long`',
        '`long` only stores decimals',
        'Multiplication takes O(N) time',
        'The compiler rejects `*` with `long`',
      ],
      answer: '`a * b` overflows in 32-bit `int` BEFORE widening to `long`',
      exp: 'Promote at least one operand first (`1L * a * b` or `1LL * a * b`) so multiplication executes in 64 bits.',
      hing: '`a * b` pehle 32-bit `int` me multiply hokar overflow karta hai; isliye `1L * a * b` ya `(long) a * b` likhna chahiye.',
    },
    {
      diff: 'medium',
      title: 'Floating-Point Equality Trap',
      prompt: 'Why does `0.1 + 0.2 == 0.3` often evaluate to `false` in IEEE-754 floating point?',
      options: [
        'Base-2 floating point cannot represent `0.1` and `0.2` exactly, leaving tiny rounding error',
        'The `+` operator ignores decimals',
        'IEEE-754 stores numbers in hexadecimal strings',
        'Double division happens twice',
      ],
      answer: 'Base-2 floating point cannot represent `0.1` and `0.2` exactly, leaving tiny rounding error',
      exp: 'Binary floating point has tiny representation error; compare with `abs(a - b) < 1e-9` instead of `==`.',
      hing: 'Binary float me `0.1` exact represent nahi hota, isliye direct `==` ki jagah `abs(a - b) < 1e-9` epsilon check use karo.',
    },
    {
      diff: 'hard',
      title: 'Negative Floor vs Truncate Division',
      prompt: 'How does Python `-7 // 2` differ from C++/Java `-7 / 2`?',
      options: [
        'Python floors toward -infinity (`-4`), whereas C++/Java truncate toward zero (`-3`)',
        'Python returns `-3`, C++/Java return `-4`',
        'Both raise ZeroDivisionError',
        'Both always return positive `3`',
      ],
      answer: 'Python floors toward -infinity (`-4`), whereas C++/Java truncate toward zero (`-3`)',
      exp: 'Python `//` uses floor division (`-7 // 2 == -4`), while C++ and Java truncate toward 0 (`-7 / 2 == -3`).',
      hing: 'Python ka `//` negative infinity ki taraf floor karta hai (`-4`), jabki C++/Java zero ki taraf truncate karte hain (`-3`).',
    },
    {
      diff: 'hard',
      title: 'Operator Precedence: Bitwise & vs ==',
      prompt: 'Why is `if (n & 1 == 0)` a subtle bug in C++ and Java (and why parentheses `(n & 1) == 0` fix it)?',
      options: [
        '`==` has higher precedence than `&`, so it parses as `n & (1 == 0)`',
        '`&` executes before `()`',
        '`0` cannot be compared with `==`',
        'Bitwise `&` works only on floats',
      ],
      answer: '`==` has higher precedence than `&`, so it parses as `n & (1 == 0)`',
      exp: 'In C++, Java, and Python, comparison `==` binds tighter than bitwise `&`/`^`/`|`; always parenthesize `(n & 1) == 0`.',
      hing: '`==` ki precedence bitwise `&` se upar hoti hai, isliye hamesha `(n & 1) == 0` brackets me likhna chahiye.',
    },
  ],

  conditions_loops: [
    {
      diff: 'easy',
      title: 'break vs continue Behavior',
      prompt: 'What is the difference between `break` and `continue` inside a loop?',
      options: [
        '`break` exits the loop completely; `continue` skips to the next iteration',
        '`continue` exits the whole program',
        '`break` restarts the loop from i = 0',
        'Both do the exact same thing',
      ],
      answer: '`break` exits the loop completely; `continue` skips to the next iteration',
      exp: '`break` terminates the enclosing loop, while `continue` jumps immediately to the next loop step.',
      hing: '`break` poora loop khatam karta hai, jabki `continue` sirf current iteration skip karke agli iteration par chala jaata hai.',
    },
    {
      diff: 'easy',
      title: 'Loop Termination Guard',
      prompt: 'What causes an infinite `while` loop most commonly in placement coding?',
      options: [
        'Forgetting to update the loop condition variable inside a branch',
        'Using 0-based indexing',
        'Returning a boolean from a helper',
        'Using `i < n` instead of `i <= n - 1`',
      ],
      answer: 'Forgetting to update the loop condition variable inside a branch',
      exp: 'Every path through a `while` loop (especially before `continue`) must advance loop progress toward termination.',
      hing: '`while` loop me agar kisi `if` / `continue` path par condition variable update na ho, toh loop infinite chal jaata hai.',
    },
    {
      diff: 'medium',
      title: 'Nested Loop Time Complexity',
      prompt: 'If inner loop `j` runs from `i + 1` to `n - 1` inside outer loop `i` from `0` to `n - 1`, total iterations equal:',
      options: ['n * (n - 1) / 2 -> O(N^2)', 'n -> O(N)', 'log2(n) -> O(log N)', '2^n -> O(2^N)'],
      answer: 'n * (n - 1) / 2 -> O(N^2)',
      exp: 'Triangular pair scanning performs (n-1) + (n-2) + ... + 1 = n(n-1)/2 checks, which is O(N^2).',
      hing: '`j = i + 1` wale nested loop me total `n*(n-1)/2` steps hote hain, isliye time complexity `O(N^2)` rehti hai.',
    },
    {
      diff: 'medium',
      title: 'Switch Case Fallthrough',
      prompt: 'In classic C++ and Java `switch` blocks, forgetting `break;` after a matched `case` causes:',
      options: [
        'Execution to fall through and run subsequent `case` blocks too',
        'Instant compilation error',
        'An automatic return from main()',
        'Reverse iteration of cases',
      ],
      answer: 'Execution to fall through and run subsequent `case` blocks too',
      exp: 'Without `break` or `return`, execution falls straight into following switch cases until a `break` is hit.',
      hing: 'Classic `switch` me `break` bhoolne par matching case ke baad neeche ke cases bhi execute ho jaate hain (fallthrough).',
    },
    {
      diff: 'hard',
      title: 'Unsigned Reverse Loop Underflow Trap',
      prompt: 'Why is `for (size_t i = n - 1; i >= 0; i--)` an infinite loop in C++?',
      options: [
        '`size_t` is unsigned, so decrementing `0` wraps around to SIZE_MAX >= 0 forever',
        '`i--` increments `i` on unsigned integers',
        'C++ forbids decrementing in `for` loops',
        '`n - 1` is always float',
      ],
      answer: '`size_t` is unsigned, so decrementing `0` wraps around to SIZE_MAX >= 0 forever',
      exp: 'Unsigned types can never be negative; when `i == 0`, `i--` wraps to a huge positive integer so `i >= 0` stays true!',
      hing: 'Unsigned `size_t` kabhi negative nahi hota; `0` par `i--` wrap होकर max positive ban jaata hai aur `i >= 0` hamesha true rehta hai.',
    },
    {
      diff: 'hard',
      title: 'Amortized Linear While Inside For',
      prompt: 'When a sliding-window `while` loop inside `for (r = 0..n-1)` only increments `left` (`l++`) without resetting `l`, what is total complexity?',
      options: ['O(N) because `l` moves forward at most N times total', 'O(N^2) always', 'O(N^3)', 'O(log N)'],
      answer: 'O(N) because `l` moves forward at most N times total',
      exp: 'Each element is visited once by `r` and at most once by `l`, giving amortized O(N) runtime despite nested syntax.',
      hing: 'Agar `l` kabhi peeche reset na ho aur sirf aage badhe, toh total steps <= 2N rehte hain — yani amortized `O(N)`.',
    },
  ],

  strings_arrays: [
    {
      diff: 'easy',
      title: 'Zero-Based Boundary',
      prompt: 'For an array or string of length `N > 0`, what is the valid index range?',
      options: ['0 to N - 1', '1 to N', '0 to N', '-N to N'],
      answer: '0 to N - 1',
      exp: 'Arrays and strings use 0-based offsets, making `N - 1` the last valid element index.',
      hing: '0-based indexing ke karan length `N` ke valid indices `0` se `N - 1` tak hi hote hain.',
    },
    {
      diff: 'easy',
      title: 'O(1) Random Indexing',
      prompt: 'Why is accessing `arr[k]` in a contiguous array `O(1)`?',
      options: [
        'Memory address is computed directly as `base + k * sizeof(element)`',
        'The CPU binary-searches the array on every lookup',
        'Arrays store elements in a linked chain',
        'The OS caches every element separately',
      ],
      answer: 'Memory address is computed directly as `base + k * sizeof(element)`',
      exp: 'Contiguous layout lets pointer arithmetic jump directly to index `k` in constant time.',
      hing: 'Contiguous memory ki wajah se `base + k * element_size` se seedha address mil jaata hai — `O(1)`.',
    },
    {
      diff: 'medium',
      title: 'Repeated String Concatenation Cost',
      prompt: 'In Python and Java, what is the complexity of concatenating `N` characters one-by-one via `s += ch` inside a loop?',
      options: [
        'O(N^2) due to immutable string copying each step (use join / StringBuilder for O(N))',
        'O(1) always',
        'O(log N)',
        'O(sqrt(N))',
      ],
      answer: 'O(N^2) due to immutable string copying each step (use join / StringBuilder for O(N))',
      exp: 'Because Python `str` and Java `String` are immutable, repeated `+` reallocates 1+2+...+N characters; use `"".join` or `StringBuilder`.',
      hing: 'Immutable strings ko loop me `+` karne par har bar nayi copy banti hai (`O(N^2)`); Python me `"".join()` aur Java me `StringBuilder` use karo.',
    },
    {
      diff: 'medium',
      title: 'Prefix Sum Range Query',
      prompt: 'With prefix sum array `pref[0] = 0, pref[i+1] = pref[i] + a[i]`, the sum over inclusive `[L, R]` equals:',
      options: [
        '`pref[R + 1] - pref[L]` in O(1)',
        '`pref[R] - pref[L]`',
        '`pref[R + 1] + pref[L]`',
        '`a[R] - a[L]`',
      ],
      answer: '`pref[R + 1] - pref[L]` in O(1)',
      exp: '`pref[R + 1]` holds sum `[0..R]` and subtracting `pref[L]` (`[0..L-1]`) leaves `[L..R]` cleanly in O(1).',
      hing: '0-padded prefix array me `[L, R]` ka range sum seedha `pref[R + 1] - pref[L]` hota hai `O(1)` time me.',
    },
    {
      diff: 'hard',
      title: 'Shallow Copy Aliasing Bug',
      prompt: 'In `grid = [[0] * 3] * 3` (Python) or copying outer vector of references carelessly, editing `grid[0][1] = 9` causes:',
      options: [
        'All rows referencing the same inner list to update index `[1]` to `9`',
        'Only `grid[0][1]` changes cleanly',
        'Compile-time error',
        'The whole matrix zeroes out',
      ],
      answer: 'All rows referencing the same inner list to update index `[1]` to `9`',
      exp: 'Multiplying a nested list repeats the same inner object reference; build independent rows via `[[0] * 3 for _ in range(3)]`.',
      hing: '`[[0]*3]*3` ek hi inner list ki 3 references banata hai — ek row badalne par teeno badal jaati hain; list comprehension se alag rows banao.',
    },
    {
      diff: 'hard',
      title: 'In-Place Cyclic Rotation Complexity',
      prompt: 'How can you rotate an array of length `N` right by `K` steps in `O(N)` time and `O(1)` extra space?',
      options: [
        'Reverse whole array, reverse `[0..k-1]`, reverse `[k..n-1]` (`k %= n`)',
        'Pop and insert at index 0 inside a loop `K` times (`O(N*K)`)',
        'Allocate two helper matrices',
        'Sort the array twice',
      ],
      answer: 'Reverse whole array, reverse `[0..k-1]`, reverse `[k..n-1]` (`k %= n`)',
      exp: 'Three reversals rotate any array cleanly in-place with zero extra buffer allocation.',
      hing: 'Poora array reverse karo, phir first `k` elements aur baaki `n-k` elements reverse karo — bina extra memory ke `O(N)` rotation!',
    },
  ],

  collections_maps: [
    {
      diff: 'easy',
      title: 'Hash Set Uniqueness',
      prompt: 'What happens if you insert a duplicate key `"ai"` twice into a `set` / `HashSet` / `std::unordered_set`?',
      options: [
        'The size remains unchanged and duplicates are not stored',
        'The set throws an OutOfMemoryError',
        'Both copies are stored side by side',
        'All existing elements are sorted automatically',
      ],
      answer: 'The size remains unchanged and duplicates are not stored',
      exp: 'Sets maintain mathematical uniqueness and deduplicate repeated keys cleanly.',
      hing: 'Set me duplicate element dalne par duplicate store nahi hota aur size unchanged rehta hai.',
    },
    {
      diff: 'easy',
      title: 'Average Lookup Complexity',
      prompt: 'What is the average time complexity of `contains` / lookup in a Hash Table (`dict`, `unordered_map`, `HashMap`)?',
      options: ['O(1) average', 'O(N) always', 'O(N log N)', 'O(N^2)'],
      answer: 'O(1) average',
      exp: 'Hashing maps keys directly to bucket slots, giving O(1) expected lookup under low load factor.',
      hing: 'Hash function ki madad se key seedha bucket index par map hoti hai, isliye lookup average me `O(1)` hota hai.',
    },
    {
      diff: 'medium',
      title: 'Ordered vs Hash Map Comparison',
      prompt: 'When should you prefer an ordered tree map (`std::map` / Java `TreeMap`) over a hash map?',
      options: [
        'When you need keys sorted or fast floor/ceiling/range queries in O(log N)',
        'When you only need unordered O(1) lookups',
        'When keys are never compared',
        'When memory usage must be zero',
      ],
      answer: 'When you need keys sorted or fast floor/ceiling/range queries in O(log N)',
      exp: 'Balanced BST maps preserve sorted key order and guarantee worst-case O(log N) bounds/range queries.',
      hing: 'Jab keys sorted chahiye ya `lower_bound`/`ceiling` jaise range queries karni hon tab Red-Black Tree map (`O(log N)`) best hota hai.',
    },
    {
      diff: 'medium',
      title: 'Priority Queue / Min-Heap Use Case',
      prompt: 'To efficiently find the K largest elements in a huge stream of N numbers, maintain a:',
      options: [
        'Min-heap of size K in O(N log K) time and O(K) space',
        'Bubble sort after every single element',
        'Stack of size N',
        'HashSet sorted by insertion order',
      ],
      answer: 'Min-heap of size K in O(N log K) time and O(K) space',
      exp: 'Keeping a min-heap of size K pops the smallest candidate whenever size exceeds K, leaving the top K in O(N log K).',
      hing: 'Size `K` ka min-heap rakho: jab bhi size > K ho root (smallest) pop karo — end me top-K bachte hain `O(N log K)` me.',
    },
    {
      diff: 'hard',
      title: 'HashMap Mutable Key / equals-hashCode Contract',
      prompt: 'If two custom objects have `a.equals(b) == true` in Java (or custom `==` in Python) but return different hash codes, inserting both in a HashMap:',
      options: [
        'Breaks lookup because they land in different hash buckets (`contract violation`)',
        'Speeds up resizing to O(1)',
        'Automatically sorts buckets alphabetically',
        'Converts the map into a min-heap',
      ],
      answer: 'Breaks lookup because they land in different hash buckets (`contract violation`)',
      exp: 'Equal keys MUST return identical hash codes; mutable keys whose fields change while inside a map also become unreachable!',
      hing: 'Equal objects ka hashCode same hona zaroori hai, warna HashMap galat bucket me dhoondhta hai aur `get()` fail ho jaata hai.',
    },
    {
      diff: 'hard',
      title: 'Prefix Sum + HashMap Subarray Count',
      prompt: 'Why does finding subarrays with sum == `K` on arrays containing negative numbers require a HashMap instead of a pure two-pointer window?',
      options: [
        'Negative numbers break monotonicity of window sums, while checking `(pref - K)` in a HashMap handles negatives in O(N)',
        'HashMaps cannot store negative integers',
        'Two pointers only work on strings',
        'Negative numbers require O(2^N) backtracking',
      ],
      answer: 'Negative numbers break monotonicity of window sums, while checking `(pref - K)` in a HashMap handles negatives in O(N)',
      exp: 'With negatives, shrinking a sliding window can increase the sum; tracking `freq[pref - K]` solves it cleanly in O(N).',
      hing: 'Negative numbers par window sum monotonic nahi rehta, isliye `freq[currSum - K]` HashMap pattern use karke `O(N)` me solve hota hai.',
    },
  ],

  functions_oop_mem: [
    {
      diff: 'easy',
      title: 'Encapsulation Purpose',
      prompt: 'Why do classes keep fields `private` and expose validated `public` methods?',
      options: [
        'Protects internal object invariants and allows changing representation without breaking callers',
        'Prevents methods from accepting parameters',
        'Makes objects non-instantiable',
        'Eliminates the call stack',
      ],
      answer: 'Protects internal object invariants and allows changing representation without breaking callers',
      exp: 'Encapsulation hides raw state behind controlled methods so invariants stay intact.',
      hing: 'Encapsulation data ko private rakhkar valid methods ke through control karta hai taaki object state corrupt na ho.',
    },
    {
      diff: 'easy',
      title: 'Stack Frame Lifetimes',
      prompt: 'When a function returns normally, what happens to its local call-stack frame?',
      options: [
        'It is popped immediately in O(1) as control returns to the caller',
        'It waits permanently until OS reboot',
        'It moves into a separate network thread',
        'It stays alive forever in RAM',
      ],
      answer: 'It is popped immediately in O(1) as control returns to the caller',
      exp: 'Stack frames follow LIFO discipline and automatically unwind upon function return.',
      hing: 'Function return karte hi uska stack frame `O(1)` me pop aur cleanup ho jaata hai.',
    },
    {
      diff: 'medium',
      title: 'Runtime Polymorphism (Dynamic Dispatch)',
      prompt: 'Given `Parent ref = new Child()` (or C++ `virtual` via `Base*`), calling an overridden method runs:',
      options: [
        'The actual runtime object (`Child`) implementation',
        'Always the static compile-time `Parent` method cleanly ignoring `Child`',
        'Both methods simultaneously',
        'Neither unless `static` is added',
      ],
      answer: 'The actual runtime object (`Child`) implementation',
      exp: 'Dynamic dispatch looks up the overridden method on the true runtime class vtable.',
      hing: 'Runtime polymorphism me object jis actual subclass ka hai, vtable ke through usi ka overridden method run hota hai.',
    },
    {
      diff: 'medium',
      title: 'Static vs Instance Binding Trap',
      prompt: 'What happens if you declare a `static` method with the same signature in a subclass (Java/C++)?',
      options: [
        'Method hiding happens based on reference type — `static` methods are NOT dynamically dispatched',
        'Dynamic polymorphism executes the subclass method automatically',
        'The JVM throws OutOfMemoryError',
        'Static methods mutate `this`',
      ],
      answer: 'Method hiding happens based on reference type — `static` methods are NOT dynamically dispatched',
      exp: '`static` methods belong to the class, not an instance, so binding resolves statically using the declared type.',
      hing: '`static` method class se bind hota hai object se nahi — isliye override nahi balki method hiding hoti hai.',
    },
    {
      diff: 'hard',
      title: 'RAII / Resource Cleanup Guarantee',
      prompt: 'How do C++ RAII (`unique_ptr`, `lock_guard`), Python `with`, and Java `try-with-resources` solve resource leaks on exceptions?',
      options: [
        'They tie cleanup deterministically to scope exit, running even if an exception is thrown',
        'They disable exception handling completely',
        'They rely solely on OS process termination',
        'They double memory allocation before exit',
      ],
      answer: 'They tie cleanup deterministically to scope exit, running even if an exception is thrown',
      exp: 'Deterministic cleanup on scope exit prevents leaked file handles, sockets, and deadlocked mutexes even under throws.',
      hing: 'RAII / `with` / `try-with-resources` scope se bahar jaate hi resource automatically close karte hain — chahe exception aaye ya na aaye.',
    },
    {
      diff: 'hard',
      title: 'C++ Object Slicing vs Smart Pointer Virtual Cleanup',
      prompt: 'Why should polymorphic base classes in C++ declare a `virtual ~Base()` destructor?',
      options: [
        'Deleting a Derived object via `Base*` otherwise skips `~Derived()` and causes Undefined Behavior / leaks',
        'Constructors cannot exist without virtual destructors',
        'It makes `unique_ptr` run in O(N)',
        'It disables copy elision',
      ],
      answer: 'Deleting a Derived object via `Base*` otherwise skips `~Derived()` and causes Undefined Behavior / leaks',
      exp: 'A virtual base destructor ensures full derived-to-base destruction order when deleting through a base pointer.',
      hing: 'Agar `Base*` se `Derived` delete karein aur `~Base()` virtual na ho to `~Derived()` call hi nahi hota — memory leak/UB hota hai.',
    },
  ],

  recursion_sort_search: [
    {
      diff: 'easy',
      title: 'Mandatory Recursion Base Case',
      prompt: 'What happens if a recursive function calls itself without a reachable terminating base case?',
      options: [
        'StackOverflow / RecursionError once call stack capacity exhausts',
        'It stops automatically after 10 calls returning 0',
        'It converts itself into binary search',
        'It runs faster than iteration',
      ],
      answer: 'StackOverflow / RecursionError once call stack capacity exhausts',
      exp: 'Each call pushes a frame; without a reachable base case the call stack overflows.',
      hing: 'Reachable base case ke bina recursive calls rukti nahi aur call stack bhar kar StackOverflow / RecursionError aa jaata hai.',
    },
    {
      diff: 'easy',
      title: 'Binary Search Precondition',
      prompt: 'What condition MUST hold before applying classic binary search on an array of values?',
      options: [
        'The array (or predicate search space) must be monotonically sorted',
        'All elements must be prime numbers',
        'Array length must be a power of 2',
        'Elements must all be distinct positive ints',
      ],
      answer: 'The array (or predicate search space) must be monotonically sorted',
      exp: 'Binary search relies on monotonic ordering to safely discard half the search space every step.',
      hing: 'Binary search tabhi kaam karta hai jab data ya answer predicate monotonic sorted order me ho.',
    },
    {
      diff: 'medium',
      title: 'Safe Midpoint Calculation',
      prompt: 'In C++ and Java, why do experienced candidates write `int mid = lo + (hi - lo) / 2;` instead of `(lo + hi) / 2`?',
      options: [
        'Prevents signed 32-bit `int` overflow when `lo + hi` exceeds `INT_MAX`',
        'Makes binary search run in O(1)',
        'Avoids sorting the input first',
        'Converts `mid` to floating point',
      ],
      answer: 'Prevents signed 32-bit `int` overflow when `lo + hi` exceeds `INT_MAX`',
      exp: 'Subtracting `hi - lo` stays within valid bounds before adding back to `lo`.',
      hing: '`lo + hi` 32-bit `INT_MAX` se overflow kar sakta hai; `lo + (hi - lo) / 2` hamesha safe rehta hai.',
    },
    {
      diff: 'medium',
      title: 'Stable Sort Meaning',
      prompt: 'What does it mean that Timsort (Python / Java `Arrays.sort(Object[])`) or `std::stable_sort` is stable?',
      options: [
        'Elements with equal sort keys keep their original relative order',
        'It never allocates extra memory',
        'It sorts integers in O(N) time',
        'It deletes duplicate keys',
      ],
      answer: 'Elements with equal sort keys keep their original relative order',
      exp: 'Stability preserves tie-break ordering from earlier passes (critical for multi-column sorting and interval algorithms).',
      hing: 'Stable sort equal keys wale elements ka pehle wala relative order preserve rakhta hai.',
    },
    {
      diff: 'hard',
      title: 'Binary Search on Answer Monotonicity',
      prompt: 'When applying Binary Search on Answer (like Koko Eating Bananas / Ship Capacity), what defines the predicate `can(mid)`?',
      options: [
        'A monotonic function changing cleanly from `[false...false, true...true]` across candidate values',
        'Random probability per step',
        'Checking only prime capacities',
        'Sorting elements twice per guess',
      ],
      answer: 'A monotonic function changing cleanly from `[false...false, true...true]` across candidate values',
      exp: 'Binary search works on any search range `[lo, hi]` where feasibility stays true for all values above the minimum threshold.',
      hing: 'Answer space par monotonic boolean predicate `FF...TTT` banta ho to `lo` par pehla valid minimum `O(N log Range)` me milta hai.',
    },
    {
      diff: 'hard',
      title: 'Strict Weak Ordering Comparator Bug',
      prompt: 'What happens in C++ `std::sort` or Java comparator if `cmp(a, a)` returns `true` (using `<=` instead of `<`)?',
      options: [
        'Violates strict weak ordering and can trigger crashes / IllegalArgumentException',
        'Makes equal items merge into one',
        'Speeds up sorting to O(N)',
        'Turns quicksort into radix sort',
      ],
      answer: 'Violates strict weak ordering and can trigger crashes / IllegalArgumentException',
      exp: 'Comparators must be irreflexive (`cmp(x, x)` must be `false`) and transitive, otherwise sort invariants fail fatally.',
      hing: 'Comparator me `<=` likhne se `cmp(a, a)` true ho jaata hai jo strict weak ordering tod kar runtime crash la sakta hai.',
    },
  ],

  dsa_advanced_aiml: [
    {
      diff: 'easy',
      title: 'LIFO Stack vs FIFO Queue',
      prompt: 'Which data structure gives O(1) push/pop on the same end (used for recursion, undo, and bracket matching)?',
      options: ['Stack (LIFO)', 'Queue (FIFO)', 'Min-Heap', 'Binary Search Tree'],
      answer: 'Stack (LIFO)',
      exp: 'A Stack serves Last-In-First-Out operations in O(1), matching nested function frames and balanced delimiters.',
      hing: 'Stack Last-In-First-Out (`O(1)`) kaam karta hai — brackets matching, DFS aur undo stack sab isi par chalte hain.',
    },
    {
      diff: 'easy',
      title: 'BFS Shortest Path Condition',
      prompt: 'When does Breadth-First Search (BFS) guarantee finding the shortest path from source to every node?',
      options: [
        'When all graph edges have equal (unweighted) cost',
        'When edges contain negative weights',
        'When the graph is completely disconnected',
        'Only on binary heaps',
      ],
      answer: 'When all graph edges have equal (unweighted) cost',
      exp: 'BFS explores nodes in non-decreasing hop distance, guaranteeing minimum hops when every edge costs 1.',
      hing: 'Unweighted (equal edge cost) graph me BFS layer-by-layer traverse karke guaranteed shortest path deta hai.',
    },
    {
      diff: 'medium',
      title: 'Monotonic Stack Amortization',
      prompt: 'Why is the "Next Greater Element" algorithm using a monotonic decreasing stack `O(N)` instead of `O(N^2)`?',
      options: [
        'Each element is pushed once and popped at most once (`<= 2N` total stack operations)',
        'Because the inner while loop breaks after 1 step always',
        'Because stacks run in parallel on GPUs',
        'Because input arrays are always sorted',
      ],
      answer: 'Each element is pushed once and popped at most once (`<= 2N` total stack operations)',
      exp: 'Amortized O(N) holds because an element once popped is never re-pushed.',
      hing: 'Har element poori run me sirf 1 baar push aur zyada se zyada 1 baar pop hota hai — total ops `<= 2N`, yani `O(N)`.',
    },
    {
      diff: 'medium',
      title: 'Two Requirements of Dynamic Programming',
      prompt: 'Which two properties justify applying Dynamic Programming instead of greedy or brute-force recursion?',
      options: [
        'Overlapping subproblems and optimal substructure',
        'Sorted input and O(1) memory',
        'Prime weights and bipartite edges',
        'Zero base cases and floating outputs',
      ],
      answer: 'Overlapping subproblems and optimal substructure',
      exp: 'DP caches repeated subproblem solutions whose optimal sub-answers combine into the global optimum.',
      hing: 'DP ke do pillar hain: Overlapping Subproblems (ek hi subproblem bar-bar aana) aur Optimal Substructure.',
    },
    {
      diff: 'hard',
      title: '0/1 vs Unbounded Knapsack Loop Direction',
      prompt: 'In space-optimized 1D `dp[w]`, why does 0/1 Knapsack loop capacity backwards (`w = W down to wt`) while Unbounded Knapsack loops forwards?',
      options: [
        'Backward iteration prevents reusing the current item multiple times in the same row; forward allows unlimited reuse',
        'Backward looping avoids negative weights automatically',
        'Forward looping cuts space from O(W) to O(1)',
        'Only backward loops compile in C++',
      ],
      answer: 'Backward iteration prevents reusing the current item multiple times in the same row; forward allows unlimited reuse',
      exp: 'Iterating `w` descending reads `dp[w - wt]` from the previous item generation (0/1), whereas ascending reads updated states from this item (unbounded).',
      hing: '1D DP me ulta loop (`W` se `wt`) lagane par current item sirf 1 baar use hota hai (0/1 Knapsack); seedha loop lagane par multiple baar reuse ho jaata hai (Unbounded).',
    },
    {
      diff: 'hard',
      title: 'Precision vs Recall & Bias-Variance Trade-off',
      prompt: 'In AI/ML placement rounds, when false negatives carry high cost (e.g., medical screening / fraud miss), which metric is prioritized alongside threshold tuning?',
      options: [
        'High Recall (minimizing False Negatives: TP / (TP + FN))',
        'Zero Training Loss via pure overfitting',
        'Raw Accuracy on 99:1 imbalanced data',
        'Increasing learning rate to 10.0',
      ],
      answer: 'High Recall (minimizing False Negatives: TP / (TP + FN))',
      exp: 'When missing true positives is costly, maximize Recall (`TP / (TP + FN)`) and evaluate PR-AUC instead of misleading accuracy.',
      hing: 'Jab positive case miss karna mehenga ho (high FN cost), tab Recall (`TP / (TP + FN)`) aur PR-AUC prioritize kiya jaata hai.',
    },
  ],

  modern_concurrency_async: [
    {
      diff: 'easy',
      title: 'Lambda Function Readability',
      prompt: 'Where are inline lambdas / anonymous functions most useful in coding interviews?',
      options: [
        'Custom sort keys, filter predicates, and short stream transforms',
        'Replacing class hierarchies completely',
        'Increasing stack depth safely',
        'Allocating kernel drivers',
      ],
      answer: 'Custom sort keys, filter predicates, and short stream transforms',
      exp: 'Short lambdas eliminate boilerplate helper classes when passing comparators or predicates.',
      hing: 'Custom sort comparators aur short filter/map predicates me inline lambdas code ko clean banate hain.',
    },
    {
      diff: 'easy',
      title: 'Race Condition Definition',
      prompt: 'What causes a data race between two threads updating a shared counter `count++`?',
      options: [
        '`count++` is read-modify-write (non-atomic), so concurrent reads overwrite each other without locks/atomics',
        'Integers cannot exceed 100 in threads',
        'Threads execute code backwards',
        'The CPU ignores `+` inside functions',
      ],
      answer: '`count++` is read-modify-write (non-atomic), so concurrent reads overwrite each other without locks/atomics',
      exp: 'Use a mutex (`lock_guard` / `synchronized` / `Lock`) or atomic primitive (`std::atomic` / `AtomicInteger`) for shared increments.',
      hing: '`count++` single atomic step nahi hai — read, add, write ke beech doosra thread ghus sakta hai, isliye mutex/synchronized ya atomic chahiye.',
    },
    {
      diff: 'medium',
      title: 'Generator / Stream Laziness',
      prompt: 'Why does a Python generator or Java `Stream` handle massive datasets with tiny memory?',
      options: [
        'Values are computed lazily on demand rather than materializing the entire collection in RAM',
        'They compress data using ZIP on every iteration',
        'They run strictly inside L1 CPU registers only',
        'They truncate lists at 100 elements',
      ],
      answer: 'Values are computed lazily on demand rather than materializing the entire collection in RAM',
      exp: 'Lazy pipelines hold O(1) element state at a time and short-circuit early on `limit` / `findFirst`.',
      hing: 'Lazy evaluation poora array RAM me load karne ke bajaye ek-ek element demand par generate karta hai.',
    },
    {
      diff: 'medium',
      title: 'Preventing Deadlocks',
      prompt: 'Two threads need Lock A and Lock B. Thread 1 acquires A->B while Thread 2 acquires B->A. How do you eliminate deadlock?',
      options: [
        'Enforce a consistent global lock acquisition order (both threads lock A before B)',
        'Remove all return statements',
        'Double sleep durations randomly',
        'Convert locks to strings',
      ],
      answer: 'Enforce a consistent global lock acquisition order (both threads lock A before B)',
      exp: 'Consistent lock ordering breaks the circular-wait Coffman condition, preventing deadlock cleanly.',
      hing: 'Dono threads hamesha fixed global order (pehle A phir B) me lock lein to circular wait toot jaata hai aur deadlock nahi hota.',
    },
    {
      diff: 'hard',
      title: 'Closure Late-Binding Gotcha',
      prompt: 'In Python, creating `[lambda: i for i in range(3)]` and calling all 3 functions outputs `2, 2, 2` because:',
      options: [
        'Closures capture variable binding `i` by reference, not its loop value unless bound via `lambda i=i: i`',
        'Python forbids lambdas inside list comprehensions',
        'range(3) counts backwards',
        'Lists only store the last lambda',
      ],
      answer: 'Closures capture variable binding `i` by reference, not its loop value unless bound via `lambda i=i: i`',
      exp: 'Default argument `i=i` (or effectively final loop copy in Java/by-value `[i]` capture in C++) snapshots each iteration value.',
      hing: 'Closure loop variable `i` ko reference se capture karti hai — loop khatam hone par `i=2` hota hai; `lambda i=i: i` se current value freeze hoti hai.',
    },
    {
      diff: 'hard',
      title: 'C++ std::move vs Java Virtual Threads / Python GIL',
      prompt: 'Which concurrency bottleneck stops multi-threaded pure Python CPU loops from scaling across CPU cores (unlike C++/Java threads)?',
      options: [
        'The Global Interpreter Lock (GIL) allows one thread to run Python bytecode at a time (use `multiprocessing` for CPU)',
        'Python lacks `threading` module',
        'CPUs refuse Python integers above 64',
        'Python threads can run only I/O in O(N^2)',
      ],
      answer: 'The Global Interpreter Lock (GIL) allows one thread to run Python bytecode at a time (use `multiprocessing` for CPU)',
      exp: 'In CPython, GIL serializes bytecode execution per process; use `multiprocessing` / C extensions for CPU work and threads/`asyncio` for I/O.',
      hing: 'CPython me GIL ke karan ek time par ek hi thread Python bytecode chalata hai — CPU-bound tasks ke liye `multiprocessing` use hota hai.',
    },
  ],
};

/**
 * Maps every curriculum topic ID across Python, C++, and Java cleanly to its conceptual pack.
 */
export function resolveTopicDomainKey(topicId: string): keyof typeof DOMAIN_CONCEPTS {
  switch (topicId) {
    case 'variables':
    case 'syntax':
      return 'syntax_vars';
    case 'types':
    case 'input_output':
    case 'operators':
    case 'bit_math':
    case 'file_io':
    case 'files':
    case 'modules':
      return 'types_ops_io';
    case 'conditions':
    case 'loops':
      return 'conditions_loops';
    case 'strings':
    case 'arrays':
    case 'lists':
    case 'tuples':
    case 'vectors':
    case 'arraylist':
      return 'strings_arrays';
    case 'sets':
    case 'dictionaries':
    case 'stl':
    case 'collections':
    case 'hashmap_hashset':
      return 'collections_maps';
    case 'functions':
    case 'methods':
    case 'references':
    case 'pointers':
    case 'structs':
    case 'classes':
    case 'classes_objects':
    case 'constructors':
    case 'oop':
    case 'inheritance':
    case 'interfaces':
    case 'generics':
    case 'templates':
    case 'memory_management':
    case 'smart_pointers':
    case 'jvm_memory':
    case 'exceptions':
    case 'records_sealed':
    case 'design_patterns':
    case 'context_managers':
    case 'metaclasses':
      return 'functions_oop_mem';
    case 'recursion':
    case 'sorting':
    case 'searching':
      return 'recursion_sort_search';
    case 'two_pointers':
    case 'stacks_queues':
    case 'graphs':
    case 'dynamic_programming':
    case 'aiml_math':
      return 'dsa_advanced_aiml';
    case 'comprehensions':
    case 'iterators':
    case 'generators':
    case 'decorators':
    case 'async':
    case 'concurrency':
    case 'move_semantics':
    case 'lambdas':
    case 'modern_cpp':
    case 'streams_lambdas':
    case 'multithreading':
      return 'modern_concurrency_async';
    default:
      return 'dsa_advanced_aiml';
  }
}

export const LANGUAGE_FILL_BLANKS: Record<Language, Record<string, FillBlankSpec[]>> = {
  python: {
    foundation: [
      {
        diff: 'easy',
        title: 'Formatted Output Template',
        prompt: 'Complete the Python f-string output statement.',
        code: 'name = "AI"\n___(f"Track: {___}")',
        tokens: ['print', 'name', 'echo', 'val'],
        answer: ['print', 'name'],
        exp: '`print(f"...")` formats variables directly inside curly braces.',
        hing: 'Python me `print(f"...")` se variable ki value seedha string ke andar format hoti hai.',
      },
      {
        diff: 'medium',
        title: 'Safe Dictionary Frequency Counter',
        prompt: 'Complete the O(1) frequency update without KeyError.',
        code: 'freq = {}\nfor ch in "abca":\n    freq[ch] = freq.___(ch, ___) + 1',
        tokens: ['get', '0', 'pop', '1'],
        answer: ['get', '0'],
        exp: '`freq.get(ch, 0)` safely defaults missing keys to `0`.',
        hing: '`freq.get(ch, 0)` missing key par KeyError ki jagah `0` return karta hai.',
      },
    ],
    dsa: [
      {
        diff: 'medium',
        title: 'Binary Search Midpoint & Narrowing',
        prompt: 'Complete standard lower-bound binary search.',
        code: 'lo, hi = 0, len(arr)\nwhile lo ___ hi:\n    mid = (lo + hi) ___ 2\n    if arr[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1',
        tokens: ['<', '//', '<=', '/'],
        answer: ['<', '//'],
        exp: 'Use `<` with upper bound `len(arr)` and integer floor `//` for lower_bound.',
        hing: 'Lower bound me `lo < hi` aur integer floor division `//` use karte hain.',
      },
      {
        diff: 'hard',
        title: 'Two-Pointer Shrink Loop',
        prompt: 'Complete the O(N) sliding window right-left advance.',
        code: 'l = curr = 0\nfor r, v in ___(nums):\n    curr += v\n    ___ curr > limit:\n        curr -= nums[l]\n        l += 1',
        tokens: ['enumerate', 'while', 'range', 'if'],
        answer: ['enumerate', 'while'],
        exp: '`enumerate` pairs index and value cleanly while `while` restores the invariant.',
        hing: '`enumerate` index aur value saath deta hai aur `while` loop window ko valid limit ke andar shrink karta hai.',
      },
    ],
  },
  cpp: {
    foundation: [
      {
        diff: 'easy',
        title: 'Fast C++ Stream Output',
        prompt: 'Complete the standard `cout` statement.',
        code: 'int x = 10;\nstd::___ ___ x << "\\n";',
        tokens: ['cout', '<<', 'cin', '>>'],
        answer: ['cout', '<<'],
        exp: '`std::cout << value` inserts values into the output stream.',
        hing: 'Output print karne ke liye `std::cout` ke saath insertion operator `<<` use hota hai.',
      },
      {
        diff: 'medium',
        title: 'Const Reference Vector Parameter',
        prompt: 'Avoid O(N) vector copying when reading elements.',
        code: 'int total(___ std::vector<int>___ v) {\n    return v.empty() ? 0 : v[0];\n}',
        tokens: ['const', '&', '*', 'void'],
        answer: ['const', '&'],
        exp: 'Passing by `const std::vector<int>&` avoids copying while guaranteeing immutability.',
        hing: '`const std::vector<int>&` lagane se poora vector copy nahi hota aur accidental edit bhi block rehta hai.',
      },
    ],
    dsa: [
      {
        diff: 'medium',
        title: 'STL Sort Descending Comparator',
        prompt: 'Sort integer vector in descending order.',
        code: 'std::___(v.begin(), v.___(), std::greater<int>());',
        tokens: ['sort', 'end', 'sorted', 'last'],
        answer: ['sort', 'end'],
        exp: '`std::sort(v.begin(), v.end(), comp)` sorts `[begin, end)` in O(N log N).',
        hing: '`std::sort` ko `v.begin()`, `v.end()` aur custom comparator `greater<int>()` dete hain.',
      },
      {
        diff: 'hard',
        title: 'Overflow-Safe Binary Search Mid',
        prompt: 'Compute midpoint safely in C++.',
        code: 'int mid = lo + (___ - ___) / 2;',
        tokens: ['hi', 'lo', 'n', 'mid'],
        answer: ['hi', 'lo'],
        exp: '`lo + (hi - lo) / 2` never overflows 32-bit `int`.',
        hing: '`lo + (hi - lo) / 2` se 32-bit `int` signed overflow nahi hota.',
      },
    ],
  },
  java: {
    foundation: [
      {
        diff: 'easy',
        title: 'Main Method & Print',
        prompt: 'Complete standard Java console output.',
        code: 'public class Main {\n    public static ___ main(String[] args) {\n        System.out.___("Ready");\n    }\n}',
        tokens: ['void', 'println', 'int', 'printLine'],
        answer: ['void', 'println'],
        exp: '`main` returns `void` and `System.out.println` writes to stdout.',
        hing: 'Java `main` ka return type `void` hota hai aur `System.out.println` line print karta hai.',
      },
      {
        diff: 'medium',
        title: 'Safe Java String Content Comparison',
        prompt: 'Compare String values safely without NullPointerException.',
        code: 'if ("YES".___(ans)) {\n    System.out.___(1);\n}',
        tokens: ['equals', 'println', '==', 'compare'],
        answer: ['equals', 'println'],
        exp: 'Calling `.equals()` on a non-null literal compares characters safely without NPE.',
        hing: 'Literal `"YES".equals(ans)` value compare karta hai aur agar `ans` null ho to NullPointerException se bhi bachaata hai.',
      },
    ],
    dsa: [
      {
        diff: 'medium',
        title: 'HashMap Safe Count Increment',
        prompt: 'Update integer key counts cleanly in Java.',
        code: 'HashMap<Integer, Integer> map = new HashMap<>();\nmap.___(x, map.___(x, 0) + 1);',
        tokens: ['put', 'getOrDefault', 'set', 'find'],
        answer: ['put', 'getOrDefault'],
        exp: '`map.put(k, map.getOrDefault(k, 0) + 1)` cleanly updates frequency counts.',
        hing: '`map.getOrDefault(x, 0) + 1` aur `map.put` Java me frequency map ka standard idiom hai.',
      },
      {
        diff: 'hard',
        title: 'Lambda Sort by 2D Array Start',
        prompt: 'Sort intervals `int[][] iv` cleanly by `a[0]` ascending.',
        code: 'Arrays.___(iv, (a, b) -> Integer.___(a[0], b[0]));',
        tokens: ['sort', 'compare', 'order', 'diff'],
        answer: ['sort', 'compare'],
        exp: '`Integer.compare(a[0], b[0])` avoids subtraction overflow compared to `a[0] - b[0]`.',
        hing: '`a[0] - b[0]` extreme negative values par overflow kar sakta hai, isliye `Integer.compare` safest hai.',
      },
    ],
  },
};

export const LANGUAGE_ARRANGE_TEMPLATES: Record<Language, ArrangeSpec[]> = {
  python: [
    {
      diff: 'easy',
      title: 'Linear Loop & Accumulate',
      prompt: 'Order lines to sum squares of `0..3` and print the result.',
      ordered: ['total = 0', 'for i in range(4):', '    total += i * i', 'print(total)'],
      exp: 'Initialize `total = 0`, iterate `0..3`, accumulate `i*i`, then print after loop finishes.',
      hing: 'Pehle `total = 0` set karo, loop me `i * i` add karo aur loop ke bahar print karo.',
    },
    {
      diff: 'medium',
      title: 'Sorted Frequency Lookup',
      prompt: 'Order lines to count character frequencies in `"aba"` safely.',
      ordered: ['counts = {}', 'for ch in "aba":', '    counts[ch] = counts.get(ch, 0) + 1', 'print(counts["a"])'],
      exp: 'Initialize an empty dict, update counts with `.get(ch, 0) + 1`, then query `"a"`.',
      hing: 'Khali dict banao, `.get(ch, 0) + 1` se count badhao, phir `"a"` print karo.',
    },
  ],
  cpp: [
    {
      diff: 'easy',
      title: 'C++ Accumulator Program',
      prompt: 'Order the lines into a valid C++ program summing 1..4.',
      ordered: ['#include <iostream>', 'int main() {', '    int s = 0;', '    for (int i = 1; i <= 4; i++) s += i;', '    std::cout << s;', '}'],
      exp: 'Headers come before `main()`, followed by loop accumulation and `std::cout`.',
      hing: 'Header sabse upar aata hai, uske baad `main()`, loop aur aakhir me `std::cout`.',
    },
    {
      diff: 'medium',
      title: 'Vector Sort & Min Print',
      prompt: 'Order lines to sort a C++ vector and print its minimum.',
      ordered: ['std::vector<int> a = {9, 3, 7};', 'std::sort(a.begin(), a.end());', 'int lowest = a[0];', 'std::cout << lowest;'],
      exp: 'Declare vector, sort full `[begin, end)` range, then read index `0`.',
      hing: 'Vector initialize karke `std::sort` karo aur `a[0]` minimum print karo.',
    },
  ],
  java: [
    {
      diff: 'easy',
      title: 'Java Main Sum Block',
      prompt: 'Order lines to compile and print sum `10 + 20`.',
      ordered: ['public class Main {', '    public static void main(String[] args) {', '        int sum = 10 + 20;', '        System.out.println(sum);', '    }', '}'],
      exp: 'Class encloses `main`, which computes `sum` and prints before closing braces.',
      hing: 'Class ke andar `main`, uske andar calculation aur print — closing braces end me.',
    },
    {
      diff: 'medium',
      title: 'ArrayList Max Tracking',
      prompt: 'Order lines to track the maximum inside a Java `ArrayList`.',
      ordered: ['ArrayList<Integer> list = new ArrayList<>();', 'list.add(4); list.add(9);', 'int best = list.get(0);', 'for (int x : list) best = Math.max(best, x);'],
      exp: 'Instantiate list, populate elements, initialize `best` from first element, then scan.',
      hing: 'List banao, values add karo, pehle item se `best` initialize karke loop me `Math.max` update karo.',
    },
  ],
};

/**
 * Verified local-runner-compatible coding & debugging tasks covering multiple placement families.
 * Tested across Python, C++ (cppLocalRunner), and Java (javaLocalRunner)!
 */
export const VERIFIED_CODING_TEMPLATES: CodeTaskSpec[] = [
  {
    diff: 'medium',
    kind: 'write_code',
    title: 'Sum of Array Elements',
    prompt: 'Read `n` followed by `n` integers. Print the total sum of all elements.',
    starter: {
      python: 'n = int(input())\narr = list(map(int, input().split()))\n# Print total sum\n',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    // Read n numbers and print sum\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Read n numbers and print sum\n    }\n}',
    },
    solution: {
      python: 'n = int(input())\narr = list(map(int, input().split()))\nprint(sum(arr[:n]))',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    long long s = 0;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        s += x;\n    }\n    cout << s;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long s = 0;\n        for (int i = 0; i < n; i++) {\n            s += sc.nextInt();\n        }\n        System.out.println(s);\n    }\n}',
    },
    testCases: [
      { input: '4\n2 5 8 10\n', expectedOutput: '25', label: 'Sample' },
      { input: '3\n-4 12 7\n', expectedOutput: '15', hidden: true, label: 'Hidden' },
    ],
    exp: 'Accumulate all `n` integers in a single O(N) pass using a wide integer sum.',
    hing: 'Single `O(N)` loop me saare `n` numbers ko accumulator variable me add karke print karo.',
  },
  {
    diff: 'medium',
    kind: 'write_code',
    title: 'Maximum Element in Array',
    prompt: 'Read `n` followed by `n` integers. Print the maximum value.',
    starter: {
      python: 'n = int(input())\narr = list(map(int, input().split()))\n# Print maximum\n',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    // Print maximum value\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Print maximum value\n    }\n}',
    },
    solution: {
      python: 'n = int(input())\narr = list(map(int, input().split()))\nbest = arr[0]\nfor x in arr[1:n]:\n    if x > best:\n        best = x\nprint(best)',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    int best;\n    cin >> best;\n    for (int i = 1; i < n; i++) {\n        int x;\n        cin >> x;\n        if (x > best) best = x;\n    }\n    cout << best;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int best = sc.nextInt();\n        for (int i = 1; i < n; i++) {\n            int x = sc.nextInt();\n            if (x > best) best = x;\n        }\n        System.out.println(best);\n    }\n}',
    },
    testCases: [
      { input: '5\n3 9 2 14 6\n', expectedOutput: '14', label: 'Sample' },
      { input: '3\n-9 -2 -7\n', expectedOutput: '-2', hidden: true, label: 'All Negative' },
    ],
    exp: 'Initialize `best` with the first element instead of `0` so negative-only arrays work cleanly.',
    hing: '`best` ko `0` se nahi balki pehle element se initialize karo taaki saare negative numbers hone par bhi sahi answer aaye.',
  },
  {
    diff: 'medium',
    kind: 'bug_hunt',
    title: 'Fix Missing Semicolon & Off-by-One Count',
    prompt: 'Read integer `n`. Print the sum `1 + 2 + ... + n`. Fix the starter bug.',
    starter: {
      python: 'n = int(input())\ns = 0\nfor i in range(1, n):\n    s += i\nprint(s)',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    int s = 0;\n    for (int i = 1; i < n; i++) {\n        s += i;\n    }\n    cout << s;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int s = 0;\n        for (int i = 1; i < n; i++) {\n            s += i;\n        }\n        System.out.println(s);\n    }\n}',
    },
    solution: {
      python: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s += i\nprint(s)',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    int s = 0;\n    for (int i = 1; i <= n; i++) {\n        s += i;\n    }\n    cout << s;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int s = 0;\n        for (int i = 1; i <= n; i++) {\n            s += i;\n        }\n        System.out.println(s);\n    }\n}',
    },
    testCases: [
      { input: '4\n', expectedOutput: '10', label: 'Sample' },
      { input: '6\n', expectedOutput: '21', hidden: true, label: 'Hidden' },
    ],
    exp: 'Inclusive upper bound requires `i <= n` (or `range(1, n + 1)` in Python), otherwise `n` is excluded.',
    hing: 'Inclusive sum `1..n` ke liye `i <= n` (ya Python me `range(1, n + 1)`) zaroori hai, warna `n` skip ho jaata hai.',
  },
  {
    diff: 'hard',
    kind: 'write_code',
    title: 'Kadane Maximum Subarray Sum',
    prompt: 'Read `n` followed by `n` integers (possibly negative). Print the maximum contiguous non-empty subarray sum.',
    starter: {
      python: 'n = int(input())\narr = list(map(int, input().split()))[:n]\n# Implement Kadane O(N)\n',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    // Implement Kadane O(N)\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Implement Kadane O(N)\n    }\n}',
    },
    solution: {
      python: 'n = int(input())\narr = list(map(int, input().split()))[:n]\ncurr = best = arr[0]\nfor x in arr[1:]:\n    curr = x if x > curr + x else curr + x\n    if curr > best:\n        best = curr\nprint(best)',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    int first;\n    cin >> first;\n    int curr = first;\n    int best = first;\n    for (int i = 1; i < n; i++) {\n        int x;\n        cin >> x;\n        if (curr + x > x) curr = curr + x;\n        else curr = x;\n        if (curr > best) best = curr;\n    }\n    cout << best;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int first = sc.nextInt();\n        int curr = first;\n        int best = first;\n        for (int i = 1; i < n; i++) {\n            int x = sc.nextInt();\n            curr = Math.max(x, curr + x);\n            best = Math.max(best, curr);\n        }\n        System.out.println(best);\n    }\n}',
    },
    testCases: [
      { input: '6\n-2 1 -3 4 -1 2\n', expectedOutput: '5', label: 'Sample' },
      { input: '4\n-5 -2 -8 -3\n', expectedOutput: '-2', hidden: true, label: 'All Negative' },
    ],
    exp: 'Kadane updates `curr = max(x, curr + x)` and `best = max(best, curr)` in O(N) time and O(1) space.',
    hing: 'Kadane algorithm har step par `curr = max(x, curr + x)` aur `best = max(best, curr)` track karta hai `O(N)` me.',
  },
  {
    diff: 'hard',
    kind: 'write_code',
    title: 'Count Divisible Pairs / Multiples',
    prompt: 'Read `n`, `k`, then `n` integers. Print how many elements are strictly positive and divisible by `k`.',
    starter: {
      python: 'n, k = map(int, input().split())\narr = list(map(int, input().split()))[:n]\n# Count positive multiples of k\n',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, k;\n    cin >> n >> k;\n    // Count positive multiples of k\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        // Count positive multiples of k\n    }\n}',
    },
    solution: {
      python: 'n, k = map(int, input().split())\narr = list(map(int, input().split()))[:n]\nprint(sum(1 for x in arr if x > 0 and x % k == 0))',
      cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, k;\n    cin >> n >> k;\n    int cnt = 0;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        if (x > 0 && x % k == 0) cnt++;\n    }\n    cout << cnt;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        int cnt = 0;\n        for (int i = 0; i < n; i++) {\n            int x = sc.nextInt();\n            if (x > 0 && x % k == 0) cnt++;\n        }\n        System.out.println(cnt);\n    }\n}',
    },
    testCases: [
      { input: '5 3\n0 3 -6 9 4\n', expectedOutput: '2', label: 'Sample' },
      { input: '4 2\n2 4 6 8\n', expectedOutput: '4', hidden: true, label: 'Hidden' },
    ],
    exp: 'Check `x > 0` before checking `x % k == 0` so zero and negatives are excluded accurately.',
    hing: '`x > 0` aur `x % k == 0` dono check karo taaki `0` aur negative multiples galti se count na hon.',
  },
  {
    diff: 'hard',
    kind: 'write_code',
    title: 'Binary Search Count <= Target',
    prompt: 'Read sorted length `n`, target `t`, then `n` sorted integers. Print the count of elements `<= t`.',
    starter: {
      python: 'n, t = map(int, input().split())\narr = list(map(int, input().split()))[:n]\n# Binary search upper bound count\n',
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n, t;\n    cin >> n >> t;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // Binary search count <= t\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int t = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        // Binary search count <= t\n    }\n}',
    },
    solution: {
      python: 'n, t = map(int, input().split())\narr = list(map(int, input().split()))[:n]\nlo, hi = 0, n\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if arr[mid] <= t:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)',
      cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n, t;\n    cin >> n >> t;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int lo = 0, hi = n;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] <= t) lo = mid + 1;\n        else hi = mid;\n    }\n    cout << lo;\n    return 0;\n}',
      java: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int t = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int lo = 0, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] <= t) lo = mid + 1;\n            else hi = mid;\n        }\n        System.out.println(lo);\n    }\n}',
    },
    testCases: [
      { input: '5 4\n1 2 4 4 7\n', expectedOutput: '4', label: 'Sample' },
      { input: '4 0\n1 3 5 7\n', expectedOutput: '0', hidden: true, label: 'None' },
    ],
    exp: 'Upper bound returns the first index where `a[i] > t`, which equals the count of elements `<= t`.',
    hing: 'Upper bound pehla index deta hai jahan `a[i] > t` ho — aur wahi index `<= t` wale elements ka total count hota hai.',
  },
];
