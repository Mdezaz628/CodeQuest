import type { GameType, Language, Level, TopicMeta } from '../types';

export const LEVELS_ORDER: Level[] = ['basic', 'intermediate', 'advanced', 'expert'];

export const LEVEL_META: Record<
  Level,
  { label: string; multiplier: number; accent: string; tagline: string }
> = {
  basic: {
    label: 'Foundation',
    multiplier: 1,
    accent: '#059669',
    tagline: 'Core syntax, control flow, arrays & strings',
  },
  intermediate: {
    label: 'Core Structures',
    multiplier: 1.5,
    accent: '#2563EB',
    tagline: 'Functions, pointers, collections & modular code',
  },
  advanced: {
    label: 'Placement DSA',
    multiplier: 2,
    accent: '#D97706',
    tagline: 'Two pointers, sliding window, binary search, trees, heaps & OOP',
  },
  expert: {
    label: 'Master & AI/ML',
    multiplier: 3,
    accent: '#BE123C',
    tagline: 'Graphs, DP, concurrency, modern idioms & ML math',
  },
};

export const GAME_TYPE_META: Record<
  GameType,
  { label: string; short: string; baseXp: number; runsCode: boolean; hint: string }
> = {
  quiz: {
    label: 'Concept Check',
    short: 'Quiz',
    baseXp: 5,
    runsCode: false,
    hint: 'Choose the right option',
  },
  predict_output: {
    label: 'Predict Output',
    short: 'Output',
    baseXp: 10,
    runsCode: false,
    hint: 'Trace the code output',
  },
  fill_blank: {
    label: 'Fill the Blank',
    short: 'Fill',
    baseXp: 10,
    runsCode: false,
    hint: 'Tap tokens into slots',
  },
  arrange_lines: {
    label: 'Arrange Lines',
    short: 'Arrange',
    baseXp: 15,
    runsCode: false,
    hint: 'Order the execution flow',
  },
  bug_hunt: {
    label: 'Bug Hunt',
    short: 'Debug',
    baseXp: 25,
    runsCode: true,
    hint: 'Fix the failing logic',
  },
  write_code: {
    label: 'Write Code',
    short: 'Code',
    baseXp: 40,
    runsCode: true,
    hint: 'Solve against hidden tests',
  },
};

export const LANGUAGE_META: Record<
  Language,
  { name: string; short: string; accent: string; softBg: string }
> = {
  python: {
    name: 'Python',
    short: 'Python',
    accent: '#2563EB',
    softBg: '#EFF6FF',
  },
  cpp: {
    name: 'C++',
    short: 'C++',
    accent: '#BE123C',
    softBg: '#FFF1F2',
  },
  java: {
    name: 'Java',
    short: 'Java',
    accent: '#EA580C',
    softBg: '#FFF7ED',
  },
};

export const CURRICULUM_TOPICS: TopicMeta[] = [
  // ================= PYTHON =================
  { id: 'variables', name: 'Variables', level: 'basic', language: 'python', tagline: 'Bindings, assignment & swapping', order: 1, category: 'core' },
  { id: 'types', name: 'Data Types', level: 'basic', language: 'python', tagline: 'int, float, bool, str & casting', order: 2, category: 'core' },
  { id: 'input_output', name: 'Input & Output', level: 'basic', language: 'python', tagline: 'print(), sep, end & f-strings', order: 3, category: 'core' },
  { id: 'operators', name: 'Operators', level: 'basic', language: 'python', tagline: 'Arithmetic, //, %, logic & precedence', order: 4, category: 'core' },
  { id: 'conditions', name: 'Conditions', level: 'basic', language: 'python', tagline: 'if / elif / else & short-circuiting', order: 5, category: 'core' },
  { id: 'loops', name: 'Loops', level: 'basic', language: 'python', tagline: 'for, range, while, break & continue', order: 6, category: 'core' },
  { id: 'strings', name: 'Strings', level: 'basic', language: 'python', tagline: 'Slicing, immutability & methods', order: 7, category: 'core' },

  { id: 'functions', name: 'Functions', level: 'intermediate', language: 'python', tagline: 'def, defaults, scope & lambdas', order: 8, category: 'core' },
  { id: 'lists', name: 'Lists', level: 'intermediate', language: 'python', tagline: 'Indexing, slices, aliasing & sorting', order: 9, category: 'core' },
  { id: 'tuples', name: 'Tuples', level: 'intermediate', language: 'python', tagline: 'Unpacking, immutability & zip()', order: 10, category: 'core' },
  { id: 'sets', name: 'Sets', level: 'intermediate', language: 'python', tagline: 'Uniqueness, union, intersection & diff', order: 11, category: 'core' },
  { id: 'dictionaries', name: 'Dictionaries', level: 'intermediate', language: 'python', tagline: 'Hash maps, .get(), frequency counting', order: 12, category: 'core' },
  { id: 'comprehensions', name: 'Comprehensions', level: 'intermediate', language: 'python', tagline: 'List, dict & set comprehensions', order: 13, category: 'core' },
  { id: 'files', name: 'Files & Streams', level: 'intermediate', language: 'python', tagline: 'with open(), StringIO & JSON', order: 14, category: 'core' },
  { id: 'exceptions', name: 'Exceptions', level: 'intermediate', language: 'python', tagline: 'try / except / else / finally', order: 15, category: 'core' },

  { id: 'oop', name: 'Object-Oriented', level: 'advanced', language: 'python', tagline: 'Classes, __init__, super() & inheritance', order: 16, category: 'core' },
  { id: 'iterators', name: 'Iterators', level: 'advanced', language: 'python', tagline: '__iter__, __next__ & StopIteration', order: 17, category: 'core' },
  { id: 'generators', name: 'Generators', level: 'advanced', language: 'python', tagline: 'yield, yield from & lazy streams', order: 18, category: 'core' },
  { id: 'decorators', name: 'Decorators', level: 'advanced', language: 'python', tagline: 'Closures, @wrappers & functools.wraps', order: 19, category: 'core' },
  { id: 'modules', name: 'Modules & Stdlib', level: 'advanced', language: 'python', tagline: 'collections, math & __main__', order: 20, category: 'core' },
  { id: 'recursion', name: 'Recursion & Backtracking', level: 'advanced', language: 'python', tagline: 'Base cases, call stack & subsets', order: 21, category: 'dsa' },
  { id: 'sorting', name: 'Sorting & Intervals', level: 'advanced', language: 'python', tagline: 'Timsort keys, merge & intervals', order: 22, category: 'dsa' },
  { id: 'searching', name: 'Binary Search', level: 'advanced', language: 'python', tagline: 'bisect, lower bound & answer space', order: 23, category: 'dsa' },
  { id: 'two_pointers', name: 'Arrays & Two Pointers', level: 'advanced', language: 'python', tagline: 'Prefix sums, sliding window & two sum', order: 24, category: 'dsa' },
  { id: 'stacks_queues', name: 'Stacks, Queues & Trees', level: 'advanced', language: 'python', tagline: 'Monotonic stack, deque & BST logic', order: 25, category: 'dsa' },

  { id: 'context_managers', name: 'Context Managers', level: 'expert', language: 'python', tagline: '__enter__ / __exit__ & contextlib', order: 26, category: 'core' },
  { id: 'async', name: 'Async & Await', level: 'expert', language: 'python', tagline: 'Event loops, coroutines & gather', order: 27, category: 'core' },
  { id: 'concurrency', name: 'Concurrency & GIL', level: 'expert', language: 'python', tagline: 'Threads, processes & queues', order: 28, category: 'core' },
  { id: 'metaclasses', name: 'Metaclasses', level: 'expert', language: 'python', tagline: 'type() & class creation hooks', order: 29, category: 'core' },
  { id: 'graphs', name: 'Graphs & Heaps', level: 'expert', language: 'python', tagline: 'BFS, DFS, shortest paths & heapq', order: 30, category: 'dsa' },
  { id: 'dynamic_programming', name: 'Dynamic Programming', level: 'expert', language: 'python', tagline: 'Memoization, tabulation & knapsack', order: 31, category: 'dsa' },
  { id: 'aiml_math', name: 'AI & ML Coding Math', level: 'expert', language: 'python', tagline: 'Vectors, cosine similarity, metrics & scaling', order: 32, category: 'aiml' },

  // ================= C++ =================
  { id: 'syntax', name: 'C++ Syntax', level: 'basic', language: 'cpp', tagline: 'main(), headers, scope & semicolons', order: 1, category: 'core' },
  { id: 'types', name: 'Types & Precision', level: 'basic', language: 'cpp', tagline: 'int, long long, double, auto & cast', order: 2, category: 'core' },
  { id: 'input_output', name: 'Streams I/O', level: 'basic', language: 'cpp', tagline: 'cin, cout, getline & formatting', order: 3, category: 'core' },
  { id: 'operators', name: 'Operators & Bits', level: 'basic', language: 'cpp', tagline: 'Division, ++i, bitwise shifts & logic', order: 4, category: 'core' },
  { id: 'conditions', name: 'Branching & Switch', level: 'basic', language: 'cpp', tagline: 'if/else, switch fallthrough & guards', order: 5, category: 'core' },
  { id: 'loops', name: 'Loops', level: 'basic', language: 'cpp', tagline: 'for, while, do-while & range-for', order: 6, category: 'core' },
  { id: 'arrays', name: 'Arrays & Matrices', level: 'basic', language: 'cpp', tagline: 'Bounds, decay & 2D indexing', order: 7, category: 'core' },
  { id: 'strings', name: 'std::string', level: 'basic', language: 'cpp', tagline: 'substr, find, npos & mutability', order: 8, category: 'core' },

  { id: 'functions', name: 'Functions & Overloads', level: 'intermediate', language: 'cpp', tagline: 'Signatures, static & pass-by-value', order: 9, category: 'core' },
  { id: 'references', name: 'References', level: 'intermediate', language: 'cpp', tagline: 'Aliases, const T& & in-place edits', order: 10, category: 'core' },
  { id: 'pointers', name: 'Pointers', level: 'intermediate', language: 'cpp', tagline: 'Addresses, dereference & nullptr', order: 11, category: 'core' },
  { id: 'structs', name: 'Structs', level: 'intermediate', language: 'cpp', tagline: 'Records, methods & bindings', order: 12, category: 'core' },
  { id: 'classes', name: 'Classes & RAII', level: 'intermediate', language: 'cpp', tagline: 'Constructors, destructors & access', order: 13, category: 'core' },
  { id: 'vectors', name: 'std::vector', level: 'intermediate', language: 'cpp', tagline: 'Capacity, reserve & dynamic arrays', order: 14, category: 'core' },
  { id: 'files', name: 'File & String Streams', level: 'intermediate', language: 'cpp', tagline: 'ifstream, ofstream & istringstream', order: 15, category: 'core' },

  { id: 'oop', name: 'Polymorphism & OOP', level: 'advanced', language: 'cpp', tagline: 'virtual, override & base destructors', order: 16, category: 'core' },
  { id: 'templates', name: 'Templates', level: 'advanced', language: 'cpp', tagline: 'Generic functions & type deduction', order: 17, category: 'core' },
  { id: 'stl', name: 'STL Containers', level: 'advanced', language: 'cpp', tagline: 'map, unordered_map, set & iterators', order: 18, category: 'dsa' },
  { id: 'memory_management', name: 'Memory Management', level: 'advanced', language: 'cpp', tagline: 'Stack vs heap, leaks & RAII', order: 19, category: 'core' },
  { id: 'smart_pointers', name: 'Smart Pointers', level: 'advanced', language: 'cpp', tagline: 'unique_ptr, shared_ptr & weak_ptr', order: 20, category: 'core' },
  { id: 'recursion', name: 'Recursion & Backtracking', level: 'advanced', language: 'cpp', tagline: 'Call stack, GCD & subsets', order: 21, category: 'dsa' },
  { id: 'sorting', name: 'Sorting & Comparators', level: 'advanced', language: 'cpp', tagline: 'std::sort, strict weak ordering & pairs', order: 22, category: 'dsa' },
  { id: 'searching', name: 'Binary Search & Bounds', level: 'advanced', language: 'cpp', tagline: 'lower_bound, upper_bound & mid safety', order: 23, category: 'dsa' },
  { id: 'two_pointers', name: 'Arrays & Sliding Window', level: 'advanced', language: 'cpp', tagline: 'Prefix sums, Kadane & two pointers', order: 24, category: 'dsa' },
  { id: 'stacks_queues', name: 'Stacks, Queues & Trees', level: 'advanced', language: 'cpp', tagline: 'Monotonic stack, deque & BST ops', order: 25, category: 'dsa' },

  { id: 'move_semantics', name: 'Move Semantics', level: 'expert', language: 'cpp', tagline: 'Rvalue refs &&, std::move & noexcept', order: 26, category: 'core' },
  { id: 'lambdas', name: 'Lambdas', level: 'expert', language: 'cpp', tagline: 'Captures [=], [&] & mutable', order: 27, category: 'core' },
  { id: 'concurrency', name: 'Concurrency', level: 'expert', language: 'cpp', tagline: 'thread, mutex, lock_guard & atomic', order: 28, category: 'core' },
  { id: 'modern_cpp', name: 'Modern C++17/20', level: 'expert', language: 'cpp', tagline: 'optional, constexpr & bindings', order: 29, category: 'core' },
  { id: 'graphs', name: 'Graphs & Heaps', level: 'expert', language: 'cpp', tagline: 'BFS, DFS, Dijkstra & priority_queue', order: 30, category: 'dsa' },
  { id: 'dynamic_programming', name: 'Dynamic Programming', level: 'expert', language: 'cpp', tagline: '1D/2D DP, knapsack & states', order: 31, category: 'dsa' },
  { id: 'aiml_math', name: 'DSA & Bit Manipulation', level: 'expert', language: 'cpp', tagline: 'XOR tricks, bitmasks & math fast-pow', order: 32, category: 'dsa' },

  // ================= JAVA =================
  { id: 'syntax', name: 'Java Syntax & JVM', level: 'basic', language: 'java', tagline: 'main(), class rules & bytecode basics', order: 1, category: 'core' },
  { id: 'types', name: 'Primitives & Casting', level: 'basic', language: 'java', tagline: 'int, long, double, boolean & widening', order: 2, category: 'core' },
  { id: 'input_output', name: 'Scanner & Output', level: 'basic', language: 'java', tagline: 'Scanner, System.out & printf', order: 3, category: 'core' },
  { id: 'operators', name: 'Operators & Bits', level: 'basic', language: 'java', tagline: 'Precedence, shifts & ternary', order: 4, category: 'core' },
  { id: 'conditions', name: 'Conditions & Switch', level: 'basic', language: 'java', tagline: 'if/else, switch expressions & guards', order: 5, category: 'core' },
  { id: 'loops', name: 'Loops', level: 'basic', language: 'java', tagline: 'for, while, enhanced for-each & break', order: 6, category: 'core' },
  { id: 'arrays', name: 'Arrays & Matrices', level: 'basic', language: 'java', tagline: 'arr.length, 2D arrays & bounds', order: 7, category: 'core' },
  { id: 'strings', name: 'String & StringBuilder', level: 'basic', language: 'java', tagline: 'String pool, .equals() & mutable builders', order: 8, category: 'core' },

  { id: 'methods', name: 'Methods & Overloading', level: 'intermediate', language: 'java', tagline: 'static methods, varargs & pass-by-value', order: 9, category: 'core' },
  { id: 'classes_objects', name: 'Classes & Encapsulation', level: 'intermediate', language: 'java', tagline: 'Getters, setters, static & this', order: 10, category: 'core' },
  { id: 'constructors', name: 'Constructors & Records', level: 'intermediate', language: 'java', tagline: 'Overloading, super() & immutable data', order: 11, category: 'core' },
  { id: 'inheritance', name: 'Inheritance & Polymorphism', level: 'intermediate', language: 'java', tagline: 'extends, @Override & dynamic dispatch', order: 12, category: 'core' },
  { id: 'interfaces', name: 'Abstract & Interfaces', level: 'intermediate', language: 'java', tagline: 'Contracts, default methods & multiple impl', order: 13, category: 'core' },
  { id: 'arraylist', name: 'ArrayList & Wrappers', level: 'intermediate', language: 'java', tagline: 'Integer autoboxing, List & sorting', order: 14, category: 'core' },
  { id: 'exceptions', name: 'Exceptions', level: 'intermediate', language: 'java', tagline: 'Checked vs unchecked & try-with-resources', order: 15, category: 'core' },

  { id: 'collections', name: 'Collections Framework', level: 'advanced', language: 'java', tagline: 'List, Queue, Deque & PriorityQueue', order: 16, category: 'dsa' },
  { id: 'hashmap_hashset', name: 'HashMap & HashSet', level: 'advanced', language: 'java', tagline: 'equals/hashCode contract & getOrDefault', order: 17, category: 'dsa' },
  { id: 'generics', name: 'Generics', level: 'advanced', language: 'java', tagline: 'Type parameters <T>, wildcards & erasure', order: 18, category: 'core' },
  { id: 'streams_lambdas', name: 'Streams & Lambdas', level: 'advanced', language: 'java', tagline: 'map, filter, reduce & functional interfaces', order: 19, category: 'core' },
  { id: 'recursion', name: 'Recursion & Backtracking', level: 'advanced', language: 'java', tagline: 'Base cases, call stack & permutations', order: 20, category: 'dsa' },
  { id: 'sorting', name: 'Sorting & Comparator', level: 'advanced', language: 'java', tagline: 'Arrays.sort, Comparable & lambda sort', order: 21, category: 'dsa' },
  { id: 'searching', name: 'Binary Search', level: 'advanced', language: 'java', tagline: 'Lower/upper bound & safe mid', order: 22, category: 'dsa' },
  { id: 'two_pointers', name: 'Arrays & Sliding Window', level: 'advanced', language: 'java', tagline: 'Prefix sums, Kadane & two-pointer scan', order: 23, category: 'dsa' },
  { id: 'stacks_queues', name: 'Stacks, ArrayDeque & Trees', level: 'advanced', language: 'java', tagline: 'Monotonic stack, BFS queue & BST logic', order: 24, category: 'dsa' },
  { id: 'file_io', name: 'BufferedReader & NIO', level: 'advanced', language: 'java', tagline: 'Fast I/O, StringTokenizer & Files', order: 25, category: 'core' },

  { id: 'multithreading', name: 'Threads & Concurrency', level: 'expert', language: 'java', tagline: 'Runnable, synchronized & ExecutorService', order: 26, category: 'core' },
  { id: 'jvm_memory', name: 'JVM Memory & GC', level: 'expert', language: 'java', tagline: 'Heap vs Stack, Metaspace & G1GC', order: 27, category: 'core' },
  { id: 'records_sealed', name: 'Modern Java 17/21', level: 'expert', language: 'java', tagline: 'record, sealed classes & pattern matching', order: 28, category: 'core' },
  { id: 'design_patterns', name: 'Design Patterns', level: 'expert', language: 'java', tagline: 'Singleton, Builder, Factory & Strategy', order: 29, category: 'core' },
  { id: 'graphs', name: 'Graphs & Heaps', level: 'expert', language: 'java', tagline: 'Adjacency lists, BFS/DFS & Dijkstra', order: 30, category: 'dsa' },
  { id: 'dynamic_programming', name: 'Dynamic Programming', level: 'expert', language: 'java', tagline: 'Memoization, tabulation & knapsack', order: 31, category: 'dsa' },
  { id: 'bit_math', name: 'Bit Manipulation & Math', level: 'expert', language: 'java', tagline: 'XOR tricks, bitmasks & modular fast-pow', order: 32, category: 'dsa' },
];

export function getTopicsFor(language: Language, level?: Level): TopicMeta[] {
  return CURRICULUM_TOPICS.filter(
    (t) => t.language === language && (!level || t.level === level)
  ).sort((a, b) => a.order - b.order);
}
