import type { InterviewQuestion } from '../types';

export const INTERVIEW_BANK: InterviewQuestion[] = [
  // ================= DSA & ALGORITHMS =================
  {
    id: 'int-dsa-01',
    category: 'dsa',
    difficulty: 'medium',
    roleTag: 'Placement DSA Round',
    question: 'Compare a Hash Map (unordered_map / dict) and a Balanced Binary Search Tree (std::map / TreeMap). When would you pick one over the other in an interview?',
    contextHint: 'Discuss average/worst lookup complexity, ordering, range queries, and hash collisions.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'O(1) average lookup in Hash Map', keywords: ['o(1)', 'constant', 'hash', 'average'], weight: 3 },
      { label: 'O(log N) guaranteed in Balanced BST', keywords: ['log n', 'logn', 'bst', 'red-black', 'avl', 'balanced', 'worst'], weight: 3 },
      { label: 'Sorted order & range queries in BST', keywords: ['sorted', 'order', 'range', 'lower_bound', 'prefix', 'inorder'], weight: 2 },
      { label: 'Hash collisions / O(N) worst case & extra memory', keywords: ['collision', 'o(n)', 'bucket', 'load factor', 'memory'], weight: 2 },
    ],
    modelAnswerEnglish:
      'A Hash Map gives O(1) average lookup/insert using hashing, though worst-case can degrade to O(N) on heavy hash collisions and keys are unordered. A Balanced BST (like std::map) guarantees O(log N) worst-case operations and keeps keys sorted, making it ideal for ordered iteration, floor/ceiling, or range queries (lower_bound).',
    modelAnswerHinglish:
      'Hash Map average O(1) time me lookup/insert deta hai lekin keys sorted nahi rehti aur collisions me worst case O(N) ja sakta hai. Balanced BST (std::map) worst case me bhi O(log N) guarantee karta hai aur sorted order + range queries (lower_bound) support karta hai.',
  },
  {
    id: 'int-dsa-02',
    category: 'dsa',
    difficulty: 'medium',
    roleTag: 'Placement DSA Round',
    question: 'Explain how Floyd’s Tortoise and Hare algorithm detects a cycle in a linked list and finds the cycle start node without extra space.',
    contextHint: 'Mention slow/fast pointer speeds, meeting point, and resetting one pointer to head.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Two pointers moving at 1x and 2x speed', keywords: ['slow', 'fast', 'two', '1', '2', 'step', 'double'], weight: 3 },
      { label: 'Collision proves cycle; null proves no cycle', keywords: ['meet', 'equal', 'same node', 'null', 'nullptr', 'none'], weight: 2 },
      { label: 'Reset one pointer to head and advance both by 1 to find cycle entry', keywords: ['head', 'reset', 'start', 'entry', 'same speed', 'one step'], weight: 3 },
      { label: 'O(N) time and O(1) extra space', keywords: ['o(n)', 'o(1)', 'constant space', 'no extra'], weight: 2 },
    ],
    modelAnswerEnglish:
      'Use a slow pointer (1 step) and fast pointer (2 steps). If fast reaches null, there is no cycle; if slow == fast, a cycle exists. To find the entry node, reset slow to head and move both slow and fast 1 step at a time—where they meet again is the cycle start, all in O(N) time and O(1) space.',
    modelAnswerHinglish:
      'Ek slow pointer (1 step) aur fast pointer (2 steps) chalao. Agar fast null par pahuche toh cycle nahi hai; agar dono mil jayein toh cycle pakka hai. Cycle ka start node nikalne ke liye slow ko wapas head par rakho aur dono ko 1-1 step chalao—jahan dubara milenge wahi entry node hoga, O(1) space me.',
  },
  {
    id: 'int-dsa-03',
    category: 'dsa',
    difficulty: 'medium',
    roleTag: 'Placement DSA Round',
    question: 'When does Sliding Window work for subarray problems, and when do you need Prefix Sum + HashMap instead?',
    contextHint: 'Think about negative numbers and monotonicity of window sum.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Sliding window needs monotonic property (e.g. non-negative values)', keywords: ['non-negative', 'positive', 'monotonic', 'shrink', 'expand'], weight: 3 },
      { label: 'Negative numbers break sliding window shrinking', keywords: ['negative', 'break', 'fail', 'decrease'], weight: 3 },
      { label: 'Prefix sum + HashMap handles arbitrary positives/negatives', keywords: ['prefix', 'hashmap', 'map', 'dict', 'cumulative', 'k'], weight: 3 },
      { label: 'O(N) time complexity', keywords: ['o(n)', 'linear'], weight: 1 },
    ],
    modelAnswerEnglish:
      'Two-pointer Sliding Window works in O(N) time / O(1) space when expanding grows the metric and shrinking decreases it (e.g., subarray sums with non-negative integers). If negative numbers are present, shrinking isn’t monotonic, so we use Prefix Sum + HashMap storing seen prefix counts in O(N) time and O(N) space.',
    modelAnswerHinglish:
      'Sliding Window tabhi kaam karta hai jab numbers positive/non-negative hon kyunki tab window badhane se sum badhta hai aur ghatane se kam hota hai. Negative numbers aate hi yeh rule toot jaata hai, isliye Prefix Sum + HashMap (O(N) space) use karte hain.',
  },
  {
    id: 'int-dsa-04',
    category: 'dsa',
    difficulty: 'medium',
    roleTag: 'Placement DSA Round',
    question: 'Explain BFS vs DFS in terms of data structure, traversal order, memory usage, and typical interview use cases.',
    contextHint: 'Cover Queue vs Stack/Recursion, shortest path unweighted, topological/cycle/tree depth.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'BFS uses FIFO Queue (level-order)', keywords: ['queue', 'fifo', 'level', 'breadth'], weight: 3 },
      { label: 'DFS uses Stack / Recursion (depth-first)', keywords: ['stack', 'recursion', 'depth', 'backtrack'], weight: 3 },
      { label: 'BFS finds shortest unweighted path; DFS suits cycles/topo/connected components', keywords: ['shortest', 'unweighted', 'cycle', 'topological', 'component'], weight: 2 },
      { label: 'Space trade-off: width O(W) vs height O(H)', keywords: ['width', 'height', 'memory', 'space', 'deep', 'wide'], weight: 2 },
    ],
    modelAnswerEnglish:
      'BFS uses a FIFO queue to visit nodes level-by-level, making it optimal for shortest paths in unweighted graphs; its peak memory is O(width). DFS uses recursion/stack to explore deep paths first (great for cycle detection, topological sort, backtracking) with O(height) stack space.',
    modelAnswerHinglish:
      'BFS Queue (FIFO) use karke level-wise chalta hai aur unweighted graph me shortest path deta hai (memory ~ width par depend karti hai). DFS Stack/Recursion se depth me jaata hai aur cycle detection, backtracking, ya topological sort me best rehta hai.',
  },
  {
    id: 'int-dsa-05',
    category: 'dsa',
    difficulty: 'hard',
    roleTag: 'Placement DSA Round',
    question: 'Compare Memoization (Top-Down DP) and Tabulation (Bottom-Up DP). What are the pros and cons of each?',
    contextHint: 'Mention recursion stack overhead, computing only reachable states, and space optimization.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Top-Down recursion + cache vs Bottom-Up iterative table', keywords: ['top-down', 'bottom-up', 'recursive', 'iterative', 'table', 'cache'], weight: 3 },
      { label: 'Top-Down visits only needed states; Bottom-Up avoids stack overflow', keywords: ['stack overflow', 'reachable', 'needed', 'overhead', 'call stack'], weight: 3 },
      { label: 'Bottom-Up enables rolling 1D/O(1) space optimization', keywords: ['space', 'rolling', '1d', 'o(1)', 'optimize'], weight: 2 },
      { label: 'Overlapping subproblems & optimal substructure', keywords: ['overlapping', 'subproblem', 'optimal'], weight: 2 },
    ],
    modelAnswerEnglish:
      'Top-Down DP (Memoization) starts from the main problem recursively and caches subproblems—easy to write and computes only reachable states, but pays call-stack overhead and risks stack overflow. Bottom-Up DP (Tabulation) fills an iterative table from base cases upward—no recursion overhead and allows rolling space optimization.',
    modelAnswerHinglish:
      'Top-Down (Memoization) recursion + cache use karta hai—likhne me aasan aur sirf zaroori states calculate karta hai par stack overflow ka risk rehta hai. Bottom-Up (Tabulation) loop se base case se table bharta hai, faster chalta hai aur 1D rolling array se space optimize ho sakti hai.',
  },
  {
    id: 'int-dsa-06',
    category: 'dsa',
    difficulty: 'medium',
    roleTag: 'Placement DSA Round',
    question: 'Why does finding the K-th largest element using a Min-Heap of size K take O(N log K) instead of O(N log N)?',
    contextHint: 'Explain heap size cap, popping smallest root when size > K, and comparison to full sort.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Maintain Min-Heap capped at size K', keywords: ['min-heap', 'min heap', 'size k', 'k elements'], weight: 3 },
      { label: 'Push each element and pop root when size > K', keywords: ['push', 'pop', 'smallest', 'root', 'top'], weight: 3 },
      { label: 'Heap height is log K so N operations take O(N log K)', keywords: ['log k', 'n log k', 'height', 'faster'], weight: 2 },
      { label: 'Top of min-heap holds the K-th largest at the end', keywords: ['kth', 'k-th', 'top', 'root', 'answer'], weight: 2 },
    ],
    modelAnswerEnglish:
      'We keep a Min-Heap of at most K elements. For each of the N numbers, we push it and if heap size exceeds K we pop the minimum. Since the heap never exceeds K items, each push/pop costs O(log K), giving O(N log K) time and O(K) space; the heap root is the K-th largest.',
    modelAnswerHinglish:
      'Hum size K ka ek Min-Heap rakhte hain. Har number push karke agar size K se bada ho toh sabse chhota root pop kar dete hain. Heap ki height hamesha log K rehti hai isliye total time O(N log K) lagta hai aur end me top par K-th largest element milta hai.',
  },

  // ================= C++ & OOP =================
  {
    id: 'int-cpp-01',
    category: 'cpp_oop',
    difficulty: 'medium',
    roleTag: 'C++ Technical Round',
    question: 'How do virtual functions work under the hood in C++ (vtable and vptr), and why must a polymorphic base class have a virtual destructor?',
    contextHint: 'Explain runtime dynamic dispatch, vptr per object, vtable per class, and derived leak prevention.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'vtable holds function pointers per polymorphic class', keywords: ['vtable', 'virtual table', 'function pointer', 'lookup'], weight: 3 },
      { label: 'vptr hidden pointer inside each object instance', keywords: ['vptr', 'pointer', 'object', 'runtime', 'dynamic'], weight: 3 },
      { label: 'Virtual destructor ensures Derived destructor runs on Base* delete', keywords: ['destructor', 'leak', 'derived', 'delete', 'base*'], weight: 3 },
      { label: 'Override keyword catches signature mismatches at compile time', keywords: ['override', 'compile'], weight: 1 },
    ],
    modelAnswerEnglish:
      'When a class declares a virtual function, the compiler builds a per-class vtable of function pointers and embeds a hidden vptr in every object pointing to its dynamic class’s vtable, enabling runtime dispatch. Without a virtual destructor, `delete basePtr` only calls `~Base()`, leaking any resources owned by `Derived`.',
    modelAnswerHinglish:
      'Virtual function hone par compiler class ke liye ek `vtable` banata hai aur har object me ek hidden `vptr` daalta hai jo runtime par sahi derived function call karwata hai. Base class me virtual destructor na ho toh `delete basePtr` karne par derived class ka destructor nahi chalega aur memory leak hoga.',
  },
  {
    id: 'int-cpp-02',
    category: 'cpp_oop',
    difficulty: 'medium',
    roleTag: 'C++ Technical Round',
    question: 'Explain the difference between `std::unique_ptr`, `std::shared_ptr`, and `std::weak_ptr`. Why do we need `weak_ptr`?',
    contextHint: 'Cover exclusive ownership, reference counting overhead, and circular reference leaks.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'unique_ptr: exclusive single ownership, move-only, zero overhead', keywords: ['unique', 'exclusive', 'single', 'move', 'zero'], weight: 3 },
      { label: 'shared_ptr: shared ownership via atomic reference count', keywords: ['shared', 'reference count', 'use_count', 'multiple'], weight: 3 },
      { label: 'weak_ptr: non-owning observer that breaks reference cycles', keywords: ['weak', 'cycle', 'circular', 'non-owning', 'observer'], weight: 3 },
      { label: 'make_unique / make_shared + RAII safety', keywords: ['raii', 'make_unique', 'make_shared', 'leak'], weight: 1 },
    ],
    modelAnswerEnglish:
      '`unique_ptr` gives sole ownership with zero runtime overhead and can only be moved (`std::move`). `shared_ptr` maintains a thread-safe reference count so multiple owners share lifetime. `weak_ptr` observes a `shared_ptr` without incrementing the strong count, breaking circular reference memory leaks (e.g., parent-child graphs).',
    modelAnswerHinglish:
      '`unique_ptr` akela owner hota hai (copy nahi ho sakta, sirf `std::move`). `shared_ptr` reference count rakhta hai taaki multiple owners object share kar sakein. Agar do objects ek doosre ko `shared_ptr` se point karein toh cycle ban kar memory leak hoti hai—is cycle ko todne ke liye non-owning `weak_ptr` lagta hai.',
  },
  {
    id: 'int-cpp-03',
    category: 'cpp_oop',
    difficulty: 'hard',
    roleTag: 'C++ Technical Round',
    question: 'What happens to pointers, references, and iterators into a `std::vector` when `push_back` exceeds its capacity, and how do you avoid it?',
    contextHint: 'Explain reallocation, copying/moving to new buffer, invalidation, and `reserve()`.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Allocates new larger heap buffer (typically 1.5x-2x)', keywords: ['reallocate', 'capacity', 'new buffer', 'double', '2x', 'grow'], weight: 3 },
      { label: 'Moves/copies existing elements and frees old buffer', keywords: ['move', 'copy', 'free', 'old'], weight: 2 },
      { label: 'All existing pointers, references, and iterators become dangling/invalid', keywords: ['invalid', 'dangling', 'ub', 'crash'], weight: 3 },
      { label: 'Call v.reserve(n) upfront to prevent reallocations', keywords: ['reserve', 'preallocate'], weight: 2 },
    ],
    modelAnswerEnglish:
      'When `size() == capacity()`, `push_back` allocates a larger contiguous buffer (usually ~2x), moves/copies elements into it, and frees the old memory. Because addresses change, all existing iterators, pointers, and references become invalidated (dangling). Calling `v.reserve(expected_size)` beforehand prevents reallocations.',
    modelAnswerHinglish:
      'Jab vector ki `size == capacity` hoti hai toh `push_back` nayi badi memory allocate karke saare elements wahan shift karta hai aur purana buffer free kar deta hai. Isse purane saare pointers, references aur iterators invalid (dangling) ho jaate hain. Isse bachne ke liye pehle hi `v.reserve(n)` call kar lena chahiye.',
  },
  {
    id: 'int-cpp-04',
    category: 'cpp_oop',
    difficulty: 'hard',
    roleTag: 'C++ Technical Round',
    question: 'What is `std::move` in C++, and what is the difference between shallow copy and deep copy?',
    contextHint: 'Clarify `std::move` is a cast to rvalue ref T&& enabling resource stealing, vs deep copy allocating separate memory.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'std::move casts lvalue to rvalue reference (T&&) without moving bytes itself', keywords: ['cast', 'rvalue', '&&', 'does not move'], weight: 3 },
      { label: 'Enables move constructor to steal heap buffer pointers in O(1)', keywords: ['steal', 'transfer', 'ownership', 'move constructor', 'o(1)'], weight: 3 },
      { label: 'Shallow copy shares same pointer (double-free risk) vs Deep copy allocates independent copy', keywords: ['shallow', 'deep', 'pointer', 'double free', 'independent', 'duplicate'], weight: 4 },
    ],
    modelAnswerEnglish:
      'Shallow copy copies pointer addresses directly so two objects share memory (causing double-free bugs), whereas deep copy allocates new heap memory and duplicates contents. `std::move` simply casts an object to an rvalue reference (`T&&`), allowing a move constructor to steal internal pointers in O(1) and null out the source.',
    modelAnswerHinglish:
      'Shallow copy sirf pointer address copy karta hai jisse dono objects ek hi memory share karte hain (double-free crash ka khatra), jabki Deep copy alag nayi memory bana kar data copy karta hai. `std::move` sirf ek `T&&` rvalue cast hai jo move constructor ko purane object ka pointer O(1) me steal karne deta hai.',
  },

  // ================= JAVA & JVM =================
  {
    id: 'int-java-01',
    category: 'java_oop',
    difficulty: 'medium',
    roleTag: 'Java Placement Round',
    question: 'Explain how HashMap works internally in Java (including `equals()` & `hashCode()` contract and Java 8 treeification).',
    contextHint: 'Discuss hash bucket indexing, collision linked lists, Red-Black Tree conversion at threshold 8, and why overriding both equals and hashCode is mandatory.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Computes bucket index from key.hashCode() & array length', keywords: ['hashcode', 'bucket', 'index', 'array', 'table'], weight: 3 },
      { label: 'Handles collisions via linked list -> Red-Black Tree (Java 8+ threshold 8)', keywords: ['collision', 'linked list', 'red-black', 'tree', 'treeify', 'log n'], weight: 3 },
      { label: 'equals() & hashCode() contract: equal objects MUST share identical hashCode', keywords: ['equals', 'contract', 'same hash', 'equal objects'], weight: 3 },
      { label: 'Load factor 0.75 triggers 2x resizing', keywords: ['load factor', '0.75', 'resize', 'rehash'], weight: 1 },
    ],
    modelAnswerEnglish:
      'HashMap stores key-value nodes in an array of buckets indexed via `hash(key.hashCode()) & (n - 1)`. On bucket collisions it chains nodes in a linked list, and in Java 8+ once a bucket exceeds 8 nodes (and capacity >= 64) it converts to a Red-Black Tree for O(log N) worst-case lookup. If two keys are `.equals()`, they MUST return the same `hashCode()` so lookups land in the right bucket; load factor 0.75 triggers 2x rehashing.',
    modelAnswerHinglish:
      'HashMap key ke `hashCode()` se bucket index nikalta hai. Collision hone par nodes linked list me judte hain, aur Java 8+ me bucket size 8 paar karne par Red-Black Tree ban jaati hai (worst case O(log N)). Rule yeh hai ki agar `a.equals(b)` true ho toh dono ka `hashCode()` bhi zaroor equal hona chahiye warna HashMap me key nahi milegi.',
  },
  {
    id: 'int-java-02',
    category: 'java_oop',
    difficulty: 'easy',
    roleTag: 'Java Placement Round',
    question: 'Compare `String`, `StringBuilder`, and `StringBuffer` in Java, and explain why `String` is immutable.',
    contextHint: 'Cover String Constant Pool security/caching, thread-safety vs speed, and O(N^2) loop trap.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'String is immutable & cached in String Constant Pool (thread-safe, secure)', keywords: ['immutable', 'pool', 'constant pool', 'thread-safe', 'cache'], weight: 4 },
      { label: 'StringBuilder is mutable and fast (non-synchronized, single-threaded)', keywords: ['stringbuilder', 'mutable', 'fast', 'non-synchronized', 'single'], weight: 3 },
      { label: 'StringBuffer is mutable and thread-safe (synchronized methods, slower)', keywords: ['stringbuffer', 'synchronized', 'thread-safe', 'slower'], weight: 3 },
    ],
    modelAnswerEnglish:
      '`String` is immutable so literals safely share space in the String Constant Pool, hash codes can be cached, and security-sensitive strings (URLs, DB credentials) cannot be tampered with; concatenating in loops allocates O(N^2) garbage. `StringBuilder` is mutable and fast without synchronization locks (best inside single-threaded methods), while `StringBuffer` synchronizes methods for legacy multi-threaded safety at a speed cost.',
    modelAnswerHinglish:
      '`String` immutable hota hai taaki String Constant Pool me safely share ho sake aur hashCode cache rahe; lekin loop me `+` karne se O(N^2) waste objects bante hain. `StringBuilder` mutable aur sabse fast hota hai (non-synchronized), jabki `StringBuffer` synchronized hone se thread-safe par thoda slow hota hai.',
  },
  {
    id: 'int-java-03',
    category: 'java_oop',
    difficulty: 'medium',
    roleTag: 'Java Placement Round',
    question: 'Explain JDK vs JRE vs JVM, Heap vs Stack memory in Java, and how Garbage Collection avoids memory leaks (and when leaks still happen!).',
    contextHint: 'Mention javac compiler, unreachable objects GC, vs static collections/unclosed streams causing logical leaks.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'JVM executes bytecode; JRE = JVM + stdlib; JDK = JRE + compiler/dev tools', keywords: ['jdk', 'jre', 'jvm', 'bytecode', 'javac', 'compiler'], weight: 3 },
      { label: 'Stack holds local frames/primitives/refs; Heap holds objects', keywords: ['stack', 'heap', 'object', 'local', 'reference'], weight: 3 },
      { label: 'GC reclaims unreachable Heap objects automatically', keywords: ['gc', 'garbage', 'unreachable', 'g1', 'young', 'old'], weight: 2 },
      { label: 'Logical leaks still occur via static collections, unclosed resources, or ThreadLocals', keywords: ['static', 'unclosed', 'leak', 'reference', 'threadlocal', 'listener'], weight: 2 },
    ],
    modelAnswerEnglish:
      'JVM executes `.class` bytecode cross-platform; JRE bundles JVM + standard libraries; JDK adds `javac` and dev tools. Each thread has a private Stack (local variables & method frames) while all `new` objects live on the shared Heap. Garbage Collection frees unreachable Heap objects, yet logical memory leaks still happen if references stay retained in static Maps/Lists, caches, Listeners, or unclosed `ThreadLocal`s.',
    modelAnswerHinglish:
      'JVM bytecode run karta hai, JRE me JVM + libraries aati hain, aur JDK me compiler (`javac`) bhi hota hai. Local variables Stack par aur `new` objects Heap par bante hain. GC unreferenced objects hata deta hai, par agar static list/map me references fasse rahein ya resources close na hon toh Java me bhi memory leak ho sakta hai.',
  },
  {
    id: 'int-java-04',
    category: 'java_oop',
    difficulty: 'medium',
    roleTag: 'Java Placement Round',
    question: 'Compare `abstract class` vs `interface` in modern Java, and Checked vs Unchecked Exceptions.',
    contextHint: 'Multiple interface implementation vs single inheritance, state/constructors, compile-time `throws` vs `RuntimeException`.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Single abstract class extension vs multiple interface implementation', keywords: ['multiple', 'single', 'extends', 'implements', 'diamond'], weight: 3 },
      { label: 'Abstract class holds state/constructors; interface defines contracts (+ default/static methods)', keywords: ['constructor', 'state', 'field', 'default', 'contract'], weight: 3 },
      { label: 'Checked exceptions (compile-time catch/throws) vs Unchecked RuntimeException', keywords: ['checked', 'unchecked', 'runtimeexception', 'compile', 'throws', 'try'], weight: 4 },
    ],
    modelAnswerEnglish:
      'A class can extend only one `abstract class` (which can have instance fields and constructors to share state) but can implement multiple `interface`s (pure behavior contracts, plus `default`/`static` methods since Java 8). Checked exceptions (e.g., `IOException`) extend `Exception` and must be handled or declared with `throws` at compile time, whereas Unchecked exceptions extend `RuntimeException` (e.g., `NullPointerException`).',
    modelAnswerHinglish:
      'Ek class sirf ek `abstract class` extend kar sakti hai (jisme state fields aur constructor ho sakte hain), jabki kai `interface` implement kar sakti hai (Java 8+ me `default` methods ke saath). Checked exceptions (`IOException`) compile time par `try-catch` ya `throws` maangte hain, jabki Unchecked (`RuntimeException`) runtime par aate hain.',
  },

  // ================= PYTHON INTERNALS =================
  {
    id: 'int-py-01',
    category: 'python_core',
    difficulty: 'medium',
    roleTag: 'Python Technical Round',
    question: 'What is the Global Interpreter Lock (GIL) in CPython, and how do you choose between `threading`, `asyncio`, and `multiprocessing`?',
    contextHint: 'Explain one thread running Python bytecode at a time, I/O-bound vs CPU-bound workloads.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'GIL allows only one thread to execute Python bytecode at once per process', keywords: ['one thread', 'mutex', 'lock', 'bytecode', 'cpython', 'core'], weight: 3 },
      { label: 'Use threading or asyncio for I/O-bound tasks (network, disk)', keywords: ['i/o', 'io', 'network', 'disk', 'async', 'threading'], weight: 3 },
      { label: 'Use multiprocessing for CPU-bound tasks (separate GIL per process)', keywords: ['cpu', 'multiprocessing', 'parallel', 'multi-core', 'separate'], weight: 3 },
      { label: 'C extensions (NumPy) can release the GIL', keywords: ['numpy', 'c extension', 'release'], weight: 1 },
    ],
    modelAnswerEnglish:
      'The GIL is a mutex in CPython protecting object reference counts so only one thread executes Python bytecode at a time per process. For I/O-bound tasks (APIs, DB queries), `asyncio` or `threading` work great since threads release the GIL while waiting. For CPU-bound Python computation, use `multiprocessing` so each process gets its own interpreter and CPU core.',
    modelAnswerHinglish:
      'CPython me GIL ek lock hai jisse ek process ke andar ek time par sirf ek thread Python bytecode chala sakta hai. I/O-bound kaam (API calls, DB wait) ke liye `threading` ya `asyncio` sahi hai kyunki wait karte waqt GIL release ho jaata hai. Heavy CPU calculations ke liye `multiprocessing` use karo taaki alag-alag CPU cores use ho sakein.',
  },
  {
    id: 'int-py-02',
    category: 'python_core',
    difficulty: 'easy',
    roleTag: 'Python Technical Round',
    question: 'Why is `def add(x, items=[]):` a classic bug in Python, and how do you fix it?',
    contextHint: 'Explain function definition-time evaluation of default arguments and the `None` sentinel fix.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Default argument is evaluated ONCE when `def` runs, not per call', keywords: ['once', 'definition', 'def', 'shared', 'persist'], weight: 4 },
      { label: 'Mutations persist across subsequent calls', keywords: ['mutate', 'same list', 'across calls', 'grow'], weight: 3 },
      { label: 'Fix by defaulting to `None` and creating a fresh list inside', keywords: ['none', 'if items is none', 'items = []'], weight: 3 },
    ],
    modelAnswerEnglish:
      'Python evaluates default parameter expressions only once when the `def` statement executes, so all calls share the same mutable list object. Fix it by writing `def add(x, items=None):` and setting `if items is None: items = []` inside the function.',
    modelAnswerHinglish:
      'Python default arguments ko function call par nahi, balki sirf ek baar `def` execute hote time banata hai. Isliye har call me wahi purani list share hoti rehti hai. Ise fix karne ke liye `items=None` lo aur function ke andar `if items is None: items = []` likho.',
  },
  {
    id: 'int-py-03',
    category: 'python_core',
    difficulty: 'medium',
    roleTag: 'Python Technical Round',
    question: 'Explain Python Generators (`yield`) vs Lists, and how Decorators work.',
    contextHint: 'Discuss lazy O(1) memory evaluation vs eager allocation, and higher-order wrapper functions.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Generators yield values lazily one at a time in O(1) memory', keywords: ['lazy', 'yield', 'memory', 'o(1)', 'one at a time', 'pause'], weight: 4 },
      { label: 'Lists materialize all elements in RAM upfront', keywords: ['list', 'eager', 'memory', 'all elements', 'ram'], weight: 2 },
      { label: 'Decorators wrap functions to extend behavior without modifying source', keywords: ['decorator', 'wrap', 'wrapper', 'higher-order', 'closure', 'wraps'], weight: 4 },
    ],
    modelAnswerEnglish:
      'Generators pause at `yield` and compute items lazily one by one in O(1) memory (ideal for huge files/streams), whereas lists allocate every element in memory immediately. Decorators are higher-order functions (`@deco`) that take a function, return a wrapped closure adding pre/post logic, and preserve metadata via `@functools.wraps`.',
    modelAnswerHinglish:
      'Generators `yield` par pause hote hain aur ek-ek item lazily O(1) memory me dete hain (badi files/streams ke liye best), jabki list poora data ek saath RAM me store karti hai. Decorators (`@deco`) kisi function ko wrap karke uske aage-peeche extra logic (logging, auth, timing) add karte hain bina original code chhede.',
  },

  // ================= AI & ML (B.Tech CSE AI & ML) =================
  {
    id: 'int-aiml-01',
    category: 'aiml',
    difficulty: 'medium',
    roleTag: 'AI & ML Placement Round',
    question: 'Explain the Bias-Variance Tradeoff. How do you diagnose High Bias vs High Variance, and how do you fix each?',
    contextHint: 'Cover underfitting vs overfitting, train vs validation gap, regularization, data size, and model complexity.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'High Bias = Underfitting (poor train AND poor val accuracy)', keywords: ['bias', 'underfit', 'simple', 'train error', 'both high'], weight: 3 },
      { label: 'High Variance = Overfitting (great train, poor val/test gap)', keywords: ['variance', 'overfit', 'memorize', 'gap', 'generalize'], weight: 3 },
      { label: 'Fix Bias: more features, complex model, train longer, less regularization', keywords: ['complex', 'features', 'more layers', 'reduce regularization'], weight: 2 },
      { label: 'Fix Variance: more data, L1/L2 regularization, dropout, early stopping, pruning', keywords: ['more data', 'regularization', 'l1', 'l2', 'dropout', 'early stopping'], weight: 2 },
    ],
    modelAnswerEnglish:
      'Bias is error from overly simplistic assumptions (Underfitting: high error on both train and val). Variance is sensitivity to training noise (Overfitting: low train error, high val error). Fix High Bias by increasing model capacity, adding informative features, or reducing regularization. Fix High Variance with more training data, L1/L2 regularization, dropout, cross-validation, or simpler models.',
    modelAnswerHinglish:
      'High Bias matlab Underfitting—model itna simple hai ki train aur validation dono par error zyada hai; ise better features ya complex model se theek karte hain. High Variance matlab Overfitting—model ne train data ratta maar liya par validation par fail hota hai; ise zyada data, L1/L2 regularization, dropout ya early stopping se fix karte hain.',
  },
  {
    id: 'int-aiml-02',
    category: 'aiml',
    difficulty: 'medium',
    roleTag: 'AI & ML Placement Round',
    question: 'Why shouldn’t you rely solely on Accuracy for imbalanced classification, and how do Precision, Recall, and F1-Score differ?',
    contextHint: 'Give an example like fraud/cancer detection (1% positive), TP/FP/FN definitions, and harmonic mean.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Imbalanced data makes predicting majority class falsely look accurate', keywords: ['imbalanced', 'majority', '99%', 'skewed', 'misleading'], weight: 3 },
      { label: 'Precision = TP / (TP + FP) — cost of false positives', keywords: ['precision', 'false positive', 'fp', 'tp/(tp+fp)'], weight: 2.5 },
      { label: 'Recall = TP / (TP + FN) — cost of missed positives (false negatives)', keywords: ['recall', 'false negative', 'fn', 'sensitivity', 'tp/(tp+fn)'], weight: 2.5 },
      { label: 'F1-Score = harmonic mean balancing Precision and Recall', keywords: ['f1', 'harmonic', 'balance', 'roc', 'pr-auc'], weight: 2 },
    ],
    modelAnswerEnglish:
      'If 99% of transactions are legitimate, a dummy model predicting always-legitimate gets 99% accuracy while catching zero fraud. Precision (`TP/(TP+FP)`) measures how clean positive predictions are (critical in spam filters). Recall (`TP/(TP+FN)`) measures how many true positives were caught (critical in cancer/fraud screening). F1 is their harmonic mean, punishing extreme imbalance between the two.',
    modelAnswerHinglish:
      'Agar 99% data negative hai toh dummy model har baar negative bolke 99% accuracy dikha dega. Precision (`TP/(TP+FP)`) dekhta hai ki jo positive bola usme kitne sahi the (spam detection). Recall (`TP/(TP+FN)`) dekhta hai asli positives me se kitne pakde gaye (cancer/fraud detection). F1 dono ka harmonic mean hai jo balance rakhta hai.',
  },
  {
    id: 'int-aiml-03',
    category: 'aiml',
    difficulty: 'medium',
    roleTag: 'AI & ML Placement Round',
    question: 'Compare Gradient Descent variants (Batch, Stochastic, Mini-Batch) and explain what happens if the learning rate is too high or too low.',
    contextHint: 'Discuss dataset pass per update, noise/escaping local minima, GPU vectorization, divergence vs slow convergence.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Batch GD uses full dataset; SGD uses 1 sample; Mini-Batch uses B samples', keywords: ['batch', 'stochastic', 'sgd', 'mini-batch', 'sample', 'full dataset'], weight: 4 },
      { label: 'Mini-batch balances GPU parallelism and gradient noise', keywords: ['gpu', 'vector', 'noise', 'escape', 'balance'], weight: 2 },
      { label: 'Learning rate too high overshoots/diverges; too low converges very slowly', keywords: ['learning rate', 'overshoot', 'diverge', 'explode', 'slow', 'stuck'], weight: 4 },
    ],
    modelAnswerEnglish:
      'Batch GD computes exact gradients over the entire dataset (stable, slow per step). SGD updates per sample (fast, noisy, helps escape saddle points). Mini-Batch GD (e.g. 32–256 samples) is standard because it unlocks GPU vectorization while keeping updates smooth. A learning rate too high overshoots minima and diverges; too low gets stuck or crawls slowly.',
    modelAnswerHinglish:
      'Batch GD poore dataset par ek step leta hai (stable par slow). SGD ek-ek sample par update karta hai (noisy par fast). Mini-Batch (32/64 samples) GPU parallel processing ke saath smooth convergence deta hai. Learning rate bahut bada ho toh loss diverge/bounce hota hai; bahut chhota ho toh training behad slow chalti hai.',
  },
  {
    id: 'int-aiml-04',
    category: 'aiml',
    difficulty: 'hard',
    roleTag: 'AI & ML Placement Round',
    question: 'Compare Bagging (Random Forest) vs Boosting (XGBoost / Gradient Boosting), and explain L1 vs L2 regularization.',
    contextHint: 'Parallel variance reduction vs sequential residual bias reduction; sparse weights vs weight decay.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Bagging trains trees independently in parallel & averages (cuts variance)', keywords: ['bagging', 'parallel', 'independent', 'variance', 'random forest', 'bootstrap'], weight: 3 },
      { label: 'Boosting trains sequentially fitting previous errors/residuals (cuts bias)', keywords: ['boosting', 'sequential', 'residual', 'error', 'bias', 'xgboost'], weight: 3 },
      { label: 'L1 (Lasso) adds |w| yielding sparse zero weights; L2 (Ridge) adds w^2 shrinking weights', keywords: ['l1', 'l2', 'lasso', 'ridge', 'sparse', 'zero', 'shrink'], weight: 4 },
    ],
    modelAnswerEnglish:
      'Bagging (Random Forest) builds deep trees in parallel on bootstrap samples and feature subsets, reducing variance by averaging. Boosting (Gradient Boosting/XGBoost) builds shallow trees sequentially where each tree predicts the residual errors of prior trees, reducing bias. L1 regularization (`|w|`) induces sparsity (feature selection), while L2 (`w^2`) smoothly shrinks all weights to prevent extreme coefficients.',
    modelAnswerHinglish:
      'Bagging (Random Forest) parallel me independent trees bana kar average leta hai jisse variance ghat-ta hai. Boosting (XGBoost) ek ke baad ek sequential trees banata hai jahan naya tree pichle errors (residuals) ko sudharta hai, jisse bias kam hota hai. L1 (`|w|`) weights ko exact 0 karke feature selection karta hai aur L2 (`w^2`) weights ko chhota rakhta hai.',
  },
  {
    id: 'int-aiml-05',
    category: 'aiml',
    difficulty: 'hard',
    roleTag: 'AI & ML Placement Round',
    question: 'In Deep Learning & Transformers, why did Self-Attention replace RNNs for NLP, and what does `softmax(QK^T / sqrt(d_k))V` do?',
    contextHint: 'Parallel training across sequence, O(1) long-range dependencies, Query-Key similarity, and scaling factor.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'RNNs process sequentially & suffer vanishing gradients on long sequences', keywords: ['rnn', 'sequential', 'vanishing', 'long', 'parallel'], weight: 3 },
      { label: 'Q·K^T measures token-to-token attention compatibility across all pairs simultaneously', keywords: ['query', 'key', 'value', 'similarity', 'dot product', 'context'], weight: 3 },
      { label: 'Divide by sqrt(d_k) to prevent softmax saturation / tiny gradients', keywords: ['sqrt', 'd_k', 'scale', 'softmax', 'saturate'], weight: 2 },
      { label: 'Multiply normalized attention weights by V to aggregate contextual representation', keywords: ['weighted', 'sum', 'v', 'value', 'representation'], weight: 2 },
    ],
    modelAnswerEnglish:
      'RNNs process tokens sequentially (blocking GPU parallelism) and struggle with long-range dependencies due to vanishing gradients. Self-Attention connects every token directly in O(1) path length and runs fully in parallel: `QK^T` computes token relevance scores, `/ sqrt(d_k)` prevents huge dot products from saturating softmax gradients, and multiplying by `V` produces a context-aware weighted blend.',
    modelAnswerHinglish:
      'RNN tokens ko ek-ek karke sequential process karta hai isliye parallel nahi chal paata aur lambe sentences me purana context bhool jaata hai. Transformer ki Self-Attention saare words ko parallel me direct link karti hai: `QK^T` har word ka baaki words se similarity score nikalta hai, `sqrt(d_k)` softmax gradients ko stabilize karta hai, aur `V` se multiply hokar context-rich output banta hai.',
  },

  // ================= CS CORE & HR / PROJECT =================
  {
    id: 'int-core-01',
    category: 'cs_hr',
    difficulty: 'medium',
    roleTag: 'CS Fundamentals Round',
    question: 'Differentiate between a Process and a Thread, and list the 4 Coffman conditions required for a Deadlock.',
    contextHint: 'Address space isolation vs shared heap, context switch cost, Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Process has isolated memory space; Threads share heap/code within a process', keywords: ['isolated', 'memory', 'address space', 'share', 'heap', 'stack'], weight: 3 },
      { label: 'Thread context switching is lighter/faster than process switching', keywords: ['lightweight', 'context switch', 'fast', 'ipc'], weight: 2 },
      { label: '4 Deadlock conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait', keywords: ['mutual exclusion', 'hold and wait', 'hold & wait', 'no preemption', 'circular wait'], weight: 5 },
    ],
    modelAnswerEnglish:
      'A process is an executing program with its own isolated virtual address space, whereas threads live inside a process sharing code, data, and heap (with private stacks/registers), making thread context switches much cheaper. Deadlock occurs iff all 4 hold simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.',
    modelAnswerHinglish:
      'Process ka apna alag isolated memory space hota hai, jabki ek process ke Threads same heap aur code share karte hain (sirf stack/registers alag hote hain), isliye thread switching fast hoti hai. Deadlock tabhi hota hai jab chaaro conditions ek saath hon: Mutual Exclusion, Hold & Wait, No Preemption, aur Circular Wait.',
  },
  {
    id: 'int-core-02',
    category: 'cs_hr',
    difficulty: 'medium',
    roleTag: 'CS Fundamentals Round',
    question: 'Compare TCP vs UDP, and explain how Database Indexing (B+ Tree) speeds up queries and what its trade-off is.',
    contextHint: 'Reliability/handshake vs low-latency streaming; O(log N) B+ tree lookups vs slower writes/extra disk.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'TCP: connection-oriented, 3-way handshake, reliable, ordered', keywords: ['tcp', 'reliable', 'handshake', 'ordered', 'ack', 'retransmit'], weight: 3 },
      { label: 'UDP: connectionless, fast, low overhead (video/gaming/DNS)', keywords: ['udp', 'connectionless', 'fast', 'streaming', 'gaming', 'dns'], weight: 2 },
      { label: 'B+ Tree index enables O(log N) reads & range scans instead of full table scan', keywords: ['b+ tree', 'b-tree', 'log n', 'range', 'scan', 'lookup'], weight: 3 },
      { label: 'Trade-off: extra storage & slower INSERT/UPDATE/DELETE maintenance', keywords: ['insert', 'update', 'write', 'storage', 'space', 'overhead'], weight: 2 },
    ],
    modelAnswerEnglish:
      'TCP is connection-oriented (3-way handshake) guaranteeing ordered, reliable delivery via ACKs and congestion control (HTTP, DBs). UDP is connectionless and lightweight without retransmission overhead (live video, gaming, DNS). A B+ Tree index avoids O(N) full table scans by supporting O(log N) lookups and sequential leaf range scans, at the cost of extra disk space and slower writes (`INSERT`/`UPDATE`/`DELETE`) since indexes must stay updated.',
    modelAnswerHinglish:
      'TCP reliable aur ordered delivery deta hai 3-way handshake ke saath (web/DB ke liye). UDP connectionless aur fast hota hai bina retransmission delay ke (live streaming, gaming). Database me B+ Tree index full table scan bachaa kar O(log N) search deta hai, lekin iska trade-off extra disk space aur INSERT/UPDATE ka thoda slow hona hai.',
  },
  {
    id: 'int-core-03',
    category: 'cs_hr',
    difficulty: 'easy',
    roleTag: 'AI & ML Project / HR Round',
    question: 'Walk me through your main B.Tech AI/ML or Software project: problem statement, architecture/model choice, evaluation metric, and one hard technical bug or bottleneck you solved.',
    contextHint: 'Use structured STAR + Engineering metrics: baseline -> iteration -> measurable outcome.',
    maxMarks: 10,
    conceptGroups: [
      { label: 'Clear problem statement & target users', keywords: ['problem', 'dataset', 'users', 'goal', 'predict', 'classify', 'build'], weight: 2 },
      { label: 'Concrete architecture / model / tech stack choices & why', keywords: ['model', 'architecture', 'api', 'pipeline', 'accuracy', 'database', 'feature', 'transformer', 'cnn', 'xgb', 'react', 'python'], weight: 3 },
      { label: 'Quantitative evaluation metric & validation strategy', keywords: ['metric', 'f1', 'accuracy', 'latency', 'rmse', 'auc', 'precision', 'recall', 'test'], weight: 3 },
      { label: 'Specific bottleneck, failure, or bug resolved with outcome', keywords: ['bug', 'overfit', 'leak', 'slow', 'fixed', 'improved', 'reduced', 'challenge'], weight: 2 },
    ],
    modelAnswerEnglish:
      'Structure your answer in 4 crisp parts (90 seconds): (1) Problem & real impact, (2) Data/System pipeline & why you chose that model/stack over alternatives, (3) Measurable metrics (e.g., improved F1 from 0.71 to 0.86 or cut API latency by 45%), and (4) One concrete engineering bottleneck (like data leakage, class imbalance, or memory crash) and exactly how you diagnosed and fixed it.',
    modelAnswerHinglish:
      'Apne project ko 4 crisp parts me explain karo: (1) Problem kya thi aur kisne use karna tha, (2) Tech stack / ML model wahi kyun chuna (alternatives se compare karke), (3) Concrete metrics (jaise F1 score 0.71 se 0.86 kiya ya latency 40% kam ki), aur (4) Ek real bug ya bottleneck (jaise overfitting, data leakage, ya slow query) jo aapne debug karke fix kiya.',
  },
];
