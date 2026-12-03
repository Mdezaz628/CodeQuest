import type { Challenge } from '../types';

export const CPP_CHALLENGES: Challenge[] = [
  {
    "id": "cpp-basic-syntax-001",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "quiz",
    "title": "Entry Point Function",
    "prompt": "Every standalone C++ program starts executing inside which function?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "start()",
      "main()",
      "run()",
      "init()"
    ],
    "answer": "main()",
    "hints": [
      "C++ programs require a standard entry signature.",
      "It returns an int status code.",
      "Rule to apply: Execution always begins at `int main()`."
    ],
    "explanation": "Execution always begins at `int main()`.",
    "explanationHinglish": "Samajho: Execution hamesha begins at `int main()`."
  },
  {
    "id": "cpp-basic-syntax-002",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "fill_blank",
    "title": "Statement Terminator",
    "prompt": "Complete the valid C++ hello world program.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    std::cout << \"Hi\"___\n    return 0___\n}",
    "tokens": [
      ";",
      ":",
      ".",
      ","
    ],
    "answer": [
      ";",
      ";"
    ],
    "hints": [
      "C++ statements end with a semicolon.",
      "Both cout and return need one.",
      "Rule to apply: Almost every statement in C++ must terminate with `;`."
    ],
    "explanation": "Almost every statement in C++ must terminate with `;`.",
    "explanationHinglish": "Samajho: Almost har ek statement in C++ zaroor hona chahiye — terminate with `;`."
  },
  {
    "id": "cpp-basic-syntax-003",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "predict_output",
    "title": "Single-Line Comments",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "#include <iostream>\nint main() {\n    // std::cout << \"A\";\n    std::cout << \"B\";\n    return 0;\n}",
    "answer": "B",
    "hints": [
      "Lines starting with // are ignored by the compiler.",
      "Only B runs.",
      "Rule to apply: `//` creates a single-line comment; `/*."
    ],
    "explanation": "`//` creates a single-line comment; `/* ... */` creates a block comment.",
    "explanationHinglish": "Samajho: `//` banata hai a single-line comment; `/* ... */` banata hai a block comment."
  },
  {
    "id": "cpp-basic-syntax-004",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "quiz",
    "title": "Header Include Syntax",
    "prompt": "Which directive brings standard input/output streams into a C++ file?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "options": [
      "import iostream;",
      "#include <iostream>",
      "using <iostream>;",
      "require('iostream')"
    ],
    "answer": "#include <iostream>",
    "hints": [
      "Preprocessor directives begin with `#`.",
      "Standard headers sit inside angle brackets `<>`.",
      "Rule to apply: `#include <iostream>` provides `std::cin` and `std::cout`."
    ],
    "explanation": "`#include <iostream>` provides `std::cin` and `std::cout`.",
    "explanationHinglish": "Samajho: `#include <iostream>` provides `std::cin` and `std::cout`."
  },
  {
    "id": "cpp-basic-syntax-005",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "arrange_lines",
    "title": "Valid Minimal Program",
    "prompt": "Arrange the lines to form a complete compiling C++ program that prints 42.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    return 0;",
      "int main() {",
      "}",
      "#include <iostream>",
      "    std::cout << 42;"
    ],
    "answer": [
      "#include <iostream>",
      "int main() {",
      "    std::cout << 42;",
      "    return 0;",
      "}"
    ],
    "hints": [
      "Include header first.",
      "Open main() before printing, close with `}` at the end.",
      "Rule to apply: Headers come at the top, followed by `int main() {."
    ],
    "explanation": "Headers come at the top, followed by `int main() { ... return 0; }`.",
    "explanationHinglish": "Samajho: Headers come at the top, followed by `int main() { ... return 0; }`."
  },
  {
    "id": "cpp-basic-syntax-006",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "fill_blank",
    "title": "Namespace Directive",
    "prompt": "Avoid repeating `std::` on every line using `using namespace std;`.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "#include <iostream>\n___ namespace ___;\nint main() { cout << 7; }",
    "tokens": [
      "using",
      "std",
      "include",
      "cpp"
    ],
    "answer": [
      "using",
      "std"
    ],
    "hints": [
      "Keyword `using` imports symbols from a namespace.",
      "The standard library namespace is `std`.",
      "Rule to apply: `using namespace std;` brings `std::` identifiers into the current scope."
    ],
    "explanation": "`using namespace std;` brings `std::` identifiers into the current scope.",
    "explanationHinglish": "Samajho: `using namespace std;` brings `std::` identifiers into the current scope."
  },
  {
    "id": "cpp-basic-syntax-007",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "predict_output",
    "title": "Block Scope",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "#include <iostream>\nint main() {\n    int x = 5;\n    {\n        int x = 9;\n    }\n    std::cout << x;\n    return 0;\n}",
    "answer": "5",
    "hints": [
      "Curly braces `{}` create an inner lexical scope.",
      "The inner `int x = 9` disappears when `}` closes.",
      "Rule to apply: Inner block variables shadow outer ones only until the closing brace `}`."
    ],
    "explanation": "Inner block variables shadow outer ones only until the closing brace `}`.",
    "explanationHinglish": "Samajho: Inner block variables shadow outer ones sirf until the closing brace `}`."
  },
  {
    "id": "cpp-basic-syntax-008",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "bug_hunt",
    "title": "Missing Semicolon & Header",
    "prompt": "Read an integer x and print x + 1. Fix the compile errors!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int x\n    cin >> x;\n    cout << x + 1\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int x;\n    cin >> x;\n    cout << x + 1;\n    return 0;\n}",
    "testCases": [
      {
        "input": "9\n",
        "expectedOutput": "10",
        "label": "Sample"
      },
      {
        "input": "0\n",
        "expectedOutput": "1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Check the end of `int x`.",
      "Check the end of `cout << x + 1`.",
      "Rule to apply: Every declaration and expression statement in C++ requires a trailing `;`."
    ],
    "explanation": "Every declaration and expression statement in C++ requires a trailing `;`.",
    "explanationHinglish": "Samajho: Every declaration and expression statement in C++ requires a trailing `;`."
  },
  {
    "id": "cpp-basic-syntax-009",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "quiz",
    "title": "Return Code 0 Meaning",
    "prompt": "What does `return 0;` at the end of `main()` signal to the operating system?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "An error happened",
      "Program exited successfully",
      "Restarts main()",
      "Flushes RAM"
    ],
    "answer": "Program exited successfully",
    "hints": [
      "By Unix/C++ convention, 0 means OK.",
      "Non-zero codes indicate errors.",
      "Rule to apply: Exit status `0` indicates successful execution; non-zero indicates failure."
    ],
    "explanation": "Exit status `0` indicates successful execution; non-zero indicates failure.",
    "explanationHinglish": "Samajho: Exit status `0` indicates successful execution; non-zero indicates failure."
  },
  {
    "id": "cpp-basic-syntax-010",
    "language": "cpp",
    "level": "basic",
    "topic": "syntax",
    "type": "write_code",
    "title": "Print Exact Banner",
    "prompt": "Write a complete C++ program that reads an integer `n` and prints `Score: <n>`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // your code\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    cout << \"Score: \" << n;\n    return 0;\n}",
    "testCases": [
      {
        "input": "75\n",
        "expectedOutput": "Score: 75",
        "label": "Sample"
      },
      {
        "input": "100\n",
        "expectedOutput": "Score: 100",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Declare `int n;` and read with `cin >> n;`.",
      "Chain strings and `n` with `<<`.",
      "Rule to apply: Stream insertion `<<` chains string literals and variables cleanly."
    ],
    "explanation": "Stream insertion `<<` chains string literals and variables cleanly.",
    "explanationHinglish": "Samajho: Stream insertion `<<` chains string literals and variables cleanly."
  },
  {
    "id": "cpp-basic-types-001",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "quiz",
    "title": "Single Character Quotes",
    "prompt": "Which literal has type `char` in C++?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "\"A\"",
      "'A'",
      "`A`",
      "char(A)"
    ],
    "answer": "'A'",
    "hints": [
      "Double quotes create a C-string (`const char*`).",
      "Single quotes hold one `char`.",
      "Rule to apply: Single quotes `'A'` denote a `char`; double quotes `\"A\"` denote a string literal."
    ],
    "explanation": "Single quotes `'A'` denote a `char`; double quotes `\"A\"` denote a string literal.",
    "explanationHinglish": "Samajho: Single quotes `'A'` denote a `char`; double quotes `\"A\"` denote a string literal."
  },
  {
    "id": "cpp-basic-types-002",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Integer Truncation",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    int x = 3.9;\n    std::cout << x;\n    return 0;\n}",
    "answer": "3",
    "hints": [
      "Assigning a float/double to `int` drops the decimal part.",
      "It truncates toward zero (does not round).",
      "Rule to apply: Storing `3."
    ],
    "explanation": "Storing `3.9` in an `int` truncates the fractional part, leaving `3`.",
    "explanationHinglish": "Samajho: Storing `3.9` in an `int` truncates the fractional part, leaving `3`."
  },
  {
    "id": "cpp-basic-types-003",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "fill_blank",
    "title": "Read-Only Constant",
    "prompt": "Declare `MAX_HP` so it cannot be reassigned later.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "___ int MAX_HP = 100;",
    "tokens": [
      "const",
      "final",
      "static",
      "let"
    ],
    "answer": [
      "const"
    ],
    "hints": [
      "C++ uses `const` (not `final` or `let`).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`const` makes a variable immutable after initialization.",
    "explanationHinglish": "Samajho: `const` makes a variable immutable (in-place change ho sakta hai) (change nahi ho sakta) ke baad initialization."
  },
  {
    "id": "cpp-basic-types-004",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Type Deduction with auto",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nint main() {\n    auto a = 5;\n    auto b = 2.5;\n    std::cout << a + b;\n    return 0;\n}",
    "answer": "7.5",
    "hints": [
      "`auto` deduces `int` for 5 and `double` for 2.5.",
      "`int + double` promotes to `double`.",
      "Rule to apply: `auto` lets the compiler infer the exact static type at compile time."
    ],
    "explanation": "`auto` lets the compiler infer the exact static type at compile time.",
    "explanationHinglish": "Samajho: `auto` lets the compiler infer the exact static type at compile time."
  },
  {
    "id": "cpp-basic-types-005",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "arrange_lines",
    "title": "Boolean Flag Print",
    "prompt": "Arrange lines to declare a boolean flag and print `true` using boolalpha.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "std::cout << ready;",
      "bool ready = true;",
      "std::cout << std::boolalpha;"
    ],
    "answer": [
      "bool ready = true;",
      "std::cout << std::boolalpha;",
      "std::cout << ready;"
    ],
    "hints": [
      "Declare `ready` first.",
      "Enable `std::boolalpha` before printing `ready`.",
      "Rule to apply: Without `std::boolalpha`, booleans print as `1` or `0`."
    ],
    "explanation": "Without `std::boolalpha`, booleans print as `1` or `0`.",
    "explanationHinglish": "Samajho: Without `std::boolalpha`, booleans print as `1` or `0`."
  },
  {
    "id": "cpp-basic-types-006",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "quiz",
    "title": "Large Integer Type",
    "prompt": "Which built-in C++ integer type safely holds numbers around `10^15` (1 quadrillion)?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "options": [
      "short",
      "int",
      "long long",
      "char"
    ],
    "answer": "long long",
    "hints": [
      "32-bit `int` maxes out around `2.14 * 10^9`.",
      "`long long` is at least 64 bits (up to ~9e18).",
      "Rule to apply: Use `long long` when values may exceed 2 billion (~2^31 - 1)."
    ],
    "explanation": "Use `long long` when values may exceed 2 billion (~2^31 - 1).",
    "explanationHinglish": "Samajho: Use `long long` jab values may exceed 2 billion (~2^31 - 1)."
  },
  {
    "id": "cpp-basic-types-007",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "fill_blank",
    "title": "Explicit Static Cast",
    "prompt": "Force floating-point division of two ints `a` and `b`.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "int a = 5, b = 2;\ndouble res = ___<double>(a) / b;",
    "tokens": [
      "static_cast",
      "cast",
      "convert",
      "dynamic_cast"
    ],
    "answer": [
      "static_cast"
    ],
    "hints": [
      "C++ prefers `static_cast<T>(expr)` over C-style `(T)expr`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`static_cast<double>(a)` avoids integer truncation safely at compile time.",
    "explanationHinglish": "Samajho: `static_cast<double>(a)` avoid karta hai integer truncation safely at compile time."
  },
  {
    "id": "cpp-basic-types-008",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "bug_hunt",
    "title": "Overflow & Precision Bug",
    "prompt": "Read two ints `a` and `b` and print their exact average (e.g. `5` and `2` -> `3.5`). Currently prints `3`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    double avg = (a + b) / 2;\n    cout << avg;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    double avg = (a + b) / 2.0;\n    cout << avg;\n    return 0;\n}",
    "testCases": [
      {
        "input": "5 2\n",
        "expectedOutput": "3.5",
        "label": "Sample"
      },
      {
        "input": "10 4\n",
        "expectedOutput": "7",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`(a + b) / 2` divides an int by an int BEFORE converting to double!",
      "Divide by `2.0` instead of `2`.",
      "Rule to apply: Integer division runs before assignment to `double`; dividing by `2."
    ],
    "explanation": "Integer division runs before assignment to `double`; dividing by `2.0` triggers floating division.",
    "explanationHinglish": "Samajho: Integer division run hota hai se pehle assignment to `double`; dividing by `2.0` triggers floating division."
  },
  {
    "id": "cpp-basic-types-009",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Char ASCII Arithmetic",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint main() {\n    char c = 'a' + 2;\n    std::cout << c;\n    return 0;\n}",
    "answer": "c",
    "hints": [
      "Characters are stored as ASCII numbers.",
      "'a' + 1 is 'b', 'a' + 2 is 'c'.",
      "Rule to apply: Adding an integer offset to `'a'` shifts through contiguous lowercase ASCII codes."
    ],
    "explanation": "Adding an integer offset to `'a'` shifts through contiguous lowercase ASCII codes.",
    "explanationHinglish": "Samajho: Adding an integer offset to `'a'` shifts ke through contiguous lowercase ASCII codes."
  },
  {
    "id": "cpp-basic-types-010",
    "language": "cpp",
    "level": "basic",
    "topic": "types",
    "type": "write_code",
    "title": "64-Bit Product",
    "prompt": "Read two integers `a` and `b` (up to 10^9 each) and print `a * b` without 32-bit overflow.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // read a and b safely\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << a * b;\n    return 0;\n}",
    "testCases": [
      {
        "input": "100000 100000\n",
        "expectedOutput": "10000000000",
        "label": "Sample"
      },
      {
        "input": "12 10\n",
        "expectedOutput": "120",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use `long long` instead of `int`.",
      "10^5 * 10^5 = 10^10 overflows 32-bit int.",
      "Rule to apply: Declaring inputs as `long long` prevents 32-bit signed overflow during multiplication."
    ],
    "explanation": "Declaring inputs as `long long` prevents 32-bit signed overflow during multiplication.",
    "explanationHinglish": "Samajho: Declaring inputs as `long long` rokta hai 32-bit signed overflow during multiplication."
  },
  {
    "id": "cpp-basic-io-001",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "fill_blank",
    "title": "Stream Operators",
    "prompt": "Read `x` from `cin` and write it to `cout`.",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "int x;\ncin ___ x;\ncout ___ x;",
    "tokens": [
      ">>",
      "<<",
      "->",
      "=>"
    ],
    "answer": [
      ">>",
      "<<"
    ],
    "hints": [
      "`cin` extracts data INTO a variable (`>>`).",
      "`cout` inserts data OUT to the screen (`<<`).",
      "Rule to apply: Stream arrows point in data-flow direction: `cin >> var` and `cout << expr`."
    ],
    "explanation": "Stream arrows point in data-flow direction: `cin >> var` and `cout << expr`.",
    "explanationHinglish": "Samajho: Stream arrows point in data-flow direction: `cin >> var` and `cout << expr`."
  },
  {
    "id": "cpp-basic-io-002",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "Chained Output",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"XP:\" << 10 + 5 << \"!\";\n    return 0;\n}",
    "answer": "XP:15!",
    "hints": [
      "`<<` prints adjacent values with NO automatic space.",
      "`10 + 5` evaluates to `15`.",
      "Rule to apply: Unlike Python `print(a, b)`, `cout << a << b` adds no spaces unless you insert them."
    ],
    "explanation": "Unlike Python `print(a, b)`, `cout << a << b` adds no spaces unless you insert them.",
    "explanationHinglish": "Samajho: Unlike Python `print(a, b)`, `cout << a << b` adds no spaces unless you insert them."
  },
  {
    "id": "cpp-basic-io-003",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "quiz",
    "title": "`\\n` vs `std::endl`",
    "prompt": "Why do competitive programmers prefer `'\\n'` over `std::endl` in tight loops?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "endl doesn't print a newline",
      "endl flushes the output buffer every time, slowing I/O down",
      "'\\n' clears stdin",
      "endl only works on Windows"
    ],
    "answer": "endl flushes the output buffer every time, slowing I/O down",
    "hints": [
      "Flushing stdout on 100,000 lines adds huge syscall overhead.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`'\\n'` inserts a newline without forcing an immediate buffer flush like `std::endl`.",
    "explanationHinglish": "Samajho: `'\\n'` inserts a newline bina forcing an immediate buffer flush like `std::endl`."
  },
  {
    "id": "cpp-basic-io-004",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "cin Whitespace Stop",
    "prompt": "If stdin is `Hello World`, what does `string s; cin >> s; cout << s;` print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    // imagine stdin is \"Hello World\"\n    cout << \"Hello\";\n    return 0;\n}",
    "answer": "Hello",
    "hints": [
      "`cin >> s` stops at the first whitespace character.",
      "Use `getline(cin, s)` to read spaces too.",
      "Rule to apply: `cin >>` reads a single whitespace-delimited token."
    ],
    "explanation": "`cin >>` reads a single whitespace-delimited token.",
    "explanationHinglish": "Samajho: `cin >>` reads a single whitespace-delimited token."
  },
  {
    "id": "cpp-basic-io-005",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "arrange_lines",
    "title": "Two-Number Adder",
    "prompt": "Order lines to read two integers and print `Sum = <total>`.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "int total = a + b;",
      "cin >> a >> b;",
      "cout << \"Sum = \" << total;",
      "int a, b;"
    ],
    "answer": [
      "int a, b;",
      "cin >> a >> b;",
      "int total = a + b;",
      "cout << \"Sum = \" << total;"
    ],
    "hints": [
      "Declare variables before reading into them.",
      "Compute total before printing.",
      "Rule to apply: Chaining `cin >> a >> b` reads whitespace-separated inputs in order."
    ],
    "explanation": "Chaining `cin >> a >> b` reads whitespace-separated inputs in order.",
    "explanationHinglish": "Samajho: Chaining `cin >> a >> b` reads whitespace-separated inputs in order."
  },
  {
    "id": "cpp-basic-io-006",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "fill_blank",
    "title": "Read Full Line With Spaces",
    "prompt": "Read an entire line including spaces into `title`.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "string title;\n___(cin, title);",
    "tokens": [
      "getline",
      "readline",
      "cin.line",
      "scan"
    ],
    "answer": [
      "getline"
    ],
    "hints": [
      "`<string>` provides a free function `getline(stream, str)`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::getline(std::cin, str)` reads until newline instead of stopping at spaces.",
    "explanationHinglish": "Samajho: `std::getline(std::cin, str)` reads until newline ke bajaye stopping at spaces."
  },
  {
    "id": "cpp-basic-io-007",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "quiz",
    "title": "Mixing `cin >>` and `getline`",
    "prompt": "What happens if you call `getline(cin, line)` right after `cin >> n;`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Works automatically",
      "getline reads the leftover '\\n' from the first line and returns empty string",
      "Skips the next 2 lines",
      "Throws exception"
    ],
    "answer": "getline reads the leftover '\\n' from the first line and returns empty string",
    "hints": [
      "`cin >> n` leaves the trailing newline character sitting in the input buffer.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Call `cin.ignore()` or `getline(cin >> ws, line)` after `cin >>` to consume the leftover newline.",
    "explanationHinglish": "Samajho: Call `cin.ignore()` or `getline(cin >> ws, line)` ke baad `cin >>` to consume the leftover newline."
  },
  {
    "id": "cpp-basic-io-008",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "bug_hunt",
    "title": "Space-Separated Print Bug",
    "prompt": "Read two integers `a` and `b` and print them separated by a space (e.g. `3 7`). Right now it prints `37`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a << b;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a << \" \" << b;\n    return 0;\n}",
    "testCases": [
      {
        "input": "3 7\n",
        "expectedOutput": "3 7",
        "label": "Sample"
      },
      {
        "input": "10 20\n",
        "expectedOutput": "10 20",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`cout << a << b` joins outputs with no gap.",
      "Insert `\" \"` between `a` and `b`.",
      "Rule to apply: Always explicitly output `\" \"` between values in C++ streams."
    ],
    "explanation": "Always explicitly output `\" \"` between values in C++ streams.",
    "explanationHinglish": "Samajho: Hamesha explicitly output `\" \"` ke beech values in C++ streams."
  },
  {
    "id": "cpp-basic-io-009",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "Fixed Decimal Precision",
    "prompt": "What does `cout << fixed << setprecision(2) << 3.5;` output?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    cout << fixed << setprecision(2) << 3.5;\n    return 0;\n}",
    "answer": "3.50",
    "hints": [
      "`fixed` + `setprecision(2)` forces exactly 2 digits after the decimal point.",
      "Pads trailing zero -> 3.50.",
      "Rule to apply: `<iomanip>` manipulators `fixed` and `setprecision(n)` format floats cleanly."
    ],
    "explanation": "`<iomanip>` manipulators `fixed` and `setprecision(n)` format floats cleanly.",
    "explanationHinglish": "Samajho: `<iomanip>` manipulators `fixed` and `setprecision(n)` format floats cleanly."
  },
  {
    "id": "cpp-basic-io-010",
    "language": "cpp",
    "level": "basic",
    "topic": "input_output",
    "type": "write_code",
    "title": "Swap Echo",
    "prompt": "Read two integers `a` and `b` and print them in reverse order separated by ` - ` (e.g., `20 - 10`).",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << b << \" - \" << a;\n    return 0;\n}",
    "testCases": [
      {
        "input": "10 20\n",
        "expectedOutput": "20 - 10",
        "label": "Sample"
      },
      {
        "input": "1 9\n",
        "expectedOutput": "9 - 1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Read a and b with `cin >> a >> b;`.",
      "Print `b`, then `\" - \"`, then `a`.",
      "Rule to apply: Print `b` before `a` with the exact separator string."
    ],
    "explanation": "Print `b` before `a` with the exact separator string.",
    "explanationHinglish": "Samajho: Print `b` se pehle `a` with the exact separator string."
  },
  {
    "id": "cpp-basic-operators-001",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Integer Division",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\nint main() {\n    std::cout << 9 / 4 << \" \" << 9 % 4;\n    return 0;\n}",
    "answer": "2 1",
    "hints": [
      "Both 9 and 4 are `int`, so `/` performs integer division -> 2.",
      "`%` gives remainder -> 1.",
      "Rule to apply: Dividing two integers in C++ truncates fractional parts; `%` gives the remainder."
    ],
    "explanation": "Dividing two integers in C++ truncates fractional parts; `%` gives the remainder.",
    "explanationHinglish": "Samajho: Dividing two integers in C++ truncates fractional parts; `%` deta hai the remainder."
  },
  {
    "id": "cpp-basic-operators-002",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Pre vs Post Increment",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    int x = 5;\n    int y = x++;\n    int z = ++x;\n    std::cout << y << \" \" << z;\n    return 0;\n}",
    "answer": "5 7",
    "hints": [
      "`x++` returns old value (5) then increments x to 6.",
      "`++x` increments x to 7 then returns 7.",
      "Rule to apply: Post-increment (`x++`) yields the old value; pre-increment (`++x`) yields the updated value."
    ],
    "explanation": "Post-increment (`x++`) yields the old value; pre-increment (`++x`) yields the updated value.",
    "explanationHinglish": "Samajho: Post-increment (`x++`) deta hai the old value; pre-increment (`++x`) deta hai the updated value."
  },
  {
    "id": "cpp-basic-operators-003",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "quiz",
    "title": "Logical AND in C++",
    "prompt": "Which operator stands for logical AND in C++?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "and",
      "&&",
      "&",
      "||"
    ],
    "answer": "&&",
    "hints": [
      "`&` is bitwise AND.",
      "`&&` is boolean short-circuit AND.",
      "Rule to apply: Use `&&` for boolean AND and `||` for boolean OR (`&` and `|` are bitwise)."
    ],
    "explanation": "Use `&&` for boolean AND and `||` for boolean OR (`&` and `|` are bitwise).",
    "explanationHinglish": "Samajho: Use `&&` for boolean AND and `||` for boolean OR (`&` and `|` are bitwise)."
  },
  {
    "id": "cpp-basic-operators-004",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "fill_blank",
    "title": "Modulo Even Check",
    "prompt": "Check whether integer `n` is divisible by 3.",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "bool div3 = (n ___ 3 ___ 0);",
    "tokens": [
      "%",
      "==",
      "/",
      "="
    ],
    "answer": [
      "%",
      "=="
    ],
    "hints": [
      "Remainder 0 means evenly divisible.",
      "Compare with `==`, never `=`.",
      "Rule to apply: `n % 3 == 0` evaluates to `true` when 3 divides `n` evenly."
    ],
    "explanation": "`n % 3 == 0` evaluates to `true` when 3 divides `n` evenly.",
    "explanationHinglish": "Samajho: `n % 3 == 0` ka result hota hai `true` jab 3 divides `n` evenly."
  },
  {
    "id": "cpp-basic-operators-005",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "arrange_lines",
    "title": "Compound Update",
    "prompt": "Arrange lines to double `hp`, subtract 10, and print `hp`.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "hp -= 10;",
      "std::cout << hp;",
      "int hp = 25;",
      "hp *= 2;"
    ],
    "answer": [
      "int hp = 25;",
      "hp *= 2;",
      "hp -= 10;",
      "std::cout << hp;"
    ],
    "hints": [
      "Initialize hp = 25 first.",
      "Doubling (50) then subtracting 10 gives 40.",
      "Rule to apply: Compound assignment operators `*=`, `+=`, `-=` modify variables in place."
    ],
    "explanation": "Compound assignment operators `*=`, `+=`, `-=` modify variables in place.",
    "explanationHinglish": "Samajho: Compound assignment operators `*=`, `+=`, `-=` modify variables in place."
  },
  {
    "id": "cpp-basic-operators-006",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Bitwise Shift Power of 2",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "#include <iostream>\nint main() {\n    std::cout << (1 << 4);\n    return 0;\n}",
    "answer": "16",
    "hints": [
      "Left-shifting 1 by k bits computes 2^k.",
      "1 << 4 = 2^4 = 16.",
      "Rule to apply: `1 << k` shifts bit 1 left by `k` positions, yielding `2^k`."
    ],
    "explanation": "`1 << k` shifts bit 1 left by `k` positions, yielding `2^k`.",
    "explanationHinglish": "Samajho: `1 << k` shifts bit 1 left by `k` positions, yielding `2^k`."
  },
  {
    "id": "cpp-basic-operators-007",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "quiz",
    "title": "Chained Comparison Trap!",
    "prompt": "What does `int x = 5; bool ok = (10 < x < 20);` evaluate to in C++?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "false (0)",
      "true (1) — bug!",
      "Compile error",
      "Undefined"
    ],
    "answer": "true (1) — bug!",
    "hints": [
      "C++ does NOT chain comparisons like Python!",
      "`10 < 5` evaluates to `false` (0), then `0 < 20` is `true`!",
      "Rule to apply: Always write `10 < x && x < 20` in C++, because `<` groups left-to-right into `(10 < x) < 20`."
    ],
    "explanation": "Always write `10 < x && x < 20` in C++, because `<` groups left-to-right into `(10 < x) < 20`.",
    "explanationHinglish": "Samajho: Hamesha write `10 < x && x < 20` in C++, kyunki `<` groups left-to-right into `(10 < x) < 20`."
  },
  {
    "id": "cpp-basic-operators-008",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "bug_hunt",
    "title": "Assignment Inside If Bug",
    "prompt": "Read integer `n`. Print `ZERO` if `n == 0`, else `NONZERO`. Fix the sneaky `=` bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n = 0) cout << \"ZERO\";\n    else cout << \"NONZERO\";\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n == 0) cout << \"ZERO\";\n    else cout << \"NONZERO\";\n    return 0;\n}",
    "testCases": [
      {
        "input": "0\n",
        "expectedOutput": "ZERO",
        "label": "Sample"
      },
      {
        "input": "7\n",
        "expectedOutput": "NONZERO",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`n = 0` assigns 0 to n and evaluates to false!",
      "Use `==` for equality.",
      "Rule to apply: Using `=` instead of `==` inside `if` overwrites the variable and tests the assigned value."
    ],
    "explanation": "Using `=` instead of `==` inside `if` overwrites the variable and tests the assigned value.",
    "explanationHinglish": "Samajho: Using `=` ke bajaye `==` ke andar `if` overwrites the variable and tests the assigned value."
  },
  {
    "id": "cpp-basic-operators-009",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "fill_blank",
    "title": "Ternary Operator",
    "prompt": "Pick the larger of `a` and `b` using the ternary operator.",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "int mx = (a > b) ___ a ___ b;",
    "tokens": [
      "?",
      ":",
      "if",
      "else"
    ],
    "answer": [
      "?",
      ":"
    ],
    "hints": [
      "Syntax is `condition ? true_val : false_val`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "C++ ternary expression uses `?` and `:`.",
    "explanationHinglish": "Samajho: C++ ternary expression uses `?` and `:`."
  },
  {
    "id": "cpp-basic-operators-010",
    "language": "cpp",
    "level": "basic",
    "topic": "operators",
    "type": "write_code",
    "title": "Digit Sum of 2-Digit Number",
    "prompt": "Read a 2-digit positive integer `n` (10..99) and print the sum of its two digits.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    cout << (n / 10) + (n % 10);\n    return 0;\n}",
    "testCases": [
      {
        "input": "47\n",
        "expectedOutput": "11",
        "label": "Sample"
      },
      {
        "input": "90\n",
        "expectedOutput": "9",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Tens digit is `n / 10`.",
      "Ones digit is `n % 10`.",
      "Rule to apply: Combining integer `/` and `%` splits base-10 digits cleanly."
    ],
    "explanation": "Combining integer `/` and `%` splits base-10 digits cleanly.",
    "explanationHinglish": "Samajho: Combining integer `/` and `%` splits base-10 digits cleanly."
  },
  {
    "id": "cpp-basic-cond-001",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "fill_blank",
    "title": "If / Else If Syntax",
    "prompt": "Complete the branching syntax with required parentheses.",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "int x = 10;\n___ (x > 5) {\n    cout << \"big\";\n} ___ {\n    cout << \"small\";\n}",
    "tokens": [
      "if",
      "else",
      "elif",
      "then"
    ],
    "answer": [
      "if",
      "else"
    ],
    "hints": [
      "C++ wraps conditions in `(...)`.",
      "Use `else` (never `elif`) in C++.",
      "Rule to apply: C++ uses `if (."
    ],
    "explanation": "C++ uses `if (...) { ... } else if (...) { ... } else { ... }`.",
    "explanationHinglish": "Samajho: C++ uses `if (...) { ... } else if (...) { ... } else { ... }`."
  },
  {
    "id": "cpp-basic-cond-002",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "Switch Fallthrough Trap",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    int k = 1;\n    switch (k) {\n        case 1: std::cout << \"A\";\n        case 2: std::cout << \"B\"; break;\n        default: std::cout << \"C\";\n    }\n    return 0;\n}",
    "answer": "AB",
    "hints": [
      "Notice `case 1` has NO `break;`!",
      "Execution falls straight through into `case 2` until `break;`.",
      "Rule to apply: Without `break;`, a `switch` case falls through into subsequent cases."
    ],
    "explanation": "Without `break;`, a `switch` case falls through into subsequent cases.",
    "explanationHinglish": "Samajho: Without `break;`, a `switch` case falls ke through into subsequent cases."
  },
  {
    "id": "cpp-basic-cond-003",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "quiz",
    "title": "Dangling Else Rule",
    "prompt": "In nested `if (a) if (b) x(); else y();` without braces, which `if` does `else` belong to?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "The outer `if (a)`",
      "The nearest inner `if (b)`",
      "Compile error",
      "Both"
    ],
    "answer": "The nearest inner `if (b)`",
    "hints": [
      "Always wrap multi-line or nested branches in `{}`.",
      "`else` pairs with the closest unmatched `if`.",
      "Rule to apply: `else` always binds to the innermost preceding `if`; braces prevent ambiguity."
    ],
    "explanation": "`else` always binds to the innermost preceding `if`; braces prevent ambiguity.",
    "explanationHinglish": "Samajho: `else` hamesha binds to the innermost preceding `if`; braces prevent ambiguity."
  },
  {
    "id": "cpp-basic-cond-004",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "Range Check With &&",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nint main() {\n    int temp = 22;\n    if (temp >= 18 && temp <= 26) std::cout << \"OK\";\n    else std::cout << \"ALERT\";\n    return 0;\n}",
    "answer": "OK",
    "hints": [
      "22 >= 18 is true AND 22 <= 26 is true.",
      "Prints OK.",
      "Rule to apply: Use `&&` to ensure both lower and upper bounds hold."
    ],
    "explanation": "Use `&&` to ensure both lower and upper bounds hold.",
    "explanationHinglish": "Samajho: Use `&&` to ensure both lower and upper bounds hold."
  },
  {
    "id": "cpp-basic-cond-005",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "arrange_lines",
    "title": "Even or Odd Branch",
    "prompt": "Arrange lines to print `EVEN` when `n % 2 == 0` and `ODD` otherwise.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "} else {",
      "int n = 7;",
      "    std::cout << \"ODD\";",
      "if (n % 2 == 0) {",
      "}",
      "    std::cout << \"EVEN\";"
    ],
    "answer": [
      "int n = 7;",
      "if (n % 2 == 0) {",
      "    std::cout << \"EVEN\";",
      "} else {",
      "    std::cout << \"ODD\";",
      "}"
    ],
    "hints": [
      "Declare `n` first.",
      "Put EVEN inside the `if` block and ODD inside `else`.",
      "Rule to apply: Modulo 2 with `== 0` separates even and odd integers."
    ],
    "explanation": "Modulo 2 with `== 0` separates even and odd integers.",
    "explanationHinglish": "Samajho: Modulo 2 with `== 0` separates even and odd integers."
  },
  {
    "id": "cpp-basic-cond-006",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "fill_blank",
    "title": "Switch Default Branch",
    "prompt": "Handle unmatched cases in a switch block.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "switch (cmd) {\n    case 'q': return 0;\n    ___: cout << \"unknown\";\n}",
    "tokens": [
      "default",
      "else",
      "other",
      "catch"
    ],
    "answer": [
      "default"
    ],
    "hints": [
      "`else` is for `if`; `switch` uses a different label.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`default:` catches any switch value not matched by a `case`.",
    "explanationHinglish": "Samajho: `default:` catches any switch value not matched by a `case`."
  },
  {
    "id": "cpp-basic-cond-007",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "quiz",
    "title": "Switch Supported Types",
    "prompt": "Which type CANNOT be switched on directly in C++ `switch (val)`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "int",
      "char",
      "std::string",
      "enum"
    ],
    "answer": "std::string",
    "hints": [
      "`switch` requires integral or enumeration types.",
      "Strings need `if / else if` chains or a map.",
      "Rule to apply: C++ `switch` works only on integral/enum values, not `std::string`."
    ],
    "explanation": "C++ `switch` works only on integral/enum values, not `std::string`.",
    "explanationHinglish": "Samajho: C++ `switch` works sirf on integral/enum values, not `std::string`."
  },
  {
    "id": "cpp-basic-cond-008",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "bug_hunt",
    "title": "Missing Braces Bug",
    "prompt": "Read integer `n`. If `n > 0` print `POS` and then `DONE`; otherwise print ONLY `DONE`. Right now negative inputs do something weird or vice versa — wait: fix so if `n > 0` it prints `POS` then `DONE` on one line, and if `n <= 0` prints `NEG`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n > 0)\n        cout << \"POS \";\n        cout << \"DONE\";\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n > 0) {\n        cout << \"POS \";\n        cout << \"DONE\";\n    } else {\n        cout << \"NEG\";\n    }\n    return 0;\n}",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "POS DONE",
        "label": "Sample"
      },
      {
        "input": "-2\n",
        "expectedOutput": "NEG",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Without `{}` only the FIRST statement after `if` is conditional!",
      "Wrap both lines in `{}` and add `else`.",
      "Rule to apply: Indentation has no meaning to the C++ compiler; multi-statement blocks need `{ }`."
    ],
    "explanation": "Indentation has no meaning to the C++ compiler; multi-statement blocks need `{ }`.",
    "explanationHinglish": "Samajho: Indentation has no meaning to the C++ compiler; multi-statement blocks need `{ }`."
  },
  {
    "id": "cpp-basic-cond-009",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "Short-Circuit Guard",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint main() {\n    int x = 0;\n    if (x != 0 && 10 / x > 1) std::cout << \"Y\";\n    else std::cout << \"N\";\n    return 0;\n}",
    "answer": "N",
    "hints": [
      "`x != 0` is false.",
      "`&&` stops immediately without evaluating `10 / x`.",
      "Rule to apply: Short-circuit evaluation prevents division by zero when guarding with `x != 0 &&."
    ],
    "explanation": "Short-circuit evaluation prevents division by zero when guarding with `x != 0 && ...`.",
    "explanationHinglish": "Samajho: Short-circuit evaluation rokta hai division by zero jab guarding with `x != 0 && ...`."
  },
  {
    "id": "cpp-basic-cond-010",
    "language": "cpp",
    "level": "basic",
    "topic": "conditions",
    "type": "write_code",
    "title": "Leap Year Check",
    "prompt": "Read an integer year `y` and print `YES` if it is a leap year (divisible by 400, OR divisible by 4 and not 100), else `NO`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int y;\n    cin >> y;\n    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) cout << \"YES\";\n    else cout << \"NO\";\n    return 0;\n}",
    "testCases": [
      {
        "input": "2024\n",
        "expectedOutput": "YES",
        "label": "Sample"
      },
      {
        "input": "1900\n",
        "expectedOutput": "NO",
        "hidden": true,
        "label": "Hidden 1"
      },
      {
        "input": "2000\n",
        "expectedOutput": "YES",
        "hidden": true,
        "label": "Hidden 2"
      }
    ],
    "hints": [
      "Combine `(y % 400 == 0)` with `||`.",
      "Check `(y % 4 == 0 && y % 100 != 0)`.",
      "Rule to apply: Century years like 1900 are only leap years when divisible by 400."
    ],
    "explanation": "Century years like 1900 are only leap years when divisible by 400.",
    "explanationHinglish": "Samajho: Century years like 1900 are sirf leap years jab divisible by 400."
  },
  {
    "id": "cpp-basic-loops-001",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Standard For Loop",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\nint main() {\n    for (int i = 0; i < 4; i++) {\n        std::cout << i;\n    }\n    return 0;\n}",
    "answer": "0123",
    "hints": [
      "Starts at i=0.",
      "Runs while i < 4 (so 0, 1, 2, 3).",
      "Rule to apply: A C++ `for (init; cond; step)` loop checks `cond` before every iteration."
    ],
    "explanation": "A C++ `for (init; cond; step)` loop checks `cond` before every iteration.",
    "explanationHinglish": "Samajho: A C++ `for (init; cond; step)` loop check karta hai `cond` se pehle har ek iteration."
  },
  {
    "id": "cpp-basic-loops-002",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "fill_blank",
    "title": "For Loop Header Parts",
    "prompt": "Print even numbers 2, 4, 6 using a for loop.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "for (int i = 2; i <= 6; i ___ 2) {\n    cout << i << \" \";\n}",
    "tokens": [
      "+=",
      "++",
      "=",
      "*="
    ],
    "answer": [
      "+="
    ],
    "hints": [
      "`i++` only adds 1.",
      "Use `+=` to step by 2.",
      "Rule to apply: The third clause of a `for` header can update `i` by any step like `i += 2`."
    ],
    "explanation": "The third clause of a `for` header can update `i` by any step like `i += 2`.",
    "explanationHinglish": "Samajho: The third clause of a `for` header can update `i` by any step like `i += 2`."
  },
  {
    "id": "cpp-basic-loops-003",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "quiz",
    "title": "do-while Guarantee",
    "prompt": "How many times is the body of a `do { ... } while (cond);` loop guaranteed to run?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "0 times",
      "At least 1 time",
      "At least 2 times",
      "Depends on compiler"
    ],
    "answer": "At least 1 time",
    "hints": [
      "`do-while` checks the condition AFTER executing the body.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`do { ... } while (cond);` always executes its body once before testing `cond`.",
    "explanationHinglish": "Samajho: `do { ... } jabki (cond);` hamesha execute hota hai its body once se pehle testing `cond`."
  },
  {
    "id": "cpp-basic-loops-004",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Continue Inside For",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        if (i == 3) continue;\n        std::cout << i;\n    }\n    return 0;\n}",
    "answer": "124",
    "hints": [
      "When i == 3, `continue` skips `cout` and moves to `i++`.",
      "Prints 1, 2, 4.",
      "Rule to apply: `continue` jumps to the loop update step (`i++`), skipping remaining body statements."
    ],
    "explanation": "`continue` jumps to the loop update step (`i++`), skipping remaining body statements.",
    "explanationHinglish": "Samajho: `continue` jumps to the loop update step (`i++`), skipping remaining body statements."
  },
  {
    "id": "cpp-basic-loops-005",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "arrange_lines",
    "title": "Sum 1 to N",
    "prompt": "Arrange lines to compute the sum of 1..5 in `total`.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    total += i;",
      "int total = 0;",
      "std::cout << total;",
      "}",
      "for (int i = 1; i <= 5; i++) {"
    ],
    "answer": [
      "int total = 0;",
      "for (int i = 1; i <= 5; i++) {",
      "    total += i;",
      "}",
      "std::cout << total;"
    ],
    "hints": [
      "Initialize `total = 0` before the loop.",
      "Print after `}` closes the loop.",
      "Rule to apply: Accumulators must be initialized before entering the loop."
    ],
    "explanation": "Accumulators must be initialized before entering the loop.",
    "explanationHinglish": "Samajho: Accumulators zaroor hona chahiye — be initialized se pehle entering the loop."
  },
  {
    "id": "cpp-basic-loops-006",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "fill_blank",
    "title": "Range-Based For Loop",
    "prompt": "Iterate cleanly over every integer in `nums`.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "int nums[] = {3, 6, 9};\nfor (int x ___ nums) {\n    cout << x;\n}",
    "tokens": [
      ":",
      "in",
      "of",
      "->"
    ],
    "answer": [
      ":"
    ],
    "hints": [
      "Python uses `in`; modern C++ uses a single punctuation symbol.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "C++11 range-based `for (type var : container)` reads `:`, meaning 'in'.",
    "explanationHinglish": "Samajho: C++11 range-based `for (type var : container)` reads `:`, meaning 'in'."
  },
  {
    "id": "cpp-basic-loops-007",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "quiz",
    "title": "Stray Semicolon Trap",
    "prompt": "What happens with `for (int i = 0; i < 5; i++); cout << i;`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Prints 01234",
      "Semicolon creates an empty loop body, then compile error on `i` out of scope",
      "Prints 5",
      "Infinite loop"
    ],
    "answer": "Semicolon creates an empty loop body, then compile error on `i` out of scope",
    "hints": [
      "The `;` right after `)` acts as the entire loop body!",
      "`i` only exists inside the `for` scope.",
      "Rule to apply: An accidental semicolon after `for (."
    ],
    "explanation": "An accidental semicolon after `for (...)` makes the loop body empty!",
    "explanationHinglish": "Samajho: An accidental semicolon ke baad `for (...)` makes the loop body empty!"
  },
  {
    "id": "cpp-basic-loops-008",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "bug_hunt",
    "title": "Infinite While Bug",
    "prompt": "Read integer `n` (>= 1) and print countdown `n ... 1` space-separated. Right now it prints `n` forever!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    while (n > 0) {\n        cout << n << \" \";\n    }\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    while (n > 0) {\n        cout << n << \" \";\n        n--;\n    }\n    return 0;\n}",
    "testCases": [
      {
        "input": "4\n",
        "expectedOutput": "4 3 2 1",
        "label": "Sample"
      },
      {
        "input": "1\n",
        "expectedOutput": "1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Nothing modifies `n` inside the loop!",
      "Add `n--;` inside the while body.",
      "Rule to apply: Every `while` loop must make progress toward making its condition false."
    ],
    "explanation": "Every `while` loop must make progress toward making its condition false.",
    "explanationHinglish": "Samajho: Every `while` loop zaroor hona chahiye — make progress toward making its condition false."
  },
  {
    "id": "cpp-basic-loops-009",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Nested Break Scope",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint main() {\n    int c = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (j == 1) break;\n            c++;\n        }\n    }\n    std::cout << c;\n    return 0;\n}",
    "answer": "3",
    "hints": [
      "`break` exits ONLY the innermost loop (`j`).",
      "For each of 3 outer iterations, `j=0` runs `c++` then `j=1` breaks.",
      "Rule to apply: `break` exits only the nearest enclosing loop or switch."
    ],
    "explanation": "`break` exits only the nearest enclosing loop or switch.",
    "explanationHinglish": "Samajho: `break` exits sirf the nearest enclosing loop or switch."
  },
  {
    "id": "cpp-basic-loops-010",
    "language": "cpp",
    "level": "basic",
    "topic": "loops",
    "type": "write_code",
    "title": "Reverse Number Digits",
    "prompt": "Read a positive integer `n` (no trailing zeros) and print its digits reversed (e.g. `123` -> `321`).",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n, rev = 0;\n    cin >> n;\n    while (n > 0) {\n        rev = rev * 10 + (n % 10);\n        n /= 10;\n    }\n    cout << rev;\n    return 0;\n}",
    "testCases": [
      {
        "input": "1234\n",
        "expectedOutput": "4321",
        "label": "Sample"
      },
      {
        "input": "95\n",
        "expectedOutput": "59",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Extract last digit with `n % 10`.",
      "Build `rev = rev * 10 + digit`, then `n /= 10`.",
      "Rule to apply: Peeling digits with `% 10` and `/= 10` reverses any positive integer in O(digits) steps."
    ],
    "explanation": "Peeling digits with `% 10` and `/= 10` reverses any positive integer in O(digits) steps.",
    "explanationHinglish": "Samajho: Peeling digits with `% 10` and `/= 10` reverses any positive integer in O(digits) steps."
  },
  {
    "id": "cpp-basic-arrays-001",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "quiz",
    "title": "Zero-Based Indexing",
    "prompt": "For `int a[4] = {10, 20, 30, 40};`, what is `a[3]`?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "30",
      "40",
      "0",
      "Out of bounds"
    ],
    "answer": "40",
    "hints": [
      "Valid indices for size 4 are 0, 1, 2, 3.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "C++ arrays are 0-indexed, so index `N - 1` is the final element.",
    "explanationHinglish": "Samajho: C++ arrays are 0-indexed, so index `N - 1` is the final element."
  },
  {
    "id": "cpp-basic-arrays-002",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "predict_output",
    "title": "Partial Initialization",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    int arr[4] = {5, 9};\n    std::cout << arr[2] << arr[3];\n    return 0;\n}",
    "answer": "00",
    "hints": [
      "When an initializer list is shorter than the array, remaining slots are zero-initialized.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Unspecified elements in a braced array initializer default to `0`.",
    "explanationHinglish": "Samajho: Unspecified elements in a braced array initializer default to `0`."
  },
  {
    "id": "cpp-basic-arrays-003",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "fill_blank",
    "title": "Array Length Formula",
    "prompt": "Compute element count of static array `nums` using `sizeof`.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "int nums[] = {2, 4, 6, 8};\nint n = sizeof(nums) / ___(nums[0]);",
    "tokens": [
      "sizeof",
      "len",
      "size",
      "count"
    ],
    "answer": [
      "sizeof"
    ],
    "hints": [
      "Total byte size divided by byte size of one element gives length.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`sizeof(arr) / sizeof(arr[0])` returns the element count of a stack-allocated array.",
    "explanationHinglish": "Samajho: `sizeof(arr) / sizeof(arr[0])` return karta hai the element count of a stack-allocated array."
  },
  {
    "id": "cpp-basic-arrays-004",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "quiz",
    "title": "Out-of-Bounds Access",
    "prompt": "What happens if you read `arr[10]` on `int arr[5]` in C++?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "options": [
      "Always throws IndexOutOfBoundsException",
      "Undefined behavior (garbage value or crash)",
      "Returns -1",
      "Resizes array automatically"
    ],
    "answer": "Undefined behavior (garbage value or crash)",
    "hints": [
      "C++ raw arrays do NOT perform runtime bounds checking for speed.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Accessing past raw array bounds causes Undefined Behavior; prefer `std::vector` or `std::array::at()` when bounds safety is needed.",
    "explanationHinglish": "Samajho: Accessing past raw array bounds causes Undefined Behavior; prefer `std::vector` or `std::array::at()` jab bounds safety is needed."
  },
  {
    "id": "cpp-basic-arrays-005",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "arrange_lines",
    "title": "Find Array Maximum",
    "prompt": "Arrange lines to find and print the maximum value in `a[3]`.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    if (a[i] > mx) mx = a[i];",
      "int mx = a[0];",
      "}",
      "int a[3] = {4, 11, 7};",
      "std::cout << mx;",
      "for (int i = 1; i < 3; i++) {"
    ],
    "answer": [
      "int a[3] = {4, 11, 7};",
      "int mx = a[0];",
      "for (int i = 1; i < 3; i++) {",
      "    if (a[i] > mx) mx = a[i];",
      "}",
      "std::cout << mx;"
    ],
    "hints": [
      "Seed `mx = a[0]` instead of `0` (safe for negative arrays too!).",
      "Loop indices 1..2.",
      "Rule to apply: Seeding `mx` with `a[0]` ensures negative arrays still report the true maximum."
    ],
    "explanation": "Seeding `mx` with `a[0]` ensures negative arrays still report the true maximum.",
    "explanationHinglish": "Samajho: Seeding `mx` with `a[0]` ensures negative arrays still report the true maximum."
  },
  {
    "id": "cpp-basic-arrays-006",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "predict_output",
    "title": "2D Array Indexing",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "#include <iostream>\nint main() {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    std::cout << m[1][0] + m[0][2];\n    return 0;\n}",
    "answer": "7",
    "hints": [
      "m[1][0] is row 1 col 0 -> 4.",
      "m[0][2] is row 0 col 2 -> 3.",
      "Rule to apply: Row-major indexing uses `matrix[row][col]`."
    ],
    "explanation": "Row-major indexing uses `matrix[row][col]`.",
    "explanationHinglish": "Samajho: Row-major indexing uses `matrix[row][col]`."
  },
  {
    "id": "cpp-basic-arrays-007",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "fill_blank",
    "title": "std::array Safe Access",
    "prompt": "Use C++ `<array>` with bounds-checked `.at()`.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "#include <array>\nstd::array<int, 3> a = {7, 8, 9};\ncout << a.___(1);",
    "tokens": [
      "at",
      "get",
      "item",
      "index"
    ],
    "answer": [
      "at"
    ],
    "hints": [
      "Unlike `[]`, `.at()` throws `std::out_of_range` if index is invalid.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::array` keeps fixed-size performance while adding `.size()` and `.at()`.",
    "explanationHinglish": "Samajho: `std::array` rakhta hai fixed-size performance jabki adding `.size()` and `.at()`."
  },
  {
    "id": "cpp-basic-arrays-008",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "bug_hunt",
    "title": "Off-By-One Array Loop Bug",
    "prompt": "Read `n` (1..100) then `n` integers, and print their sum. Fix the out-of-bounds loop!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n, a[100], s = 0;\n    cin >> n;\n    for (int i = 0; i <= n; i++) cin >> a[i];\n    for (int i = 0; i <= n; i++) s += a[i];\n    cout << s;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n, a[100], s = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < n; i++) s += a[i];\n    cout << s;\n    return 0;\n}",
    "testCases": [
      {
        "input": "3\n4 5 6\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "2\n10 20\n",
        "expectedOutput": "30",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`i <= n` reads `n + 1` elements including uninitialized `a[n]`!",
      "Change `<=` to `<`.",
      "Rule to apply: 0-based arrays of size `n` span indices `0` through `n - 1` (`i < n`)."
    ],
    "explanation": "0-based arrays of size `n` span indices `0` through `n - 1` (`i < n`).",
    "explanationHinglish": "Samajho: 0-based arrays of size `n` span indices `0` ke through `n - 1` (`i < n`)."
  },
  {
    "id": "cpp-basic-arrays-009",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "predict_output",
    "title": "Array Decays to Pointer in Functions",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nvoid bump(int a[]) { a[0] += 5; }\nint main() {\n    int x[2] = {10, 20};\n    bump(x);\n    std::cout << x[0];\n    return 0;\n}",
    "answer": "15",
    "hints": [
      "Passing a C-array to a function passes its base address, NOT a copy!",
      "Modifications inside `bump` mutate caller's array.",
      "Rule to apply: Raw arrays decay to pointers when passed to functions, so edits mutate the original array."
    ],
    "explanation": "Raw arrays decay to pointers when passed to functions, so edits mutate the original array.",
    "explanationHinglish": "Samajho: Raw arrays decay to pointers jab passed to functions, so edits mutate the original array."
  },
  {
    "id": "cpp-basic-arrays-010",
    "language": "cpp",
    "level": "basic",
    "topic": "arrays",
    "type": "write_code",
    "title": "Reverse Print Array",
    "prompt": "Read `n` (1..100), then `n` integers, and print them in reverse order space-separated.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = n - 1; i >= 0; i--) {\n        cout << a[i] << (i > 0 ? \" \" : \"\");\n    }\n    return 0;\n}",
    "testCases": [
      {
        "input": "4\n1 2 3 4\n",
        "expectedOutput": "4 3 2 1",
        "label": "Sample"
      },
      {
        "input": "3\n9 8 7\n",
        "expectedOutput": "7 8 9",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Store inputs into `a[0..n-1]`.",
      "Loop `i` from `n - 1` down to `0`.",
      "Rule to apply: Walking an index down from `n - 1` to `0` reverses output cleanly."
    ],
    "explanation": "Walking an index down from `n - 1` to `0` reverses output cleanly.",
    "explanationHinglish": "Samajho: Walking an index down from `n - 1` to `0` reverses output cleanly."
  },
  {
    "id": "cpp-basic-strings-001",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "Mutable std::string",
    "prompt": "Unlike Python, `std::string` in C++ is mutable! What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"cat\";\n    s[0] = 'b';\n    std::cout << s;\n    return 0;\n}",
    "answer": "bat",
    "hints": [
      "`s[0] = 'b'` modifies the first character in place.",
      "Single quotes `'b'` match char type.",
      "Rule to apply: `std::string` allows direct in-place character modification via `s[i]`."
    ],
    "explanation": "`std::string` allows direct in-place character modification via `s[i]`.",
    "explanationHinglish": "Samajho: `std::string` allows direct in-place character modification via `s[i]`."
  },
  {
    "id": "cpp-basic-strings-002",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "fill_blank",
    "title": "String Length & Concat",
    "prompt": "Append \"!\" and print the new length of `s`.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "string s = \"Code\";\ns += \"!\";\ncout << s.___();",
    "tokens": [
      "size",
      "count",
      "len",
      "chars"
    ],
    "answer": [
      "size"
    ],
    "hints": [
      "`std::string` uses `.size()` or `.length()`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`.size()` and `.length()` are synonyms returning the character count.",
    "explanationHinglish": "Samajho: `.size()` and `.length()` are synonyms returning the character count."
  },
  {
    "id": "cpp-basic-strings-003",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "quiz",
    "title": "Literal Concatenation Trap",
    "prompt": "Which expression fails to compile in C++?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "string(\"a\") + \"b\"",
      "\"a\" + string(\"b\")",
      "\"a\" + \"b\"",
      "string s = \"ab\";"
    ],
    "answer": "\"a\" + \"b\"",
    "hints": [
      "Plain `\"a\"` is a `const char*` pointer, not a `std::string`.",
      "You can't add two pointers with `+`!",
      "Rule to apply: At least one side of `+` must be a `std::string` object for string concatenation."
    ],
    "explanation": "At least one side of `+` must be a `std::string` object for string concatenation.",
    "explanationHinglish": "Samajho: At least one side of `+` zaroor hona chahiye — be a `std::string` object for string concatenation."
  },
  {
    "id": "cpp-basic-strings-004",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "substr(pos, len)",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\n#include <string>\nint main() {\n    std::string s = \"CodeQuest\";\n    std::cout << s.substr(4, 5);\n    return 0;\n}",
    "answer": "Quest",
    "hints": [
      "In C++, `substr(pos, count)` takes START index and LENGTH (not stop index!).",
      "Starting at 4, take 5 chars -> Quest.",
      "Rule to apply: Watch out: C++ `substr(pos, len)` takes character count as the second argument, unlike Python slicing."
    ],
    "explanation": "Watch out: C++ `substr(pos, len)` takes character count as the second argument, unlike Python slicing.",
    "explanationHinglish": "Samajho: Watch out: C++ `substr(pos, len)` takes character count as the second argument, unlike Python slicing."
  },
  {
    "id": "cpp-basic-strings-005",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "arrange_lines",
    "title": "Check Substring Presence",
    "prompt": "Arrange lines to check if `\"py\"` is inside `s` using `std::string::npos`.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "    std::cout << \"FOUND\";",
      "if (s.find(\"py\") != std::string::npos) {",
      "}",
      "std::string s = \"happy\";"
    ],
    "answer": [
      "std::string s = \"happy\";",
      "if (s.find(\"py\") != std::string::npos) {",
      "    std::cout << \"FOUND\";",
      "}"
    ],
    "hints": [
      "Define `s` first.",
      "`find()` returns `string::npos` when not found.",
      "Rule to apply: `s."
    ],
    "explanation": "`s.find(sub) != std::string::npos` is the standard idiom for substring search.",
    "explanationHinglish": "Samajho: `s.find(sub) != std::string::npos` is the standard idiom for substring search."
  },
  {
    "id": "cpp-basic-strings-006",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "fill_blank",
    "title": "Append Character",
    "prompt": "Push a single char `'!'` onto the end of `s`.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "string s = \"Go\";\ns.___('!');",
    "tokens": [
      "push_back",
      "append_char",
      "add",
      "insert_end"
    ],
    "answer": [
      "push_back"
    ],
    "hints": [
      "`std::string` mirrors vector methods like `push_back(ch)` and `pop_back()`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`push_back(char)` appends one character in amortized O(1) time.",
    "explanationHinglish": "Samajho: `push_back(char)` appends one character in amortized O(1) time."
  },
  {
    "id": "cpp-basic-strings-007",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "quiz",
    "title": "String to Number",
    "prompt": "Which `<string>` function converts `\"123\"` into an `int`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "int(\"123\")",
      "stoi(\"123\")",
      "parse_int(\"123\")",
      "atoi_str(\"123\")"
    ],
    "answer": "stoi(\"123\")",
    "hints": [
      "`s` = string, `to`, `i` = int.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::stoi` parses a `std::string` to `int`; `std::to_string` converts numbers back to string.",
    "explanationHinglish": "Samajho: `std::stoi` parses a `std::string` to `int`; `std::to_string` converts numbers back to string."
  },
  {
    "id": "cpp-basic-strings-008",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "bug_hunt",
    "title": "Char vs String Quote Bug",
    "prompt": "Read a word `s` and count how many `'a'` characters appear in it. Fix the comparison type bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s;\n    cin >> s;\n    int cnt = 0;\n    for (char c : s) {\n        if (c == \"a\") cnt++;\n    }\n    cout << cnt;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s;\n    cin >> s;\n    int cnt = 0;\n    for (char c : s) {\n        if (c == 'a') cnt++;\n    }\n    cout << cnt;\n    return 0;\n}",
    "testCases": [
      {
        "input": "banana\n",
        "expectedOutput": "3",
        "label": "Sample"
      },
      {
        "input": "code\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`c` is a `char`, whereas `\"a\"` is a string pointer!",
      "Replace `\"a\"` with single-quoted `'a'`.",
      "Rule to apply: Comparing `char` with `\"a\"` fails to compile; always use single quotes `'a'` for characters."
    ],
    "explanation": "Comparing `char` with `\"a\"` fails to compile; always use single quotes `'a'` for characters.",
    "explanationHinglish": "Samajho: Comparing `char` with `\"a\"` fails to compile; hamesha use single quotes `'a'` for characters."
  },
  {
    "id": "cpp-basic-strings-009",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "Reverse Using Algorithm",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\nint main() {\n    std::string s = \"abc\";\n    std::reverse(s.begin(), s.end());\n    std::cout << s;\n    return 0;\n}",
    "answer": "cba",
    "hints": [
      "`std::reverse` reverses characters in place between iterators.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`<algorithm>`'s `std::reverse(s.begin(), s.end())` reverses a string in O(N) time.",
    "explanationHinglish": "Samajho: `<algorithm>`'s `std::reverse(s.begin(), s.end())` reverses a string in O(N) time."
  },
  {
    "id": "cpp-basic-strings-010",
    "language": "cpp",
    "level": "basic",
    "topic": "strings",
    "type": "write_code",
    "title": "Palindrome Word Check",
    "prompt": "Read a single lowercase word `s` and print `YES` if it reads the same forwards and backwards, else `NO`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s;\n    cin >> s;\n    bool ok = true;\n    for (int i = 0, j = (int)s.size() - 1; i < j; i++, j--) {\n        if (s[i] != s[j]) { ok = false; break; }\n    }\n    cout << (ok ? \"YES\" : \"NO\");\n    return 0;\n}",
    "testCases": [
      {
        "input": "level\n",
        "expectedOutput": "YES",
        "label": "Sample"
      },
      {
        "input": "quest\n",
        "expectedOutput": "NO",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use two indices `i = 0` and `j = s.size() - 1`.",
      "Compare `s[i] != s[j]` while `i < j`.",
      "Rule to apply: Two-pointer palindrome checking uses O(1) extra memory."
    ],
    "explanation": "Two-pointer palindrome checking uses O(1) extra memory.",
    "explanationHinglish": "Samajho: Two-pointer palindrome checking uses O(1) extra memory."
  },
  {
    "id": "cpp-interm-fn-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "quiz",
    "title": "Function Overloading",
    "prompt": "Which allows two C++ functions to share the same name `printVal`?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "Different return types only",
      "Different parameter types or parameter counts",
      "Different variable names inside",
      "Cannot share names in C++"
    ],
    "answer": "Different parameter types or parameter counts",
    "hints": [
      "Return type alone is NOT enough for overload resolution.",
      "Parameter lists must differ.",
      "Rule to apply: Function overloading resolves calls based on parameter types and arity."
    ],
    "explanation": "Function overloading resolves calls based on parameter types and arity.",
    "explanationHinglish": "Samajho: Function overloading resolves calls based on parameter types and arity."
  },
  {
    "id": "cpp-interm-fn-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Pass by Value Copy",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nvoid addTen(int x) { x += 10; }\nint main() {\n    int n = 5;\n    addTen(n);\n    std::cout << n;\n    return 0;\n}",
    "answer": "5",
    "hints": [
      "`int x` receives a COPY of `n`.",
      "Modifying `x` leaves `n` untouched.",
      "Rule to apply: By default C++ passes arguments by value (making a local copy)."
    ],
    "explanation": "By default C++ passes arguments by value (making a local copy).",
    "explanationHinglish": "Samajho: By default C++ passes arguments by value (making a local copy)."
  },
  {
    "id": "cpp-interm-fn-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "fill_blank",
    "title": "Default Parameter Rule",
    "prompt": "Add a default argument `rate = 10` on the right side.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "int pay(int hours, int rate ___ 10) {\n    return hours * rate;\n}",
    "tokens": [
      "=",
      ":",
      "==",
      "default"
    ],
    "answer": [
      "="
    ],
    "hints": [
      "Default parameters must appear at the trailing end of the parameter list.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Write `type param = value` in the declaration to supply a default argument.",
    "explanationHinglish": "Samajho: Write `type param = value` in the declaration to supply a default argument."
  },
  {
    "id": "cpp-interm-fn-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "arrange_lines",
    "title": "Forward Declaration",
    "prompt": "Arrange lines so `main()` can call `square()` defined below `main()`.",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "lines": [
      "int main() { std::cout << square(5); return 0; }",
      "int square(int x) { return x * x; }",
      "#include <iostream>",
      "int square(int x);"
    ],
    "answer": [
      "#include <iostream>",
      "int square(int x);",
      "int main() { std::cout << square(5); return 0; }",
      "int square(int x) { return x * x; }"
    ],
    "hints": [
      "C++ compiles top-to-bottom.",
      "A function prototype declaration must precede its call in `main()`.",
      "Rule to apply: Forward declarations tell the compiler a function's signature before its full definition appears."
    ],
    "explanation": "Forward declarations tell the compiler a function's signature before its full definition appears.",
    "explanationHinglish": "Samajho: Forward declarations tell the compiler a function's signature se pehle its full definition appears."
  },
  {
    "id": "cpp-interm-fn-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Static Local Variable",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "code": "#include <iostream>\nint tick() {\n    static int c = 0;\n    return ++c;\n}\nint main() {\n    std::cout << tick() << tick() << tick();\n    return 0;\n}",
    "answer": "123",
    "hints": [
      "`static` inside a function initializes ONCE and keeps its value across calls.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "A `static` local variable persists for the lifetime of the program while staying scoped to the function.",
    "explanationHinglish": "Samajho: A `static` local variable persists for the lifetime of the program jabki staying scoped to the function."
  },
  {
    "id": "cpp-interm-fn-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "fill_blank",
    "title": "Void Return Type",
    "prompt": "Declare a helper function that prints a line and returns no value.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "___ logOk() {\n    std::cout << \"OK\";\n}",
    "tokens": [
      "void",
      "none",
      "null",
      "unit"
    ],
    "answer": [
      "void"
    ],
    "hints": [
      "Python has implicit `None`; C++ explicitly marks no return with `void`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`void` indicates a function returns no value.",
    "explanationHinglish": "Samajho: `void` indicates a function return karta hai no value."
  },
  {
    "id": "cpp-interm-fn-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "quiz",
    "title": "Inline Hint",
    "prompt": "What does the `inline` keyword primarily permit in modern C++ headers?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Prevents recursion",
      "Allows defining the same function in multiple translation units (headers) without ODR linker errors",
      "Runs the function on a separate thread",
      "Makes variables global"
    ],
    "answer": "Allows defining the same function in multiple translation units (headers) without ODR linker errors",
    "hints": [
      "Modern compilers decide optimization inlining automatically.",
      "`inline` relaxes the One Definition Rule across `.cpp` files.",
      "Rule to apply: `inline` lets headers share function definitions safely across multiple `."
    ],
    "explanation": "`inline` lets headers share function definitions safely across multiple `.cpp` compilation units.",
    "explanationHinglish": "Samajho: `inline` lets headers share function definitions safely across multiple `.cpp` compilation units."
  },
  {
    "id": "cpp-interm-fn-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "bug_hunt",
    "title": "Missing Return Path Bug",
    "prompt": "Fix `absVal(x)` so it always returns a non-negative integer for input `x`.",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint absVal(int x) {\n    if (x < 0) return -x;\n}\nint main() {\n    int x; cin >> x;\n    cout << absVal(x);\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint absVal(int x) {\n    if (x < 0) return -x;\n    return x;\n}\nint main() {\n    int x; cin >> x;\n    cout << absVal(x);\n    return 0;\n}",
    "testCases": [
      {
        "input": "-8\n",
        "expectedOutput": "8",
        "label": "Sample"
      },
      {
        "input": "12\n",
        "expectedOutput": "12",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "When `x >= 0`, `absVal` reaches `}` without returning anything — Undefined Behavior!",
      "Add `return x;`.",
      "Rule to apply: Every control path in a non-`void` function must execute a `return` statement."
    ],
    "explanation": "Every control path in a non-`void` function must execute a `return` statement.",
    "explanationHinglish": "Samajho: Every control path in a non-`void` function zaroor hona chahiye — execute a `return` statement."
  },
  {
    "id": "cpp-interm-fn-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Overload Resolution",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint f(int x) { return x + 1; }\ndouble f(double x) { return x + 0.5; }\nint main() {\n    std::cout << f(3) << \" \" << f(3.0);\n    return 0;\n}",
    "answer": "4 3.5",
    "hints": [
      "`3` is `int` -> calls `f(int)` -> 4.",
      "`3.0` is `double` -> calls `f(double)` -> 3.5.",
      "Rule to apply: The compiler selects the overload whose parameter types best match the call arguments."
    ],
    "explanation": "The compiler selects the overload whose parameter types best match the call arguments.",
    "explanationHinglish": "Samajho: The compiler selects the overload whose parameter types best match the call arguments."
  },
  {
    "id": "cpp-interm-fn-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "functions",
    "type": "write_code",
    "title": "Power Function",
    "prompt": "Write `long long powInt(long long base, int exp)` using a loop. Read `base` and `exp` (>= 0) and print `powInt(base, exp)`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nlong long powInt(long long base, int exp) {\n    // compute base^exp\n}\n\nint main() {\n    long long b; int e;\n    cin >> b >> e;\n    cout << powInt(b, e);\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\n\nlong long powInt(long long base, int exp) {\n    long long res = 1;\n    for (int i = 0; i < exp; i++) res *= base;\n    return res;\n}\n\nint main() {\n    long long b; int e;\n    cin >> b >> e;\n    cout << powInt(b, e);\n    return 0;\n}",
    "testCases": [
      {
        "input": "3 4\n",
        "expectedOutput": "81",
        "label": "Sample"
      },
      {
        "input": "7 0\n",
        "expectedOutput": "1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Start `res = 1`.",
      "Multiply by `base` `exp` times.",
      "Rule to apply: Returning `1` before the loop handles `exp = 0` cleanly."
    ],
    "explanation": "Returning `1` before the loop handles `exp = 0` cleanly.",
    "explanationHinglish": "Samajho: Returning `1` se pehle the loop handles `exp = 0` cleanly."
  },
  {
    "id": "cpp-interm-ref-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "predict_output",
    "title": "Reference Alias",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\nint main() {\n    int a = 10;\n    int& ref = a;\n    ref = 25;\n    std::cout << a;\n    return 0;\n}",
    "answer": "25",
    "hints": [
      "`ref` is not a copy; it is another name for `a`.",
      "Changing `ref` changes `a`.",
      "Rule to apply: A reference `T&` acts as a direct alias bound to an existing variable."
    ],
    "explanation": "A reference `T&` acts as a direct alias bound to an existing variable.",
    "explanationHinglish": "Samajho: A reference `T&` acts as a direct alias bound to an existing variable."
  },
  {
    "id": "cpp-interm-ref-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "fill_blank",
    "title": "In-Place Swap Signature",
    "prompt": "Make `swapInts` actually swap the caller's variables.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "void swapInts(int___ a, int___ b) {\n    int tmp = a; a = b; b = tmp;\n}",
    "tokens": [
      "&",
      "*",
      "&&",
      "@"
    ],
    "answer": [
      "&",
      "&"
    ],
    "hints": [
      "Passing by value copies ints; passing by reference `&` aliases the originals.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Using `int&` parameters allows a function to mutate caller arguments directly.",
    "explanationHinglish": "Samajho: Using `int&` parameters allows a function to mutate caller arguments directly."
  },
  {
    "id": "cpp-interm-ref-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "quiz",
    "title": "Can a Reference Be Null or Rebound?",
    "prompt": "Which statement about C++ lvalue references (`int& r`) is TRUE?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "Can be initialized to nullptr",
      "Must be initialized when declared and cannot be rebound to another object later",
      "Always takes 8 extra bytes like a vector",
      "Only works on globals"
    ],
    "answer": "Must be initialized when declared and cannot be rebound to another object later",
    "hints": [
      "Pointers can be null and reassigned; references cannot.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Lvalue references must bind to a valid object at initialization and remain bound to it.",
    "explanationHinglish": "Samajho: Lvalue references zaroor hona chahiye — bind to a valid object at initialization and remain bound to it."
  },
  {
    "id": "cpp-interm-ref-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "predict_output",
    "title": "Const Reference Zero-Copy",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\n#include <string>\nint lenPlus(const std::string& s) { return (int)s.size() + 1; }\nint main() {\n    std::cout << lenPlus(\"code\");\n    return 0;\n}",
    "answer": "5",
    "hints": [
      "`const std::string&` avoids copying AND can bind to temporary string literals!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`const T&` passes large objects efficiently without copying while preventing accidental mutation.",
    "explanationHinglish": "Samajho: `const T&` passes large objects efficiently bina copying jabki preventing accidental mutation."
  },
  {
    "id": "cpp-interm-ref-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "arrange_lines",
    "title": "Scale Both Coordinates",
    "prompt": "Arrange lines to define a function doubling both `x` and `y` via references and call it.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "int a = 3, b = 4;",
      "    x *= 2; y *= 2;",
      "std::cout << a << \" \" << b;",
      "void doubleXY(int& x, int& y) {",
      "doubleXY(a, b);",
      "}"
    ],
    "answer": [
      "void doubleXY(int& x, int& y) {",
      "    x *= 2; y *= 2;",
      "}",
      "int a = 3, b = 4;",
      "doubleXY(a, b);",
      "std::cout << a << \" \" << b;"
    ],
    "hints": [
      "Define `doubleXY` before calling it.",
      "Modify `x` and `y` inside `{}`.",
      "Rule to apply: Reference parameters are ideal for returning or updating multiple values in-place."
    ],
    "explanation": "Reference parameters are ideal for returning or updating multiple values in-place.",
    "explanationHinglish": "Samajho: Reference parameters are ideal for returning or updating multiple values in-place."
  },
  {
    "id": "cpp-interm-ref-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "fill_blank",
    "title": "Loop Mutation With Reference",
    "prompt": "Double every element inside `arr` using a range-based for loop.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "int arr[3] = {1, 2, 3};\nfor (int___ v : arr) {\n    v *= 2;\n}",
    "tokens": [
      "&",
      "*",
      "const",
      "&&"
    ],
    "answer": [
      "&"
    ],
    "hints": [
      "`for (int v : arr)` copies each element!",
      "Use `int& v` to edit elements in place.",
      "Rule to apply: Using `auto&` or `int&` in a range-for loop modifies container elements in-place."
    ],
    "explanation": "Using `auto&` or `int&` in a range-for loop modifies container elements in-place.",
    "explanationHinglish": "Samajho: Using `auto&` or `int&` in a range-for loop modify karta hai container elements in-place."
  },
  {
    "id": "cpp-interm-ref-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "quiz",
    "title": "Dangling Reference Danger",
    "prompt": "Why is `int& bad() { int x = 5; return x; }` dangerous?",
    "difficulty": "hard",
    "status": "published",
    "order": 7,
    "options": [
      "x is copied slowly",
      "x is destroyed when bad() returns, leaving a dangling reference (UB)",
      "Compile error always",
      "x becomes static"
    ],
    "answer": "x is destroyed when bad() returns, leaving a dangling reference (UB)",
    "hints": [
      "Local variables live on the stack frame of `bad()`.",
      "Once `bad()` exits, that memory is gone.",
      "Rule to apply: Never return a reference or pointer to a local stack variable."
    ],
    "explanation": "Never return a reference or pointer to a local stack variable.",
    "explanationHinglish": "Samajho: Kabhi bhi nahi — return a reference or pointer to a local stack variable."
  },
  {
    "id": "cpp-interm-ref-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "bug_hunt",
    "title": "Copy Instead of Reference Bug",
    "prompt": "Fix `incrementBy(x, delta)` so reading `x` and `delta` adds `delta` to `x` in `main` and prints the updated `x`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nvoid incrementBy(int val, int d) { val += d; }\nint main() {\n    int x, d; cin >> x >> d;\n    incrementBy(x, d);\n    cout << x;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nvoid incrementBy(int& val, int d) { val += d; }\nint main() {\n    int x, d; cin >> x >> d;\n    incrementBy(x, d);\n    cout << x;\n    return 0;\n}",
    "testCases": [
      {
        "input": "10 5\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "3 7\n",
        "expectedOutput": "10",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`int val` receives a copy of `x`.",
      "Change `int val` to `int& val`.",
      "Rule to apply: Adding `&` makes `val` alias `x` instead of copying it."
    ],
    "explanation": "Adding `&` makes `val` alias `x` instead of copying it.",
    "explanationHinglish": "Samajho: Adding `&` makes `val` alias `x` ke bajaye copying it."
  },
  {
    "id": "cpp-interm-ref-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "predict_output",
    "title": "Reassigning a Reference Value",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint main() {\n    int a = 1, b = 2;\n    int& r = a;\n    r = b;\n    r = 99;\n    std::cout << a << \" \" << b;\n    return 0;\n}",
    "answer": "99 2",
    "hints": [
      "`r = b` does NOT rebind `r` to `b`!",
      "It assigns `b`'s value (2) into `a`, then assigns 99 into `a`.",
      "Rule to apply: References never rebind; assigning to a reference always writes to the original target."
    ],
    "explanation": "References never rebind; assigning to a reference always writes to the original target.",
    "explanationHinglish": "Samajho: References never rebind; assigning to a reference hamesha writes to the original target."
  },
  {
    "id": "cpp-interm-ref-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "references",
    "type": "write_code",
    "title": "Order Two Variables",
    "prompt": "Write `void sortPair(int& a, int& b)` so that after calling it, `a <= b`. Read `x y`, call `sortPair(x, y)`, and print `x y`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nvoid sortPair(int& a, int& b) {\n    // swap if a > b\n}\n\nint main() {\n    int x, y; cin >> x >> y;\n    sortPair(x, y);\n    cout << x << \" \" << y;\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\n\nvoid sortPair(int& a, int& b) {\n    if (a > b) {\n        int t = a; a = b; b = t;\n    }\n}\n\nint main() {\n    int x, y; cin >> x >> y;\n    sortPair(x, y);\n    cout << x << \" \" << y;\n    return 0;\n}",
    "testCases": [
      {
        "input": "9 4\n",
        "expectedOutput": "4 9",
        "label": "Sample"
      },
      {
        "input": "2 8\n",
        "expectedOutput": "2 8",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Check `if (a > b)`.",
      "Swap `a` and `b` using a temporary variable (or `std::swap`).",
      "Rule to apply: Reference parameters allow `sortPair` to mutate both caller variables in place."
    ],
    "explanation": "Reference parameters allow `sortPair` to mutate both caller variables in place.",
    "explanationHinglish": "Samajho: Reference parameters allow `sortPair` to mutate both caller variables in place."
  },
  {
    "id": "cpp-interm-ptr-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "quiz",
    "title": "Address-Of vs Dereference",
    "prompt": "Given `int x = 10; int* p = &x;`, what does `*p` mean?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "Memory address of p",
      "Value stored at the address p points to (10)",
      "Multiplies p",
      "Declares a reference"
    ],
    "answer": "Value stored at the address p points to (10)",
    "hints": [
      "`&x` takes the memory address.",
      "`*p` dereferences (reads/writes the target value).",
      "Rule to apply: `&` gets an address; `*` on an existing pointer dereferences it."
    ],
    "explanation": "`&` gets an address; `*` on an existing pointer dereferences it.",
    "explanationHinglish": "Samajho: `&` gets an address; `*` on an existing pointer dereferences it."
  },
  {
    "id": "cpp-interm-ptr-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "predict_output",
    "title": "Modify via Pointer",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nint main() {\n    int v = 4;\n    int* p = &v;\n    *p = *p * 3;\n    std::cout << v;\n    return 0;\n}",
    "answer": "12",
    "hints": [
      "`p` points to `v`.",
      "`*p` reads 4, multiplies by 3, and writes 12 back into `v`.",
      "Rule to apply: Writing to `*p` updates the variable at that address."
    ],
    "explanation": "Writing to `*p` updates the variable at that address.",
    "explanationHinglish": "Samajho: Writing to `*p` updates the variable at that address."
  },
  {
    "id": "cpp-interm-ptr-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "fill_blank",
    "title": "Null Pointer Literal",
    "prompt": "Initialize pointer `p` safely to null in modern C++.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "int* p = ___;\nif (p == nullptr) cout << \"empty\";",
    "tokens": [
      "nullptr",
      "None",
      "nil",
      "void"
    ],
    "answer": [
      "nullptr"
    ],
    "hints": [
      "Modern C++ (C++11+) prefers type-safe `nullptr` over `NULL` or `0`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`nullptr` is type-safe and cannot accidentally convert to `int` in overload resolution.",
    "explanationHinglish": "Samajho: `nullptr` is type-safe and nahi kar sakta accidentally convert to `int` in overload resolution."
  },
  {
    "id": "cpp-interm-ptr-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "predict_output",
    "title": "Pointer Arithmetic",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nint main() {\n    int a[4] = {10, 20, 30, 40};\n    int* p = a;\n    std::cout << *(p + 2);\n    return 0;\n}",
    "answer": "30",
    "hints": [
      "`p` points to `a[0]`.",
      "`p + 2` steps forward by `2 * sizeof(int)` bytes to `a[2]`.",
      "Rule to apply: Pointer arithmetic scales by the pointed-to element's size automatically."
    ],
    "explanation": "Pointer arithmetic scales by the pointed-to element's size automatically.",
    "explanationHinglish": "Samajho: Pointer arithmetic scales by the pointed-to element's size automatically."
  },
  {
    "id": "cpp-interm-ptr-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "arrange_lines",
    "title": "Rebindable Pointer",
    "prompt": "Arrange lines to point `p` at `a`, then rebind `p` to `b`, printing `*p`.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "p = &b;",
      "int a = 3, b = 8;",
      "std::cout << *p;",
      "int* p = &a;"
    ],
    "answer": [
      "int a = 3, b = 8;",
      "int* p = &a;",
      "p = &b;",
      "std::cout << *p;"
    ],
    "hints": [
      "Declare variables first.",
      "Pointers CAN be reassigned to new addresses (`p = &b`).",
      "Rule to apply: Unlike references, pointers can be reassigned to point to different objects."
    ],
    "explanation": "Unlike references, pointers can be reassigned to point to different objects.",
    "explanationHinglish": "Samajho: Unlike references, pointers can be reassigned to point to different objects."
  },
  {
    "id": "cpp-interm-ptr-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "fill_blank",
    "title": "Arrow Operator",
    "prompt": "Access `hp` on a struct pointer `ptr` concisely.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "struct Player { int hp; };\nPlayer pl{50};\nPlayer* ptr = &pl;\ncout << ptr___hp;",
    "tokens": [
      "->",
      ".",
      "::",
      "*"
    ],
    "answer": [
      "->"
    ],
    "hints": [
      "`(*ptr).hp` is equivalent to `ptr->hp`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`ptr->member` dereferences a pointer and accesses a member in one operator.",
    "explanationHinglish": "Samajho: `ptr->member` dereferences a pointer and accesses a member in one operator."
  },
  {
    "id": "cpp-interm-ptr-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "quiz",
    "title": "Null Dereference",
    "prompt": "What happens if you evaluate `*p` when `p == nullptr`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Returns 0",
      "Undefined behavior (typically segmentation fault / crash)",
      "Allocates memory automatically",
      "Converts to bool false"
    ],
    "answer": "Undefined behavior (typically segmentation fault / crash)",
    "hints": [
      "Dereferencing null attempts to read invalid address 0.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Always check `if (p != nullptr)` before dereferencing an optional pointer.",
    "explanationHinglish": "Samajho: Hamesha check `if (p != nullptr)` se pehle dereferencing an optional pointer."
  },
  {
    "id": "cpp-interm-ptr-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "bug_hunt",
    "title": "Pointer Declaration & Dereference Bug",
    "prompt": "Read an integer `x` and use pointer `p` to add 5 to `x`, then print `x`. Fix the pointer bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int x; cin >> x;\n    int* p = x;\n    *p += 5;\n    cout << x;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint main() {\n    int x; cin >> x;\n    int* p = &x;\n    *p += 5;\n    cout << x;\n    return 0;\n}",
    "testCases": [
      {
        "input": "10\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "0\n",
        "expectedOutput": "5",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`int* p = x` tries to convert value `x` into a memory address!",
      "Use `&x` to take the address of `x`.",
      "Rule to apply: Assign `&x` (not `x`) when initializing an `int*` pointer."
    ],
    "explanation": "Assign `&x` (not `x`) when initializing an `int*` pointer.",
    "explanationHinglish": "Samajho: Assign `&x` (not `x`) jab initializing an `int*` pointer."
  },
  {
    "id": "cpp-interm-ptr-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "predict_output",
    "title": "Const Pointer vs Pointer to Const",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nint main() {\n    int a = 5, b = 9;\n    const int* p = &a;\n    p = &b;\n    std::cout << *p;\n    return 0;\n}",
    "answer": "9",
    "hints": [
      "`const int* p` means the VALUE `*p` is read-only, NOT the pointer `p` itself!",
      "Reassigning `p = &b` is completely valid.",
      "Rule to apply: Read pointer declarations right-to-left: `const int* p` = pointer to const int."
    ],
    "explanation": "Read pointer declarations right-to-left: `const int* p` = pointer to const int.",
    "explanationHinglish": "Samajho: Read pointer declarations right-to-left: `const int* p` = pointer to const int."
  },
  {
    "id": "cpp-interm-ptr-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "pointers",
    "type": "write_code",
    "title": "Swap Via Pointers",
    "prompt": "Implement `void swapPtr(int* a, int* b)` checking `if (a && b)`. Read `x y`, call `swapPtr(&x, &y)`, and print `x y`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nvoid swapPtr(int* a, int* b) {\n    // swap values via pointers\n}\n\nint main() {\n    int x, y; cin >> x >> y;\n    swapPtr(&x, &y);\n    cout << x << \" \" << y;\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\n\nvoid swapPtr(int* a, int* b) {\n    if (!a || !b) return;\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nint main() {\n    int x, y; cin >> x >> y;\n    swapPtr(&x, &y);\n    cout << x << \" \" << y;\n    return 0;\n}",
    "testCases": [
      {
        "input": "3 8\n",
        "expectedOutput": "8 3",
        "label": "Sample"
      },
      {
        "input": "10 2\n",
        "expectedOutput": "2 10",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Guard against `nullptr` with `if (!a || !b) return;`.",
      "Swap `*a` and `*b`.",
      "Rule to apply: Pointer parameters require dereferencing (`*a`, `*b`) and null checks."
    ],
    "explanation": "Pointer parameters require dereferencing (`*a`, `*b`) and null checks.",
    "explanationHinglish": "Samajho: Pointer parameters require dereferencing (`*a`, `*b`) and null checks."
  },
  {
    "id": "cpp-interm-struct-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "quiz",
    "title": "Struct Default Access",
    "prompt": "What is the ONLY built-in language difference between `struct` and `class` in C++?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "structs cannot have methods",
      "struct members & inheritance default to `public`, class defaults to `private`",
      "structs live on the heap",
      "structs cannot have constructors"
    ],
    "answer": "struct members & inheritance default to `public`, class defaults to `private`",
    "hints": [
      "In C++, `struct` can have constructors and methods too!",
      "Only default visibility differs.",
      "Rule to apply: `struct` defaults to `public` access; `class` defaults to `private`."
    ],
    "explanation": "`struct` defaults to `public` access; `class` defaults to `private`.",
    "explanationHinglish": "Samajho: `struct` defaults to `public` access; `class` defaults to `private`."
  },
  {
    "id": "cpp-interm-struct-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "predict_output",
    "title": "Aggregate Initialization",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nstruct Point { int x; int y; };\nint main() {\n    Point p{3, 7};\n    std::cout << p.x + p.y;\n    return 0;\n}",
    "answer": "10",
    "hints": [
      "Braced initialization `{3, 7}` fills members in declaration order: `x=3`, `y=7`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Simple structs can be aggregate-initialized directly with `{val1, val2}`.",
    "explanationHinglish": "Samajho: Simple structs can be aggregate-initialized directly with `{val1, val2}`."
  },
  {
    "id": "cpp-interm-struct-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "fill_blank",
    "title": "Struct Semicolon",
    "prompt": "Complete the valid `User` struct definition.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "struct User {\n    string name;\n    int xp;\n}___",
    "tokens": [
      ";",
      ":",
      ".",
      "()"
    ],
    "answer": [
      ";"
    ],
    "hints": [
      "Forgetting the semicolon after a struct/class closing brace is a classic C++ compile error!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Struct and class declarations must end with `};`.",
    "explanationHinglish": "Samajho: Struct and class declarations zaroor hona chahiye — end with `};`."
  },
  {
    "id": "cpp-interm-struct-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "predict_output",
    "title": "Member Method in Struct",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nstruct Rect {\n    int w, h;\n    int area() const { return w * h; }\n};\nint main() {\n    Rect r{4, 5};\n    std::cout << r.area();\n    return 0;\n}",
    "answer": "20",
    "hints": [
      "Structs can contain member functions just like classes.",
      "`const` promises `area()` won't mutate `r`.",
      "Rule to apply: Adding `const` after a member method allows calling it on `const` references."
    ],
    "explanation": "Adding `const` after a member method allows calling it on `const` references.",
    "explanationHinglish": "Samajho: Adding `const` ke baad a member method allows calling it on `const` references."
  },
  {
    "id": "cpp-interm-struct-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "arrange_lines",
    "title": "Define and Read Struct",
    "prompt": "Arrange lines to define `Item`, instantiate it, and print its price.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    Item book{12};",
      "struct Item { int price; };",
      "    return 0;",
      "int main() {",
      "}",
      "    std::cout << book.price;"
    ],
    "answer": [
      "struct Item { int price; };",
      "int main() {",
      "    Item book{12};",
      "    std::cout << book.price;",
      "    return 0;",
      "}"
    ],
    "hints": [
      "Define `struct Item` outside `main()`.",
      "Instantiate `book{12}` inside `main()`.",
      "Rule to apply: Define types before instantiating them inside functions."
    ],
    "explanation": "Define types before instantiating them inside functions.",
    "explanationHinglish": "Samajho: Define types se pehle instantiating them ke andar functions."
  },
  {
    "id": "cpp-interm-struct-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "fill_blank",
    "title": "Default Member Values",
    "prompt": "Give `Player` default `hp = 100` right inside the struct.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "struct Player {\n    int hp ___ 100;\n};",
    "tokens": [
      "=",
      ":",
      "==",
      "default"
    ],
    "answer": [
      "="
    ],
    "hints": [
      "C++11 supports in-class default member initializers with `=` or `{}`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Default member initializers avoid repetitive constructor boilerplate.",
    "explanationHinglish": "Samajho: Default member initializers avoid repetitive constructor boilerplate."
  },
  {
    "id": "cpp-interm-struct-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "quiz",
    "title": "Pass Struct Without Copying",
    "prompt": "How should you pass a large `struct BigData` to a read-only helper function?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "BigData d",
      "const BigData& d",
      "BigData* d only",
      "static BigData d"
    ],
    "answer": "const BigData& d",
    "hints": [
      "By value copies every field.",
      "`const BigData&` passes a read-only reference in O(1).",
      "Rule to apply: `const T&` avoids expensive copies while preventing accidental edits."
    ],
    "explanation": "`const T&` avoids expensive copies while preventing accidental edits.",
    "explanationHinglish": "Samajho: `const T&` avoid karta hai expensive copy karta hai jabki preventing accidental edits."
  },
  {
    "id": "cpp-interm-struct-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "bug_hunt",
    "title": "Missing Trailing Semicolon Bug",
    "prompt": "Define `struct Box { int w; int h; }` and read `w h` to print `w * h`. Fix the syntax error!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nstruct Box {\n    int w;\n    int h;\n}\nint main() {\n    Box b;\n    cin >> b.w >> b.h;\n    cout << b.w * b.h;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nstruct Box {\n    int w;\n    int h;\n};\nint main() {\n    Box b;\n    cin >> b.w >> b.h;\n    cout << b.w * b.h;\n    return 0;\n}",
    "testCases": [
      {
        "input": "5 6\n",
        "expectedOutput": "30",
        "label": "Sample"
      },
      {
        "input": "3 9\n",
        "expectedOutput": "27",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Look right after the closing `}` of `struct Box`.",
      "It needs a semicolon `;`.",
      "Rule to apply: Missing `;` after a struct definition confuses the compiler on whatever declaration follows."
    ],
    "explanation": "Missing `;` after a struct definition confuses the compiler on whatever declaration follows.",
    "explanationHinglish": "Samajho: Missing `;` ke baad a struct definition confuses the compiler on whatever declaration follows."
  },
  {
    "id": "cpp-interm-struct-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "predict_output",
    "title": "Structured Binding on Struct",
    "prompt": "What does this print in C++17?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nstruct Pair { int a; int b; };\nint main() {\n    Pair p{6, 7};\n    auto [x, y] = p;\n    std::cout << x * y;\n    return 0;\n}",
    "answer": "42",
    "hints": [
      "C++17 `auto [x, y] = p` unpacks public struct fields cleanly.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Structured bindings decompose structs and pairs into named variables.",
    "explanationHinglish": "Samajho: Structured bindings decompose structs and pairs into named variables."
  },
  {
    "id": "cpp-interm-struct-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "structs",
    "type": "write_code",
    "title": "Distance Squared Between Points",
    "prompt": "Create `struct Vec2 { int x, y; };`, read `x1 y1 x2 y2`, and print `(x2-x1)^2 + (y2-y1)^2`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\nstruct Vec2 { int x, y; };\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nstruct Vec2 { int x, y; };\nint main() {\n    Vec2 a, b;\n    cin >> a.x >> a.y >> b.x >> b.y;\n    int dx = b.x - a.x, dy = b.y - a.y;\n    cout << dx * dx + dy * dy;\n    return 0;\n}",
    "testCases": [
      {
        "input": "1 2 4 6\n",
        "expectedOutput": "25",
        "label": "Sample"
      },
      {
        "input": "0 0 3 4\n",
        "expectedOutput": "25",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Read into `a.x, a.y, b.x, b.y`.",
      "Compute `dx*dx + dy*dy`.",
      "Rule to apply: Grouping coordinates in a `Vec2` struct keeps geometric calculations readable."
    ],
    "explanation": "Grouping coordinates in a `Vec2` struct keeps geometric calculations readable.",
    "explanationHinglish": "Samajho: Grouping coordinates in a `Vec2` struct rakhta hai geometric calculations readable."
  },
  {
    "id": "cpp-interm-cls-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "quiz",
    "title": "Encapsulation Default",
    "prompt": "Inside a `class`, what visibility applies to members declared before any `public:` or `private:` label?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "public",
      "private",
      "protected",
      "static"
    ],
    "answer": "private",
    "hints": [
      "Unlike `struct`, `class` hides members by default.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Members at the top of a `class` default to `private` until `public:` or `protected:` appears.",
    "explanationHinglish": "Samajho: Members at the top of a `class` default to `private` until `public:` or `protected:` appears."
  },
  {
    "id": "cpp-interm-cls-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "predict_output",
    "title": "Constructor Initializer List",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nclass Counter {\n    int val;\npublic:\n    Counter(int start) : val(start) {}\n    int get() const { return val; }\n};\nint main() {\n    Counter c(15);\n    std::cout << c.get();\n    return 0;\n}",
    "answer": "15",
    "hints": [
      "`: val(start)` initializes `val` directly before the constructor body runs.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Member initializer lists initialize fields directly rather than default-constructing then assigning.",
    "explanationHinglish": "Samajho: Member initializer lists initialize fields directly rather than default-constructing then assigning."
  },
  {
    "id": "cpp-interm-cls-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "fill_blank",
    "title": "Destructor Syntax",
    "prompt": "Write the destructor name for class `FileHandle`.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "class FileHandle {\npublic:\n    ___FileHandle() { /* cleanup */ }\n};",
    "tokens": [
      "~",
      "!",
      "del ",
      "free "
    ],
    "answer": [
      "~"
    ],
    "hints": [
      "Destructors are prefixed with a tilde `~`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "A destructor `~ClassName()` runs automatically when an object goes out of scope (RAII).",
    "explanationHinglish": "Samajho: A destructor `~ClassName()` run hota hai automatically jab an object goes out of scope (RAII)."
  },
  {
    "id": "cpp-interm-cls-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "predict_output",
    "title": "RAII Scope Order",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\nstruct Tracer {\n    char id;\n    Tracer(char c) : id(c) { std::cout << '+' << id; }\n    ~Tracer() { std::cout << '-' << id; }\n};\nint main() {\n    Tracer a('A');\n    {\n        Tracer b('B');\n    }\n    return 0;\n}",
    "answer": "+A+B-B-A",
    "hints": [
      "Objects are constructed in order (`+A`, `+B`) and destroyed in reverse order (`-B`, `-A`).",
      "`b` ends at inner `}`, `a` ends at `main` `}`.",
      "Rule to apply: Stack objects destroy in exact reverse construction order (LIFO)."
    ],
    "explanation": "Stack objects destroy in exact reverse construction order (LIFO).",
    "explanationHinglish": "Samajho: Stack objects destroy in exact reverse construction order (LIFO)."
  },
  {
    "id": "cpp-interm-cls-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "arrange_lines",
    "title": "Simple Wallet Class",
    "prompt": "Order lines to define `Wallet` with private balance and public getter.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "public:",
      "    int bal;",
      "};",
      "class Wallet {",
      "    int balance() const { return bal; }",
      "    Wallet(int b) : bal(b) {}"
    ],
    "answer": [
      "class Wallet {",
      "    int bal;",
      "public:",
      "    Wallet(int b) : bal(b) {}",
      "    int balance() const { return bal; }",
      "};"
    ],
    "hints": [
      "Private field `bal` goes before `public:`.",
      "Close with `};`.",
      "Rule to apply: Hiding fields behind `private` protects invariants while exposing a clean `public` API."
    ],
    "explanation": "Hiding fields behind `private` protects invariants while exposing a clean `public` API.",
    "explanationHinglish": "Samajho: Hiding fields behind `private` protects invariants jabki exposing a clean `public` API."
  },
  {
    "id": "cpp-interm-cls-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "fill_blank",
    "title": "Const Method Promise",
    "prompt": "Mark `width()` so it can be called on `const Box&` references.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "class Box {\n    int w = 5;\npublic:\n    int width() ___ { return w; }\n};",
    "tokens": [
      "const",
      "static",
      "readonly",
      "pure"
    ],
    "answer": [
      "const"
    ],
    "hints": [
      "Place `const` after the parameter parentheses.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Const-qualified member functions guarantee they do not mutate observable object state.",
    "explanationHinglish": "Samajho: Const-qualified member functions guarantee they do not mutate observable object state."
  },
  {
    "id": "cpp-interm-cls-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "quiz",
    "title": "`this` Pointer Type",
    "prompt": "Inside a non-const member function of `class Hero`, what is `this`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "A reference Hero&",
      "A pointer Hero*",
      "A copy of Hero",
      "The parent class"
    ],
    "answer": "A pointer Hero*",
    "hints": [
      "You write `this->hp = hp;` with an arrow `->`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`this` is a pointer to the current object (`Hero* const`), so use `this->member`.",
    "explanationHinglish": "Samajho: `this` is a pointer to the current object (`Hero* const`), so use `this->member`."
  },
  {
    "id": "cpp-interm-cls-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "bug_hunt",
    "title": "Private Access Compile Error",
    "prompt": "Fix `Hero` so `main()` can call `h.damage(amt)` and read `h.getHp()` without accessing private members directly.",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\nusing namespace std;\nclass Hero {\n    int hp;\n    Hero(int h) : hp(h) {}\n    void damage(int d) { hp -= d; }\n    int getHp() const { return hp; }\n};\nint main() {\n    int h0, d; cin >> h0 >> d;\n    Hero h(h0);\n    h.damage(d);\n    cout << h.getHp();\n    return 0;\n}",
    "solutionCode": "#include <iostream>\nusing namespace std;\nclass Hero {\n    int hp;\npublic:\n    Hero(int h) : hp(h) {}\n    void damage(int d) { hp -= d; }\n    int getHp() const { return hp; }\n};\nint main() {\n    int h0, d; cin >> h0 >> d;\n    Hero h(h0);\n    h.damage(d);\n    cout << h.getHp();\n    return 0;\n}",
    "testCases": [
      {
        "input": "100 35\n",
        "expectedOutput": "65",
        "label": "Sample"
      },
      {
        "input": "50 20\n",
        "expectedOutput": "30",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "In a `class`, everything is `private` until `public:`!",
      "Add `public:` before the constructor and methods.",
      "Rule to apply: Keep data `private` and expose constructors/methods under `public:`."
    ],
    "explanation": "Keep data `private` and expose constructors/methods under `public:`.",
    "explanationHinglish": "Samajho: Keep data `private` and expose constructors/methods under `public:`."
  },
  {
    "id": "cpp-interm-cls-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "predict_output",
    "title": "Static Class Member",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\nclass Bot {\npublic:\n    static int count;\n    Bot() { count++; }\n};\nint Bot::count = 0;\nint main() {\n    Bot a, b;\n    std::cout << Bot::count;\n    return 0;\n}",
    "answer": "2",
    "hints": [
      "`static int count` is shared across ALL `Bot` objects.",
      "Creating `a` and `b` runs the constructor twice.",
      "Rule to apply: Static data members belong to the class itself rather than individual instances."
    ],
    "explanation": "Static data members belong to the class itself rather than individual instances.",
    "explanationHinglish": "Samajho: Static data members belong to the class itself rather than individual instances."
  },
  {
    "id": "cpp-interm-cls-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "classes",
    "type": "write_code",
    "title": "Circle Area Class",
    "prompt": "Write `class ScoreBox` with private `int score = 0;`, `add(int x)` (adds if `x > 0`), and `get() const`. Read `n`, then `n` ints, call `add` for each, and print `get()`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\nusing namespace std;\n// Implement ScoreBox\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nclass ScoreBox {\n    int score = 0;\npublic:\n    void add(int x) { if (x > 0) score += x; }\n    int get() const { return score; }\n};\nint main() {\n    int n, x; cin >> n;\n    ScoreBox box;\n    for (int i = 0; i < n; i++) { cin >> x; box.add(x); }\n    cout << box.get();\n    return 0;\n}",
    "testCases": [
      {
        "input": "4\n10 -5 20 5\n",
        "expectedOutput": "35",
        "label": "Sample"
      },
      {
        "input": "2\n-1 -9\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Guard `score += x` inside `add()` with `if (x > 0)`.",
      "Return `score` from `get()`.",
      "Rule to apply: Encapsulating validation inside `add()` protects `ScoreBox`'s invariant."
    ],
    "explanation": "Encapsulating validation inside `add()` protects `ScoreBox`'s invariant.",
    "explanationHinglish": "Samajho: Encapsulating validation ke andar `add()` protects `ScoreBox`'s invariant."
  },
  {
    "id": "cpp-interm-vec-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "predict_output",
    "title": "Dynamic Vector Growth",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v = {10, 20};\n    v.push_back(30);\n    std::cout << v.size() << \" \" << v.back();\n    return 0;\n}",
    "answer": "3 30",
    "hints": [
      "`push_back(30)` appends 30 to the end.",
      "`.size()` is 3; `.back()` is 30.",
      "Rule to apply: `std::vector` grows dynamically and tracks its own length via `."
    ],
    "explanation": "`std::vector` grows dynamically and tracks its own length via `.size()`.",
    "explanationHinglish": "Samajho: `std::vector` grows dynamically and tracks its own length via `.size()`."
  },
  {
    "id": "cpp-interm-vec-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "fill_blank",
    "title": "Fill Constructor",
    "prompt": "Create a vector of size 5 where every element starts as `-1`.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "std::vector<int> dist(___, ___);",
    "tokens": [
      "5",
      "-1",
      "0",
      "1"
    ],
    "answer": [
      "5",
      "-1"
    ],
    "hints": [
      "`vector<int>(count, value)` fills `count` copies of `value`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`vector<T>(n, val)` initializes `n` elements equal to `val` in O(N).",
    "explanationHinglish": "Samajho: `vector<T>(n, val)` initializes `n` elements equal to `val` in O(N)."
  },
  {
    "id": "cpp-interm-vec-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "quiz",
    "title": "`v.size()` vs `v.capacity()`",
    "prompt": "What is the difference between `v.size()` and `v.capacity()` on `std::vector`?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "No difference",
      "size is active elements; capacity is allocated buffer slots before reallocation",
      "capacity is always smaller",
      "size includes bytes"
    ],
    "answer": "size is active elements; capacity is allocated buffer slots before reallocation",
    "hints": [
      "Vectors over-allocate capacity (often 2x) so `push_back` is O(1) amortized.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`reserve(n)` increases capacity upfront without changing `.size()`.",
    "explanationHinglish": "Samajho: `reserve(n)` increases capacity upfront bina changing `.size()`."
  },
  {
    "id": "cpp-interm-vec-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "predict_output",
    "title": "Pop Back & Empty",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{4, 8, 12};\n    v.pop_back();\n    std::cout << v.back();\n    return 0;\n}",
    "answer": "8",
    "hints": [
      "`pop_back()` removes the last element (12).",
      "Note: `pop_back()` returns `void`, so read `.back()` first if you need it!",
      "Rule to apply: In C++, read `."
    ],
    "explanation": "In C++, read `.back()` before calling `.pop_back()` because `pop_back()` returns `void`.",
    "explanationHinglish": "Samajho: In C++, read `.back()` se pehle calling `.pop_back()` kyunki `pop_back()` return karta hai `void`."
  },
  {
    "id": "cpp-interm-vec-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "arrange_lines",
    "title": "Sort Vector Descending",
    "prompt": "Arrange lines to sort `v` from largest to smallest.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "std::cout << v[0];",
      "std::vector<int> v{3, 9, 1};",
      "std::sort(v.begin(), v.end(), std::greater<int>());"
    ],
    "answer": [
      "std::vector<int> v{3, 9, 1};",
      "std::sort(v.begin(), v.end(), std::greater<int>());",
      "std::cout << v[0];"
    ],
    "hints": [
      "Create `v` first.",
      "Sort with `greater<int>()` comparator.",
      "Rule to apply: Passing `std::greater<int>()` (or `rbegin()/rend()`) sorts descending."
    ],
    "explanation": "Passing `std::greater<int>()` (or `rbegin()/rend()`) sorts descending.",
    "explanationHinglish": "Samajho: Passing `std::greater<int>()` (or `rbegin()/rend()`) sorts descending."
  },
  {
    "id": "cpp-interm-vec-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "fill_blank",
    "title": "Avoid Reallocations",
    "prompt": "Pre-allocate space for 1000 items without adding default elements yet.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "std::vector<int> ids;\nids.___(1000);",
    "tokens": [
      "reserve",
      "resize",
      "alloc",
      "size"
    ],
    "answer": [
      "reserve"
    ],
    "hints": [
      "`resize(1000)` adds 1000 zeros!",
      "`reserve(1000)` only allocates capacity.",
      "Rule to apply: `reserve(n)` avoids intermediate heap reallocations when you know the target size."
    ],
    "explanation": "`reserve(n)` avoids intermediate heap reallocations when you know the target size.",
    "explanationHinglish": "Samajho: `reserve(n)` avoid karta hai intermediate heap reallocations jab you know the target size."
  },
  {
    "id": "cpp-interm-vec-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "quiz",
    "title": "Dangling Iterator Trap",
    "prompt": "What can happen to an iterator/reference into a `std::vector` after `v.push_back(x)`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Nothing ever",
      "It may become invalidated if capacity grew and elements moved in memory",
      "Automatically updates to new buffer",
      "Turns into nullptr"
    ],
    "answer": "It may become invalidated if capacity grew and elements moved in memory",
    "hints": [
      "When `size == capacity`, `push_back` allocates a bigger array and moves elements.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Reallocation invalidates pointers, references, and iterators pointing into a `vector`.",
    "explanationHinglish": "Samajho: Reallocation invalidates pointers, references, and iterators pointing into a `vector`."
  },
  {
    "id": "cpp-interm-vec-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "bug_hunt",
    "title": "Vector Size vs Push Back Bug",
    "prompt": "Read `n`, then read `n` integers into `v` and print their sum. Currently prints wrong or crashes because `v(n)` already has `n` zeros before `push_back`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) {\n        int x; cin >> x;\n        v.push_back(x);\n    }\n    cout << v.size();\n    return 0;\n}",
    "solutionCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> v;\n    for (int i = 0; i < n; i++) {\n        int x; cin >> x;\n        v.push_back(x);\n    }\n    int sum = 0;\n    for (int x : v) sum += x;\n    cout << sum;\n    return 0;\n}",
    "testCases": [
      {
        "input": "3\n4 5 6\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "2\n10 20\n",
        "expectedOutput": "30",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`vector<int> v(n)` starts with `n` zeros, and then `push_back` makes it `2n` elements!",
      "Start empty `vector<int> v;` and print the sum.",
      "Rule to apply: Either pre-size `v(n)` and assign `cin >> v[i]`, or start empty `v` and `push_back`."
    ],
    "explanation": "Either pre-size `v(n)` and assign `cin >> v[i]`, or start empty `v` and `push_back`.",
    "explanationHinglish": "Samajho: Either pre-size `v(n)` and assign `cin >> v[i]`, or start empty `v` and `push_back`."
  },
  {
    "id": "cpp-interm-vec-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "predict_output",
    "title": "2D Vector Grid",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<std::vector<int>> g(2, std::vector<int>(3, 1));\n    g[0][1] = 5;\n    std::cout << g[1][1] << \" \" << g[0][1];\n    return 0;\n}",
    "answer": "1 5",
    "hints": [
      "Unlike Python `[[1]*3]*2`, C++ `vector` copies values so each row is independent!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Nested `std::vector` creates deep independent rows automatically.",
    "explanationHinglish": "Samajho: Nested `std::vector` banata hai deep independent rows automatically."
  },
  {
    "id": "cpp-interm-vec-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "vectors",
    "type": "write_code",
    "title": "Filter Positive Evens",
    "prompt": "Read `n`, then `n` integers. Store all positive even numbers into a `vector<int>` and print them space-separated (or `EMPTY` if none).",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n, x; cin >> n;\n    vector<int> evens;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        if (x > 0 && x % 2 == 0) evens.push_back(x);\n    }\n    if (evens.empty()) { cout << \"EMPTY\"; }\n    else {\n        for (int i = 0; i < (int)evens.size(); i++) {\n            cout << evens[i] << (i + 1 < (int)evens.size() ? \" \" : \"\");\n        }\n    }\n    return 0;\n}",
    "testCases": [
      {
        "input": "5\n-2 3 4 7 8\n",
        "expectedOutput": "4 8",
        "label": "Sample"
      },
      {
        "input": "3\n1 -4 5\n",
        "expectedOutput": "EMPTY",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Check `x > 0 && x % 2 == 0`.",
      "Use `.empty()` to handle zero matches.",
      "Rule to apply: `std::vector::empty()` runs in O(1) and is clearer than `."
    ],
    "explanation": "`std::vector::empty()` runs in O(1) and is clearer than `.size() == 0`.",
    "explanationHinglish": "Samajho: `std::vector::empty()` run hota hai in O(1) and is clearer than `.size() == 0`."
  },
  {
    "id": "cpp-interm-files-001",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Stream Header",
    "prompt": "Which header provides `std::ifstream` and `std::ofstream`?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "<iostream>",
      "<fstream>",
      "<sstream>",
      "<cstdio>"
    ],
    "answer": "<fstream>",
    "hints": [
      "`f` stands for file stream.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`<fstream>` defines `ifstream` (input), `ofstream` (output), and `fstream` (both).",
    "explanationHinglish": "Samajho: `<fstream>` defines `ifstream` (input), `ofstream` (output), and `fstream` (both)."
  },
  {
    "id": "cpp-interm-files-002",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "fill_blank",
    "title": "Open Output File in Append Mode",
    "prompt": "Open `app.log` so writes append instead of overwriting.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "#include <fstream>\nstd::ofstream out(\"app.log\", std::ios::___);",
    "tokens": [
      "app",
      "ate",
      "in",
      "trunc"
    ],
    "answer": [
      "app"
    ],
    "hints": [
      "`ios::app` appends every write to the end.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::ios::app` preserves existing contents and writes at EOF.",
    "explanationHinglish": "Samajho: `std::ios::app` preserves existing contents and writes at EOF."
  },
  {
    "id": "cpp-interm-files-003",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "predict_output",
    "title": "String Stream Parsing",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "#include <iostream>\n#include <sstream>\nint main() {\n    std::istringstream ss(\"10 20 30\");\n    int x, sum = 0;\n    while (ss >> x) sum += x;\n    std::cout << sum;\n    return 0;\n}",
    "answer": "60",
    "hints": [
      "`istringstream` uses the exact same `>>` loop as `ifstream`!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`while (stream >> x)` reads until EOF or parse failure cleanly without manual eof() bugs.",
    "explanationHinglish": "Samajho: `jabki (stream >> x)` reads until EOF or parse failure cleanly bina manual eof() bugs."
  },
  {
    "id": "cpp-interm-files-004",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Why Avoid `while (!file.eof())`?",
    "prompt": "Why is `while (!fin.eof())` considered an anti-pattern in C++?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "options": [
      "Compile error",
      "eof() only becomes true AFTER a failed read past the end, processing the last item twice",
      "Skips the first line",
      "Truncates the file"
    ],
    "answer": "eof() only becomes true AFTER a failed read past the end, processing the last item twice",
    "hints": [
      "Test the extraction expression itself: `while (fin >> val)` or `while (getline(fin, line))`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Testing `while (fin >> x)` checks stream health immediately after attempting each read.",
    "explanationHinglish": "Samajho: Testing `jabki (fin >> x)` check karta hai stream health immediately ke baad attempting har read."
  },
  {
    "id": "cpp-interm-files-005",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "arrange_lines",
    "title": "Check File Opened",
    "prompt": "Arrange lines to safely open an input file stream and verify it succeeded.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "if (!fin.is_open()) {",
      "    std::cerr << \"open failed\";",
      "#include <fstream>",
      "}",
      "std::ifstream fin(\"data.txt\");"
    ],
    "answer": [
      "#include <fstream>",
      "std::ifstream fin(\"data.txt\");",
      "if (!fin.is_open()) {",
      "    std::cerr << \"open failed\";",
      "}"
    ],
    "hints": [
      "Include `<fstream>` first.",
      "Always test `fin.is_open()` or `if (!fin)` before reading.",
      "Rule to apply: Checking `."
    ],
    "explanation": "Checking `.is_open()` catches missing paths or permission failures gracefully.",
    "explanationHinglish": "Samajho: Checking `.is_open()` catches missing paths or permission failures gracefully."
  },
  {
    "id": "cpp-interm-files-006",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "fill_blank",
    "title": "RAII File Close",
    "prompt": "Which statement about `std::ofstream` closing is true?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "void save() {\n    std::ofstream f(\"a.txt\");\n    f << 42;\n} // f is ___ closed here",
    "tokens": [
      "automatically",
      "never",
      "only if flush() called",
      "manually"
    ],
    "answer": [
      "automatically"
    ],
    "hints": [
      "File streams implement RAII destructors just like smart handles.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::ofstream`'s destructor automatically flushes and closes the file when it leaves scope.",
    "explanationHinglish": "Samajho: `std::ofstream`'s destructor automatically flushes and closes the file jab it leaves scope."
  },
  {
    "id": "cpp-interm-files-007",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "predict_output",
    "title": "CSV Splitting With getline",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream ss(\"py,cpp,js\");\n    std::string tok;\n    int cnt = 0;\n    while (std::getline(ss, tok, ',')) cnt++;\n    std::cout << cnt;\n    return 0;\n}",
    "answer": "3",
    "hints": [
      "The 3rd argument of `std::getline` sets a custom delimiter (here `','`).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::getline(stream, tok, ',')` tokenizes delimited records cleanly.",
    "explanationHinglish": "Samajho: `std::getline(stream, tok, ',')` tokenizes delimited records cleanly."
  },
  {
    "id": "cpp-interm-files-008",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "bug_hunt",
    "title": "Stream Extraction Token Count Bug",
    "prompt": "Read a line of integers from stdin into a `istringstream` and print their sum. Fix the `eof()` double-count bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\nint main() {\n    string line; getline(cin, line);\n    istringstream ss(line);\n    int x = 0, sum = 0;\n    while (!ss.eof()) { ss >> x; sum += x; }\n    cout << sum;\n    return 0;\n}",
    "solutionCode": "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\nint main() {\n    string line; getline(cin, line);\n    istringstream ss(line);\n    int x = 0, sum = 0;\n    while (ss >> x) { sum += x; }\n    cout << sum;\n    return 0;\n}",
    "testCases": [
      {
        "input": "5 10 15\n",
        "expectedOutput": "30",
        "label": "Sample"
      },
      {
        "input": "1 2\n",
        "expectedOutput": "3",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Trailing whitespace makes `!ss.eof()` stay true one extra time after the last int!",
      "Use `while (ss >> x)`.",
      "Rule to apply: `while (ss >> x)` exits cleanly the moment no more integers can be extracted."
    ],
    "explanation": "`while (ss >> x)` exits cleanly the moment no more integers can be extracted.",
    "explanationHinglish": "Samajho: `jabki (ss >> x)` exits cleanly the moment no more integers can be extracted."
  },
  {
    "id": "cpp-interm-files-009",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Binary Mode Flag",
    "prompt": "Which flag prevents newline translation when reading/writing raw bytes (images, structs)?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "std::ios::raw",
      "std::ios::binary",
      "std::ios::bytes",
      "std::ios::fast"
    ],
    "answer": "std::ios::binary",
    "hints": [
      "Text mode translates `\\n` <-> `\\r\\n` on Windows.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Always pass `std::ios::binary` for non-text files.",
    "explanationHinglish": "Samajho: Hamesha pass `std::ios::binary` for non-text files."
  },
  {
    "id": "cpp-interm-files-010",
    "language": "cpp",
    "level": "intermediate",
    "topic": "files",
    "type": "write_code",
    "title": "CSV Integer Sum via Stream",
    "prompt": "Read one line of comma-separated integers (e.g. `4,5,6`) using `getline` + `istringstream` with delimiter `,` and print their sum.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\nint main() {\n    string line, tok;\n    getline(cin, line);\n    istringstream ss(line);\n    int sum = 0;\n    while (getline(ss, tok, ',')) {\n        if (!tok.empty()) sum += stoi(tok);\n    }\n    cout << sum;\n    return 0;\n}",
    "testCases": [
      {
        "input": "4,5,6\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "10,20,30\n",
        "expectedOutput": "60",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Read the full line with `getline(cin, line)`.",
      "Split with `while (getline(ss, tok, ','))` and `stoi(tok)`.",
      "Rule to apply: Combining `istringstream` with a custom delimiter parses CSV fields concisely."
    ],
    "explanation": "Combining `istringstream` with a custom delimiter parses CSV fields concisely.",
    "explanationHinglish": "Samajho: Combining `istringstream` with a custom delimiter parses CSV fields concisely."
  },
  {
    "id": "cpp-adv-oop-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "oop",
    "type": "quiz",
    "title": "Why `virtual` Matters",
    "prompt": "What happens when calling `basePtr->speak()` on a derived object if `speak()` is NOT declared `virtual`?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "Calls derived version anyway",
      "Static dispatch calls Base::speak() instead of Derived::speak()",
      "Throws runtime_error",
      "Won't compile"
    ],
    "answer": "Static dispatch calls Base::speak() instead of Derived::speak()",
    "hints": [
      "C++ defaults to non-virtual (static) dispatch for zero-overhead speed.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Mark base polymorphic methods `virtual` and derived overrides `override` for dynamic dispatch.",
    "explanationHinglish": "Samajho: Mark base polymorphic methods `virtual` and derived overrides `override` for dynamic dispatch."
  },
  {
    "id": "cpp-adv-oop-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "oop",
    "type": "predict_output",
    "title": "Polymorphic Override",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\nstruct Animal { virtual void talk() { std::cout << \"...\"; } };\nstruct Cat : Animal { void talk() override { std::cout << \"Meow\"; } };\nint main() {\n    Cat c;\n    Animal& a = c;\n    a.talk();\n    return 0;\n}",
    "answer": "Meow",
    "hints": [
      "`Animal&` binds polymorphically to `Cat`.",
      "`virtual` + `override` dispatches to `Cat::talk()`.",
      "Rule to apply: Virtual dispatch works through both base pointers (`Base*`) and base references (`Base&`)."
    ],
    "explanation": "Virtual dispatch works through both base pointers (`Base*`) and base references (`Base&`).",
    "explanationHinglish": "Samajho: Virtual dispatch works ke through both base pointers (`Base*`) and base references (`Base&`)."
  },
  {
    "id": "cpp-adv-oop-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "oop",
    "type": "fill_blank",
    "title": "Virtual Destructor Rule",
    "prompt": "Prevent memory leaks when deleting a derived object through a base pointer.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "struct Base {\n    ___ ~Base() = default;\n};",
    "tokens": [
      "virtual",
      "override",
      "static",
      "inline"
    ],
    "answer": [
      "virtual"
    ],
    "hints": [
      "Without `virtual ~Base()`, `delete basePtr` skips `~Derived()`!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Any polymorphic base class needs a `virtual` destructor.",
    "explanationHinglish": "Samajho: Any polymorphic base class needs a `virtual` destructor."
  },
  {
    "id": "cpp-adv-oop-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "oop",
    "type": "write_code",
    "title": "Shape Polymorphism",
    "prompt": "Define base `Shape` with `virtual int area() const = 0;`, derived `Rect(w, h)` overriding `area()`. Read `w h` and print `s.area()` via `Shape&`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\nusing namespace std;\n// Define Shape and Rect\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nstruct Shape { virtual int area() const = 0; virtual ~Shape() = default; };\nstruct Rect : Shape {\n    int w, h;\n    Rect(int w, int h) : w(w), h(h) {}\n    int area() const override { return w * h; }\n};\nint main() {\n    int w, h; cin >> w >> h;\n    Rect r(w, h);\n    Shape& s = r;\n    cout << s.area();\n    return 0;\n}",
    "testCases": [
      {
        "input": "4 7\n",
        "expectedOutput": "28",
        "label": "Sample"
      }
    ],
    "hints": [
      "`= 0` makes `Shape` an abstract base class.",
      "Override `area() const override` in `Rect`.",
      "Rule to apply: Pure virtual methods enforce an interface contract on all concrete subclasses."
    ],
    "explanation": "Pure virtual methods enforce an interface contract on all concrete subclasses.",
    "explanationHinglish": "Samajho: Pure virtual methods enforce an interface contract on all concrete subclasses."
  },
  {
    "id": "cpp-adv-tpl-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "templates",
    "type": "predict_output",
    "title": "Generic Max Template",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\ntemplate <typename T>\nT pickMax(T a, T b) { return a > b ? a : b; }\nint main() {\n    std::cout << pickMax(3, 9) << \" \" << pickMax(2.5, 1.2);\n    return 0;\n}",
    "answer": "9 2.5",
    "hints": [
      "Compiler instantiates `pickMax<int>` and `pickMax<double>` automatically.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Function templates generate type-safe machine code per instantiated type with zero runtime overhead.",
    "explanationHinglish": "Samajho: Function templates generate type-safe machine code per instantiated type with zero runtime overhead."
  },
  {
    "id": "cpp-adv-tpl-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "templates",
    "type": "quiz",
    "title": "When Do Templates Compile?",
    "prompt": "When does the C++ compiler type-check and instantiate a template function?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "At runtime via reflection",
      "At compile time for each concrete type it is called with",
      "Only inside .cpp files",
      "During linking only"
    ],
    "answer": "At compile time for each concrete type it is called with",
    "hints": [
      "Templates are zero-cost compile-time code generation.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Template definitions generally live in headers so the compiler can instantiate them at call sites.",
    "explanationHinglish": "Samajho: Template definitions generally live in headers so the compiler can instantiate them at call sites."
  },
  {
    "id": "cpp-adv-tpl-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "templates",
    "type": "fill_blank",
    "title": "Class Template Header",
    "prompt": "Write the template header for generic class `Box`.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "___ <___ T>\nclass Box {\n    T val;\n};",
    "tokens": [
      "template",
      "typename",
      "generic",
      "type"
    ],
    "answer": [
      "template",
      "typename"
    ],
    "hints": [
      "Use `template <typename T>` (or `class T`).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`template <typename T>` parameterizes classes and functions over arbitrary types.",
    "explanationHinglish": "Samajho: `template <typename T>` parameterizes classes and functions over arbitrary types."
  },
  {
    "id": "cpp-adv-tpl-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "templates",
    "type": "write_code",
    "title": "Generic Pair Sum Template",
    "prompt": "Write a function template `template<typename T> T addTwo(T a, T b)` and read two ints `x y` to print `addTwo(x, y)`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\nusing namespace std;\n// Write addTwo template\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\ntemplate <typename T>\nT addTwo(T a, T b) { return a + b; }\nint main() {\n    int x, y; cin >> x >> y;\n    cout << addTwo(x, y);\n    return 0;\n}",
    "testCases": [
      {
        "input": "12 30\n",
        "expectedOutput": "42",
        "label": "Sample"
      }
    ],
    "hints": [
      "Declare `template <typename T>` right above `T addTwo(T a, T b)`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Templates eliminate duplicate overloads across numeric and custom types.",
    "explanationHinglish": "Samajho: Templates eliminate duplicate overloads across numeric and custom types."
  },
  {
    "id": "cpp-adv-stl-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "stl",
    "type": "predict_output",
    "title": "std::map Ordered Keys",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <map>\nint main() {\n    std::map<std::string, int> m;\n    m[\"py\"] = 2; m[\"cpp\"] = 5;\n    for (auto& [k, v] : m) std::cout << k << \":\" << v << \" \";\n    return 0;\n}",
    "answer": "cpp:5 py:2 ",
    "hints": [
      "`std::map` keeps keys sorted in ascending order (`cpp` before `py`).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::map` is a balanced BST with O(log N) lookup and sorted iteration; `unordered_map` is O(1) hashed.",
    "explanationHinglish": "Samajho: `std::map` is a balanced BST with O(log N) lookup and sorted iteration; `unordered_map` is O(1) hashed."
  },
  {
    "id": "cpp-adv-stl-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "stl",
    "type": "quiz",
    "title": "map vs unordered_map",
    "prompt": "What is the key performance difference between `std::map` and `std::unordered_map`?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "map is O(1), unordered_map is O(N)",
      "map is O(log N) ordered tree; unordered_map is O(1) avg hash table",
      "unordered_map sorts keys",
      "No difference"
    ],
    "answer": "map is O(log N) ordered tree; unordered_map is O(1) avg hash table",
    "hints": [
      "Red-black tree vs hash table.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Pick `unordered_map` for fast average O(1) lookups when sorted key order isn't needed.",
    "explanationHinglish": "Samajho: Pick `unordered_map` for fast average O(1) lookups jab sorted key order isn't needed."
  },
  {
    "id": "cpp-adv-stl-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "stl",
    "type": "fill_blank",
    "title": "Unique Set Lookup",
    "prompt": "Check whether `42` is present in `std::set<int> s`.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "if (s.___(42)) {\n    cout << \"yes\";\n}",
    "tokens": [
      "count",
      "has",
      "contains_all",
      "index"
    ],
    "answer": [
      "count"
    ],
    "hints": [
      "In C++11/17, `s.count(x)` returns 1 or 0; C++20 also adds `s.contains(x)`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`s.count(x)` works across all C++11+ versions to test set membership in O(log N).",
    "explanationHinglish": "Samajho: `s.count(x)` works across all C++11+ versions to test set membership in O(log N)."
  },
  {
    "id": "cpp-adv-stl-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "stl",
    "type": "write_code",
    "title": "Unique Count With Set",
    "prompt": "Read `n`, then `n` integers, insert into `std::set<int>`, and print how many distinct values were entered.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    int n, x; cin >> n;\n    set<int> s;\n    for (int i = 0; i < n; i++) { cin >> x; s.insert(x); }\n    cout << s.size();\n    return 0;\n}",
    "testCases": [
      {
        "input": "5\n4 1 4 2 1\n",
        "expectedOutput": "3",
        "label": "Sample"
      }
    ],
    "hints": [
      "Use `s.insert(x)` inside the loop.",
      "Print `s.size()`.",
      "Rule to apply: `std::set` deduplicates elements automatically on `."
    ],
    "explanation": "`std::set` deduplicates elements automatically on `.insert()`.",
    "explanationHinglish": "Samajho: `std::set` deduplicates elements automatically on `.insert()`."
  },
  {
    "id": "cpp-adv-mem-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "memory_management",
    "type": "quiz",
    "title": "Stack vs Heap",
    "prompt": "Where is `int x = 10;` allocated inside a function?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "Heap",
      "Stack",
      "Static data segment",
      "GPU"
    ],
    "answer": "Stack",
    "hints": [
      "Automatic local variables live on the fast call stack.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Stack allocations clean up automatically at `}`; manual `new` allocates on the heap.",
    "explanationHinglish": "Samajho: Stack allocations clean up automatically at `}`; manual `new` allocates on the heap."
  },
  {
    "id": "cpp-adv-mem-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "memory_management",
    "type": "fill_blank",
    "title": "Match new[] With delete[]",
    "prompt": "Free a dynamically allocated array properly.",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "int* buf = new int[10];\n___ buf;",
    "tokens": [
      "delete[]",
      "delete",
      "free",
      "clear"
    ],
    "answer": [
      "delete[]"
    ],
    "hints": [
      "Scalar `new` pairs with `delete`; array `new[]` MUST pair with `delete[]`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Mismatching `new[]` and `delete` causes undefined behavior; prefer `std::vector` instead.",
    "explanationHinglish": "Samajho: Mismatching `new[]` and `delete` causes undefined behavior; prefer `std::vector` instead."
  },
  {
    "id": "cpp-adv-mem-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "memory_management",
    "type": "quiz",
    "title": "Memory Leak Definition",
    "prompt": "What causes a memory leak in C++?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "options": [
      "Declaring large stack arrays",
      "Losing all pointers to heap memory allocated with `new` before calling `delete`",
      "Using `const&` parameters",
      "Returning by value"
    ],
    "answer": "Losing all pointers to heap memory allocated with `new` before calling `delete`",
    "hints": [
      "C++ has no garbage collector.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Using RAII containers (`vector`, `unique_ptr`) prevents leaks even when exceptions throw.",
    "explanationHinglish": "Samajho: Using RAII containers (`vector`, `unique_ptr`) rokta hai leaks even jab exceptions throw."
  },
  {
    "id": "cpp-adv-mem-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "memory_management",
    "type": "write_code",
    "title": "Safe Dynamic Buffer Sum",
    "prompt": "Allocate an array via `std::vector<int>` (RAII) of size `n`, read `n` ints, and print their sum without raw `new`/`delete`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> buf(n);\n    long long sum = 0;\n    for (int i = 0; i < n; i++) { cin >> buf[i]; sum += buf[i]; }\n    cout << sum;\n    return 0;\n}",
    "testCases": [
      {
        "input": "4\n10 20 30 40\n",
        "expectedOutput": "100",
        "label": "Sample"
      }
    ],
    "hints": [
      "`vector<int> buf(n)` manages heap memory automatically.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Modern C++ avoids raw `new`/`delete` by delegating heap ownership to RAII types.",
    "explanationHinglish": "Samajho: Modern C++ avoid karta hai raw `new`/`delete` by delegating heap ownership to RAII types."
  },
  {
    "id": "cpp-adv-sp-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "smart_pointers",
    "type": "quiz",
    "title": "Exclusive Ownership",
    "prompt": "Which smart pointer enforces single unique ownership and cannot be copied?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "std::shared_ptr",
      "std::unique_ptr",
      "std::weak_ptr",
      "std::raw_ptr"
    ],
    "answer": "std::unique_ptr",
    "hints": [
      "Zero overhead compared to raw pointers; moved via `std::move`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::unique_ptr` owns its heap object exclusively and frees it automatically.",
    "explanationHinglish": "Samajho: `std::unique_ptr` owns its heap object exclusively and frees it automatically."
  },
  {
    "id": "cpp-adv-sp-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "smart_pointers",
    "type": "fill_blank",
    "title": "Factory Helper",
    "prompt": "Construct a `unique_ptr<int>` safely without writing raw `new`.",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "#include <memory>\nauto p = std::___<int>(42);",
    "tokens": [
      "make_unique",
      "new_unique",
      "create_ptr",
      "unique"
    ],
    "answer": [
      "make_unique"
    ],
    "hints": [
      "`<memory>` provides `make_unique` and `make_shared`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::make_unique<T>(args...)` is exception-safe and avoids bare `new`.",
    "explanationHinglish": "Samajho: `std::make_unique<T>(args...)` is exception-safe and avoid karta hai bare `new`."
  },
  {
    "id": "cpp-adv-sp-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "smart_pointers",
    "type": "predict_output",
    "title": "Shared Reference Count",
    "prompt": "What does this print?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "#include <iostream>\n#include <memory>\nint main() {\n    auto a = std::make_shared<int>(9);\n    auto b = a;\n    std::cout << a.use_count() << \" \" << *b;\n    return 0;\n}",
    "answer": "2 9",
    "hints": [
      "Copying `shared_ptr` increments the reference count from 1 to 2.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::shared_ptr` destroys the object when `use_count()` drops to 0; use `weak_ptr` to break reference cycles.",
    "explanationHinglish": "Samajho: `std::shared_ptr` destroys the object jab `use_count()` drops to 0; use `weak_ptr` to break reference cycles."
  },
  {
    "id": "cpp-adv-sp-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "smart_pointers",
    "type": "write_code",
    "title": "Unique Pointer Transfer",
    "prompt": "Create `auto p = make_unique<int>(x)` from stdin `x`, transfer ownership with `std::move` into `q`, add 10 to `*q`, and print `*q`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    int x; cin >> x;\n    auto p = make_unique<int>(x);\n    auto q = std::move(p);\n    *q += 10;\n    cout << *q;\n    return 0;\n}",
    "testCases": [
      {
        "input": "7\n",
        "expectedOutput": "17",
        "label": "Sample"
      }
    ],
    "hints": [
      "Use `make_unique<int>(x)`.",
      "Transfer via `auto q = std::move(p);`.",
      "Rule to apply: `std::move(p)` transfers unique ownership and leaves `p` equal to `nullptr`."
    ],
    "explanation": "`std::move(p)` transfers unique ownership and leaves `p` equal to `nullptr`.",
    "explanationHinglish": "Samajho: `std::move(p)` transfers unique ownership and leaves `p` equal to `nullptr`."
  },
  {
    "id": "cpp-adv-rec-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "recursion",
    "type": "predict_output",
    "title": "Fibonacci Call Trace",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\nint fib(int n) { return n <= 1 ? n : fib(n-1) + fib(n-2); }\nint main() { std::cout << fib(6); return 0; }",
    "answer": "8",
    "hints": [
      "0, 1, 1, 2, 3, 5, 8 -> fib(6) = 8.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Every recursive function needs a reachable base case (`n <= 1`) to terminate.",
    "explanationHinglish": "Samajho: Every recursive function needs a reachable base case (`n <= 1`) to terminate."
  },
  {
    "id": "cpp-adv-rec-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "recursion",
    "type": "quiz",
    "title": "Call Stack Cost",
    "prompt": "What fails if recursion goes 10,000,000 levels deep in C++?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "Heap overflow",
      "Stack overflow (segmentation fault)",
      "Silent truncation",
      "Integer wrap"
    ],
    "answer": "Stack overflow (segmentation fault)",
    "hints": [
      "Each call pushes a stack frame onto a finite ~1–8 MB thread stack.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Deep recursion risks stack overflow; convert tail/deep chains to an explicit loop or stack.",
    "explanationHinglish": "Samajho: Deep recursion risks stack overflow; convert tail/deep chains to an explicit loop or stack."
  },
  {
    "id": "cpp-adv-rec-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "recursion",
    "type": "fill_blank",
    "title": "Fast Modular Power",
    "prompt": "Complete binary exponentiation base case.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "long long modPow(long long a, long long b) {\n    if (b == 0) return ___;\n    long long half = modPow(a, b / 2);\n    return (b % 2) ? a * half * half : half * half;\n}",
    "tokens": [
      "1",
      "0",
      "a",
      "b"
    ],
    "answer": [
      "1"
    ],
    "hints": [
      "Any number to the 0th power is 1.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Halving exponent `b / 2` computes powers in O(log b) recursive steps.",
    "explanationHinglish": "Samajho: Halving exponent `b / 2` computes powers in O(log b) recursive steps."
  },
  {
    "id": "cpp-adv-rec-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "recursion",
    "type": "write_code",
    "title": "Recursive GCD",
    "prompt": "Implement Euclidean `int gcd(int a, int b)` recursively. Read `a b` and print `gcd(a, b)`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\nusing namespace std;\nint gcd(int a, int b) {\n    // base case b == 0\n}\nint main() {\n    int a, b; cin >> a >> b;\n    cout << gcd(a, b);\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\nusing namespace std;\nint gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}\nint main() {\n    int a, b; cin >> a >> b;\n    cout << gcd(a, b);\n    return 0;\n}",
    "testCases": [
      {
        "input": "48 18\n",
        "expectedOutput": "6",
        "label": "Sample"
      }
    ],
    "hints": [
      "If `b == 0` return `a`.",
      "Otherwise return `gcd(b, a % b)`.",
      "Rule to apply: Euclid's algorithm computes GCD in O(log min(a, b)) steps."
    ],
    "explanation": "Euclid's algorithm computes GCD in O(log min(a, b)) steps.",
    "explanationHinglish": "Samajho: Euclid's algorithm computes GCD in O(log min(a, b)) steps."
  },
  {
    "id": "cpp-adv-sort-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "sorting",
    "type": "predict_output",
    "title": "std::sort Complexity & Usage",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{5, 1, 4, 2};\n    std::sort(v.begin(), v.end());\n    std::cout << v[0] << \" \" << v[3];\n    return 0;\n}",
    "answer": "1 5",
    "hints": [
      "`std::sort` sorts in ascending order in O(N log N) time (Introsort).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::sort` guarantees worst-case O(N log N); use `std::stable_sort` when equal-key order matters.",
    "explanationHinglish": "Samajho: `std::sort` guarantees worst-case O(N log N); use `std::stable_sort` jab equal-key order matters."
  },
  {
    "id": "cpp-adv-sort-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "sorting",
    "type": "quiz",
    "title": "Strict Weak Ordering Comparator",
    "prompt": "Why must custom `std::sort` comparators use `<` (strict) instead of `<=`?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "`<=` is slower",
      "`<=` violates strict weak ordering and can crash or loop infinitely in Introsort",
      "`<=` reverses order",
      "C++ forbids `<=`"
    ],
    "answer": "`<=` violates strict weak ordering and can crash or loop infinitely in Introsort",
    "hints": [
      "Comparator `cmp(x, x)` MUST return `false`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Comparators must return `false` when two elements are equal (`a < b`, never `a <= b`).",
    "explanationHinglish": "Samajho: Comparators zaroor hona chahiye — return `false` jab two elements are equal (`a < b`, never `a <= b`)."
  },
  {
    "id": "cpp-adv-sort-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "sorting",
    "type": "fill_blank",
    "title": "Custom Lambda Comparator",
    "prompt": "Sort strings by length ascending.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "std::sort(w.begin(), w.end(), [](const string& a, const string& b) {\n    return a.size() ___ b.size();\n});",
    "tokens": [
      "<",
      "<=",
      ">",
      "=="
    ],
    "answer": [
      "<"
    ],
    "hints": [
      "Strict `<` puts shorter strings first safely.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Inline lambdas make custom `std::sort` keys concise.",
    "explanationHinglish": "Samajho: Inline lambdas make custom `std::sort` keys concise."
  },
  {
    "id": "cpp-adv-sort-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "sorting",
    "type": "write_code",
    "title": "Sort Pair by Score",
    "prompt": "Read `n`, then `n` lines of `name score`. Print names sorted by descending score (tie-break: alphabetical name).",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <string>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <string>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<pair<string, int>> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i].first >> v[i].second;\n    sort(v.begin(), v.end(), [](const auto& a, const auto& b) {\n        if (a.second != b.second) return a.second > b.second;\n        return a.first < b.first;\n    });\n    for (int i = 0; i < n; i++) cout << v[i].first << (i + 1 < n ? \"\\n\" : \"\");\n    return 0;\n}",
    "testCases": [
      {
        "input": "3\nAda 80\nLin 95\nKai 90\n",
        "expectedOutput": "Lin\nKai\nAda",
        "label": "Sample"
      }
    ],
    "hints": [
      "Compare `.second` descending first (`a.second > b.second`).",
      "Tie-break with `a.first < b.first`.",
      "Rule to apply: Custom comparators on `pair` or `struct` handle multi-column sorting cleanly."
    ],
    "explanation": "Custom comparators on `pair` or `struct` handle multi-column sorting cleanly.",
    "explanationHinglish": "Samajho: Custom comparators on `pair` or `struct` handle multi-column sorting cleanly."
  },
  {
    "id": "cpp-adv-search-001",
    "language": "cpp",
    "level": "advanced",
    "topic": "searching",
    "type": "predict_output",
    "title": "lower_bound Index",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{10, 20, 20, 30};\n    auto it = std::lower_bound(v.begin(), v.end(), 20);\n    std::cout << (it - v.begin());\n    return 0;\n}",
    "answer": "1",
    "hints": [
      "`lower_bound` returns iterator to first element >= target.",
      "Subtracting `v.begin()` gives index 1.",
      "Rule to apply: `lower_bound` finds first `>= x`; `upper_bound` finds first `> x`."
    ],
    "explanation": "`lower_bound` finds first `>= x`; `upper_bound` finds first `> x`.",
    "explanationHinglish": "Samajho: `lower_bound` finds pehla `>= x`; `upper_bound` finds pehla `> x`."
  },
  {
    "id": "cpp-adv-search-002",
    "language": "cpp",
    "level": "advanced",
    "topic": "searching",
    "type": "quiz",
    "title": "Overflow-Safe Midpoint",
    "prompt": "Why write `int mid = lo + (hi - lo) / 2;` instead of `(lo + hi) / 2` in C++?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "Shorter syntax",
      "Prevents signed 32-bit integer overflow when lo + hi > INT_MAX",
      "Faster division",
      "Works on unsorted arrays"
    ],
    "answer": "Prevents signed 32-bit integer overflow when lo + hi > INT_MAX",
    "hints": [
      "Two large ints near `2e9` overflow `int` when added.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`lo + (hi - lo) / 2` (or `std::midpoint` in C++20) avoids signed overflow.",
    "explanationHinglish": "Samajho: `lo + (hi - lo) / 2` (or `std::midpoint` in C++20) avoid karta hai signed overflow."
  },
  {
    "id": "cpp-adv-search-003",
    "language": "cpp",
    "level": "advanced",
    "topic": "searching",
    "type": "fill_blank",
    "title": "Binary Search Exists Check",
    "prompt": "Test whether `9` exists in sorted vector `v` in O(log N).",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "bool ok = std::___(v.begin(), v.end(), 9);",
    "tokens": [
      "binary_search",
      "find",
      "contains",
      "search"
    ],
    "answer": [
      "binary_search"
    ],
    "hints": [
      "`std::find` is O(N) linear scan; `std::binary_search` is O(log N) returning bool.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::binary_search` returns `true` or `false` on sorted ranges.",
    "explanationHinglish": "Samajho: `std::binary_search` return karta hai `true` or `false` on sorted ranges."
  },
  {
    "id": "cpp-adv-search-004",
    "language": "cpp",
    "level": "advanced",
    "topic": "searching",
    "type": "write_code",
    "title": "Binary Search Target Index",
    "prompt": "Read `n`, then `n` sorted integers, then `target`. Print the 0-based index of `target`, or `-1` if absent.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int target; cin >> target;\n    int lo = 0, hi = n - 1, ans = -1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) { ans = mid; break; }\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    cout << ans;\n    return 0;\n}",
    "testCases": [
      {
        "input": "4\n2 5 8 12\n8\n",
        "expectedOutput": "2",
        "label": "Sample"
      },
      {
        "input": "3\n1 4 9\n6\n",
        "expectedOutput": "-1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use `while (lo <= hi)`.",
      "Adjust `lo = mid + 1` or `hi = mid - 1`.",
      "Rule to apply: Standard inclusive binary search finds exact target indices in O(log N)."
    ],
    "explanation": "Standard inclusive binary search finds exact target indices in O(log N).",
    "explanationHinglish": "Samajho: Standard inclusive binary search finds exact target indices in O(log N)."
  },
  {
    "id": "cpp-exp-move-001",
    "language": "cpp",
    "level": "expert",
    "topic": "move_semantics",
    "type": "quiz",
    "title": "What `std::move` Actually Does",
    "prompt": "What does `std::move(x)` do at runtime?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "Copies all bytes",
      "Unconditionally casts `x` to an rvalue reference so move constructors can steal resources",
      "Deletes x immediately",
      "Moves x to CPU cache"
    ],
    "answer": "Unconditionally casts `x` to an rvalue reference so move constructors can steal resources",
    "hints": [
      "`std::move` itself moves nothing — it enables move overloads via casting.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::move` is a static cast to `T&&`, allowing callers to transfer buffers without deep copies.",
    "explanationHinglish": "Samajho: `std::move` is a static cast to `T&&`, allowing callers to transfer buffers bina deep copies."
  },
  {
    "id": "cpp-exp-move-002",
    "language": "cpp",
    "level": "expert",
    "topic": "move_semantics",
    "type": "predict_output",
    "title": "Vector After std::move",
    "prompt": "What does this print?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n    std::string a = \"CodeQuest\";\n    std::string b = std::move(a);\n    std::cout << b << \" \" << a.size();\n    return 0;\n}",
    "answer": "CodeQuest 0",
    "hints": [
      "`b` steals `a`'s internal character buffer.",
      "`a` is left in a valid empty state.",
      "Rule to apply: Moved-from standard containers remain valid and typically empty."
    ],
    "explanation": "Moved-from standard containers remain valid and typically empty.",
    "explanationHinglish": "Samajho: Moved-from standard containers remain valid and typically empty."
  },
  {
    "id": "cpp-exp-move-003",
    "language": "cpp",
    "level": "expert",
    "topic": "move_semantics",
    "type": "fill_blank",
    "title": "Rvalue Reference Parameter",
    "prompt": "Write the move constructor parameter syntax for class `Buffer`.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "Buffer(Buffer___ other) noexcept;",
    "tokens": [
      "&&",
      "&",
      "*",
      "const&"
    ],
    "answer": [
      "&&"
    ],
    "hints": [
      "Lvalue refs use `&`; rvalue refs use `&&`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Marking move constructors `noexcept` lets `std::vector` move rather than copy during reallocation.",
    "explanationHinglish": "Samajho: Marking move constructors `noexcept` lets `std::vector` move rather than copy during reallocation."
  },
  {
    "id": "cpp-exp-move-004",
    "language": "cpp",
    "level": "expert",
    "topic": "move_semantics",
    "type": "write_code",
    "title": "Move String Into Vector",
    "prompt": "Read a word `s`, move it into `vector<string> v` with `push_back(std::move(s))`, and print `v[0]`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\n#include <string>\n#include <utility>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\n#include <string>\n#include <utility>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    vector<string> v;\n    v.push_back(std::move(s));\n    cout << v[0];\n    return 0;\n}",
    "testCases": [
      {
        "input": "Quest\n",
        "expectedOutput": "Quest",
        "label": "Sample"
      }
    ],
    "hints": [
      "Call `v.push_back(std::move(s));`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Moving local strings into containers avoids redundant heap allocations.",
    "explanationHinglish": "Samajho: Moving local strings into containers avoid karta hai redundant heap allocations."
  },
  {
    "id": "cpp-exp-lam-001",
    "language": "cpp",
    "level": "expert",
    "topic": "lambdas",
    "type": "predict_output",
    "title": "Capture by Value vs Reference",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\nint main() {\n    int k = 10;\n    auto addK = [k](int x) { return x + k; };\n    k = 99;\n    std::cout << addK(5);\n    return 0;\n}",
    "answer": "15",
    "hints": [
      "`[k]` captures `k` by value at the moment the lambda is defined (10).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Value capture `[k]` snapshots `k`; reference capture `[&k]` observes later changes.",
    "explanationHinglish": "Samajho: Value capture `[k]` snapshots `k`; reference capture `[&k]` observes later changes."
  },
  {
    "id": "cpp-exp-lam-002",
    "language": "cpp",
    "level": "expert",
    "topic": "lambdas",
    "type": "fill_blank",
    "title": "Mutate Captured Reference",
    "prompt": "Capture `total` by reference so the lambda updates it directly.",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "int total = 0;\nauto add = [___](int x) { total += x; };\nadd(7);",
    "tokens": [
      "&total",
      "total",
      "=total",
      "*total"
    ],
    "answer": [
      "&total"
    ],
    "hints": [
      "Prefix variable name with `&` inside `[]`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`[&var]` captures by reference without copying.",
    "explanationHinglish": "Samajho: `[&var]` captures by reference bina copying."
  },
  {
    "id": "cpp-exp-lam-003",
    "language": "cpp",
    "level": "expert",
    "topic": "lambdas",
    "type": "quiz",
    "title": "Why `mutable` on Lambdas?",
    "prompt": "By default, why can't a `[x]` value-capture lambda modify `x` inside its body?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "options": [
      "Value captures are deleted",
      "A lambda's `operator()` is `const` by default; add `mutable` after `()` to modify its own copy",
      "Only pointers can change",
      "Syntax forbids it"
    ],
    "answer": "A lambda's `operator()` is `const` by default; add `mutable` after `()` to modify its own copy",
    "hints": [
      "Add `mutable`: `auto f = [x]() mutable { x++; };`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`mutable` allows modifying value-captured state inside the closure object.",
    "explanationHinglish": "Samajho: `mutable (in-place change ho sakta hai)` allows modifying value-captured state ke andar the closure object."
  },
  {
    "id": "cpp-exp-lam-004",
    "language": "cpp",
    "level": "expert",
    "topic": "lambdas",
    "type": "write_code",
    "title": "Lambda Count Filter",
    "prompt": "Read `n`, then `n` ints, then threshold `t`. Use `std::count_if` with a lambda capturing `t` to print how many values are `> t`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int t; cin >> t;\n    cout << count_if(a.begin(), a.end(), [t](int x) { return x > t; });\n    return 0;\n}",
    "testCases": [
      {
        "input": "5\n2 9 4 11 6\n5\n",
        "expectedOutput": "3",
        "label": "Sample"
      }
    ],
    "hints": [
      "Capture `[t]` in the predicate lambda.",
      "Return `x > t`.",
      "Rule to apply: `std::count_if` pairs cleanly with captured-threshold lambdas."
    ],
    "explanation": "`std::count_if` pairs cleanly with captured-threshold lambdas.",
    "explanationHinglish": "Samajho: `std::count_if` pairs cleanly with captured-threshold lambdas."
  },
  {
    "id": "cpp-exp-conc-001",
    "language": "cpp",
    "level": "expert",
    "topic": "concurrency",
    "type": "quiz",
    "title": "Thread Join vs Detach",
    "prompt": "What happens if a `std::thread t` goes out of scope without calling `.join()` or `.detach()`?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "Joins automatically",
      "`std::terminate()` aborts the program",
      "Continues silently",
      "Compiles away"
    ],
    "answer": "`std::terminate()` aborts the program",
    "hints": [
      "C++20 `std::jthread` auto-joins, whereas `std::thread` terminates if still joinable!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Always `.join()` a `std::thread` before destruction (or use C++20 `std::jthread`).",
    "explanationHinglish": "Samajho: Hamesha `.join()` a `std::thread` se pehle destruction (or use C++20 `std::jthread`)."
  },
  {
    "id": "cpp-exp-conc-002",
    "language": "cpp",
    "level": "expert",
    "topic": "concurrency",
    "type": "fill_blank",
    "title": "RAII Mutex Locking",
    "prompt": "Lock `mtx` safely for the current scope using RAII.",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "code": "std::mutex mtx;\nvoid inc(int& c) {\n    std::___<std::mutex> guard(mtx);\n    c++;\n}",
    "tokens": [
      "lock_guard",
      "lock",
      "unique_ptr",
      "thread"
    ],
    "answer": [
      "lock_guard"
    ],
    "hints": [
      "Raw `mtx.lock()` leaks if an exception throws before `unlock()`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::lock_guard` (or `std::scoped_lock`) unlocks automatically on scope exit.",
    "explanationHinglish": "Samajho: `std::lock_guard` (or `std::scoped_lock`) unlocks automatically on scope exit."
  },
  {
    "id": "cpp-exp-conc-003",
    "language": "cpp",
    "level": "expert",
    "topic": "concurrency",
    "type": "predict_output",
    "title": "Atomic Increment Safety",
    "prompt": "What does this print?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> hits{0};\n    hits.fetch_add(3);\n    std::cout << hits.load();\n    return 0;\n}",
    "answer": "3",
    "hints": [
      "`std::atomic<int>` performs lock-free race-free updates across threads.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::atomic<T>` prevents data races on single counters without needing a heavy mutex.",
    "explanationHinglish": "Samajho: `std::atomic<T>` rokta hai data races on single counters bina needing a heavy mutex."
  },
  {
    "id": "cpp-exp-conc-004",
    "language": "cpp",
    "level": "expert",
    "topic": "concurrency",
    "type": "write_code",
    "title": "Thread-Safe Accumulator With Mutex",
    "prompt": "Write a small function `safeAdd(int& sum, mutex& m, int x)` locking `m` with `lock_guard` and adding `x`. Read `a b`, call it twice, and print `sum`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <mutex>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <mutex>\nusing namespace std;\nvoid safeAdd(int& sum, mutex& m, int x) {\n    lock_guard<mutex> lk(m);\n    sum += x;\n}\nint main() {\n    int a, b, sum = 0; cin >> a >> b;\n    mutex m;\n    safeAdd(sum, m, a);\n    safeAdd(sum, m, b);\n    cout << sum;\n    return 0;\n}",
    "testCases": [
      {
        "input": "15 27\n",
        "expectedOutput": "42",
        "label": "Sample"
      }
    ],
    "hints": [
      "Guard `sum += x` with `lock_guard<mutex>`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "RAII lock guards prevent forgotten unlocks under early returns or exceptions.",
    "explanationHinglish": "Samajho: RAII lock guards prevent forgotten unlocks under early return karta hai or exceptions."
  },
  {
    "id": "cpp-exp-mod-001",
    "language": "cpp",
    "level": "expert",
    "topic": "modern_cpp",
    "type": "predict_output",
    "title": "Structured Bindings",
    "prompt": "What does this print in C++17?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <utility>\nint main() {\n    std::pair<int, int> p{4, 9};\n    auto [a, b] = p;\n    std::cout << a + b;\n    return 0;\n}",
    "answer": "13",
    "hints": [
      "`auto [a, b] = p` unpacks `p.first` and `p.second`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "C++17 structured bindings unpack tuples, pairs, and simple structs cleanly.",
    "explanationHinglish": "Samajho: C++17 structured bindings unpack tuples, pairs, and simple structs cleanly."
  },
  {
    "id": "cpp-exp-mod-002",
    "language": "cpp",
    "level": "expert",
    "topic": "modern_cpp",
    "type": "fill_blank",
    "title": "Optional Value Check",
    "prompt": "Use `std::optional<int>` to represent a value that might be absent.",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "#include <optional>\nstd::optional<int> findId(bool ok) {\n    if (!ok) return std::___;\n    return 7;\n}",
    "tokens": [
      "nullopt",
      "nullptr",
      "empty",
      "None"
    ],
    "answer": [
      "nullopt"
    ],
    "hints": [
      "`std::nullopt` represents an empty `std::optional`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::optional` replaces sentinel `-1` or nullable raw pointers clearly.",
    "explanationHinglish": "Samajho: `std::optional` replaces sentinel `-1` or nullable raw pointers clearly."
  },
  {
    "id": "cpp-exp-mod-003",
    "language": "cpp",
    "level": "expert",
    "topic": "modern_cpp",
    "type": "quiz",
    "title": "`constexpr` Guarantee",
    "prompt": "What does marking a function or variable `constexpr` enable?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "options": [
      "Disables optimization",
      "Allows evaluation at compile time when inputs are constant expressions",
      "Allocates on heap",
      "Turns off type checking"
    ],
    "answer": "Allows evaluation at compile time when inputs are constant expressions",
    "hints": [
      "Shifts work from runtime to build time.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`constexpr` enables zero-runtime-cost compile-time computation and constants.",
    "explanationHinglish": "Samajho: `constexpr` enables zero-runtime-cost compile-time computation and constants."
  },
  {
    "id": "cpp-exp-mod-004",
    "language": "cpp",
    "level": "expert",
    "topic": "modern_cpp",
    "type": "write_code",
    "title": "Optional Lookup Helper",
    "prompt": "Write `optional<int> parsePos(int x)` returning `nullopt` if `x <= 0`, else `x * 2`. Read `x` and print the result or `NONE`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <optional>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <optional>\nusing namespace std;\noptional<int> parsePos(int x) {\n    if (x <= 0) return nullopt;\n    return x * 2;\n}\nint main() {\n    int x; cin >> x;\n    auto res = parsePos(x);\n    if (res.has_value()) cout << *res;\n    else cout << \"NONE\";\n    return 0;\n}",
    "testCases": [
      {
        "input": "6\n",
        "expectedOutput": "12",
        "label": "Sample"
      },
      {
        "input": "-3\n",
        "expectedOutput": "NONE",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Check `res.has_value()` or `if (res)`.",
      "Read value via `*res`.",
      "Rule to apply: `std::optional` encodes possible absence directly in the return type."
    ],
    "explanation": "`std::optional` encodes possible absence directly in the return type.",
    "explanationHinglish": "Samajho: `std::optional` encodes possible absence directly in the return type."
  },
  {
    "id": "cpp-exp-graphs-001",
    "language": "cpp",
    "level": "expert",
    "topic": "graphs",
    "type": "predict_output",
    "title": "Adjacency List Setup",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<std::vector<int>> g(4);\n    g[1].push_back(2); g[1].push_back(3);\n    std::cout << g[1].size() << \" \" << g[2].size();\n    return 0;\n}",
    "answer": "2 0",
    "hints": [
      "Directed edge added only from 1 to 2 and 1 to 3.",
      "Node 2 has 0 outgoing edges.",
      "Rule to apply: Adjacency lists store O(V + E) memory, ideal for sparse graphs."
    ],
    "explanation": "Adjacency lists store O(V + E) memory, ideal for sparse graphs.",
    "explanationHinglish": "Samajho: Adjacency lists store O(V + E) memory, ideal for sparse graphs."
  },
  {
    "id": "cpp-exp-graphs-002",
    "language": "cpp",
    "level": "expert",
    "topic": "graphs",
    "type": "fill_blank",
    "title": "BFS Queue Type",
    "prompt": "Use the STL FIFO queue for breadth-first search.",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "code": "#include <queue>\nstd::___<int> q;\nq.push(1);\nint u = q.front(); q.pop();",
    "tokens": [
      "queue",
      "stack",
      "priority_queue",
      "deque"
    ],
    "answer": [
      "queue"
    ],
    "hints": [
      "BFS is FIFO (`std::queue`); DFS uses stack/recursion; Dijkstra uses `priority_queue`.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::queue` provides `push`, `front`, and `pop` in O(1).",
    "explanationHinglish": "Samajho: `std::queue` provides `push`, `front`, and `pop` in O(1)."
  },
  {
    "id": "cpp-exp-graphs-003",
    "language": "cpp",
    "level": "expert",
    "topic": "graphs",
    "type": "quiz",
    "title": "Dijkstra Min-Heap",
    "prompt": "Why do C++ competitive programmers write `priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>>` for Dijkstra?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "options": [
      "Defaults to min-heap",
      "`std::priority_queue` defaults to a MAX-heap, and `greater<>` flips it to a MIN-heap",
      "Avoids pairs",
      "Sorts graph edges"
    ],
    "answer": "`std::priority_queue` defaults to a MAX-heap, and `greater<>` flips it to a MIN-heap",
    "hints": [
      "Dijkstra always pops the smallest distance first.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "`std::priority_queue` is a max-heap by default; pass `greater<>` (or negate distances) for a min-heap.",
    "explanationHinglish": "Samajho: `std::priority_queue` is a max-heap by default; pass `greater<>` (or negate distances) for a min-heap."
  },
  {
    "id": "cpp-exp-graphs-004",
    "language": "cpp",
    "level": "expert",
    "topic": "graphs",
    "type": "write_code",
    "title": "BFS Shortest Path C++",
    "prompt": "Read `n m` (nodes 1..n, m undirected edges), `m` pairs `u v`, then `src dst`. Print shortest edge count or `-1`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> g(n + 1);\n    for (int i = 0; i < m; i++) {\n        int u, v; cin >> u >> v;\n        g[u].push_back(v); g[v].push_back(u);\n    }\n    int src, dst; cin >> src >> dst;\n    vector<int> dist(n + 1, -1);\n    queue<int> q;\n    dist[src] = 0; q.push(src);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int v : g[u]) {\n            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }\n        }\n    }\n    cout << dist[dst];\n    return 0;\n}",
    "testCases": [
      {
        "input": "4 3\n1 2\n2 3\n3 4\n1 4\n",
        "expectedOutput": "3",
        "label": "Sample"
      },
      {
        "input": "3 1\n1 2\n1 3\n",
        "expectedOutput": "-1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Initialize `dist(n + 1, -1)`.",
      "Set `dist[src] = 0` and run BFS with `queue<int>`.",
      "Rule to apply: BFS visits vertices in increasing distance order from `src`."
    ],
    "explanation": "BFS visits vertices in increasing distance order from `src`.",
    "explanationHinglish": "Samajho: BFS visits vertices in increasing distance order from `src`."
  },
  {
    "id": "cpp-exp-dp-001",
    "language": "cpp",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "predict_output",
    "title": "Coin Change Count Trace",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> dp(5, 0);\n    dp[0] = 1;\n    for (int c : {1, 2}) {\n        for (int s = c; s <= 4; s++) dp[s] += dp[s - c];\n    }\n    std::cout << dp[4];\n    return 0;\n}",
    "answer": "3",
    "hints": [
      "Ways to make 4 using coins {1, 2}: (1+1+1+1), (1+1+2), (2+2) = 3 ways.",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Looping coins on the outer loop counts unordered combinations without double-counting permutations.",
    "explanationHinglish": "Samajho: Looping coins on the outer loop counts unordered combinations bina double-counting permutations."
  },
  {
    "id": "cpp-exp-dp-002",
    "language": "cpp",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "fill_blank",
    "title": "DP Sentinel Infinity",
    "prompt": "Initialize a minimization DP table safely without overflow when adding 1.",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "code": "const int INF = 1e9;\nstd::vector<int> dp(amount + 1, ___);\ndp[0] = 0;",
    "tokens": [
      "INF",
      "INT_MAX",
      "-1",
      "0"
    ],
    "answer": [
      "INF"
    ],
    "hints": [
      "`INT_MAX + 1` overflows signed int into a negative number!",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Using `1e9` instead of `INT_MAX` prevents overflow when computing `dp[x] + 1`.",
    "explanationHinglish": "Samajho: Using `1e9` ke bajaye `INT_MAX` rokta hai overflow jab computing `dp[x] + 1`."
  },
  {
    "id": "cpp-exp-dp-003",
    "language": "cpp",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "quiz",
    "title": "0/1 Knapsack Loop Order",
    "prompt": "When optimizing 0/1 Knapsack to a 1D `dp[w]` array, why must weight `w` loop DOWNWARDS from `W` to `wt`?",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "options": [
      "Cache locality only",
      "So each item is used at most once instead of multiple times per row",
      "Avoids negative indices",
      "Required by C++"
    ],
    "answer": "So each item is used at most once instead of multiple times per row",
    "hints": [
      "Forward `w` reuses values already updated by the SAME item (unbounded knapsack).",
      "Trace the C++ types and statements line by line.",
      "Trace the C++ types and statements line by line."
    ],
    "explanation": "Iterating weight backwards reads strictly from the previous item's state.",
    "explanationHinglish": "Samajho: Iterating weight backwards reads strictly from the previous item's state."
  },
  {
    "id": "cpp-exp-dp-004",
    "language": "cpp",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "write_code",
    "title": "Max Subarray (Kadane DP)",
    "prompt": "Read `n`, then `n` integers (possibly negative). Print the maximum sum of any non-empty contiguous subarray.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    return 0;\n}\n",
    "solutionCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    long long x; cin >> x;\n    long long cur = x, best = x;\n    for (int i = 1; i < n; i++) {\n        cin >> x;\n        cur = max(x, cur + x);\n        best = max(best, cur);\n    }\n    cout << best;\n    return 0;\n}",
    "testCases": [
      {
        "input": "5\n-2 4 -1 3 -5\n",
        "expectedOutput": "6",
        "label": "Sample"
      },
      {
        "input": "3\n-5 -2 -9\n",
        "expectedOutput": "-2",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Seed `cur = best = first_element` so all-negative inputs work!",
      "Update `cur = max(x, cur + x)`.",
      "Rule to apply: Kadane's DP decides at each index whether to extend the running subarray or start fresh."
    ],
    "explanation": "Kadane's DP decides at each index whether to extend the running subarray or start fresh.",
    "explanationHinglish": "Samajho: Kadane's DP decides at har index whether to extend the running subarray or start fresh."
  }
];
