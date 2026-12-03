import type { QuizQuestion } from '../types';

const QUIZ_CHUNK_0: QuizQuestion[] = [
  {
    "id": "qz-py-basic-variables-001",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "Which variable name is valid in Python?",
    "options": [
      "2fast",
      "user_score",
      "user-score",
      "class"
    ],
    "answer": "user_score",
    "explanation": "Python identifiers can contain letters, digits, and underscores, and cannot start with a digit or match a keyword.",
    "explanationHinglish": "Samajho: Python identifiers can contain letters, digits, and underscores, and nahi kar sakta start with a digit or match a keyword."
  },
  {
    "id": "qz-py-basic-variables-007",
    "topic": "variables",
    "language": "python",
    "difficulty": "medium",
    "prompt": "If Score = 10 and score = 20, what is Score + score?",
    "options": [
      "20",
      "30",
      "40",
      "NameError"
    ],
    "answer": "30",
    "explanation": "Identifiers in Python are case-sensitive, so Score and score hold independent values.",
    "explanationHinglish": "Samajho: Identifiers in Python are case-sensitive, so Score and score hold independent values."
  },
  {
    "id": "qz-py-basic-types-001",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What is type('42') in Python?",
    "options": [
      "<class 'int'>",
      "<class 'str'>",
      "<class 'float'>",
      "<class 'bool'>"
    ],
    "answer": "<class 'str'>",
    "explanation": "Quotes around digits make '42' a string (str), not an integer.",
    "explanationHinglish": "Samajho: Quotes around digits make '42' a string (str), not an integer."
  },
  {
    "id": "qz-py-basic-types-005",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "Which expression evaluates to False with bool()?",
    "options": [
      "bool('0')",
      "bool([0])",
      "bool('')",
      "bool(-1)"
    ],
    "answer": "bool('')",
    "explanation": "Empty containers and empty strings ('') are falsy; '0' has length 1 so it is truthy.",
    "explanationHinglish": "Samajho: Empty containers and empty strings ('') are falsy; '0' has length 1 so it is truthy."
  },
  {
    "id": "qz-py-basic-io-004",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "If the user types 99 into input(), what is the type of the returned value?",
    "options": [
      "int",
      "str",
      "float",
      "Depends on digits"
    ],
    "answer": "str",
    "explanation": "input() always returns a string (str), regardless of what the user types.",
    "explanationHinglish": "Samajho: input() hamesha return karta hai a string (str), regardless of what the user types."
  },
  {
    "id": "qz-py-basic-io-009",
    "topic": "input_output",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does `a, b = map(int, input().split())` do for input `10 20`?",
    "options": [
      "Raises ValueError",
      "Assigns a=10, b=20",
      "Assigns a='10', b='20'",
      "Stores a list in a"
    ],
    "answer": "Assigns a=10, b=20",
    "explanation": "split() + map(int, ...) is the classic way to read multiple integers from one line.",
    "explanationHinglish": "Samajho: split() + map(int, ...) is the classic way to read multiple integers from one line."
  },
  {
    "id": "qz-py-basic-operators-003",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does `2 ** 3 * 2` evaluate to?",
    "options": [
      "64",
      "16",
      "12",
      "10"
    ],
    "answer": "16",
    "explanation": "Exponentiation (**) binds tighter than multiplication (*), so (2**3)*2 = 16.",
    "explanationHinglish": "Samajho: Exponentiation (**) binds tighter than multiplication (*), so (2**3)*2 = 16."
  },
  {
    "id": "qz-py-basic-operators-007",
    "topic": "operators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What is the difference between == and is?",
    "options": [
      "No difference",
      "== checks value equality, is checks same object in memory",
      "is checks value, == checks type",
      "== only works on numbers"
    ],
    "answer": "== checks value equality, is checks same object in memory",
    "explanation": "== compares values; `is` tests object identity (same memory reference).",
    "explanationHinglish": "Samajho: == compares values; `is` tests object identity (same memory reference)."
  },
  {
    "id": "qz-py-basic-conditions-003",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What happens if code inside an `if` block is not indented?",
    "options": [
      "Runs anyway",
      "IndentationError",
      "Skipped silently",
      "Prints None"
    ],
    "answer": "IndentationError",
    "explanation": "Python enforces indentation (typically 4 spaces) to delimit blocks; missing it raises IndentationError.",
    "explanationHinglish": "Samajho: Python enforces indentation (typically 4 spaces) to delimit blocks; missing it raises IndentationError."
  },
  {
    "id": "qz-py-basic-conditions-009",
    "topic": "conditions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "In `x != 0 and (10 / x) > 2`, what happens when x = 0?",
    "options": [
      "ZeroDivisionError",
      "Evaluates safely to False",
      "Evaluates to True",
      "None"
    ],
    "answer": "Evaluates safely to False",
    "explanation": "Because `and` short-circuits when the left side is False, 10 / 0 is never executed.",
    "explanationHinglish": "Samajho: Because `and` short-circuits jab the left side is False, 10 / 0 is never executed."
  },
  {
    "id": "qz-py-basic-loops-004",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does `continue` do inside a loop?",
    "options": [
      "Exits the whole loop",
      "Skips the rest of the current iteration and moves to the next",
      "Restarts from index 0",
      "Pauses for input"
    ],
    "answer": "Skips the rest of the current iteration and moves to the next",
    "explanation": "`continue` skips remaining statements in the current iteration; `break` exits the loop.",
    "explanationHinglish": "Samajho: `continue` skips remaining statements in the current iteration; `break` exits the loop."
  },
  {
    "id": "qz-py-basic-strings-003",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What happens if you run `s = 'cat'; s[0] = 'b'`?",
    "options": [
      "s becomes 'bat'",
      "TypeError: 'str' does not support item assignment",
      "IndexError",
      "Prints 'cat'"
    ],
    "answer": "TypeError: 'str' does not support item assignment",
    "explanation": "Python strings are immutable, so item assignment raises TypeError.",
    "explanationHinglish": "Samajho: Python strings are immutable (in-place change ho sakta hai) (change nahi ho sakta), so item assignment raises TypeError."
  },
  {
    "id": "qz-py-interm-functions-001",
    "topic": "functions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does a Python function return if it finishes without a `return` statement?",
    "options": [
      "0",
      "False",
      "None",
      "Raises ValueError"
    ],
    "answer": "None",
    "explanation": "A function without a `return` statement implicitly returns `None`.",
    "explanationHinglish": "Samajho: A function bina a `return` statement implicitly return karta hai `None`."
  },
  {
    "id": "qz-py-interm-functions-006",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Inside `def total(*nums):`, what type is `nums`?",
    "options": [
      "list",
      "tuple",
      "dict",
      "set"
    ],
    "answer": "tuple",
    "explanation": "`*args` collects extra positional arguments into a `tuple`.",
    "explanationHinglish": "Samajho: `*args` collects extra positional arguments into a `tuple`."
  },
  {
    "id": "qz-py-interm-lists-004",
    "topic": "lists",
    "language": "python",
    "difficulty": "easy",
    "prompt": "Which method removes and returns the last element of a list `items`?",
    "options": [
      "items.remove()",
      "items.pop()",
      "items.del()",
      "items.shift()"
    ],
    "answer": "items.pop()",
    "explanation": "`list.pop()` removes and returns the last item in O(1) time.",
    "explanationHinglish": "Samajho: `list.pop()` removes and return karta hai the aakhri item in O(1) time."
  },
  {
    "id": "qz-py-interm-lists-009",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What is the time complexity of `nums.pop(0)` on a list of length N?",
    "options": [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N^2)"
    ],
    "answer": "O(N)",
    "explanation": "`pop(0)` shifts N-1 items in memory (O(N)); use `collections.deque.popleft()` for O(1) queue pops.",
    "explanationHinglish": "Samajho: `pop(0)` shifts N-1 items in memory (O(N)); use `collections.deque.popleft()` for O(1) queue pops."
  },
  {
    "id": "qz-py-interm-tuples-001",
    "topic": "tuples",
    "language": "python",
    "difficulty": "easy",
    "prompt": "Which expression creates a 1-element tuple?",
    "options": [
      "(42)",
      "(42,)",
      "[42]",
      "tuple(42)"
    ],
    "answer": "(42,)",
    "explanation": "The comma makes a tuple: `(42,)` is a tuple, whereas `(42)` is just the integer `42`.",
    "explanationHinglish": "Samajho: The comma makes a tuple: `(42,)` is a tuple, whereas `(42)` is just the integer `42`."
  },
  {
    "id": "qz-py-interm-tuples-006",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What happens when running `t = (1, 2); t[0] = 9`?",
    "options": [
      "t becomes (9, 2)",
      "TypeError",
      "AttributeError",
      "ValueError"
    ],
    "answer": "TypeError",
    "explanation": "Tuples are immutable sequences; modifying an index raises `TypeError`.",
    "explanationHinglish": "Samajho: Tuples are immutable (in-place change ho sakta hai) (change nahi ho sakta) sequences; modifying an index raises `TypeError`."
  },
  {
    "id": "qz-py-interm-sets-002",
    "topic": "sets",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does `x = {}` create in Python?",
    "options": [
      "An empty set",
      "An empty dict",
      "An empty tuple",
      "SyntaxError"
    ],
    "answer": "An empty dict",
    "explanation": "`{}` creates an empty dictionary; always write `set()` for an empty set.",
    "explanationHinglish": "Samajho: `{}` banata hai an empty dictionary; hamesha write `set()` for an empty set."
  },
  {
    "id": "qz-py-interm-sets-006",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Which method removes `x` from a set WITHOUT raising KeyError if `x` is missing?",
    "options": [
      "s.remove(x)",
      "s.discard(x)",
      "s.pop(x)",
      "del s[x]"
    ],
    "answer": "s.discard(x)",
    "explanation": "`.discard(x)` safely removes `x` if present and does nothing otherwise.",
    "explanationHinglish": "Samajho: `.discard(x)` safely removes `x` if present and does nothing otherwise."
  },
  {
    "id": "qz-py-interm-dicts-003",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "easy",
    "prompt": "Which of these CANNOT be used as a dictionary key?",
    "options": [
      "'name'",
      "(1, 2)",
      "[1, 2]",
      "42"
    ],
    "answer": "[1, 2]",
    "explanation": "Lists are mutable and unhashable, causing `TypeError: unhashable type: 'list'`.",
    "explanationHinglish": "Samajho: Lists are mutable (in-place change ho sakta hai) and unhashable, causing `TypeError: unhashable type: 'list'`."
  },
  {
    "id": "qz-py-interm-dicts-009",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What is the average time complexity of checking `key in my_dict`?",
    "options": [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    "answer": "O(1)",
    "explanation": "Hash table lookups (`in`, `[]`) run in O(1) average time.",
    "explanationHinglish": "Samajho: Hash table lookups (`in`, `[]`) run in O(1) average time."
  },
  {
    "id": "qz-py-interm-comp-003",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does `(x * 2 for x in range(4))` create?",
    "options": [
      "A tuple",
      "A list",
      "A generator expression",
      "A set"
    ],
    "answer": "A generator expression",
    "explanation": "Round parentheses around a comprehension create a lazy generator object, not a tuple.",
    "explanationHinglish": "Samajho: Round parentheses around a comprehension create a lazy generator object, not a tuple."
  },
  {
    "id": "qz-py-interm-comp-009",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "When should you prefer a normal `for` loop over a list comprehension?",
    "options": [
      "Always avoid comprehensions",
      "When you need side effects (like printing/mutating) or complex multi-branch logic",
      "When the list has > 10 items",
      "Comprehensions are slower"
    ],
    "answer": "When you need side effects (like printing/mutating) or complex multi-branch logic",
    "explanation": "Use comprehensions to transform/filter data into new collections; use regular loops for side effects.",
    "explanationHinglish": "Samajho: Use comprehensions to transform/filter data into new collections; use regular loops for side effects."
  },
  {
    "id": "qz-py-interm-files-001",
    "topic": "files",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What is the main advantage of `with open('data.txt') as f:`?",
    "options": [
      "Reads faster",
      "Automatically closes the file even if an exception occurs",
      "Creates the file if missing in read mode",
      "Encrypts file contents"
    ],
    "answer": "Automatically closes the file even if an exception occurs",
    "explanation": "Context managers guarantee cleanup (`f.close()`) even when errors interrupt the block.",
    "explanationHinglish": "Samajho: Context managers guarantee cleanup (`f.close()`) even jab errors interrupt the block."
  },
  {
    "id": "qz-py-interm-files-003",
    "topic": "files",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does `f.readlines()` return?",
    "options": [
      "One single string",
      "A list of line strings (keeping trailing '\\n')",
      "Number of lines",
      "A dict of line numbers"
    ],
    "answer": "A list of line strings (keeping trailing '\\n')",
    "explanation": "`f.readlines()` returns a list of strings; iterating `for line in f:` avoids loading huge files all at once.",
    "explanationHinglish": "Samajho: `f.readlines()` return karta hai a list of strings; iterating `for line in f:` avoid karta hai loading huge files all at once."
  },
  {
    "id": "qz-py-interm-files-007",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does mode `'x'` do in `open('out.txt', 'x')`?",
    "options": [
      "Opens in binary mode",
      "Creates a new file and fails with FileExistsError if it already exists",
      "Opens read+write",
      "Deletes the file"
    ],
    "answer": "Creates a new file and fails with FileExistsError if it already exists",
    "explanation": "Mode `'x'` guarantees you don't clobber an existing file.",
    "explanationHinglish": "Samajho: Mode `'x'` guarantees you don't clobber an existing file."
  },
  {
    "id": "qz-py-interm-exc-002",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "When does the `else:` block in a `try/except/else/finally` run?",
    "options": [
      "Only if an exception occurred",
      "Only if NO exception occurred in try",
      "Always, even after return",
      "Never"
    ],
    "answer": "Only if NO exception occurred in try",
    "explanation": "`else` runs when `try` completes without error; `finally` runs unconditionally.",
    "explanationHinglish": "Samajho: `else` run hota hai jab `try` completes bina error; `finally` run hota hai unconditionally."
  },
  {
    "id": "qz-py-interm-exc-007",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What is the valid syntax to catch both ValueError and TypeError in one handler?",
    "options": [
      "except ValueError, TypeError:",
      "except (ValueError, TypeError):",
      "except ValueError | TypeError:",
      "except [ValueError, TypeError]:"
    ],
    "answer": "except (ValueError, TypeError):",
    "explanation": "Wrap multiple exception classes in a tuple: `except (ValueError, TypeError):`.",
    "explanationHinglish": "Samajho: Wrap multiple exception classes in a tuple: `except (ValueError, TypeError):`."
  },
  {
    "id": "qz-py-adv-oop-001",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does the first parameter `self` represent in an instance method?",
    "options": [
      "The class itself",
      "The specific instance on which the method is called",
      "A global keyword",
      "The parent class"
    ],
    "answer": "The specific instance on which the method is called",
    "explanation": "`self` refers to the bound object instance receiving the method call.",
    "explanationHinglish": "Samajho: `self` refers to the bound object instance receiving the method call."
  },
  {
    "id": "qz-py-adv-iterators-002",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What exception does `next(it)` raise when an iterator has no more items (and no default is given)?",
    "options": [
      "IndexError",
      "StopIteration",
      "EOFError",
      "ValueError"
    ],
    "answer": "StopIteration",
    "explanation": "Iterators signal completion by raising `StopIteration`.",
    "explanationHinglish": "Samajho: Iterators signal completion by raising `StopIteration`."
  },
  {
    "id": "qz-py-adv-generators-002",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Why is `sum(x*x for x in range(10**7))` better than `sum([x*x for x in range(10**7)])`?",
    "options": [
      "Lists aren't iterable",
      "The generator yields one item at a time without allocating a 10M-element list",
      "Generators run on GPU",
      "Lists overflow integers"
    ],
    "answer": "The generator yields one item at a time without allocating a 10M-element list",
    "explanation": "Generators produce values lazily on demand, keeping memory footprint O(1).",
    "explanationHinglish": "Samajho: Generators produce values lazily on demand, keeping memory footprint O(1)."
  },
  {
    "id": "qz-py-adv-decorators-002",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Why should decorators use `@functools.wraps(fn)` on the inner wrapper function?",
    "options": [
      "Makes it 10x faster",
      "Preserves the original function's __name__ and __doc__",
      "Enables async support",
      "Prevents recursion"
    ],
    "answer": "Preserves the original function's __name__ and __doc__",
    "explanation": "`@functools.wraps(fn)` copies `__name__`, `__doc__`, and signatures onto the wrapper.",
    "explanationHinglish": "Samajho: `@functools.wraps(fn)` copy karta hai `__name__`, `__doc__`, and signatures onto the wrapper."
  },
  {
    "id": "qz-py-adv-modules-001",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Why do Python scripts include `if __name__ == '__main__':`?",
    "options": [
      "Required for syntax",
      "Runs main code only when executed directly, not when imported",
      "Speeds up imports",
      "Makes variables global"
    ],
    "answer": "Runs main code only when executed directly, not when imported",
    "explanation": "Guarding entry code under `__name__ == '__main__'` keeps imports side-effect free.",
    "explanationHinglish": "Samajho: Guarding entry code under `__name__ == '__main__'` rakhta hai imports side-effect free."
  },
  {
    "id": "qz-py-adv-recursion-002",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What happens if a recursive function never reaches a base case?",
    "options": [
      "Returns None",
      "RecursionError (stack overflow)",
      "Infinite loop with no error",
      "SystemExit"
    ],
    "answer": "RecursionError (stack overflow)",
    "explanation": "Infinite recursion exhausts the call stack and raises `RecursionError`.",
    "explanationHinglish": "Samajho: Infinite recursion exhausts the call stack and raises `RecursionError`."
  },
  {
    "id": "qz-py-adv-sorting-002",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does it mean that Python's `sorted()` (Timsort) is stable?",
    "options": [
      "Never crashes on None",
      "Elements with equal keys keep their original relative order",
      "Always runs in O(N)",
      "Sorts strings alphabetically by default"
    ],
    "answer": "Elements with equal keys keep their original relative order",
    "explanation": "Timsort preserves original relative order when sort keys compare equal.",
    "explanationHinglish": "Samajho: Timsort preserves original relative order jab sort keys compare equal."
  },
  {
    "id": "qz-py-adv-searching-002",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What MUST be true about a list before running binary search?",
    "options": [
      "All values must be positive",
      "It must be sorted according to the search order",
      "Length must be a power of 2",
      "No duplicate items allowed"
    ],
    "answer": "It must be sorted according to the search order",
    "explanation": "Binary search relies on monotonic sorted order to discard half the array each step.",
    "explanationHinglish": "Samajho: Binary search relies on monotonic sorted order to discard half the array har step."
  },
  {
    "id": "qz-py-exp-cm-002",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What happens if a custom context manager's `__exit__` method returns `True`?",
    "options": [
      "Re-raises any exception",
      "Suppresses an exception raised inside the with-block",
      "Runs __enter__ again",
      "Triggers SyntaxError"
    ],
    "answer": "Suppresses an exception raised inside the with-block",
    "explanation": "`__exit__` returning `True` signals Python to suppress the exception from the `with` block.",
    "explanationHinglish": "Samajho: `__exit__` returning `True` signals Python to suppress the exception from the `with` block."
  },
  {
    "id": "qz-py-exp-async-002",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "Which function runs multiple awaitables concurrently and collects their results?",
    "options": [
      "asyncio.chain()",
      "asyncio.gather()",
      "asyncio.sleep()",
      "asyncio.fork()"
    ],
    "answer": "asyncio.gather()",
    "explanation": "`asyncio.gather()` schedules coroutines concurrently on the event loop.",
    "explanationHinglish": "Samajho: `asyncio.gather()` schedules coroutines concurrently on the event loop."
  },
  {
    "id": "qz-py-exp-conc-001",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "medium",
    "prompt": "Due to CPython's GIL, which approach truly utilizes multiple CPU cores for heavy CPU-bound Python loops?",
    "options": [
      "threading.Thread",
      "multiprocessing.Process",
      "asyncio",
      "generators"
    ],
    "answer": "multiprocessing.Process",
    "explanation": "Use `threading` or `asyncio` for I/O-bound tasks, and `multiprocessing` for CPU-bound Python work.",
    "explanationHinglish": "Samajho: Use `threading` or `asyncio` for I/O-bound tasks, and `multiprocessing` for CPU-bound Python work."
  },
  {
    "id": "qz-py-exp-meta-002",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What is a metaclass in Python?",
    "options": [
      "A class that inherits from object",
      "A class whose instances are classes themselves",
      "A decorator for functions",
      "An abstract base class only"
    ],
    "answer": "A class whose instances are classes themselves",
    "explanation": "Metaclasses intercept `class` creation (`__new__` / `__init__`) to customize or validate class definitions.",
    "explanationHinglish": "Samajho: Metaclasses intercept `class` creation (`__new__` / `__init__`) to customize or validate class definitions."
  },
  {
    "id": "qz-py-exp-graphs-002",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "When does Dijkstra's shortest-path algorithm fail to guarantee correct shortest paths?",
    "options": [
      "Sparse graphs",
      "Graphs with negative edge weights",
      "Undirected graphs",
      "Graphs with cycles of positive weights"
    ],
    "answer": "Graphs with negative edge weights",
    "explanation": "Negative edge weights break Dijkstra's greedy assumption; use Bellman-Ford instead.",
    "explanationHinglish": "Samajho: Negative edge weights break Dijkstra's greedy assumption; use Bellman-Ford instead."
  },
  {
    "id": "qz-py-exp-dp-002",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "Which two properties make a problem suited for Dynamic Programming?",
    "options": [
      "Sorted input & random pivots",
      "Overlapping subproblems & optimal substructure",
      "Recursion depth < 10 & O(1) space",
      "Prime sizes & hashing"
    ],
    "answer": "Overlapping subproblems & optimal substructure",
    "explanation": "DP pays off when subproblems overlap and optimal solutions compose recursively.",
    "explanationHinglish": "Samajho: DP pays off jab subproblems overlap and optimal solutions compose recursively."
  },
  {
    "id": "qz-cpp-basic-syntax-001",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Every standalone C++ program starts executing inside which function?",
    "options": [
      "start()",
      "main()",
      "run()",
      "init()"
    ],
    "answer": "main()",
    "explanation": "Execution always begins at `int main()`.",
    "explanationHinglish": "Samajho: Execution hamesha begins at `int main()`."
  },
  {
    "id": "qz-cpp-basic-syntax-004",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which directive brings standard input/output streams into a C++ file?",
    "options": [
      "import iostream;",
      "#include <iostream>",
      "using <iostream>;",
      "require('iostream')"
    ],
    "answer": "#include <iostream>",
    "explanation": "`#include <iostream>` provides `std::cin` and `std::cout`.",
    "explanationHinglish": "Samajho: `#include <iostream>` provides `std::cin` and `std::cout`."
  },
  {
    "id": "qz-cpp-basic-syntax-009",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does `return 0;` at the end of `main()` signal to the operating system?",
    "options": [
      "An error happened",
      "Program exited successfully",
      "Restarts main()",
      "Flushes RAM"
    ],
    "answer": "Program exited successfully",
    "explanation": "Exit status `0` indicates successful execution; non-zero indicates failure.",
    "explanationHinglish": "Samajho: Exit status `0` indicates successful execution; non-zero indicates failure."
  },
  {
    "id": "qz-cpp-basic-types-001",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which literal has type `char` in C++?",
    "options": [
      "\"A\"",
      "'A'",
      "`A`",
      "char(A)"
    ],
    "answer": "'A'",
    "explanation": "Single quotes `'A'` denote a `char`; double quotes `\"A\"` denote a string literal.",
    "explanationHinglish": "Samajho: Single quotes `'A'` denote a `char`; double quotes `\"A\"` denote a string literal."
  },
  {
    "id": "qz-cpp-basic-types-006",
    "topic": "types",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Which built-in C++ integer type safely holds numbers around `10^15` (1 quadrillion)?",
    "options": [
      "short",
      "int",
      "long long",
      "char"
    ],
    "answer": "long long",
    "explanation": "Use `long long` when values may exceed 2 billion (~2^31 - 1).",
    "explanationHinglish": "Samajho: Use `long long` jab values may exceed 2 billion (~2^31 - 1)."
  },
  {
    "id": "qz-cpp-basic-io-003",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Why do competitive programmers prefer `'\\n'` over `std::endl` in tight loops?",
    "options": [
      "endl doesn't print a newline",
      "endl flushes the output buffer every time, slowing I/O down",
      "'\\n' clears stdin",
      "endl only works on Windows"
    ],
    "answer": "endl flushes the output buffer every time, slowing I/O down",
    "explanation": "`'\\n'` inserts a newline without forcing an immediate buffer flush like `std::endl`.",
    "explanationHinglish": "Samajho: `'\\n'` inserts a newline bina forcing an immediate buffer flush like `std::endl`."
  },
  {
    "id": "qz-cpp-basic-io-007",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens if you call `getline(cin, line)` right after `cin >> n;`?",
    "options": [
      "Works automatically",
      "getline reads the leftover '\\n' from the first line and returns empty string",
      "Skips the next 2 lines",
      "Throws exception"
    ],
    "answer": "getline reads the leftover '\\n' from the first line and returns empty string",
    "explanation": "Call `cin.ignore()` or `getline(cin >> ws, line)` after `cin >>` to consume the leftover newline.",
    "explanationHinglish": "Samajho: Call `cin.ignore()` or `getline(cin >> ws, line)` ke baad `cin >>` to consume the leftover newline."
  },
  {
    "id": "qz-cpp-basic-operators-003",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which operator stands for logical AND in C++?",
    "options": [
      "and",
      "&&",
      "&",
      "||"
    ],
    "answer": "&&",
    "explanation": "Use `&&` for boolean AND and `||` for boolean OR (`&` and `|` are bitwise).",
    "explanationHinglish": "Samajho: Use `&&` for boolean AND and `||` for boolean OR (`&` and `|` are bitwise)."
  },
  {
    "id": "qz-cpp-basic-operators-007",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does `int x = 5; bool ok = (10 < x < 20);` evaluate to in C++?",
    "options": [
      "false (0)",
      "true (1) — bug!",
      "Compile error",
      "Undefined"
    ],
    "answer": "true (1) — bug!",
    "explanation": "Always write `10 < x && x < 20` in C++, because `<` groups left-to-right into `(10 < x) < 20`.",
    "explanationHinglish": "Samajho: Hamesha write `10 < x && x < 20` in C++, kyunki `<` groups left-to-right into `(10 < x) < 20`."
  },
  {
    "id": "qz-cpp-basic-cond-003",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "In nested `if (a) if (b) x(); else y();` without braces, which `if` does `else` belong to?",
    "options": [
      "The outer `if (a)`",
      "The nearest inner `if (b)`",
      "Compile error",
      "Both"
    ],
    "answer": "The nearest inner `if (b)`",
    "explanation": "`else` always binds to the innermost preceding `if`; braces prevent ambiguity.",
    "explanationHinglish": "Samajho: `else` hamesha binds to the innermost preceding `if`; braces prevent ambiguity."
  },
  {
    "id": "qz-cpp-basic-cond-007",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Which type CANNOT be switched on directly in C++ `switch (val)`?",
    "options": [
      "int",
      "char",
      "std::string",
      "enum"
    ],
    "answer": "std::string",
    "explanation": "C++ `switch` works only on integral/enum values, not `std::string`.",
    "explanationHinglish": "Samajho: C++ `switch` works sirf on integral/enum values, not `std::string`."
  },
  {
    "id": "qz-cpp-basic-loops-003",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "How many times is the body of a `do { ... } while (cond);` loop guaranteed to run?",
    "options": [
      "0 times",
      "At least 1 time",
      "At least 2 times",
      "Depends on compiler"
    ],
    "answer": "At least 1 time",
    "explanation": "`do { ... } while (cond);` always executes its body once before testing `cond`.",
    "explanationHinglish": "Samajho: `do { ... } jabki (cond);` hamesha execute hota hai its body once se pehle testing `cond`."
  },
  {
    "id": "qz-cpp-basic-loops-007",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens with `for (int i = 0; i < 5; i++); cout << i;`?",
    "options": [
      "Prints 01234",
      "Semicolon creates an empty loop body, then compile error on `i` out of scope",
      "Prints 5",
      "Infinite loop"
    ],
    "answer": "Semicolon creates an empty loop body, then compile error on `i` out of scope",
    "explanation": "An accidental semicolon after `for (...)` makes the loop body empty!",
    "explanationHinglish": "Samajho: An accidental semicolon ke baad `for (...)` makes the loop body empty!"
  },
  {
    "id": "qz-cpp-basic-arrays-001",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "For `int a[4] = {10, 20, 30, 40};`, what is `a[3]`?",
    "options": [
      "30",
      "40",
      "0",
      "Out of bounds"
    ],
    "answer": "40",
    "explanation": "C++ arrays are 0-indexed, so index `N - 1` is the final element.",
    "explanationHinglish": "Samajho: C++ arrays are 0-indexed, so index `N - 1` is the final element."
  },
  {
    "id": "qz-cpp-basic-arrays-004",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens if you read `arr[10]` on `int arr[5]` in C++?",
    "options": [
      "Always throws IndexOutOfBoundsException",
      "Undefined behavior (garbage value or crash)",
      "Returns -1",
      "Resizes array automatically"
    ],
    "answer": "Undefined behavior (garbage value or crash)",
    "explanation": "Accessing past raw array bounds causes Undefined Behavior; prefer `std::vector` or `std::array::at()` when bounds safety is needed.",
    "explanationHinglish": "Samajho: Accessing past raw array bounds causes Undefined Behavior; prefer `std::vector` or `std::array::at()` jab bounds safety is needed."
  },
  {
    "id": "qz-cpp-basic-strings-003",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which expression fails to compile in C++?",
    "options": [
      "string(\"a\") + \"b\"",
      "\"a\" + string(\"b\")",
      "\"a\" + \"b\"",
      "string s = \"ab\";"
    ],
    "answer": "\"a\" + \"b\"",
    "explanation": "At least one side of `+` must be a `std::string` object for string concatenation.",
    "explanationHinglish": "Samajho: At least one side of `+` zaroor hona chahiye — be a `std::string` object for string concatenation."
  },
  {
    "id": "qz-cpp-basic-strings-007",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Which `<string>` function converts `\"123\"` into an `int`?",
    "options": [
      "int(\"123\")",
      "stoi(\"123\")",
      "parse_int(\"123\")",
      "atoi_str(\"123\")"
    ],
    "answer": "stoi(\"123\")",
    "explanation": "`std::stoi` parses a `std::string` to `int`; `std::to_string` converts numbers back to string.",
    "explanationHinglish": "Samajho: `std::stoi` parses a `std::string` to `int`; `std::to_string` converts numbers back to string."
  },
  {
    "id": "qz-cpp-interm-fn-001",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which allows two C++ functions to share the same name `printVal`?",
    "options": [
      "Different return types only",
      "Different parameter types or parameter counts",
      "Different variable names inside",
      "Cannot share names in C++"
    ],
    "answer": "Different parameter types or parameter counts",
    "explanation": "Function overloading resolves calls based on parameter types and arity.",
    "explanationHinglish": "Samajho: Function overloading resolves calls based on parameter types and arity."
  },
  {
    "id": "qz-cpp-interm-fn-007",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does the `inline` keyword primarily permit in modern C++ headers?",
    "options": [
      "Prevents recursion",
      "Allows defining the same function in multiple translation units (headers) without ODR linker errors",
      "Runs the function on a separate thread",
      "Makes variables global"
    ],
    "answer": "Allows defining the same function in multiple translation units (headers) without ODR linker errors",
    "explanation": "`inline` lets headers share function definitions safely across multiple `.cpp` compilation units.",
    "explanationHinglish": "Samajho: `inline` lets headers share function definitions safely across multiple `.cpp` compilation units."
  },
  {
    "id": "qz-cpp-interm-ref-003",
    "topic": "references",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which statement about C++ lvalue references (`int& r`) is TRUE?",
    "options": [
      "Can be initialized to nullptr",
      "Must be initialized when declared and cannot be rebound to another object later",
      "Always takes 8 extra bytes like a vector",
      "Only works on globals"
    ],
    "answer": "Must be initialized when declared and cannot be rebound to another object later",
    "explanation": "Lvalue references must bind to a valid object at initialization and remain bound to it.",
    "explanationHinglish": "Samajho: Lvalue references zaroor hona chahiye — bind to a valid object at initialization and remain bound to it."
  },
  {
    "id": "qz-cpp-interm-ref-007",
    "topic": "references",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "Why is `int& bad() { int x = 5; return x; }` dangerous?",
    "options": [
      "x is copied slowly",
      "x is destroyed when bad() returns, leaving a dangling reference (UB)",
      "Compile error always",
      "x becomes static"
    ],
    "answer": "x is destroyed when bad() returns, leaving a dangling reference (UB)",
    "explanation": "Never return a reference or pointer to a local stack variable.",
    "explanationHinglish": "Samajho: Kabhi bhi nahi — return a reference or pointer to a local stack variable."
  },
  {
    "id": "qz-cpp-interm-ptr-001",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Given `int x = 10; int* p = &x;`, what does `*p` mean?",
    "options": [
      "Memory address of p",
      "Value stored at the address p points to (10)",
      "Multiplies p",
      "Declares a reference"
    ],
    "answer": "Value stored at the address p points to (10)",
    "explanation": "`&` gets an address; `*` on an existing pointer dereferences it.",
    "explanationHinglish": "Samajho: `&` gets an address; `*` on an existing pointer dereferences it."
  },
  {
    "id": "qz-cpp-interm-ptr-007",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens if you evaluate `*p` when `p == nullptr`?",
    "options": [
      "Returns 0",
      "Undefined behavior (typically segmentation fault / crash)",
      "Allocates memory automatically",
      "Converts to bool false"
    ],
    "answer": "Undefined behavior (typically segmentation fault / crash)",
    "explanation": "Always check `if (p != nullptr)` before dereferencing an optional pointer.",
    "explanationHinglish": "Samajho: Hamesha check `if (p != nullptr)` se pehle dereferencing an optional pointer."
  },
  {
    "id": "qz-cpp-interm-struct-001",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What is the ONLY built-in language difference between `struct` and `class` in C++?",
    "options": [
      "structs cannot have methods",
      "struct members & inheritance default to `public`, class defaults to `private`",
      "structs live on the heap",
      "structs cannot have constructors"
    ],
    "answer": "struct members & inheritance default to `public`, class defaults to `private`",
    "explanation": "`struct` defaults to `public` access; `class` defaults to `private`.",
    "explanationHinglish": "Samajho: `struct` defaults to `public` access; `class` defaults to `private`."
  },
  {
    "id": "qz-cpp-interm-struct-007",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "How should you pass a large `struct BigData` to a read-only helper function?",
    "options": [
      "BigData d",
      "const BigData& d",
      "BigData* d only",
      "static BigData d"
    ],
    "answer": "const BigData& d",
    "explanation": "`const T&` avoids expensive copies while preventing accidental edits.",
    "explanationHinglish": "Samajho: `const T&` avoid karta hai expensive copy karta hai jabki preventing accidental edits."
  },
  {
    "id": "qz-cpp-interm-cls-001",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Inside a `class`, what visibility applies to members declared before any `public:` or `private:` label?",
    "options": [
      "public",
      "private",
      "protected",
      "static"
    ],
    "answer": "private",
    "explanation": "Members at the top of a `class` default to `private` until `public:` or `protected:` appears.",
    "explanationHinglish": "Samajho: Members at the top of a `class` default to `private` until `public:` or `protected:` appears."
  },
  {
    "id": "qz-cpp-interm-cls-007",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Inside a non-const member function of `class Hero`, what is `this`?",
    "options": [
      "A reference Hero&",
      "A pointer Hero*",
      "A copy of Hero",
      "The parent class"
    ],
    "answer": "A pointer Hero*",
    "explanation": "`this` is a pointer to the current object (`Hero* const`), so use `this->member`.",
    "explanationHinglish": "Samajho: `this` is a pointer to the current object (`Hero* const`), so use `this->member`."
  },
  {
    "id": "qz-cpp-interm-vec-003",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What is the difference between `v.size()` and `v.capacity()` on `std::vector`?",
    "options": [
      "No difference",
      "size is active elements; capacity is allocated buffer slots before reallocation",
      "capacity is always smaller",
      "size includes bytes"
    ],
    "answer": "size is active elements; capacity is allocated buffer slots before reallocation",
    "explanation": "`reserve(n)` increases capacity upfront without changing `.size()`.",
    "explanationHinglish": "Samajho: `reserve(n)` increases capacity upfront bina changing `.size()`."
  },
  {
    "id": "qz-cpp-interm-vec-007",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What can happen to an iterator/reference into a `std::vector` after `v.push_back(x)`?",
    "options": [
      "Nothing ever",
      "It may become invalidated if capacity grew and elements moved in memory",
      "Automatically updates to new buffer",
      "Turns into nullptr"
    ],
    "answer": "It may become invalidated if capacity grew and elements moved in memory",
    "explanation": "Reallocation invalidates pointers, references, and iterators pointing into a `vector`.",
    "explanationHinglish": "Samajho: Reallocation invalidates pointers, references, and iterators pointing into a `vector`."
  },
  {
    "id": "qz-cpp-interm-files-001",
    "topic": "files",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "Which header provides `std::ifstream` and `std::ofstream`?",
    "options": [
      "<iostream>",
      "<fstream>",
      "<sstream>",
      "<cstdio>"
    ],
    "answer": "<fstream>",
    "explanation": "`<fstream>` defines `ifstream` (input), `ofstream` (output), and `fstream` (both).",
    "explanationHinglish": "Samajho: `<fstream>` defines `ifstream` (input), `ofstream` (output), and `fstream` (both)."
  },
  {
    "id": "qz-cpp-interm-files-004",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Why is `while (!fin.eof())` considered an anti-pattern in C++?",
    "options": [
      "Compile error",
      "eof() only becomes true AFTER a failed read past the end, processing the last item twice",
      "Skips the first line",
      "Truncates the file"
    ],
    "answer": "eof() only becomes true AFTER a failed read past the end, processing the last item twice",
    "explanation": "Testing `while (fin >> x)` checks stream health immediately after attempting each read.",
    "explanationHinglish": "Samajho: Testing `jabki (fin >> x)` check karta hai stream health immediately ke baad attempting har read."
  },
  {
    "id": "qz-cpp-interm-files-009",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Which flag prevents newline translation when reading/writing raw bytes (images, structs)?",
    "options": [
      "std::ios::raw",
      "std::ios::binary",
      "std::ios::bytes",
      "std::ios::fast"
    ],
    "answer": "std::ios::binary",
    "explanation": "Always pass `std::ios::binary` for non-text files.",
    "explanationHinglish": "Samajho: Hamesha pass `std::ios::binary` for non-text files."
  },
  {
    "id": "qz-cpp-adv-oop-001",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens when calling `basePtr->speak()` on a derived object if `speak()` is NOT declared `virtual`?",
    "options": [
      "Calls derived version anyway",
      "Static dispatch calls Base::speak() instead of Derived::speak()",
      "Throws runtime_error",
      "Won't compile"
    ],
    "answer": "Static dispatch calls Base::speak() instead of Derived::speak()",
    "explanation": "Mark base polymorphic methods `virtual` and derived overrides `override` for dynamic dispatch.",
    "explanationHinglish": "Samajho: Mark base polymorphic methods `virtual` and derived overrides `override` for dynamic dispatch."
  },
  {
    "id": "qz-cpp-adv-tpl-002",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "When does the C++ compiler type-check and instantiate a template function?",
    "options": [
      "At runtime via reflection",
      "At compile time for each concrete type it is called with",
      "Only inside .cpp files",
      "During linking only"
    ],
    "answer": "At compile time for each concrete type it is called with",
    "explanation": "Template definitions generally live in headers so the compiler can instantiate them at call sites.",
    "explanationHinglish": "Samajho: Template definitions generally live in headers so the compiler can instantiate them at call sites."
  },
  {
    "id": "qz-cpp-adv-stl-002",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What is the key performance difference between `std::map` and `std::unordered_map`?",
    "options": [
      "map is O(1), unordered_map is O(N)",
      "map is O(log N) ordered tree; unordered_map is O(1) avg hash table",
      "unordered_map sorts keys",
      "No difference"
    ],
    "answer": "map is O(log N) ordered tree; unordered_map is O(1) avg hash table",
    "explanation": "Pick `unordered_map` for fast average O(1) lookups when sorted key order isn't needed.",
    "explanationHinglish": "Samajho: Pick `unordered_map` for fast average O(1) lookups jab sorted key order isn't needed."
  },
  {
    "id": "qz-cpp-adv-mem-001",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Where is `int x = 10;` allocated inside a function?",
    "options": [
      "Heap",
      "Stack",
      "Static data segment",
      "GPU"
    ],
    "answer": "Stack",
    "explanation": "Stack allocations clean up automatically at `}`; manual `new` allocates on the heap.",
    "explanationHinglish": "Samajho: Stack allocations clean up automatically at `}`; manual `new` allocates on the heap."
  },
  {
    "id": "qz-cpp-adv-mem-003",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What causes a memory leak in C++?",
    "options": [
      "Declaring large stack arrays",
      "Losing all pointers to heap memory allocated with `new` before calling `delete`",
      "Using `const&` parameters",
      "Returning by value"
    ],
    "answer": "Losing all pointers to heap memory allocated with `new` before calling `delete`",
    "explanation": "Using RAII containers (`vector`, `unique_ptr`) prevents leaks even when exceptions throw.",
    "explanationHinglish": "Samajho: Using RAII containers (`vector`, `unique_ptr`) rokta hai leaks even jab exceptions throw."
  },
  {
    "id": "qz-cpp-adv-sp-001",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "Which smart pointer enforces single unique ownership and cannot be copied?",
    "options": [
      "std::shared_ptr",
      "std::unique_ptr",
      "std::weak_ptr",
      "std::raw_ptr"
    ],
    "answer": "std::unique_ptr",
    "explanation": "`std::unique_ptr` owns its heap object exclusively and frees it automatically.",
    "explanationHinglish": "Samajho: `std::unique_ptr` owns its heap object exclusively and frees it automatically."
  },
  {
    "id": "qz-cpp-adv-rec-002",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What fails if recursion goes 10,000,000 levels deep in C++?",
    "options": [
      "Heap overflow",
      "Stack overflow (segmentation fault)",
      "Silent truncation",
      "Integer wrap"
    ],
    "answer": "Stack overflow (segmentation fault)",
    "explanation": "Deep recursion risks stack overflow; convert tail/deep chains to an explicit loop or stack.",
    "explanationHinglish": "Samajho: Deep recursion risks stack overflow; convert tail/deep chains to an explicit loop or stack."
  },
  {
    "id": "qz-cpp-adv-sort-002",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "Why must custom `std::sort` comparators use `<` (strict) instead of `<=`?",
    "options": [
      "`<=` is slower",
      "`<=` violates strict weak ordering and can crash or loop infinitely in Introsort",
      "`<=` reverses order",
      "C++ forbids `<=`"
    ],
    "answer": "`<=` violates strict weak ordering and can crash or loop infinitely in Introsort",
    "explanation": "Comparators must return `false` when two elements are equal (`a < b`, never `a <= b`).",
    "explanationHinglish": "Samajho: Comparators zaroor hona chahiye — return `false` jab two elements are equal (`a < b`, never `a <= b`)."
  },
  {
    "id": "qz-cpp-adv-search-002",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "Why write `int mid = lo + (hi - lo) / 2;` instead of `(lo + hi) / 2` in C++?",
    "options": [
      "Shorter syntax",
      "Prevents signed 32-bit integer overflow when lo + hi > INT_MAX",
      "Faster division",
      "Works on unsorted arrays"
    ],
    "answer": "Prevents signed 32-bit integer overflow when lo + hi > INT_MAX",
    "explanation": "`lo + (hi - lo) / 2` (or `std::midpoint` in C++20) avoids signed overflow.",
    "explanationHinglish": "Samajho: `lo + (hi - lo) / 2` (or `std::midpoint` in C++20) avoid karta hai signed overflow."
  },
  {
    "id": "qz-cpp-exp-move-001",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does `std::move(x)` do at runtime?",
    "options": [
      "Copies all bytes",
      "Unconditionally casts `x` to an rvalue reference so move constructors can steal resources",
      "Deletes x immediately",
      "Moves x to CPU cache"
    ],
    "answer": "Unconditionally casts `x` to an rvalue reference so move constructors can steal resources",
    "explanation": "`std::move` is a static cast to `T&&`, allowing callers to transfer buffers without deep copies.",
    "explanationHinglish": "Samajho: `std::move` is a static cast to `T&&`, allowing callers to transfer buffers bina deep copies."
  },
  {
    "id": "qz-cpp-exp-lam-003",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "By default, why can't a `[x]` value-capture lambda modify `x` inside its body?",
    "options": [
      "Value captures are deleted",
      "A lambda's `operator()` is `const` by default; add `mutable` after `()` to modify its own copy",
      "Only pointers can change",
      "Syntax forbids it"
    ],
    "answer": "A lambda's `operator()` is `const` by default; add `mutable` after `()` to modify its own copy",
    "explanation": "`mutable` allows modifying value-captured state inside the closure object.",
    "explanationHinglish": "Samajho: `mutable (in-place change ho sakta hai)` allows modifying value-captured state ke andar the closure object."
  },
  {
    "id": "qz-cpp-exp-conc-001",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What happens if a `std::thread t` goes out of scope without calling `.join()` or `.detach()`?",
    "options": [
      "Joins automatically",
      "`std::terminate()` aborts the program",
      "Continues silently",
      "Compiles away"
    ],
    "answer": "`std::terminate()` aborts the program",
    "explanation": "Always `.join()` a `std::thread` before destruction (or use C++20 `std::jthread`).",
    "explanationHinglish": "Samajho: Hamesha `.join()` a `std::thread` se pehle destruction (or use C++20 `std::jthread`)."
  },
  {
    "id": "qz-cpp-exp-mod-003",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does marking a function or variable `constexpr` enable?",
    "options": [
      "Disables optimization",
      "Allows evaluation at compile time when inputs are constant expressions",
      "Allocates on heap",
      "Turns off type checking"
    ],
    "answer": "Allows evaluation at compile time when inputs are constant expressions",
    "explanation": "`constexpr` enables zero-runtime-cost compile-time computation and constants.",
    "explanationHinglish": "Samajho: `constexpr` enables zero-runtime-cost compile-time computation and constants."
  },
  {
    "id": "qz-cpp-exp-graphs-003",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "Why do C++ competitive programmers write `priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>>` for Dijkstra?",
    "options": [
      "Defaults to min-heap",
      "`std::priority_queue` defaults to a MAX-heap, and `greater<>` flips it to a MIN-heap",
      "Avoids pairs",
      "Sorts graph edges"
    ],
    "answer": "`std::priority_queue` defaults to a MAX-heap, and `greater<>` flips it to a MIN-heap",
    "explanation": "`std::priority_queue` is a max-heap by default; pass `greater<>` (or negate distances) for a min-heap.",
    "explanationHinglish": "Samajho: `std::priority_queue` is a max-heap by default; pass `greater<>` (or negate distances) for a min-heap."
  },
  {
    "id": "qz-cpp-exp-dp-003",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "When optimizing 0/1 Knapsack to a 1D `dp[w]` array, why must weight `w` loop DOWNWARDS from `W` to `wt`?",
    "options": [
      "Cache locality only",
      "So each item is used at most once instead of multiple times per row",
      "Avoids negative indices",
      "Required by C++"
    ],
    "answer": "So each item is used at most once instead of multiple times per row",
    "explanation": "Iterating weight backwards reads strictly from the previous item's state.",
    "explanationHinglish": "Samajho: Iterating weight backwards reads strictly from the previous item's state."
  },
  {
    "id": "qz-place-001",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "easy",
    "prompt": "What is the worst-case time complexity of Binary Search on a sorted array of size N?",
    "options": [
      "O(N)",
      "O(log N)",
      "O(N log N)",
      "O(1)"
    ],
    "answer": "O(log N)",
    "explanation": "Halving the search space each iteration yields O(log2 N) steps.",
    "explanationHinglish": "Har step me search range aadhi hoti jaati hai, isliye worst case O(log N) hota hai."
  },
  {
    "id": "qz-place-002",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "easy",
    "prompt": "Which data structure uses LIFO (Last In, First Out) ordering?",
    "options": [
      "Queue",
      "Stack",
      "Heap",
      "Hash Table"
    ],
    "answer": "Stack",
    "explanation": "Stacks push and pop from the same top end.",
    "explanationHinglish": "Stack me jo item sabse aakhir me jaata hai woh sabse pehle bahar aata hai (LIFO)."
  },
  {
    "id": "qz-place-003",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "easy",
    "prompt": "Which traversal of a Binary Search Tree (BST) produces sorted ascending values?",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Level order"
    ],
    "answer": "Inorder",
    "explanation": "Inorder visits Left -> Root -> Right, yielding sorted order in a BST.",
    "explanationHinglish": "BST me Inorder traversal (Left, Root, Right) hamesha sorted order me elements deta hai."
  },
  {
    "id": "qz-place-004",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "What is the worst-case time complexity of QuickSort?",
    "options": [
      "O(N log N)",
      "O(N^2)",
      "O(N)",
      "O(log N)"
    ],
    "answer": "O(N^2)",
    "explanation": "Already-sorted arrays with poor pivot choices degrade QuickSort to O(N^2).",
    "explanationHinglish": "Agar har baar sabse chhota/bada pivot choose ho toh QuickSort O(N^2) tak gir sakta hai."
  },
  {
    "id": "qz-place-005",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "Which sorting algorithm is guaranteed O(N log N) worst-case AND stable?",
    "options": [
      "QuickSort",
      "HeapSort",
      "MergeSort",
      "Selection Sort"
    ],
    "answer": "MergeSort",
    "explanation": "MergeSort always splits in half and merges stably in O(N log N).",
    "explanationHinglish": "MergeSort hamesha O(N log N) rehta hai aur equal elements ka order preserve karta hai."
  },
  {
    "id": "qz-place-006",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "Which graph traversal guarantees shortest paths in unweighted graphs?",
    "options": [
      "DFS",
      "BFS",
      "Topological Sort",
      "Prim's Algorithm"
    ],
    "answer": "BFS",
    "explanation": "BFS explores vertices level by level in order of edge distance.",
    "explanationHinglish": "Unweighted graph me BFS level-wise chalta hai isliye pehli baar milne wala path sabse chhota hota hai."
  },
  {
    "id": "qz-place-007",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "What data structure detects cycles in an undirected graph efficiently with Union-Find?",
    "options": [
      "Disjoint Set Union (DSU)",
      "Trie",
      "Circular Queue",
      "Deque"
    ],
    "answer": "Disjoint Set Union (DSU)",
    "explanation": "DSU with path compression + union by rank handles connectivity in ~O(alpha(N)).",
    "explanationHinglish": "DSU do nodes ke sets ko fast merge aur cycle detect karne ke liye best hai."
  },
  {
    "id": "qz-place-008",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "hard",
    "prompt": "When does Dijkstra's algorithm produce incorrect shortest paths?",
    "options": [
      "Disconnected graph",
      "Negative edge weights",
      "Dense graphs",
      "Self-loops of weight 5"
    ],
    "answer": "Negative edge weights",
    "explanation": "Negative edges can lower a path distance after a node was already finalized.",
    "explanationHinglish": "Negative edges aane par Dijkstra ki greedy assumption toot jaati hai; tab Bellman-Ford lagta hai."
  },
  {
    "id": "qz-place-009",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "What is the time complexity to insert and find an element in a Balanced BST (e.g. AVL / std::set)?",
    "options": [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    "answer": "O(log N)",
    "explanation": "Tree height stays O(log N) due to self-balancing rotations.",
    "explanationHinglish": "Self-balancing BST ki height log N rehti hai isliye insert/search O(log N) me hota hai."
  },
  {
    "id": "qz-place-010",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "Which data structure powers BFS?",
    "options": [
      "Stack",
      "Queue",
      "Priority Queue",
      "Hash Set"
    ],
    "answer": "Queue",
    "explanation": "BFS processes vertices in FIFO discovery order using a Queue.",
    "explanationHinglish": "BFS me pehle aane wale nodes ko pehle explore karne ke liye Queue use hoti hai."
  },
  {
    "id": "qz-place-011",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "hard",
    "prompt": "What is the time complexity of building a binary heap from an unsorted array of N elements using bottom-up heapify?",
    "options": [
      "O(N log N)",
      "O(N)",
      "O(log N)",
      "O(N^2)"
    ],
    "answer": "O(N)",
    "explanation": "Most nodes sit near leaves and sift down very few levels, converging to O(N).",
    "explanationHinglish": "Bottom-up heapify neeche ke nodes par kam kaam karta hai, isliye total complexity O(N) aati hai."
  },
  {
    "id": "qz-place-012",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "Which technique turns exponential overlapping recursive subproblems into polynomial time?",
    "options": [
      "Greedy",
      "Dynamic Programming (Memoization/Tabulation)",
      "Binary Search",
      "Bitmasking only"
    ],
    "answer": "Dynamic Programming (Memoization/Tabulation)",
    "explanation": "Caching subproblem states avoids recomputing the same state exponentially.",
    "explanationHinglish": "Bar-bar aane wale subproblems ka result store karke DP complexity ko polynomial bana deta hai."
  },
  {
    "id": "qz-place-013",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "medium",
    "prompt": "Floyd's Tortoise and Hare algorithm solves which classic linked-list problem in O(1) space?",
    "options": [
      "Reverse list",
      "Cycle detection & finding middle",
      "Merge sort",
      "Clone random pointer"
    ],
    "answer": "Cycle detection & finding middle",
    "explanation": "Moving fast by 2 and slow by 1 guarantees they meet if a cycle exists.",
    "explanationHinglish": "Fast (2 step) aur slow (1 step) pointers bina extra space ke cycle detect kar lete hain."
  },
  {
    "id": "qz-place-014",
    "topic": "dsa",
    "language": "dsa",
    "difficulty": "hard",
    "prompt": "What is the time complexity of Trie search for a word of length L?",
    "options": [
      "O(N * L)",
      "O(L)",
      "O(log N)",
      "O(1) regardless of L"
    ],
    "answer": "O(L)",
    "explanation": "Lookup steps through one node per character in the word.",
    "explanationHinglish": "Trie me search sirf word ki length L par depend karta hai, total words N par nahi."
  },
  {
    "id": "qz-place-015",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "easy",
    "prompt": "High training accuracy (99%) paired with low validation accuracy (62%) indicates:",
    "options": [
      "Underfitting (High Bias)",
      "Overfitting (High Variance)",
      "Optimal generalization",
      "Vanishing gradient"
    ],
    "answer": "Overfitting (High Variance)",
    "explanation": "The model memorized training noise instead of learning general patterns.",
    "explanationHinglish": "Training par 99% aur validation par kam accuracy matlab model ne data ratta maar liya hai (Overfitting)."
  },
  {
    "id": "qz-place-016",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "Which regularization method tends to drive irrelevant feature weights to EXACT zero (feature selection)?",
    "options": [
      "L2 (Ridge)",
      "L1 (Lasso)",
      "Dropout",
      "Batch Normalization"
    ],
    "answer": "L1 (Lasso)",
    "explanation": "L1 penalty's diamond constraint corners encourage sparse exact-zero weights.",
    "explanationHinglish": "L1 (Lasso) regularization faltu features ke weights ko exact 0 kar deta hai."
  },
  {
    "id": "qz-place-017",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "For an imbalanced medical dataset (1% positive cases), which metric is MORE informative than Accuracy?",
    "options": [
      "Mean Absolute Error",
      "Precision, Recall & F1-Score / PR-AUC",
      "R-squared",
      "Cosine distance"
    ],
    "answer": "Precision, Recall & F1-Score / PR-AUC",
    "explanation": "Predicting all-negative gets 99% accuracy while catching 0 positive cases.",
    "explanationHinglish": "99% negative wale data me F1-Score aur Recall batate hain ki positive cases sahi pakde gaye ya nahi."
  },
  {
    "id": "qz-place-018",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "What problem does ReLU (`max(0, x)`) help mitigate compared to Sigmoid in deep networks?",
    "options": [
      "Exploding dataset size",
      "Vanishing gradients for positive inputs",
      "Non-linear outputs",
      "Integer overflow"
    ],
    "answer": "Vanishing gradients for positive inputs",
    "explanation": "ReLU has derivative 1 for x > 0 instead of shrinking < 0.25 like sigmoid.",
    "explanationHinglish": "Sigmoid deep layers me gradient ko bahut chhota kar deta hai, jabki ReLU positive side me gradient 1 rakhta hai."
  },
  {
    "id": "qz-place-019",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "easy",
    "prompt": "Why do we split data into Train, Validation, and Test sets?",
    "options": [
      "Make training slower",
      "Tune hyperparameters on Validation while keeping Test strictly unseen for final evaluation",
      "Increase dataset rows",
      "Avoid normalization"
    ],
    "answer": "Tune hyperparameters on Validation while keeping Test strictly unseen for final evaluation",
    "explanation": "Evaluating hyperparameters on the Test set leaks test information.",
    "explanationHinglish": "Validation se parameters tune hote hain aur Test set bilkul untouched rakha jaata hai asli score naapne ke liye."
  },
  {
    "id": "qz-place-020",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "What is the core difference between Random Forest and Gradient Boosting (e.g. XGBoost)?",
    "options": [
      "Random Forest uses deep learning",
      "Random Forest trains independent trees in parallel (Bagging); Boosting trains trees sequentially correcting prior errors",
      "Boosting only works on images",
      "Random Forest has no hyperparameters"
    ],
    "answer": "Random Forest trains independent trees in parallel (Bagging); Boosting trains trees sequentially correcting prior errors",
    "explanation": "Bagging reduces variance via averaging; Boosting reduces bias sequentially.",
    "explanationHinglish": "Random Forest parallel trees banata hai (variance kam), Boosting ek ke baad ek pichli galti sudharta hai (bias kam)."
  },
  {
    "id": "qz-place-021",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "hard",
    "prompt": "In Transformers, why do we scale dot-product attention by `1 / sqrt(d_k)`?",
    "options": [
      "Speed up matrix allocation",
      "Prevent large dot products from pushing Softmax into tiny-gradient saturation regions",
      "Normalize batch size",
      "Replace positional encoding"
    ],
    "answer": "Prevent large dot products from pushing Softmax into tiny-gradient saturation regions",
    "explanation": "As dimension d_k grows, dot product variance grows by d_k, saturating softmax.",
    "explanationHinglish": "Badi dimension par dot product bada ho jaata hai jisse Softmax ke gradients vanish hone lagte hain, isliye `sqrt(d_k)` se divide karte hain."
  },
  {
    "id": "qz-place-022",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "In K-Means clustering, what does Elbow Method plot to pick K?",
    "options": [
      "Accuracy vs Epoch",
      "Within-Cluster Sum of Squares (Inertia) vs K",
      "Precision vs Recall",
      "ROC Curve"
    ],
    "answer": "Within-Cluster Sum of Squares (Inertia) vs K",
    "explanation": "The bend ('elbow') marks diminishing returns from adding more clusters.",
    "explanationHinglish": "Inertia (WCSS) vs K ke graph me jahan curve mudta hai wahi optimal K maana jaata hai."
  },
  {
    "id": "qz-place-023",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "easy",
    "prompt": "Which loss function is standard for multi-class classification with Softmax outputs?",
    "options": [
      "Mean Squared Error",
      "Categorical Cross-Entropy",
      "Hinge Loss only",
      "Huber Loss"
    ],
    "answer": "Categorical Cross-Entropy",
    "explanation": "Cross-entropy strongly penalizes confident wrong probability predictions.",
    "explanationHinglish": "Multi-class probability classification me Categorical Cross-Entropy sabse accurate gradient deta hai."
  },
  {
    "id": "qz-place-024",
    "topic": "aiml",
    "language": "aiml",
    "difficulty": "medium",
    "prompt": "Why should StandardScaler / MinMaxScaler be `fit` ONLY on training data, then `transform`ed on test data?",
    "options": [
      "Saves 2 lines of code",
      "Prevents data leakage of test set mean/variance into training",
      "Test set has strings",
      "Fixes imbalanced labels"
    ],
    "answer": "Prevents data leakage of test set mean/variance into training",
    "explanation": "Using test statistics during fitting leaks future distribution info.",
    "explanationHinglish": "Test data ka mean/std training me use karne se data leakage ho jaata hai, isliye sirf train par fit karo."
  },
  {
    "id": "qz-code-py-basic-variables-002",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "16",
      "14",
      "17"
    ],
    "answer": "15",
    "explanation": "Variables in Python are labels bound to values; reassigning coins updates it to 15.",
    "explanationHinglish": "Samajho: Variables in Python are labels bound to values; reassigning coins updates it to 15.",
    "code": "coins = 10\ncoins = coins + 5\nprint(coins)"
  },
  {
    "id": "qz-code-py-basic-variables-004",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "Rebinding x to 10 points x at a new object; y still holds 4.",
    "explanationHinglish": "Samajho: Rebinding x to 10 points x at a new object; y still holds 4.",
    "code": "x = 4\ny = x\nx = 10\nprint(y)"
  },
  {
    "id": "qz-code-py-basic-variables-009",
    "topic": "variables",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "Multiple assignment binds each variable by position.",
    "explanationHinglish": "Samajho: Multiple assignment binds har variable by position.",
    "code": "x, y, z = 1, 2, 3\nprint(x + z)"
  },
  {
    "id": "qz-code-py-basic-types-002",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "True equals 1 and False equals 0 in numeric expressions, yielding 2.",
    "explanationHinglish": "Samajho: True equals 1 and False equals 0 in numeric expressions, yielding 2.",
    "code": "print(True + True + False)"
  },
  {
    "id": "qz-code-py-basic-types-004",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "float",
      "taolf",
      "FLOAT",
      "float0"
    ],
    "answer": "float",
    "explanation": "In Python 3, / always produces a float (4.0), while // produces floor division.",
    "explanationHinglish": "Samajho: In Python 3, / hamesha banata hai a float (4.0), jabki // banata hai floor division.",
    "code": "x = 8 / 2\nprint(type(x).__name__)"
  },
  {
    "id": "qz-code-py-basic-types-009",
    "topic": "types",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "STR",
      "rts",
      "str0",
      "str"
    ],
    "answer": "str",
    "explanation": "Python is dynamically typed: values carry types, not variable names.",
    "explanationHinglish": "Samajho: Python is dynamically typed: values carry types, not variable names.",
    "code": "box = 5\nbox = 'five'\nprint(type(box).__name__)"
  },
  {
    "id": "qz-code-py-basic-io-001",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "a-b-c",
      "A-B-C0",
      "A-B-C",
      "C-B-A"
    ],
    "answer": "A-B-C",
    "explanation": "print()'s sep parameter sets what appears between positional arguments.",
    "explanationHinglish": "Samajho: print()'s sep parameter sets what appears ke beech positional arguments.",
    "code": "print('A', 'B', 'C', sep='-')"
  },
  {
    "id": "qz-code-py-basic-io-002",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "veD iH",
      "Hi Dev",
      "hi dev",
      "Hi Dev0"
    ],
    "answer": "Hi Dev",
    "explanation": "Setting end=' ' replaces the newline with a space.",
    "explanationHinglish": "Samajho: Setting end=' ' replaces the newline with a space.",
    "code": "print('Hi', end=' ')\nprint('Dev')"
  },
  {
    "id": "qz-code-py-basic-io-006",
    "topic": "input_output",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3x4=12",
      "3x4=120",
      "21=4x3",
      "3X4=12"
    ],
    "answer": "3x4=12",
    "explanation": "Any valid Python expression can sit inside {} in an f-string.",
    "explanationHinglish": "Samajho: Any valid Python expression can sit ke andar {} in an f-string.",
    "code": "x = 3\ny = 4\nprint(f'{x}x{y}={x*y}')"
  },
  {
    "id": "qz-code-py-basic-operators-001",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "// performs integer (floor) division, returning 3.",
    "explanationHinglish": "Samajho: // performs integer (floor) division, returning 3.",
    "code": "print(17 // 5)"
  },
  {
    "id": "qz-code-py-basic-operators-002",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "The modulo operator % computes the remainder of 17 divided by 5.",
    "explanationHinglish": "Samajho: The modulo operator % computes the remainder of 17 divided by 5.",
    "code": "print(17 % 5)"
  },
  {
    "id": "qz-code-py-basic-operators-006",
    "topic": "operators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true",
      "True",
      "eurT",
      "True0"
    ],
    "answer": "True",
    "explanation": "Chained comparisons like 1 < x < 10 evaluate as (1 < x) and (x < 10).",
    "explanationHinglish": "Samajho: Chained comparisons like 1 < x < 10 evaluate as (1 < x) and (x < 10).",
    "code": "x = 5\nprint(1 < x < 10)"
  },
  {
    "id": "qz-code-py-basic-conditions-001",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "B",
      "b",
      "None",
      "B0"
    ],
    "answer": "B",
    "explanation": "if/elif/else runs only the first branch whose condition is True.",
    "explanationHinglish": "Samajho: if/elif/else run hota hai sirf the pehla branch whose condition is True.",
    "code": "score = 85\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelse:\n    print('C')"
  },
  {
    "id": "qz-code-py-basic-conditions-004",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "tluda",
      "adult0",
      "ADULT",
      "adult"
    ],
    "answer": "adult",
    "explanation": "Python's conditional expression follows: `true_val if cond else false_val`.",
    "explanationHinglish": "Samajho: Python's conditional expression follows: `true_val if cond else false_val`.",
    "code": "age = 20\nlabel = 'adult' if age >= 18 else 'minor'\nprint(label)"
  },
  {
    "id": "qz-code-py-basic-conditions-006",
    "topic": "conditions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "BIG\nEVEN",
      "big\neven0",
      "big\neven",
      "neve\ngib"
    ],
    "answer": "big\neven",
    "explanation": "Two separate `if` statements are both evaluated independently.",
    "explanationHinglish": "Samajho: Two separate `if` statements are both evaluated independently.",
    "code": "n = 12\nif n > 5:\n    print('big')\nif n % 2 == 0:\n    print('even')"
  },
  {
    "id": "qz-code-py-basic-loops-001",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "0 1 2",
      "0 1 20",
      "2 1 0"
    ],
    "answer": "0 1 2",
    "explanation": "range(3) yields 0, 1 and 2.",
    "explanationHinglish": "Samajho: range(3) deta hai 0, 1 and 2.",
    "code": "for i in range(3):\n    print(i, end=' ')"
  },
  {
    "id": "qz-code-py-basic-loops-002",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2,5,8,",
      ",8,5,2",
      "Error",
      "2,5,8,0"
    ],
    "answer": "2,5,8,",
    "explanation": "range(start, stop, step) advances by step and stops strictly before stop.",
    "explanationHinglish": "Samajho: range(start, stop, step) advances by step and stops strictly se pehle stop.",
    "code": "for n in range(2, 9, 3):\n    print(n, end=',')"
  },
  {
    "id": "qz-code-py-basic-loops-006",
    "topic": "loops",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "END",
      "end0",
      "dne",
      "end"
    ],
    "answer": "end",
    "explanation": "A loop's `else` block runs only when the loop completes naturally without hitting `break`.",
    "explanationHinglish": "Samajho: A loop's `else` block run hota hai sirf jab the loop completes naturally bina hitting `break`.",
    "code": "for i in range(3):\n    if i == 1:\n        break\nelse:\n    print('done')\nprint('end')"
  },
  {
    "id": "qz-code-py-basic-loops-009",
    "topic": "loops",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "7",
      "6",
      "5"
    ],
    "answer": "6",
    "explanation": "Nested loops multiply iteration counts: 3 outer × 2 inner = 6 increments.",
    "explanationHinglish": "Samajho: Nested loops multiply iteration counts: 3 outer × 2 inner = 6 increments.",
    "code": "count = 0\nfor i in range(3):\n    for j in range(2):\n        count += 1\nprint(count)"
  },
  {
    "id": "qz-code-py-basic-strings-001",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "code",
      "edoc",
      "EDOC",
      "edoc0"
    ],
    "answer": "edoc",
    "explanation": "s[::-1] slices from end to start with step -1, reversing the string.",
    "explanationHinglish": "Samajho: s[::-1] slices from end to start with step -1, reversing the string.",
    "code": "s = 'code'\nprint(s[::-1])"
  },
  {
    "id": "qz-code-py-basic-strings-004",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Quest",
      "tseuQ",
      "Quest0",
      "quest"
    ],
    "answer": "Quest",
    "explanation": "Slicing s[start:stop] includes start and excludes stop.",
    "explanationHinglish": "Samajho: Slicing s[start:stop] includes start and excludes stop.",
    "code": "s = 'CodeQuest'\nprint(s[4:9])"
  },
  {
    "id": "qz-code-py-basic-strings-006",
    "topic": "strings",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2026-12-030",
      "Error",
      "30-21-6202",
      "2026-12-03"
    ],
    "answer": "2026-12-03",
    "explanation": "`sep.join(list)` stitches string elements together efficiently.",
    "explanationHinglish": "Samajho: `sep.join(list)` stitches string elements together efficiently.",
    "code": "parts = ['2026', '12', '03']\nprint('-'.join(parts))"
  },
  {
    "id": "qz-code-py-basic-strings-009",
    "topic": "strings",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "hahaha!0",
      "!ahahah",
      "hahaha!",
      "HAHAHA!"
    ],
    "answer": "hahaha!",
    "explanation": "* repeats strings and + concatenates them.",
    "explanationHinglish": "Samajho: * repeats strings and + concatenates them.",
    "code": "print('ha' * 3 + '!')"
  },
  {
    "id": "qz-code-py-interm-functions-002",
    "topic": "functions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8 52",
      "25 8",
      "25 80",
      "Error"
    ],
    "answer": "25 8",
    "explanation": "Default parameter values apply only when the caller omits that argument.",
    "explanationHinglish": "Samajho: Default parameter values apply sirf jab the caller omits that argument.",
    "code": "def power(base, exp=2):\n    return base ** exp\n\nprint(power(5), power(2, 3))"
  },
  {
    "id": "qz-code-py-interm-functions-004",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[1]\n[1, 2]",
      "]2 ,1[\n]1[",
      "[1]\n[1, 2]0",
      "Error"
    ],
    "answer": "[1]\n[1, 2]",
    "explanation": "Mutable defaults like `[]` persist across calls; use `None` and initialize inside the function.",
    "explanationHinglish": "Samajho: Mutable defaults like `[]` persist across calls; use `None` and initialize ke andar the function.",
    "code": "def add_item(x, box=[]):\n    box.append(x)\n    return box\n\nprint(add_item(1))\nprint(add_item(2))"
  },
  {
    "id": "qz-code-py-interm-functions-009",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "01 5",
      "Error",
      "5 100",
      "5 10"
    ],
    "answer": "5 10",
    "explanation": "Assignments inside a function create local bindings unless `global` is declared.",
    "explanationHinglish": "Samajho: Assignments ke andar a function create local bindings unless `global` is declared.",
    "code": "x = 10\ndef f():\n    x = 5\n    return x\nprint(f(), x)"
  },
  {
    "id": "qz-code-py-interm-lists-001",
    "topic": "lists",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "31",
      "29",
      "30",
      "32"
    ],
    "answer": "30",
    "explanation": "Negative indices count backwards from the end of the list.",
    "explanationHinglish": "Samajho: Negative indices count backwards from the end of the list.",
    "code": "nums = [10, 20, 30, 40]\nprint(nums[-2])"
  },
  {
    "id": "qz-code-py-interm-lists-003",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[1, 2, 3]",
      "[1, 2, 3]0",
      "]3 ,2 ,1["
    ],
    "answer": "[1, 2, 3]",
    "explanation": "Mutating `b` mutates `a` because both point to the same list object; use `a.copy()` or `a[:]` to clone.",
    "explanationHinglish": "Samajho: Mutating `b` change karta hai `a` kyunki both point to the same list object; use `a.copy()` or `a[:]` to clone.",
    "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)"
  },
  {
    "id": "qz-code-py-interm-lists-007",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[[9, 0], [9, 0]]",
      "]]0 ,9[ ,]0 ,9[[",
      "Error",
      "[[9, 0], [9, 0]]0"
    ],
    "answer": "[[9, 0], [9, 0]]",
    "explanation": "Use `[[0] * 2 for _ in range(2)]` to create independent inner rows.",
    "explanationHinglish": "Samajho: Use `[[0] * 2 for _ in range(2)]` to create independent inner rows.",
    "code": "grid = [[0] * 2] * 2\ngrid[0][0] = 9\nprint(grid)"
  },
  {
    "id": "qz-code-py-interm-tuples-002",
    "topic": "tuples",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]04 ,03 ,02[ 01",
      "Error",
      "10 [20, 30, 40]0",
      "10 [20, 30, 40]"
    ],
    "answer": "10 [20, 30, 40]",
    "explanation": "Extended iterable unpacking (`*rest`) always captures remaining elements as a list.",
    "explanationHinglish": "Samajho: Extended iterable unpacking (`*rest`) hamesha captures remaining elements as a list.",
    "code": "head, *rest = (10, 20, 30, 40)\nprint(head, rest)"
  },
  {
    "id": "qz-code-py-interm-tuples-004",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      ")]4 ,3 ,2[ ,1(",
      "(1, [2, 3, 4])",
      "(1, [2, 3, 4])0"
    ],
    "answer": "(1, [2, 3, 4])",
    "explanation": "Tuple immutability locks its slot references, not the internal state of mutable objects inside it.",
    "explanationHinglish": "Samajho: Tuple immutability locks its slot references, not the internal state of mutable (in-place change ho sakta hai) objects ke andar it.",
    "code": "t = (1, [2, 3])\nt[1].append(4)\nprint(t)"
  },
  {
    "id": "qz-code-py-interm-tuples-009",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eslaF",
      "False",
      "false",
      "False0"
    ],
    "answer": "False",
    "explanation": "Tuple comparisons stop at the first differing position: 5 is not < 4.",
    "explanationHinglish": "Samajho: Tuple comparisons stop at the pehla differing position: 5 is not < 4.",
    "code": "print((1, 5, 0) < (1, 4, 99))"
  },
  {
    "id": "qz-code-py-interm-sets-001",
    "topic": "sets",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "A set keeps only distinct hashable elements, so `{3, 1, 3, 2, 1}` has length 3.",
    "explanationHinglish": "Samajho: A set rakhta hai sirf distinct hashable elements, so `{3, 1, 3, 2, 1}` has length 3.",
    "code": "s = {3, 1, 3, 2, 1}\nprint(len(s))"
  },
  {
    "id": "qz-code-py-interm-sets-004",
    "topic": "sets",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[1, 3]0",
      "]3 ,1[",
      "Error",
      "[1, 3]"
    ],
    "answer": "[1, 3]",
    "explanation": "Set difference `a - b` keeps elements belonging exclusively to `a`.",
    "explanationHinglish": "Samajho: Set difference `a - b` rakhta hai elements belonging exclusively to `a`.",
    "code": "a = {1, 2, 3}\nb = {2, 4}\nprint(sorted(a - b))"
  },
  {
    "id": "qz-code-py-interm-sets-009",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True0",
      "true",
      "True",
      "eurT"
    ],
    "answer": "True",
    "explanation": "Sets support `<=` for subset checks and `<` for proper subset checks.",
    "explanationHinglish": "Samajho: Sets support `<=` for subset check karta hai and `<` for proper subset checks.",
    "code": "print({1, 2} <= {1, 2, 3})"
  },
  {
    "id": "qz-code-py-interm-dicts-001",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "0",
      "1",
      "-1"
    ],
    "answer": "0",
    "explanation": "`.get(key, default)` avoids KeyError when a key might be absent.",
    "explanationHinglish": "Samajho: `.get(key, default)` avoid karta hai KeyError jab a key might be absent.",
    "code": "xp = {'py': 40}\nprint(xp.get('cpp', 0))"
  },
  {
    "id": "qz-code-py-interm-dicts-004",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "In `a | b`, keys from `b` override matching keys from `a`.",
    "explanationHinglish": "Samajho: In `a | b`, keys from `b` override matching keys from `a`.",
    "code": "a = {'x': 1, 'y': 2}\nb = {'y': 9, 'z': 3}\nprint((a | b)['y'])"
  },
  {
    "id": "qz-code-py-interm-dicts-007",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "}]2 ,1[ :'yp'{",
      "{'PY': [1, 2]}",
      "{'py': [1, 2]}0",
      "{'py': [1, 2]}"
    ],
    "answer": "{'py': [1, 2]}",
    "explanation": "`setdefault(k, default)` inserts default once and returns the stored value.",
    "explanationHinglish": "Samajho: `setdefault(k, default)` inserts default once and return karta hai the stored value.",
    "code": "groups = {}\ngroups.setdefault('py', []).append(1)\ngroups.setdefault('py', []).append(2)\nprint(groups)"
  },
  {
    "id": "qz-code-py-interm-comp-001",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]61 ,4 ,0[",
      "[0, 4, 16]",
      "[0, 4, 16]0"
    ],
    "answer": "[0, 4, 16]",
    "explanation": "List comprehensions filter elements before applying the output expression.",
    "explanationHinglish": "Samajho: List comprehensions filter elements se pehle applying the output expression.",
    "code": "res = [x * x for x in range(5) if x % 2 == 0]\nprint(res)"
  },
  {
    "id": "qz-code-py-interm-comp-004",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "['o', 'e', 'o']",
      "['O', 'E', 'O']",
      "['O', 'E', 'O']0",
      "]'O' ,'E' ,'O'["
    ],
    "answer": "['O', 'E', 'O']",
    "explanation": "Transformations (`a if cond else b`) sit on the left of `for`; filters sit on the right.",
    "explanationHinglish": "Samajho: Transformations (`a if cond else b`) sit on the left of `for`; filters sit on the right.",
    "code": "tags = ['E' if n % 2 == 0 else 'O' for n in [1, 2, 3]]\nprint(tags)"
  },
  {
    "id": "qz-code-py-interm-comp-007",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "b",
      "None",
      "B",
      "b0"
    ],
    "answer": "b",
    "explanation": "Swapping `k: v` to `v: k` in a dict comprehension inverts a 1-to-1 mapping.",
    "explanationHinglish": "Samajho: Swapping `k: v` to `v: k` in a dict comprehension inverts a 1-to-1 mapping.",
    "code": "d = {'a': 1, 'b': 2}\ninv = {v: k for k, v in d.items()}\nprint(inv[2])"
  },
  {
    "id": "qz-code-py-interm-files-004",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "62",
      "59",
      "61",
      "60"
    ],
    "answer": "60",
    "explanation": "File-like streams (`StringIO`) let you test file parsing logic cleanly in memory.",
    "explanationHinglish": "Samajho: File-like streams (`StringIO`) let you test file parsing logic cleanly in memory.",
    "code": "import io\nf = io.StringIO('10\\n20\\n30\\n')\nprint(sum(int(line) for line in f))"
  },
  {
    "id": "qz-code-py-interm-files-009",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "52 yp",
      "PY 25",
      "py 25",
      "py 250"
    ],
    "answer": "py 25",
    "explanation": "`json.load()` deserializes JSON straight from an open file stream.",
    "explanationHinglish": "Samajho: `json.load()` deserializes JSON straight from an open file stream.",
    "code": "import io, json\nf = io.StringIO('{\"lang\": \"py\", \"xp\": 25}')\ndata = json.load(f)\nprint(data['lang'], data['xp'])"
  },
  {
    "id": "qz-code-py-interm-exc-001",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "bad int0",
      "bad int",
      "BAD INT",
      "tni dab"
    ],
    "answer": "bad int",
    "explanation": "Always catch specific exception classes like `ValueError` instead of bare `except:`.",
    "explanationHinglish": "Samajho: Hamesha catch specific exception classes like `ValueError` ke bajaye bare `except:`.",
    "code": "try:\n    x = int('abc')\nexcept ValueError:\n    print('bad int')"
  },
  {
    "id": "qz-code-py-interm-exc-004",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "clean\n1",
      "1\nnaelc",
      "clean\n10",
      "CLEAN\n1"
    ],
    "answer": "clean\n1",
    "explanation": "`finally` blocks execute even when `try` executes a `return` statement.",
    "explanationHinglish": "Samajho: `finally` blocks execute even jab `try` execute hota hai a `return` statement.",
    "code": "def f():\n    try:\n        return 1\n    finally:\n        print('clean')\nprint(f())"
  },
  {
    "id": "qz-code-py-interm-exc-009",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "caught0",
      "thguac",
      "CAUGHT",
      "caught"
    ],
    "answer": "caught",
    "explanation": "`IndexError` is a subclass of `LookupError`, so `except LookupError:` catches it.",
    "explanationHinglish": "Samajho: `IndexError` is a subclass of `LookupError`, so `except LookupError:` catches it.",
    "code": "try:\n    [][0]\nexcept LookupError:\n    print('caught')"
  },
  {
    "id": "qz-code-py-adv-oop-002",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "mech c3",
      "3C hcem",
      "mech C3",
      "mech C30"
    ],
    "answer": "mech C3",
    "explanation": "Class attributes are shared across instances unless overridden on an instance.",
    "explanationHinglish": "Samajho: Class attributes are shared across instances unless overridden on an instance.",
    "code": "class Bot:\n    kind = 'droid'\n    def __init__(self, name):\n        self.name = name\n\na = Bot('R2')\nb = Bot('C3')\nBot.kind = 'mech'\nprint(a.kind, b.name)"
  },
  {
    "id": "qz-code-py-adv-iterators-001",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "02 01",
      "10 20",
      "Error",
      "10 200"
    ],
    "answer": "10 20",
    "explanation": "Iterators maintain internal cursor state and advance via `next()`.",
    "explanationHinglish": "Samajho: Iterators maintain internal cursor state and advance via `next()`.",
    "code": "it = iter([10, 20])\nprint(next(it), next(it))"
  },
  {
    "id": "qz-code-py-adv-generators-001",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "A-B",
      "B-A",
      "a-b",
      "A-B0"
    ],
    "answer": "A-B",
    "explanation": "Generator functions pause at each `yield` and resume on the next request.",
    "explanationHinglish": "Samajho: Generator functions pause at har `yield` and resume on the next request.",
    "code": "def gen():\n    yield 'A'\n    yield 'B'\nprint('-'.join(gen()))"
  },
  {
    "id": "qz-code-py-adv-decorators-001",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "OY",
      "yo",
      "YO0",
      "YO"
    ],
    "answer": "YO",
    "explanation": "A decorator `@deco` is syntactic sugar for `fn = deco(fn)`.",
    "explanationHinglish": "Samajho: A decorator `@deco` is syntactic sugar for `fn = deco(fn)`.",
    "code": "def shout(fn):\n    def wrap():\n        return fn().upper()\n    return wrap\n\n@shout\ndef hi():\n    return 'yo'\n\nprint(hi())"
  },
  {
    "id": "qz-code-py-adv-modules-002",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "None",
      "A",
      "a",
      "a0"
    ],
    "answer": "a",
    "explanation": "`collections.Counter` provides fast tallying and `.most_common(k)`.",
    "explanationHinglish": "Samajho: `collections.Counter` provides fast tallying and `.most_common(k)`.",
    "code": "from collections import Counter\nc = Counter('abracadabra')\nprint(c.most_common(1)[0][0])"
  },
  {
    "id": "qz-code-py-adv-recursion-001",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "12",
      "11"
    ],
    "answer": "10",
    "explanation": "Recursion breaks `f(4)` down to the base case `f(1) = 1` and unwinds sums.",
    "explanationHinglish": "Samajho: Recursion breaks `f(4)` down to the base case `f(1) = 1` and unwinds sums.",
    "code": "def f(n):\n    if n <= 1:\n        return n\n    return n + f(n - 1)\nprint(f(4))"
  },
  {
    "id": "qz-code-py-adv-sorting-001",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "['fig', 'kiwi', 'apple']",
      "]'elppa' ,'iwik' ,'gif'[",
      "['fig', 'kiwi', 'apple']0",
      "['FIG', 'KIWI', 'APPLE']"
    ],
    "answer": "['fig', 'kiwi', 'apple']",
    "explanation": "Passing `key=len` sorts items by the result of `len(item)`.",
    "explanationHinglish": "Samajho: Passing `key=len` sorts items by the result of `len(item)`.",
    "code": "words = ['fig', 'apple', 'kiwi']\nprint(sorted(words, key=len))"
  },
  {
    "id": "qz-code-py-adv-searching-001",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": "1",
    "explanation": "`bisect_left` finds the first index >= target in O(log N).",
    "explanationHinglish": "Samajho: `bisect_left` finds the pehla index >= target in O(log N).",
    "code": "import bisect\narr = [10, 20, 20, 30]\nprint(bisect.bisect_left(arr, 20))"
  },
  {
    "id": "qz-code-py-exp-cm-001",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "<ok>0",
      "<OK>",
      "<ok>",
      ">ko<"
    ],
    "answer": "<ok>",
    "explanation": "`@contextmanager` turns a single-yield generator into a clean context manager.",
    "explanationHinglish": "Samajho: `@contextmanager` turns a single-yield generator into a clean context manager.",
    "code": "from contextlib import contextmanager\n@contextmanager\ndef tag():\n    print('<', end='')\n    yield\n    print('>', end='')\n\nwith tag():\n    print('ok', end='')"
  },
  {
    "id": "qz-code-py-exp-async-001",
    "topic": "async",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "pong0",
      "pong",
      "PONG",
      "gnop"
    ],
    "answer": "pong",
    "explanation": "`asyncio.run()` creates an event loop, runs the coroutine to completion, and returns its value.",
    "explanationHinglish": "Samajho: `asyncio.run()` banata hai an event loop, run hota hai the coroutine to completion, and return karta hai its value.",
    "code": "import asyncio\nasync def ping():\n    return 'pong'\nprint(asyncio.run(ping()))"
  },
  {
    "id": "qz-code-py-exp-conc-002",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[11, 21, 31]",
      "]13 ,12 ,11[",
      "[11, 21, 31]0",
      "Error"
    ],
    "answer": "[11, 21, 31]",
    "explanation": "`Executor.map()` returns results in the original input order.",
    "explanationHinglish": "Samajho: `Executor.map()` return karta hai results in the original input order.",
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    res = list(pool.map(lambda x: x + 1, [10, 20, 30]))\nprint(res)"
  },
  {
    "id": "qz-code-py-exp-meta-001",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "101",
      "99",
      "102",
      "100"
    ],
    "answer": "100",
    "explanation": "`type` is Python's default metaclass; calling `type(name, bases, dict)` constructs classes at runtime.",
    "explanationHinglish": "Samajho: `type` is Python's default metaclass; calling `type(name, bases, dict)` constructs classes at runtime.",
    "code": "Hero = type('Hero', (), {'hp': 100})\nh = Hero()\nprint(h.hp)"
  },
  {
    "id": "qz-code-py-exp-graphs-001",
    "topic": "graphs",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]4 ,3 ,2 ,1[",
      "[1, 2, 3, 4]0",
      "[1, 2, 3, 4]",
      "Error"
    ],
    "answer": "[1, 2, 3, 4]",
    "explanation": "Breadth-first search explores nodes layer by layer using a FIFO queue.",
    "explanationHinglish": "Samajho: Breadth-pehla search explores nodes layer by layer using a FIFO queue.",
    "code": "from collections import deque\ng = {1: [2, 3], 2: [4], 3: [], 4: []}\nq, seen, order = deque([1]), {1}, []\nwhile q:\n    u = q.popleft()\n    order.append(u)\n    for v in g[u]:\n        if v not in seen:\n            seen.add(v); q.append(v)\nprint(order)"
  },
  {
    "id": "qz-code-py-exp-dp-001",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": "5",
    "explanation": "Bottom-up tabulation reuses overlapping subproblems in O(N) time.",
    "explanationHinglish": "Samajho: Bottom-up tabulation reuses overlapping subproblems in O(N) time.",
    "code": "dp = [1, 1, 0, 0, 0]\nfor i in range(2, 5):\n    dp[i] = dp[i - 1] + dp[i - 2]\nprint(dp[4])"
  },
  {
    "id": "qz-code-cpp-basic-syntax-003",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "B",
      "b",
      "None",
      "B0"
    ],
    "answer": "B",
    "explanation": "`//` creates a single-line comment; `/* ... */` creates a block comment.",
    "explanationHinglish": "Samajho: `//` banata hai a single-line comment; `/* ... */` banata hai a block comment.",
    "code": "#include <iostream>\nint main() {\n    // std::cout << \"A\";\n    std::cout << \"B\";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-syntax-007",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "Inner block variables shadow outer ones only until the closing brace `}`.",
    "explanationHinglish": "Samajho: Inner block variables shadow outer ones sirf until the closing brace `}`.",
    "code": "#include <iostream>\nint main() {\n    int x = 5;\n    {\n        int x = 9;\n    }\n    std::cout << x;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-types-002",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Storing `3.9` in an `int` truncates the fractional part, leaving `3`.",
    "explanationHinglish": "Samajho: Storing `3.9` in an `int` truncates the fractional part, leaving `3`.",
    "code": "#include <iostream>\nint main() {\n    int x = 3.9;\n    std::cout << x;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-types-004",
    "topic": "types",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7.50",
      "7.5",
      "5.7",
      "Error"
    ],
    "answer": "7.5",
    "explanation": "`auto` lets the compiler infer the exact static type at compile time.",
    "explanationHinglish": "Samajho: `auto` lets the compiler infer the exact static type at compile time.",
    "code": "#include <iostream>\nint main() {\n    auto a = 5;\n    auto b = 2.5;\n    std::cout << a + b;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-types-009",
    "topic": "types",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "c",
      "C",
      "None",
      "c0"
    ],
    "answer": "c",
    "explanation": "Adding an integer offset to `'a'` shifts through contiguous lowercase ASCII codes.",
    "explanationHinglish": "Samajho: Adding an integer offset to `'a'` shifts ke through contiguous lowercase ASCII codes.",
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + 2;\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-io-002",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "xp:15!",
      "XP:15!0",
      "!51:PX",
      "XP:15!"
    ],
    "answer": "XP:15!",
    "explanation": "Unlike Python `print(a, b)`, `cout << a << b` adds no spaces unless you insert them.",
    "explanationHinglish": "Samajho: Unlike Python `print(a, b)`, `cout << a << b` adds no spaces unless you insert them.",
    "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"XP:\" << 10 + 5 << \"!\";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-io-004",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Hello0",
      "olleH",
      "Hello",
      "hello"
    ],
    "answer": "Hello",
    "explanation": "`cin >>` reads a single whitespace-delimited token.",
    "explanationHinglish": "Samajho: `cin >>` reads a single whitespace-delimited token.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    // imagine stdin is \"Hello World\"\n    cout << \"Hello\";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-io-009",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "3.50",
      "05.3",
      "3.500"
    ],
    "answer": "3.50",
    "explanation": "`<iomanip>` manipulators `fixed` and `setprecision(n)` format floats cleanly.",
    "explanationHinglish": "Samajho: `<iomanip>` manipulators `fixed` and `setprecision(n)` format floats cleanly.",
    "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    cout << fixed << setprecision(2) << 3.5;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-operators-001",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2 1",
      "1 2",
      "2 10",
      "Error"
    ],
    "answer": "2 1",
    "explanation": "Dividing two integers in C++ truncates fractional parts; `%` gives the remainder.",
    "explanationHinglish": "Samajho: Dividing two integers in C++ truncates fractional parts; `%` deta hai the remainder.",
    "code": "#include <iostream>\nint main() {\n    std::cout << 9 / 4 << \" \" << 9 % 4;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-operators-002",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7 5",
      "Error",
      "5 70",
      "5 7"
    ],
    "answer": "5 7",
    "explanation": "Post-increment (`x++`) yields the old value; pre-increment (`++x`) yields the updated value.",
    "explanationHinglish": "Samajho: Post-increment (`x++`) deta hai the old value; pre-increment (`++x`) deta hai the updated value.",
    "code": "#include <iostream>\nint main() {\n    int x = 5;\n    int y = x++;\n    int z = ++x;\n    std::cout << y << \" \" << z;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-operators-006",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "18",
      "16",
      "15"
    ],
    "answer": "16",
    "explanation": "`1 << k` shifts bit 1 left by `k` positions, yielding `2^k`.",
    "explanationHinglish": "Samajho: `1 << k` shifts bit 1 left by `k` positions, yielding `2^k`.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (1 << 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-cond-002",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "BA",
      "AB",
      "ab",
      "AB0"
    ],
    "answer": "AB",
    "explanation": "Without `break;`, a `switch` case falls through into subsequent cases.",
    "explanationHinglish": "Samajho: Without `break;`, a `switch` case falls ke through into subsequent cases.",
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch (k) {\n        case 1: std::cout << \"A\";\n        case 2: std::cout << \"B\"; break;\n        default: std::cout << \"C\";\n    }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-cond-004",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "OK",
      "OK0",
      "ok",
      "KO"
    ],
    "answer": "OK",
    "explanation": "Use `&&` to ensure both lower and upper bounds hold.",
    "explanationHinglish": "Samajho: Use `&&` to ensure both lower and upper bounds hold.",
    "code": "#include <iostream>\nint main() {\n    int temp = 22;\n    if (temp >= 18 && temp <= 26) std::cout << \"OK\";\n    else std::cout << \"ALERT\";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-cond-009",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "N0",
      "None",
      "n",
      "N"
    ],
    "answer": "N",
    "explanation": "Short-circuit evaluation prevents division by zero when guarding with `x != 0 && ...`.",
    "explanationHinglish": "Samajho: Short-circuit evaluation rokta hai division by zero jab guarding with `x != 0 && ...`.",
    "code": "#include <iostream>\nint main() {\n    int x = 0;\n    if (x != 0 && 10 / x > 1) std::cout << \"Y\";\n    else std::cout << \"N\";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-loops-001",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "124",
      "122",
      "0123",
      "125"
    ],
    "answer": "0123",
    "explanation": "A C++ `for (init; cond; step)` loop checks `cond` before every iteration.",
    "explanationHinglish": "Samajho: A C++ `for (init; cond; step)` loop check karta hai `cond` se pehle har ek iteration.",
    "code": "#include <iostream>\nint main() {\n    for (int i = 0; i < 4; i++) {\n        std::cout << i;\n    }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-loops-004",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "125",
      "124",
      "123",
      "126"
    ],
    "answer": "124",
    "explanation": "`continue` jumps to the loop update step (`i++`), skipping remaining body statements.",
    "explanationHinglish": "Samajho: `continue` jumps to the loop update step (`i++`), skipping remaining body statements.",
    "code": "#include <iostream>\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        if (i == 3) continue;\n        std::cout << i;\n    }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-loops-009",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "`break` exits only the nearest enclosing loop or switch.",
    "explanationHinglish": "Samajho: `break` exits sirf the nearest enclosing loop or switch.",
    "code": "#include <iostream>\nint main() {\n    int c = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (j == 1) break;\n            c++;\n        }\n    }\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-arrays-002",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "-1",
      "2",
      "00"
    ],
    "answer": "00",
    "explanation": "Unspecified elements in a braced array initializer default to `0`.",
    "explanationHinglish": "Samajho: Unspecified elements in a braced array initializer default to `0`.",
    "code": "#include <iostream>\nint main() {\n    int arr[4] = {5, 9};\n    std::cout << arr[2] << arr[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-arrays-006",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "9",
      "7",
      "8"
    ],
    "answer": "7",
    "explanation": "Row-major indexing uses `matrix[row][col]`.",
    "explanationHinglish": "Samajho: Row-major indexing uses `matrix[row][col]`.",
    "code": "#include <iostream>\nint main() {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    std::cout << m[1][0] + m[0][2];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-arrays-009",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "Raw arrays decay to pointers when passed to functions, so edits mutate the original array.",
    "explanationHinglish": "Samajho: Raw arrays decay to pointers jab passed to functions, so edits mutate the original array.",
    "code": "#include <iostream>\nvoid bump(int a[]) { a[0] += 5; }\nint main() {\n    int x[2] = {10, 20};\n    bump(x);\n    std::cout << x[0];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-strings-001",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "bat",
      "BAT",
      "bat0",
      "tab"
    ],
    "answer": "bat",
    "explanation": "`std::string` allows direct in-place character modification via `s[i]`.",
    "explanationHinglish": "Samajho: `std::string` allows direct in-place character modification via `s[i]`.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"cat\";\n    s[0] = 'b';\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-strings-004",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "tseuQ",
      "Quest0",
      "quest",
      "Quest"
    ],
    "answer": "Quest",
    "explanation": "Watch out: C++ `substr(pos, len)` takes character count as the second argument, unlike Python slicing.",
    "explanationHinglish": "Samajho: Watch out: C++ `substr(pos, len)` takes character count as the second argument, unlike Python slicing.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"CodeQuest\";\n    std::cout << s.substr(4, 5);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-basic-strings-009",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "cba0",
      "abc",
      "cba",
      "CBA"
    ],
    "answer": "cba",
    "explanation": "`<algorithm>`'s `std::reverse(s.begin(), s.end())` reverses a string in O(N) time.",
    "explanationHinglish": "Samajho: `<algorithm>`'s `std::reverse(s.begin(), s.end())` reverses a string in O(N) time.",
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\nint main() {\n    std::string s = \"abc\";\n    std::reverse(s.begin(), s.end());\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-fn-002",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": "5",
    "explanation": "By default C++ passes arguments by value (making a local copy).",
    "explanationHinglish": "Samajho: By default C++ passes arguments by value (making a local copy).",
    "code": "#include <iostream>\nvoid addTen(int x) { x += 10; }\nint main() {\n    int n = 5;\n    addTen(n);\n    std::cout << n;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-fn-005",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "123",
      "125",
      "124",
      "122"
    ],
    "answer": "123",
    "explanation": "A `static` local variable persists for the lifetime of the program while staying scoped to the function.",
    "explanationHinglish": "Samajho: A `static` local variable persists for the lifetime of the program jabki staying scoped to the function.",
    "code": "#include <iostream>\nint tick() {\n    static int c = 0;\n    return ++c;\n}\nint main() {\n    std::cout << tick() << tick() << tick();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-fn-009",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5.3 4",
      "4 3.50",
      "Error",
      "4 3.5"
    ],
    "answer": "4 3.5",
    "explanation": "The compiler selects the overload whose parameter types best match the call arguments.",
    "explanationHinglish": "Samajho: The compiler selects the overload whose parameter types best match the call arguments.",
    "code": "#include <iostream>\nint f(int x) { return x + 1; }\ndouble f(double x) { return x + 0.5; }\nint main() {\n    std::cout << f(3) << \" \" << f(3.0);\n    return 0;\n}"
  }
];

const QUIZ_CHUNK_1: QuizQuestion[] = [
  {
    "id": "qz-code-cpp-interm-ref-001",
    "topic": "references",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "27",
      "26",
      "25",
      "24"
    ],
    "answer": "25",
    "explanation": "A reference `T&` acts as a direct alias bound to an existing variable.",
    "explanationHinglish": "Samajho: A reference `T&` acts as a direct alias bound to an existing variable.",
    "code": "#include <iostream>\nint main() {\n    int a = 10;\n    int& ref = a;\n    ref = 25;\n    std::cout << a;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-ref-004",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": "5",
    "explanation": "`const T&` passes large objects efficiently without copying while preventing accidental mutation.",
    "explanationHinglish": "Samajho: `const T&` passes large objects efficiently bina copying jabki preventing accidental mutation.",
    "code": "#include <iostream>\n#include <string>\nint lenPlus(const std::string& s) { return (int)s.size() + 1; }\nint main() {\n    std::cout << lenPlus(\"code\");\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-ref-009",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "99 2",
      "99 20",
      "2 99",
      "Error"
    ],
    "answer": "99 2",
    "explanation": "References never rebind; assigning to a reference always writes to the original target.",
    "explanationHinglish": "Samajho: References never rebind; assigning to a reference hamesha writes to the original target.",
    "code": "#include <iostream>\nint main() {\n    int a = 1, b = 2;\n    int& r = a;\n    r = b;\n    r = 99;\n    std::cout << a << \" \" << b;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-ptr-002",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "13",
      "11",
      "14",
      "12"
    ],
    "answer": "12",
    "explanation": "Writing to `*p` updates the variable at that address.",
    "explanationHinglish": "Samajho: Writing to `*p` updates the variable at that address.",
    "code": "#include <iostream>\nint main() {\n    int v = 4;\n    int* p = &v;\n    *p = *p * 3;\n    std::cout << v;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-ptr-004",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "31",
      "29",
      "30",
      "32"
    ],
    "answer": "30",
    "explanation": "Pointer arithmetic scales by the pointed-to element's size automatically.",
    "explanationHinglish": "Samajho: Pointer arithmetic scales by the pointed-to element's size automatically.",
    "code": "#include <iostream>\nint main() {\n    int a[4] = {10, 20, 30, 40};\n    int* p = a;\n    std::cout << *(p + 2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-ptr-009",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "Read pointer declarations right-to-left: `const int* p` = pointer to const int.",
    "explanationHinglish": "Samajho: Read pointer declarations right-to-left: `const int* p` = pointer to const int.",
    "code": "#include <iostream>\nint main() {\n    int a = 5, b = 9;\n    const int* p = &a;\n    p = &b;\n    std::cout << *p;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-struct-002",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "11",
      "9"
    ],
    "answer": "10",
    "explanation": "Simple structs can be aggregate-initialized directly with `{val1, val2}`.",
    "explanationHinglish": "Samajho: Simple structs can be aggregate-initialized directly with `{val1, val2}`.",
    "code": "#include <iostream>\nstruct Point { int x; int y; };\nint main() {\n    Point p{3, 7};\n    std::cout << p.x + p.y;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-struct-004",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "22",
      "19",
      "21",
      "20"
    ],
    "answer": "20",
    "explanation": "Adding `const` after a member method allows calling it on `const` references.",
    "explanationHinglish": "Samajho: Adding `const` ke baad a member method allows calling it on `const` references.",
    "code": "#include <iostream>\nstruct Rect {\n    int w, h;\n    int area() const { return w * h; }\n};\nint main() {\n    Rect r{4, 5};\n    std::cout << r.area();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-struct-009",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "43",
      "44",
      "42",
      "41"
    ],
    "answer": "42",
    "explanation": "Structured bindings decompose structs and pairs into named variables.",
    "explanationHinglish": "Samajho: Structured bindings decompose structs and pairs into named variables.",
    "code": "#include <iostream>\nstruct Pair { int a; int b; };\nint main() {\n    Pair p{6, 7};\n    auto [x, y] = p;\n    std::cout << x * y;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-cls-002",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "Member initializer lists initialize fields directly rather than default-constructing then assigning.",
    "explanationHinglish": "Samajho: Member initializer lists initialize fields directly rather than default-constructing then assigning.",
    "code": "#include <iostream>\nclass Counter {\n    int val;\npublic:\n    Counter(int start) : val(start) {}\n    int get() const { return val; }\n};\nint main() {\n    Counter c(15);\n    std::cout << c.get();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-cls-004",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "+A+B-B-A",
      "+A+B-B-A0",
      "+a+b-b-a",
      "A-B-B+A+"
    ],
    "answer": "+A+B-B-A",
    "explanation": "Stack objects destroy in exact reverse construction order (LIFO).",
    "explanationHinglish": "Samajho: Stack objects destroy in exact reverse construction order (LIFO).",
    "code": "#include <iostream>\nstruct Tracer {\n    char id;\n    Tracer(char c) : id(c) { std::cout << '+' << id; }\n    ~Tracer() { std::cout << '-' << id; }\n};\nint main() {\n    Tracer a('A');\n    {\n        Tracer b('B');\n    }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-cls-009",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Static data members belong to the class itself rather than individual instances.",
    "explanationHinglish": "Samajho: Static data members belong to the class itself rather than individual instances.",
    "code": "#include <iostream>\nclass Bot {\npublic:\n    static int count;\n    Bot() { count++; }\n};\nint Bot::count = 0;\nint main() {\n    Bot a, b;\n    std::cout << Bot::count;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-vec-001",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "3 300",
      "3 30",
      "03 3"
    ],
    "answer": "3 30",
    "explanation": "`std::vector` grows dynamically and tracks its own length via `.size()`.",
    "explanationHinglish": "Samajho: `std::vector` grows dynamically and tracks its own length via `.size()`.",
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v = {10, 20};\n    v.push_back(30);\n    std::cout << v.size() << \" \" << v.back();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-vec-004",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "In C++, read `.back()` before calling `.pop_back()` because `pop_back()` returns `void`.",
    "explanationHinglish": "Samajho: In C++, read `.back()` se pehle calling `.pop_back()` kyunki `pop_back()` return karta hai `void`.",
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{4, 8, 12};\n    v.pop_back();\n    std::cout << v.back();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-vec-009",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1 5",
      "1 50",
      "5 1",
      "Error"
    ],
    "answer": "1 5",
    "explanation": "Nested `std::vector` creates deep independent rows automatically.",
    "explanationHinglish": "Samajho: Nested `std::vector` banata hai deep independent rows automatically.",
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<std::vector<int>> g(2, std::vector<int>(3, 1));\n    g[0][1] = 5;\n    std::cout << g[1][1] << \" \" << g[0][1];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-files-003",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "62",
      "59",
      "61",
      "60"
    ],
    "answer": "60",
    "explanation": "`while (stream >> x)` reads until EOF or parse failure cleanly without manual eof() bugs.",
    "explanationHinglish": "Samajho: `jabki (stream >> x)` reads until EOF or parse failure cleanly bina manual eof() bugs.",
    "code": "#include <iostream>\n#include <sstream>\nint main() {\n    std::istringstream ss(\"10 20 30\");\n    int x, sum = 0;\n    while (ss >> x) sum += x;\n    std::cout << sum;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-interm-files-007",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "`std::getline(stream, tok, ',')` tokenizes delimited records cleanly.",
    "explanationHinglish": "Samajho: `std::getline(stream, tok, ',')` tokenizes delimited records cleanly.",
    "code": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream ss(\"py,cpp,js\");\n    std::string tok;\n    int cnt = 0;\n    while (std::getline(ss, tok, ',')) cnt++;\n    std::cout << cnt;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-oop-002",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "woeM",
      "Meow",
      "Meow0",
      "meow"
    ],
    "answer": "Meow",
    "explanation": "Virtual dispatch works through both base pointers (`Base*`) and base references (`Base&`).",
    "explanationHinglish": "Samajho: Virtual dispatch works ke through both base pointers (`Base*`) and base references (`Base&`).",
    "code": "#include <iostream>\nstruct Animal { virtual void talk() { std::cout << \"...\"; } };\nstruct Cat : Animal { void talk() override { std::cout << \"Meow\"; } };\nint main() {\n    Cat c;\n    Animal& a = c;\n    a.talk();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-tpl-001",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9 2.5",
      "9 2.50",
      "Error",
      "5.2 9"
    ],
    "answer": "9 2.5",
    "explanation": "Function templates generate type-safe machine code per instantiated type with zero runtime overhead.",
    "explanationHinglish": "Samajho: Function templates generate type-safe machine code per instantiated type with zero runtime overhead.",
    "code": "#include <iostream>\ntemplate <typename T>\nT pickMax(T a, T b) { return a > b ? a : b; }\nint main() {\n    std::cout << pickMax(3, 9) << \" \" << pickMax(2.5, 1.2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-stl-001",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "CPP:5 PY:2",
      "cpp:5 py:20",
      "2:yp 5:ppc",
      "cpp:5 py:2"
    ],
    "answer": "cpp:5 py:2",
    "explanation": "`std::map` is a balanced BST with O(log N) lookup and sorted iteration; `unordered_map` is O(1) hashed.",
    "explanationHinglish": "Samajho: `std::map` is a balanced BST with O(log N) lookup and sorted iteration; `unordered_map` is O(1) hashed.",
    "code": "#include <iostream>\n#include <map>\nint main() {\n    std::map<std::string, int> m;\n    m[\"py\"] = 2; m[\"cpp\"] = 5;\n    for (auto& [k, v] : m) std::cout << k << \":\" << v << \" \";\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-sp-003",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "2 90",
      "2 9",
      "9 2"
    ],
    "answer": "2 9",
    "explanation": "`std::shared_ptr` destroys the object when `use_count()` drops to 0; use `weak_ptr` to break reference cycles.",
    "explanationHinglish": "Samajho: `std::shared_ptr` destroys the object jab `use_count()` drops to 0; use `weak_ptr` to break reference cycles.",
    "code": "#include <iostream>\n#include <memory>\nint main() {\n    auto a = std::make_shared<int>(9);\n    auto b = a;\n    std::cout << a.use_count() << \" \" << *b;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-rec-001",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "Every recursive function needs a reachable base case (`n <= 1`) to terminate.",
    "explanationHinglish": "Samajho: Every recursive function needs a reachable base case (`n <= 1`) to terminate.",
    "code": "#include <iostream>\nint fib(int n) { return n <= 1 ? n : fib(n-1) + fib(n-2); }\nint main() { std::cout << fib(6); return 0; }"
  },
  {
    "id": "qz-code-cpp-adv-sort-001",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1 5",
      "1 50",
      "5 1",
      "Error"
    ],
    "answer": "1 5",
    "explanation": "`std::sort` guarantees worst-case O(N log N); use `std::stable_sort` when equal-key order matters.",
    "explanationHinglish": "Samajho: `std::sort` guarantees worst-case O(N log N); use `std::stable_sort` jab equal-key order matters.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{5, 1, 4, 2};\n    std::sort(v.begin(), v.end());\n    std::cout << v[0] << \" \" << v[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-adv-search-001",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": "1",
    "explanation": "`lower_bound` finds first `>= x`; `upper_bound` finds first `> x`.",
    "explanationHinglish": "Samajho: `lower_bound` finds pehla `>= x`; `upper_bound` finds pehla `> x`.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{10, 20, 20, 30};\n    auto it = std::lower_bound(v.begin(), v.end(), 20);\n    std::cout << (it - v.begin());\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-move-002",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "CodeQuest 00",
      "codequest 0",
      "CodeQuest 0",
      "0 tseuQedoC"
    ],
    "answer": "CodeQuest 0",
    "explanation": "Moved-from standard containers remain valid and typically empty.",
    "explanationHinglish": "Samajho: Moved-from standard containers remain valid and typically empty.",
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n    std::string a = \"CodeQuest\";\n    std::string b = std::move(a);\n    std::cout << b << \" \" << a.size();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-lam-001",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "Value capture `[k]` snapshots `k`; reference capture `[&k]` observes later changes.",
    "explanationHinglish": "Samajho: Value capture `[k]` snapshots `k`; reference capture `[&k]` observes later changes.",
    "code": "#include <iostream>\nint main() {\n    int k = 10;\n    auto addK = [k](int x) { return x + k; };\n    k = 99;\n    std::cout << addK(5);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-conc-003",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "`std::atomic<T>` prevents data races on single counters without needing a heavy mutex.",
    "explanationHinglish": "Samajho: `std::atomic<T>` rokta hai data races on single counters bina needing a heavy mutex.",
    "code": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> hits{0};\n    hits.fetch_add(3);\n    std::cout << hits.load();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-mod-001",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "12",
      "15",
      "14",
      "13"
    ],
    "answer": "13",
    "explanation": "C++17 structured bindings unpack tuples, pairs, and simple structs cleanly.",
    "explanationHinglish": "Samajho: C++17 structured bindings unpack tuples, pairs, and simple structs cleanly.",
    "code": "#include <iostream>\n#include <utility>\nint main() {\n    std::pair<int, int> p{4, 9};\n    auto [a, b] = p;\n    std::cout << a + b;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-graphs-001",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0 2",
      "2 00",
      "2 0",
      "Error"
    ],
    "answer": "2 0",
    "explanation": "Adjacency lists store O(V + E) memory, ideal for sparse graphs.",
    "explanationHinglish": "Samajho: Adjacency lists store O(V + E) memory, ideal for sparse graphs.",
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<std::vector<int>> g(4);\n    g[1].push_back(2); g[1].push_back(3);\n    std::cout << g[1].size() << \" \" << g[2].size();\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-exp-dp-001",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Looping coins on the outer loop counts unordered combinations without double-counting permutations.",
    "explanationHinglish": "Samajho: Looping coins on the outer loop counts unordered combinations bina double-counting permutations.",
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> dp(5, 0);\n    dp[0] = 1;\n    for (int c : {1, 2}) {\n        for (int s = c; s <= 4; s++) dp[s] += dp[s - c];\n    }\n    std::cout << dp[4];\n    return 0;\n}"
  },
  {
    "id": "qz-code-py-drill-po-001",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "paeet",
      "paeet0",
      "PAEET",
      "teeap"
    ],
    "answer": "paeet",
    "explanation": "Every 2nd character starting at 0 is picked.",
    "explanationHinglish": "Step 2 har doosra character index 0 se uthata hai.",
    "code": "s = 'placement'\nprint(s[::2])"
  },
  {
    "id": "qz-code-py-drill-po-002",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "ITH",
      "hti",
      "ith0",
      "ith"
    ],
    "answer": "ith",
    "explanation": "Negative indices count from the end; stop -1 is excluded.",
    "explanationHinglish": "Negative index peeche se count karta hai aur stop index exclude hota hai.",
    "code": "s = 'algorithm'\nprint(s[-4:-1])"
  },
  {
    "id": "qz-code-py-drill-po-003",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "nid0",
      "din",
      "nid",
      "NID"
    ],
    "answer": "nid",
    "explanation": "Negative step -1 iterates backwards from index 4 down to 2.",
    "explanationHinglish": "Step -1 index 4 se peeche 2 tak reverse slice karta hai.",
    "code": "s = 'coding'\nprint(s[4:1:-1])"
  },
  {
    "id": "qz-code-py-drill-po-004",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "machine learning",
      "Machine Learning",
      "gninraeL enihcaM",
      "Machine Learning0"
    ],
    "answer": "Machine Learning",
    "explanation": "title() capitalizes the first letter of every word.",
    "explanationHinglish": "title() har word ka pehla letter capital kar deta hai.",
    "code": "s = 'machine learning'\nprint(s.title())"
  },
  {
    "id": "qz-code-py-drill-po-005",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "['a', 'b', 'c-d']",
      "['a', 'b', 'c-d']0",
      "]'d-c' ,'b' ,'a'[",
      "['A', 'B', 'C-D']"
    ],
    "answer": "['a', 'b', 'c-d']",
    "explanation": "maxsplit=2 performs at most 2 splits, keeping the rest intact.",
    "explanationHinglish": "maxsplit=2 sirf pehle 2 dashes par split karega, baaki string waise hi rahegi.",
    "code": "s = 'a-b-c-d'\nprint(s.split('-', 2))"
  },
  {
    "id": "qz-code-py-drill-po-006",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      ")'artxe=lav' ,'=' ,'yek'(",
      "('key', '=', 'val=extra')0",
      "('KEY', '=', 'VAL=EXTRA')",
      "('key', '=', 'val=extra')"
    ],
    "answer": "('key', '=', 'val=extra')",
    "explanation": "partition splits once at the first separator into a 3-tuple.",
    "explanationHinglish": "partition pehle '=' par tod kar 3-part tuple deta hai.",
    "code": "s = 'key=val=extra'\nprint(s.partition('='))"
  },
  {
    "id": "qz-code-py-drill-po-007",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True0",
      "true",
      "True",
      "eurT"
    ],
    "answer": "True",
    "explanation": "endswith accepts a tuple of candidate suffixes.",
    "explanationHinglish": "endswith ek tuple ke multiple extensions ek saath check kar sakta hai.",
    "code": "s = 'model.onnx'\nprint(s.endswith(('.pt', '.onnx')))"
  },
  {
    "id": "qz-code-py-drill-po-008",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "44",
      "00042",
      "41",
      "43"
    ],
    "answer": "00042",
    "explanation": "zfill pads leading zeros up to target width 5.",
    "explanationHinglish": "zfill string ke aage zeros laga kar total width 5 banata hai.",
    "code": "n = '42'\nprint(n.zfill(5))"
  },
  {
    "id": "qz-code-py-drill-po-009",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1 99",
      "99 1",
      "1 990",
      "Error"
    ],
    "answer": "1 99",
    "explanation": "a[:] makes a shallow copy so rebinding b[0] does not alter a.",
    "explanationHinglish": "a[:] nayi copy banata hai isliye b[0] badalne se a[0] nahi badalta.",
    "code": "a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a[0], b[0])"
  },
  {
    "id": "qz-code-py-drill-po-010",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[2, 4]0",
      "]4 ,2[",
      "[2, 4]"
    ],
    "answer": "[2, 4]",
    "explanation": "Starts at index 1 and picks every second element.",
    "explanationHinglish": "Index 1 se start karke har doosra element [2, 4] milta hai.",
    "code": "a = [1, 2, 3, 4, 5]\nprint(a[1::2])"
  },
  {
    "id": "qz-code-py-drill-po-011",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true true",
      "eurT eurT",
      "True True",
      "True True0"
    ],
    "answer": "True True",
    "explanation": "all checks every item; any stops at the first truthy item.",
    "explanationHinglish": "all() check karta hai sab True hain ya nahi; any() pehle True par ruk jaata hai.",
    "code": "nums = [2, 4, 7]\nprint(all(x > 0 for x in nums), any(x % 2 for x in nums))"
  },
  {
    "id": "qz-code-py-drill-po-012",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "])'b' ,2( ,)'a' ,1([",
      "[(1, 'a'), (2, 'b')]",
      "[(1, 'a'), (2, 'b')]0",
      "[(1, 'A'), (2, 'B')]"
    ],
    "answer": "[(1, 'a'), (2, 'b')]",
    "explanation": "zip stops when the shortest iterable runs out.",
    "explanationHinglish": "zip chhoti list khatam hote hi ruk jaata hai.",
    "code": "print(list(zip([1, 2, 3], ['a', 'b'])))"
  },
  {
    "id": "qz-code-py-drill-po-013",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "50",
      "51",
      "52",
      "49"
    ],
    "answer": "50",
    "explanation": "*_ absorbs intermediate items cleanly during unpacking.",
    "explanationHinglish": "*_ beech ke extra elements ko ignore karne ke liye use hota hai.",
    "code": "a, *_, d = (10, 20, 30, 40)\nprint(a + d)"
  },
  {
    "id": "qz-code-py-drill-po-014",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eurT",
      "True0",
      "true",
      "True"
    ],
    "answer": "True",
    "explanation": "isdisjoint returns True when sets share zero elements.",
    "explanationHinglish": "Jab do sets me koi common element na ho toh isdisjoint True deta hai.",
    "code": "print({1, 2}.isdisjoint({3, 4}))"
  },
  {
    "id": "qz-code-py-drill-po-015",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]3 ,2 ,1[",
      "Error",
      "[1, 2, 3]",
      "[1, 2, 3]0"
    ],
    "answer": "[1, 2, 3]",
    "explanation": "|= mutates the set in place to include elements from the right set.",
    "explanationHinglish": "|= set ko in-place union karke update karta hai.",
    "code": "s = {1, 2}\ns |= {2, 3}\nprint(sorted(s))"
  },
  {
    "id": "qz-code-py-drill-po-016",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "{'A': 5, 'B': 0}",
      "{'a': 5, 'b': 0}",
      "{'a': 5, 'b': 0}0",
      "}0 :'b' ,5 :'a'{"
    ],
    "answer": "{'a': 5, 'b': 0}",
    "explanation": "Immutable default 0 works safely with fromkeys; avoid mutable defaults like [].",
    "explanationHinglish": "Immutable value 0 ke saath fromkeys safe hai; [] avoid karo kyunki woh share ho jaata hai.",
    "code": "d = dict.fromkeys(['a', 'b'], 0)\nd['a'] += 5\nprint(d)"
  },
  {
    "id": "qz-code-py-drill-po-017",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "('y', 2)",
      ")2 ,'y'(",
      "('y', 2)0",
      "('Y', 2)"
    ],
    "answer": "('y', 2)",
    "explanation": "Since Python 3.7+, popitem removes and returns the last inserted pair.",
    "explanationHinglish": "Python 3.7+ me popitem aakhri insert kiya gaya key-value pair nikalta hai.",
    "code": "d = {'x': 1, 'y': 2}\nprint(d.popitem())"
  },
  {
    "id": "qz-code-py-drill-po-018",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "{'B': 5, 'C': 2}",
      "}2 :'c' ,5 :'b'{",
      "{'b': 5, 'c': 2}0",
      "{'b': 5, 'c': 2}"
    ],
    "answer": "{'b': 5, 'c': 2}",
    "explanation": "Dict comprehensions filter pairs cleanly with trailing if.",
    "explanationHinglish": "Trailing `if v > 1` se sirf condition pass karne wali keys nayi dict me aati hain.",
    "code": "d = {'a': 1, 'b': 5, 'c': 2}\nprint({k: v for k, v in d.items() if v > 1})"
  },
  {
    "id": "qz-code-py-drill-po-019",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]]4 ,2[ ,]3 ,1[[",
      "[[1, 3], [2, 4]]",
      "[[1, 3], [2, 4]]0"
    ],
    "answer": "[[1, 3], [2, 4]]",
    "explanation": "Outer index i selects column i from every row.",
    "explanationHinglish": "Column index `i` ke liye har row ka `row[i]` nikal kar matrix transpose hota hai.",
    "code": "m = [[1, 2], [3, 4]]\nprint([[row[i] for row in m] for i in range(2)])"
  },
  {
    "id": "qz-code-py-drill-po-020",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "else runs only when try completes without any exception.",
    "explanationHinglish": "try bina error ke chale toh hi else block execute hota hai.",
    "code": "try:\n    v = int('7')\nexcept ValueError:\n    v = 0\nelse:\n    v += 1\nprint(v)"
  },
  {
    "id": "qz-code-py-drill-po-021",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[0, 1, 2]",
      "]2 ,1 ,0[",
      "Error",
      "[0, 1, 2]0"
    ],
    "answer": "[0, 1, 2]",
    "explanation": "Default arg i=i captures the current loop value per lambda.",
    "explanationHinglish": "Default argument `i=i` loop ki current value freeze kar leta hai, warna sab 2 print karte.",
    "code": "fns = [lambda i=i: i for i in range(3)]\nprint([f() for f in fns])"
  },
  {
    "id": "qz-code-py-drill-po-022",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "33",
      "36",
      "35",
      "34"
    ],
    "answer": "34",
    "explanation": "** unpacks dictionary keys into matching keyword arguments.",
    "explanationHinglish": "** dictionary ki keys ko function parameters me match kar deta hai.",
    "code": "def f(a, b): return a * 10 + b\nprint(f(**{'b': 4, 'a': 3}))"
  },
  {
    "id": "qz-code-py-drill-po-023",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "38",
      "35",
      "36",
      "37"
    ],
    "answer": "36",
    "explanation": "@property lets a method be accessed like a read-only attribute.",
    "explanationHinglish": "@property method ko bina parentheses ke attribute ki tarah read karne deta hai.",
    "code": "class Box:\n    def __init__(self, s): self._s = s\n    @property\n    def area(self): return self._s * self._s\nprint(Box(6).area)"
  },
  {
    "id": "qz-code-py-drill-po-024",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "])(P[",
      "[P()]",
      "[P()]0",
      "[p()]"
    ],
    "answer": "[P()]",
    "explanation": "Containers call __repr__ on contained items.",
    "explanationHinglish": "List ke andar objects print karne par Python `__repr__` call karta hai.",
    "code": "class P:\n    def __repr__(self): return 'P()'\nprint([P()])"
  },
  {
    "id": "qz-code-py-drill-po-025",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 0",
      "0 3",
      "3 00",
      "Error"
    ],
    "answer": "3 0",
    "explanation": "Once consumed, a generator yields nothing on a second pass.",
    "explanationHinglish": "Generator ek baar consume hone ke baad khali ho jaata hai, doosri baar sum 0 aayega.",
    "code": "g = (x for x in [1, 2])\nprint(sum(g), sum(g))"
  },
  {
    "id": "qz-code-py-drill-po-026",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "17",
      "18",
      "16"
    ],
    "answer": "16",
    "explanation": "Each element doubles subset choices: 2^4 = 16.",
    "explanationHinglish": "Har element ko include ya skip karne ke 2 options hote hain, isliye total 2^n subsets bante hain.",
    "code": "def subs(n): return 1 if n == 0 else 2 * subs(n - 1)\nprint(subs(4))"
  },
  {
    "id": "qz-code-py-drill-po-027",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[2, -3, 5, -7]0",
      "[2, -3, 5, -7]",
      "]7- ,5 ,3- ,2["
    ],
    "answer": "[2, -3, 5, -7]",
    "explanation": "key=abs compares magnitudes while preserving signs.",
    "explanationHinglish": "key=abs negative sign ignore karke magnitude ke basis par sort karta hai.",
    "code": "nums = [-7, 2, -3, 5]\nprint(sorted(nums, key=abs))"
  },
  {
    "id": "qz-code-py-drill-po-028",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "bisect_right returns the first index strictly greater than 2.",
    "explanationHinglish": "bisect_right duplicate elements ke baad wala insertion index deta hai.",
    "code": "import bisect\na = [1, 2, 2, 5]\nprint(bisect.bisect_right(a, 2))"
  },
  {
    "id": "qz-code-py-drill-po-029",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "When cur + x < x, starting fresh at x beats extending.",
    "explanationHinglish": "Jab purana sum negative ho jaye toh naya subarray `x` se start karna better hota hai.",
    "code": "a = [-2, 5, -1, 3]\ncur = best = a[0]\nfor x in a[1:]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)"
  },
  {
    "id": "qz-code-py-drill-po-030",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[4, 1, 2, 3]0",
      "]3 ,2 ,1 ,4[",
      "Error",
      "[4, 1, 2, 3]"
    ],
    "answer": "[4, 1, 2, 3]",
    "explanation": "rotate(1) shifts elements right by 1 in O(k) time.",
    "explanationHinglish": "deque.rotate(1) aakhri element ko utha kar front par le aata hai.",
    "code": "from collections import deque\nd = deque([1, 2, 3, 4])\nd.rotate(1)\nprint(list(d))"
  },
  {
    "id": "qz-code-py-drill-po-031",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]2 ,2 ,2[",
      "Error",
      "[2, 2, 2]",
      "[2, 2, 2]0"
    ],
    "answer": "[2, 2, 2]",
    "explanation": "Each undirected edge adds 1 to both endpoints' degrees.",
    "explanationHinglish": "Undirected graph me har edge dono nodes ki degree 1 se badhata hai.",
    "code": "edges = [(0,1), (0,2), (1,2)]\ndeg = [0]*3\nfor u, v in edges:\n    deg[u] += 1; deg[v] += 1\nprint(deg)"
  },
  {
    "id": "qz-code-py-drill-po-032",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Reverse capacity loop ensures each item is picked at most once.",
    "explanationHinglish": "Reverse loop lagane se ek item ek hi baar choose hota hai (0/1 Knapsack).",
    "code": "dp = [0]*6\nfor w, v in [(2, 3), (3, 4)]:\n    for cap in range(5, w - 1, -1):\n        dp[cap] = max(dp[cap], dp[cap - w] + v)\nprint(dp[5])"
  },
  {
    "id": "qz-code-py-drill-po-033",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[0.0, 0.0, 2.5, 0.0]",
      "[0.0, 0.0, 2.5, 0.0]0",
      "]0.0 ,5.2 ,0.0 ,0.0[",
      "Error"
    ],
    "answer": "[0.0, 0.0, 2.5, 0.0]",
    "explanation": "ReLU zeroes out negatives and keeps positive activations unchanged.",
    "explanationHinglish": "ReLU negative values ko 0 kar deta hai aur positive values ko as-is rakhta hai.",
    "code": "logits = [-3.0, 0.0, 2.5, -0.5]\nprint([max(0.0, x) for x in logits])"
  },
  {
    "id": "qz-code-py-drill-po-034",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "Euclidean L2 norm of [3, 4] is sqrt(9 + 16) = 5.",
    "explanationHinglish": "Vector [3, 4] ka L2 norm sqrt(3^2 + 4^2) = 5 hota hai.",
    "code": "import math\nv = [3, 4]\nprint(int(math.sqrt(sum(x*x for x in v))))"
  },
  {
    "id": "qz-code-py-drill-po-035",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "5.0",
      "0.5",
      "0.50"
    ],
    "answer": "0.5",
    "explanation": "At logit z=0, sigmoid(0) = 1 / (1 + 1) = 0.5.",
    "explanationHinglish": "z=0 par sigmoid exact 0.5 probability deta hai.",
    "code": "import math\nz = 0.0\nprint(1 / (1 + math.exp(-z)))"
  },
  {
    "id": "qz-code-py-vdrill-variables-0001",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "5 6",
      "6 5",
      "5 60"
    ],
    "answer": "5 6",
    "explanation": "Right side evaluates fully before binding left side.",
    "explanationHinglish": "Pehle right side solve hota hai, phir a aur b ko nayi values milti hain.",
    "code": "a, b = 3, 4\na, b = b + 1, a * 2\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0002",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 14",
      "41 3",
      "Error",
      "3 140"
    ],
    "answer": "3 14",
    "explanation": "Right side evaluates fully before binding left side.",
    "explanationHinglish": "Pehle right side solve hota hai, phir a aur b ko nayi values milti hain.",
    "code": "a, b = 7, 2\na, b = b + 1, a * 2\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0003",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7 100",
      "Error",
      "01 7",
      "7 10"
    ],
    "answer": "7 10",
    "explanation": "Right side evaluates fully before binding left side.",
    "explanationHinglish": "Pehle right side solve hota hai, phir a aur b ko nayi values milti hain.",
    "code": "a, b = 5, 6\na, b = b + 1, a * 2\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0004",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9 80",
      "Error",
      "9 8",
      "8 9"
    ],
    "answer": "9 8",
    "explanation": "Right side evaluates fully before binding left side.",
    "explanationHinglish": "Pehle right side solve hota hai, phir a aur b ko nayi values milti hain.",
    "code": "a, b = 4, 8\na, b = b + 1, a * 2\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0005",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "20",
      "18",
      "19",
      "17"
    ],
    "answer": "18",
    "explanation": "Compound operators update the variable sequentially.",
    "explanationHinglish": "v me pehle y add hota hai aur phir 2 se multiply hota hai.",
    "code": "v = 6\nv += 3\nv *= 2\nprint(v)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0006",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "28",
      "30",
      "27",
      "29"
    ],
    "answer": "28",
    "explanation": "Compound operators update the variable sequentially.",
    "explanationHinglish": "v me pehle y add hota hai aur phir 2 se multiply hota hai.",
    "code": "v = 9\nv += 5\nv *= 2\nprint(v)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0007",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "19",
      "17",
      "20",
      "18"
    ],
    "answer": "18",
    "explanation": "Compound operators update the variable sequentially.",
    "explanationHinglish": "v me pehle y add hota hai aur phir 2 se multiply hota hai.",
    "code": "v = 2\nv += 7\nv *= 2\nprint(v)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0008",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "25",
      "26",
      "24",
      "23"
    ],
    "answer": "24",
    "explanation": "Compound operators update the variable sequentially.",
    "explanationHinglish": "v me pehle y add hota hai aur phir 2 se multiply hota hai.",
    "code": "v = 8\nv += 4\nv *= 2\nprint(v)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0009",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "14 11",
      "14 110",
      "11 41"
    ],
    "answer": "14 11",
    "explanation": "Chained assignment binds both to the same immutable int initially; updating x rebinds only x.",
    "explanationHinglish": "Immutable int hone ki wajah se x badalne par y purani value par hi rehta hai.",
    "code": "x = y = 11\nx = x + 3\nprint(x, y)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0010",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18 12",
      "21 81",
      "Error",
      "18 120"
    ],
    "answer": "18 12",
    "explanation": "Chained assignment binds both to the same immutable int initially; updating x rebinds only x.",
    "explanationHinglish": "Immutable int hone ki wajah se x badalne par y purani value par hi rehta hai.",
    "code": "x = y = 12\nx = x + 6\nprint(x, y)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0011",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 7",
      "Error",
      "7 30",
      "7 3"
    ],
    "answer": "7 3",
    "explanation": "Chained assignment binds both to the same immutable int initially; updating x rebinds only x.",
    "explanationHinglish": "Immutable int hone ki wajah se x badalne par y purani value par hi rehta hai.",
    "code": "x = y = 3\nx = x + 4\nprint(x, y)"
  },
  {
    "id": "qz-code-py-vdrill-variables-0012",
    "topic": "variables",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9 70",
      "7 9",
      "9 7",
      "Error"
    ],
    "answer": "9 7",
    "explanation": "Chained assignment binds both to the same immutable int initially; updating x rebinds only x.",
    "explanationHinglish": "Immutable int hone ki wajah se x badalne par y purani value par hi rehta hai.",
    "code": "x = y = 7\nx = x + 2\nprint(x, y)"
  },
  {
    "id": "qz-code-py-vdrill-types-0013",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]eurT ,eslaF ,eurT ,eslaF[",
      "[False, True, False, True]",
      "[false, true, false, true]",
      "[False, True, False, True]0"
    ],
    "answer": "[False, True, False, True]",
    "explanation": "0 and '' are falsy; non-zero ints and non-empty strings are truthy.",
    "explanationHinglish": "0 aur empty string '' False hote hain, baaki non-empty values True hoti hain.",
    "code": "vals = [0, 3, '', 'algo']\nprint([bool(v) for v in vals])"
  },
  {
    "id": "qz-code-py-vdrill-types-0014",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[False, True, False, True]",
      "[false, true, false, true]",
      "[False, True, False, True]0",
      "]eurT ,eslaF ,eurT ,eslaF["
    ],
    "answer": "[False, True, False, True]",
    "explanation": "0 and '' are falsy; non-zero ints and non-empty strings are truthy.",
    "explanationHinglish": "0 aur empty string '' False hote hain, baaki non-empty values True hoti hain.",
    "code": "vals = [0, 7, '', 'code']\nprint([bool(v) for v in vals])"
  },
  {
    "id": "qz-code-py-vdrill-types-0015",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[false, true, false, true]",
      "[False, True, False, True]0",
      "]eurT ,eslaF ,eurT ,eslaF[",
      "[False, True, False, True]"
    ],
    "answer": "[False, True, False, True]",
    "explanation": "0 and '' are falsy; non-zero ints and non-empty strings are truthy.",
    "explanationHinglish": "0 aur empty string '' False hote hain, baaki non-empty values True hoti hain.",
    "code": "vals = [0, 5, '', 'data']\nprint([bool(v) for v in vals])"
  },
  {
    "id": "qz-code-py-vdrill-types-0016",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[False, True, False, True]0",
      "]eurT ,eslaF ,eurT ,eslaF[",
      "[False, True, False, True]",
      "[false, true, false, true]"
    ],
    "answer": "[False, True, False, True]",
    "explanation": "0 and '' are falsy; non-zero ints and non-empty strings are truthy.",
    "explanationHinglish": "0 aur empty string '' False hote hain, baaki non-empty values True hoti hain.",
    "code": "vals = [0, 4, '', 'ml']\nprint([bool(v) for v in vals])"
  },
  {
    "id": "qz-code-py-vdrill-types-0017",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3.0 30",
      "3.0 3",
      "Error",
      "3 0.3"
    ],
    "answer": "3.0 3",
    "explanation": "/ returns float while // floors to integer.",
    "explanationHinglish": "/ hamesha decimal float deta hai jabki // floor integer deta hai.",
    "code": "print(6 / 2, 6 // 2)"
  },
  {
    "id": "qz-code-py-vdrill-types-0018",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4.5 4",
      "4.5 40",
      "4 5.4",
      "Error"
    ],
    "answer": "4.5 4",
    "explanation": "/ returns float while // floors to integer.",
    "explanationHinglish": "/ hamesha decimal float deta hai jabki // floor integer deta hai.",
    "code": "print(9 / 2, 9 // 2)"
  },
  {
    "id": "qz-code-py-vdrill-types-0019",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "1.0 10",
      "1 0.1",
      "1.0 1"
    ],
    "answer": "1.0 1",
    "explanation": "/ returns float while // floors to integer.",
    "explanationHinglish": "/ hamesha decimal float deta hai jabki // floor integer deta hai.",
    "code": "print(2 / 2, 2 // 2)"
  },
  {
    "id": "qz-code-py-vdrill-types-0020",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "4.0 40",
      "4.0 4",
      "4 0.4"
    ],
    "answer": "4.0 4",
    "explanation": "/ returns float while // floors to integer.",
    "explanationHinglish": "/ hamesha decimal float deta hai jabki // floor integer deta hai.",
    "code": "print(8 / 2, 8 // 2)"
  },
  {
    "id": "qz-code-py-vdrill-types-0021",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ],
    "answer": "21",
    "explanation": "int(str, base) parses binary strings directly.",
    "explanationHinglish": "int('1010', 2) binary string ko decimal integer 10 me convert karta hai.",
    "code": "print(int('1010', 2) + 11)"
  },
  {
    "id": "qz-code-py-vdrill-types-0022",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "22",
      "21",
      "23",
      "24"
    ],
    "answer": "22",
    "explanation": "int(str, base) parses binary strings directly.",
    "explanationHinglish": "int('1010', 2) binary string ko decimal integer 10 me convert karta hai.",
    "code": "print(int('1010', 2) + 12)"
  },
  {
    "id": "qz-code-py-vdrill-types-0023",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "12",
      "15",
      "14",
      "13"
    ],
    "answer": "13",
    "explanation": "int(str, base) parses binary strings directly.",
    "explanationHinglish": "int('1010', 2) binary string ko decimal integer 10 me convert karta hai.",
    "code": "print(int('1010', 2) + 3)"
  },
  {
    "id": "qz-code-py-vdrill-types-0024",
    "topic": "types",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "19",
      "18",
      "17",
      "16"
    ],
    "answer": "17",
    "explanation": "int(str, base) parses binary strings directly.",
    "explanationHinglish": "int('1010', 2) binary string ko decimal integer 10 me convert karta hai.",
    "code": "print(int('1010', 2) + 7)"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0025",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4:ogla",
      "algo:4",
      "ALGO:4",
      "algo:40"
    ],
    "answer": "algo:4",
    "explanation": "f-strings embed any expression cleanly inside braces.",
    "explanationHinglish": "f-string ke curly braces ke andar variable ya `len()` expression chal jaata hai.",
    "code": "w = 'algo'\nprint(f'{w}:{len(w)}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0026",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "code:4",
      "code:40",
      "CODE:4",
      "4:edoc"
    ],
    "answer": "code:4",
    "explanation": "f-strings embed any expression cleanly inside braces.",
    "explanationHinglish": "f-string ke curly braces ke andar variable ya `len()` expression chal jaata hai.",
    "code": "w = 'code'\nprint(f'{w}:{len(w)}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0027",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4:atad",
      "DATA:4",
      "data:40",
      "data:4"
    ],
    "answer": "data:4",
    "explanation": "f-strings embed any expression cleanly inside braces.",
    "explanationHinglish": "f-string ke curly braces ke andar variable ya `len()` expression chal jaata hai.",
    "code": "w = 'data'\nprint(f'{w}:{len(w)}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0028",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "ml:20",
      "ML:2",
      "ml:2",
      "2:lm"
    ],
    "answer": "ml:2",
    "explanation": "f-strings embed any expression cleanly inside braces.",
    "explanationHinglish": "f-string ke curly braces ke andar variable ya `len()` expression chal jaata hai.",
    "code": "w = 'ml'\nprint(f'{w}:{len(w)}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0029",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6->3!0",
      "6->3!",
      "Error",
      "!3>-6"
    ],
    "answer": "6->3!",
    "explanation": "sep sits between arguments and end replaces the trailing newline.",
    "explanationHinglish": "sep values ke beech aata hai aur end line ke aakhir me.",
    "code": "print(6, 3, sep='->', end='!')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0030",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9->5!",
      "Error",
      "9->5!0",
      "!5>-9"
    ],
    "answer": "9->5!",
    "explanation": "sep sits between arguments and end replaces the trailing newline.",
    "explanationHinglish": "sep values ke beech aata hai aur end line ke aakhir me.",
    "code": "print(9, 5, sep='->', end='!')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0031",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2->7!0",
      "Error",
      "!7>-2",
      "2->7!"
    ],
    "answer": "2->7!",
    "explanation": "sep sits between arguments and end replaces the trailing newline.",
    "explanationHinglish": "sep values ke beech aata hai aur end line ke aakhir me.",
    "code": "print(2, 7, sep='->', end='!')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0032",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "!4>-8",
      "Error",
      "8->4!",
      "8->4!0"
    ],
    "answer": "8->4!",
    "explanation": "sep sits between arguments and end replaces the trailing newline.",
    "explanationHinglish": "sep values ke beech aata hai aur end line ke aakhir me.",
    "code": "print(8, 4, sep='->', end='!')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0033",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "76.3",
      "3.67",
      "3.670",
      "Error"
    ],
    "answer": "3.67",
    "explanation": ":.2f rounds floating output to 2 decimal places.",
    "explanationHinglish": ":.2f decimal ke baad exact 2 digits tak format karta hai.",
    "code": "val = 11 / 3\nprint(f'{val:.2f}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0034",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4.00",
      "4.000",
      "00.4",
      "Error"
    ],
    "answer": "4.00",
    "explanation": ":.2f rounds floating output to 2 decimal places.",
    "explanationHinglish": ":.2f decimal ke baad exact 2 digits tak format karta hai.",
    "code": "val = 12 / 3\nprint(f'{val:.2f}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0035",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "00.1",
      "1.000",
      "1.00"
    ],
    "answer": "1.00",
    "explanation": ":.2f rounds floating output to 2 decimal places.",
    "explanationHinglish": ":.2f decimal ke baad exact 2 digits tak format karta hai.",
    "code": "val = 3 / 3\nprint(f'{val:.2f}')"
  },
  {
    "id": "qz-code-py-vdrill-input_output-0036",
    "topic": "input_output",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "33.2",
      "2.33",
      "2.330"
    ],
    "answer": "2.33",
    "explanation": ":.2f rounds floating output to 2 decimal places.",
    "explanationHinglish": ":.2f decimal ke baad exact 2 digits tak format karta hai.",
    "code": "val = 7 / 3\nprint(f'{val:.2f}')"
  },
  {
    "id": "qz-code-py-vdrill-operators-0037",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "20",
      "19",
      "18",
      "21"
    ],
    "answer": "19",
    "explanation": "** runs before *, which runs before +.",
    "explanationHinglish": "Precedence order: pehle power (**), phir multiply (*), phir add (+).",
    "code": "print(3 + 4 * 2 ** 2)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0038",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "16",
      "14",
      "17"
    ],
    "answer": "15",
    "explanation": "** runs before *, which runs before +.",
    "explanationHinglish": "Precedence order: pehle power (**), phir multiply (*), phir add (+).",
    "code": "print(7 + 2 * 2 ** 2)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0039",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "30",
      "28",
      "31",
      "29"
    ],
    "answer": "29",
    "explanation": "** runs before *, which runs before +.",
    "explanationHinglish": "Precedence order: pehle power (**), phir multiply (*), phir add (+).",
    "code": "print(5 + 6 * 2 ** 2)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0040",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "38",
      "35",
      "36",
      "37"
    ],
    "answer": "36",
    "explanation": "** runs before *, which runs before +.",
    "explanationHinglish": "Precedence order: pehle power (**), phir multiply (*), phir add (+).",
    "code": "print(4 + 8 * 2 ** 2)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0041",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "XORing twice with the same number restores the original number.",
    "explanationHinglish": "Ek hi number se do baar XOR karne par wapas original number milta hai.",
    "code": "print((6 ^ 3) ^ 3)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0042",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "XORing twice with the same number restores the original number.",
    "explanationHinglish": "Ek hi number se do baar XOR karne par wapas original number milta hai.",
    "code": "print((9 ^ 5) ^ 5)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0043",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "XORing twice with the same number restores the original number.",
    "explanationHinglish": "Ek hi number se do baar XOR karne par wapas original number milta hai.",
    "code": "print((2 ^ 7) ^ 7)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0044",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "XORing twice with the same number restores the original number.",
    "explanationHinglish": "Ek hi number se do baar XOR karne par wapas original number milta hai.",
    "code": "print((8 ^ 4) ^ 4)"
  },
  {
    "id": "qz-code-py-vdrill-operators-0045",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(5, 3)0",
      "(5, 3)",
      ")3 ,5(",
      "Error"
    ],
    "answer": "(5, 3)",
    "explanation": "divmod(a, b) returns (a // b, a % b) as a tuple.",
    "explanationHinglish": "divmod ek hi baar me quotient aur remainder dono ka tuple deta hai.",
    "code": "print(divmod(11 + 17, 5))"
  },
  {
    "id": "qz-code-py-vdrill-operators-0046",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(5, 4)",
      "(5, 4)0",
      "Error",
      ")4 ,5("
    ],
    "answer": "(5, 4)",
    "explanation": "divmod(a, b) returns (a // b, a % b) as a tuple.",
    "explanationHinglish": "divmod ek hi baar me quotient aur remainder dono ka tuple deta hai.",
    "code": "print(divmod(12 + 17, 5))"
  },
  {
    "id": "qz-code-py-vdrill-operators-0047",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(4, 0)0",
      "Error",
      ")0 ,4(",
      "(4, 0)"
    ],
    "answer": "(4, 0)",
    "explanation": "divmod(a, b) returns (a // b, a % b) as a tuple.",
    "explanationHinglish": "divmod ek hi baar me quotient aur remainder dono ka tuple deta hai.",
    "code": "print(divmod(3 + 17, 5))"
  },
  {
    "id": "qz-code-py-vdrill-operators-0048",
    "topic": "operators",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(4, 4)0",
      ")4 ,4(",
      "(4, 4)",
      "Error"
    ],
    "answer": "(4, 4)",
    "explanation": "divmod(a, b) returns (a // b, a % b) as a tuple.",
    "explanationHinglish": "divmod ek hi baar me quotient aur remainder dono ka tuple deta hai.",
    "code": "print(divmod(7 + 17, 5))"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0049",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "dim",
      "mid",
      "MID",
      "mid0"
    ],
    "answer": "mid",
    "explanation": "Chained conditional expressions evaluate left to right.",
    "explanationHinglish": "Condition True ho toh pehla value, warna else ke baad wala check hota hai.",
    "code": "n = 3\nprint('hi' if n > 5 else ('mid' if n > 2 else 'lo'))"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0050",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "hi",
      "HI",
      "ih",
      "hi0"
    ],
    "answer": "hi",
    "explanation": "Chained conditional expressions evaluate left to right.",
    "explanationHinglish": "Condition True ho toh pehla value, warna else ke baad wala check hota hai.",
    "code": "n = 7\nprint('hi' if n > 5 else ('mid' if n > 2 else 'lo'))"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0051",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "MID",
      "mid0",
      "dim",
      "mid"
    ],
    "answer": "mid",
    "explanation": "Chained conditional expressions evaluate left to right.",
    "explanationHinglish": "Condition True ho toh pehla value, warna else ke baad wala check hota hai.",
    "code": "n = 5\nprint('hi' if n > 5 else ('mid' if n > 2 else 'lo'))"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0052",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "mid0",
      "dim",
      "mid",
      "MID"
    ],
    "answer": "mid",
    "explanation": "Chained conditional expressions evaluate left to right.",
    "explanationHinglish": "Condition True ho toh pehla value, warna else ke baad wala check hota hai.",
    "code": "n = 4\nprint('hi' if n > 5 else ('mid' if n > 2 else 'lo'))"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0053",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "`or` returns the first truthy operand.",
    "explanationHinglish": "`or` operator pehla non-zero / truthy value turant return kar deta hai.",
    "code": "a = 0 or 6 or 3\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0054",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "`or` returns the first truthy operand.",
    "explanationHinglish": "`or` operator pehla non-zero / truthy value turant return kar deta hai.",
    "code": "a = 0 or 9 or 5\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0055",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "`or` returns the first truthy operand.",
    "explanationHinglish": "`or` operator pehla non-zero / truthy value turant return kar deta hai.",
    "code": "a = 0 or 2 or 7\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0056",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "`or` returns the first truthy operand.",
    "explanationHinglish": "`or` operator pehla non-zero / truthy value turant return kar deta hai.",
    "code": "a = 0 or 8 or 4\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0057",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "`and` returns the last operand if all are truthy.",
    "explanationHinglish": "Sab truthy hone par `and` aakhri operand return karta hai.",
    "code": "a = 11 and 3\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0058",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "8",
      "7"
    ],
    "answer": "6",
    "explanation": "`and` returns the last operand if all are truthy.",
    "explanationHinglish": "Sab truthy hone par `and` aakhri operand return karta hai.",
    "code": "a = 12 and 6\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0059",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "`and` returns the last operand if all are truthy.",
    "explanationHinglish": "Sab truthy hone par `and` aakhri operand return karta hai.",
    "code": "a = 3 and 4\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-conditions-0060",
    "topic": "conditions",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "`and` returns the last operand if all are truthy.",
    "explanationHinglish": "Sab truthy hone par `and` aakhri operand return karta hai.",
    "code": "a = 7 and 2\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0061",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]2 ,4 ,6[",
      "[6, 4, 2]",
      "Error",
      "[6, 4, 2]0"
    ],
    "answer": "[6, 4, 2]",
    "explanation": "Negative step counts down stopping before 0.",
    "explanationHinglish": "Negative step `-2` peeche ki taraf step karta hai aur stop 0 se pehle rukta hai.",
    "code": "print(list(range(3 + 3, 0, -2)))"
  },
  {
    "id": "qz-code-py-vdrill-loops-0062",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[10, 8, 6, 4, 2]",
      "]2 ,4 ,6 ,8 ,01[",
      "[10, 8, 6, 4, 2]0",
      "Error"
    ],
    "answer": "[10, 8, 6, 4, 2]",
    "explanation": "Negative step counts down stopping before 0.",
    "explanationHinglish": "Negative step `-2` peeche ki taraf step karta hai aur stop 0 se pehle rukta hai.",
    "code": "print(list(range(7 + 3, 0, -2)))"
  },
  {
    "id": "qz-code-py-vdrill-loops-0063",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]2 ,4 ,6 ,8[",
      "[8, 6, 4, 2]0",
      "Error",
      "[8, 6, 4, 2]"
    ],
    "answer": "[8, 6, 4, 2]",
    "explanation": "Negative step counts down stopping before 0.",
    "explanationHinglish": "Negative step `-2` peeche ki taraf step karta hai aur stop 0 se pehle rukta hai.",
    "code": "print(list(range(5 + 3, 0, -2)))"
  },
  {
    "id": "qz-code-py-vdrill-loops-0064",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[7, 5, 3, 1]0",
      "]1 ,3 ,5 ,7[",
      "[7, 5, 3, 1]",
      "Error"
    ],
    "answer": "[7, 5, 3, 1]",
    "explanation": "Negative step counts down stopping before 0.",
    "explanationHinglish": "Negative step `-2` peeche ki taraf step karta hai aur stop 0 se pehle rukta hai.",
    "code": "print(list(range(4 + 3, 0, -2)))"
  },
  {
    "id": "qz-code-py-vdrill-loops-0065",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4 e0",
      "4 e",
      "e 4",
      "4 E"
    ],
    "answer": "4 e",
    "explanation": "enumerate(..., start=1) begins numbering at 1.",
    "explanationHinglish": "start=1 dene se numbering 0 ki jagah 1 se shuru hoti hai.",
    "code": "for i, c in enumerate('tree', start=1):\n    pass\nprint(i, c)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0066",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4 e",
      "e 4",
      "4 E",
      "4 e0"
    ],
    "answer": "4 e",
    "explanation": "enumerate(..., start=1) begins numbering at 1.",
    "explanationHinglish": "start=1 dene se numbering 0 ki jagah 1 se shuru hoti hai.",
    "code": "for i, c in enumerate('node', start=1):\n    pass\nprint(i, c)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0067",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "p 4",
      "4 P",
      "4 p0",
      "4 p"
    ],
    "answer": "4 p",
    "explanation": "enumerate(..., start=1) begins numbering at 1.",
    "explanationHinglish": "start=1 dene se numbering 0 ki jagah 1 se shuru hoti hai.",
    "code": "for i, c in enumerate('heap', start=1):\n    pass\nprint(i, c)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0068",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "h 4",
      "4 h0",
      "4 h",
      "4 H"
    ],
    "answer": "4 h",
    "explanation": "enumerate(..., start=1) begins numbering at 1.",
    "explanationHinglish": "start=1 dene se numbering 0 ki jagah 1 se shuru hoti hai.",
    "code": "for i, c in enumerate('hash', start=1):\n    pass\nprint(i, c)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0069",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "48",
      "49",
      "51",
      "50"
    ],
    "answer": "49",
    "explanation": "continue skips even values and sums only odd integers.",
    "explanationHinglish": "continue even numbers ko skip kar deta hai, isliye sirf odd numbers add hote hain.",
    "code": "s = 0\nfor i in range(1, 11 + 4):\n    if i % 2 == 0: continue\n    s += i\nprint(s)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0070",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "64",
      "66",
      "65",
      "63"
    ],
    "answer": "64",
    "explanation": "continue skips even values and sums only odd integers.",
    "explanationHinglish": "continue even numbers ko skip kar deta hai, isliye sirf odd numbers add hote hain.",
    "code": "s = 0\nfor i in range(1, 12 + 4):\n    if i % 2 == 0: continue\n    s += i\nprint(s)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0071",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "continue skips even values and sums only odd integers.",
    "explanationHinglish": "continue even numbers ko skip kar deta hai, isliye sirf odd numbers add hote hain.",
    "code": "s = 0\nfor i in range(1, 3 + 4):\n    if i % 2 == 0: continue\n    s += i\nprint(s)"
  },
  {
    "id": "qz-code-py-vdrill-loops-0072",
    "topic": "loops",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "27",
      "26",
      "25",
      "24"
    ],
    "answer": "25",
    "explanation": "continue skips even values and sums only odd integers.",
    "explanationHinglish": "continue even numbers ko skip kar deta hai, isliye sirf odd numbers add hote hain.",
    "code": "s = 0\nfor i in range(1, 7 + 4):\n    if i % 2 == 0: continue\n    s += i\nprint(s)"
  },
  {
    "id": "qz-code-py-vdrill-strings-0073",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "T_3",
      "t_3",
      "3_t",
      "t_30"
    ],
    "answer": "t_3",
    "explanation": "Negative start `-3:` grabs the last 3 characters.",
    "explanationHinglish": "`s[-3:]` string ke aakhri 3 characters slice karta hai.",
    "code": "s = 'CodeQuest_3'\nprint(s[-3:])"
  },
  {
    "id": "qz-code-py-vdrill-strings-0074",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "t_7",
      "T_7",
      "7_t",
      "t_70"
    ],
    "answer": "t_7",
    "explanation": "Negative start `-3:` grabs the last 3 characters.",
    "explanationHinglish": "`s[-3:]` string ke aakhri 3 characters slice karta hai.",
    "code": "s = 'CodeQuest_7'\nprint(s[-3:])"
  },
  {
    "id": "qz-code-py-vdrill-strings-0075",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "t_50",
      "5_t",
      "T_5",
      "t_5"
    ],
    "answer": "t_5",
    "explanation": "Negative start `-3:` grabs the last 3 characters.",
    "explanationHinglish": "`s[-3:]` string ke aakhri 3 characters slice karta hai.",
    "code": "s = 'CodeQuest_5'\nprint(s[-3:])"
  },
  {
    "id": "qz-code-py-vdrill-strings-0076",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "T_4",
      "4_t",
      "t_4",
      "t_40"
    ],
    "answer": "t_4",
    "explanation": "Negative start `-3:` grabs the last 3 characters.",
    "explanationHinglish": "`s[-3:]` string ke aakhri 3 characters slice karta hai.",
    "code": "s = 'CodeQuest_4'\nprint(s[-3:])"
  },
  {
    "id": "qz-code-py-vdrill-strings-0077",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "xaab0",
      "xaab",
      "baax",
      "XAAB"
    ],
    "answer": "xaab",
    "explanation": "The optional 3rd argument limits how many replacements occur.",
    "explanationHinglish": "replace ka 3rd argument batata hai kitni baar replace karna hai.",
    "code": "s = 'aaab'\nprint(s.replace('a', 'x', 3 % 3 + 1))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0078",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "xxxb",
      "XXXB",
      "bxxx",
      "xxxb0"
    ],
    "answer": "xxxb",
    "explanation": "The optional 3rd argument limits how many replacements occur.",
    "explanationHinglish": "replace ka 3rd argument batata hai kitni baar replace karna hai.",
    "code": "s = 'aaab'\nprint(s.replace('a', 'x', 5 % 3 + 1))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0079",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "baxx",
      "XXAB",
      "xxab0",
      "xxab"
    ],
    "answer": "xxab",
    "explanation": "The optional 3rd argument limits how many replacements occur.",
    "explanationHinglish": "replace ka 3rd argument batata hai kitni baar replace karna hai.",
    "code": "s = 'aaab'\nprint(s.replace('a', 'x', 7 % 3 + 1))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0080",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "XXAB",
      "xxab0",
      "xxab",
      "baxx"
    ],
    "answer": "xxab",
    "explanation": "The optional 3rd argument limits how many replacements occur.",
    "explanationHinglish": "replace ka 3rd argument batata hai kitni baar replace karna hai.",
    "code": "s = 'aaab'\nprint(s.replace('a', 'x', 4 % 3 + 1))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0081",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "DP",
      "dp",
      "dp0",
      "pd"
    ],
    "answer": "dp",
    "explanation": "strip(chars) removes any leading/trailing characters in chars.",
    "explanationHinglish": "strip('-') aage aur peeche ke saare '-' hata deta hai.",
    "code": "s = '---dp---'\nprint(s.strip('-'))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0082",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "bit",
      "tib",
      "BIT",
      "bit0"
    ],
    "answer": "bit",
    "explanation": "strip(chars) removes any leading/trailing characters in chars.",
    "explanationHinglish": "strip('-') aage aur peeche ke saare '-' hata deta hai.",
    "code": "s = '---bit---'\nprint(s.strip('-'))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0083",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "ogla",
      "algo0",
      "ALGO",
      "algo"
    ],
    "answer": "algo",
    "explanation": "strip(chars) removes any leading/trailing characters in chars.",
    "explanationHinglish": "strip('-') aage aur peeche ke saare '-' hata deta hai.",
    "code": "s = '---algo---'\nprint(s.strip('-'))"
  },
  {
    "id": "qz-code-py-vdrill-strings-0084",
    "topic": "strings",
    "language": "python",
    "difficulty": "easy",
    "prompt": "What does this Python snippet output?",
    "options": [
      "edoc",
      "CODE",
      "code",
      "code0"
    ],
    "answer": "code",
    "explanation": "strip(chars) removes any leading/trailing characters in chars.",
    "explanationHinglish": "strip('-') aage aur peeche ke saare '-' hata deta hai.",
    "code": "s = '---code---'\nprint(s.strip('-'))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0085",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "*args bundles positional arguments into a tuple for sum().",
    "explanationHinglish": "*args saare arguments ko tuple me pack kar deta hai.",
    "code": "def add(*a): return sum(a)\nprint(add(3, 4, 1))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0086",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "11",
      "9"
    ],
    "answer": "10",
    "explanation": "*args bundles positional arguments into a tuple for sum().",
    "explanationHinglish": "*args saare arguments ko tuple me pack kar deta hai.",
    "code": "def add(*a): return sum(a)\nprint(add(7, 2, 1))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0087",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "13",
      "11",
      "14",
      "12"
    ],
    "answer": "12",
    "explanation": "*args bundles positional arguments into a tuple for sum().",
    "explanationHinglish": "*args saare arguments ko tuple me pack kar deta hai.",
    "code": "def add(*a): return sum(a)\nprint(add(5, 6, 1))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0088",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "14",
      "13",
      "12"
    ],
    "answer": "13",
    "explanation": "*args bundles positional arguments into a tuple for sum().",
    "explanationHinglish": "*args saare arguments ko tuple me pack kar deta hai.",
    "code": "def add(*a): return sum(a)\nprint(add(4, 8, 1))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0089",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18 180",
      "18 18",
      "81 81",
      "Error"
    ],
    "answer": "18 18",
    "explanation": "Explicit second argument overrides the default b.",
    "explanationHinglish": "Doosra argument pass karne par default value override ho jaati hai.",
    "code": "def f(a, b=3): return a * b\nprint(f(6), f(6, 3))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0090",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "45 27",
      "Error",
      "45 270",
      "72 54"
    ],
    "answer": "45 27",
    "explanation": "Explicit second argument overrides the default b.",
    "explanationHinglish": "Doosra argument pass karne par default value override ho jaati hai.",
    "code": "def f(a, b=5): return a * b\nprint(f(9), f(9, 3))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0091",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6 41",
      "Error",
      "14 60",
      "14 6"
    ],
    "answer": "14 6",
    "explanation": "Explicit second argument overrides the default b.",
    "explanationHinglish": "Doosra argument pass karne par default value override ho jaati hai.",
    "code": "def f(a, b=7): return a * b\nprint(f(2), f(2, 3))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0092",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "42 23",
      "32 24",
      "32 240"
    ],
    "answer": "32 24",
    "explanation": "Explicit second argument overrides the default b.",
    "explanationHinglish": "Doosra argument pass karne par default value override ho jaati hai.",
    "code": "def f(a, b=4): return a * b\nprint(f(8), f(8, 3))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0093",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "14",
      "16",
      "13"
    ],
    "answer": "14",
    "explanation": "Functions are first-class objects in Python and can be passed as arguments.",
    "explanationHinglish": "Python me functions ko variable/argument ki tarah pass kiya ja sakta hai.",
    "code": "def apply(fn, v): return fn(v)\nprint(apply(lambda k: k + 3, 11))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0094",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18",
      "19",
      "17",
      "20"
    ],
    "answer": "18",
    "explanation": "Functions are first-class objects in Python and can be passed as arguments.",
    "explanationHinglish": "Python me functions ko variable/argument ki tarah pass kiya ja sakta hai.",
    "code": "def apply(fn, v): return fn(v)\nprint(apply(lambda k: k + 6, 12))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0095",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Functions are first-class objects in Python and can be passed as arguments.",
    "explanationHinglish": "Python me functions ko variable/argument ki tarah pass kiya ja sakta hai.",
    "code": "def apply(fn, v): return fn(v)\nprint(apply(lambda k: k + 4, 3))"
  },
  {
    "id": "qz-code-py-vdrill-functions-0096",
    "topic": "functions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explanation": "Functions are first-class objects in Python and can be passed as arguments.",
    "explanationHinglish": "Python me functions ko variable/argument ki tarah pass kiya ja sakta hai.",
    "code": "def apply(fn, v): return fn(v)\nprint(apply(lambda k: k + 2, 7))"
  },
  {
    "id": "qz-code-py-vdrill-lists-0097",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 4",
      "4 2",
      "4 20",
      "Error"
    ],
    "answer": "4 2",
    "explanation": "pop(1) removes and returns the element at index 1.",
    "explanationHinglish": "pop(1) index 1 wala element hata kar return karta hai.",
    "code": "a = [3, 4, 99]\nval = a.pop(1)\nprint(val, len(a))"
  },
  {
    "id": "qz-code-py-vdrill-lists-0098",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 2",
      "2 20",
      "Error",
      "0"
    ],
    "answer": "2 2",
    "explanation": "pop(1) removes and returns the element at index 1.",
    "explanationHinglish": "pop(1) index 1 wala element hata kar return karta hai.",
    "code": "a = [7, 2, 99]\nval = a.pop(1)\nprint(val, len(a))"
  },
  {
    "id": "qz-code-py-vdrill-lists-0099",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 6",
      "6 20",
      "Error",
      "6 2"
    ],
    "answer": "6 2",
    "explanation": "pop(1) removes and returns the element at index 1.",
    "explanationHinglish": "pop(1) index 1 wala element hata kar return karta hai.",
    "code": "a = [5, 6, 99]\nval = a.pop(1)\nprint(val, len(a))"
  },
  {
    "id": "qz-code-py-vdrill-lists-0100",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8 20",
      "Error",
      "8 2",
      "2 8"
    ],
    "answer": "8 2",
    "explanation": "pop(1) removes and returns the element at index 1.",
    "explanationHinglish": "pop(1) index 1 wala element hata kar return karta hai.",
    "code": "a = [4, 8, 99]\nval = a.pop(1)\nprint(val, len(a))"
  },
  {
    "id": "qz-code-py-vdrill-lists-0101",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]9 ,3 ,6[",
      "[6, 3, 9]",
      "[6, 3, 9]0",
      "Error"
    ],
    "answer": "[6, 3, 9]",
    "explanation": "insert(idx, val) shifts elements right starting at idx.",
    "explanationHinglish": "insert(1, y) index 1 par y daal kar baaki elements aage shift karta hai.",
    "code": "a = [6, 9]\na.insert(1, 3)\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-lists-0102",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[9, 5, 9]",
      "]9 ,5 ,9[",
      "Error",
      "[9, 5, 9]0"
    ],
    "answer": "[9, 5, 9]",
    "explanation": "insert(idx, val) shifts elements right starting at idx.",
    "explanationHinglish": "insert(1, y) index 1 par y daal kar baaki elements aage shift karta hai.",
    "code": "a = [9, 9]\na.insert(1, 5)\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-lists-0103",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]9 ,7 ,2[",
      "[2, 7, 9]0",
      "[2, 7, 9]"
    ],
    "answer": "[2, 7, 9]",
    "explanation": "insert(idx, val) shifts elements right starting at idx.",
    "explanationHinglish": "insert(1, y) index 1 par y daal kar baaki elements aage shift karta hai.",
    "code": "a = [2, 9]\na.insert(1, 7)\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-lists-0104",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]9 ,4 ,8[",
      "[8, 4, 9]",
      "[8, 4, 9]0"
    ],
    "answer": "[8, 4, 9]",
    "explanation": "insert(idx, val) shifts elements right starting at idx.",
    "explanationHinglish": "insert(1, y) index 1 par y daal kar baaki elements aage shift karta hai.",
    "code": "a = [8, 9]\na.insert(1, 4)\nprint(a)"
  },
  {
    "id": "qz-code-py-vdrill-lists-0105",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "list.reverse() mutates the list in place and returns None.",
    "explanationHinglish": "a.reverse() list ko in-place ulta kar deta hai.",
    "code": "a = [11, 3, 7]\na.reverse()\nprint(a[0])"
  },
  {
    "id": "qz-code-py-vdrill-lists-0106",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "list.reverse() mutates the list in place and returns None.",
    "explanationHinglish": "a.reverse() list ko in-place ulta kar deta hai.",
    "code": "a = [12, 6, 7]\na.reverse()\nprint(a[0])"
  },
  {
    "id": "qz-code-py-vdrill-lists-0107",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "list.reverse() mutates the list in place and returns None.",
    "explanationHinglish": "a.reverse() list ko in-place ulta kar deta hai.",
    "code": "a = [3, 4, 7]\na.reverse()\nprint(a[0])"
  },
  {
    "id": "qz-code-py-vdrill-lists-0108",
    "topic": "lists",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "9",
      "7",
      "8"
    ],
    "answer": "7",
    "explanation": "list.reverse() mutates the list in place and returns None.",
    "explanationHinglish": "a.reverse() list ko in-place ulta kar deta hai.",
    "code": "a = [7, 2, 7]\na.reverse()\nprint(a[0])"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0109",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "3 8",
      "3 80",
      "8 3"
    ],
    "answer": "3 8",
    "explanation": "+ creates a new combined tuple.",
    "explanationHinglish": "+ se do tuples jud kar naya tuple banta hai.",
    "code": "t = (3,) + (4, 8)\nprint(len(t), t[-1])"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0110",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 8",
      "3 80",
      "8 3",
      "Error"
    ],
    "answer": "3 8",
    "explanation": "+ creates a new combined tuple.",
    "explanationHinglish": "+ se do tuples jud kar naya tuple banta hai.",
    "code": "t = (7,) + (2, 8)\nprint(len(t), t[-1])"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0111",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 80",
      "8 3",
      "Error",
      "3 8"
    ],
    "answer": "3 8",
    "explanation": "+ creates a new combined tuple.",
    "explanationHinglish": "+ se do tuples jud kar naya tuple banta hai.",
    "code": "t = (5,) + (6, 8)\nprint(len(t), t[-1])"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0112",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8 3",
      "Error",
      "3 8",
      "3 80"
    ],
    "answer": "3 8",
    "explanation": "+ creates a new combined tuple.",
    "explanationHinglish": "+ se do tuples jud kar naya tuple banta hai.",
    "code": "t = (4,) + (8, 8)\nprint(len(t), t[-1])"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0113",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "2 1",
      "1 2",
      "2 10"
    ],
    "answer": "2 1",
    "explanation": "count finds frequency; index finds first occurrence.",
    "explanationHinglish": "count frequency batata hai aur index pehli position.",
    "code": "t = (6, 3, 6)\nprint(t.count(6), t.index(3))"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0114",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 1",
      "1 2",
      "2 10",
      "Error"
    ],
    "answer": "2 1",
    "explanation": "count finds frequency; index finds first occurrence.",
    "explanationHinglish": "count frequency batata hai aur index pehli position.",
    "code": "t = (9, 5, 9)\nprint(t.count(9), t.index(5))"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0115",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1 2",
      "2 10",
      "Error",
      "2 1"
    ],
    "answer": "2 1",
    "explanation": "count finds frequency; index finds first occurrence.",
    "explanationHinglish": "count frequency batata hai aur index pehli position.",
    "code": "t = (2, 7, 2)\nprint(t.count(2), t.index(7))"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0116",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 10",
      "Error",
      "2 1",
      "1 2"
    ],
    "answer": "2 1",
    "explanation": "count finds frequency; index finds first occurrence.",
    "explanationHinglish": "count frequency batata hai aur index pehli position.",
    "code": "t = (8, 4, 8)\nprint(t.count(8), t.index(4))"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0117",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "3 11",
      "11 3",
      "3 110"
    ],
    "answer": "3 11",
    "explanation": "Odd number of swaps (3) swaps the pair.",
    "explanationHinglish": "3 baar swap karne par a aur b apas me badal jaate hain.",
    "code": "a, b = 11, 3\nfor _ in range(3): a, b = b, a\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0118",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6 12",
      "6 120",
      "Error",
      "21 6"
    ],
    "answer": "6 12",
    "explanation": "Odd number of swaps (3) swaps the pair.",
    "explanationHinglish": "3 baar swap karne par a aur b apas me badal jaate hain.",
    "code": "a, b = 12, 6\nfor _ in range(3): a, b = b, a\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0119",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4 30",
      "3 4",
      "Error",
      "4 3"
    ],
    "answer": "4 3",
    "explanation": "Odd number of swaps (3) swaps the pair.",
    "explanationHinglish": "3 baar swap karne par a aur b apas me badal jaate hain.",
    "code": "a, b = 3, 4\nfor _ in range(3): a, b = b, a\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-tuples-0120",
    "topic": "tuples",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "2 70",
      "2 7",
      "7 2"
    ],
    "answer": "2 7",
    "explanation": "Odd number of swaps (3) swaps the pair.",
    "explanationHinglish": "3 baar swap karne par a aur b apas me badal jaate hain.",
    "code": "a, b = 7, 2\nfor _ in range(3): a, b = b, a\nprint(a, b)"
  },
  {
    "id": "qz-code-py-vdrill-sets-0121",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Duplicates like y merge into a single entry.",
    "explanationHinglish": "Set me duplicate values ek hi baar rehti hain.",
    "code": "print(len({3, 4} | {4, 99}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0122",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "Duplicates like y merge into a single entry.",
    "explanationHinglish": "Set me duplicate values ek hi baar rehti hain.",
    "code": "print(len({7, 2} | {2, 99}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0123",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "Duplicates like y merge into a single entry.",
    "explanationHinglish": "Set me duplicate values ek hi baar rehti hain.",
    "code": "print(len({5, 6} | {6, 99}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0124",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Duplicates like y merge into a single entry.",
    "explanationHinglish": "Set me duplicate values ek hi baar rehti hain.",
    "code": "print(len({4, 8} | {8, 99}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0125",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]05 ,6[",
      "[6, 50]",
      "Error",
      "[6, 50]0"
    ],
    "answer": "[6, 50]",
    "explanation": "^ keeps elements present in exactly one set.",
    "explanationHinglish": "^ sirf un elements ko rakhta hai jo kisi ek hi set me hon.",
    "code": "print(sorted({6, 3} ^ {3, 50}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0126",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[9, 50]",
      "Error",
      "]05 ,9[",
      "[9, 50]0"
    ],
    "answer": "[9, 50]",
    "explanation": "^ keeps elements present in exactly one set.",
    "explanationHinglish": "^ sirf un elements ko rakhta hai jo kisi ek hi set me hon.",
    "code": "print(sorted({9, 5} ^ {5, 50}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0127",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]05 ,2[",
      "[2, 50]0",
      "Error",
      "[2, 50]"
    ],
    "answer": "[2, 50]",
    "explanation": "^ keeps elements present in exactly one set.",
    "explanationHinglish": "^ sirf un elements ko rakhta hai jo kisi ek hi set me hon.",
    "code": "print(sorted({2, 7} ^ {7, 50}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0128",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]05 ,8[",
      "[8, 50]",
      "[8, 50]0"
    ],
    "answer": "[8, 50]",
    "explanation": "^ keeps elements present in exactly one set.",
    "explanationHinglish": "^ sirf un elements ko rakhta hai jo kisi ek hi set me hon.",
    "code": "print(sorted({8, 4} ^ {4, 50}))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0129",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[0, 1, 2]0",
      "[0, 1, 2]",
      "]2 ,1 ,0[",
      "Error"
    ],
    "answer": "[0, 1, 2]",
    "explanation": "Set comprehensions deduplicate computed values automatically.",
    "explanationHinglish": "Set comprehension duplicate remainders ko hata deta hai.",
    "code": "s = {i % 3 for i in range(11 + 5)}\nprint(sorted(s))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0130",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[0, 1, 2]",
      "]2 ,1 ,0[",
      "Error",
      "[0, 1, 2]0"
    ],
    "answer": "[0, 1, 2]",
    "explanation": "Set comprehensions deduplicate computed values automatically.",
    "explanationHinglish": "Set comprehension duplicate remainders ko hata deta hai.",
    "code": "s = {i % 3 for i in range(12 + 5)}\nprint(sorted(s))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0131",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]2 ,1 ,0[",
      "Error",
      "[0, 1, 2]0",
      "[0, 1, 2]"
    ],
    "answer": "[0, 1, 2]",
    "explanation": "Set comprehensions deduplicate computed values automatically.",
    "explanationHinglish": "Set comprehension duplicate remainders ko hata deta hai.",
    "code": "s = {i % 3 for i in range(3 + 5)}\nprint(sorted(s))"
  },
  {
    "id": "qz-code-py-vdrill-sets-0132",
    "topic": "sets",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[0, 1, 2]0",
      "[0, 1, 2]",
      "]2 ,1 ,0["
    ],
    "answer": "[0, 1, 2]",
    "explanation": "Set comprehensions deduplicate computed values automatically.",
    "explanationHinglish": "Set comprehension duplicate remainders ko hata deta hai.",
    "code": "s = {i % 3 for i in range(7 + 5)}\nprint(sorted(s))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0133",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "get returns existing value for 'a' and fallback for 'b'.",
    "explanationHinglish": "'a' ki value dict se aur missing 'b' ki default value milti hai.",
    "code": "d = {'a': 3}\nprint(d.get('a', 0) + d.get('b', 4))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0134",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "get returns existing value for 'a' and fallback for 'b'.",
    "explanationHinglish": "'a' ki value dict se aur missing 'b' ki default value milti hai.",
    "code": "d = {'a': 7}\nprint(d.get('a', 0) + d.get('b', 2))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0135",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "get returns existing value for 'a' and fallback for 'b'.",
    "explanationHinglish": "'a' ki value dict se aur missing 'b' ki default value milti hai.",
    "code": "d = {'a': 5}\nprint(d.get('a', 0) + d.get('b', 6))"
  }
];

const QUIZ_CHUNK_2: QuizQuestion[] = [
  {
    "id": "qz-code-py-vdrill-dictionaries-0136",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "get returns existing value for 'a' and fallback for 'b'.",
    "explanationHinglish": "'a' ki value dict se aur missing 'b' ki default value milti hai.",
    "code": "d = {'a': 4}\nprint(d.get('a', 0) + d.get('b', 8))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0137",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "update overwrites existing keys and adds new keys.",
    "explanationHinglish": "update purani key ki value overwrite karta hai aur nayi key add karta hai.",
    "code": "d = {'k': 6}\nd.update({'k': 3, 'm': 1})\nprint(d['k'] + d['m'])"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0138",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "8",
      "7"
    ],
    "answer": "6",
    "explanation": "update overwrites existing keys and adds new keys.",
    "explanationHinglish": "update purani key ki value overwrite karta hai aur nayi key add karta hai.",
    "code": "d = {'k': 9}\nd.update({'k': 5, 'm': 1})\nprint(d['k'] + d['m'])"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0139",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "10",
      "9",
      "8"
    ],
    "answer": "8",
    "explanation": "update overwrites existing keys and adds new keys.",
    "explanationHinglish": "update purani key ki value overwrite karta hai aur nayi key add karta hai.",
    "code": "d = {'k': 2}\nd.update({'k': 7, 'm': 1})\nprint(d['k'] + d['m'])"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0140",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "7",
      "5",
      "4"
    ],
    "answer": "5",
    "explanation": "update overwrites existing keys and adds new keys.",
    "explanationHinglish": "update purani key ki value overwrite karta hai aur nayi key add karta hai.",
    "code": "d = {'k': 8}\nd.update({'k': 4, 'm': 1})\nprint(d['k'] + d['m'])"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0141",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18",
      "16",
      "15",
      "17"
    ],
    "answer": "16",
    "explanation": "max(d.values()) finds the largest mapped value.",
    "explanationHinglish": "d.values() par max lagane se sabse bada square value milta hai.",
    "code": "d = {i: i*i for i in range(1, (11 % 3) + 3)}\nprint(max(d.values()))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0142",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "5",
      "3"
    ],
    "answer": "4",
    "explanation": "max(d.values()) finds the largest mapped value.",
    "explanationHinglish": "d.values() par max lagane se sabse bada square value milta hai.",
    "code": "d = {i: i*i for i in range(1, (12 % 3) + 3)}\nprint(max(d.values()))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0143",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "max(d.values()) finds the largest mapped value.",
    "explanationHinglish": "d.values() par max lagane se sabse bada square value milta hai.",
    "code": "d = {i: i*i for i in range(1, (3 % 3) + 3)}\nprint(max(d.values()))"
  },
  {
    "id": "qz-code-py-vdrill-dictionaries-0144",
    "topic": "dictionaries",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explanation": "max(d.values()) finds the largest mapped value.",
    "explanationHinglish": "d.values() par max lagane se sabse bada square value milta hai.",
    "code": "d = {i: i*i for i in range(1, (7 % 3) + 3)}\nprint(max(d.values()))"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0145",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[6, 10, 14]0",
      "[6, 10, 14]",
      "]41 ,01 ,6[",
      "Error"
    ],
    "answer": "[6, 10, 14]",
    "explanation": "Filter keeps odd i, then multiplies by 2.",
    "explanationHinglish": "if condition se sirf odd numbers select hokar double hote hain.",
    "code": "print([i * 2 for i in range(3, 3 + 5) if i % 2 == 1])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0146",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[14, 18, 22]",
      "]22 ,81 ,41[",
      "Error",
      "[14, 18, 22]0"
    ],
    "answer": "[14, 18, 22]",
    "explanation": "Filter keeps odd i, then multiplies by 2.",
    "explanationHinglish": "if condition se sirf odd numbers select hokar double hote hain.",
    "code": "print([i * 2 for i in range(7, 7 + 5) if i % 2 == 1])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0147",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[10, 14, 18]0",
      "]81 ,41 ,01[",
      "[10, 14, 18]"
    ],
    "answer": "[10, 14, 18]",
    "explanation": "Filter keeps odd i, then multiplies by 2.",
    "explanationHinglish": "if condition se sirf odd numbers select hokar double hote hain.",
    "code": "print([i * 2 for i in range(5, 5 + 5) if i % 2 == 1])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0148",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[10, 14]0",
      "]41 ,01[",
      "[10, 14]",
      "Error"
    ],
    "answer": "[10, 14]",
    "explanation": "Filter keeps odd i, then multiplies by 2.",
    "explanationHinglish": "if condition se sirf odd numbers select hokar double hote hain.",
    "code": "print([i * 2 for i in range(4, 4 + 5) if i % 2 == 1])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0149",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]9 ,8 ,4 ,3[",
      "[3, 4, 8, 9]",
      "Error",
      "[3, 4, 8, 9]0"
    ],
    "answer": "[3, 4, 8, 9]",
    "explanation": "Nested comprehension evaluates outer loop first, inner loop second.",
    "explanationHinglish": "Outer loop pehle aur inner loop baad me har combination par chalta hai.",
    "code": "print([a + b for a in [1, 6] for b in [2, 3]])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0150",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[3, 6, 11, 14]",
      "[3, 6, 11, 14]0",
      "Error",
      "]41 ,11 ,6 ,3["
    ],
    "answer": "[3, 6, 11, 14]",
    "explanation": "Nested comprehension evaluates outer loop first, inner loop second.",
    "explanationHinglish": "Outer loop pehle aur inner loop baad me har combination par chalta hai.",
    "code": "print([a + b for a in [1, 9] for b in [2, 5]])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0151",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]9 ,4 ,8 ,3[",
      "[3, 8, 4, 9]0",
      "Error",
      "[3, 8, 4, 9]"
    ],
    "answer": "[3, 8, 4, 9]",
    "explanation": "Nested comprehension evaluates outer loop first, inner loop second.",
    "explanationHinglish": "Outer loop pehle aur inner loop baad me har combination par chalta hai.",
    "code": "print([a + b for a in [1, 2] for b in [2, 7]])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0152",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]21 ,01 ,5 ,3[",
      "Error",
      "[3, 5, 10, 12]",
      "[3, 5, 10, 12]0"
    ],
    "answer": "[3, 5, 10, 12]",
    "explanation": "Nested comprehension evaluates outer loop first, inner loop second.",
    "explanationHinglish": "Outer loop pehle aur inner loop baad me har combination par chalta hai.",
    "code": "print([a + b for a in [1, 8] for b in [2, 4]])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0153",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "P",
      "p",
      "p0",
      "None"
    ],
    "answer": "p",
    "explanation": "Swapping k and v in dict comprehension maps values back to keys.",
    "explanationHinglish": "v: k likhne se values nayi keys ban jaati hain.",
    "code": "d = {'p': 11, 'q': 3 + 10}\ninv = {v: k for k, v in d.items()}\nprint(inv[11])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0154",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "p",
      "p0",
      "None",
      "P"
    ],
    "answer": "p",
    "explanation": "Swapping k and v in dict comprehension maps values back to keys.",
    "explanationHinglish": "v: k likhne se values nayi keys ban jaati hain.",
    "code": "d = {'p': 12, 'q': 6 + 10}\ninv = {v: k for k, v in d.items()}\nprint(inv[12])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0155",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "p0",
      "None",
      "P",
      "p"
    ],
    "answer": "p",
    "explanation": "Swapping k and v in dict comprehension maps values back to keys.",
    "explanationHinglish": "v: k likhne se values nayi keys ban jaati hain.",
    "code": "d = {'p': 3, 'q': 4 + 10}\ninv = {v: k for k, v in d.items()}\nprint(inv[3])"
  },
  {
    "id": "qz-code-py-vdrill-comprehensions-0156",
    "topic": "comprehensions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "None",
      "P",
      "p",
      "p0"
    ],
    "answer": "p",
    "explanation": "Swapping k and v in dict comprehension maps values back to keys.",
    "explanationHinglish": "v: k likhne se values nayi keys ban jaati hain.",
    "code": "d = {'p': 7, 'q': 2 + 10}\ninv = {v: k for k, v in d.items()}\nprint(inv[7])"
  },
  {
    "id": "qz-code-py-vdrill-files-0157",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "Checking l.strip() ignores blank lines in the stream.",
    "explanationHinglish": "l.strip() check karne se khali lines skip ho jaati hain.",
    "code": "import io\nf = io.StringIO('a\\n\\nb\\n')\nprint(sum(1 for l in f if l.strip()))"
  },
  {
    "id": "qz-code-py-vdrill-files-0158",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Checking l.strip() ignores blank lines in the stream.",
    "explanationHinglish": "l.strip() check karne se khali lines skip ho jaati hain.",
    "code": "import io\nf = io.StringIO('a\\n\\nb\\n')\nprint(sum(1 for l in f if l.strip()))"
  },
  {
    "id": "qz-code-py-vdrill-files-0159",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Checking l.strip() ignores blank lines in the stream.",
    "explanationHinglish": "l.strip() check karne se khali lines skip ho jaati hain.",
    "code": "import io\nf = io.StringIO('a\\n\\nb\\n')\nprint(sum(1 for l in f if l.strip()))"
  },
  {
    "id": "qz-code-py-vdrill-files-0160",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "Checking l.strip() ignores blank lines in the stream.",
    "explanationHinglish": "l.strip() check karne se khali lines skip ho jaati hain.",
    "code": "import io\nf = io.StringIO('a\\n\\nb\\n')\nprint(sum(1 for l in f if l.strip()))"
  },
  {
    "id": "qz-code-py-vdrill-files-0161",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "json.dumps serializes to string and json.loads parses back to dict.",
    "explanationHinglish": "json.dumps string banata hai aur json.loads wapas Python dict me badalta hai.",
    "code": "import json\ns = json.dumps({'n': 6, 'k': 'tree'})\nprint(json.loads(s)['n'] + 3)"
  },
  {
    "id": "qz-code-py-vdrill-files-0162",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "json.dumps serializes to string and json.loads parses back to dict.",
    "explanationHinglish": "json.dumps string banata hai aur json.loads wapas Python dict me badalta hai.",
    "code": "import json\ns = json.dumps({'n': 9, 'k': 'node'})\nprint(json.loads(s)['n'] + 5)"
  },
  {
    "id": "qz-code-py-vdrill-files-0163",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "json.dumps serializes to string and json.loads parses back to dict.",
    "explanationHinglish": "json.dumps string banata hai aur json.loads wapas Python dict me badalta hai.",
    "code": "import json\ns = json.dumps({'n': 2, 'k': 'heap'})\nprint(json.loads(s)['n'] + 7)"
  },
  {
    "id": "qz-code-py-vdrill-files-0164",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "json.dumps serializes to string and json.loads parses back to dict.",
    "explanationHinglish": "json.dumps string banata hai aur json.loads wapas Python dict me badalta hai.",
    "code": "import json\ns = json.dumps({'n': 8, 'k': 'hash'})\nprint(json.loads(s)['n'] + 4)"
  },
  {
    "id": "qz-code-py-vdrill-files-0165",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "cde0",
      "cde",
      "edc",
      "CDE"
    ],
    "answer": "cde",
    "explanation": "seek(2) moves cursor to index 2; read(3) reads 3 chars.",
    "explanationHinglish": "seek(2) cursor ko index 2 par le jaata hai aur read(3) 3 chars padhta hai.",
    "code": "import io\nf = io.StringIO('abcdef')\nf.seek(2)\nprint(f.read(3))"
  },
  {
    "id": "qz-code-py-vdrill-files-0166",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "cde",
      "edc",
      "CDE",
      "cde0"
    ],
    "answer": "cde",
    "explanation": "seek(2) moves cursor to index 2; read(3) reads 3 chars.",
    "explanationHinglish": "seek(2) cursor ko index 2 par le jaata hai aur read(3) 3 chars padhta hai.",
    "code": "import io\nf = io.StringIO('abcdef')\nf.seek(2)\nprint(f.read(3))"
  },
  {
    "id": "qz-code-py-vdrill-files-0167",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "edc",
      "CDE",
      "cde0",
      "cde"
    ],
    "answer": "cde",
    "explanation": "seek(2) moves cursor to index 2; read(3) reads 3 chars.",
    "explanationHinglish": "seek(2) cursor ko index 2 par le jaata hai aur read(3) 3 chars padhta hai.",
    "code": "import io\nf = io.StringIO('abcdef')\nf.seek(2)\nprint(f.read(3))"
  },
  {
    "id": "qz-code-py-vdrill-files-0168",
    "topic": "files",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "CDE",
      "cde0",
      "cde",
      "edc"
    ],
    "answer": "cde",
    "explanation": "seek(2) moves cursor to index 2; read(3) reads 3 chars.",
    "explanationHinglish": "seek(2) cursor ko index 2 par le jaata hai aur read(3) 3 chars padhta hai.",
    "code": "import io\nf = io.StringIO('abcdef')\nf.seek(2)\nprint(f.read(3))"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0169",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "Dividing by 0 jumps straight to the matching except block.",
    "explanationHinglish": "0 se divide karne par exception catch hokar fallback value set hoti hai.",
    "code": "try:\n    r = 3 // 0\nexcept ZeroDivisionError:\n    r = 4\nprint(r)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0170",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Dividing by 0 jumps straight to the matching except block.",
    "explanationHinglish": "0 se divide karne par exception catch hokar fallback value set hoti hai.",
    "code": "try:\n    r = 7 // 0\nexcept ZeroDivisionError:\n    r = 2\nprint(r)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0171",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "Dividing by 0 jumps straight to the matching except block.",
    "explanationHinglish": "0 se divide karne par exception catch hokar fallback value set hoti hai.",
    "code": "try:\n    r = 5 // 0\nexcept ZeroDivisionError:\n    r = 6\nprint(r)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0172",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Dividing by 0 jumps straight to the matching except block.",
    "explanationHinglish": "0 se divide karne par exception catch hokar fallback value set hoti hai.",
    "code": "try:\n    r = 4 // 0\nexcept ZeroDivisionError:\n    r = 8\nprint(r)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0173",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]3 ,6[",
      "[6, 3]",
      "[6, 3]0",
      "Error"
    ],
    "answer": "[6, 3]",
    "explanation": "finally runs whether or not an exception occurred.",
    "explanationHinglish": "finally block har haal me execute hota hai.",
    "code": "out = []\ntry:\n    out.append(6)\nfinally:\n    out.append(3)\nprint(out)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0174",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[9, 5]",
      "[9, 5]0",
      "]5 ,9[",
      "Error"
    ],
    "answer": "[9, 5]",
    "explanation": "finally runs whether or not an exception occurred.",
    "explanationHinglish": "finally block har haal me execute hota hai.",
    "code": "out = []\ntry:\n    out.append(9)\nfinally:\n    out.append(5)\nprint(out)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0175",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[2, 7]0",
      "]7 ,2[",
      "Error",
      "[2, 7]"
    ],
    "answer": "[2, 7]",
    "explanation": "finally runs whether or not an exception occurred.",
    "explanationHinglish": "finally block har haal me execute hota hai.",
    "code": "out = []\ntry:\n    out.append(2)\nfinally:\n    out.append(7)\nprint(out)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0176",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]4 ,8[",
      "[8, 4]0",
      "[8, 4]",
      "Error"
    ],
    "answer": "[8, 4]",
    "explanation": "finally runs whether or not an exception occurred.",
    "explanationHinglish": "finally block har haal me execute hota hai.",
    "code": "out = []\ntry:\n    out.append(8)\nfinally:\n    out.append(4)\nprint(out)"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0177",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "bad0",
      "bad",
      "BAD",
      "dab"
    ],
    "answer": "bad",
    "explanation": "Raising ValueError enters the except block binding e.",
    "explanationHinglish": "raise se turant except block trigger hota hai.",
    "code": "try:\n    if 11 > 0: raise ValueError('bad')\nexcept ValueError as e:\n    print(str(e))"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0178",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "bad",
      "BAD",
      "dab",
      "bad0"
    ],
    "answer": "bad",
    "explanation": "Raising ValueError enters the except block binding e.",
    "explanationHinglish": "raise se turant except block trigger hota hai.",
    "code": "try:\n    if 12 > 0: raise ValueError('bad')\nexcept ValueError as e:\n    print(str(e))"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0179",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "BAD",
      "dab",
      "bad0",
      "bad"
    ],
    "answer": "bad",
    "explanation": "Raising ValueError enters the except block binding e.",
    "explanationHinglish": "raise se turant except block trigger hota hai.",
    "code": "try:\n    if 3 > 0: raise ValueError('bad')\nexcept ValueError as e:\n    print(str(e))"
  },
  {
    "id": "qz-code-py-vdrill-exceptions-0180",
    "topic": "exceptions",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "dab",
      "bad0",
      "bad",
      "BAD"
    ],
    "answer": "bad",
    "explanation": "Raising ValueError enters the except block binding e.",
    "explanationHinglish": "raise se turant except block trigger hota hai.",
    "code": "try:\n    if 7 > 0: raise ValueError('bad')\nexcept ValueError as e:\n    print(str(e))"
  },
  {
    "id": "qz-code-py-vdrill-oop-0181",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "super().f() calls the parent implementation before adding y.",
    "explanationHinglish": "super().f() parent class ka method call karke usme y add karta hai.",
    "code": "class A:\n    def f(self): return 3\nclass B(A):\n    def f(self): return super().f() + 4\nprint(B().f())"
  },
  {
    "id": "qz-code-py-vdrill-oop-0182",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "super().f() calls the parent implementation before adding y.",
    "explanationHinglish": "super().f() parent class ka method call karke usme y add karta hai.",
    "code": "class A:\n    def f(self): return 7\nclass B(A):\n    def f(self): return super().f() + 2\nprint(B().f())"
  },
  {
    "id": "qz-code-py-vdrill-oop-0183",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "super().f() calls the parent implementation before adding y.",
    "explanationHinglish": "super().f() parent class ka method call karke usme y add karta hai.",
    "code": "class A:\n    def f(self): return 5\nclass B(A):\n    def f(self): return super().f() + 6\nprint(B().f())"
  },
  {
    "id": "qz-code-py-vdrill-oop-0184",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "super().f() calls the parent implementation before adding y.",
    "explanationHinglish": "super().f() parent class ka method call karke usme y add karta hai.",
    "code": "class A:\n    def f(self): return 4\nclass B(A):\n    def f(self): return super().f() + 8\nprint(B().f())"
  },
  {
    "id": "qz-code-py-vdrill-oop-0185",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true",
      "True",
      "eurT",
      "True0"
    ],
    "answer": "True",
    "explanation": "__eq__ lets == compare object attributes instead of memory address.",
    "explanationHinglish": "__eq__ define karne se == attributes compare karta hai.",
    "code": "class Box:\n    def __init__(self, v): self.v = v\n    def __eq__(self, o): return self.v == o.v\nprint(Box(6) == Box(6))"
  },
  {
    "id": "qz-code-py-vdrill-oop-0186",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True",
      "eurT",
      "True0",
      "true"
    ],
    "answer": "True",
    "explanation": "__eq__ lets == compare object attributes instead of memory address.",
    "explanationHinglish": "__eq__ define karne se == attributes compare karta hai.",
    "code": "class Box:\n    def __init__(self, v): self.v = v\n    def __eq__(self, o): return self.v == o.v\nprint(Box(9) == Box(9))"
  },
  {
    "id": "qz-code-py-vdrill-oop-0187",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eurT",
      "True0",
      "true",
      "True"
    ],
    "answer": "True",
    "explanation": "__eq__ lets == compare object attributes instead of memory address.",
    "explanationHinglish": "__eq__ define karne se == attributes compare karta hai.",
    "code": "class Box:\n    def __init__(self, v): self.v = v\n    def __eq__(self, o): return self.v == o.v\nprint(Box(2) == Box(2))"
  },
  {
    "id": "qz-code-py-vdrill-oop-0188",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True0",
      "true",
      "True",
      "eurT"
    ],
    "answer": "True",
    "explanation": "__eq__ lets == compare object attributes instead of memory address.",
    "explanationHinglish": "__eq__ define karne se == attributes compare karta hai.",
    "code": "class Box:\n    def __init__(self, v): self.v = v\n    def __eq__(self, o): return self.v == o.v\nprint(Box(8) == Box(8))"
  },
  {
    "id": "qz-code-py-vdrill-oop-0189",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "13",
      "12",
      "15"
    ],
    "answer": "13",
    "explanation": "Class attribute n increments once per instance constructed.",
    "explanationHinglish": "Har naya object banne par class attribute n 1 se badhta hai.",
    "code": "class C:\n    n = 0\n    def __init__(self): C.n += 1\nC(); C()\nprint(C.n + 11)"
  },
  {
    "id": "qz-code-py-vdrill-oop-0190",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "Class attribute n increments once per instance constructed.",
    "explanationHinglish": "Har naya object banne par class attribute n 1 se badhta hai.",
    "code": "class C:\n    n = 0\n    def __init__(self): C.n += 1\nC(); C()\nprint(C.n + 12)"
  },
  {
    "id": "qz-code-py-vdrill-oop-0191",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "Class attribute n increments once per instance constructed.",
    "explanationHinglish": "Har naya object banne par class attribute n 1 se badhta hai.",
    "code": "class C:\n    n = 0\n    def __init__(self): C.n += 1\nC(); C()\nprint(C.n + 3)"
  },
  {
    "id": "qz-code-py-vdrill-oop-0192",
    "topic": "oop",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explanation": "Class attribute n increments once per instance constructed.",
    "explanationHinglish": "Har naya object banne par class attribute n 1 se badhta hai.",
    "code": "class C:\n    n = 0\n    def __init__(self): C.n += 1\nC(); C()\nprint(C.n + 7)"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0193",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "0",
      "-1",
      "1",
      "-2"
    ],
    "answer": "-1",
    "explanation": "When exhausted, next(it, -1) returns the fallback -1.",
    "explanationHinglish": "Iterator khatam hone par second argument -1 return hota hai.",
    "code": "it = iter([3, 4])\nnext(it); next(it)\nprint(next(it, -1))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0194",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "-1",
      "1",
      "-2",
      "0"
    ],
    "answer": "-1",
    "explanation": "When exhausted, next(it, -1) returns the fallback -1.",
    "explanationHinglish": "Iterator khatam hone par second argument -1 return hota hai.",
    "code": "it = iter([7, 2])\nnext(it); next(it)\nprint(next(it, -1))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0195",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "-2",
      "0",
      "-1"
    ],
    "answer": "-1",
    "explanation": "When exhausted, next(it, -1) returns the fallback -1.",
    "explanationHinglish": "Iterator khatam hone par second argument -1 return hota hai.",
    "code": "it = iter([5, 6])\nnext(it); next(it)\nprint(next(it, -1))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0196",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "-2",
      "0",
      "-1",
      "1"
    ],
    "answer": "-1",
    "explanation": "When exhausted, next(it, -1) returns the fallback -1.",
    "explanationHinglish": "Iterator khatam hone par second argument -1 return hota hai.",
    "code": "it = iter([4, 8])\nnext(it); next(it)\nprint(next(it, -1))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0197",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "K1",
      "k1",
      "1k",
      "k10"
    ],
    "answer": "k1",
    "explanation": "Iterating a dict yields its keys in insertion order.",
    "explanationHinglish": "Dict ka iterator insertion order me keys deta hai.",
    "code": "it = iter({'k1': 6, 'k2': 3})\nprint(next(it))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0198",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "k1",
      "1k",
      "k10",
      "K1"
    ],
    "answer": "k1",
    "explanation": "Iterating a dict yields its keys in insertion order.",
    "explanationHinglish": "Dict ka iterator insertion order me keys deta hai.",
    "code": "it = iter({'k1': 9, 'k2': 5})\nprint(next(it))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0199",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1k",
      "k10",
      "K1",
      "k1"
    ],
    "answer": "k1",
    "explanation": "Iterating a dict yields its keys in insertion order.",
    "explanationHinglish": "Dict ka iterator insertion order me keys deta hai.",
    "code": "it = iter({'k1': 2, 'k2': 7})\nprint(next(it))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0200",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "k10",
      "K1",
      "k1",
      "1k"
    ],
    "answer": "k1",
    "explanation": "Iterating a dict yields its keys in insertion order.",
    "explanationHinglish": "Dict ka iterator insertion order me keys deta hai.",
    "code": "it = iter({'k1': 8, 'k2': 4})\nprint(next(it))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0201",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(11, 3)0",
      "(11, 3)",
      ")3 ,11(",
      "Error"
    ],
    "answer": "(11, 3)",
    "explanation": "zip is itself a lazy iterator yielding tuples via next().",
    "explanationHinglish": "zip ek lazy iterator hai jo next() par ek-ek tuple deta hai.",
    "code": "z = zip([11], [3])\nprint(next(z))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0202",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(12, 6)",
      ")6 ,21(",
      "(12, 6)0",
      "Error"
    ],
    "answer": "(12, 6)",
    "explanation": "zip is itself a lazy iterator yielding tuples via next().",
    "explanationHinglish": "zip ek lazy iterator hai jo next() par ek-ek tuple deta hai.",
    "code": "z = zip([12], [6])\nprint(next(z))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0203",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(3, 4)0",
      ")4 ,3(",
      "Error",
      "(3, 4)"
    ],
    "answer": "(3, 4)",
    "explanation": "zip is itself a lazy iterator yielding tuples via next().",
    "explanationHinglish": "zip ek lazy iterator hai jo next() par ek-ek tuple deta hai.",
    "code": "z = zip([3], [4])\nprint(next(z))"
  },
  {
    "id": "qz-code-py-vdrill-iterators-0204",
    "topic": "iterators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      ")2 ,7(",
      "(7, 2)",
      "(7, 2)0"
    ],
    "answer": "(7, 2)",
    "explanation": "zip is itself a lazy iterator yielding tuples via next().",
    "explanationHinglish": "zip ek lazy iterator hai jo next() par ek-ek tuple deta hai.",
    "code": "z = zip([7], [2])\nprint(next(z))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0205",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "12",
      "13",
      "11"
    ],
    "answer": "12",
    "explanation": "sum() consumes all yielded values lazily.",
    "explanationHinglish": "sum() generator se aane wali saari values ko add kar deta hai.",
    "code": "def g(n):\n    for i in range(n): yield i + 3\nprint(sum(g(3)))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0206",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "24",
      "23",
      "25",
      "26"
    ],
    "answer": "24",
    "explanation": "sum() consumes all yielded values lazily.",
    "explanationHinglish": "sum() generator se aane wali saari values ko add kar deta hai.",
    "code": "def g(n):\n    for i in range(n): yield i + 7\nprint(sum(g(3)))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0207",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "19",
      "17",
      "20",
      "18"
    ],
    "answer": "18",
    "explanation": "sum() consumes all yielded values lazily.",
    "explanationHinglish": "sum() generator se aane wali saari values ko add kar deta hai.",
    "code": "def g(n):\n    for i in range(n): yield i + 5\nprint(sum(g(3)))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0208",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "17",
      "15",
      "16"
    ],
    "answer": "15",
    "explanation": "sum() consumes all yielded values lazily.",
    "explanationHinglish": "sum() generator se aane wali saari values ko add kar deta hai.",
    "code": "def g(n):\n    for i in range(n): yield i + 4\nprint(sum(g(3)))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0209",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "12",
      "13",
      "11"
    ],
    "answer": "12",
    "explanation": "First next() executes up to the first yield and pauses.",
    "explanationHinglish": "Pehla next() pehle yield par ruk kar value deta hai.",
    "code": "def g():\n    yield 6\n    yield 3\ngg = g()\nprint(next(gg) * 2)"
  },
  {
    "id": "qz-code-py-vdrill-generators-0210",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18",
      "19",
      "17",
      "20"
    ],
    "answer": "18",
    "explanation": "First next() executes up to the first yield and pauses.",
    "explanationHinglish": "Pehla next() pehle yield par ruk kar value deta hai.",
    "code": "def g():\n    yield 9\n    yield 5\ngg = g()\nprint(next(gg) * 2)"
  },
  {
    "id": "qz-code-py-vdrill-generators-0211",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "First next() executes up to the first yield and pauses.",
    "explanationHinglish": "Pehla next() pehle yield par ruk kar value deta hai.",
    "code": "def g():\n    yield 2\n    yield 7\ngg = g()\nprint(next(gg) * 2)"
  },
  {
    "id": "qz-code-py-vdrill-generators-0212",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "17",
      "18",
      "16",
      "15"
    ],
    "answer": "16",
    "explanation": "First next() executes up to the first yield and pauses.",
    "explanationHinglish": "Pehla next() pehle yield par ruk kar value deta hai.",
    "code": "def g():\n    yield 8\n    yield 4\ngg = g()\nprint(next(gg) * 2)"
  },
  {
    "id": "qz-code-py-vdrill-generators-0213",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[11, 3, 10]",
      "]01 ,3 ,11[",
      "[11, 3, 10]0"
    ],
    "answer": "[11, 3, 10]",
    "explanation": "yield from forwards each element from the sub-iterable.",
    "explanationHinglish": "yield from inner list ke har element ko seedha yield kar deta hai.",
    "code": "def g():\n    yield from [11, 3]\n    yield 10\nprint(list(g()))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0214",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[12, 6, 10]",
      "]01 ,6 ,21[",
      "[12, 6, 10]0",
      "Error"
    ],
    "answer": "[12, 6, 10]",
    "explanation": "yield from forwards each element from the sub-iterable.",
    "explanationHinglish": "yield from inner list ke har element ko seedha yield kar deta hai.",
    "code": "def g():\n    yield from [12, 6]\n    yield 10\nprint(list(g()))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0215",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]01 ,4 ,3[",
      "[3, 4, 10]0",
      "[3, 4, 10]"
    ],
    "answer": "[3, 4, 10]",
    "explanation": "yield from forwards each element from the sub-iterable.",
    "explanationHinglish": "yield from inner list ke har element ko seedha yield kar deta hai.",
    "code": "def g():\n    yield from [3, 4]\n    yield 10\nprint(list(g()))"
  },
  {
    "id": "qz-code-py-vdrill-generators-0216",
    "topic": "generators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]01 ,2 ,7[",
      "[7, 2, 10]0",
      "[7, 2, 10]",
      "Error"
    ],
    "answer": "[7, 2, 10]",
    "explanation": "yield from forwards each element from the sub-iterable.",
    "explanationHinglish": "yield from inner list ke har element ko seedha yield kar deta hai.",
    "code": "def g():\n    yield from [7, 2]\n    yield 10\nprint(list(g()))"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0217",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "@plus1 wraps iden, adding 1 to its doubled result.",
    "explanationHinglish": "Decorator pehle function chalata hai aur uske result me 1 add karta hai.",
    "code": "def plus1(f):\n    return lambda k: f(k) + 1\n@plus1\ndef iden(k): return k * 2\nprint(iden(3))"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0218",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "16",
      "14",
      "17"
    ],
    "answer": "15",
    "explanation": "@plus1 wraps iden, adding 1 to its doubled result.",
    "explanationHinglish": "Decorator pehle function chalata hai aur uske result me 1 add karta hai.",
    "code": "def plus1(f):\n    return lambda k: f(k) + 1\n@plus1\ndef iden(k): return k * 2\nprint(iden(7))"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0219",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "@plus1 wraps iden, adding 1 to its doubled result.",
    "explanationHinglish": "Decorator pehle function chalata hai aur uske result me 1 add karta hai.",
    "code": "def plus1(f):\n    return lambda k: f(k) + 1\n@plus1\ndef iden(k): return k * 2\nprint(iden(5))"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0220",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explanation": "@plus1 wraps iden, adding 1 to its doubled result.",
    "explanationHinglish": "Decorator pehle function chalata hai aur uske result me 1 add karta hai.",
    "code": "def plus1(f):\n    return lambda k: f(k) + 1\n@plus1\ndef iden(k): return k * 2\nprint(iden(4))"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0221",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "63",
      "61",
      "62",
      "60"
    ],
    "answer": "61",
    "explanation": "Bottom decorator d2 applies first (*10), then outer d1 (+1).",
    "explanationHinglish": "Neeche wala decorator pehle apply hota hai (x*10), phir upar wala (+1).",
    "code": "def d1(f): return lambda: f() + 1\ndef d2(f): return lambda: f() * 10\n@d1\n@d2\ndef base(): return 6\nprint(base())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0222",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "91",
      "92",
      "90",
      "93"
    ],
    "answer": "91",
    "explanation": "Bottom decorator d2 applies first (*10), then outer d1 (+1).",
    "explanationHinglish": "Neeche wala decorator pehle apply hota hai (x*10), phir upar wala (+1).",
    "code": "def d1(f): return lambda: f() + 1\ndef d2(f): return lambda: f() * 10\n@d1\n@d2\ndef base(): return 9\nprint(base())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0223",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "22",
      "23",
      "20",
      "21"
    ],
    "answer": "21",
    "explanation": "Bottom decorator d2 applies first (*10), then outer d1 (+1).",
    "explanationHinglish": "Neeche wala decorator pehle apply hota hai (x*10), phir upar wala (+1).",
    "code": "def d1(f): return lambda: f() + 1\ndef d2(f): return lambda: f() * 10\n@d1\n@d2\ndef base(): return 2\nprint(base())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0224",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "82",
      "80",
      "81",
      "83"
    ],
    "answer": "81",
    "explanation": "Bottom decorator d2 applies first (*10), then outer d1 (+1).",
    "explanationHinglish": "Neeche wala decorator pehle apply hota hai (x*10), phir upar wala (+1).",
    "code": "def d1(f): return lambda: f() + 1\ndef d2(f): return lambda: f() * 10\n@d1\n@d2\ndef base(): return 8\nprint(base())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0225",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11 gnip",
      "ping 11",
      "PING 11",
      "ping 110"
    ],
    "answer": "ping 11",
    "explanation": "@wraps copies __name__ from ping onto the wrapper.",
    "explanationHinglish": "@wraps original function ka naam `__name__` safe rakhta hai.",
    "code": "from functools import wraps\ndef dec(f):\n    @wraps(f)\n    def w(): return f()\n    return w\n@dec\ndef ping(): return 11\nprint(ping.__name__, ping())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0226",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "ping 12",
      "21 gnip",
      "ping 120",
      "PING 12"
    ],
    "answer": "ping 12",
    "explanation": "@wraps copies __name__ from ping onto the wrapper.",
    "explanationHinglish": "@wraps original function ka naam `__name__` safe rakhta hai.",
    "code": "from functools import wraps\ndef dec(f):\n    @wraps(f)\n    def w(): return f()\n    return w\n@dec\ndef ping(): return 12\nprint(ping.__name__, ping())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0227",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "PING 3",
      "3 gnip",
      "ping 30",
      "ping 3"
    ],
    "answer": "ping 3",
    "explanation": "@wraps copies __name__ from ping onto the wrapper.",
    "explanationHinglish": "@wraps original function ka naam `__name__` safe rakhta hai.",
    "code": "from functools import wraps\ndef dec(f):\n    @wraps(f)\n    def w(): return f()\n    return w\n@dec\ndef ping(): return 3\nprint(ping.__name__, ping())"
  },
  {
    "id": "qz-code-py-vdrill-decorators-0228",
    "topic": "decorators",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7 gnip",
      "ping 70",
      "ping 7",
      "PING 7"
    ],
    "answer": "ping 7",
    "explanation": "@wraps copies __name__ from ping onto the wrapper.",
    "explanationHinglish": "@wraps original function ka naam `__name__` safe rakhta hai.",
    "code": "from functools import wraps\ndef dec(f):\n    @wraps(f)\n    def w(): return f()\n    return w\n@dec\ndef ping(): return 7\nprint(ping.__name__, ping())"
  },
  {
    "id": "qz-code-py-vdrill-modules-0229",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3 40",
      "3 4",
      "4 3",
      "Error"
    ],
    "answer": "3 4",
    "explanation": "math.gcd finds greatest common divisor; math.floor rounds down.",
    "explanationHinglish": "gcd common divisor aur floor neeche wala integer deta hai.",
    "code": "import math\nprint(math.gcd(3 * 2, 3 * 3), math.floor(4.9))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0230",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7 4",
      "7 40",
      "4 7",
      "Error"
    ],
    "answer": "7 4",
    "explanation": "math.gcd finds greatest common divisor; math.floor rounds down.",
    "explanationHinglish": "gcd common divisor aur floor neeche wala integer deta hai.",
    "code": "import math\nprint(math.gcd(7 * 2, 7 * 3), math.floor(4.9))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0231",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5 40",
      "Error",
      "4 5",
      "5 4"
    ],
    "answer": "5 4",
    "explanation": "math.gcd finds greatest common divisor; math.floor rounds down.",
    "explanationHinglish": "gcd common divisor aur floor neeche wala integer deta hai.",
    "code": "import math\nprint(math.gcd(5 * 2, 5 * 3), math.floor(4.9))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0232",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "0",
      "4 4",
      "4 40"
    ],
    "answer": "4 4",
    "explanation": "math.gcd finds greatest common divisor; math.floor rounds down.",
    "explanationHinglish": "gcd common divisor aur floor neeche wala integer deta hai.",
    "code": "import math\nprint(math.gcd(4 * 2, 4 * 3), math.floor(4.9))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0233",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "0 6",
      "6 0",
      "Error",
      "6 00"
    ],
    "answer": "6 0",
    "explanation": "defaultdict(int) initializes missing keys automatically to 0.",
    "explanationHinglish": "defaultdict missing key access karne par automatic 0 bana deta hai.",
    "code": "from collections import defaultdict\nd = defaultdict(int)\nd['hits'] += 6\nprint(d['hits'], d['miss'])"
  },
  {
    "id": "qz-code-py-vdrill-modules-0234",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9 0",
      "9 00",
      "0 9",
      "Error"
    ],
    "answer": "9 0",
    "explanation": "defaultdict(int) initializes missing keys automatically to 0.",
    "explanationHinglish": "defaultdict missing key access karne par automatic 0 bana deta hai.",
    "code": "from collections import defaultdict\nd = defaultdict(int)\nd['hits'] += 9\nprint(d['hits'], d['miss'])"
  },
  {
    "id": "qz-code-py-vdrill-modules-0235",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "0 2",
      "2 00",
      "2 0"
    ],
    "answer": "2 0",
    "explanation": "defaultdict(int) initializes missing keys automatically to 0.",
    "explanationHinglish": "defaultdict missing key access karne par automatic 0 bana deta hai.",
    "code": "from collections import defaultdict\nd = defaultdict(int)\nd['hits'] += 2\nprint(d['hits'], d['miss'])"
  },
  {
    "id": "qz-code-py-vdrill-modules-0236",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "0 8",
      "8 00",
      "8 0",
      "Error"
    ],
    "answer": "8 0",
    "explanation": "defaultdict(int) initializes missing keys automatically to 0.",
    "explanationHinglish": "defaultdict missing key access karne par automatic 0 bana deta hai.",
    "code": "from collections import defaultdict\nd = defaultdict(int)\nd['hits'] += 8\nprint(d['hits'], d['miss'])"
  },
  {
    "id": "qz-code-py-vdrill-modules-0237",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[3, 11]",
      "]11 ,3[",
      "[3, 11]0"
    ],
    "answer": "[3, 11]",
    "explanation": "appendleft inserts at the front in O(1) time.",
    "explanationHinglish": "appendleft queue ke front par O(1) me element daalta hai.",
    "code": "from collections import deque\nq = deque([11])\nq.appendleft(3)\nprint(list(q))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0238",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[6, 12]",
      "Error",
      "[6, 12]0",
      "]21 ,6["
    ],
    "answer": "[6, 12]",
    "explanation": "appendleft inserts at the front in O(1) time.",
    "explanationHinglish": "appendleft queue ke front par O(1) me element daalta hai.",
    "code": "from collections import deque\nq = deque([12])\nq.appendleft(6)\nprint(list(q))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0239",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[4, 3]0",
      "]3 ,4[",
      "[4, 3]"
    ],
    "answer": "[4, 3]",
    "explanation": "appendleft inserts at the front in O(1) time.",
    "explanationHinglish": "appendleft queue ke front par O(1) me element daalta hai.",
    "code": "from collections import deque\nq = deque([3])\nq.appendleft(4)\nprint(list(q))"
  },
  {
    "id": "qz-code-py-vdrill-modules-0240",
    "topic": "modules",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]7 ,2[",
      "Error",
      "[2, 7]",
      "[2, 7]0"
    ],
    "answer": "[2, 7]",
    "explanation": "appendleft inserts at the front in O(1) time.",
    "explanationHinglish": "appendleft queue ke front par O(1) me element daalta hai.",
    "code": "from collections import deque\nq = deque([7])\nq.appendleft(2)\nprint(list(q))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0241",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "Base case n==0 stops recursion; unwinding sums 1..n.",
    "explanationHinglish": "Base case n==0 par recursion rukta hai aur 1..n ka sum return hota hai.",
    "code": "def rs(n): return 0 if n == 0 else n + rs(n - 1)\nprint(rs(3 % 4 + 2))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0242",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "16",
      "14",
      "17"
    ],
    "answer": "15",
    "explanation": "Base case n==0 stops recursion; unwinding sums 1..n.",
    "explanationHinglish": "Base case n==0 par recursion rukta hai aur 1..n ka sum return hota hai.",
    "code": "def rs(n): return 0 if n == 0 else n + rs(n - 1)\nprint(rs(7 % 4 + 2))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0243",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "Base case n==0 stops recursion; unwinding sums 1..n.",
    "explanationHinglish": "Base case n==0 par recursion rukta hai aur 1..n ka sum return hota hai.",
    "code": "def rs(n): return 0 if n == 0 else n + rs(n - 1)\nprint(rs(5 % 4 + 2))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0244",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Base case n==0 stops recursion; unwinding sums 1..n.",
    "explanationHinglish": "Base case n==0 par recursion rukta hai aur 1..n ka sum return hota hai.",
    "code": "def rs(n): return 0 if n == 0 else n + rs(n - 1)\nprint(rs(4 % 4 + 2))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0245",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Dividing by 10 strips one digit per call.",
    "explanationHinglish": "Har recursive call me `// 10` ek digit kam kar deta hai.",
    "code": "def cd(n): return 1 if n < 10 else 1 + cd(n // 10)\nprint(cd(6 * 100 + 7))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0246",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "Dividing by 10 strips one digit per call.",
    "explanationHinglish": "Har recursive call me `// 10` ek digit kam kar deta hai.",
    "code": "def cd(n): return 1 if n < 10 else 1 + cd(n // 10)\nprint(cd(9 * 100 + 7))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0247",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "Dividing by 10 strips one digit per call.",
    "explanationHinglish": "Har recursive call me `// 10` ek digit kam kar deta hai.",
    "code": "def cd(n): return 1 if n < 10 else 1 + cd(n // 10)\nprint(cd(2 * 100 + 7))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0248",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Dividing by 10 strips one digit per call.",
    "explanationHinglish": "Har recursive call me `// 10` ek digit kam kar deta hai.",
    "code": "def cd(n): return 1 if n < 10 else 1 + cd(n // 10)\nprint(cd(8 * 100 + 7))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0249",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "pd0",
      "pd",
      "PD",
      "dp"
    ],
    "answer": "pd",
    "explanation": "Moves first char s[0] to the end after reversing s[1:].",
    "explanationHinglish": "Pehle char ko aakhir me rakh kar baaki string ko recursively reverse karta hai.",
    "code": "def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\nprint(rev('dp'))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0250",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "tib",
      "TIB",
      "bit",
      "tib0"
    ],
    "answer": "tib",
    "explanation": "Moves first char s[0] to the end after reversing s[1:].",
    "explanationHinglish": "Pehle char ko aakhir me rakh kar baaki string ko recursively reverse karta hai.",
    "code": "def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\nprint(rev('bit'))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0251",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "OGLA",
      "algo",
      "ogla0",
      "ogla"
    ],
    "answer": "ogla",
    "explanation": "Moves first char s[0] to the end after reversing s[1:].",
    "explanationHinglish": "Pehle char ko aakhir me rakh kar baaki string ko recursively reverse karta hai.",
    "code": "def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\nprint(rev('algo'))"
  },
  {
    "id": "qz-code-py-vdrill-recursion-0252",
    "topic": "recursion",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "edoc0",
      "code",
      "edoc",
      "EDOC"
    ],
    "answer": "edoc",
    "explanation": "Moves first char s[0] to the end after reversing s[1:].",
    "explanationHinglish": "Pehle char ko aakhir me rakh kar baaki string ko recursively reverse karta hai.",
    "code": "def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\nprint(rev('code'))"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0253",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "reverse=True sorts descending so index 0 is the maximum.",
    "explanationHinglish": "reverse=True bade se chhote order me sort karta hai.",
    "code": "a = [3, 4, 1]\nprint(sorted(a, reverse=True)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0254",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "reverse=True sorts descending so index 0 is the maximum.",
    "explanationHinglish": "reverse=True bade se chhote order me sort karta hai.",
    "code": "a = [7, 2, 1]\nprint(sorted(a, reverse=True)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0255",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "reverse=True sorts descending so index 0 is the maximum.",
    "explanationHinglish": "reverse=True bade se chhote order me sort karta hai.",
    "code": "a = [5, 6, 1]\nprint(sorted(a, reverse=True)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0256",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "reverse=True sorts descending so index 0 is the maximum.",
    "explanationHinglish": "reverse=True bade se chhote order me sort karta hai.",
    "code": "a = [4, 8, 1]\nprint(sorted(a, reverse=True)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0257",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[21, 12, 14]",
      "[21, 12, 14]0",
      "]41 ,21 ,12["
    ],
    "answer": "[21, 12, 14]",
    "explanation": "Sorting by last digit (v % 10): 21(1), 12(2), 14(4).",
    "explanationHinglish": "key=lambda v: v % 10 last digit ke hisab se sort karta hai.",
    "code": "a = [14, 21, 12]\nprint(sorted(a, key=lambda v: v % 10))"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0258",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[21, 12, 14]",
      "[21, 12, 14]0",
      "]41 ,21 ,12[",
      "Error"
    ],
    "answer": "[21, 12, 14]",
    "explanation": "Sorting by last digit (v % 10): 21(1), 12(2), 14(4).",
    "explanationHinglish": "key=lambda v: v % 10 last digit ke hisab se sort karta hai.",
    "code": "a = [14, 21, 12]\nprint(sorted(a, key=lambda v: v % 10))"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0259",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[21, 12, 14]0",
      "]41 ,21 ,12[",
      "Error",
      "[21, 12, 14]"
    ],
    "answer": "[21, 12, 14]",
    "explanation": "Sorting by last digit (v % 10): 21(1), 12(2), 14(4).",
    "explanationHinglish": "key=lambda v: v % 10 last digit ke hisab se sort karta hai.",
    "code": "a = [14, 21, 12]\nprint(sorted(a, key=lambda v: v % 10))"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0260",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]41 ,21 ,12[",
      "Error",
      "[21, 12, 14]",
      "[21, 12, 14]0"
    ],
    "answer": "[21, 12, 14]",
    "explanation": "Sorting by last digit (v % 10): 21(1), 12(2), 14(4).",
    "explanationHinglish": "key=lambda v: v % 10 last digit ke hisab se sort karta hai.",
    "code": "a = [14, 21, 12]\nprint(sorted(a, key=lambda v: v % 10))"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0261",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(1, 3)0",
      "(1, 3)",
      ")3 ,1(",
      "Error"
    ],
    "answer": "(1, 3)",
    "explanation": "Tuples compare item 0 first, then break ties using item 1.",
    "explanationHinglish": "Tuple sorting me pehle first element aur tie hone par second element compare hota hai.",
    "code": "p = [(1, 3), (1, 11), (2, 0)]\nprint(sorted(p)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0262",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "(1, 6)",
      ")6 ,1(",
      "Error",
      "(1, 6)0"
    ],
    "answer": "(1, 6)",
    "explanation": "Tuples compare item 0 first, then break ties using item 1.",
    "explanationHinglish": "Tuple sorting me pehle first element aur tie hone par second element compare hota hai.",
    "code": "p = [(1, 6), (1, 12), (2, 0)]\nprint(sorted(p)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0263",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      ")3 ,1(",
      "Error",
      "(1, 3)0",
      "(1, 3)"
    ],
    "answer": "(1, 3)",
    "explanation": "Tuples compare item 0 first, then break ties using item 1.",
    "explanationHinglish": "Tuple sorting me pehle first element aur tie hone par second element compare hota hai.",
    "code": "p = [(1, 4), (1, 3), (2, 0)]\nprint(sorted(p)[0])"
  },
  {
    "id": "qz-code-py-vdrill-sorting-0264",
    "topic": "sorting",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "(1, 2)0",
      "(1, 2)",
      ")2 ,1("
    ],
    "answer": "(1, 2)",
    "explanation": "Tuples compare item 0 first, then break ties using item 1.",
    "explanationHinglish": "Tuple sorting me pehle first element aur tie hone par second element compare hota hai.",
    "code": "p = [(1, 2), (1, 7), (2, 0)]\nprint(sorted(p)[0])"
  },
  {
    "id": "qz-code-py-vdrill-searching-0265",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "5 inserts cleanly at index 2 between 4 and 6.",
    "explanationHinglish": "Sorted array me 5 ko index 2 par insert karna hoga.",
    "code": "import bisect\na = [2, 4, 6, 8]\nprint(bisect.bisect_left(a, 5))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0266",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "5 inserts cleanly at index 2 between 4 and 6.",
    "explanationHinglish": "Sorted array me 5 ko index 2 par insert karna hoga.",
    "code": "import bisect\na = [2, 4, 6, 8]\nprint(bisect.bisect_left(a, 5))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0267",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "5 inserts cleanly at index 2 between 4 and 6.",
    "explanationHinglish": "Sorted array me 5 ko index 2 par insert karna hoga.",
    "code": "import bisect\na = [2, 4, 6, 8]\nprint(bisect.bisect_left(a, 5))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0268",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "5 inserts cleanly at index 2 between 4 and 6.",
    "explanationHinglish": "Sorted array me 5 ko index 2 par insert karna hoga.",
    "code": "import bisect\na = [2, 4, 6, 8]\nprint(bisect.bisect_left(a, 5))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0269",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True False0",
      "True False",
      "eslaF eurT",
      "true false"
    ],
    "answer": "True False",
    "explanation": "Set membership runs in O(1) average time via hashing.",
    "explanationHinglish": "Set me `in` check hashing ki wajah se O(1) time me hota hai.",
    "code": "s = set([6, 3, 99])\nprint(6 in s, 500 in s)"
  },
  {
    "id": "qz-code-py-vdrill-searching-0270",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True False",
      "eslaF eurT",
      "true false",
      "True False0"
    ],
    "answer": "True False",
    "explanation": "Set membership runs in O(1) average time via hashing.",
    "explanationHinglish": "Set me `in` check hashing ki wajah se O(1) time me hota hai.",
    "code": "s = set([9, 5, 99])\nprint(9 in s, 500 in s)"
  },
  {
    "id": "qz-code-py-vdrill-searching-0271",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eslaF eurT",
      "true false",
      "True False0",
      "True False"
    ],
    "answer": "True False",
    "explanation": "Set membership runs in O(1) average time via hashing.",
    "explanationHinglish": "Set me `in` check hashing ki wajah se O(1) time me hota hai.",
    "code": "s = set([2, 7, 99])\nprint(2 in s, 500 in s)"
  },
  {
    "id": "qz-code-py-vdrill-searching-0272",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true false",
      "True False0",
      "True False",
      "eslaF eurT"
    ],
    "answer": "True False",
    "explanation": "Set membership runs in O(1) average time via hashing.",
    "explanationHinglish": "Set me `in` check hashing ki wajah se O(1) time me hota hai.",
    "code": "s = set([8, 4, 99])\nprint(8 in s, 500 in s)"
  },
  {
    "id": "qz-code-py-vdrill-searching-0273",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "tnemecalp",
      "placement",
      "placement0",
      "PLACEMENT"
    ],
    "answer": "placement",
    "explanation": "max(..., key=len) returns the longest string in O(N).",
    "explanationHinglish": "key=len dene par sabse lambi string return hoti hai.",
    "code": "words = ['ai', 'placement', 'ml']\nprint(max(words, key=len))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0274",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "placement",
      "placement0",
      "PLACEMENT",
      "tnemecalp"
    ],
    "answer": "placement",
    "explanation": "max(..., key=len) returns the longest string in O(N).",
    "explanationHinglish": "key=len dene par sabse lambi string return hoti hai.",
    "code": "words = ['ai', 'placement', 'ml']\nprint(max(words, key=len))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0275",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "placement0",
      "PLACEMENT",
      "tnemecalp",
      "placement"
    ],
    "answer": "placement",
    "explanation": "max(..., key=len) returns the longest string in O(N).",
    "explanationHinglish": "key=len dene par sabse lambi string return hoti hai.",
    "code": "words = ['ai', 'placement', 'ml']\nprint(max(words, key=len))"
  },
  {
    "id": "qz-code-py-vdrill-searching-0276",
    "topic": "searching",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "PLACEMENT",
      "tnemecalp",
      "placement",
      "placement0"
    ],
    "answer": "placement",
    "explanation": "max(..., key=len) returns the longest string in O(N).",
    "explanationHinglish": "key=len dene par sabse lambi string return hoti hai.",
    "code": "words = ['ai', 'placement', 'ml']\nprint(max(words, key=len))"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0277",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "p[3] - p[1] sums elements at indices 1 and 2 (y + 5).",
    "explanationHinglish": "p[3] - p[1] index 1 se 2 tak ka exact sum deta hai.",
    "code": "a = [3, 4, 5]\np = [0]\nfor v in a: p.append(p[-1] + v)\nprint(p[3] - p[1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0278",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "p[3] - p[1] sums elements at indices 1 and 2 (y + 5).",
    "explanationHinglish": "p[3] - p[1] index 1 se 2 tak ka exact sum deta hai.",
    "code": "a = [7, 2, 5]\np = [0]\nfor v in a: p.append(p[-1] + v)\nprint(p[3] - p[1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0279",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "p[3] - p[1] sums elements at indices 1 and 2 (y + 5).",
    "explanationHinglish": "p[3] - p[1] index 1 se 2 tak ka exact sum deta hai.",
    "code": "a = [5, 6, 5]\np = [0]\nfor v in a: p.append(p[-1] + v)\nprint(p[3] - p[1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0280",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "14",
      "13",
      "12"
    ],
    "answer": "13",
    "explanation": "p[3] - p[1] sums elements at indices 1 and 2 (y + 5).",
    "explanationHinglish": "p[3] - p[1] index 1 se 2 tak ka exact sum deta hai.",
    "code": "a = [4, 8, 5]\np = [0]\nfor v in a: p.append(p[-1] + v)\nprint(p[3] - p[1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0281",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true",
      "True",
      "eurT",
      "True0"
    ],
    "answer": "True",
    "explanation": "Symmetrical arrays read identically forward and backward.",
    "explanationHinglish": "Aage aur peeche se barabar elements hone par array palindrome hota hai.",
    "code": "a = [6, 9, 6]\nprint(a == a[::-1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0282",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True",
      "eurT",
      "True0",
      "true"
    ],
    "answer": "True",
    "explanation": "Symmetrical arrays read identically forward and backward.",
    "explanationHinglish": "Aage aur peeche se barabar elements hone par array palindrome hota hai.",
    "code": "a = [9, 9, 9]\nprint(a == a[::-1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0283",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eurT",
      "True0",
      "true",
      "True"
    ],
    "answer": "True",
    "explanation": "Symmetrical arrays read identically forward and backward.",
    "explanationHinglish": "Aage aur peeche se barabar elements hone par array palindrome hota hai.",
    "code": "a = [2, 9, 2]\nprint(a == a[::-1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0284",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True0",
      "true",
      "True",
      "eurT"
    ],
    "answer": "True",
    "explanation": "Symmetrical arrays read identically forward and backward.",
    "explanationHinglish": "Aage aur peeche se barabar elements hone par array palindrome hota hai.",
    "code": "a = [8, 9, 8]\nprint(a == a[::-1])"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0285",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Sliding window replaces a[0] with a[2], keeping sum of [a[1], a[2]].",
    "explanationHinglish": "Window slide karne par a[0] nikal kar a[2] jud jaata hai.",
    "code": "a = [11, 3, 4, 6]\nw = a[0] + a[1]\nw += a[2] - a[0]\nprint(w)"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0286",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "11",
      "9"
    ],
    "answer": "10",
    "explanation": "Sliding window replaces a[0] with a[2], keeping sum of [a[1], a[2]].",
    "explanationHinglish": "Window slide karne par a[0] nikal kar a[2] jud jaata hai.",
    "code": "a = [12, 6, 4, 6]\nw = a[0] + a[1]\nw += a[2] - a[0]\nprint(w)"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0287",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "10",
      "9",
      "8"
    ],
    "answer": "8",
    "explanation": "Sliding window replaces a[0] with a[2], keeping sum of [a[1], a[2]].",
    "explanationHinglish": "Window slide karne par a[0] nikal kar a[2] jud jaata hai.",
    "code": "a = [3, 4, 4, 6]\nw = a[0] + a[1]\nw += a[2] - a[0]\nprint(w)"
  },
  {
    "id": "qz-code-py-vdrill-two_pointers-0288",
    "topic": "two_pointers",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "7",
      "6",
      "5"
    ],
    "answer": "6",
    "explanation": "Sliding window replaces a[0] with a[2], keeping sum of [a[1], a[2]].",
    "explanationHinglish": "Window slide karne par a[0] nikal kar a[2] jud jaata hai.",
    "code": "a = [7, 2, 4, 6]\nw = a[0] + a[1]\nw += a[2] - a[0]\nprint(w)"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0289",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "Appending 10 then popping removes 10, leaving y on top.",
    "explanationHinglish": "LIFO stack me aakhri push hua 10 hi pop hoga.",
    "code": "st = [3, 4]\nst.append(10)\nst.pop()\nprint(st[-1])"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0290",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Appending 10 then popping removes 10, leaving y on top.",
    "explanationHinglish": "LIFO stack me aakhri push hua 10 hi pop hoga.",
    "code": "st = [7, 2]\nst.append(10)\nst.pop()\nprint(st[-1])"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0291",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "Appending 10 then popping removes 10, leaving y on top.",
    "explanationHinglish": "LIFO stack me aakhri push hua 10 hi pop hoga.",
    "code": "st = [5, 6]\nst.append(10)\nst.pop()\nprint(st[-1])"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0292",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Appending 10 then popping removes 10, leaving y on top.",
    "explanationHinglish": "LIFO stack me aakhri push hua 10 hi pop hoga.",
    "code": "st = [4, 8]\nst.append(10)\nst.pop()\nprint(st[-1])"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0293",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "6 2",
      "2 6",
      "6 20"
    ],
    "answer": "6 2",
    "explanation": "FIFO queue pops the earliest item x from the left.",
    "explanationHinglish": "FIFO queue me sabse pehle gaya element `popleft()` se bahar aata hai.",
    "code": "from collections import deque\nq = deque([6, 3])\nq.append(10)\nprint(q.popleft(), len(q))"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0294",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9 2",
      "2 9",
      "9 20",
      "Error"
    ],
    "answer": "9 2",
    "explanation": "FIFO queue pops the earliest item x from the left.",
    "explanationHinglish": "FIFO queue me sabse pehle gaya element `popleft()` se bahar aata hai.",
    "code": "from collections import deque\nq = deque([9, 5])\nq.append(10)\nprint(q.popleft(), len(q))"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0295",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2 20",
      "Error",
      "0",
      "2 2"
    ],
    "answer": "2 2",
    "explanation": "FIFO queue pops the earliest item x from the left.",
    "explanationHinglish": "FIFO queue me sabse pehle gaya element `popleft()` se bahar aata hai.",
    "code": "from collections import deque\nq = deque([2, 7])\nq.append(10)\nprint(q.popleft(), len(q))"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0296",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8 20",
      "Error",
      "8 2",
      "2 8"
    ],
    "answer": "8 2",
    "explanation": "FIFO queue pops the earliest item x from the left.",
    "explanationHinglish": "FIFO queue me sabse pehle gaya element `popleft()` se bahar aata hai.",
    "code": "from collections import deque\nq = deque([8, 4])\nq.append(10)\nprint(q.popleft(), len(q))"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0297",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[10]",
      "]01[",
      "[10]0"
    ],
    "answer": "[10]",
    "explanation": "Elements smaller than 7 (2 and 5) pop off; 10 stays.",
    "explanationHinglish": "7 se chhote elements (2 aur 5) pop ho jaate hain aur 10 bacha rehta hai.",
    "code": "st = [10, 5, 2]\ncur = 7\nwhile st and st[-1] < cur: st.pop()\nprint(st)"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0298",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[10]",
      "]01[",
      "[10]0",
      "Error"
    ],
    "answer": "[10]",
    "explanation": "Elements smaller than 7 (2 and 5) pop off; 10 stays.",
    "explanationHinglish": "7 se chhote elements (2 aur 5) pop ho jaate hain aur 10 bacha rehta hai.",
    "code": "st = [10, 5, 2]\ncur = 7\nwhile st and st[-1] < cur: st.pop()\nprint(st)"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0299",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]01[",
      "[10]0",
      "Error",
      "[10]"
    ],
    "answer": "[10]",
    "explanation": "Elements smaller than 7 (2 and 5) pop off; 10 stays.",
    "explanationHinglish": "7 se chhote elements (2 aur 5) pop ho jaate hain aur 10 bacha rehta hai.",
    "code": "st = [10, 5, 2]\ncur = 7\nwhile st and st[-1] < cur: st.pop()\nprint(st)"
  },
  {
    "id": "qz-code-py-vdrill-stacks_queues-0300",
    "topic": "stacks_queues",
    "language": "python",
    "difficulty": "medium",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[10]0",
      "Error",
      "[10]",
      "]01["
    ],
    "answer": "[10]",
    "explanation": "Elements smaller than 7 (2 and 5) pop off; 10 stays.",
    "explanationHinglish": "7 se chhote elements (2 aur 5) pop ho jaate hain aur 10 bacha rehta hai.",
    "code": "st = [10, 5, 2]\ncur = 7\nwhile st and st[-1] < cur: st.pop()\nprint(st)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0301",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "suppress catches ZeroDivisionError cleanly so x stays intact.",
    "explanationHinglish": "suppress specific error ko ignore karke program aage badhne deta hai.",
    "code": "from contextlib import suppress\nx = 3\nwith suppress(ZeroDivisionError):\n    x = 10 // 0\nprint(x)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0302",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "suppress catches ZeroDivisionError cleanly so x stays intact.",
    "explanationHinglish": "suppress specific error ko ignore karke program aage badhne deta hai.",
    "code": "from contextlib import suppress\nx = 7\nwith suppress(ZeroDivisionError):\n    x = 10 // 0\nprint(x)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0303",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "suppress catches ZeroDivisionError cleanly so x stays intact.",
    "explanationHinglish": "suppress specific error ko ignore karke program aage badhne deta hai.",
    "code": "from contextlib import suppress\nx = 5\nwith suppress(ZeroDivisionError):\n    x = 10 // 0\nprint(x)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0304",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "suppress catches ZeroDivisionError cleanly so x stays intact.",
    "explanationHinglish": "suppress specific error ko ignore karke program aage badhne deta hai.",
    "code": "from contextlib import suppress\nx = 4\nwith suppress(ZeroDivisionError):\n    x = 10 // 0\nprint(x)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0305",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "__enter__'s return value binds to `as v`.",
    "explanationHinglish": "__enter__ jo return karta hai woh `as v` me milta hai.",
    "code": "class CM:\n    def __enter__(self): return 6\n    def __exit__(self, *a): return False\nwith CM() as v:\n    print(v + 3)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0306",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "__enter__'s return value binds to `as v`.",
    "explanationHinglish": "__enter__ jo return karta hai woh `as v` me milta hai.",
    "code": "class CM:\n    def __enter__(self): return 9\n    def __exit__(self, *a): return False\nwith CM() as v:\n    print(v + 5)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0307",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "__enter__'s return value binds to `as v`.",
    "explanationHinglish": "__enter__ jo return karta hai woh `as v` me milta hai.",
    "code": "class CM:\n    def __enter__(self): return 2\n    def __exit__(self, *a): return False\nwith CM() as v:\n    print(v + 7)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0308",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "__enter__'s return value binds to `as v`.",
    "explanationHinglish": "__enter__ jo return karta hai woh `as v` me milta hai.",
    "code": "class CM:\n    def __enter__(self): return 8\n    def __exit__(self, *a): return False\nwith CM() as v:\n    print(v + 4)"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0309",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "13",
      "11",
      "10",
      "12"
    ],
    "answer": "11",
    "explanation": "nullcontext forwards a value cleanly in optional with-blocks.",
    "explanationHinglish": "nullcontext value ko seedha `as v` me pass kar deta hai.",
    "code": "flag = []\nwith (lambda: None)() if False else open(__file__) if False else __import__('contextlib').nullcontext(11) as v:\n    flag.append(v)\nprint(flag[0])"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0310",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "12",
      "13",
      "11",
      "14"
    ],
    "answer": "12",
    "explanation": "nullcontext forwards a value cleanly in optional with-blocks.",
    "explanationHinglish": "nullcontext value ko seedha `as v` me pass kar deta hai.",
    "code": "flag = []\nwith (lambda: None)() if False else open(__file__) if False else __import__('contextlib').nullcontext(12) as v:\n    flag.append(v)\nprint(flag[0])"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0311",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "nullcontext forwards a value cleanly in optional with-blocks.",
    "explanationHinglish": "nullcontext value ko seedha `as v` me pass kar deta hai.",
    "code": "flag = []\nwith (lambda: None)() if False else open(__file__) if False else __import__('contextlib').nullcontext(3) as v:\n    flag.append(v)\nprint(flag[0])"
  },
  {
    "id": "qz-code-py-vdrill-context_managers-0312",
    "topic": "context_managers",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "6",
      "9",
      "7",
      "8"
    ],
    "answer": "7",
    "explanation": "nullcontext forwards a value cleanly in optional with-blocks.",
    "explanationHinglish": "nullcontext value ko seedha `as v` me pass kar deta hai.",
    "code": "flag = []\nwith (lambda: None)() if False else open(__file__) if False else __import__('contextlib').nullcontext(7) as v:\n    flag.append(v)\nprint(flag[0])"
  },
  {
    "id": "qz-code-py-vdrill-async-0313",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "asyncio.run executes the coroutine and returns its result.",
    "explanationHinglish": "asyncio.run coroutine ko execute karke uska return value deta hai.",
    "code": "import asyncio\nasync def f(k): return k + 4\nprint(asyncio.run(f(3)))"
  },
  {
    "id": "qz-code-py-vdrill-async-0314",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "asyncio.run executes the coroutine and returns its result.",
    "explanationHinglish": "asyncio.run coroutine ko execute karke uska return value deta hai.",
    "code": "import asyncio\nasync def f(k): return k + 2\nprint(asyncio.run(f(7)))"
  },
  {
    "id": "qz-code-py-vdrill-async-0315",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "asyncio.run executes the coroutine and returns its result.",
    "explanationHinglish": "asyncio.run coroutine ko execute karke uska return value deta hai.",
    "code": "import asyncio\nasync def f(k): return k + 6\nprint(asyncio.run(f(5)))"
  },
  {
    "id": "qz-code-py-vdrill-async-0316",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "asyncio.run executes the coroutine and returns its result.",
    "explanationHinglish": "asyncio.run coroutine ko execute karke uska return value deta hai.",
    "code": "import asyncio\nasync def f(k): return k + 8\nprint(asyncio.run(f(4)))"
  },
  {
    "id": "qz-code-py-vdrill-async-0317",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]6 ,21[",
      "[12, 6]",
      "Error",
      "[12, 6]0"
    ],
    "answer": "[12, 6]",
    "explanation": "gather collects results in the order tasks were passed.",
    "explanationHinglish": "asyncio.gather saare tasks ka result list me order-wise deta hai.",
    "code": "import asyncio\nasync def m(v): return v * 2\nasync def run(): return await asyncio.gather(m(6), m(3))\nprint(asyncio.run(run()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0318",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[18, 10]",
      "[18, 10]0",
      "]01 ,81[",
      "Error"
    ],
    "answer": "[18, 10]",
    "explanation": "gather collects results in the order tasks were passed.",
    "explanationHinglish": "asyncio.gather saare tasks ka result list me order-wise deta hai.",
    "code": "import asyncio\nasync def m(v): return v * 2\nasync def run(): return await asyncio.gather(m(9), m(5))\nprint(asyncio.run(run()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0319",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[4, 14]0",
      "Error",
      "]41 ,4[",
      "[4, 14]"
    ],
    "answer": "[4, 14]",
    "explanation": "gather collects results in the order tasks were passed.",
    "explanationHinglish": "asyncio.gather saare tasks ka result list me order-wise deta hai.",
    "code": "import asyncio\nasync def m(v): return v * 2\nasync def run(): return await asyncio.gather(m(2), m(7))\nprint(asyncio.run(run()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0320",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]8 ,61[",
      "[16, 8]",
      "[16, 8]0"
    ],
    "answer": "[16, 8]",
    "explanation": "gather collects results in the order tasks were passed.",
    "explanationHinglish": "asyncio.gather saare tasks ka result list me order-wise deta hai.",
    "code": "import asyncio\nasync def m(v): return v * 2\nasync def run(): return await asyncio.gather(m(8), m(4))\nprint(asyncio.run(run()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0321",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18",
      "16",
      "15",
      "17"
    ],
    "answer": "16",
    "explanation": "await asyncio.sleep(0) yields to the event loop once.",
    "explanationHinglish": "await asyncio.sleep(0) event loop ko turn dekar wapas resume hota hai.",
    "code": "import asyncio\nasync def p():\n    await asyncio.sleep(0)\n    return 11 + 5\nprint(asyncio.run(p()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0322",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "17",
      "16",
      "19",
      "18"
    ],
    "answer": "17",
    "explanation": "await asyncio.sleep(0) yields to the event loop once.",
    "explanationHinglish": "await asyncio.sleep(0) event loop ko turn dekar wapas resume hota hai.",
    "code": "import asyncio\nasync def p():\n    await asyncio.sleep(0)\n    return 12 + 5\nprint(asyncio.run(p()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0323",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "10",
      "9",
      "8"
    ],
    "answer": "8",
    "explanation": "await asyncio.sleep(0) yields to the event loop once.",
    "explanationHinglish": "await asyncio.sleep(0) event loop ko turn dekar wapas resume hota hai.",
    "code": "import asyncio\nasync def p():\n    await asyncio.sleep(0)\n    return 3 + 5\nprint(asyncio.run(p()))"
  },
  {
    "id": "qz-code-py-vdrill-async-0324",
    "topic": "async",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "await asyncio.sleep(0) yields to the event loop once.",
    "explanationHinglish": "await asyncio.sleep(0) event loop ko turn dekar wapas resume hota hai.",
    "code": "import asyncio\nasync def p():\n    await asyncio.sleep(0)\n    return 7 + 5\nprint(asyncio.run(p()))"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0325",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[7, 14]",
      "]41 ,7[",
      "[7, 14]0"
    ],
    "answer": "[7, 14]",
    "explanation": "ThreadPoolExecutor.map preserves input ordering.",
    "explanationHinglish": "ThreadPoolExecutor.map inputs ke exact order me hi outputs return karta hai.",
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as ex:\n    print(list(ex.map(lambda k: k + 4, [3, 10])))"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0326",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[9, 12]",
      "[9, 12]0",
      "]21 ,9[",
      "Error"
    ],
    "answer": "[9, 12]",
    "explanation": "ThreadPoolExecutor.map preserves input ordering.",
    "explanationHinglish": "ThreadPoolExecutor.map inputs ke exact order me hi outputs return karta hai.",
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as ex:\n    print(list(ex.map(lambda k: k + 2, [7, 10])))"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0327",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[11, 16]0",
      "]61 ,11[",
      "[11, 16]"
    ],
    "answer": "[11, 16]",
    "explanation": "ThreadPoolExecutor.map preserves input ordering.",
    "explanationHinglish": "ThreadPoolExecutor.map inputs ke exact order me hi outputs return karta hai.",
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as ex:\n    print(list(ex.map(lambda k: k + 6, [5, 10])))"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0328",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "[12, 18]0",
      "[12, 18]",
      "]81 ,21["
    ],
    "answer": "[12, 18]",
    "explanation": "ThreadPoolExecutor.map preserves input ordering.",
    "explanationHinglish": "ThreadPoolExecutor.map inputs ke exact order me hi outputs return karta hai.",
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as ex:\n    print(list(ex.map(lambda k: k + 8, [4, 10])))"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0329",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "queue.Queue is thread-safe and pops FIFO.",
    "explanationHinglish": "Thread-safe Queue me pehle daali gayi values pehle bahar aati hain.",
    "code": "import queue\nq = queue.Queue()\nq.put(6); q.put(3)\nprint(q.get() + q.get())"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0330",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "queue.Queue is thread-safe and pops FIFO.",
    "explanationHinglish": "Thread-safe Queue me pehle daali gayi values pehle bahar aati hain.",
    "code": "import queue\nq = queue.Queue()\nq.put(9); q.put(5)\nprint(q.get() + q.get())"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0331",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "queue.Queue is thread-safe and pops FIFO.",
    "explanationHinglish": "Thread-safe Queue me pehle daali gayi values pehle bahar aati hain.",
    "code": "import queue\nq = queue.Queue()\nq.put(2); q.put(7)\nprint(q.get() + q.get())"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0332",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "queue.Queue is thread-safe and pops FIFO.",
    "explanationHinglish": "Thread-safe Queue me pehle daali gayi values pehle bahar aati hain.",
    "code": "import queue\nq = queue.Queue()\nq.put(8); q.put(4)\nprint(q.get() + q.get())"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0333",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "15",
      "14",
      "16",
      "13"
    ],
    "answer": "14",
    "explanation": "with lk acquires and releases the mutex automatically.",
    "explanationHinglish": "with lk automatically lock acquire aur release kar deta hai.",
    "code": "import threading\nlk = threading.Lock()\nc = 11\nwith lk: c += 3\nprint(c)"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0334",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "18",
      "19",
      "17",
      "20"
    ],
    "answer": "18",
    "explanation": "with lk acquires and releases the mutex automatically.",
    "explanationHinglish": "with lk automatically lock acquire aur release kar deta hai.",
    "code": "import threading\nlk = threading.Lock()\nc = 12\nwith lk: c += 6\nprint(c)"
  },
  {
    "id": "qz-code-py-vdrill-concurrency-0335",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "with lk acquires and releases the mutex automatically.",
    "explanationHinglish": "with lk automatically lock acquire aur release kar deta hai.",
    "code": "import threading\nlk = threading.Lock()\nc = 3\nwith lk: c += 4\nprint(c)"
  }
];

const QUIZ_CHUNK_3: QuizQuestion[] = [
  {
    "id": "qz-code-py-vdrill-concurrency-0336",
    "topic": "concurrency",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explanation": "with lk acquires and releases the mutex automatically.",
    "explanationHinglish": "with lk automatically lock acquire aur release kar deta hai.",
    "code": "import threading\nlk = threading.Lock()\nc = 7\nwith lk: c += 2\nprint(c)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0337",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "3-arg type(name, bases, dict) builds a class dynamically.",
    "explanationHinglish": "3-argument `type(...)` runtime par nayi class create kar deta hai.",
    "code": "Dyn = type('Dyn', (), {'score': 3 + 4})\nprint(Dyn().score)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0338",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "3-arg type(name, bases, dict) builds a class dynamically.",
    "explanationHinglish": "3-argument `type(...)` runtime par nayi class create kar deta hai.",
    "code": "Dyn = type('Dyn', (), {'score': 7 + 2})\nprint(Dyn().score)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0339",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "3-arg type(name, bases, dict) builds a class dynamically.",
    "explanationHinglish": "3-argument `type(...)` runtime par nayi class create kar deta hai.",
    "code": "Dyn = type('Dyn', (), {'score': 5 + 6})\nprint(Dyn().score)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0340",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "3-arg type(name, bases, dict) builds a class dynamically.",
    "explanationHinglish": "3-argument `type(...)` runtime par nayi class create kar deta hai.",
    "code": "Dyn = type('Dyn', (), {'score': 4 + 8})\nprint(Dyn().score)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0341",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "eurT eurT",
      "True True",
      "True True0",
      "true true"
    ],
    "answer": "True True",
    "explanation": "Both issubclass and isinstance respect inheritance.",
    "explanationHinglish": "Inheritance me child class aur uska instance dono parent ke subtype maane jaate hain.",
    "code": "class A: pass\nclass B(A): pass\nprint(issubclass(B, A), isinstance(B(), A))"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0342",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True True",
      "True True0",
      "true true",
      "eurT eurT"
    ],
    "answer": "True True",
    "explanation": "Both issubclass and isinstance respect inheritance.",
    "explanationHinglish": "Inheritance me child class aur uska instance dono parent ke subtype maane jaate hain.",
    "code": "class A: pass\nclass B(A): pass\nprint(issubclass(B, A), isinstance(B(), A))"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0343",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "True True0",
      "true true",
      "eurT eurT",
      "True True"
    ],
    "answer": "True True",
    "explanation": "Both issubclass and isinstance respect inheritance.",
    "explanationHinglish": "Inheritance me child class aur uska instance dono parent ke subtype maane jaate hain.",
    "code": "class A: pass\nclass B(A): pass\nprint(issubclass(B, A), isinstance(B(), A))"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0344",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "true true",
      "eurT eurT",
      "True True",
      "True True0"
    ],
    "answer": "True True",
    "explanation": "Both issubclass and isinstance respect inheritance.",
    "explanationHinglish": "Inheritance me child class aur uska instance dono parent ke subtype maane jaate hain.",
    "code": "class A: pass\nclass B(A): pass\nprint(issubclass(B, A), isinstance(B(), A))"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0345",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "quest_11",
      "Quest_11",
      "Quest_110",
      "11_tseuQ"
    ],
    "answer": "Quest_11",
    "explanation": "The first argument to type() sets __name__.",
    "explanationHinglish": "type() ka pehla argument nayi class ka `__name__` set karta hai.",
    "code": "C = type('Quest_11', (), {})\nprint(C.__name__)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0346",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Quest_12",
      "Quest_120",
      "21_tseuQ",
      "quest_12"
    ],
    "answer": "Quest_12",
    "explanation": "The first argument to type() sets __name__.",
    "explanationHinglish": "type() ka pehla argument nayi class ka `__name__` set karta hai.",
    "code": "C = type('Quest_12', (), {})\nprint(C.__name__)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0347",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Quest_30",
      "quest_3",
      "3_tseuQ",
      "Quest_3"
    ],
    "answer": "Quest_3",
    "explanation": "The first argument to type() sets __name__.",
    "explanationHinglish": "type() ka pehla argument nayi class ka `__name__` set karta hai.",
    "code": "C = type('Quest_3', (), {})\nprint(C.__name__)"
  },
  {
    "id": "qz-code-py-vdrill-metaclasses-0348",
    "topic": "metaclasses",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "quest_7",
      "7_tseuQ",
      "Quest_7",
      "Quest_70"
    ],
    "answer": "Quest_7",
    "explanation": "The first argument to type() sets __name__.",
    "explanationHinglish": "type() ka pehla argument nayi class ka `__name__` set karta hai.",
    "code": "C = type('Quest_7', (), {})\nprint(C.__name__)"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0349",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "BFS visits node 1 at dist 1 and node 3 at dist 2.",
    "explanationHinglish": "BFS layer-wise chalta hai isliye 0->1->3 shortest distance 2 milta hai.",
    "code": "from collections import deque\ng = {0: [1, 2], 1: [3], 2: [], 3: []}\nd = [-1]*4; d[0] = 0; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1: d[v] = d[u] + 1; q.append(v)\nprint(d[3])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0350",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "BFS visits node 1 at dist 1 and node 3 at dist 2.",
    "explanationHinglish": "BFS layer-wise chalta hai isliye 0->1->3 shortest distance 2 milta hai.",
    "code": "from collections import deque\ng = {0: [1, 2], 1: [3], 2: [], 3: []}\nd = [-1]*4; d[0] = 0; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1: d[v] = d[u] + 1; q.append(v)\nprint(d[3])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0351",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "BFS visits node 1 at dist 1 and node 3 at dist 2.",
    "explanationHinglish": "BFS layer-wise chalta hai isliye 0->1->3 shortest distance 2 milta hai.",
    "code": "from collections import deque\ng = {0: [1, 2], 1: [3], 2: [], 3: []}\nd = [-1]*4; d[0] = 0; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1: d[v] = d[u] + 1; q.append(v)\nprint(d[3])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0352",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "BFS visits node 1 at dist 1 and node 3 at dist 2.",
    "explanationHinglish": "BFS layer-wise chalta hai isliye 0->1->3 shortest distance 2 milta hai.",
    "code": "from collections import deque\ng = {0: [1, 2], 1: [3], 2: [], 3: []}\nd = [-1]*4; d[0] = 0; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1: d[v] = d[u] + 1; q.append(v)\nprint(d[3])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0353",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "After heapify, index 0 is always the minimum element.",
    "explanationHinglish": "heapify ke baad index `h[0]` hamesha sabse chhota element hota hai.",
    "code": "import heapq\nh = [6 + 10, 3, 2]\nheapq.heapify(h)\nprint(h[0])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0354",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "After heapify, index 0 is always the minimum element.",
    "explanationHinglish": "heapify ke baad index `h[0]` hamesha sabse chhota element hota hai.",
    "code": "import heapq\nh = [9 + 10, 5, 2]\nheapq.heapify(h)\nprint(h[0])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0355",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "After heapify, index 0 is always the minimum element.",
    "explanationHinglish": "heapify ke baad index `h[0]` hamesha sabse chhota element hota hai.",
    "code": "import heapq\nh = [2 + 10, 7, 2]\nheapq.heapify(h)\nprint(h[0])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0356",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "After heapify, index 0 is always the minimum element.",
    "explanationHinglish": "heapify ke baad index `h[0]` hamesha sabse chhota element hota hai.",
    "code": "import heapq\nh = [8 + 10, 4, 2]\nheapq.heapify(h)\nprint(h[0])"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0357",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "Node 3 is disconnected from component {1, 2}.",
    "explanationHinglish": "Node 3 alag component me hai isliye node 1 se DFS sirf 2 nodes visit karta hai.",
    "code": "g = {1: [2], 2: [1], 3: []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs(1)\nprint(len(seen))"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0358",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Node 3 is disconnected from component {1, 2}.",
    "explanationHinglish": "Node 3 alag component me hai isliye node 1 se DFS sirf 2 nodes visit karta hai.",
    "code": "g = {1: [2], 2: [1], 3: []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs(1)\nprint(len(seen))"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0359",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Node 3 is disconnected from component {1, 2}.",
    "explanationHinglish": "Node 3 alag component me hai isliye node 1 se DFS sirf 2 nodes visit karta hai.",
    "code": "g = {1: [2], 2: [1], 3: []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs(1)\nprint(len(seen))"
  },
  {
    "id": "qz-code-py-vdrill-graphs-0360",
    "topic": "graphs",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "Node 3 is disconnected from component {1, 2}.",
    "explanationHinglish": "Node 3 alag component me hai isliye node 1 se DFS sirf 2 nodes visit karta hai.",
    "code": "g = {1: [2], 2: [1], 3: []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs(1)\nprint(len(seen))"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0361",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "14",
      "13",
      "12",
      "15"
    ],
    "answer": "13",
    "explanation": "Each state adds the previous two DP values.",
    "explanationHinglish": "Har naya DP state pichle do states ke sum se banta hai.",
    "code": "dp = [0, 1]\nfor _ in range(2, (3 % 4) + 5): dp.append(dp[-1] + dp[-2])\nprint(dp[-1])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0362",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "13",
      "12",
      "15",
      "14"
    ],
    "answer": "13",
    "explanation": "Each state adds the previous two DP values.",
    "explanationHinglish": "Har naya DP state pichle do states ke sum se banta hai.",
    "code": "dp = [0, 1]\nfor _ in range(2, (7 % 4) + 5): dp.append(dp[-1] + dp[-2])\nprint(dp[-1])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0363",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "Each state adds the previous two DP values.",
    "explanationHinglish": "Har naya DP state pichle do states ke sum se banta hai.",
    "code": "dp = [0, 1]\nfor _ in range(2, (5 % 4) + 5): dp.append(dp[-1] + dp[-2])\nprint(dp[-1])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0364",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Each state adds the previous two DP values.",
    "explanationHinglish": "Har naya DP state pichle do states ke sum se banta hai.",
    "code": "dp = [0, 1]\nfor _ in range(2, (4 % 4) + 5): dp.append(dp[-1] + dp[-2])\nprint(dp[-1])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0365",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Ways to reach (r, c) = ways from top + ways from left.",
    "explanationHinglish": "Grid cell par aane ke total ways = upar se ways + left se ways.",
    "code": "dp = [[1]*3 for _ in range(2)]\nfor i in range(1, 2):\n    for j in range(1, 3): dp[i][j] = dp[i-1][j] + dp[i][j-1]\nprint(dp[1][2])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0366",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "Ways to reach (r, c) = ways from top + ways from left.",
    "explanationHinglish": "Grid cell par aane ke total ways = upar se ways + left se ways.",
    "code": "dp = [[1]*3 for _ in range(2)]\nfor i in range(1, 2):\n    for j in range(1, 3): dp[i][j] = dp[i-1][j] + dp[i][j-1]\nprint(dp[1][2])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0367",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "Ways to reach (r, c) = ways from top + ways from left.",
    "explanationHinglish": "Grid cell par aane ke total ways = upar se ways + left se ways.",
    "code": "dp = [[1]*3 for _ in range(2)]\nfor i in range(1, 2):\n    for j in range(1, 3): dp[i][j] = dp[i-1][j] + dp[i][j-1]\nprint(dp[1][2])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0368",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Ways to reach (r, c) = ways from top + ways from left.",
    "explanationHinglish": "Grid cell par aane ke total ways = upar se ways + left se ways.",
    "code": "dp = [[1]*3 for _ in range(2)]\nfor i in range(1, 2):\n    for j in range(1, 3): dp[i][j] = dp[i-1][j] + dp[i][j-1]\nprint(dp[1][2])"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0369",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": "5",
    "explanation": "At each step take minimum of arriving from 1 or 2 steps back.",
    "explanationHinglish": "Har step par 1 ya 2 step peeche se min cost choose karke aage badho.",
    "code": "cost = [11, 3, 2, 4]\na, b = cost[0], cost[1]\nfor c in cost[2:]: a, b = b, c + min(a, b)\nprint(min(a, b))"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0370",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "8",
      "7",
      "10",
      "9"
    ],
    "answer": "8",
    "explanation": "At each step take minimum of arriving from 1 or 2 steps back.",
    "explanationHinglish": "Har step par 1 ya 2 step peeche se min cost choose karke aage badho.",
    "code": "cost = [12, 6, 2, 4]\na, b = cost[0], cost[1]\nfor c in cost[2:]: a, b = b, c + min(a, b)\nprint(min(a, b))"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0371",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "At each step take minimum of arriving from 1 or 2 steps back.",
    "explanationHinglish": "Har step par 1 ya 2 step peeche se min cost choose karke aage badho.",
    "code": "cost = [3, 4, 2, 4]\na, b = cost[0], cost[1]\nfor c in cost[2:]: a, b = b, c + min(a, b)\nprint(min(a, b))"
  },
  {
    "id": "qz-code-py-vdrill-dynamic_programming-0372",
    "topic": "dynamic_programming",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "At each step take minimum of arriving from 1 or 2 steps back.",
    "explanationHinglish": "Har step par 1 ya 2 step peeche se min cost choose karke aage badho.",
    "code": "cost = [7, 2, 2, 4]\na, b = cost[0], cost[1]\nfor c in cost[2:]: a, b = b, c + min(a, b)\nprint(min(a, b))"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0373",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[5, 7]0",
      "[5, 7]",
      "]7 ,5[",
      "Error"
    ],
    "answer": "[5, 7]",
    "explanation": "Elementwise vector addition pairs matching dimensions.",
    "explanationHinglish": "zip(a, b) se matching indices ko aapas me add kiya jaata hai.",
    "code": "a = [3, 4]; b = [2, 3]\nprint([u + v for u, v in zip(a, b)])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0374",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[9, 5]",
      "[9, 5]0",
      "]5 ,9[",
      "Error"
    ],
    "answer": "[9, 5]",
    "explanation": "Elementwise vector addition pairs matching dimensions.",
    "explanationHinglish": "zip(a, b) se matching indices ko aapas me add kiya jaata hai.",
    "code": "a = [7, 2]; b = [2, 3]\nprint([u + v for u, v in zip(a, b)])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0375",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]9 ,7[",
      "[7, 9]0",
      "[7, 9]"
    ],
    "answer": "[7, 9]",
    "explanation": "Elementwise vector addition pairs matching dimensions.",
    "explanationHinglish": "zip(a, b) se matching indices ko aapas me add kiya jaata hai.",
    "code": "a = [5, 6]; b = [2, 3]\nprint([u + v for u, v in zip(a, b)])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0376",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]11 ,6[",
      "Error",
      "[6, 11]",
      "[6, 11]0"
    ],
    "answer": "[6, 11]",
    "explanation": "Elementwise vector addition pairs matching dimensions.",
    "explanationHinglish": "zip(a, b) se matching indices ko aapas me add kiya jaata hai.",
    "code": "a = [4, 8]; b = [2, 3]\nprint([u + v for u, v in zip(a, b)])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0377",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "answer": "1",
    "explanation": "argmax finds the predicted class index with highest probability.",
    "explanationHinglish": "argmax sabse zyada probability wale class ka index nikalta hai.",
    "code": "probs = [0.1, 0.7, 0.2]\nprint(max(range(len(probs)), key=lambda i: probs[i]))"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0378",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "answer": "1",
    "explanation": "argmax finds the predicted class index with highest probability.",
    "explanationHinglish": "argmax sabse zyada probability wale class ka index nikalta hai.",
    "code": "probs = [0.1, 0.7, 0.2]\nprint(max(range(len(probs)), key=lambda i: probs[i]))"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0379",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": "1",
    "explanation": "argmax finds the predicted class index with highest probability.",
    "explanationHinglish": "argmax sabse zyada probability wale class ka index nikalta hai.",
    "code": "probs = [0.1, 0.7, 0.2]\nprint(max(range(len(probs)), key=lambda i: probs[i]))"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0380",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": "1",
    "explanation": "argmax finds the predicted class index with highest probability.",
    "explanationHinglish": "argmax sabse zyada probability wale class ka index nikalta hai.",
    "code": "probs = [0.1, 0.7, 0.2]\nprint(max(range(len(probs)), key=lambda i: probs[i]))"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0381",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[-2.0, 0.0, 2.0]0",
      "[-2.0, 0.0, 2.0]",
      "Error",
      "]0.2 ,0.0 ,0.2-["
    ],
    "answer": "[-2.0, 0.0, 2.0]",
    "explanation": "Subtracting the mean centers data around 0.",
    "explanationHinglish": "Har value me se mean minus karne par data 0 ke around center ho jaata hai.",
    "code": "xs = [11, 11 + 2, 11 + 4]\nmu = sum(xs) / len(xs)\nprint([round(v - mu, 1) for v in xs])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0382",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "[-2.0, 0.0, 2.0]",
      "Error",
      "]0.2 ,0.0 ,0.2-[",
      "[-2.0, 0.0, 2.0]0"
    ],
    "answer": "[-2.0, 0.0, 2.0]",
    "explanation": "Subtracting the mean centers data around 0.",
    "explanationHinglish": "Har value me se mean minus karne par data 0 ke around center ho jaata hai.",
    "code": "xs = [12, 12 + 2, 12 + 4]\nmu = sum(xs) / len(xs)\nprint([round(v - mu, 1) for v in xs])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0383",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "Error",
      "]0.2 ,0.0 ,0.2-[",
      "[-2.0, 0.0, 2.0]0",
      "[-2.0, 0.0, 2.0]"
    ],
    "answer": "[-2.0, 0.0, 2.0]",
    "explanation": "Subtracting the mean centers data around 0.",
    "explanationHinglish": "Har value me se mean minus karne par data 0 ke around center ho jaata hai.",
    "code": "xs = [3, 3 + 2, 3 + 4]\nmu = sum(xs) / len(xs)\nprint([round(v - mu, 1) for v in xs])"
  },
  {
    "id": "qz-code-py-vdrill-aiml_math-0384",
    "topic": "aiml_math",
    "language": "python",
    "difficulty": "hard",
    "prompt": "What does this Python snippet output?",
    "options": [
      "]0.2 ,0.0 ,0.2-[",
      "[-2.0, 0.0, 2.0]0",
      "[-2.0, 0.0, 2.0]",
      "Error"
    ],
    "answer": "[-2.0, 0.0, 2.0]",
    "explanation": "Subtracting the mean centers data around 0.",
    "explanationHinglish": "Har value me se mean minus karne par data 0 ke around center ho jaata hai.",
    "code": "xs = [7, 7 + 2, 7 + 4]\nmu = sum(xs) / len(xs)\nprint([round(v - mu, 1) for v in xs])"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0001",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "45",
      "43",
      "42",
      "44"
    ],
    "answer": "43",
    "explanation": "Inner block shadows `a` inside `{}` then outer `a` resumes.",
    "explanationHinglish": "Inner braces me naya `a` print hota hai, bahar nikalte hi purana `a` wapas aata hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 3;\n    { int a = 4; std::cout << a; }\n    std::cout << a;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0002",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "27",
      "28",
      "29",
      "26"
    ],
    "answer": "27",
    "explanation": "Inner block shadows `a` inside `{}` then outer `a` resumes.",
    "explanationHinglish": "Inner braces me naya `a` print hota hai, bahar nikalte hi purana `a` wapas aata hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 7;\n    { int a = 2; std::cout << a; }\n    std::cout << a;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0003",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "67",
      "64",
      "66",
      "65"
    ],
    "answer": "65",
    "explanation": "Inner block shadows `a` inside `{}` then outer `a` resumes.",
    "explanationHinglish": "Inner braces me naya `a` print hota hai, bahar nikalte hi purana `a` wapas aata hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 5;\n    { int a = 6; std::cout << a; }\n    std::cout << a;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0004",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "83",
      "85",
      "84",
      "86"
    ],
    "answer": "84",
    "explanation": "Inner block shadows `a` inside `{}` then outer `a` resumes.",
    "explanationHinglish": "Inner braces me naya `a` print hota hai, bahar nikalte hi purana `a` wapas aata hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 4;\n    { int a = 8; std::cout << a; }\n    std::cout << a;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0005",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "constexpr computes constants at compile time.",
    "explanationHinglish": "constexpr compile time par hi exact constant value nikal leta hai.",
    "code": "#include <iostream>\nint main() {\n    constexpr int k = 6 * 2 + 3;\n    std::cout << k;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0006",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "23",
      "22",
      "24",
      "25"
    ],
    "answer": "23",
    "explanation": "constexpr computes constants at compile time.",
    "explanationHinglish": "constexpr compile time par hi exact constant value nikal leta hai.",
    "code": "#include <iostream>\nint main() {\n    constexpr int k = 9 * 2 + 5;\n    std::cout << k;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0007",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "constexpr computes constants at compile time.",
    "explanationHinglish": "constexpr compile time par hi exact constant value nikal leta hai.",
    "code": "#include <iostream>\nint main() {\n    constexpr int k = 2 * 2 + 7;\n    std::cout << k;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-syntax-0008",
    "topic": "syntax",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "19",
      "21",
      "20",
      "22"
    ],
    "answer": "20",
    "explanation": "constexpr computes constants at compile time.",
    "explanationHinglish": "constexpr compile time par hi exact constant value nikal leta hai.",
    "code": "#include <iostream>\nint main() {\n    constexpr int k = 8 * 2 + 4;\n    std::cout << k;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0009",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0",
      "4 4",
      "4 40",
      "Error"
    ],
    "answer": "4 4",
    "explanation": "Dividing int by 2 truncates; dividing by 2.0 promotes to double.",
    "explanationHinglish": "2 se divide integer truncation deta hai, jabki 2.0 decimal division karta hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 3 + 5;\n    std::cout << a / 2 << \" \" << a / 2.0;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0010",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6 6",
      "6 60",
      "Error",
      "0"
    ],
    "answer": "6 6",
    "explanation": "Dividing int by 2 truncates; dividing by 2.0 promotes to double.",
    "explanationHinglish": "2 se divide integer truncation deta hai, jabki 2.0 decimal division karta hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 7 + 5;\n    std::cout << a / 2 << \" \" << a / 2.0;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0011",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "5 50",
      "0",
      "5 5"
    ],
    "answer": "5 5",
    "explanation": "Dividing int by 2 truncates; dividing by 2.0 promotes to double.",
    "explanationHinglish": "2 se divide integer truncation deta hai, jabki 2.0 decimal division karta hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 5 + 5;\n    std::cout << a / 2 << \" \" << a / 2.0;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0012",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "4 4.50",
      "4 4.5",
      "5.4 4"
    ],
    "answer": "4 4.5",
    "explanation": "Dividing int by 2 truncates; dividing by 2.0 promotes to double.",
    "explanationHinglish": "2 se divide integer truncation deta hai, jabki 2.0 decimal division karta hai.",
    "code": "#include <iostream>\nint main() {\n    int a = 4 + 5;\n    std::cout << a / 2 << \" \" << a / 2.0;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0013",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "b0",
      "b",
      "None",
      "B"
    ],
    "answer": "b",
    "explanation": "Adding an integer offset to `'a'` shifts through ASCII letters.",
    "explanationHinglish": "`'a'` me integer add karne par ASCII table me agla letter milta hai.",
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + (6 % 5);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0014",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "e",
      "None",
      "e0",
      "E"
    ],
    "answer": "e",
    "explanation": "Adding an integer offset to `'a'` shifts through ASCII letters.",
    "explanationHinglish": "`'a'` me integer add karne par ASCII table me agla letter milta hai.",
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + (9 % 5);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0015",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "C",
      "None",
      "c0",
      "c"
    ],
    "answer": "c",
    "explanation": "Adding an integer offset to `'a'` shifts through ASCII letters.",
    "explanationHinglish": "`'a'` me integer add karne par ASCII table me agla letter milta hai.",
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + (2 % 5);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-types-0016",
    "topic": "types",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "D",
      "None",
      "d",
      "d0"
    ],
    "answer": "d",
    "explanation": "Adding an integer offset to `'a'` shifts through ASCII letters.",
    "explanationHinglish": "`'a'` me integer add karne par ASCII table me agla letter milta hai.",
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + (8 % 5);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0017",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3-40",
      "3-4",
      "4-3",
      "Error"
    ],
    "answer": "3-4",
    "explanation": "`<<` chains expressions without inserting automatic spaces.",
    "explanationHinglish": "`<<` bina extra space diye values ko seedha jodne ke kaam aata hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << 3 << \"-\" << 4;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0018",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7-2",
      "2-7",
      "7-20",
      "Error"
    ],
    "answer": "7-2",
    "explanation": "`<<` chains expressions without inserting automatic spaces.",
    "explanationHinglish": "`<<` bina extra space diye values ko seedha jodne ke kaam aata hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << 7 << \"-\" << 2;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0019",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5-60",
      "6-5",
      "Error",
      "5-6"
    ],
    "answer": "5-6",
    "explanation": "`<<` chains expressions without inserting automatic spaces.",
    "explanationHinglish": "`<<` bina extra space diye values ko seedha jodne ke kaam aata hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << 5 << \"-\" << 6;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0020",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "8-4",
      "4-8",
      "4-80"
    ],
    "answer": "4-8",
    "explanation": "`<<` chains expressions without inserting automatic spaces.",
    "explanationHinglish": "`<<` bina extra space diye values ko seedha jodne ke kaam aata hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << 4 << \"-\" << 8;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0021",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "eslaf",
      "false",
      "FALSE",
      "false0"
    ],
    "answer": "false",
    "explanation": "boolalpha prints `true`/`false` instead of `1`/`0`.",
    "explanationHinglish": "boolalpha lagane se boolean 1/0 ki jagah true/false print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << std::boolalpha << (6 < 3);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0022",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "false",
      "FALSE",
      "false0",
      "eslaf"
    ],
    "answer": "false",
    "explanation": "boolalpha prints `true`/`false` instead of `1`/`0`.",
    "explanationHinglish": "boolalpha lagane se boolean 1/0 ki jagah true/false print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << std::boolalpha << (9 < 5);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0023",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "TRUE",
      "eurt",
      "true0",
      "true"
    ],
    "answer": "true",
    "explanation": "boolalpha prints `true`/`false` instead of `1`/`0`.",
    "explanationHinglish": "boolalpha lagane se boolean 1/0 ki jagah true/false print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << std::boolalpha << (2 < 7);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-input_output-0024",
    "topic": "input_output",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "false0",
      "eslaf",
      "false",
      "FALSE"
    ],
    "answer": "false",
    "explanation": "boolalpha prints `true`/`false` instead of `1`/`0`.",
    "explanationHinglish": "boolalpha lagane se boolean 1/0 ki jagah true/false print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << std::boolalpha << (8 < 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0025",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "3 5",
      "5 3",
      "3 50"
    ],
    "answer": "3 5",
    "explanation": "i++ returns old value then increments; ++i increments first then returns.",
    "explanationHinglish": "i++ purani value dekar badhata hai, aur ++i pehle badha kar nayi value deta hai.",
    "code": "#include <iostream>\nint main() {\n    int i = 3;\n    std::cout << i++ << \" \" << ++i;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0026",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7 9",
      "9 7",
      "7 90",
      "Error"
    ],
    "answer": "7 9",
    "explanation": "i++ returns old value then increments; ++i increments first then returns.",
    "explanationHinglish": "i++ purani value dekar badhata hai, aur ++i pehle badha kar nayi value deta hai.",
    "code": "#include <iostream>\nint main() {\n    int i = 7;\n    std::cout << i++ << \" \" << ++i;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0027",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7 5",
      "Error",
      "5 70",
      "5 7"
    ],
    "answer": "5 7",
    "explanation": "i++ returns old value then increments; ++i increments first then returns.",
    "explanationHinglish": "i++ purani value dekar badhata hai, aur ++i pehle badha kar nayi value deta hai.",
    "code": "#include <iostream>\nint main() {\n    int i = 5;\n    std::cout << i++ << \" \" << ++i;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0028",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 60",
      "Error",
      "4 6",
      "6 4"
    ],
    "answer": "4 6",
    "explanation": "i++ returns old value then increments; ++i increments first then returns.",
    "explanationHinglish": "i++ purani value dekar badhata hai, aur ++i pehle badha kar nayi value deta hai.",
    "code": "#include <iostream>\nint main() {\n    int i = 4;\n    std::cout << i++ << \" \" << ++i;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0029",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "26",
      "24",
      "23",
      "25"
    ],
    "answer": "24",
    "explanation": "Left shifting by 2 multiplies by 2^2 = 4.",
    "explanationHinglish": "Left shift `<< 2` number ko 4 se multiply kar deta hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (6 << 2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0030",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "36",
      "37",
      "38",
      "35"
    ],
    "answer": "36",
    "explanation": "Left shifting by 2 multiplies by 2^2 = 4.",
    "explanationHinglish": "Left shift `<< 2` number ko 4 se multiply kar deta hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (9 << 2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0031",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "10",
      "9",
      "8"
    ],
    "answer": "8",
    "explanation": "Left shifting by 2 multiplies by 2^2 = 4.",
    "explanationHinglish": "Left shift `<< 2` number ko 4 se multiply kar deta hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (2 << 2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-operators-0032",
    "topic": "operators",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "34",
      "31",
      "32",
      "33"
    ],
    "answer": "32",
    "explanation": "Left shifting by 2 multiplies by 2^2 = 4.",
    "explanationHinglish": "Left shift `<< 2` number ko 4 se multiply kar deta hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (8 << 2);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0033",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "35",
      "34",
      "33",
      "36"
    ],
    "answer": "34",
    "explanation": "Missing `break` in case 1 falls through into case 2.",
    "explanationHinglish": "`break` nahi hone par case 1 ke baad case 2 bhi execute ho jaata hai.",
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch(k) { case 1: std::cout << 3; case 2: std::cout << 4; break; }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0034",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "72",
      "73",
      "74",
      "71"
    ],
    "answer": "72",
    "explanation": "Missing `break` in case 1 falls through into case 2.",
    "explanationHinglish": "`break` nahi hone par case 1 ke baad case 2 bhi execute ho jaata hai.",
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch(k) { case 1: std::cout << 7; case 2: std::cout << 2; break; }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0035",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "58",
      "55",
      "57",
      "56"
    ],
    "answer": "56",
    "explanation": "Missing `break` in case 1 falls through into case 2.",
    "explanationHinglish": "`break` nahi hone par case 1 ke baad case 2 bhi execute ho jaata hai.",
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch(k) { case 1: std::cout << 5; case 2: std::cout << 6; break; }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0036",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "50",
      "49",
      "48",
      "47"
    ],
    "answer": "48",
    "explanation": "Missing `break` in case 1 falls through into case 2.",
    "explanationHinglish": "`break` nahi hone par case 1 ke baad case 2 bhi execute ho jaata hai.",
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch(k) { case 1: std::cout << 4; case 2: std::cout << 8; break; }\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0037",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "Ternary `? :` returns whichever branch matches.",
    "explanationHinglish": "Condition true ho toh `?` ke baad wala, warna `:` ke baad wala print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (6 > 3 ? 6 : 3);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0038",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Ternary `? :` returns whichever branch matches.",
    "explanationHinglish": "Condition true ho toh `?` ke baad wala, warna `:` ke baad wala print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (9 > 5 ? 9 : 5);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0039",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Ternary `? :` returns whichever branch matches.",
    "explanationHinglish": "Condition true ho toh `?` ke baad wala, warna `:` ke baad wala print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (2 > 7 ? 2 : 7);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-conditions-0040",
    "topic": "conditions",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Ternary `? :` returns whichever branch matches.",
    "explanationHinglish": "Condition true ho toh `?` ke baad wala, warna `:` ke baad wala print hota hai.",
    "code": "#include <iostream>\nint main() {\n    std::cout << (8 > 4 ? 8 : 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0041",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "Loop sums odd values 1, 3, 5... up to x.",
    "explanationHinglish": "Step `i += 2` sirf odd numbers ko 1 se x tak add karta hai.",
    "code": "#include <iostream>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 3; i += 2) s += i;\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0042",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "16",
      "15",
      "17",
      "18"
    ],
    "answer": "16",
    "explanation": "Loop sums odd values 1, 3, 5... up to x.",
    "explanationHinglish": "Step `i += 2` sirf odd numbers ko 1 se x tak add karta hai.",
    "code": "#include <iostream>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 7; i += 2) s += i;\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0043",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "Loop sums odd values 1, 3, 5... up to x.",
    "explanationHinglish": "Step `i += 2` sirf odd numbers ko 1 se x tak add karta hai.",
    "code": "#include <iostream>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 5; i += 2) s += i;\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0044",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "Loop sums odd values 1, 3, 5... up to x.",
    "explanationHinglish": "Step `i += 2` sirf odd numbers ko 1 se x tak add karta hai.",
    "code": "#include <iostream>\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 4; i += 2) s += i;\n    std::cout << s;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0045",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "do-while always executes the body at least once before testing false.",
    "explanationHinglish": "do-while condition false hone par bhi kam se kam ek baar zaroor chalta hai.",
    "code": "#include <iostream>\nint main() {\n    int c = 6;\n    do { c += 3; } while (false);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0046",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "do-while always executes the body at least once before testing false.",
    "explanationHinglish": "do-while condition false hone par bhi kam se kam ek baar zaroor chalta hai.",
    "code": "#include <iostream>\nint main() {\n    int c = 9;\n    do { c += 5; } while (false);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0047",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "do-while always executes the body at least once before testing false.",
    "explanationHinglish": "do-while condition false hone par bhi kam se kam ek baar zaroor chalta hai.",
    "code": "#include <iostream>\nint main() {\n    int c = 2;\n    do { c += 7; } while (false);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-loops-0048",
    "topic": "loops",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "do-while always executes the body at least once before testing false.",
    "explanationHinglish": "do-while condition false hone par bhi kam se kam ek baar zaroor chalta hai.",
    "code": "#include <iostream>\nint main() {\n    int c = 8;\n    do { c += 4; } while (false);\n    std::cout << c;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0049",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0 4",
      "4 0",
      "Error",
      "4 00"
    ],
    "answer": "4 0",
    "explanation": "Unspecified elements in braced array initialization become 0.",
    "explanationHinglish": "Bache hue array elements automatic 0 se initialize ho jaate hain.",
    "code": "#include <iostream>\nint main() {\n    int a[4] = {3, 4};\n    std::cout << a[1] << \" \" << a[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0050",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2 0",
      "Error",
      "0 2",
      "2 00"
    ],
    "answer": "2 0",
    "explanation": "Unspecified elements in braced array initialization become 0.",
    "explanationHinglish": "Bache hue array elements automatic 0 se initialize ho jaate hain.",
    "code": "#include <iostream>\nint main() {\n    int a[4] = {7, 2};\n    std::cout << a[1] << \" \" << a[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0051",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "6 00",
      "0 6",
      "6 0"
    ],
    "answer": "6 0",
    "explanation": "Unspecified elements in braced array initialization become 0.",
    "explanationHinglish": "Bache hue array elements automatic 0 se initialize ho jaate hain.",
    "code": "#include <iostream>\nint main() {\n    int a[4] = {5, 6};\n    std::cout << a[1] << \" \" << a[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0052",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0 8",
      "8 00",
      "8 0",
      "Error"
    ],
    "answer": "8 0",
    "explanation": "Unspecified elements in braced array initialization become 0.",
    "explanationHinglish": "Bache hue array elements automatic 0 se initialize ho jaate hain.",
    "code": "#include <iostream>\nint main() {\n    int a[4] = {4, 8};\n    std::cout << a[1] << \" \" << a[3];\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0053",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "sizeof(a) / sizeof(a[0]) yields element count.",
    "explanationHinglish": "Total bytes ko ek element ke bytes se divide karne par array length milti hai.",
    "code": "#include <iostream>\nint main() {\n    int a[] = {6, 3, 9, 10};\n    std::cout << sizeof(a) / sizeof(a[0]);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0054",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "6",
      "5",
      "3"
    ],
    "answer": "4",
    "explanation": "sizeof(a) / sizeof(a[0]) yields element count.",
    "explanationHinglish": "Total bytes ko ek element ke bytes se divide karne par array length milti hai.",
    "code": "#include <iostream>\nint main() {\n    int a[] = {9, 5, 9, 10};\n    std::cout << sizeof(a) / sizeof(a[0]);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0055",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "sizeof(a) / sizeof(a[0]) yields element count.",
    "explanationHinglish": "Total bytes ko ek element ke bytes se divide karne par array length milti hai.",
    "code": "#include <iostream>\nint main() {\n    int a[] = {2, 7, 9, 10};\n    std::cout << sizeof(a) / sizeof(a[0]);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-arrays-0056",
    "topic": "arrays",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "sizeof(a) / sizeof(a[0]) yields element count.",
    "explanationHinglish": "Total bytes ko ek element ke bytes se divide karne par array length milti hai.",
    "code": "#include <iostream>\nint main() {\n    int a[] = {8, 4, 9, 10};\n    std::cout << sizeof(a) / sizeof(a[0]);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0057",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "CODE",
      "code",
      "code0",
      "edoc"
    ],
    "answer": "code",
    "explanation": "In C++, substr(pos, count) takes length as 2nd argument.",
    "explanationHinglish": "C++ ke `substr(pos, len)` me doosra argument character count hota hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"codequest\";\n    std::cout << s.substr(0, 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0058",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "odeq",
      "ODEQ",
      "odeq0",
      "qedo"
    ],
    "answer": "odeq",
    "explanation": "In C++, substr(pos, count) takes length as 2nd argument.",
    "explanationHinglish": "C++ ke `substr(pos, len)` me doosra argument character count hota hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"codequest\";\n    std::cout << s.substr(1, 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0059",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "uqed",
      "dequ0",
      "DEQU",
      "dequ"
    ],
    "answer": "dequ",
    "explanation": "In C++, substr(pos, count) takes length as 2nd argument.",
    "explanationHinglish": "C++ ke `substr(pos, len)` me doosra argument character count hota hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"codequest\";\n    std::cout << s.substr(2, 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0060",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "odeq0",
      "qedo",
      "odeq",
      "ODEQ"
    ],
    "answer": "odeq",
    "explanation": "In C++, substr(pos, count) takes length as 2nd argument.",
    "explanationHinglish": "C++ ke `substr(pos, len)` me doosra argument character count hota hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"codequest\";\n    std::cout << s.substr(1, 4);\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0061",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "BAT6",
      "bat6",
      "bat60",
      "6tab"
    ],
    "answer": "bat6",
    "explanation": "std::string characters are mutable via s[i].",
    "explanationHinglish": "std::string mutable hoti hai isliye `s[0]` direct change ho sakta hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"hat\";\n    s[0] = 'b';\n    std::cout << s << 6;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0062",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "bat9",
      "bat90",
      "9tab",
      "BAT9"
    ],
    "answer": "bat9",
    "explanation": "std::string characters are mutable via s[i].",
    "explanationHinglish": "std::string mutable hoti hai isliye `s[0]` direct change ho sakta hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"hat\";\n    s[0] = 'b';\n    std::cout << s << 9;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0063",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "BAT2",
      "bat20",
      "2tab",
      "bat2"
    ],
    "answer": "bat2",
    "explanation": "std::string characters are mutable via s[i].",
    "explanationHinglish": "std::string mutable hoti hai isliye `s[0]` direct change ho sakta hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"hat\";\n    s[0] = 'b';\n    std::cout << s << 2;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-strings-0064",
    "topic": "strings",
    "language": "cpp",
    "difficulty": "easy",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8tab",
      "BAT8",
      "bat8",
      "bat80"
    ],
    "answer": "bat8",
    "explanation": "std::string characters are mutable via s[i].",
    "explanationHinglish": "std::string mutable hoti hai isliye `s[0]` direct change ho sakta hai.",
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"hat\";\n    s[0] = 'b';\n    std::cout << s << 8;\n    return 0;\n}"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0065",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Pass-by-value modifies only a local copy inside bump.",
    "explanationHinglish": "Pass-by-value sirf function ki copy badalta hai, main ka `n` same rehta hai.",
    "code": "#include <iostream>\nvoid bump(int k) { k += 4; }\nint main() { int n = 3; bump(n); std::cout << n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0066",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "Pass-by-value modifies only a local copy inside bump.",
    "explanationHinglish": "Pass-by-value sirf function ki copy badalta hai, main ka `n` same rehta hai.",
    "code": "#include <iostream>\nvoid bump(int k) { k += 2; }\nint main() { int n = 7; bump(n); std::cout << n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0067",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "Pass-by-value modifies only a local copy inside bump.",
    "explanationHinglish": "Pass-by-value sirf function ki copy badalta hai, main ka `n` same rehta hai.",
    "code": "#include <iostream>\nvoid bump(int k) { k += 6; }\nint main() { int n = 5; bump(n); std::cout << n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0068",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "Pass-by-value modifies only a local copy inside bump.",
    "explanationHinglish": "Pass-by-value sirf function ki copy badalta hai, main ka `n` same rehta hai.",
    "code": "#include <iostream>\nvoid bump(int k) { k += 8; }\nint main() { int n = 4; bump(n); std::cout << n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0069",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7 80",
      "7 8",
      "Error",
      "8 7"
    ],
    "answer": "7 8",
    "explanation": "static local retains its value across function calls.",
    "explanationHinglish": "static variable function khatam hone par destroy nahi hota aur value yaad rakhta hai.",
    "code": "#include <iostream>\nint step() { static int c = 6; return ++c; }\nint main() { std::cout << step() << \" \" << step(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0070",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10 11",
      "10 110",
      "Error",
      "11 01"
    ],
    "answer": "10 11",
    "explanation": "static local retains its value across function calls.",
    "explanationHinglish": "static variable function khatam hone par destroy nahi hota aur value yaad rakhta hai.",
    "code": "#include <iostream>\nint step() { static int c = 9; return ++c; }\nint main() { std::cout << step() << \" \" << step(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0071",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 3",
      "Error",
      "3 40",
      "3 4"
    ],
    "answer": "3 4",
    "explanation": "static local retains its value across function calls.",
    "explanationHinglish": "static variable function khatam hone par destroy nahi hota aur value yaad rakhta hai.",
    "code": "#include <iostream>\nint step() { static int c = 2; return ++c; }\nint main() { std::cout << step() << \" \" << step(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-functions-0072",
    "topic": "functions",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9 100",
      "Error",
      "9 10",
      "01 9"
    ],
    "answer": "9 10",
    "explanation": "static local retains its value across function calls.",
    "explanationHinglish": "static variable function khatam hone par destroy nahi hota aur value yaad rakhta hai.",
    "code": "#include <iostream>\nint step() { static int c = 8; return ++c; }\nint main() { std::cout << step() << \" \" << step(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0073",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "r aliases a directly, so r += y updates a.",
    "explanationHinglish": "Reference variable asal variable ka hi doosra naam hota hai.",
    "code": "#include <iostream>\nint main() { int a = 3; int& r = a; r += 4; std::cout << a; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0074",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "r aliases a directly, so r += y updates a.",
    "explanationHinglish": "Reference variable asal variable ka hi doosra naam hota hai.",
    "code": "#include <iostream>\nint main() { int a = 7; int& r = a; r += 2; std::cout << a; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0075",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "r aliases a directly, so r += y updates a.",
    "explanationHinglish": "Reference variable asal variable ka hi doosra naam hota hai.",
    "code": "#include <iostream>\nint main() { int a = 5; int& r = a; r += 6; std::cout << a; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0076",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "r aliases a directly, so r += y updates a.",
    "explanationHinglish": "Reference variable asal variable ka hi doosra naam hota hai.",
    "code": "#include <iostream>\nint main() { int a = 4; int& r = a; r += 8; std::cout << a; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0077",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3 60",
      "3 6",
      "6 3",
      "Error"
    ],
    "answer": "3 6",
    "explanation": "Reference parameters allow in-place mutation of caller arguments.",
    "explanationHinglish": "`int&` parameters caller ke original variables ko seedha swap kar dete hain.",
    "code": "#include <iostream>\nvoid sw(int& a, int& b) { int t=a; a=b; b=t; }\nint main() { int x=6, y=3; sw(x,y); std::cout << x << \" \" << y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0078",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5 9",
      "Error",
      "9 5",
      "5 90"
    ],
    "answer": "5 9",
    "explanation": "Reference parameters allow in-place mutation of caller arguments.",
    "explanationHinglish": "`int&` parameters caller ke original variables ko seedha swap kar dete hain.",
    "code": "#include <iostream>\nvoid sw(int& a, int& b) { int t=a; a=b; b=t; }\nint main() { int x=9, y=5; sw(x,y); std::cout << x << \" \" << y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0079",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2 7",
      "7 20",
      "Error",
      "7 2"
    ],
    "answer": "7 2",
    "explanation": "Reference parameters allow in-place mutation of caller arguments.",
    "explanationHinglish": "`int&` parameters caller ke original variables ko seedha swap kar dete hain.",
    "code": "#include <iostream>\nvoid sw(int& a, int& b) { int t=a; a=b; b=t; }\nint main() { int x=2, y=7; sw(x,y); std::cout << x << \" \" << y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-references-0080",
    "topic": "references",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "8 4",
      "4 8",
      "4 80"
    ],
    "answer": "4 8",
    "explanation": "Reference parameters allow in-place mutation of caller arguments.",
    "explanationHinglish": "`int&` parameters caller ke original variables ko seedha swap kar dete hain.",
    "code": "#include <iostream>\nvoid sw(int& a, int& b) { int t=a; a=b; b=t; }\nint main() { int x=8, y=4; sw(x,y); std::cout << x << \" \" << y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0081",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Dereferencing *p accesses v's memory location directly.",
    "explanationHinglish": "`*p` se pointer jis address par point kar raha hai wahan ki value edit hoti hai.",
    "code": "#include <iostream>\nint main() { int v = 3; int* p = &v; *p += 4; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0082",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Dereferencing *p accesses v's memory location directly.",
    "explanationHinglish": "`*p` se pointer jis address par point kar raha hai wahan ki value edit hoti hai.",
    "code": "#include <iostream>\nint main() { int v = 7; int* p = &v; *p += 2; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0083",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "Dereferencing *p accesses v's memory location directly.",
    "explanationHinglish": "`*p` se pointer jis address par point kar raha hai wahan ki value edit hoti hai.",
    "code": "#include <iostream>\nint main() { int v = 5; int* p = &v; *p += 6; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0084",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Dereferencing *p accesses v's memory location directly.",
    "explanationHinglish": "`*p` se pointer jis address par point kar raha hai wahan ki value edit hoti hai.",
    "code": "#include <iostream>\nint main() { int v = 4; int* p = &v; *p += 8; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0085",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "101",
      "99",
      "100",
      "98"
    ],
    "answer": "99",
    "explanation": "p + 2 advances by 2 integers to a[2].",
    "explanationHinglish": "Pointer arithmetic automatic element size ke hisab se aage badhti hai.",
    "code": "#include <iostream>\nint main() { int a[3] = {6, 3, 99}; int* p = a; std::cout << *(p + 2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0086",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "99",
      "100",
      "98",
      "101"
    ],
    "answer": "99",
    "explanation": "p + 2 advances by 2 integers to a[2].",
    "explanationHinglish": "Pointer arithmetic automatic element size ke hisab se aage badhti hai.",
    "code": "#include <iostream>\nint main() { int a[3] = {9, 5, 99}; int* p = a; std::cout << *(p + 2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0087",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "100",
      "98",
      "101",
      "99"
    ],
    "answer": "99",
    "explanation": "p + 2 advances by 2 integers to a[2].",
    "explanationHinglish": "Pointer arithmetic automatic element size ke hisab se aage badhti hai.",
    "code": "#include <iostream>\nint main() { int a[3] = {2, 7, 99}; int* p = a; std::cout << *(p + 2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-pointers-0088",
    "topic": "pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "98",
      "101",
      "99",
      "100"
    ],
    "answer": "99",
    "explanation": "p + 2 advances by 2 integers to a[2].",
    "explanationHinglish": "Pointer arithmetic automatic element size ke hisab se aage badhti hai.",
    "code": "#include <iostream>\nint main() { int a[3] = {8, 4, 99}; int* p = a; std::cout << *(p + 2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0089",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "12",
      "13",
      "11"
    ],
    "answer": "12",
    "explanation": "Brace init fills public struct fields in order.",
    "explanationHinglish": "Brace initialization fields ko order ke hisab se values assign karta hai.",
    "code": "#include <iostream>\nstruct P { int x, y; };\nint main() { P p{3, 4}; std::cout << p.x * p.y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0090",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "Brace init fills public struct fields in order.",
    "explanationHinglish": "Brace initialization fields ko order ke hisab se values assign karta hai.",
    "code": "#include <iostream>\nstruct P { int x, y; };\nint main() { P p{7, 2}; std::cout << p.x * p.y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0091",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "32",
      "31",
      "29",
      "30"
    ],
    "answer": "30",
    "explanation": "Brace init fills public struct fields in order.",
    "explanationHinglish": "Brace initialization fields ko order ke hisab se values assign karta hai.",
    "code": "#include <iostream>\nstruct P { int x, y; };\nint main() { P p{5, 6}; std::cout << p.x * p.y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0092",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "34",
      "31",
      "32",
      "33"
    ],
    "answer": "32",
    "explanation": "Brace init fills public struct fields in order.",
    "explanationHinglish": "Brace initialization fields ko order ke hisab se values assign karta hai.",
    "code": "#include <iostream>\nstruct P { int x, y; };\nint main() { P p{4, 8}; std::cout << p.x * p.y; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0093",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "20",
      "18",
      "19",
      "17"
    ],
    "answer": "18",
    "explanation": "C++ structs support member methods just like classes.",
    "explanationHinglish": "C++ me struct ke andar bhi member functions likh sakte hain.",
    "code": "#include <iostream>\nstruct Box { int w, h; int area() const { return w*h; } };\nint main() { Box b{6, 3}; std::cout << b.area(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0094",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "45",
      "46",
      "47",
      "44"
    ],
    "answer": "45",
    "explanation": "C++ structs support member methods just like classes.",
    "explanationHinglish": "C++ me struct ke andar bhi member functions likh sakte hain.",
    "code": "#include <iostream>\nstruct Box { int w, h; int area() const { return w*h; } };\nint main() { Box b{9, 5}; std::cout << b.area(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0095",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "16",
      "13",
      "15",
      "14"
    ],
    "answer": "14",
    "explanation": "C++ structs support member methods just like classes.",
    "explanationHinglish": "C++ me struct ke andar bhi member functions likh sakte hain.",
    "code": "#include <iostream>\nstruct Box { int w, h; int area() const { return w*h; } };\nint main() { Box b{2, 7}; std::cout << b.area(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-structs-0096",
    "topic": "structs",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "34",
      "31",
      "32",
      "33"
    ],
    "answer": "32",
    "explanation": "C++ structs support member methods just like classes.",
    "explanationHinglish": "C++ me struct ke andar bhi member functions likh sakte hain.",
    "code": "#include <iostream>\nstruct Box { int w, h; int area() const { return w*h; } };\nint main() { Box b{8, 4}; std::cout << b.area(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0097",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Member initializer list constructs fields before body runs.",
    "explanationHinglish": "Initializer list `: v(...)` constructor body se pehle field set kar deti hai.",
    "code": "#include <iostream>\nclass C { int v; public: C(int k) : v(k + 4) {} int get() const { return v; } };\nint main() { C c(3); std::cout << c.get(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0098",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Member initializer list constructs fields before body runs.",
    "explanationHinglish": "Initializer list `: v(...)` constructor body se pehle field set kar deti hai.",
    "code": "#include <iostream>\nclass C { int v; public: C(int k) : v(k + 2) {} int get() const { return v; } };\nint main() { C c(7); std::cout << c.get(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0099",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "Member initializer list constructs fields before body runs.",
    "explanationHinglish": "Initializer list `: v(...)` constructor body se pehle field set kar deti hai.",
    "code": "#include <iostream>\nclass C { int v; public: C(int k) : v(k + 6) {} int get() const { return v; } };\nint main() { C c(5); std::cout << c.get(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0100",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Member initializer list constructs fields before body runs.",
    "explanationHinglish": "Initializer list `: v(...)` constructor body se pehle field set kar deti hai.",
    "code": "#include <iostream>\nclass C { int v; public: C(int k) : v(k + 8) {} int get() const { return v; } };\nint main() { C c(4); std::cout << c.get(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0101",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "Static member n is shared across all instances of A.",
    "explanationHinglish": "Static member saare objects ke beech shared rehta hai.",
    "code": "#include <iostream>\nstruct A { static inline int n = 6; A() { n++; } };\nint main() { A a, b; std::cout << A::n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0102",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "10",
      "12",
      "13"
    ],
    "answer": "11",
    "explanation": "Static member n is shared across all instances of A.",
    "explanationHinglish": "Static member saare objects ke beech shared rehta hai.",
    "code": "#include <iostream>\nstruct A { static inline int n = 9; A() { n++; } };\nint main() { A a, b; std::cout << A::n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0103",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "Static member n is shared across all instances of A.",
    "explanationHinglish": "Static member saare objects ke beech shared rehta hai.",
    "code": "#include <iostream>\nstruct A { static inline int n = 2; A() { n++; } };\nint main() { A a, b; std::cout << A::n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-classes-0104",
    "topic": "classes",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "9",
      "10",
      "12"
    ],
    "answer": "10",
    "explanation": "Static member n is shared across all instances of A.",
    "explanationHinglish": "Static member saare objects ke beech shared rehta hai.",
    "code": "#include <iostream>\nstruct A { static inline int n = 8; A() { n++; } };\nint main() { A a, b; std::cout << A::n; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0105",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "push_back adds 50 and pop_back removes it, leaving y as back().",
    "explanationHinglish": "50 push hokar pop ho gaya, isliye aakhri element `y` bachta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v{3, 4}; v.push_back(50); v.pop_back(); std::cout << v.back(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0106",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "push_back adds 50 and pop_back removes it, leaving y as back().",
    "explanationHinglish": "50 push hokar pop ho gaya, isliye aakhri element `y` bachta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v{7, 2}; v.push_back(50); v.pop_back(); std::cout << v.back(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0107",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "push_back adds 50 and pop_back removes it, leaving y as back().",
    "explanationHinglish": "50 push hokar pop ho gaya, isliye aakhri element `y` bachta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v{5, 6}; v.push_back(50); v.pop_back(); std::cout << v.back(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0108",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "push_back adds 50 and pop_back removes it, leaving y as back().",
    "explanationHinglish": "50 push hokar pop ho gaya, isliye aakhri element `y` bachta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v{4, 8}; v.push_back(50); v.pop_back(); std::cout << v.back(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0109",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "4 6",
      "6 4",
      "4 60"
    ],
    "answer": "4 6",
    "explanation": "vector(4, x) creates 4 elements all initialized to x.",
    "explanationHinglish": "`vector<int>(n, val)` n size ka vector bana kar har slot me val bhar deta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v(4, 6); std::cout << v.size() << \" \" << v[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0110",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 9",
      "9 4",
      "Error",
      "4 90"
    ],
    "answer": "4 9",
    "explanation": "vector(4, x) creates 4 elements all initialized to x.",
    "explanationHinglish": "`vector<int>(n, val)` n size ka vector bana kar har slot me val bhar deta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v(4, 9); std::cout << v.size() << \" \" << v[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0111",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 20",
      "Error",
      "2 4",
      "4 2"
    ],
    "answer": "4 2",
    "explanation": "vector(4, x) creates 4 elements all initialized to x.",
    "explanationHinglish": "`vector<int>(n, val)` n size ka vector bana kar har slot me val bhar deta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v(4, 2); std::cout << v.size() << \" \" << v[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-vectors-0112",
    "topic": "vectors",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "8 4",
      "4 8",
      "4 80"
    ],
    "answer": "4 8",
    "explanation": "vector(4, x) creates 4 elements all initialized to x.",
    "explanationHinglish": "`vector<int>(n, val)` n size ka vector bana kar har slot me val bhar deta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v(4, 8); std::cout << v.size() << \" \" << v[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0113",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "istringstream parses tokens identically to cin.",
    "explanationHinglish": "istringstream `cin` ki tarah string se numbers extract karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"3 4\"); int a, b; ss >> a >> b; std::cout << a + b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0114",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "istringstream parses tokens identically to cin.",
    "explanationHinglish": "istringstream `cin` ki tarah string se numbers extract karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"7 2\"); int a, b; ss >> a >> b; std::cout << a + b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0115",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "istringstream parses tokens identically to cin.",
    "explanationHinglish": "istringstream `cin` ki tarah string se numbers extract karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"5 6\"); int a, b; ss >> a >> b; std::cout << a + b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0116",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "istringstream parses tokens identically to cin.",
    "explanationHinglish": "istringstream `cin` ki tarah string se numbers extract karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"4 8\"); int a, b; ss >> a >> b; std::cout << a + b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0117",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "Custom delimiter `,` splits stream into 3 tokens.",
    "explanationHinglish": "getline ka 3rd argument `,` comma-separated tokens count karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"6,3,9\"); std::string t; int c=0; while(std::getline(ss,t,',')) c++; std::cout << c; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0118",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "answer": "3",
    "explanation": "Custom delimiter `,` splits stream into 3 tokens.",
    "explanationHinglish": "getline ka 3rd argument `,` comma-separated tokens count karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"9,5,9\"); std::string t; int c=0; while(std::getline(ss,t,',')) c++; std::cout << c; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0119",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "answer": "3",
    "explanation": "Custom delimiter `,` splits stream into 3 tokens.",
    "explanationHinglish": "getline ka 3rd argument `,` comma-separated tokens count karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"2,7,9\"); std::string t; int c=0; while(std::getline(ss,t,',')) c++; std::cout << c; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-files-0120",
    "topic": "files",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Custom delimiter `,` splits stream into 3 tokens.",
    "explanationHinglish": "getline ka 3rd argument `,` comma-separated tokens count karta hai.",
    "code": "#include <iostream>\n#include <sstream>\nint main() { std::istringstream ss(\"8,4,9\"); std::string t; int c=0; while(std::getline(ss,t,',')) c++; std::cout << c; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0121",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "virtual + override dispatches dynamically to B::f().",
    "explanationHinglish": "virtual keyword runtime par derived class ka override method call karta hai.",
    "code": "#include <iostream>\nstruct A { virtual int f() { return 3; } };\nstruct B : A { int f() override { return 4; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0122",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "virtual + override dispatches dynamically to B::f().",
    "explanationHinglish": "virtual keyword runtime par derived class ka override method call karta hai.",
    "code": "#include <iostream>\nstruct A { virtual int f() { return 7; } };\nstruct B : A { int f() override { return 2; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0123",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "virtual + override dispatches dynamically to B::f().",
    "explanationHinglish": "virtual keyword runtime par derived class ka override method call karta hai.",
    "code": "#include <iostream>\nstruct A { virtual int f() { return 5; } };\nstruct B : A { int f() override { return 6; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0124",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "virtual + override dispatches dynamically to B::f().",
    "explanationHinglish": "virtual keyword runtime par derived class ka override method call karta hai.",
    "code": "#include <iostream>\nstruct A { virtual int f() { return 4; } };\nstruct B : A { int f() override { return 8; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0125",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "Without virtual, C++ uses static type A& and calls A::f().",
    "explanationHinglish": "virtual nahi hone par reference ke static type `A&` ka method call hota hai.",
    "code": "#include <iostream>\nstruct A { int f() { return 6; } };\nstruct B : A { int f() { return 3; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0126",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Without virtual, C++ uses static type A& and calls A::f().",
    "explanationHinglish": "virtual nahi hone par reference ke static type `A&` ka method call hota hai.",
    "code": "#include <iostream>\nstruct A { int f() { return 9; } };\nstruct B : A { int f() { return 5; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0127",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Without virtual, C++ uses static type A& and calls A::f().",
    "explanationHinglish": "virtual nahi hone par reference ke static type `A&` ka method call hota hai.",
    "code": "#include <iostream>\nstruct A { int f() { return 2; } };\nstruct B : A { int f() { return 7; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-oop-0128",
    "topic": "oop",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Without virtual, C++ uses static type A& and calls A::f().",
    "explanationHinglish": "virtual nahi hone par reference ke static type `A&` ka method call hota hai.",
    "code": "#include <iostream>\nstruct A { int f() { return 8; } };\nstruct B : A { int f() { return 4; } };\nint main() { B b; A& r = b; std::cout << r.f(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0129",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Template deduces T=int automatically.",
    "explanationHinglish": "Compiler arguments dekh kar T ka type khud deduce kar leta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T addT(T a, T b){ return a+b; }\nint main() { std::cout << addT(3, 4); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0130",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Template deduces T=int automatically.",
    "explanationHinglish": "Compiler arguments dekh kar T ka type khud deduce kar leta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T addT(T a, T b){ return a+b; }\nint main() { std::cout << addT(7, 2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0131",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "Template deduces T=int automatically.",
    "explanationHinglish": "Compiler arguments dekh kar T ka type khud deduce kar leta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T addT(T a, T b){ return a+b; }\nint main() { std::cout << addT(5, 6); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0132",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Template deduces T=int automatically.",
    "explanationHinglish": "Compiler arguments dekh kar T ka type khud deduce kar leta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T addT(T a, T b){ return a+b; }\nint main() { std::cout << addT(4, 8); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0133",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "Works identically across any type supporting `>`.",
    "explanationHinglish": "Template ek baar likhne par sab comparable types par kaam karta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T mxT(T a, T b){ return a>b?a:b; }\nint main() { std::cout << mxT(6, 3); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0134",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Works identically across any type supporting `>`.",
    "explanationHinglish": "Template ek baar likhne par sab comparable types par kaam karta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T mxT(T a, T b){ return a>b?a:b; }\nint main() { std::cout << mxT(9, 5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0135",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Works identically across any type supporting `>`.",
    "explanationHinglish": "Template ek baar likhne par sab comparable types par kaam karta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T mxT(T a, T b){ return a>b?a:b; }\nint main() { std::cout << mxT(2, 7); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-templates-0136",
    "topic": "templates",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Works identically across any type supporting `>`.",
    "explanationHinglish": "Template ek baar likhne par sab comparable types par kaam karta hai.",
    "code": "#include <iostream>\ntemplate<typename T> T mxT(T a, T b){ return a>b?a:b; }\nint main() { std::cout << mxT(8, 4); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0137",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "std::set discards duplicate keys automatically.",
    "explanationHinglish": "std::set sirf unique elements store karta hai.",
    "code": "#include <iostream>\n#include <set>\nint main() { std::set<int> s{3, 4, 3}; std::cout << s.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0138",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "std::set discards duplicate keys automatically.",
    "explanationHinglish": "std::set sirf unique elements store karta hai.",
    "code": "#include <iostream>\n#include <set>\nint main() { std::set<int> s{7, 2, 7}; std::cout << s.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0139",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "std::set discards duplicate keys automatically.",
    "explanationHinglish": "std::set sirf unique elements store karta hai.",
    "code": "#include <iostream>\n#include <set>\nint main() { std::set<int> s{5, 6, 5}; std::cout << s.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0140",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "std::set discards duplicate keys automatically.",
    "explanationHinglish": "std::set sirf unique elements store karta hai.",
    "code": "#include <iostream>\n#include <set>\nint main() { std::set<int> s{4, 8, 4}; std::cout << s.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0141",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "Error",
      "3 0",
      "0 3",
      "3 00"
    ],
    "answer": "3 0",
    "explanation": "Accessing missing key via m[k] inserts default 0.",
    "explanationHinglish": "`map` me missing key access karne par woh default 0 value insert kar deta hai.",
    "code": "#include <iostream>\n#include <map>\nint main() { std::map<int,int> m; m[6] = 3; std::cout << m[6] << \" \" << m[999]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0142",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5 0",
      "0 5",
      "5 00",
      "Error"
    ],
    "answer": "5 0",
    "explanation": "Accessing missing key via m[k] inserts default 0.",
    "explanationHinglish": "`map` me missing key access karne par woh default 0 value insert kar deta hai.",
    "code": "#include <iostream>\n#include <map>\nint main() { std::map<int,int> m; m[9] = 5; std::cout << m[9] << \" \" << m[999]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0143",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7 00",
      "0 7",
      "Error",
      "7 0"
    ],
    "answer": "7 0",
    "explanation": "Accessing missing key via m[k] inserts default 0.",
    "explanationHinglish": "`map` me missing key access karne par woh default 0 value insert kar deta hai.",
    "code": "#include <iostream>\n#include <map>\nint main() { std::map<int,int> m; m[2] = 7; std::cout << m[2] << \" \" << m[999]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stl-0144",
    "topic": "stl",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 00",
      "0 4",
      "4 0",
      "Error"
    ],
    "answer": "4 0",
    "explanation": "Accessing missing key via m[k] inserts default 0.",
    "explanationHinglish": "`map` me missing key access karne par woh default 0 value insert kar deta hai.",
    "code": "#include <iostream>\n#include <map>\nint main() { std::map<int,int> m; m[8] = 4; std::cout << m[8] << \" \" << m[999]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0145",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Destructor ~S runs deterministically at closing brace `}`.",
    "explanationHinglish": "Scope khatam hote hi destructor `~S()` automatic chal jaata hai.",
    "code": "#include <iostream>\nstruct S { int& r; S(int& x):r(x){} ~S(){ r += 4; } };\nint main() { int v = 3; { S s(v); } std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0146",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Destructor ~S runs deterministically at closing brace `}`.",
    "explanationHinglish": "Scope khatam hote hi destructor `~S()` automatic chal jaata hai.",
    "code": "#include <iostream>\nstruct S { int& r; S(int& x):r(x){} ~S(){ r += 2; } };\nint main() { int v = 7; { S s(v); } std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0147",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "Destructor ~S runs deterministically at closing brace `}`.",
    "explanationHinglish": "Scope khatam hote hi destructor `~S()` automatic chal jaata hai.",
    "code": "#include <iostream>\nstruct S { int& r; S(int& x):r(x){} ~S(){ r += 6; } };\nint main() { int v = 5; { S s(v); } std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0148",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Destructor ~S runs deterministically at closing brace `}`.",
    "explanationHinglish": "Scope khatam hote hi destructor `~S()` automatic chal jaata hai.",
    "code": "#include <iostream>\nstruct S { int& r; S(int& x):r(x){} ~S(){ r += 8; } };\nint main() { int v = 4; { S s(v); } std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0149",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "std::vector manages dynamic heap memory automatically via RAII.",
    "explanationHinglish": "std::vector heap memory khud allocate aur free karta hai bina leak ke.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> a{6, 3}; std::cout << a[0] + a[1]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0150",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "std::vector manages dynamic heap memory automatically via RAII.",
    "explanationHinglish": "std::vector heap memory khud allocate aur free karta hai bina leak ke.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> a{9, 5}; std::cout << a[0] + a[1]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-memory_management-0151",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "std::vector manages dynamic heap memory automatically via RAII.",
    "explanationHinglish": "std::vector heap memory khud allocate aur free karta hai bina leak ke.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> a{2, 7}; std::cout << a[0] + a[1]; return 0; }"
  }
];

const QUIZ_CHUNK_4: QuizQuestion[] = [
  {
    "id": "qz-code-cpp-vdrill-memory_management-0152",
    "topic": "memory_management",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "std::vector manages dynamic heap memory automatically via RAII.",
    "explanationHinglish": "std::vector heap memory khud allocate aur free karta hai bina leak ke.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> a{8, 4}; std::cout << a[0] + a[1]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0153",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "make_unique owns the heap int exclusively and frees it on exit.",
    "explanationHinglish": "make_unique memory safely manage karta hai aur dereference `*p` se value badalti hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto p = std::make_unique<int>(3); *p += 4; std::cout << *p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0154",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "make_unique owns the heap int exclusively and frees it on exit.",
    "explanationHinglish": "make_unique memory safely manage karta hai aur dereference `*p` se value badalti hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto p = std::make_unique<int>(7); *p += 2; std::cout << *p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0155",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "make_unique owns the heap int exclusively and frees it on exit.",
    "explanationHinglish": "make_unique memory safely manage karta hai aur dereference `*p` se value badalti hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto p = std::make_unique<int>(5); *p += 6; std::cout << *p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0156",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "make_unique owns the heap int exclusively and frees it on exit.",
    "explanationHinglish": "make_unique memory safely manage karta hai aur dereference `*p` se value badalti hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto p = std::make_unique<int>(4); *p += 8; std::cout << *p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0157",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "Copying shared_ptr increments reference count to 2.",
    "explanationHinglish": "shared_ptr copy karne par reference count 1 se badh kar 2 ho jaata hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto a = std::make_shared<int>(6); auto b = a; std::cout << a.use_count(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0158",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Copying shared_ptr increments reference count to 2.",
    "explanationHinglish": "shared_ptr copy karne par reference count 1 se badh kar 2 ho jaata hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto a = std::make_shared<int>(9); auto b = a; std::cout << a.use_count(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0159",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Copying shared_ptr increments reference count to 2.",
    "explanationHinglish": "shared_ptr copy karne par reference count 1 se badh kar 2 ho jaata hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto a = std::make_shared<int>(2); auto b = a; std::cout << a.use_count(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-smart_pointers-0160",
    "topic": "smart_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "Copying shared_ptr increments reference count to 2.",
    "explanationHinglish": "shared_ptr copy karne par reference count 1 se badh kar 2 ho jaata hai.",
    "code": "#include <iostream>\n#include <memory>\nint main() { auto a = std::make_shared<int>(8); auto b = a; std::cout << a.use_count(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0161",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "15",
      "16",
      "14"
    ],
    "answer": "15",
    "explanation": "Base case n<=0 terminates recursion cleanly.",
    "explanationHinglish": "Base case n<=0 par recursion ruk kar sum return karta hai.",
    "code": "#include <iostream>\nint rs(int n){ return n<=0?0:n+rs(n-1); }\nint main() { std::cout << rs(5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0162",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "15",
      "16",
      "14",
      "17"
    ],
    "answer": "15",
    "explanation": "Base case n<=0 terminates recursion cleanly.",
    "explanationHinglish": "Base case n<=0 par recursion ruk kar sum return karta hai.",
    "code": "#include <iostream>\nint rs(int n){ return n<=0?0:n+rs(n-1); }\nint main() { std::cout << rs(5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0163",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "Base case n<=0 terminates recursion cleanly.",
    "explanationHinglish": "Base case n<=0 par recursion ruk kar sum return karta hai.",
    "code": "#include <iostream>\nint rs(int n){ return n<=0?0:n+rs(n-1); }\nint main() { std::cout << rs(3); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0164",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": "3",
    "explanation": "Base case n<=0 terminates recursion cleanly.",
    "explanationHinglish": "Base case n<=0 par recursion ruk kar sum return karta hai.",
    "code": "#include <iostream>\nint rs(int n){ return n<=0?0:n+rs(n-1); }\nint main() { std::cout << rs(2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0165",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "fac(n) multiplies n * fac(n-1) down to base case 1.",
    "explanationHinglish": "Har step `n * fac(n-1)` calculate karta hai jab tak n==1 na ho jaye.",
    "code": "#include <iostream>\nint fac(int n){ return n<=1?1:n*fac(n-1); }\nint main() { std::cout << fac(3); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0166",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "5",
      "8",
      "7"
    ],
    "answer": "6",
    "explanation": "fac(n) multiplies n * fac(n-1) down to base case 1.",
    "explanationHinglish": "Har step `n * fac(n-1)` calculate karta hai jab tak n==1 na ho jaye.",
    "code": "#include <iostream>\nint fac(int n){ return n<=1?1:n*fac(n-1); }\nint main() { std::cout << fac(3); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0167",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "122",
      "121",
      "119",
      "120"
    ],
    "answer": "120",
    "explanation": "fac(n) multiplies n * fac(n-1) down to base case 1.",
    "explanationHinglish": "Har step `n * fac(n-1)` calculate karta hai jab tak n==1 na ho jaye.",
    "code": "#include <iostream>\nint fac(int n){ return n<=1?1:n*fac(n-1); }\nint main() { std::cout << fac(5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-recursion-0168",
    "topic": "recursion",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "121",
      "119",
      "120",
      "122"
    ],
    "answer": "120",
    "explanation": "fac(n) multiplies n * fac(n-1) down to base case 1.",
    "explanationHinglish": "Har step `n * fac(n-1)` calculate karta hai jab tak n==1 na ho jaye.",
    "code": "#include <iostream>\nint fac(int n){ return n<=1?1:n*fac(n-1); }\nint main() { std::cout << fac(5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0169",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "std::sort puts the smallest element at v[0].",
    "explanationHinglish": "Ascending sort ke baad sabse chhota element index 0 par aata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{9, 3, 4}; std::sort(v.begin(), v.end()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0170",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "std::sort puts the smallest element at v[0].",
    "explanationHinglish": "Ascending sort ke baad sabse chhota element index 0 par aata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{9, 7, 2}; std::sort(v.begin(), v.end()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0171",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "std::sort puts the smallest element at v[0].",
    "explanationHinglish": "Ascending sort ke baad sabse chhota element index 0 par aata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{9, 5, 6}; std::sort(v.begin(), v.end()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0172",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "std::sort puts the smallest element at v[0].",
    "explanationHinglish": "Ascending sort ke baad sabse chhota element index 0 par aata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{9, 4, 8}; std::sort(v.begin(), v.end()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0173",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "Reverse iterators rbegin/rend sort descending cleanly.",
    "explanationHinglish": "rbegin() aur rend() use karne par vector descending order me sort ho jaata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{6, 3, 1}; std::sort(v.rbegin(), v.rend()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0174",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Reverse iterators rbegin/rend sort descending cleanly.",
    "explanationHinglish": "rbegin() aur rend() use karne par vector descending order me sort ho jaata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{9, 5, 1}; std::sort(v.rbegin(), v.rend()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0175",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Reverse iterators rbegin/rend sort descending cleanly.",
    "explanationHinglish": "rbegin() aur rend() use karne par vector descending order me sort ho jaata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{2, 7, 1}; std::sort(v.rbegin(), v.rend()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-sorting-0176",
    "topic": "sorting",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Reverse iterators rbegin/rend sort descending cleanly.",
    "explanationHinglish": "rbegin() aur rend() use karne par vector descending order me sort ho jaata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{8, 4, 1}; std::sort(v.rbegin(), v.rend()); std::cout << v[0]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0177",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "0",
      "1",
      "-1"
    ],
    "answer": "0",
    "explanation": "std::binary_search returns true(1) or false(0) in O(log N).",
    "explanationHinglish": "binary_search O(log N) me element present hai ya nahi 1/0 me batata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{2, 5, 9}; std::cout << std::binary_search(v.begin(), v.end(), 7); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0178",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0",
      "1",
      "-1",
      "2"
    ],
    "answer": "0",
    "explanation": "std::binary_search returns true(1) or false(0) in O(log N).",
    "explanationHinglish": "binary_search O(log N) me element present hai ya nahi 1/0 me batata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{2, 5, 9}; std::cout << std::binary_search(v.begin(), v.end(), 7); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0179",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "-1",
      "2",
      "0"
    ],
    "answer": "0",
    "explanation": "std::binary_search returns true(1) or false(0) in O(log N).",
    "explanationHinglish": "binary_search O(log N) me element present hai ya nahi 1/0 me batata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{2, 5, 9}; std::cout << std::binary_search(v.begin(), v.end(), 7); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0180",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": "1",
    "explanation": "std::binary_search returns true(1) or false(0) in O(log N).",
    "explanationHinglish": "binary_search O(log N) me element present hai ya nahi 1/0 me batata hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{2, 5, 9}; std::cout << std::binary_search(v.begin(), v.end(), 5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0181",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "answer": "1",
    "explanation": "lower_bound locates first element >= 4 at index 1.",
    "explanationHinglish": "lower_bound pehla element `>= target` ka iterator deta hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{1, 4, 4, 8}; std::cout << (std::lower_bound(v.begin(), v.end(), 4) - v.begin()); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0182",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "answer": "1",
    "explanation": "lower_bound locates first element >= 4 at index 1.",
    "explanationHinglish": "lower_bound pehla element `>= target` ka iterator deta hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{1, 4, 4, 8}; std::cout << (std::lower_bound(v.begin(), v.end(), 4) - v.begin()); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0183",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": "1",
    "explanation": "lower_bound locates first element >= 4 at index 1.",
    "explanationHinglish": "lower_bound pehla element `>= target` ka iterator deta hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{1, 4, 4, 8}; std::cout << (std::lower_bound(v.begin(), v.end(), 4) - v.begin()); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-searching-0184",
    "topic": "searching",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": "1",
    "explanation": "lower_bound locates first element >= 4 at index 1.",
    "explanationHinglish": "lower_bound pehla element `>= target` ka iterator deta hai.",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{1, 4, 4, 8}; std::cout << (std::lower_bound(v.begin(), v.end(), 4) - v.begin()); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0185",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Middle pointer pair sums a[1] and a[2].",
    "explanationHinglish": "Pointers ko middle elements par laa kar unka sum nikal sakte hain.",
    "code": "#include <iostream>\nint main() { int a[4]={1,3,4,20}; std::cout << a[1]+a[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0186",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "Middle pointer pair sums a[1] and a[2].",
    "explanationHinglish": "Pointers ko middle elements par laa kar unka sum nikal sakte hain.",
    "code": "#include <iostream>\nint main() { int a[4]={1,7,2,20}; std::cout << a[1]+a[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0187",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "Middle pointer pair sums a[1] and a[2].",
    "explanationHinglish": "Pointers ko middle elements par laa kar unka sum nikal sakte hain.",
    "code": "#include <iostream>\nint main() { int a[4]={1,5,6,20}; std::cout << a[1]+a[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0188",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Middle pointer pair sums a[1] and a[2].",
    "explanationHinglish": "Pointers ko middle elements par laa kar unka sum nikal sakte hain.",
    "code": "#include <iostream>\nint main() { int a[4]={1,4,8,20}; std::cout << a[1]+a[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0189",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "12",
      "13",
      "11"
    ],
    "answer": "12",
    "explanation": "Accumulating running total computes prefix sum in O(N).",
    "explanationHinglish": "Range loop se running total nikalna prefix sum ka base hai.",
    "code": "#include <iostream>\nint main() { int a[3]={6,3,3}, p=0; for(int v:a) p+=v; std::cout << p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0190",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "16",
      "19",
      "18"
    ],
    "answer": "17",
    "explanation": "Accumulating running total computes prefix sum in O(N).",
    "explanationHinglish": "Range loop se running total nikalna prefix sum ka base hai.",
    "code": "#include <iostream>\nint main() { int a[3]={9,5,3}, p=0; for(int v:a) p+=v; std::cout << p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0191",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "13",
      "11",
      "14",
      "12"
    ],
    "answer": "12",
    "explanation": "Accumulating running total computes prefix sum in O(N).",
    "explanationHinglish": "Range loop se running total nikalna prefix sum ka base hai.",
    "code": "#include <iostream>\nint main() { int a[3]={2,7,3}, p=0; for(int v:a) p+=v; std::cout << p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-two_pointers-0192",
    "topic": "two_pointers",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "17",
      "15",
      "16"
    ],
    "answer": "15",
    "explanation": "Accumulating running total computes prefix sum in O(N).",
    "explanationHinglish": "Range loop se running total nikalna prefix sum ka base hai.",
    "code": "#include <iostream>\nint main() { int a[3]={8,4,3}, p=0; for(int v:a) p+=v; std::cout << p; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0193",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explanation": "LIFO stack removes y leaving x on top.",
    "explanationHinglish": "Aakhri push hua `y` pop ho gaya, isliye top par `x` bachta hai.",
    "code": "#include <iostream>\n#include <stack>\nint main() { std::stack<int> s; s.push(3); s.push(4); s.pop(); std::cout << s.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0194",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": "7",
    "explanation": "LIFO stack removes y leaving x on top.",
    "explanationHinglish": "Aakhri push hua `y` pop ho gaya, isliye top par `x` bachta hai.",
    "code": "#include <iostream>\n#include <stack>\nint main() { std::stack<int> s; s.push(7); s.push(2); s.pop(); std::cout << s.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0195",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "answer": "5",
    "explanation": "LIFO stack removes y leaving x on top.",
    "explanationHinglish": "Aakhri push hua `y` pop ho gaya, isliye top par `x` bachta hai.",
    "code": "#include <iostream>\n#include <stack>\nint main() { std::stack<int> s; s.push(5); s.push(6); s.pop(); std::cout << s.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0196",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "LIFO stack removes y leaving x on top.",
    "explanationHinglish": "Aakhri push hua `y` pop ho gaya, isliye top par `x` bachta hai.",
    "code": "#include <iostream>\n#include <stack>\nint main() { std::stack<int> s; s.push(4); s.push(8); s.pop(); std::cout << s.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0197",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "FIFO queue keeps the first pushed item at front().",
    "explanationHinglish": "FIFO queue me pehla element `front()` par rehta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::queue<int> q; q.push(6); q.push(3); std::cout << q.front(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0198",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "FIFO queue keeps the first pushed item at front().",
    "explanationHinglish": "FIFO queue me pehla element `front()` par rehta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::queue<int> q; q.push(9); q.push(5); std::cout << q.front(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0199",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "FIFO queue keeps the first pushed item at front().",
    "explanationHinglish": "FIFO queue me pehla element `front()` par rehta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::queue<int> q; q.push(2); q.push(7); std::cout << q.front(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-stacks_queues-0200",
    "topic": "stacks_queues",
    "language": "cpp",
    "difficulty": "medium",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "FIFO queue keeps the first pushed item at front().",
    "explanationHinglish": "FIFO queue me pehla element `front()` par rehta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::queue<int> q; q.push(8); q.push(4); std::cout << q.front(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0201",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "ALGO_3 0",
      "algo_3 0",
      "0 3_ogla",
      "algo_3 00"
    ],
    "answer": "algo_3 0",
    "explanation": "std::move transfers internal string buffer, leaving source empty.",
    "explanationHinglish": "std::move buffer transfer kar deta hai aur purani string khali ho jaati hai.",
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() { std::string a = \"algo_3\"; std::string b = std::move(a); std::cout << b << \" \" << a.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0202",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "algo_7 0",
      "0 7_ogla",
      "ALGO_7 0",
      "algo_7 00"
    ],
    "answer": "algo_7 0",
    "explanation": "std::move transfers internal string buffer, leaving source empty.",
    "explanationHinglish": "std::move buffer transfer kar deta hai aur purani string khali ho jaati hai.",
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() { std::string a = \"algo_7\"; std::string b = std::move(a); std::cout << b << \" \" << a.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0203",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "ALGO_5 0",
      "0 5_ogla",
      "algo_5 00",
      "algo_5 0"
    ],
    "answer": "algo_5 0",
    "explanation": "std::move transfers internal string buffer, leaving source empty.",
    "explanationHinglish": "std::move buffer transfer kar deta hai aur purani string khali ho jaati hai.",
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() { std::string a = \"algo_5\"; std::string b = std::move(a); std::cout << b << \" \" << a.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0204",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "ALGO_4 0",
      "0 4_ogla",
      "algo_4 0",
      "algo_4 00"
    ],
    "answer": "algo_4 0",
    "explanation": "std::move transfers internal string buffer, leaving source empty.",
    "explanationHinglish": "std::move buffer transfer kar deta hai aur purani string khali ho jaati hai.",
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() { std::string a = \"algo_4\"; std::string b = std::move(a); std::cout << b << \" \" << a.size(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0205",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "Temporary expression x + y is an rvalue matching int&&.",
    "explanationHinglish": "Temporary sum ek rvalue hai isliye `int&&` overload select hota hai.",
    "code": "#include <iostream>\nint f(int&) { return 1; } int f(int&&) { return 2; }\nint main() { std::cout << f(6 + 3); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0206",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Temporary expression x + y is an rvalue matching int&&.",
    "explanationHinglish": "Temporary sum ek rvalue hai isliye `int&&` overload select hota hai.",
    "code": "#include <iostream>\nint f(int&) { return 1; } int f(int&&) { return 2; }\nint main() { std::cout << f(9 + 5); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0207",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "Temporary expression x + y is an rvalue matching int&&.",
    "explanationHinglish": "Temporary sum ek rvalue hai isliye `int&&` overload select hota hai.",
    "code": "#include <iostream>\nint f(int&) { return 1; } int f(int&&) { return 2; }\nint main() { std::cout << f(2 + 7); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-move_semantics-0208",
    "topic": "move_semantics",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "Temporary expression x + y is an rvalue matching int&&.",
    "explanationHinglish": "Temporary sum ek rvalue hai isliye `int&&` overload select hota hai.",
    "code": "#include <iostream>\nint f(int&) { return 1; } int f(int&&) { return 2; }\nint main() { std::cout << f(8 + 4); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0209",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "[k] snapshots k when created, ignoring later k = 999.",
    "explanationHinglish": "Value capture `[k]` banate waqt ki value freeze kar leta hai.",
    "code": "#include <iostream>\nint main() { int k = 3; auto fn = [k](int a){ return a+k; }; k = 999; std::cout << fn(4); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0210",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "[k] snapshots k when created, ignoring later k = 999.",
    "explanationHinglish": "Value capture `[k]` banate waqt ki value freeze kar leta hai.",
    "code": "#include <iostream>\nint main() { int k = 7; auto fn = [k](int a){ return a+k; }; k = 999; std::cout << fn(2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0211",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "[k] snapshots k when created, ignoring later k = 999.",
    "explanationHinglish": "Value capture `[k]` banate waqt ki value freeze kar leta hai.",
    "code": "#include <iostream>\nint main() { int k = 5; auto fn = [k](int a){ return a+k; }; k = 999; std::cout << fn(6); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0212",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "[k] snapshots k when created, ignoring later k = 999.",
    "explanationHinglish": "Value capture `[k]` banate waqt ki value freeze kar leta hai.",
    "code": "#include <iostream>\nint main() { int k = 4; auto fn = [k](int a){ return a+k; }; k = 999; std::cout << fn(8); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0213",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "[&k] observes updates to k before invocation.",
    "explanationHinglish": "Reference capture `[&k]` latest updated value read karta hai.",
    "code": "#include <iostream>\nint main() { int k = 6; auto fn = [&k](int a){ return a+k; }; k = 3; std::cout << fn(1); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0214",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "5",
      "8",
      "7"
    ],
    "answer": "6",
    "explanation": "[&k] observes updates to k before invocation.",
    "explanationHinglish": "Reference capture `[&k]` latest updated value read karta hai.",
    "code": "#include <iostream>\nint main() { int k = 9; auto fn = [&k](int a){ return a+k; }; k = 5; std::cout << fn(1); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0215",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "10",
      "9",
      "8"
    ],
    "answer": "8",
    "explanation": "[&k] observes updates to k before invocation.",
    "explanationHinglish": "Reference capture `[&k]` latest updated value read karta hai.",
    "code": "#include <iostream>\nint main() { int k = 2; auto fn = [&k](int a){ return a+k; }; k = 7; std::cout << fn(1); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-lambdas-0216",
    "topic": "lambdas",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "6",
      "7",
      "5",
      "4"
    ],
    "answer": "5",
    "explanation": "[&k] observes updates to k before invocation.",
    "explanationHinglish": "Reference capture `[&k]` latest updated value read karta hai.",
    "code": "#include <iostream>\nint main() { int k = 8; auto fn = [&k](int a){ return a+k; }; k = 4; std::cout << fn(1); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0217",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "atomic fetch_add safely increments without data races.",
    "explanationHinglish": "atomic operation bina lock ke race-free update karta hai.",
    "code": "#include <iostream>\n#include <atomic>\nint main() { std::atomic<int> c{3}; c.fetch_add(4); std::cout << c.load(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0218",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "atomic fetch_add safely increments without data races.",
    "explanationHinglish": "atomic operation bina lock ke race-free update karta hai.",
    "code": "#include <iostream>\n#include <atomic>\nint main() { std::atomic<int> c{7}; c.fetch_add(2); std::cout << c.load(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0219",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "13",
      "11"
    ],
    "answer": "11",
    "explanation": "atomic fetch_add safely increments without data races.",
    "explanationHinglish": "atomic operation bina lock ke race-free update karta hai.",
    "code": "#include <iostream>\n#include <atomic>\nint main() { std::atomic<int> c{5}; c.fetch_add(6); std::cout << c.load(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0220",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "atomic fetch_add safely increments without data races.",
    "explanationHinglish": "atomic operation bina lock ke race-free update karta hai.",
    "code": "#include <iostream>\n#include <atomic>\nint main() { std::atomic<int> c{4}; c.fetch_add(8); std::cout << c.load(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0221",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "lock_guard locks on construction and unlocks at closing brace.",
    "explanationHinglish": "lock_guard scope khatam hote hi mutex automatic unlock kar deta hai.",
    "code": "#include <iostream>\n#include <mutex>\nint main() { std::mutex m; int s = 6; { std::lock_guard<std::mutex> g(m); s += 3; } std::cout << s; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0222",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "lock_guard locks on construction and unlocks at closing brace.",
    "explanationHinglish": "lock_guard scope khatam hote hi mutex automatic unlock kar deta hai.",
    "code": "#include <iostream>\n#include <mutex>\nint main() { std::mutex m; int s = 9; { std::lock_guard<std::mutex> g(m); s += 5; } std::cout << s; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0223",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "lock_guard locks on construction and unlocks at closing brace.",
    "explanationHinglish": "lock_guard scope khatam hote hi mutex automatic unlock kar deta hai.",
    "code": "#include <iostream>\n#include <mutex>\nint main() { std::mutex m; int s = 2; { std::lock_guard<std::mutex> g(m); s += 7; } std::cout << s; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-concurrency-0224",
    "topic": "concurrency",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "lock_guard locks on construction and unlocks at closing brace.",
    "explanationHinglish": "lock_guard scope khatam hote hi mutex automatic unlock kar deta hai.",
    "code": "#include <iostream>\n#include <mutex>\nint main() { std::mutex m; int s = 8; { std::lock_guard<std::mutex> g(m); s += 4; } std::cout << s; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0225",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "12",
      "11"
    ],
    "answer": "10",
    "explanation": "auto [a, b] unpacks pair members cleanly.",
    "explanationHinglish": "Structured binding pair ke dono parts ko sidha variables me tod deta hai.",
    "code": "#include <iostream>\n#include <utility>\nint main() { std::pair<int,int> p{3,4}; auto [a,b]=p; std::cout << a*2+b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0226",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "16",
      "15",
      "17",
      "18"
    ],
    "answer": "16",
    "explanation": "auto [a, b] unpacks pair members cleanly.",
    "explanationHinglish": "Structured binding pair ke dono parts ko sidha variables me tod deta hai.",
    "code": "#include <iostream>\n#include <utility>\nint main() { std::pair<int,int> p{7,2}; auto [a,b]=p; std::cout << a*2+b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0227",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "15",
      "17",
      "18",
      "16"
    ],
    "answer": "16",
    "explanation": "auto [a, b] unpacks pair members cleanly.",
    "explanationHinglish": "Structured binding pair ke dono parts ko sidha variables me tod deta hai.",
    "code": "#include <iostream>\n#include <utility>\nint main() { std::pair<int,int> p{5,6}; auto [a,b]=p; std::cout << a*2+b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0228",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "17",
      "18",
      "16",
      "15"
    ],
    "answer": "16",
    "explanation": "auto [a, b] unpacks pair members cleanly.",
    "explanationHinglish": "Structured binding pair ke dono parts ko sidha variables me tod deta hai.",
    "code": "#include <iostream>\n#include <utility>\nint main() { std::pair<int,int> p{4,8}; auto [a,b]=p; std::cout << a*2+b; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0229",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "value_or returns fallback when optional is empty.",
    "explanationHinglish": "Optional empty hone par `value_or` fallback value deta hai.",
    "code": "#include <iostream>\n#include <optional>\nint main() { std::optional<int> o; std::cout << o.value_or(6); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0230",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "value_or returns fallback when optional is empty.",
    "explanationHinglish": "Optional empty hone par `value_or` fallback value deta hai.",
    "code": "#include <iostream>\n#include <optional>\nint main() { std::optional<int> o; std::cout << o.value_or(9); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0231",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "2",
    "explanation": "value_or returns fallback when optional is empty.",
    "explanationHinglish": "Optional empty hone par `value_or` fallback value deta hai.",
    "code": "#include <iostream>\n#include <optional>\nint main() { std::optional<int> o; std::cout << o.value_or(2); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-modern_cpp-0232",
    "topic": "modern_cpp",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "value_or returns fallback when optional is empty.",
    "explanationHinglish": "Optional empty hone par `value_or` fallback value deta hai.",
    "code": "#include <iostream>\n#include <optional>\nint main() { std::optional<int> o; std::cout << o.value_or(8); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0233",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3 2",
      "2 3",
      "Error",
      "2 30"
    ],
    "answer": "2 3",
    "explanation": "Adjacency list row size gives out-degree of node 0.",
    "explanationHinglish": "Adjacency list me vector ki size node ke outgoing edges batati hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<std::vector<int>> g(3); g[0].push_back(1); g[0].push_back(2); std::cout << g[0].size() << \" \" << 3; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0234",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2 7",
      "7 2",
      "Error",
      "2 70"
    ],
    "answer": "2 7",
    "explanation": "Adjacency list row size gives out-degree of node 0.",
    "explanationHinglish": "Adjacency list me vector ki size node ke outgoing edges batati hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<std::vector<int>> g(3); g[0].push_back(1); g[0].push_back(2); std::cout << g[0].size() << \" \" << 7; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0235",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2 50",
      "5 2",
      "Error",
      "2 5"
    ],
    "answer": "2 5",
    "explanation": "Adjacency list row size gives out-degree of node 0.",
    "explanationHinglish": "Adjacency list me vector ki size node ke outgoing edges batati hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<std::vector<int>> g(3); g[0].push_back(1); g[0].push_back(2); std::cout << g[0].size() << \" \" << 5; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0236",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "4 2",
      "2 40",
      "2 4",
      "Error"
    ],
    "answer": "2 4",
    "explanation": "Adjacency list row size gives out-degree of node 0.",
    "explanationHinglish": "Adjacency list me vector ki size node ke outgoing edges batati hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<std::vector<int>> g(3); g[0].push_back(1); g[0].push_back(2); std::cout << g[0].size() << \" \" << 4; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0237",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "answer": "6",
    "explanation": "std::priority_queue defaults to a max-heap, putting maximum at top().",
    "explanationHinglish": "Default priority_queue max-heap hoti hai isliye sabse bada element top par milta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::priority_queue<int> pq; pq.push(6); pq.push(3); pq.push(1); std::cout << pq.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0238",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "answer": "9",
    "explanation": "std::priority_queue defaults to a max-heap, putting maximum at top().",
    "explanationHinglish": "Default priority_queue max-heap hoti hai isliye sabse bada element top par milta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::priority_queue<int> pq; pq.push(9); pq.push(5); pq.push(1); std::cout << pq.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0239",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "std::priority_queue defaults to a max-heap, putting maximum at top().",
    "explanationHinglish": "Default priority_queue max-heap hoti hai isliye sabse bada element top par milta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::priority_queue<int> pq; pq.push(2); pq.push(7); pq.push(1); std::cout << pq.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-graphs-0240",
    "topic": "graphs",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "std::priority_queue defaults to a max-heap, putting maximum at top().",
    "explanationHinglish": "Default priority_queue max-heap hoti hai isliye sabse bada element top par milta hai.",
    "code": "#include <iostream>\n#include <queue>\nint main() { std::priority_queue<int> pq; pq.push(8); pq.push(4); pq.push(1); std::cout << pq.top(); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0241",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "answer": "8",
    "explanation": "DP builds state 2 from previously computed states 0 and 1.",
    "explanationHinglish": "DP me agla state pichle solved states ko use karke banta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> dp{1, 3, 0}; dp[2] = dp[0] + dp[1] + 4; std::cout << dp[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0242",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "12",
      "11",
      "9"
    ],
    "answer": "10",
    "explanation": "DP builds state 2 from previously computed states 0 and 1.",
    "explanationHinglish": "DP me agla state pichle solved states ko use karke banta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> dp{1, 7, 0}; dp[2] = dp[0] + dp[1] + 2; std::cout << dp[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0243",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "13",
      "11",
      "14",
      "12"
    ],
    "answer": "12",
    "explanation": "DP builds state 2 from previously computed states 0 and 1.",
    "explanationHinglish": "DP me agla state pichle solved states ko use karke banta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> dp{1, 5, 0}; dp[2] = dp[0] + dp[1] + 6; std::cout << dp[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0244",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "15",
      "14",
      "13",
      "12"
    ],
    "answer": "13",
    "explanation": "DP builds state 2 from previously computed states 0 and 1.",
    "explanationHinglish": "DP me agla state pichle solved states ko use karke banta hai.",
    "code": "#include <iostream>\n#include <vector>\nint main() { std::vector<int> dp{1, 4, 0}; dp[2] = dp[0] + dp[1] + 8; std::cout << dp[2]; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0245",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "9",
    "explanation": "Rolling variables track best subarray ending at current index.",
    "explanationHinglish": "Kadane me har index par decide karte hain pichla subarray extend karein ya naya start karein.",
    "code": "#include <iostream>\n#include <algorithm>\nint main() { int cur = 6, best = cur; cur = std::max(3, cur + 3); best = std::max(best, cur); std::cout << best; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0246",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "14",
      "16",
      "13",
      "15"
    ],
    "answer": "14",
    "explanation": "Rolling variables track best subarray ending at current index.",
    "explanationHinglish": "Kadane me har index par decide karte hain pichla subarray extend karein ya naya start karein.",
    "code": "#include <iostream>\n#include <algorithm>\nint main() { int cur = 9, best = cur; cur = std::max(5, cur + 5); best = std::max(best, cur); std::cout << best; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0247",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "11",
      "8",
      "9"
    ],
    "answer": "9",
    "explanation": "Rolling variables track best subarray ending at current index.",
    "explanationHinglish": "Kadane me har index par decide karte hain pichla subarray extend karein ya naya start karein.",
    "code": "#include <iostream>\n#include <algorithm>\nint main() { int cur = 2, best = cur; cur = std::max(7, cur + 7); best = std::max(best, cur); std::cout << best; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-dynamic_programming-0248",
    "topic": "dynamic_programming",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "11",
      "14",
      "12",
      "13"
    ],
    "answer": "12",
    "explanation": "Rolling variables track best subarray ending at current index.",
    "explanationHinglish": "Kadane me har index par decide karte hain pichla subarray extend karein ya naya start karein.",
    "code": "#include <iostream>\n#include <algorithm>\nint main() { int cur = 8, best = cur; cur = std::max(4, cur + 4); best = std::max(best, cur); std::cout << best; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0249",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": "4",
    "explanation": "Matching operands cancel to 0 under XOR.",
    "explanationHinglish": "Do barabar numbers XOR karne par 0 ho jaate hain, isliye sirf y bachta hai.",
    "code": "#include <iostream>\nint main() { int v = 3 ^ 4 ^ 3; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0250",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "answer": "2",
    "explanation": "Matching operands cancel to 0 under XOR.",
    "explanationHinglish": "Do barabar numbers XOR karne par 0 ho jaate hain, isliye sirf y bachta hai.",
    "code": "#include <iostream>\nint main() { int v = 7 ^ 2 ^ 7; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0251",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "Matching operands cancel to 0 under XOR.",
    "explanationHinglish": "Do barabar numbers XOR karne par 0 ho jaate hain, isliye sirf y bachta hai.",
    "code": "#include <iostream>\nint main() { int v = 5 ^ 6 ^ 5; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0252",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "Matching operands cancel to 0 under XOR.",
    "explanationHinglish": "Do barabar numbers XOR karne par 0 ho jaate hain, isliye sirf y bachta hai.",
    "code": "#include <iostream>\nint main() { int v = 4 ^ 8 ^ 4; std::cout << v; return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0253",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "EVEN0",
      "EVEN",
      "even",
      "NEVE"
    ],
    "answer": "EVEN",
    "explanation": "Bitwise AND with 1 tests the least significant bit for parity.",
    "explanationHinglish": "`x & 1` aakhri bit check karke batata hai number odd hai ya even.",
    "code": "#include <iostream>\nint main() { std::cout << ((6 & 1) ? \"ODD\" : \"EVEN\"); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0254",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "ODD",
      "ODD0",
      "odd",
      "DDO"
    ],
    "answer": "ODD",
    "explanation": "Bitwise AND with 1 tests the least significant bit for parity.",
    "explanationHinglish": "`x & 1` aakhri bit check karke batata hai number odd hai ya even.",
    "code": "#include <iostream>\nint main() { std::cout << ((9 & 1) ? \"ODD\" : \"EVEN\"); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0255",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "even",
      "NEVE",
      "EVEN0",
      "EVEN"
    ],
    "answer": "EVEN",
    "explanation": "Bitwise AND with 1 tests the least significant bit for parity.",
    "explanationHinglish": "`x & 1` aakhri bit check karke batata hai number odd hai ya even.",
    "code": "#include <iostream>\nint main() { std::cout << ((2 & 1) ? \"ODD\" : \"EVEN\"); return 0; }"
  },
  {
    "id": "qz-code-cpp-vdrill-aiml_math-0256",
    "topic": "aiml_math",
    "language": "cpp",
    "difficulty": "hard",
    "prompt": "What does this C++ snippet output?",
    "options": [
      "NEVE",
      "EVEN0",
      "EVEN",
      "even"
    ],
    "answer": "EVEN",
    "explanation": "Bitwise AND with 1 tests the least significant bit for parity.",
    "explanationHinglish": "`x & 1` aakhri bit check karke batata hai number odd hai ya even.",
    "code": "#include <iostream>\nint main() { std::cout << ((8 & 1) ? \"ODD\" : \"EVEN\"); return 0; }"
  },
  {
    "id": "qz-java-core-001",
    "topic": "jvm_memory",
    "language": "java",
    "difficulty": "medium",
    "prompt": "Where are Java objects created with `new` allocated at runtime?",
    "options": [
      "Stack",
      "Heap",
      "Metaspace",
      "CPU Register"
    ],
    "answer": "Heap",
    "explanation": "All object instances live on the Heap managed by Garbage Collection; local references live on the Stack.",
    "explanationHinglish": "Java me `new` se banne wale saare objects Heap par store hote hain aur local variables/references Stack par."
  },
  {
    "id": "qz-java-core-002",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "hard",
    "prompt": "Since Java 8, when a HashMap bucket's linked list exceeds TREEIFY_THRESHOLD (8) with capacity >= 64, what does it convert into?",
    "options": [
      "ArrayList",
      "Red-Black Balanced Tree",
      "Min-Heap",
      "Skip List"
    ],
    "answer": "Red-Black Balanced Tree",
    "explanation": "Converting long collision chains to Red-Black trees improves worst-case bucket lookup from O(N) to O(log N).",
    "explanationHinglish": "Java 8+ me zyada collisions hone par bucket ki linked list Red-Black Tree me badal jaati hai taaki worst case O(log N) rahe."
  },
  {
    "id": "qz-java-core-003",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "Which statement about Java `interface` vs `abstract class` is TRUE?",
    "options": [
      "A class can extend multiple abstract classes",
      "A class can implement multiple interfaces but extend only one class",
      "Interfaces can hold mutable instance state",
      "Abstract classes cannot have constructors"
    ],
    "answer": "A class can implement multiple interfaces but extend only one class",
    "explanation": "Java avoids diamond ambiguity by permitting single class inheritance and multiple interface implementation.",
    "explanationHinglish": "Java me ek class sirf ek class ko `extends` kar sakti hai, lekin multiple interfaces ko `implements` kar sakti hai."
  },
  {
    "id": "qz-java-core-004",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What distinguishes a Checked Exception (e.g. IOException) from an Unchecked Exception (e.g. NullPointerException) in Java?",
    "options": [
      "Checked exceptions inherit RuntimeException",
      "Checked exceptions must be caught or declared with `throws` at compile time",
      "Unchecked exceptions crash the JVM before main",
      "Checked exceptions cannot be caught"
    ],
    "answer": "Checked exceptions must be caught or declared with `throws` at compile time",
    "explanation": "Compiler enforces handling or propagating Checked exceptions; RuntimeExceptions are unchecked.",
    "explanationHinglish": "Checked exceptions par compiler `try-catch` ya `throws` force karta hai, jabki RuntimeExceptions par nahi."
  },
  {
    "id": "qz-java-core-005",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "Which class is mutable AND single-threaded fast (non-synchronized) for building Strings in loops?",
    "options": [
      "String",
      "StringBuilder",
      "StringBuffer",
      "CharSequence"
    ],
    "answer": "StringBuilder",
    "explanation": "StringBuilder avoids synchronization overhead of StringBuffer and O(N^2) copies of immutable String.",
    "explanationHinglish": "Single thread me fast string building ke liye `StringBuilder` best hai kyunki `StringBuffer` synchronized hone se slow hota hai."
  },
  {
    "id": "qz-java-core-006",
    "topic": "multithreading",
    "language": "java",
    "difficulty": "hard",
    "prompt": "What does the `volatile` keyword guarantee in Java multithreading?",
    "options": [
      "Atomic increment `x++`",
      "Immediate visibility of writes across threads via main memory (no CPU cache stale reads)",
      "Mutual exclusion like synchronized",
      "Deadlock prevention"
    ],
    "answer": "Immediate visibility of writes across threads via main memory (no CPU cache stale reads)",
    "explanation": "`volatile` guarantees happens-before visibility, NOT compound atomicity (`x++` still needs `AtomicInteger` or `synchronized`).",
    "explanationHinglish": "`volatile` threads ke beech latest memory value visibility guarantee karta hai, lekin `x++` ko atomic nahi banata."
  },
  {
    "id": "qz-java-basic-syntax-001",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "Which method signature is the standard JVM entry point in Java?",
    "options": [
      "void main()",
      "public static void main(String[] args)",
      "static int start()",
      "public void Main(String args)"
    ],
    "answer": "public static void main(String[] args)",
    "explanation": "The JVM requires `public static void main(String[] args)` to launch a Java class.",
    "explanationHinglish": "JVM bina object banaye program start karta hai isliye `public static void main(String[] args)` exact signature chahiye."
  },
  {
    "id": "qz-java-basic-syntax-003",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "Which component compiles `.java` source code into `.class` bytecode (`javac`)?",
    "options": [
      "JVM only",
      "JRE",
      "JDK",
      "Garbage Collector"
    ],
    "answer": "JDK",
    "explanation": "The JDK (Java Development Kit) contains `javac` and development tools; JRE/JVM execute compiled bytecode.",
    "explanationHinglish": "`.java` ko `.class` bytecode me `javac` compiler badalta hai jo JDK ke andar aata hai."
  },
  {
    "id": "qz-java-basic-types-001",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "Which primitive type holds 64-bit signed integers (up to ~9e18) in Java?",
    "options": [
      "int",
      "long",
      "short",
      "BigInt"
    ],
    "answer": "long",
    "explanation": "`long` is Java's 64-bit signed integer primitive.",
    "explanationHinglish": "Java me `int` 32-bit ka hota hai, bade numbers (~10^18) ke liye 64-bit `long` (suffix `L`) use karte hain."
  },
  {
    "id": "qz-code-java-basic-types-002",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "3 3.5",
      "true"
    ],
    "answer": "3 3.5",
    "explanation": "Dividing two `int` operands truncates toward zero; adding `.0` forces floating-point division.",
    "explanationHinglish": "Do ints ka division decimal hata kar `3` deta hai, jabki `2.0` se divide karne par `3.5` milta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(7 / 2 + \" \" + 7 / 2.0);\n    }\n}"
  },
  {
    "id": "qz-java-basic-strings-001",
    "topic": "strings",
    "language": "java",
    "difficulty": "medium",
    "prompt": "Why should you NEVER compare two Java `String` values with `a == b`?",
    "options": [
      "Compile error",
      "`==` compares object memory references, whereas `.equals()` compares characters",
      "`.equals()` is slower",
      "`==` is case-insensitive"
    ],
    "answer": "`==` compares object memory references, whereas `.equals()` compares characters",
    "explanation": "`==` tests reference identity in Java; always use `.equals()` for String value equality.",
    "explanationHinglish": "`==` sirf memory address check karta hai; asli characters compare karne ke liye hamesha `.equals()` lagao."
  },
  {
    "id": "qz-code-java-basic-strings-002",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "java"
    ],
    "answer": "java",
    "explanation": "`String` methods never mutate the original object; assign `s = s.toUpperCase()` to keep the change.",
    "explanationHinglish": "Java me `String` immutable hoti hai; `s.toUpperCase()` nayi string return karta hai jise `s` me store karna zaroori hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"java\";\n        s.toUpperCase();\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0001",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "4 3"
    ],
    "answer": "4 3",
    "explanation": "Local `v` shadows static field `Main.v` inside `main`.",
    "explanationHinglish": "Local `v` static field ko shadow karta hai; class field ke liye `Main.v` likhte hain.",
    "code": "public class Main {\n    static int v = 3;\n    public static void main(String[] args) {\n        int v = 4;\n        System.out.println(v + \" \" + Main.v);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0002",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "2 7",
      "true"
    ],
    "answer": "2 7",
    "explanation": "Local `v` shadows static field `Main.v` inside `main`.",
    "explanationHinglish": "Local `v` static field ko shadow karta hai; class field ke liye `Main.v` likhte hain.",
    "code": "public class Main {\n    static int v = 7;\n    public static void main(String[] args) {\n        int v = 2;\n        System.out.println(v + \" \" + Main.v);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0003",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "6 5",
      "true",
      "null"
    ],
    "answer": "6 5",
    "explanation": "Local `v` shadows static field `Main.v` inside `main`.",
    "explanationHinglish": "Local `v` static field ko shadow karta hai; class field ke liye `Main.v` likhte hain.",
    "code": "public class Main {\n    static int v = 5;\n    public static void main(String[] args) {\n        int v = 6;\n        System.out.println(v + \" \" + Main.v);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0004",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8 4",
      "true",
      "null",
      "false"
    ],
    "answer": "8 4",
    "explanation": "Local `v` shadows static field `Main.v` inside `main`.",
    "explanationHinglish": "Local `v` static field ko shadow karta hai; class field ke liye `Main.v` likhte hain.",
    "code": "public class Main {\n    static int v = 4;\n    public static void main(String[] args) {\n        int v = 8;\n        System.out.println(v + \" \" + Main.v);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0005",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "3 6"
    ],
    "answer": "3 6",
    "explanation": "Local `v` shadows static field `Main.v` inside `main`.",
    "explanationHinglish": "Local `v` static field ko shadow karta hai; class field ke liye `Main.v` likhte hain.",
    "code": "public class Main {\n    static int v = 6;\n    public static void main(String[] args) {\n        int v = 3;\n        System.out.println(v + \" \" + Main.v);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0006",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "13",
      "16",
      "14",
      "15"
    ],
    "answer": "14",
    "explanation": "`final` makes a local variable read-only after initialization.",
    "explanationHinglish": "`final` keyword variable ko constant bana deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        final int BASE = 9;\n        System.out.println(BASE + 5);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0007",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "`final` makes a local variable read-only after initialization.",
    "explanationHinglish": "`final` keyword variable ko constant bana deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        final int BASE = 2;\n        System.out.println(BASE + 7);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0008",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "`final` makes a local variable read-only after initialization.",
    "explanationHinglish": "`final` keyword variable ko constant bana deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        final int BASE = 8;\n        System.out.println(BASE + 4);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0009",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "15",
      "13",
      "16",
      "14"
    ],
    "answer": "14",
    "explanation": "`final` makes a local variable read-only after initialization.",
    "explanationHinglish": "`final` keyword variable ko constant bana deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        final int BASE = 11;\n        System.out.println(BASE + 3);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-syntax-0010",
    "topic": "syntax",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "17",
      "19",
      "18",
      "20"
    ],
    "answer": "18",
    "explanation": "`final` makes a local variable read-only after initialization.",
    "explanationHinglish": "`final` keyword variable ko constant bana deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        final int BASE = 12;\n        System.out.println(BASE + 6);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0011",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Explicit `(int)` cast truncates fractional digits toward zero.",
    "explanationHinglish": "`(int)` narrowing cast decimal part ko truncate kar deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double d = 3.9;\n        int k = (int) d;\n        System.out.println(k + 4);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0012",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "8",
      "11",
      "10"
    ],
    "answer": "9",
    "explanation": "Explicit `(int)` cast truncates fractional digits toward zero.",
    "explanationHinglish": "`(int)` narrowing cast decimal part ko truncate kar deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double d = 7.9;\n        int k = (int) d;\n        System.out.println(k + 2);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0013",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "13",
      "12",
      "11"
    ],
    "answer": "11",
    "explanation": "Explicit `(int)` cast truncates fractional digits toward zero.",
    "explanationHinglish": "`(int)` narrowing cast decimal part ko truncate kar deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double d = 5.9;\n        int k = (int) d;\n        System.out.println(k + 6);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0014",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "13",
      "12",
      "14"
    ],
    "answer": "12",
    "explanation": "Explicit `(int)` cast truncates fractional digits toward zero.",
    "explanationHinglish": "`(int)` narrowing cast decimal part ko truncate kar deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double d = 4.9;\n        int k = (int) d;\n        System.out.println(k + 8);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0015",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "Explicit `(int)` cast truncates fractional digits toward zero.",
    "explanationHinglish": "`(int)` narrowing cast decimal part ko truncate kar deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double d = 6.9;\n        int k = (int) d;\n        System.out.println(k + 3);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0016",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "e",
      "true",
      "null",
      "false"
    ],
    "answer": "e",
    "explanation": "`'a' + offset` promotes to `int`, so cast back with `(char)`.",
    "explanationHinglish": "`'a' + int` expression int ban jaata hai isliye `(char)` cast lagana padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        char c = (char) ('a' + (9 % 5));\n        System.out.println(c);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0017",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "c"
    ],
    "answer": "c",
    "explanation": "`'a' + offset` promotes to `int`, so cast back with `(char)`.",
    "explanationHinglish": "`'a' + int` expression int ban jaata hai isliye `(char)` cast lagana padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        char c = (char) ('a' + (2 % 5));\n        System.out.println(c);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0018",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "d",
      "true"
    ],
    "answer": "d",
    "explanation": "`'a' + offset` promotes to `int`, so cast back with `(char)`.",
    "explanationHinglish": "`'a' + int` expression int ban jaata hai isliye `(char)` cast lagana padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        char c = (char) ('a' + (8 % 5));\n        System.out.println(c);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0019",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "b",
      "true",
      "null"
    ],
    "answer": "b",
    "explanation": "`'a' + offset` promotes to `int`, so cast back with `(char)`.",
    "explanationHinglish": "`'a' + int` expression int ban jaata hai isliye `(char)` cast lagana padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        char c = (char) ('a' + (11 % 5));\n        System.out.println(c);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-types-0020",
    "topic": "types",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "c",
      "true",
      "null",
      "false"
    ],
    "answer": "c",
    "explanation": "`'a' + offset` promotes to `int`, so cast back with `(char)`.",
    "explanationHinglish": "`'a' + int` expression int ban jaata hai isliye `(char)` cast lagana padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        char c = (char) ('a' + (12 % 5));\n        System.out.println(c);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0021",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "Sum:34"
    ],
    "answer": "Sum:34",
    "explanation": "Left-to-right `+` with String turns `{x}` into text first, so `\"Sum:\" + x + y` concatenates!",
    "explanationHinglish": "String ke baad `+` aane par left-to-right numbers string ban jaate hain, isliye `({x}+{y})` parentheses me likhna padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum:\" + 3 + 4);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0022",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "Sum:72",
      "true"
    ],
    "answer": "Sum:72",
    "explanation": "Left-to-right `+` with String turns `{x}` into text first, so `\"Sum:\" + x + y` concatenates!",
    "explanationHinglish": "String ke baad `+` aane par left-to-right numbers string ban jaate hain, isliye `({x}+{y})` parentheses me likhna padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum:\" + 7 + 2);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0023",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "Sum:56",
      "true",
      "null"
    ],
    "answer": "Sum:56",
    "explanation": "Left-to-right `+` with String turns `{x}` into text first, so `\"Sum:\" + x + y` concatenates!",
    "explanationHinglish": "String ke baad `+` aane par left-to-right numbers string ban jaate hain, isliye `({x}+{y})` parentheses me likhna padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum:\" + 5 + 6);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0024",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "Sum:48",
      "true",
      "null",
      "false"
    ],
    "answer": "Sum:48",
    "explanation": "Left-to-right `+` with String turns `{x}` into text first, so `\"Sum:\" + x + y` concatenates!",
    "explanationHinglish": "String ke baad `+` aane par left-to-right numbers string ban jaate hain, isliye `({x}+{y})` parentheses me likhna padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum:\" + 4 + 8);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0025",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "Sum:63"
    ],
    "answer": "Sum:63",
    "explanation": "Left-to-right `+` with String turns `{x}` into text first, so `\"Sum:\" + x + y` concatenates!",
    "explanationHinglish": "String ke baad `+` aane par left-to-right numbers string ban jaate hain, isliye `({x}+{y})` parentheses me likhna padta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum:\" + 6 + 3);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0026",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "9-5",
      "true"
    ],
    "answer": "9-5",
    "explanation": "`System.out.printf` formats placeholders like `%d` cleanly.",
    "explanationHinglish": "`printf` C-style `%d` formatting support karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%d-%d\", 9, 5);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0027",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "2-7",
      "true",
      "null"
    ],
    "answer": "2-7",
    "explanation": "`System.out.printf` formats placeholders like `%d` cleanly.",
    "explanationHinglish": "`printf` C-style `%d` formatting support karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%d-%d\", 2, 7);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0028",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8-4",
      "true",
      "null",
      "false"
    ],
    "answer": "8-4",
    "explanation": "`System.out.printf` formats placeholders like `%d` cleanly.",
    "explanationHinglish": "`printf` C-style `%d` formatting support karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%d-%d\", 8, 4);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0029",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "11-3"
    ],
    "answer": "11-3",
    "explanation": "`System.out.printf` formats placeholders like `%d` cleanly.",
    "explanationHinglish": "`printf` C-style `%d` formatting support karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%d-%d\", 11, 3);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-input_output-0030",
    "topic": "input_output",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "12-6",
      "true"
    ],
    "answer": "12-6",
    "explanation": "`System.out.printf` formats placeholders like `%d` cleanly.",
    "explanationHinglish": "`printf` C-style `%d` formatting support karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%d-%d\", 12, 6);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0031",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "3 5",
      "true",
      "null"
    ],
    "answer": "3 5",
    "explanation": "`i++` evaluates before incrementing; `++i` increments before evaluating.",
    "explanationHinglish": "`i++` purani value deta hai, jabki `++i` pehle badha kar nayi value deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 3;\n        System.out.println((i++) + \" \" + (++i));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0032",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "7 9",
      "true",
      "null",
      "false"
    ],
    "answer": "7 9",
    "explanation": "`i++` evaluates before incrementing; `++i` increments before evaluating.",
    "explanationHinglish": "`i++` purani value deta hai, jabki `++i` pehle badha kar nayi value deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 7;\n        System.out.println((i++) + \" \" + (++i));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0033",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "5 7"
    ],
    "answer": "5 7",
    "explanation": "`i++` evaluates before incrementing; `++i` increments before evaluating.",
    "explanationHinglish": "`i++` purani value deta hai, jabki `++i` pehle badha kar nayi value deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 5;\n        System.out.println((i++) + \" \" + (++i));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0034",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "4 6",
      "true"
    ],
    "answer": "4 6",
    "explanation": "`i++` evaluates before incrementing; `++i` increments before evaluating.",
    "explanationHinglish": "`i++` purani value deta hai, jabki `++i` pehle badha kar nayi value deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 4;\n        System.out.println((i++) + \" \" + (++i));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0035",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "6 8",
      "true",
      "null"
    ],
    "answer": "6 8",
    "explanation": "`i++` evaluates before incrementing; `++i` increments before evaluating.",
    "explanationHinglish": "`i++` purani value deta hai, jabki `++i` pehle badha kar nayi value deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 6;\n        System.out.println((i++) + \" \" + (++i));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0036",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "41",
      "43",
      "42",
      "40"
    ],
    "answer": "41",
    "explanation": "`<< 2` multiplies by 4 before adding y.",
    "explanationHinglish": "`<< 2` bits ko left shift karke 4 se multiply karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((9 << 2) + 5);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0037",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "17",
      "16",
      "15"
    ],
    "answer": "15",
    "explanation": "`<< 2` multiplies by 4 before adding y.",
    "explanationHinglish": "`<< 2` bits ko left shift karke 4 se multiply karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((2 << 2) + 7);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0038",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "38",
      "35",
      "36",
      "37"
    ],
    "answer": "36",
    "explanation": "`<< 2` multiplies by 4 before adding y.",
    "explanationHinglish": "`<< 2` bits ko left shift karke 4 se multiply karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((8 << 2) + 4);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0039",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "49",
      "47",
      "48",
      "46"
    ],
    "answer": "47",
    "explanation": "`<< 2` multiplies by 4 before adding y.",
    "explanationHinglish": "`<< 2` bits ko left shift karke 4 se multiply karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((11 << 2) + 3);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-operators-0040",
    "topic": "operators",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "54",
      "53",
      "56",
      "55"
    ],
    "answer": "54",
    "explanation": "`<< 2` multiplies by 4 before adding y.",
    "explanationHinglish": "`<< 2` bits ko left shift karke 4 se multiply karta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((12 << 2) + 6);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0041",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "Java 14+ arrow `switch` expressions never fall through and yield a value.",
    "explanationHinglish": "Modern arrow `switch` me `break` nahi lagana padta aur fallthrough nahi hota.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int k = 2;\n        int res = switch(k) { case 1 -> 3; case 2 -> 4; default -> 0; };\n        System.out.println(res);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0042",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "Java 14+ arrow `switch` expressions never fall through and yield a value.",
    "explanationHinglish": "Modern arrow `switch` me `break` nahi lagana padta aur fallthrough nahi hota.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int k = 2;\n        int res = switch(k) { case 1 -> 7; case 2 -> 2; default -> 0; };\n        System.out.println(res);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0043",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "7",
      "6",
      "8",
      "5"
    ],
    "answer": "6",
    "explanation": "Java 14+ arrow `switch` expressions never fall through and yield a value.",
    "explanationHinglish": "Modern arrow `switch` me `break` nahi lagana padta aur fallthrough nahi hota.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int k = 2;\n        int res = switch(k) { case 1 -> 5; case 2 -> 6; default -> 0; };\n        System.out.println(res);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0044",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "7",
      "9",
      "10"
    ],
    "answer": "8",
    "explanation": "Java 14+ arrow `switch` expressions never fall through and yield a value.",
    "explanationHinglish": "Modern arrow `switch` me `break` nahi lagana padta aur fallthrough nahi hota.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int k = 2;\n        int res = switch(k) { case 1 -> 4; case 2 -> 8; default -> 0; };\n        System.out.println(res);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0045",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "answer": "3",
    "explanation": "Java 14+ arrow `switch` expressions never fall through and yield a value.",
    "explanationHinglish": "Modern arrow `switch` me `break` nahi lagana padta aur fallthrough nahi hota.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int k = 2;\n        int res = switch(k) { case 1 -> 6; case 2 -> 3; default -> 0; };\n        System.out.println(res);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0046",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "true",
      "false",
      "0"
    ],
    "answer": "false",
    "explanation": "`&&` stops at `d != 0` being false so division by zero never executes.",
    "explanationHinglish": "`d != 0` false hote hi `&&` aage evaluate nahi karta aur ArithmeticException bach jaata hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int d = 0;\n        boolean ok = (d != 0 && 9 / d > 1);\n        System.out.println(ok);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0047",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "false",
      "0",
      "null"
    ],
    "answer": "false",
    "explanation": "`&&` stops at `d != 0` being false so division by zero never executes.",
    "explanationHinglish": "`d != 0` false hote hi `&&` aage evaluate nahi karta aur ArithmeticException bach jaata hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int d = 0;\n        boolean ok = (d != 0 && 2 / d > 1);\n        System.out.println(ok);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0048",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "0",
      "null",
      "true"
    ],
    "answer": "false",
    "explanation": "`&&` stops at `d != 0` being false so division by zero never executes.",
    "explanationHinglish": "`d != 0` false hote hi `&&` aage evaluate nahi karta aur ArithmeticException bach jaata hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int d = 0;\n        boolean ok = (d != 0 && 8 / d > 1);\n        System.out.println(ok);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0049",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "0",
      "null",
      "true",
      "false"
    ],
    "answer": "false",
    "explanation": "`&&` stops at `d != 0` being false so division by zero never executes.",
    "explanationHinglish": "`d != 0` false hote hi `&&` aage evaluate nahi karta aur ArithmeticException bach jaata hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int d = 0;\n        boolean ok = (d != 0 && 11 / d > 1);\n        System.out.println(ok);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-conditions-0050",
    "topic": "conditions",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "true",
      "false",
      "0"
    ],
    "answer": "false",
    "explanation": "`&&` stops at `d != 0` being false so division by zero never executes.",
    "explanationHinglish": "`d != 0` false hote hi `&&` aage evaluate nahi karta aur ArithmeticException bach jaata hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int d = 0;\n        boolean ok = (d != 0 && 12 / d > 1);\n        System.out.println(ok);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0051",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "13",
      "12",
      "14",
      "11"
    ],
    "answer": "12",
    "explanation": "`for (int v : a)` iterates cleanly over every element.",
    "explanationHinglish": "Enhanced for-each loop array ke har element par seedha chalta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 4, 5};\n        int s = 0;\n        for (int v : a) s += v;\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0052",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "15",
      "13",
      "16"
    ],
    "answer": "14",
    "explanation": "`for (int v : a)` iterates cleanly over every element.",
    "explanationHinglish": "Enhanced for-each loop array ke har element par seedha chalta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {7, 2, 5};\n        int s = 0;\n        for (int v : a) s += v;\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0053",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "15",
      "17",
      "18",
      "16"
    ],
    "answer": "16",
    "explanation": "`for (int v : a)` iterates cleanly over every element.",
    "explanationHinglish": "Enhanced for-each loop array ke har element par seedha chalta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 6, 5};\n        int s = 0;\n        for (int v : a) s += v;\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0054",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "18",
      "16",
      "17",
      "19"
    ],
    "answer": "17",
    "explanation": "`for (int v : a)` iterates cleanly over every element.",
    "explanationHinglish": "Enhanced for-each loop array ke har element par seedha chalta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 8, 5};\n        int s = 0;\n        for (int v : a) s += v;\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0055",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "16",
      "14",
      "15",
      "13"
    ],
    "answer": "14",
    "explanation": "`for (int v : a)` iterates cleanly over every element.",
    "explanationHinglish": "Enhanced for-each loop array ke har element par seedha chalta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {6, 3, 5};\n        int s = 0;\n        for (int v : a) s += v;\n        System.out.println(s);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0056",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "10",
      "13",
      "12"
    ],
    "answer": "11",
    "explanation": "Labeled `break outer;` exits both nested loops immediately.",
    "explanationHinglish": "Java me labeled `break` outer loop ko ek saath exit kar sakta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        outer: for (int i=0;i<3;i++) for (int j=0;j<3;j++) { c++; if (j==1) break outer; }\n        System.out.println(c + 9);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0057",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "Labeled `break outer;` exits both nested loops immediately.",
    "explanationHinglish": "Java me labeled `break` outer loop ko ek saath exit kar sakta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        outer: for (int i=0;i<3;i++) for (int j=0;j<3;j++) { c++; if (j==1) break outer; }\n        System.out.println(c + 2);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0058",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "12",
      "10",
      "11"
    ],
    "answer": "10",
    "explanation": "Labeled `break outer;` exits both nested loops immediately.",
    "explanationHinglish": "Java me labeled `break` outer loop ko ek saath exit kar sakta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        outer: for (int i=0;i<3;i++) for (int j=0;j<3;j++) { c++; if (j==1) break outer; }\n        System.out.println(c + 8);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0059",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "13",
      "15",
      "14"
    ],
    "answer": "13",
    "explanation": "Labeled `break outer;` exits both nested loops immediately.",
    "explanationHinglish": "Java me labeled `break` outer loop ko ek saath exit kar sakta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        outer: for (int i=0;i<3;i++) for (int j=0;j<3;j++) { c++; if (j==1) break outer; }\n        System.out.println(c + 11);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-loops-0060",
    "topic": "loops",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "15",
      "13",
      "16"
    ],
    "answer": "14",
    "explanation": "Labeled `break outer;` exits both nested loops immediately.",
    "explanationHinglish": "Java me labeled `break` outer loop ko ek saath exit kar sakta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        outer: for (int i=0;i<3;i++) for (int j=0;j<3;j++) { c++; if (j==1) break outer; }\n        System.out.println(c + 12);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0061",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "4 0"
    ],
    "answer": "4 0",
    "explanation": "Java arrays expose `.length` field (no parentheses) and default-initialize ints to 0.",
    "explanationHinglish": "Java arrays me `.length` field hoti hai aur unassigned elements 0 hote hain.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[4];\n        arr[0] = 3; arr[3] = 4;\n        System.out.println(arr.length + \" \" + arr[1]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0062",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "4 0",
      "true"
    ],
    "answer": "4 0",
    "explanation": "Java arrays expose `.length` field (no parentheses) and default-initialize ints to 0.",
    "explanationHinglish": "Java arrays me `.length` field hoti hai aur unassigned elements 0 hote hain.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[4];\n        arr[0] = 7; arr[3] = 2;\n        System.out.println(arr.length + \" \" + arr[1]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0063",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "4 0",
      "true",
      "null"
    ],
    "answer": "4 0",
    "explanation": "Java arrays expose `.length` field (no parentheses) and default-initialize ints to 0.",
    "explanationHinglish": "Java arrays me `.length` field hoti hai aur unassigned elements 0 hote hain.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[4];\n        arr[0] = 5; arr[3] = 6;\n        System.out.println(arr.length + \" \" + arr[1]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0064",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4 0",
      "true",
      "null",
      "false"
    ],
    "answer": "4 0",
    "explanation": "Java arrays expose `.length` field (no parentheses) and default-initialize ints to 0.",
    "explanationHinglish": "Java arrays me `.length` field hoti hai aur unassigned elements 0 hote hain.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[4];\n        arr[0] = 4; arr[3] = 8;\n        System.out.println(arr.length + \" \" + arr[1]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0065",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "4 0"
    ],
    "answer": "4 0",
    "explanation": "Java arrays expose `.length` field (no parentheses) and default-initialize ints to 0.",
    "explanationHinglish": "Java arrays me `.length` field hoti hai aur unassigned elements 0 hote hain.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[4];\n        arr[0] = 6; arr[3] = 3;\n        System.out.println(arr.length + \" \" + arr[1]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0066",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "1 2",
      "true"
    ],
    "answer": "1 2",
    "explanation": "Java 2D arrays are arrays of arrays, so rows can have different lengths.",
    "explanationHinglish": "Java me 2D array ke alag rows ki length alag ho sakti hai (jagged array).",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = { {9}, {5, 9} };\n        System.out.println(g[0].length + \" \" + g[1].length);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0067",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "1 2",
      "true",
      "null"
    ],
    "answer": "1 2",
    "explanation": "Java 2D arrays are arrays of arrays, so rows can have different lengths.",
    "explanationHinglish": "Java me 2D array ke alag rows ki length alag ho sakti hai (jagged array).",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = { {2}, {7, 9} };\n        System.out.println(g[0].length + \" \" + g[1].length);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0068",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "1 2",
      "true",
      "null",
      "false"
    ],
    "answer": "1 2",
    "explanation": "Java 2D arrays are arrays of arrays, so rows can have different lengths.",
    "explanationHinglish": "Java me 2D array ke alag rows ki length alag ho sakti hai (jagged array).",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = { {8}, {4, 9} };\n        System.out.println(g[0].length + \" \" + g[1].length);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0069",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "1 2"
    ],
    "answer": "1 2",
    "explanation": "Java 2D arrays are arrays of arrays, so rows can have different lengths.",
    "explanationHinglish": "Java me 2D array ke alag rows ki length alag ho sakti hai (jagged array).",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = { {11}, {3, 9} };\n        System.out.println(g[0].length + \" \" + g[1].length);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-arrays-0070",
    "topic": "arrays",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "1 2",
      "true"
    ],
    "answer": "1 2",
    "explanation": "Java 2D arrays are arrays of arrays, so rows can have different lengths.",
    "explanationHinglish": "Java me 2D array ke alag rows ki length alag ho sakti hai (jagged array).",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = { {12}, {6, 9} };\n        System.out.println(g[0].length + \" \" + g[1].length);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0071",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "Ques",
      "true",
      "null"
    ],
    "answer": "Ques",
    "explanation": "`substring(start, end)` includes `start` and excludes `end`.",
    "explanationHinglish": "Java `substring(start, end)` me end index exclusive hota hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"CodeQuest\";\n        System.out.println(s.substring(4, 4 + 4));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0072",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "Ques",
      "true",
      "null",
      "false"
    ],
    "answer": "Ques",
    "explanation": "`substring(start, end)` includes `start` and excludes `end`.",
    "explanationHinglish": "Java `substring(start, end)` me end index exclusive hota hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"CodeQuest\";\n        System.out.println(s.substring(4, 4 + 4));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0073",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "Qu"
    ],
    "answer": "Qu",
    "explanation": "`substring(start, end)` includes `start` and excludes `end`.",
    "explanationHinglish": "Java `substring(start, end)` me end index exclusive hota hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"CodeQuest\";\n        System.out.println(s.substring(4, 4 + 2));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0074",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "Q",
      "true"
    ],
    "answer": "Q",
    "explanation": "`substring(start, end)` includes `start` and excludes `end`.",
    "explanationHinglish": "Java `substring(start, end)` me end index exclusive hota hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"CodeQuest\";\n        System.out.println(s.substring(4, 4 + 1));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0075",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "Que",
      "true",
      "null"
    ],
    "answer": "Que",
    "explanation": "`substring(start, end)` includes `start` and excludes `end`.",
    "explanationHinglish": "Java `substring(start, end)` me end index exclusive hota hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"CodeQuest\";\n        System.out.println(s.substring(4, 4 + 3));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0076",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false true",
      "true",
      "null",
      "false"
    ],
    "answer": "false true",
    "explanation": "`new String` forces a fresh heap object (`a == b` is false), while `.equals()` compares text.",
    "explanationHinglish": "`new String(...)` alag heap object banata hai isliye `==` false par `.equals()` true deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi_9\";\n        String b = new String(\"hi_9\");\n        System.out.println((a == b) + \" \" + a.equals(b));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0077",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "false true"
    ],
    "answer": "false true",
    "explanation": "`new String` forces a fresh heap object (`a == b` is false), while `.equals()` compares text.",
    "explanationHinglish": "`new String(...)` alag heap object banata hai isliye `==` false par `.equals()` true deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi_2\";\n        String b = new String(\"hi_2\");\n        System.out.println((a == b) + \" \" + a.equals(b));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0078",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "false true",
      "true"
    ],
    "answer": "false true",
    "explanation": "`new String` forces a fresh heap object (`a == b` is false), while `.equals()` compares text.",
    "explanationHinglish": "`new String(...)` alag heap object banata hai isliye `==` false par `.equals()` true deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi_8\";\n        String b = new String(\"hi_8\");\n        System.out.println((a == b) + \" \" + a.equals(b));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0079",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "false true",
      "true",
      "null"
    ],
    "answer": "false true",
    "explanation": "`new String` forces a fresh heap object (`a == b` is false), while `.equals()` compares text.",
    "explanationHinglish": "`new String(...)` alag heap object banata hai isliye `==` false par `.equals()` true deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi_11\";\n        String b = new String(\"hi_11\");\n        System.out.println((a == b) + \" \" + a.equals(b));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-strings-0080",
    "topic": "strings",
    "language": "java",
    "difficulty": "easy",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false true",
      "true",
      "null",
      "false"
    ],
    "answer": "false true",
    "explanation": "`new String` forces a fresh heap object (`a == b` is false), while `.equals()` compares text.",
    "explanationHinglish": "`new String(...)` alag heap object banata hai isliye `==` false par `.equals()` true deta hai.",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi_12\";\n        String b = new String(\"hi_12\");\n        System.out.println((a == b) + \" \" + a.equals(b));\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0081",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Java passes the array reference by value, so mutating `a[0]` updates caller's array.",
    "explanationHinglish": "Array reference copy hone par bhi woh usi heap array ko point karta hai isliye `arr[0]` badal jaata hai.",
    "code": "public class Main {\n    static void edit(int[] a) { a[0] += 4; }\n    public static void main(String[] args) {\n        int[] arr = {3};\n        edit(arr);\n        System.out.println(arr[0]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0082",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "10",
      "9",
      "8"
    ],
    "answer": "9",
    "explanation": "Java passes the array reference by value, so mutating `a[0]` updates caller's array.",
    "explanationHinglish": "Array reference copy hone par bhi woh usi heap array ko point karta hai isliye `arr[0]` badal jaata hai.",
    "code": "public class Main {\n    static void edit(int[] a) { a[0] += 2; }\n    public static void main(String[] args) {\n        int[] arr = {7};\n        edit(arr);\n        System.out.println(arr[0]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0083",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "11",
      "10",
      "13"
    ],
    "answer": "11",
    "explanation": "Java passes the array reference by value, so mutating `a[0]` updates caller's array.",
    "explanationHinglish": "Array reference copy hone par bhi woh usi heap array ko point karta hai isliye `arr[0]` badal jaata hai.",
    "code": "public class Main {\n    static void edit(int[] a) { a[0] += 6; }\n    public static void main(String[] args) {\n        int[] arr = {5};\n        edit(arr);\n        System.out.println(arr[0]);\n    }\n}"
  }
];

const QUIZ_CHUNK_5: QuizQuestion[] = [
  {
    "id": "qz-code-java-vdrill-methods-0084",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "Java passes the array reference by value, so mutating `a[0]` updates caller's array.",
    "explanationHinglish": "Array reference copy hone par bhi woh usi heap array ko point karta hai isliye `arr[0]` badal jaata hai.",
    "code": "public class Main {\n    static void edit(int[] a) { a[0] += 8; }\n    public static void main(String[] args) {\n        int[] arr = {4};\n        edit(arr);\n        System.out.println(arr[0]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0085",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "11",
      "10",
      "9"
    ],
    "answer": "9",
    "explanation": "Java passes the array reference by value, so mutating `a[0]` updates caller's array.",
    "explanationHinglish": "Array reference copy hone par bhi woh usi heap array ko point karta hai isliye `arr[0]` badal jaata hai.",
    "code": "public class Main {\n    static void edit(int[] a) { a[0] += 3; }\n    public static void main(String[] args) {\n        int[] arr = {6};\n        edit(arr);\n        System.out.println(arr[0]);\n    }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0086",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "20",
      "18",
      "19",
      "21"
    ],
    "answer": "19",
    "explanation": "`int... nums` accepts variable arguments as an `int[]`.",
    "explanationHinglish": "Varargs `int...` multiple arguments ko array ki tarah receive karta hai.",
    "code": "public class Main {\n    static int sum(int... nums) { int s=0; for(int v:nums) s+=v; return s; }\n    public static void main(String[] args) { System.out.println(sum(9, 5, 5)); }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0087",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "16",
      "14",
      "15",
      "13"
    ],
    "answer": "14",
    "explanation": "`int... nums` accepts variable arguments as an `int[]`.",
    "explanationHinglish": "Varargs `int...` multiple arguments ko array ki tarah receive karta hai.",
    "code": "public class Main {\n    static int sum(int... nums) { int s=0; for(int v:nums) s+=v; return s; }\n    public static void main(String[] args) { System.out.println(sum(2, 7, 5)); }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0088",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "17",
      "19",
      "18",
      "16"
    ],
    "answer": "17",
    "explanation": "`int... nums` accepts variable arguments as an `int[]`.",
    "explanationHinglish": "Varargs `int...` multiple arguments ko array ki tarah receive karta hai.",
    "code": "public class Main {\n    static int sum(int... nums) { int s=0; for(int v:nums) s+=v; return s; }\n    public static void main(String[] args) { System.out.println(sum(8, 4, 5)); }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0089",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "21",
      "20",
      "18",
      "19"
    ],
    "answer": "19",
    "explanation": "`int... nums` accepts variable arguments as an `int[]`.",
    "explanationHinglish": "Varargs `int...` multiple arguments ko array ki tarah receive karta hai.",
    "code": "public class Main {\n    static int sum(int... nums) { int s=0; for(int v:nums) s+=v; return s; }\n    public static void main(String[] args) { System.out.println(sum(11, 3, 5)); }\n}"
  },
  {
    "id": "qz-code-java-vdrill-methods-0090",
    "topic": "methods",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "25",
      "22",
      "23",
      "24"
    ],
    "answer": "23",
    "explanation": "`int... nums` accepts variable arguments as an `int[]`.",
    "explanationHinglish": "Varargs `int...` multiple arguments ko array ki tarah receive karta hai.",
    "code": "public class Main {\n    static int sum(int... nums) { int s=0; for(int v:nums) s+=v; return s; }\n    public static void main(String[] args) { System.out.println(sum(12, 6, 5)); }\n}"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0091",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "`this.w` resolves field vs parameter shadowing cleanly.",
    "explanationHinglish": "`this.w` instance field ko parameter `w` se alag pehchanta hai.",
    "code": "class Box { private int w; Box(int w){ this.w=w; } int getW(){ return w; } }\npublic class Main { public static void main(String[] a){ System.out.println(new Box(3+4).getW()); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0092",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "8",
      "11",
      "10"
    ],
    "answer": "9",
    "explanation": "`this.w` resolves field vs parameter shadowing cleanly.",
    "explanationHinglish": "`this.w` instance field ko parameter `w` se alag pehchanta hai.",
    "code": "class Box { private int w; Box(int w){ this.w=w; } int getW(){ return w; } }\npublic class Main { public static void main(String[] a){ System.out.println(new Box(7+2).getW()); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0093",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "13",
      "12",
      "11"
    ],
    "answer": "11",
    "explanation": "`this.w` resolves field vs parameter shadowing cleanly.",
    "explanationHinglish": "`this.w` instance field ko parameter `w` se alag pehchanta hai.",
    "code": "class Box { private int w; Box(int w){ this.w=w; } int getW(){ return w; } }\npublic class Main { public static void main(String[] a){ System.out.println(new Box(5+6).getW()); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0094",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "13",
      "12",
      "14"
    ],
    "answer": "12",
    "explanation": "`this.w` resolves field vs parameter shadowing cleanly.",
    "explanationHinglish": "`this.w` instance field ko parameter `w` se alag pehchanta hai.",
    "code": "class Box { private int w; Box(int w){ this.w=w; } int getW(){ return w; } }\npublic class Main { public static void main(String[] a){ System.out.println(new Box(4+8).getW()); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0095",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "`this.w` resolves field vs parameter shadowing cleanly.",
    "explanationHinglish": "`this.w` instance field ko parameter `w` se alag pehchanta hai.",
    "code": "class Box { private int w; Box(int w){ this.w=w; } int getW(){ return w; } }\npublic class Main { public static void main(String[] a){ System.out.println(new Box(6+3).getW()); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0096",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "10",
      "13",
      "12"
    ],
    "answer": "11",
    "explanation": "`static` fields belong to the class and are shared across all instances.",
    "explanationHinglish": "Static variable saare objects ke beech shared rehta hai.",
    "code": "class Counter { static int c = 9; Counter(){ c++; } }\npublic class Main { public static void main(String[] a){ new Counter(); new Counter(); System.out.println(Counter.c); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0097",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "answer": "4",
    "explanation": "`static` fields belong to the class and are shared across all instances.",
    "explanationHinglish": "Static variable saare objects ke beech shared rehta hai.",
    "code": "class Counter { static int c = 2; Counter(){ c++; } }\npublic class Main { public static void main(String[] a){ new Counter(); new Counter(); System.out.println(Counter.c); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0098",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "12",
      "10",
      "11"
    ],
    "answer": "10",
    "explanation": "`static` fields belong to the class and are shared across all instances.",
    "explanationHinglish": "Static variable saare objects ke beech shared rehta hai.",
    "code": "class Counter { static int c = 8; Counter(){ c++; } }\npublic class Main { public static void main(String[] a){ new Counter(); new Counter(); System.out.println(Counter.c); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0099",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "13",
      "15",
      "14"
    ],
    "answer": "13",
    "explanation": "`static` fields belong to the class and are shared across all instances.",
    "explanationHinglish": "Static variable saare objects ke beech shared rehta hai.",
    "code": "class Counter { static int c = 11; Counter(){ c++; } }\npublic class Main { public static void main(String[] a){ new Counter(); new Counter(); System.out.println(Counter.c); } }"
  },
  {
    "id": "qz-code-java-vdrill-classes_objects-0100",
    "topic": "classes_objects",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "15",
      "13",
      "16"
    ],
    "answer": "14",
    "explanation": "`static` fields belong to the class and are shared across all instances.",
    "explanationHinglish": "Static variable saare objects ke beech shared rehta hai.",
    "code": "class Counter { static int c = 12; Counter(){ c++; } }\npublic class Main { public static void main(String[] a){ new Counter(); new Counter(); System.out.println(Counter.c); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0101",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "`this(arg)` delegates from one constructor to another in the same class.",
    "explanationHinglish": "`this(...)` ek constructor se usi class ke doosre constructor ko call karta hai.",
    "code": "class P { int a; P(){ this(3); } P(int a){ this.a=a+4; } }\npublic class Main { public static void main(String[] a){ System.out.println(new P().a); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0102",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "10",
      "9",
      "8"
    ],
    "answer": "9",
    "explanation": "`this(arg)` delegates from one constructor to another in the same class.",
    "explanationHinglish": "`this(...)` ek constructor se usi class ke doosre constructor ko call karta hai.",
    "code": "class P { int a; P(){ this(7); } P(int a){ this.a=a+2; } }\npublic class Main { public static void main(String[] a){ System.out.println(new P().a); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0103",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "11",
      "10",
      "13"
    ],
    "answer": "11",
    "explanation": "`this(arg)` delegates from one constructor to another in the same class.",
    "explanationHinglish": "`this(...)` ek constructor se usi class ke doosre constructor ko call karta hai.",
    "code": "class P { int a; P(){ this(5); } P(int a){ this.a=a+6; } }\npublic class Main { public static void main(String[] a){ System.out.println(new P().a); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0104",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "`this(arg)` delegates from one constructor to another in the same class.",
    "explanationHinglish": "`this(...)` ek constructor se usi class ke doosre constructor ko call karta hai.",
    "code": "class P { int a; P(){ this(4); } P(int a){ this.a=a+8; } }\npublic class Main { public static void main(String[] a){ System.out.println(new P().a); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0105",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "11",
      "10",
      "9"
    ],
    "answer": "9",
    "explanation": "`this(arg)` delegates from one constructor to another in the same class.",
    "explanationHinglish": "`this(...)` ek constructor se usi class ke doosre constructor ko call karta hai.",
    "code": "class P { int a; P(){ this(6); } P(int a){ this.a=a+3; } }\npublic class Main { public static void main(String[] a){ System.out.println(new P().a); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0106",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "13",
      "16",
      "14",
      "15"
    ],
    "answer": "14",
    "explanation": "Java 16+ `record` generates constructor, accessors `p.x()`, equals, hashCode, and toString.",
    "explanationHinglish": "Java `record` immutable data class ke liye getter, constructor aur equals khud bana deta hai.",
    "code": "record Point(int x, int y) {}\npublic class Main { public static void main(String[] a){ var p = new Point(9, 5); System.out.println(p.x() + p.y()); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0107",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "Java 16+ `record` generates constructor, accessors `p.x()`, equals, hashCode, and toString.",
    "explanationHinglish": "Java `record` immutable data class ke liye getter, constructor aur equals khud bana deta hai.",
    "code": "record Point(int x, int y) {}\npublic class Main { public static void main(String[] a){ var p = new Point(2, 7); System.out.println(p.x() + p.y()); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0108",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "Java 16+ `record` generates constructor, accessors `p.x()`, equals, hashCode, and toString.",
    "explanationHinglish": "Java `record` immutable data class ke liye getter, constructor aur equals khud bana deta hai.",
    "code": "record Point(int x, int y) {}\npublic class Main { public static void main(String[] a){ var p = new Point(8, 4); System.out.println(p.x() + p.y()); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0109",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "15",
      "13",
      "16",
      "14"
    ],
    "answer": "14",
    "explanation": "Java 16+ `record` generates constructor, accessors `p.x()`, equals, hashCode, and toString.",
    "explanationHinglish": "Java `record` immutable data class ke liye getter, constructor aur equals khud bana deta hai.",
    "code": "record Point(int x, int y) {}\npublic class Main { public static void main(String[] a){ var p = new Point(11, 3); System.out.println(p.x() + p.y()); } }"
  },
  {
    "id": "qz-code-java-vdrill-constructors-0110",
    "topic": "constructors",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "17",
      "19",
      "18",
      "20"
    ],
    "answer": "18",
    "explanation": "Java 16+ `record` generates constructor, accessors `p.x()`, equals, hashCode, and toString.",
    "explanationHinglish": "Java `record` immutable data class ke liye getter, constructor aur equals khud bana deta hai.",
    "code": "record Point(int x, int y) {}\npublic class Main { public static void main(String[] a){ var p = new Point(12, 6); System.out.println(p.x() + p.y()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0111",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "4",
    "explanation": "In Java, non-static non-private methods dispatch dynamically on the runtime object (`B`).",
    "explanationHinglish": "Java me saare non-static methods default virtual hote hain, isliye runtime par child `B` ka method chalta hai.",
    "code": "class A { int f(){ return 3; } }\nclass B extends A { @Override int f(){ return 4; } }\npublic class Main { public static void main(String[] args){ A ref = new B(); System.out.println(ref.f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0112",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": "2",
    "explanation": "In Java, non-static non-private methods dispatch dynamically on the runtime object (`B`).",
    "explanationHinglish": "Java me saare non-static methods default virtual hote hain, isliye runtime par child `B` ka method chalta hai.",
    "code": "class A { int f(){ return 7; } }\nclass B extends A { @Override int f(){ return 2; } }\npublic class Main { public static void main(String[] args){ A ref = new B(); System.out.println(ref.f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0113",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "5",
      "7",
      "6"
    ],
    "answer": "6",
    "explanation": "In Java, non-static non-private methods dispatch dynamically on the runtime object (`B`).",
    "explanationHinglish": "Java me saare non-static methods default virtual hote hain, isliye runtime par child `B` ka method chalta hai.",
    "code": "class A { int f(){ return 5; } }\nclass B extends A { @Override int f(){ return 6; } }\npublic class Main { public static void main(String[] args){ A ref = new B(); System.out.println(ref.f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0114",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "10",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "In Java, non-static non-private methods dispatch dynamically on the runtime object (`B`).",
    "explanationHinglish": "Java me saare non-static methods default virtual hote hain, isliye runtime par child `B` ka method chalta hai.",
    "code": "class A { int f(){ return 4; } }\nclass B extends A { @Override int f(){ return 8; } }\npublic class Main { public static void main(String[] args){ A ref = new B(); System.out.println(ref.f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0115",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "answer": "3",
    "explanation": "In Java, non-static non-private methods dispatch dynamically on the runtime object (`B`).",
    "explanationHinglish": "Java me saare non-static methods default virtual hote hain, isliye runtime par child `B` ka method chalta hai.",
    "code": "class A { int f(){ return 6; } }\nclass B extends A { @Override int f(){ return 3; } }\npublic class Main { public static void main(String[] args){ A ref = new B(); System.out.println(ref.f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0116",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "15",
      "13",
      "16"
    ],
    "answer": "14",
    "explanation": "`super.f()` invokes the parent implementation.",
    "explanationHinglish": "`super.f()` parent class ka logic call karke usme add karta hai.",
    "code": "class A { int f(){ return 9; } }\nclass B extends A { @Override int f(){ return super.f() + 5; } }\npublic class Main { public static void main(String[] args){ System.out.println(new B().f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0117",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "11",
      "10",
      "9"
    ],
    "answer": "9",
    "explanation": "`super.f()` invokes the parent implementation.",
    "explanationHinglish": "`super.f()` parent class ka logic call karke usme add karta hai.",
    "code": "class A { int f(){ return 2; } }\nclass B extends A { @Override int f(){ return super.f() + 7; } }\npublic class Main { public static void main(String[] args){ System.out.println(new B().f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0118",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "13",
      "12",
      "14"
    ],
    "answer": "12",
    "explanation": "`super.f()` invokes the parent implementation.",
    "explanationHinglish": "`super.f()` parent class ka logic call karke usme add karta hai.",
    "code": "class A { int f(){ return 8; } }\nclass B extends A { @Override int f(){ return super.f() + 4; } }\npublic class Main { public static void main(String[] args){ System.out.println(new B().f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0119",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "16",
      "14",
      "15",
      "13"
    ],
    "answer": "14",
    "explanation": "`super.f()` invokes the parent implementation.",
    "explanationHinglish": "`super.f()` parent class ka logic call karke usme add karta hai.",
    "code": "class A { int f(){ return 11; } }\nclass B extends A { @Override int f(){ return super.f() + 3; } }\npublic class Main { public static void main(String[] args){ System.out.println(new B().f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-inheritance-0120",
    "topic": "inheritance",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "18",
      "20",
      "17",
      "19"
    ],
    "answer": "18",
    "explanation": "`super.f()` invokes the parent implementation.",
    "explanationHinglish": "`super.f()` parent class ka logic call karke usme add karta hai.",
    "code": "class A { int f(){ return 12; } }\nclass B extends A { @Override int f(){ return super.f() + 6; } }\npublic class Main { public static void main(String[] args){ System.out.println(new B().f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0121",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "answer": "7",
    "explanation": "Java 8+ interfaces can provide `default` method implementations.",
    "explanationHinglish": "Java 8+ me interfaces ke andar `default` method body likh sakte hain.",
    "code": "interface Greeter { default int code(){ return 3; } }\nclass Bot implements Greeter {}\npublic class Main { public static void main(String[] a){ System.out.println(new Bot().code() + 4); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0122",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "10",
      "9",
      "8"
    ],
    "answer": "9",
    "explanation": "Java 8+ interfaces can provide `default` method implementations.",
    "explanationHinglish": "Java 8+ me interfaces ke andar `default` method body likh sakte hain.",
    "code": "interface Greeter { default int code(){ return 7; } }\nclass Bot implements Greeter {}\npublic class Main { public static void main(String[] a){ System.out.println(new Bot().code() + 2); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0123",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "11",
      "10",
      "13"
    ],
    "answer": "11",
    "explanation": "Java 8+ interfaces can provide `default` method implementations.",
    "explanationHinglish": "Java 8+ me interfaces ke andar `default` method body likh sakte hain.",
    "code": "interface Greeter { default int code(){ return 5; } }\nclass Bot implements Greeter {}\npublic class Main { public static void main(String[] a){ System.out.println(new Bot().code() + 6); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0124",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "Java 8+ interfaces can provide `default` method implementations.",
    "explanationHinglish": "Java 8+ me interfaces ke andar `default` method body likh sakte hain.",
    "code": "interface Greeter { default int code(){ return 4; } }\nclass Bot implements Greeter {}\npublic class Main { public static void main(String[] a){ System.out.println(new Bot().code() + 8); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0125",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "11",
      "10",
      "9"
    ],
    "answer": "9",
    "explanation": "Java 8+ interfaces can provide `default` method implementations.",
    "explanationHinglish": "Java 8+ me interfaces ke andar `default` method body likh sakte hain.",
    "code": "interface Greeter { default int code(){ return 6; } }\nclass Bot implements Greeter {}\npublic class Main { public static void main(String[] a){ System.out.println(new Bot().code() + 3); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0126",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "13",
      "16",
      "14",
      "15"
    ],
    "answer": "14",
    "explanation": "Single-abstract-method interfaces implement cleanly via lambdas.",
    "explanationHinglish": "Single-method interface ko lambda expression se directly implement kar sakte hain.",
    "code": "@FunctionalInterface interface Op { int apply(int k); }\npublic class Main { public static void main(String[] a){ Op add = k -> k + 5; System.out.println(add.apply(9)); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0127",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "Single-abstract-method interfaces implement cleanly via lambdas.",
    "explanationHinglish": "Single-method interface ko lambda expression se directly implement kar sakte hain.",
    "code": "@FunctionalInterface interface Op { int apply(int k); }\npublic class Main { public static void main(String[] a){ Op add = k -> k + 7; System.out.println(add.apply(2)); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0128",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "Single-abstract-method interfaces implement cleanly via lambdas.",
    "explanationHinglish": "Single-method interface ko lambda expression se directly implement kar sakte hain.",
    "code": "@FunctionalInterface interface Op { int apply(int k); }\npublic class Main { public static void main(String[] a){ Op add = k -> k + 4; System.out.println(add.apply(8)); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0129",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "15",
      "13",
      "16",
      "14"
    ],
    "answer": "14",
    "explanation": "Single-abstract-method interfaces implement cleanly via lambdas.",
    "explanationHinglish": "Single-method interface ko lambda expression se directly implement kar sakte hain.",
    "code": "@FunctionalInterface interface Op { int apply(int k); }\npublic class Main { public static void main(String[] a){ Op add = k -> k + 3; System.out.println(add.apply(11)); } }"
  },
  {
    "id": "qz-code-java-vdrill-interfaces-0130",
    "topic": "interfaces",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "17",
      "19",
      "18",
      "20"
    ],
    "answer": "18",
    "explanation": "Single-abstract-method interfaces implement cleanly via lambdas.",
    "explanationHinglish": "Single-method interface ko lambda expression se directly implement kar sakte hain.",
    "code": "@FunctionalInterface interface Op { int apply(int k); }\npublic class Main { public static void main(String[] a){ Op add = k -> k + 6; System.out.println(add.apply(12)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0131",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "100",
      "99",
      "101",
      "98"
    ],
    "answer": "99",
    "explanation": "`list.set(idx, val)` replaces an element in O(1) time.",
    "explanationHinglish": "`set(index, val)` kisi bhi position ki value O(1) me update karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var list = new ArrayList<>(List.of(3, 4)); list.set(1, 99); System.out.println(list.get(1)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0132",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "99",
      "101",
      "98",
      "100"
    ],
    "answer": "99",
    "explanation": "`list.set(idx, val)` replaces an element in O(1) time.",
    "explanationHinglish": "`set(index, val)` kisi bhi position ki value O(1) me update karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var list = new ArrayList<>(List.of(7, 2)); list.set(1, 99); System.out.println(list.get(1)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0133",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "101",
      "98",
      "100",
      "99"
    ],
    "answer": "99",
    "explanation": "`list.set(idx, val)` replaces an element in O(1) time.",
    "explanationHinglish": "`set(index, val)` kisi bhi position ki value O(1) me update karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var list = new ArrayList<>(List.of(5, 6)); list.set(1, 99); System.out.println(list.get(1)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0134",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "98",
      "100",
      "99",
      "101"
    ],
    "answer": "99",
    "explanation": "`list.set(idx, val)` replaces an element in O(1) time.",
    "explanationHinglish": "`set(index, val)` kisi bhi position ki value O(1) me update karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var list = new ArrayList<>(List.of(4, 8)); list.set(1, 99); System.out.println(list.get(1)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0135",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "100",
      "99",
      "101",
      "98"
    ],
    "answer": "99",
    "explanation": "`list.set(idx, val)` replaces an element in O(1) time.",
    "explanationHinglish": "`set(index, val)` kisi bhi position ki value O(1) me update karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var list = new ArrayList<>(List.of(6, 3)); list.set(1, 99); System.out.println(list.get(1)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0136",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "8",
      "11",
      "10"
    ],
    "answer": "9",
    "explanation": "`l.remove(0)` removes by index (use `Integer.valueOf(val)` to remove by object value!).",
    "explanationHinglish": "`remove(0)` index 0 hataata hai; value se hatane ke liye `Integer.valueOf(...)` pass karna padta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = new ArrayList<>(List.of(10, 9, 30)); l.remove(0); System.out.println(l.get(0)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0137",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "answer": "2",
    "explanation": "`l.remove(0)` removes by index (use `Integer.valueOf(val)` to remove by object value!).",
    "explanationHinglish": "`remove(0)` index 0 hataata hai; value se hatane ke liye `Integer.valueOf(...)` pass karna padta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = new ArrayList<>(List.of(10, 2, 30)); l.remove(0); System.out.println(l.get(0)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0138",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "10",
      "8",
      "7"
    ],
    "answer": "8",
    "explanation": "`l.remove(0)` removes by index (use `Integer.valueOf(val)` to remove by object value!).",
    "explanationHinglish": "`remove(0)` index 0 hataata hai; value se hatane ke liye `Integer.valueOf(...)` pass karna padta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = new ArrayList<>(List.of(10, 8, 30)); l.remove(0); System.out.println(l.get(0)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0139",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "11",
      "10",
      "13"
    ],
    "answer": "11",
    "explanation": "`l.remove(0)` removes by index (use `Integer.valueOf(val)` to remove by object value!).",
    "explanationHinglish": "`remove(0)` index 0 hataata hai; value se hatane ke liye `Integer.valueOf(...)` pass karna padta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = new ArrayList<>(List.of(10, 11, 30)); l.remove(0); System.out.println(l.get(0)); } }"
  },
  {
    "id": "qz-code-java-vdrill-arraylist-0140",
    "topic": "arraylist",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "`l.remove(0)` removes by index (use `Integer.valueOf(val)` to remove by object value!).",
    "explanationHinglish": "`remove(0)` index 0 hataata hai; value se hatane ke liye `Integer.valueOf(...)` pass karna padta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = new ArrayList<>(List.of(10, 12, 30)); l.remove(0); System.out.println(l.get(0)); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0141",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "4 3"
    ],
    "answer": "4 3",
    "explanation": "`finally` executes before returning from `try`.",
    "explanationHinglish": "`try` ke return karne se pehle `finally` block zaroor chalta hai.",
    "code": "public class Main { static int f(){ try { return 3; } finally { System.out.print(4 + \" \"); } } public static void main(String[] a){ System.out.println(f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0142",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "null",
      "false",
      "2 7",
      "true"
    ],
    "answer": "2 7",
    "explanation": "`finally` executes before returning from `try`.",
    "explanationHinglish": "`try` ke return karne se pehle `finally` block zaroor chalta hai.",
    "code": "public class Main { static int f(){ try { return 7; } finally { System.out.print(2 + \" \"); } } public static void main(String[] a){ System.out.println(f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0143",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "false",
      "6 5",
      "true",
      "null"
    ],
    "answer": "6 5",
    "explanation": "`finally` executes before returning from `try`.",
    "explanationHinglish": "`try` ke return karne se pehle `finally` block zaroor chalta hai.",
    "code": "public class Main { static int f(){ try { return 5; } finally { System.out.print(6 + \" \"); } } public static void main(String[] a){ System.out.println(f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0144",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8 4",
      "true",
      "null",
      "false"
    ],
    "answer": "8 4",
    "explanation": "`finally` executes before returning from `try`.",
    "explanationHinglish": "`try` ke return karne se pehle `finally` block zaroor chalta hai.",
    "code": "public class Main { static int f(){ try { return 4; } finally { System.out.print(8 + \" \"); } } public static void main(String[] a){ System.out.println(f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0145",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "true",
      "null",
      "false",
      "3 6"
    ],
    "answer": "3 6",
    "explanation": "`finally` executes before returning from `try`.",
    "explanationHinglish": "`try` ke return karne se pehle `finally` block zaroor chalta hai.",
    "code": "public class Main { static int f(){ try { return 6; } finally { System.out.print(3 + \" \"); } } public static void main(String[] a){ System.out.println(f()); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0146",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "6",
      "7",
      "5",
      "4"
    ],
    "answer": "5",
    "explanation": "Integer division by 0 throws unchecked `ArithmeticException`.",
    "explanationHinglish": "Integer ko 0 se divide karne par `ArithmeticException` catch block me aata hai.",
    "code": "public class Main { public static void main(String[] a){ int r; try { r = 9 / 0; } catch (ArithmeticException e) { r = 5; } System.out.println(r); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0147",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Integer division by 0 throws unchecked `ArithmeticException`.",
    "explanationHinglish": "Integer ko 0 se divide karne par `ArithmeticException` catch block me aata hai.",
    "code": "public class Main { public static void main(String[] a){ int r; try { r = 2 / 0; } catch (ArithmeticException e) { r = 7; } System.out.println(r); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0148",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "answer": "4",
    "explanation": "Integer division by 0 throws unchecked `ArithmeticException`.",
    "explanationHinglish": "Integer ko 0 se divide karne par `ArithmeticException` catch block me aata hai.",
    "code": "public class Main { public static void main(String[] a){ int r; try { r = 8 / 0; } catch (ArithmeticException e) { r = 4; } System.out.println(r); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0149",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "answer": "3",
    "explanation": "Integer division by 0 throws unchecked `ArithmeticException`.",
    "explanationHinglish": "Integer ko 0 se divide karne par `ArithmeticException` catch block me aata hai.",
    "code": "public class Main { public static void main(String[] a){ int r; try { r = 11 / 0; } catch (ArithmeticException e) { r = 3; } System.out.println(r); } }"
  },
  {
    "id": "qz-code-java-vdrill-exceptions-0150",
    "topic": "exceptions",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "5",
      "7",
      "6",
      "8"
    ],
    "answer": "6",
    "explanation": "Integer division by 0 throws unchecked `ArithmeticException`.",
    "explanationHinglish": "Integer ko 0 se divide karne par `ArithmeticException` catch block me aata hai.",
    "code": "public class Main { public static void main(String[] a){ int r; try { r = 12 / 0; } catch (ArithmeticException e) { r = 6; } System.out.println(r); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0151",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "answer": "1",
    "explanation": "Unlike C++, Java's `PriorityQueue` defaults to a MIN-heap!",
    "explanationHinglish": "C++ se alag, Java ki `PriorityQueue` default me MIN-heap hoti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ PriorityQueue<Integer> pq = new PriorityQueue<>(); pq.add(3); pq.add(4); pq.add(1); System.out.println(pq.peek()); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0152",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "1",
      "0",
      "3",
      "2"
    ],
    "answer": "1",
    "explanation": "Unlike C++, Java's `PriorityQueue` defaults to a MIN-heap!",
    "explanationHinglish": "C++ se alag, Java ki `PriorityQueue` default me MIN-heap hoti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ PriorityQueue<Integer> pq = new PriorityQueue<>(); pq.add(7); pq.add(2); pq.add(1); System.out.println(pq.peek()); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0153",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "0",
      "3",
      "2",
      "1"
    ],
    "answer": "1",
    "explanation": "Unlike C++, Java's `PriorityQueue` defaults to a MIN-heap!",
    "explanationHinglish": "C++ se alag, Java ki `PriorityQueue` default me MIN-heap hoti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ PriorityQueue<Integer> pq = new PriorityQueue<>(); pq.add(5); pq.add(6); pq.add(1); System.out.println(pq.peek()); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0154",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "answer": "1",
    "explanation": "Unlike C++, Java's `PriorityQueue` defaults to a MIN-heap!",
    "explanationHinglish": "C++ se alag, Java ki `PriorityQueue` default me MIN-heap hoti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ PriorityQueue<Integer> pq = new PriorityQueue<>(); pq.add(4); pq.add(8); pq.add(1); System.out.println(pq.peek()); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0155",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "answer": "1",
    "explanation": "Unlike C++, Java's `PriorityQueue` defaults to a MIN-heap!",
    "explanationHinglish": "C++ se alag, Java ki `PriorityQueue` default me MIN-heap hoti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ PriorityQueue<Integer> pq = new PriorityQueue<>(); pq.add(6); pq.add(3); pq.add(1); System.out.println(pq.peek()); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0156",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": "2",
    "explanation": "`Collections.frequency` counts matching elements.",
    "explanationHinglish": "`Collections.frequency` list me element kitni baar aaya hai count karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = List.of(9, 5, 9); System.out.println(Collections.frequency(l, 9)); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0157",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "answer": "2",
    "explanation": "`Collections.frequency` counts matching elements.",
    "explanationHinglish": "`Collections.frequency` list me element kitni baar aaya hai count karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = List.of(2, 7, 2); System.out.println(Collections.frequency(l, 2)); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0158",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "`Collections.frequency` counts matching elements.",
    "explanationHinglish": "`Collections.frequency` list me element kitni baar aaya hai count karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = List.of(8, 4, 8); System.out.println(Collections.frequency(l, 8)); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0159",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": "2",
    "explanation": "`Collections.frequency` counts matching elements.",
    "explanationHinglish": "`Collections.frequency` list me element kitni baar aaya hai count karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = List.of(11, 3, 11); System.out.println(Collections.frequency(l, 11)); } }"
  },
  {
    "id": "qz-code-java-vdrill-collections-0160",
    "topic": "collections",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": "2",
    "explanation": "`Collections.frequency` counts matching elements.",
    "explanationHinglish": "`Collections.frequency` list me element kitni baar aaya hai count karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ var l = List.of(12, 6, 12); System.out.println(Collections.frequency(l, 12)); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0161",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "answer": "2",
    "explanation": "`HashSet` stores only unique keys in O(1) average time.",
    "explanationHinglish": "`HashSet` duplicates hata kar unique items O(1) me store karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ HashSet<Integer> s = new HashSet<>(List.of(3, 4, 3)); System.out.println(s.size()); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0162",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "answer": "2",
    "explanation": "`HashSet` stores only unique keys in O(1) average time.",
    "explanationHinglish": "`HashSet` duplicates hata kar unique items O(1) me store karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ HashSet<Integer> s = new HashSet<>(List.of(7, 2, 7)); System.out.println(s.size()); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0163",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": "2",
    "explanation": "`HashSet` stores only unique keys in O(1) average time.",
    "explanationHinglish": "`HashSet` duplicates hata kar unique items O(1) me store karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ HashSet<Integer> s = new HashSet<>(List.of(5, 6, 5)); System.out.println(s.size()); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0164",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": "2",
    "explanation": "`HashSet` stores only unique keys in O(1) average time.",
    "explanationHinglish": "`HashSet` duplicates hata kar unique items O(1) me store karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ HashSet<Integer> s = new HashSet<>(List.of(4, 8, 4)); System.out.println(s.size()); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0165",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "answer": "2",
    "explanation": "`HashSet` stores only unique keys in O(1) average time.",
    "explanationHinglish": "`HashSet` duplicates hata kar unique items O(1) me store karta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ HashSet<Integer> s = new HashSet<>(List.of(6, 3, 6)); System.out.println(s.size()); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0166",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "13",
      "16",
      "14",
      "15"
    ],
    "answer": "14",
    "explanation": "`Map.merge` simplifies frequency updates cleanly in Java 8+.",
    "explanationHinglish": "`m.merge` key na ho toh insert aur pehle se ho toh sum update kar deta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ Map<String,Integer> m = new HashMap<>(); m.put(\"k\", 9); m.merge(\"k\", 5, Integer::sum); System.out.println(m.get(\"k\")); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0167",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "`Map.merge` simplifies frequency updates cleanly in Java 8+.",
    "explanationHinglish": "`m.merge` key na ho toh insert aur pehle se ho toh sum update kar deta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ Map<String,Integer> m = new HashMap<>(); m.put(\"k\", 2); m.merge(\"k\", 7, Integer::sum); System.out.println(m.get(\"k\")); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0168",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "12",
      "14",
      "11",
      "13"
    ],
    "answer": "12",
    "explanation": "`Map.merge` simplifies frequency updates cleanly in Java 8+.",
    "explanationHinglish": "`m.merge` key na ho toh insert aur pehle se ho toh sum update kar deta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ Map<String,Integer> m = new HashMap<>(); m.put(\"k\", 8); m.merge(\"k\", 4, Integer::sum); System.out.println(m.get(\"k\")); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0169",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "15",
      "13",
      "16",
      "14"
    ],
    "answer": "14",
    "explanation": "`Map.merge` simplifies frequency updates cleanly in Java 8+.",
    "explanationHinglish": "`m.merge` key na ho toh insert aur pehle se ho toh sum update kar deta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ Map<String,Integer> m = new HashMap<>(); m.put(\"k\", 11); m.merge(\"k\", 3, Integer::sum); System.out.println(m.get(\"k\")); } }"
  },
  {
    "id": "qz-code-java-vdrill-hashmap_hashset-0170",
    "topic": "hashmap_hashset",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "17",
      "19",
      "18",
      "20"
    ],
    "answer": "18",
    "explanation": "`Map.merge` simplifies frequency updates cleanly in Java 8+.",
    "explanationHinglish": "`m.merge` key na ho toh insert aur pehle se ho toh sum update kar deta hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ Map<String,Integer> m = new HashMap<>(); m.put(\"k\", 12); m.merge(\"k\", 6, Integer::sum); System.out.println(m.get(\"k\")); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0171",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "answer": "7",
    "explanation": "Diamond operator `<>` infers type parameter `<Integer>`.",
    "explanationHinglish": "Generics compile-time type safety dete hain bina casting ke.",
    "code": "class Box<T> { T v; Box(T v){ this.v=v; } }\npublic class Main { public static void main(String[] a){ Box<Integer> b = new Box<>(3 + 4); System.out.println(b.v); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0172",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "9",
      "8",
      "11",
      "10"
    ],
    "answer": "9",
    "explanation": "Diamond operator `<>` infers type parameter `<Integer>`.",
    "explanationHinglish": "Generics compile-time type safety dete hain bina casting ke.",
    "code": "class Box<T> { T v; Box(T v){ this.v=v; } }\npublic class Main { public static void main(String[] a){ Box<Integer> b = new Box<>(7 + 2); System.out.println(b.v); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0173",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "13",
      "12",
      "11"
    ],
    "answer": "11",
    "explanation": "Diamond operator `<>` infers type parameter `<Integer>`.",
    "explanationHinglish": "Generics compile-time type safety dete hain bina casting ke.",
    "code": "class Box<T> { T v; Box(T v){ this.v=v; } }\npublic class Main { public static void main(String[] a){ Box<Integer> b = new Box<>(5 + 6); System.out.println(b.v); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0174",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "13",
      "12",
      "14"
    ],
    "answer": "12",
    "explanation": "Diamond operator `<>` infers type parameter `<Integer>`.",
    "explanationHinglish": "Generics compile-time type safety dete hain bina casting ke.",
    "code": "class Box<T> { T v; Box(T v){ this.v=v; } }\npublic class Main { public static void main(String[] a){ Box<Integer> b = new Box<>(4 + 8); System.out.println(b.v); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0175",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "answer": "9",
    "explanation": "Diamond operator `<>` infers type parameter `<Integer>`.",
    "explanationHinglish": "Generics compile-time type safety dete hain bina casting ke.",
    "code": "class Box<T> { T v; Box(T v){ this.v=v; } }\npublic class Main { public static void main(String[] a){ Box<Integer> b = new Box<>(6 + 3); System.out.println(b.v); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0176",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "14",
      "15",
      "13",
      "16"
    ],
    "answer": "14",
    "explanation": "`? extends Number` accepts `List<Integer>` or `List<Double>` covariantly.",
    "explanationHinglish": "`? extends Number` wildcard read karne ke liye kisi bhi Number subclass list ko accept karta hai.",
    "code": "import java.util.*;\npublic class Main { static int sum(List<? extends Number> l){ int s=0; for(var n:l) s+=n.intValue(); return s; } public static void main(String[] a){ System.out.println(sum(List.of(9,5))); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0177",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "8",
      "11",
      "10",
      "9"
    ],
    "answer": "9",
    "explanation": "`? extends Number` accepts `List<Integer>` or `List<Double>` covariantly.",
    "explanationHinglish": "`? extends Number` wildcard read karne ke liye kisi bhi Number subclass list ko accept karta hai.",
    "code": "import java.util.*;\npublic class Main { static int sum(List<? extends Number> l){ int s=0; for(var n:l) s+=n.intValue(); return s; } public static void main(String[] a){ System.out.println(sum(List.of(2,7))); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0178",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "11",
      "13",
      "12",
      "14"
    ],
    "answer": "12",
    "explanation": "`? extends Number` accepts `List<Integer>` or `List<Double>` covariantly.",
    "explanationHinglish": "`? extends Number` wildcard read karne ke liye kisi bhi Number subclass list ko accept karta hai.",
    "code": "import java.util.*;\npublic class Main { static int sum(List<? extends Number> l){ int s=0; for(var n:l) s+=n.intValue(); return s; } public static void main(String[] a){ System.out.println(sum(List.of(8,4))); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0179",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "16",
      "14",
      "15",
      "13"
    ],
    "answer": "14",
    "explanation": "`? extends Number` accepts `List<Integer>` or `List<Double>` covariantly.",
    "explanationHinglish": "`? extends Number` wildcard read karne ke liye kisi bhi Number subclass list ko accept karta hai.",
    "code": "import java.util.*;\npublic class Main { static int sum(List<? extends Number> l){ int s=0; for(var n:l) s+=n.intValue(); return s; } public static void main(String[] a){ System.out.println(sum(List.of(11,3))); } }"
  },
  {
    "id": "qz-code-java-vdrill-generics-0180",
    "topic": "generics",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "18",
      "20",
      "17",
      "19"
    ],
    "answer": "18",
    "explanation": "`? extends Number` accepts `List<Integer>` or `List<Double>` covariantly.",
    "explanationHinglish": "`? extends Number` wildcard read karne ke liye kisi bhi Number subclass list ko accept karta hai.",
    "code": "import java.util.*;\npublic class Main { static int sum(List<? extends Number> l){ int s=0; for(var n:l) s+=n.intValue(); return s; } public static void main(String[] a){ System.out.println(sum(List.of(12,6))); } }"
  },
  {
    "id": "qz-code-java-vdrill-streams_lambdas-0181",
    "topic": "streams_lambdas",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "19",
      "18",
      "16",
      "17"
    ],
    "answer": "17",
    "explanation": "Streams pipeline filter and primitive `mapToInt().sum()` without boxing overhead.",
    "explanationHinglish": "Streams filter aur `mapToInt().sum()` se clean functional pipeline banti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ int s = List.of(3, 4, 10).stream().filter(v -> v >= 3).mapToInt(v -> v).sum(); System.out.println(s); } }"
  },
  {
    "id": "qz-code-java-vdrill-streams_lambdas-0182",
    "topic": "streams_lambdas",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "18",
      "16",
      "17",
      "19"
    ],
    "answer": "17",
    "explanation": "Streams pipeline filter and primitive `mapToInt().sum()` without boxing overhead.",
    "explanationHinglish": "Streams filter aur `mapToInt().sum()` se clean functional pipeline banti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ int s = List.of(7, 2, 10).stream().filter(v -> v >= 7).mapToInt(v -> v).sum(); System.out.println(s); } }"
  },
  {
    "id": "qz-code-java-vdrill-streams_lambdas-0183",
    "topic": "streams_lambdas",
    "language": "java",
    "difficulty": "medium",
    "prompt": "What does this Java snippet output?",
    "options": [
      "22",
      "21",
      "23",
      "20"
    ],
    "answer": "21",
    "explanation": "Streams pipeline filter and primitive `mapToInt().sum()` without boxing overhead.",
    "explanationHinglish": "Streams filter aur `mapToInt().sum()` se clean functional pipeline banti hai.",
    "code": "import java.util.*;\npublic class Main { public static void main(String[] a){ int s = List.of(5, 6, 10).stream().filter(v -> v >= 5).mapToInt(v -> v).sum(); System.out.println(s); } }"
  }
];

export const QUIZ_BANK: QuizQuestion[] = [...QUIZ_CHUNK_0, ...QUIZ_CHUNK_1, ...QUIZ_CHUNK_2, ...QUIZ_CHUNK_3, ...QUIZ_CHUNK_4, ...QUIZ_CHUNK_5];
