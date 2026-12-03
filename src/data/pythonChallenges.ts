import type { Challenge } from '../types';

export const PYTHON_CHALLENGES: Challenge[] = [
  {
    "id": "py-basic-variables-001",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "quiz",
    "title": "Valid Variable Name",
    "prompt": "Which variable name is valid in Python?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "2fast",
      "user_score",
      "user-score",
      "class"
    ],
    "answer": "user_score",
    "hints": [
      "Variable names cannot start with digits.",
      "Hyphens act like subtraction.",
      "Reserved keywords like class are invalid."
    ],
    "explanation": "Python identifiers can contain letters, digits, and underscores, and cannot start with a digit or match a keyword.",
    "explanationHinglish": "Samajho: Python identifiers can contain letters, digits, and underscores, and nahi kar sakta start with a digit or match a keyword."
  },
  {
    "id": "py-basic-variables-002",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "predict_output",
    "title": "Rebinding a Variable",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "coins = 10\ncoins = coins + 5\nprint(coins)",
    "answer": "15",
    "hints": [
      "Start with coins = 10.",
      "The second line reads old coins (10) and adds 5.",
      "coins is reassigned to 15."
    ],
    "explanation": "Variables in Python are labels bound to values; reassigning coins updates it to 15.",
    "explanationHinglish": "Samajho: Variables in Python are labels bound to values; reassigning coins updates it to 15."
  },
  {
    "id": "py-basic-variables-003",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "fill_blank",
    "title": "Swap Two Values",
    "prompt": "Fill in the Pythonic one-line swap between a and b.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "a = 3\nb = 9\na, b = ___, ___",
    "tokens": [
      "b",
      "a",
      "3",
      "temp"
    ],
    "answer": [
      "b",
      "a"
    ],
    "hints": [
      "Tuple unpacking assigns both sides simultaneously.",
      "a should receive b's value.",
      "b should receive a's value."
    ],
    "explanation": "a, b = b, a swaps two variables without needing a temporary variable.",
    "explanationHinglish": "Samajho: a, b = b, a swaps two variables bina needing a temporary variable."
  },
  {
    "id": "py-basic-variables-004",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "predict_output",
    "title": "Shared Reference Trap",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "x = 4\ny = x\nx = 10\nprint(y)",
    "answer": "4",
    "hints": [
      "y is assigned the integer 4.",
      "Integers are immutable in Python.",
      "Reassigning x does not change y."
    ],
    "explanation": "Rebinding x to 10 points x at a new object; y still holds 4.",
    "explanationHinglish": "Samajho: Rebinding x to 10 points x at a new object; y still holds 4."
  },
  {
    "id": "py-basic-variables-005",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "arrange_lines",
    "title": "Total Cost Pipeline",
    "prompt": "Arrange the lines to compute and print the final price with tax.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "total = price + tax",
      "print(total)",
      "price = 50",
      "tax = 5"
    ],
    "answer": [
      "price = 50",
      "tax = 5",
      "total = price + tax",
      "print(total)"
    ],
    "hints": [
      "Define inputs before computing total.",
      "total depends on price and tax.",
      "print(total) must come last."
    ],
    "explanation": "Variables must be assigned before they are read in total = price + tax.",
    "explanationHinglish": "Samajho: Variables zaroor hona chahiye — be assigned se pehle they are read in total = price + tax."
  },
  {
    "id": "py-basic-variables-006",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "fill_blank",
    "title": "Augmented Assignment",
    "prompt": "Complete the shorthand to triple score.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "score = 7\nscore ___ 3\nprint(score)",
    "tokens": [
      "*=",
      "+=",
      "=",
      "**="
    ],
    "answer": [
      "*="
    ],
    "hints": [
      "*= multiplies and reassigns in place.",
      "+= would add 3 instead of tripling.",
      "**= raises to a power."
    ],
    "explanation": "score *= 3 is shorthand for score = score * 3.",
    "explanationHinglish": "Samajho: score *= 3 is shorthand for score = score * 3."
  },
  {
    "id": "py-basic-variables-007",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "quiz",
    "title": "Case Sensitivity",
    "prompt": "If Score = 10 and score = 20, what is Score + score?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "20",
      "30",
      "40",
      "NameError"
    ],
    "answer": "30",
    "hints": [
      "Python treats uppercase and lowercase separately.",
      "Score and score are two distinct variables.",
      "10 + 20 equals 30."
    ],
    "explanation": "Identifiers in Python are case-sensitive, so Score and score hold independent values.",
    "explanationHinglish": "Samajho: Identifiers in Python are case-sensitive, so Score and score hold independent values."
  },
  {
    "id": "py-basic-variables-008",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "bug_hunt",
    "title": "Fix the Swap Bug",
    "prompt": "This code tries to swap two inputs and print them separated by a space, but prints the same number twice. Fix it!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "a = input().strip()\nb = input().strip()\na = b\nb = a\nprint(a, b)",
    "solutionCode": "a = input().strip()\nb = input().strip()\na, b = b, a\nprint(a, b)",
    "testCases": [
      {
        "input": "4\n9\n",
        "expectedOutput": "9 4",
        "label": "Sample"
      },
      {
        "input": "100\n25\n",
        "expectedOutput": "25 100",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "a = b overwrites the original value of a.",
      "Use a temp variable or tuple unpacking.",
      "Try a, b = b, a."
    ],
    "explanation": "Overwriting a before saving it loses a's original value. Tuple unpacking evaluates the right side first.",
    "explanationHinglish": "Samajho: Overwriting a se pehle saving it loses a's original value. Tuple unpacking evaluates the right side first."
  },
  {
    "id": "py-basic-variables-009",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "predict_output",
    "title": "Unpack Three Values",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "x, y, z = 1, 2, 3\nprint(x + z)",
    "answer": "4",
    "hints": [
      "x gets 1, y gets 2, z gets 3.",
      "y is ignored in the print.",
      "1 + 3 = 4."
    ],
    "explanation": "Multiple assignment binds each variable by position.",
    "explanationHinglish": "Samajho: Multiple assignment binds har variable by position."
  },
  {
    "id": "py-basic-variables-010",
    "language": "python",
    "level": "basic",
    "topic": "variables",
    "type": "write_code",
    "title": "Rectangle Area",
    "prompt": "Read width and height (two integers on separate lines) and print width * height.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Read two ints and print area\n",
    "solutionCode": "w = int(input())\nh = int(input())\nprint(w * h)",
    "testCases": [
      {
        "input": "5\n4\n",
        "expectedOutput": "20",
        "label": "Sample"
      },
      {
        "input": "12\n10\n",
        "expectedOutput": "120",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use int(input()) for each line.",
      "Store them in two variables.",
      "Print their product."
    ],
    "explanation": "Convert input strings to ints with int() before multiplying.",
    "explanationHinglish": "Samajho: Convert input strings to ints with int() se pehle multiplying."
  },
  {
    "id": "py-basic-types-001",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "quiz",
    "title": "Spot the String",
    "prompt": "What is type('42') in Python?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "<class 'int'>",
      "<class 'str'>",
      "<class 'float'>",
      "<class 'bool'>"
    ],
    "answer": "<class 'str'>",
    "hints": [
      "Anything inside quotes is text.",
      "Single or double quotes make a string.",
      "int has no quotes."
    ],
    "explanation": "Quotes around digits make '42' a string (str), not an integer.",
    "explanationHinglish": "Samajho: Quotes around digits make '42' a string (str), not an integer."
  },
  {
    "id": "py-basic-types-002",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Bool to Int Math",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "print(True + True + False)",
    "answer": "2",
    "hints": [
      "In Python, bool is a subclass of int.",
      "True acts like 1.",
      "False acts like 0."
    ],
    "explanation": "True equals 1 and False equals 0 in numeric expressions, yielding 2.",
    "explanationHinglish": "Samajho: True equals 1 and False equals 0 in numeric expressions, yielding 2."
  },
  {
    "id": "py-basic-types-003",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "fill_blank",
    "title": "Convert Text to Float",
    "prompt": "Convert the price text into a decimal number.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "raw = '19.5'\nprice = ___(raw)\nprint(price + 0.5)",
    "tokens": [
      "float",
      "int",
      "str",
      "bool"
    ],
    "answer": [
      "float"
    ],
    "hints": [
      "int('19.5') raises a ValueError.",
      "Use the decimal number constructor.",
      "float('19.5') returns 19.5."
    ],
    "explanation": "float() parses decimal strings cleanly, whereas int() only parses whole-number strings.",
    "explanationHinglish": "Samajho: float() parses decimal strings cleanly, whereas int() sirf parses whole-number strings."
  },
  {
    "id": "py-basic-types-004",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Division Result Type",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "x = 8 / 2\nprint(type(x).__name__)",
    "answer": "float",
    "hints": [
      "Single slash / performs true division.",
      "Even when divisible, / returns a float.",
      "4.0 is a float."
    ],
    "explanation": "In Python 3, / always produces a float (4.0), while // produces floor division.",
    "explanationHinglish": "Samajho: In Python 3, / hamesha banata hai a float (4.0), jabki // banata hai floor division."
  },
  {
    "id": "py-basic-types-005",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "quiz",
    "title": "Falsy Values",
    "prompt": "Which expression evaluates to False with bool()?",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "options": [
      "bool('0')",
      "bool([0])",
      "bool('')",
      "bool(-1)"
    ],
    "answer": "bool('')",
    "hints": [
      "Non-empty strings are truthy — even '0'.",
      "Non-empty lists like [0] are truthy.",
      "Only empty string '' is falsy."
    ],
    "explanation": "Empty containers and empty strings ('') are falsy; '0' has length 1 so it is truthy.",
    "explanationHinglish": "Samajho: Empty containers and empty strings ('') are falsy; '0' has length 1 so it is truthy."
  },
  {
    "id": "py-basic-types-006",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "arrange_lines",
    "title": "Safe Age Conversion",
    "prompt": "Arrange the lines to parse an age string, add 1, and print a message.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "lines": [
      "print(next_age)",
      "age = int(raw)",
      "raw = '17'",
      "next_age = age + 1"
    ],
    "answer": [
      "raw = '17'",
      "age = int(raw)",
      "next_age = age + 1",
      "print(next_age)"
    ],
    "hints": [
      "Start with the raw string.",
      "Cast to int before adding 1.",
      "Print last."
    ],
    "explanation": "Strings cannot be added to ints directly; int(raw) converts it first.",
    "explanationHinglish": "Samajho: Strings nahi kar sakta be added to ints directly; int(raw) converts it first."
  },
  {
    "id": "py-basic-types-007",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "fill_blank",
    "title": "Check Object Type",
    "prompt": "Fill in the function to check if val is an integer.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "val = 100\nprint(___(val, int))",
    "tokens": [
      "isinstance",
      "typeof",
      "is_int",
      "len"
    ],
    "answer": [
      "isinstance"
    ],
    "hints": [
      "Python uses a built-in function taking (obj, class).",
      "typeof is JavaScript, not Python.",
      "isinstance(100, int) returns True."
    ],
    "explanation": "isinstance(val, int) checks whether val is an instance of int.",
    "explanationHinglish": "Samajho: isinstance(val, int) check karta hai whether val is an instance of int."
  },
  {
    "id": "py-basic-types-008",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "bug_hunt",
    "title": "String + Int Concatenation Bug",
    "prompt": "This script crashes with a TypeError when adding 5 to the input number. Fix it!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "n = input()\nprint(n + 5)",
    "solutionCode": "n = int(input())\nprint(n + 5)",
    "testCases": [
      {
        "input": "10\n",
        "expectedOutput": "15",
        "label": "Sample"
      },
      {
        "input": "-3\n",
        "expectedOutput": "2",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "input() always returns a string (str).",
      "Convert input() with int().",
      "Then n + 5 adds integers."
    ],
    "explanation": "input() returns str, so wrap it in int() before performing arithmetic.",
    "explanationHinglish": "Samajho: input() return karta hai str, so wrap it in int() se pehle performing arithmetic."
  },
  {
    "id": "py-basic-types-009",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "predict_output",
    "title": "Dynamic Typing",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "box = 5\nbox = 'five'\nprint(type(box).__name__)",
    "answer": "str",
    "hints": [
      "Variables don't have fixed types in Python.",
      "The second line binds box to 'five'.",
      "The latest assignment determines the type."
    ],
    "explanation": "Python is dynamically typed: values carry types, not variable names.",
    "explanationHinglish": "Samajho: Python is dynamically typed: values carry types, not variable names."
  },
  {
    "id": "py-basic-types-010",
    "language": "python",
    "level": "basic",
    "topic": "types",
    "type": "write_code",
    "title": "Int and Float Sum",
    "prompt": "Read an integer a and a float b on separate lines, then print their sum rounded to 2 decimal places.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Read int a and float b\n",
    "solutionCode": "a = int(input())\nb = float(input())\nprint(round(a + b, 2))",
    "testCases": [
      {
        "input": "4\n2.35\n",
        "expectedOutput": "6.35",
        "label": "Sample"
      },
      {
        "input": "10\n0.125\n",
        "expectedOutput": "10.12",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use int(input()) for line 1 and float(input()) for line 2.",
      "Add them together.",
      "Use round(total, 2)."
    ],
    "explanation": "round(a + b, 2) keeps two decimal places after adding int and float.",
    "explanationHinglish": "Samajho: round(a + b, 2) rakhta hai two decimal places ke baad adding int and float."
  },
  {
    "id": "py-basic-io-001",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "Custom Separator",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "print('A', 'B', 'C', sep='-')",
    "answer": "A-B-C",
    "hints": [
      "Default sep is a space.",
      "sep='-' places a dash between arguments.",
      "No trailing dash is printed."
    ],
    "explanation": "print()'s sep parameter sets what appears between positional arguments.",
    "explanationHinglish": "Samajho: print()'s sep parameter sets what appears ke beech positional arguments."
  },
  {
    "id": "py-basic-io-002",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "Same-Line Print",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "print('Hi', end=' ')\nprint('Dev')",
    "answer": "Hi Dev",
    "hints": [
      "Default end is '\\n' (newline).",
      "end=' ' keeps the cursor on the same line.",
      "Both prints join with one space."
    ],
    "explanation": "Setting end=' ' replaces the newline with a space.",
    "explanationHinglish": "Samajho: Setting end=' ' replaces the newline with a space."
  },
  {
    "id": "py-basic-io-003",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "fill_blank",
    "title": "F-String Greeting",
    "prompt": "Complete the f-string so it prints Hello Ada!",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "name = 'Ada'\nprint(___'Hello {___}!')",
    "tokens": [
      "f",
      "name",
      "r",
      "'Ada'"
    ],
    "answer": [
      "f",
      "name"
    ],
    "hints": [
      "Prefix the string literal with f.",
      "Put the variable name inside curly braces.",
      "No quotes around name inside {}."
    ],
    "explanation": "f-strings evaluate {expressions} inline when prefixed with f.",
    "explanationHinglish": "Samajho: f-strings evaluate {expressions} inline jab prefixed with f."
  },
  {
    "id": "py-basic-io-004",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "quiz",
    "title": "Input Return Type",
    "prompt": "If the user types 99 into input(), what is the type of the returned value?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "options": [
      "int",
      "str",
      "float",
      "Depends on digits"
    ],
    "answer": "str",
    "hints": [
      "input() reads characters from stdin.",
      "It never guesses numbers automatically.",
      "You cast with int() or float() if needed."
    ],
    "explanation": "input() always returns a string (str), regardless of what the user types.",
    "explanationHinglish": "Samajho: input() hamesha return karta hai a string (str), regardless of what the user types."
  },
  {
    "id": "py-basic-io-005",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "arrange_lines",
    "title": "Greeting Builder",
    "prompt": "Order the lines to read a name and print 'Welcome, <name>'.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "print(msg)",
      "name = input().strip()",
      "msg = f'Welcome, {name}'"
    ],
    "answer": [
      "name = input().strip()",
      "msg = f'Welcome, {name}'",
      "print(msg)"
    ],
    "hints": [
      "Read input first.",
      "Format the message second.",
      "Print last."
    ],
    "explanation": "Stripping whitespace avoids stray newlines before formatting the greeting.",
    "explanationHinglish": "Samajho: Stripping whitespace avoid karta hai stray newlines se pehle formatting the greeting."
  },
  {
    "id": "py-basic-io-006",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "predict_output",
    "title": "F-String Math",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "x = 3\ny = 4\nprint(f'{x}x{y}={x*y}')",
    "answer": "3x4=12",
    "hints": [
      "Braces can hold expressions like x*y.",
      "Characters outside braces print literally.",
      "3*4 equals 12."
    ],
    "explanation": "Any valid Python expression can sit inside {} in an f-string.",
    "explanationHinglish": "Samajho: Any valid Python expression can sit ke andar {} in an f-string."
  },
  {
    "id": "py-basic-io-007",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "fill_blank",
    "title": "Format 2 Decimals",
    "prompt": "Format pi to two decimal places inside the f-string.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "pi = 3.14159\nprint(f'{pi:___}')",
    "tokens": [
      ".2f",
      "2d",
      ".2",
      "f2"
    ],
    "answer": [
      ".2f"
    ],
    "hints": [
      "Format specifiers follow a colon :.",
      "'.2f' means fixed-point with 2 decimals.",
      "d is for integers."
    ],
    "explanation": ":.2f formats a floating-point number to 2 decimal places.",
    "explanationHinglish": "Samajho: :.2f formats a floating-point number to 2 decimal places."
  },
  {
    "id": "py-basic-io-008",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "bug_hunt",
    "title": "Fix Missing F-Prefix",
    "prompt": "The program prints literal '{name}' instead of the input name. Fix it!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "name = input().strip()\nprint('Hi {name}!')",
    "solutionCode": "name = input().strip()\nprint(f'Hi {name}!')",
    "testCases": [
      {
        "input": "Zara\n",
        "expectedOutput": "Hi Zara!",
        "label": "Sample"
      },
      {
        "input": "Kiran\n",
        "expectedOutput": "Hi Kiran!",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Look closely at the string prefix.",
      "Without f, {name} is plain text.",
      "Add f right before the opening quote."
    ],
    "explanation": "Braces only interpolate variables when the string is prefixed with f.",
    "explanationHinglish": "Samajho: Braces sirf interpolate variables jab the string is prefixed with f."
  },
  {
    "id": "py-basic-io-009",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "quiz",
    "title": "Reading Two Space-Separated Ints",
    "prompt": "What does `a, b = map(int, input().split())` do for input `10 20`?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "Raises ValueError",
      "Assigns a=10, b=20",
      "Assigns a='10', b='20'",
      "Stores a list in a"
    ],
    "answer": "Assigns a=10, b=20",
    "hints": [
      "input().split() produces ['10', '20'].",
      "map(int, ...) converts each string to int.",
      "Unpacking binds 10 to a and 20 to b."
    ],
    "explanation": "split() + map(int, ...) is the classic way to read multiple integers from one line.",
    "explanationHinglish": "Samajho: split() + map(int, ...) is the classic way to read multiple integers from one line."
  },
  {
    "id": "py-basic-io-010",
    "language": "python",
    "level": "basic",
    "topic": "input_output",
    "type": "write_code",
    "title": "Echo With Pipe",
    "prompt": "Read two words on one line separated by a space, and print them joined by ' | ' (e.g., 'hello | world').",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Read one line with two words\n",
    "solutionCode": "a, b = input().split()\nprint(a, b, sep=' | ')",
    "testCases": [
      {
        "input": "code quest\n",
        "expectedOutput": "code | quest",
        "label": "Sample"
      },
      {
        "input": "py cpp\n",
        "expectedOutput": "py | cpp",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use input().split() to split on space.",
      "Unpack into a, b.",
      "Use print(a, b, sep=' | ')."
    ],
    "explanation": "input().split() separates whitespace tokens cleanly, and sep=' | ' joins them.",
    "explanationHinglish": "Samajho: input().split() separates whitespace tokens cleanly, and sep=' | ' joins them."
  },
  {
    "id": "py-basic-operators-001",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Floor Division",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "print(17 // 5)",
    "answer": "3",
    "hints": [
      "// divides and drops the remainder.",
      "5 goes into 17 three full times.",
      "Unlike /, // returns an int here."
    ],
    "explanation": "// performs integer (floor) division, returning 3.",
    "explanationHinglish": "Samajho: // performs integer (floor) division, returning 3."
  },
  {
    "id": "py-basic-operators-002",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Modulo Remainder",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "print(17 % 5)",
    "answer": "2",
    "hints": [
      "% gives the remainder after division.",
      "17 = 5 * 3 + 2.",
      "The remainder is 2."
    ],
    "explanation": "The modulo operator % computes the remainder of 17 divided by 5.",
    "explanationHinglish": "Samajho: The modulo operator % computes the remainder of 17 divided by 5."
  },
  {
    "id": "py-basic-operators-003",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "quiz",
    "title": "Exponentiation Precedence",
    "prompt": "What does `2 ** 3 * 2` evaluate to?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "64",
      "16",
      "12",
      "10"
    ],
    "answer": "16",
    "hints": [
      "** has higher precedence than *.",
      "First compute 2 ** 3 = 8.",
      "Then 8 * 2 = 16."
    ],
    "explanation": "Exponentiation (**) binds tighter than multiplication (*), so (2**3)*2 = 16.",
    "explanationHinglish": "Samajho: Exponentiation (**) binds tighter than multiplication (*), so (2**3)*2 = 16."
  },
  {
    "id": "py-basic-operators-004",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "fill_blank",
    "title": "Even Number Check",
    "prompt": "Check whether n is even using modulo.",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "n = 14\nis_even = (n ___ 2 ___ 0)\nprint(is_even)",
    "tokens": [
      "%",
      "==",
      "//",
      "="
    ],
    "answer": [
      "%",
      "=="
    ],
    "hints": [
      "Even numbers leave remainder 0 when divided by 2.",
      "Use == for equality comparison, not =.",
      "Rule to apply: n % 2 == 0 is True precisely when n is divisible by 2."
    ],
    "explanation": "n % 2 == 0 is True precisely when n is divisible by 2.",
    "explanationHinglish": "Samajho: n % 2 == 0 is True precisely jab n is divisible by 2."
  },
  {
    "id": "py-basic-operators-005",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "arrange_lines",
    "title": "Minutes and Seconds",
    "prompt": "Order lines to split total_sec=130 into minutes and remaining seconds.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "secs = total_sec % 60",
      "print(mins, secs)",
      "total_sec = 130",
      "mins = total_sec // 60"
    ],
    "answer": [
      "total_sec = 130",
      "mins = total_sec // 60",
      "secs = total_sec % 60",
      "print(mins, secs)"
    ],
    "hints": [
      "Define total_sec first.",
      "Use // for whole minutes and % for leftover seconds.",
      "Print last."
    ],
    "explanation": "Floor division // gets whole minutes and modulo % gets remaining seconds.",
    "explanationHinglish": "Samajho: Floor division // gets whole minutes and modulo % gets remaining seconds."
  },
  {
    "id": "py-basic-operators-006",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "predict_output",
    "title": "Chained Comparison",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "x = 5\nprint(1 < x < 10)",
    "answer": "True",
    "hints": [
      "Python supports chained comparisons!",
      "1 < 5 and 5 < 10 are both checked.",
      "Both are True."
    ],
    "explanation": "Chained comparisons like 1 < x < 10 evaluate as (1 < x) and (x < 10).",
    "explanationHinglish": "Samajho: Chained comparisons like 1 < x < 10 evaluate as (1 < x) and (x < 10)."
  },
  {
    "id": "py-basic-operators-007",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "quiz",
    "title": "Identity vs Equality",
    "prompt": "What is the difference between == and is?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "No difference",
      "== checks value equality, is checks same object in memory",
      "is checks value, == checks type",
      "== only works on numbers"
    ],
    "answer": "== checks value equality, is checks same object in memory",
    "hints": [
      "Two separate lists [1] and [1] have equal values.",
      "They live at different memory addresses.",
      "Use == for values and `is None` for identity."
    ],
    "explanation": "== compares values; `is` tests object identity (same memory reference).",
    "explanationHinglish": "Samajho: == compares values; `is` tests object identity (same memory reference)."
  },
  {
    "id": "py-basic-operators-008",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "bug_hunt",
    "title": "Integer Division Bug",
    "prompt": "Read two integers a and b and print the whole-number quotient (a divided by b, rounded down). Current code prints a float like 3.5!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "a = int(input())\nb = int(input())\nprint(a / b)",
    "solutionCode": "a = int(input())\nb = int(input())\nprint(a // b)",
    "testCases": [
      {
        "input": "7\n2\n",
        "expectedOutput": "3",
        "label": "Sample"
      },
      {
        "input": "19\n5\n",
        "expectedOutput": "3",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Single / always produces a float.",
      "Replace / with // for floor division.",
      "Rule to apply: Use // instead of / when you need an integer quotient."
    ],
    "explanation": "Use // instead of / when you need an integer quotient.",
    "explanationHinglish": "Samajho: Use // ke bajaye / jab you need an integer quotient."
  },
  {
    "id": "py-basic-operators-009",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "fill_blank",
    "title": "Logical AND",
    "prompt": "Check if score is at least 50 AND lives is greater than 0.",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "can_continue = score >= 50 ___ lives > 0",
    "tokens": [
      "and",
      "&&",
      "or",
      "&"
    ],
    "answer": [
      "and"
    ],
    "hints": [
      "Python uses English words for boolean logic.",
      "&& is C++/JS syntax, not Python.",
      "Rule to apply: Python uses `and`, `or`, and `not` for boolean logic."
    ],
    "explanation": "Python uses `and`, `or`, and `not` for boolean logic.",
    "explanationHinglish": "Samajho: Python uses `and`, `or`, and `not` for boolean logic."
  },
  {
    "id": "py-basic-operators-010",
    "language": "python",
    "level": "basic",
    "topic": "operators",
    "type": "write_code",
    "title": "Last Digit",
    "prompt": "Read an integer n (>= 0) and print its last digit.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Print the last digit of n\n",
    "solutionCode": "n = int(input())\nprint(n % 10)",
    "testCases": [
      {
        "input": "487\n",
        "expectedOutput": "7",
        "label": "Sample"
      },
      {
        "input": "90\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Dividing by 10 gives a remainder equal to the ones digit.",
      "Use the % operator with 10.",
      "Rule to apply: n % 10 extracts the units (last) digit of any non-negative integer."
    ],
    "explanation": "n % 10 extracts the units (last) digit of any non-negative integer.",
    "explanationHinglish": "Samajho: n % 10 extracts the units (last) digit of any non-negative integer."
  },
  {
    "id": "py-basic-conditions-001",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "First Matching Branch",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "score = 85\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelse:\n    print('C')",
    "answer": "B",
    "hints": [
      "Check score >= 90 first: 85 >= 90 is False.",
      "Next check elif score >= 80: True!",
      "Python skips remaining branches once one matches."
    ],
    "explanation": "if/elif/else runs only the first branch whose condition is True.",
    "explanationHinglish": "Samajho: if/elif/else run hota hai sirf the pehla branch whose condition is True."
  },
  {
    "id": "py-basic-conditions-002",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "fill_blank",
    "title": "Else-If Keyword",
    "prompt": "Complete the condition branch to test zero.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "x = 0\nif x > 0:\n    print('pos')\n___ x == 0:\n    print('zero')",
    "tokens": [
      "elif",
      "else if",
      "elseif",
      "if"
    ],
    "answer": [
      "elif"
    ],
    "hints": [
      "Python shortens 'else if' into one word.",
      "It is spelled elif.",
      "Rule to apply: Python uses `elif` rather than `else if`."
    ],
    "explanation": "Python uses `elif` rather than `else if`.",
    "explanationHinglish": "Samajho: Python uses `elif` rather than `else if`."
  },
  {
    "id": "py-basic-conditions-003",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "quiz",
    "title": "Indentation Rule",
    "prompt": "What happens if code inside an `if` block is not indented?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "Runs anyway",
      "IndentationError",
      "Skipped silently",
      "Prints None"
    ],
    "answer": "IndentationError",
    "hints": [
      "Python doesn't use curly braces for blocks.",
      "Indentation defines block membership.",
      "Missing indent causes a syntax-level error."
    ],
    "explanation": "Python enforces indentation (typically 4 spaces) to delimit blocks; missing it raises IndentationError.",
    "explanationHinglish": "Samajho: Python enforces indentation (typically 4 spaces) to delimit blocks; missing it raises IndentationError."
  },
  {
    "id": "py-basic-conditions-004",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "Inline Ternary",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "age = 20\nlabel = 'adult' if age >= 18 else 'minor'\nprint(label)",
    "answer": "adult",
    "hints": [
      "Evaluate the middle condition first: 20 >= 18 is True.",
      "When True, the left value ('adult') is chosen.",
      "Rule to apply: Python's conditional expression follows: `true_val if cond else false_val`."
    ],
    "explanation": "Python's conditional expression follows: `true_val if cond else false_val`.",
    "explanationHinglish": "Samajho: Python's conditional expression follows: `true_val if cond else false_val`."
  },
  {
    "id": "py-basic-conditions-005",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "arrange_lines",
    "title": "Sign Classifier",
    "prompt": "Arrange the lines to print 'neg' if n < 0, otherwise 'non-neg'.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "else:",
      "    print('neg')",
      "n = -4",
      "    print('non-neg')",
      "if n < 0:"
    ],
    "answer": [
      "n = -4",
      "if n < 0:",
      "    print('neg')",
      "else:",
      "    print('non-neg')"
    ],
    "hints": [
      "Set n first.",
      "Start with if n < 0: followed by its indented print.",
      "else: handles all other numbers."
    ],
    "explanation": "Indented statements execute conditionally under their matching header.",
    "explanationHinglish": "Samajho: Indented statements execute conditionally under their matching header."
  },
  {
    "id": "py-basic-conditions-006",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "predict_output",
    "title": "Two Separate Ifs",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "n = 12\nif n > 5:\n    print('big')\nif n % 2 == 0:\n    print('even')",
    "answer": "big\neven",
    "hints": [
      "These are two independent `if` blocks, NOT `elif`.",
      "12 > 5 is True -> prints big.",
      "12 % 2 == 0 is True -> prints even."
    ],
    "explanation": "Two separate `if` statements are both evaluated independently.",
    "explanationHinglish": "Samajho: Two separate `if` statements are both evaluated independently."
  },
  {
    "id": "py-basic-conditions-007",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "fill_blank",
    "title": "Membership Test",
    "prompt": "Check whether 'py' is inside the word.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "word = 'python'\n___ 'py' ___ word:\n    print('match')",
    "tokens": [
      "if",
      "in",
      "is",
      "has"
    ],
    "answer": [
      "if",
      "in"
    ],
    "hints": [
      "Start the conditional with if.",
      "Use the `in` operator for substring checks.",
      "Rule to apply: `in` checks substring or collection membership cleanly."
    ],
    "explanation": "`in` checks substring or collection membership cleanly.",
    "explanationHinglish": "Samajho: `in` check karta hai substring or collection membership cleanly."
  },
  {
    "id": "py-basic-conditions-008",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "bug_hunt",
    "title": "Grade Cutoff Order Bug",
    "prompt": "Scores >= 90 should print A, >= 80 print B, else C. Right now 95 prints B! Fix the branch order.",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "s = int(input())\nif s >= 80:\n    print('B')\nelif s >= 90:\n    print('A')\nelse:\n    print('C')",
    "solutionCode": "s = int(input())\nif s >= 90:\n    print('A')\nelif s >= 80:\n    print('B')\nelse:\n    print('C')",
    "testCases": [
      {
        "input": "95\n",
        "expectedOutput": "A",
        "label": "Sample"
      },
      {
        "input": "82\n",
        "expectedOutput": "B",
        "hidden": true,
        "label": "Hidden 1"
      },
      {
        "input": "70\n",
        "expectedOutput": "C",
        "hidden": true,
        "label": "Hidden 2"
      }
    ],
    "hints": [
      "95 >= 80 is True, so the first branch catches it early!",
      "Put the strictest condition (>= 90) first.",
      "Rule to apply: Always order descending thresholds from highest to lowest in elif chains."
    ],
    "explanation": "Always order descending thresholds from highest to lowest in elif chains.",
    "explanationHinglish": "Samajho: Hamesha order descending thresholds from highest to lowest in elif chains."
  },
  {
    "id": "py-basic-conditions-009",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "quiz",
    "title": "Short-Circuit Evaluation",
    "prompt": "In `x != 0 and (10 / x) > 2`, what happens when x = 0?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "ZeroDivisionError",
      "Evaluates safely to False",
      "Evaluates to True",
      "None"
    ],
    "answer": "Evaluates safely to False",
    "hints": [
      "`and` checks the left side first.",
      "0 != 0 is False.",
      "Python skips evaluating the right side."
    ],
    "explanation": "Because `and` short-circuits when the left side is False, 10 / 0 is never executed.",
    "explanationHinglish": "Samajho: Because `and` short-circuits jab the left side is False, 10 / 0 is never executed."
  },
  {
    "id": "py-basic-conditions-010",
    "language": "python",
    "level": "basic",
    "topic": "conditions",
    "type": "write_code",
    "title": "Max of Two Numbers",
    "prompt": "Read two integers on separate lines and print the larger one.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Read a and b, print larger\n",
    "solutionCode": "a = int(input())\nb = int(input())\nprint(a if a >= b else b)",
    "testCases": [
      {
        "input": "7\n12\n",
        "expectedOutput": "12",
        "label": "Sample"
      },
      {
        "input": "-2\n-9\n",
        "expectedOutput": "-2",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Read both integers with int(input()).",
      "Compare a >= b with if/else.",
      "Rule to apply: Compare the two values and output whichever is greater."
    ],
    "explanation": "Compare the two values and output whichever is greater.",
    "explanationHinglish": "Samajho: Compare the two values and output whichever is greater."
  },
  {
    "id": "py-basic-loops-001",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Basic Range Loop",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "for i in range(3):\n    print(i, end=' ')",
    "answer": "0 1 2",
    "hints": [
      "range starts at 0",
      "3 is excluded",
      "end=' ' keeps one line"
    ],
    "explanation": "range(3) yields 0, 1 and 2.",
    "explanationHinglish": "Samajho: range(3) deta hai 0, 1 and 2."
  },
  {
    "id": "py-basic-loops-002",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Range With Step",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "for n in range(2, 9, 3):\n    print(n, end=',')",
    "answer": "2,5,8,",
    "hints": [
      "Start at 2.",
      "Step by 3: 2, 5, 8.",
      "Next would be 11 which exceeds 9."
    ],
    "explanation": "range(start, stop, step) advances by step and stops strictly before stop.",
    "explanationHinglish": "Samajho: range(start, stop, step) advances by step and stops strictly se pehle stop."
  },
  {
    "id": "py-basic-loops-003",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "fill_blank",
    "title": "Countdown While Loop",
    "prompt": "Fill in the while loop so it prints 3, 2, 1.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "c = 3\n___ c > 0:\n    print(c)\n    c ___ 1",
    "tokens": [
      "while",
      "-=",
      "for",
      "+="
    ],
    "answer": [
      "while",
      "-="
    ],
    "hints": [
      "while repeats as long as c > 0.",
      "Subtract 1 each iteration to avoid an infinite loop.",
      "Rule to apply: Decrementing c with -= 1 ensures the while loop terminates cleanly."
    ],
    "explanation": "Decrementing c with -= 1 ensures the while loop terminates cleanly.",
    "explanationHinglish": "Samajho: Decrementing c with -= 1 ensures the jabki loop terminates cleanly."
  },
  {
    "id": "py-basic-loops-004",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "quiz",
    "title": "Break vs Continue",
    "prompt": "What does `continue` do inside a loop?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "options": [
      "Exits the whole loop",
      "Skips the rest of the current iteration and moves to the next",
      "Restarts from index 0",
      "Pauses for input"
    ],
    "answer": "Skips the rest of the current iteration and moves to the next",
    "hints": [
      "break exits the loop completely.",
      "continue jumps back to the loop header for the next item.",
      "Rule to apply: `continue` skips remaining statements in the current iteration; `break` exits the loop."
    ],
    "explanation": "`continue` skips remaining statements in the current iteration; `break` exits the loop.",
    "explanationHinglish": "Samajho: `continue` skips remaining statements in the current iteration; `break` exits the loop."
  },
  {
    "id": "py-basic-loops-005",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "arrange_lines",
    "title": "Sum 1 to 4",
    "prompt": "Arrange the lines to compute and print the sum of 1 + 2 + 3 + 4.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    total += i",
      "total = 0",
      "print(total)",
      "for i in range(1, 5):"
    ],
    "answer": [
      "total = 0",
      "for i in range(1, 5):",
      "    total += i",
      "print(total)"
    ],
    "hints": [
      "Initialize accumulator total = 0 before the loop.",
      "range(1, 5) yields 1..4.",
      "Print after the loop finishes."
    ],
    "explanation": "Initializing total = 0 outside the loop prevents resetting it on every step.",
    "explanationHinglish": "Samajho: Initializing total = 0 ke bahar the loop rokta hai resetting it on har ek step."
  },
  {
    "id": "py-basic-loops-006",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Loop Else Clause",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "for i in range(3):\n    if i == 1:\n        break\nelse:\n    print('done')\nprint('end')",
    "answer": "end",
    "hints": [
      "for...else only runs `else` if the loop finishes without `break`.",
      "Here i == 1 triggers `break`.",
      "So 'done' is skipped, and 'end' prints."
    ],
    "explanation": "A loop's `else` block runs only when the loop completes naturally without hitting `break`.",
    "explanationHinglish": "Samajho: A loop's `else` block run hota hai sirf jab the loop completes naturally bina hitting `break`."
  },
  {
    "id": "py-basic-loops-007",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "fill_blank",
    "title": "Index + Value Loop",
    "prompt": "Fill in the helper that yields both index and item.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "for idx, ch in ___('abc'):\n    print(idx, ch)",
    "tokens": [
      "enumerate",
      "zip",
      "range",
      "items"
    ],
    "answer": [
      "enumerate"
    ],
    "hints": [
      "enumerate() pairs each element with its 0-based index.",
      "zip combines multiple iterables.",
      "Rule to apply: enumerate() gives (index, value) pairs cleanly without manual counters."
    ],
    "explanation": "enumerate() gives (index, value) pairs cleanly without manual counters.",
    "explanationHinglish": "Samajho: enumerate() deta hai (index, value) pairs cleanly bina manual counters."
  },
  {
    "id": "py-basic-loops-008",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "bug_hunt",
    "title": "Off-By-One Sum Bug",
    "prompt": "Read integer n and print the sum 1 + 2 + ... + n. Right now it stops at n-1!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "n = int(input())\ns = 0\nfor i in range(1, n):\n    s += i\nprint(s)",
    "solutionCode": "n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s += i\nprint(s)",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "15",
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
      "range(1, n) excludes n!",
      "Change stop bound to n + 1.",
      "Rule to apply: Because range's stop argument is exclusive, use range(1, n + 1) to include n."
    ],
    "explanation": "Because range's stop argument is exclusive, use range(1, n + 1) to include n.",
    "explanationHinglish": "Samajho: Because range's stop argument is exclusive, use range(1, n + 1) to include n."
  },
  {
    "id": "py-basic-loops-009",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "predict_output",
    "title": "Nested Loop Count",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "count = 0\nfor i in range(3):\n    for j in range(2):\n        count += 1\nprint(count)",
    "answer": "6",
    "hints": [
      "Outer loop runs 3 times.",
      "Inner loop runs 2 times for each outer step.",
      "3 * 2 = 6."
    ],
    "explanation": "Nested loops multiply iteration counts: 3 outer × 2 inner = 6 increments.",
    "explanationHinglish": "Samajho: Nested loops multiply iteration counts: 3 outer × 2 inner = 6 increments."
  },
  {
    "id": "py-basic-loops-010",
    "language": "python",
    "level": "basic",
    "topic": "loops",
    "type": "write_code",
    "title": "Factorial Builder",
    "prompt": "Read integer n (>= 0) and print n! (factorial of n). Recall 0! = 1.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Compute n! using a loop\n",
    "solutionCode": "n = int(input())\nans = 1\nfor i in range(2, n + 1):\n    ans *= i\nprint(ans)",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "120",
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
      "Start ans = 1.",
      "Loop i from 2 to n + 1.",
      "Multiply ans *= i."
    ],
    "explanation": "Starting ans at 1 handles 0! = 1 naturally and multiplies 2..n.",
    "explanationHinglish": "Samajho: Starting ans at 1 handles 0! = 1 naturally and multiplies 2..n."
  },
  {
    "id": "py-basic-strings-001",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "Reverse Slice",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "s = 'code'\nprint(s[::-1])",
    "answer": "edoc",
    "hints": [
      "Slice syntax is [start:stop:step].",
      "A step of -1 walks backwards.",
      "Reverses 'code' to 'edoc'."
    ],
    "explanation": "s[::-1] slices from end to start with step -1, reversing the string.",
    "explanationHinglish": "Samajho: s[::-1] slices from end to start with step -1, reversing the string."
  },
  {
    "id": "py-basic-strings-002",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "fill_blank",
    "title": "Clean Whitespace",
    "prompt": "Remove leading and trailing spaces from raw.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "raw = '  python  '\nprint(raw.___())",
    "tokens": [
      "strip",
      "trim",
      "split",
      "clean"
    ],
    "answer": [
      "strip"
    ],
    "hints": [
      "JavaScript uses trim(); Python uses a different word.",
      "strip() removes outer whitespace.",
      "Rule to apply: ."
    ],
    "explanation": ".strip() removes leading and trailing whitespace characters.",
    "explanationHinglish": "Samajho: .strip() removes leading and trailing whitespace characters."
  },
  {
    "id": "py-basic-strings-003",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "quiz",
    "title": "String Immutability",
    "prompt": "What happens if you run `s = 'cat'; s[0] = 'b'`?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "s becomes 'bat'",
      "TypeError: 'str' does not support item assignment",
      "IndexError",
      "Prints 'cat'"
    ],
    "answer": "TypeError: 'str' does not support item assignment",
    "hints": [
      "Strings cannot be modified in place.",
      "You must build a new string instead (e.g. 'b' + s[1:]).",
      "Rule to apply: Python strings are immutable, so item assignment raises TypeError."
    ],
    "explanation": "Python strings are immutable, so item assignment raises TypeError.",
    "explanationHinglish": "Samajho: Python strings are immutable (in-place change ho sakta hai) (change nahi ho sakta), so item assignment raises TypeError."
  },
  {
    "id": "py-basic-strings-004",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "Slice Bounds",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "s = 'CodeQuest'\nprint(s[4:9])",
    "answer": "Quest",
    "hints": [
      "Index 0='C', 1='o', 2='d', 3='e', 4='Q'.",
      "Stop index 9 is exclusive.",
      "Characters 4..8 form 'Quest'."
    ],
    "explanation": "Slicing s[start:stop] includes start and excludes stop.",
    "explanationHinglish": "Samajho: Slicing s[start:stop] includes start and excludes stop."
  },
  {
    "id": "py-basic-strings-005",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "arrange_lines",
    "title": "Uppercased Words",
    "prompt": "Order lines to split a sentence into words and print the count.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "words = text.split()",
      "print(count)",
      "text = 'learn python fast'",
      "count = len(words)"
    ],
    "answer": [
      "text = 'learn python fast'",
      "words = text.split()",
      "count = len(words)",
      "print(count)"
    ],
    "hints": [
      "Define text first.",
      "Split on spaces before measuring len().",
      "Rule to apply: ."
    ],
    "explanation": ".split() turns whitespace-separated text into a list of words.",
    "explanationHinglish": "Samajho: .split() turns whitespace-separated text into a list of words."
  },
  {
    "id": "py-basic-strings-006",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "Join List of Strings",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "parts = ['2026', '12', '03']\nprint('-'.join(parts))",
    "answer": "2026-12-03",
    "hints": [
      "The separator string calls .join(iterable).",
      "'-' is placed between items.",
      "Rule to apply: `sep."
    ],
    "explanation": "`sep.join(list)` stitches string elements together efficiently.",
    "explanationHinglish": "Samajho: `sep.join(list)` stitches string elements together efficiently."
  },
  {
    "id": "py-basic-strings-007",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "fill_blank",
    "title": "Count Substring",
    "prompt": "Count how many times 'a' appears in s.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "s = 'banana'\nprint(s.___('a'))",
    "tokens": [
      "count",
      "find",
      "len",
      "index"
    ],
    "answer": [
      "count"
    ],
    "hints": [
      "find() returns an index, not frequency.",
      "count('a') returns 3.",
      "Rule to apply: str."
    ],
    "explanation": "str.count(sub) returns the number of non-overlapping occurrences.",
    "explanationHinglish": "Samajho: str.count(sub) return karta hai the number of non-overlapping occurrences."
  },
  {
    "id": "py-basic-strings-008",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "bug_hunt",
    "title": "Case-Insensitive Palindrome Bug",
    "prompt": "Read a word and print YES if it's a palindrome ignoring case (e.g. 'Racecar'), else NO. Fix the bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "w = input().strip()\nif w == w[::-1]:\n    print('YES')\nelse:\n    print('NO')",
    "solutionCode": "w = input().strip().lower()\nif w == w[::-1]:\n    print('YES')\nelse:\n    print('NO')",
    "testCases": [
      {
        "input": "Racecar\n",
        "expectedOutput": "YES",
        "label": "Sample"
      },
      {
        "input": "Python\n",
        "expectedOutput": "NO",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "'R' != 'r' in Python.",
      "Normalize case with .lower() before reversing.",
      "Rule to apply: Normalizing with."
    ],
    "explanation": "Normalizing with .lower() ensures uppercase and lowercase match.",
    "explanationHinglish": "Samajho: Normalizing with .lower() ensures uppercase and lowercase match."
  },
  {
    "id": "py-basic-strings-009",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "predict_output",
    "title": "String Multiplication",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "print('ha' * 3 + '!')",
    "answer": "hahaha!",
    "hints": [
      "Multiplying a string repeats it.",
      "'ha' * 3 gives 'hahaha'.",
      "Rule to apply: * repeats strings and + concatenates them."
    ],
    "explanation": "* repeats strings and + concatenates them.",
    "explanationHinglish": "Samajho: * repeats strings and + concatenates them."
  },
  {
    "id": "py-basic-strings-010",
    "language": "python",
    "level": "basic",
    "topic": "strings",
    "type": "write_code",
    "title": "Count Vowels",
    "prompt": "Read a line of text and print how many vowels (a, e, i, o, u — any case) it contains.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Count vowels in input string\n",
    "solutionCode": "s = input().lower()\nprint(sum(1 for ch in s if ch in 'aeiou'))",
    "testCases": [
      {
        "input": "CodeQuest\n",
        "expectedOutput": "4",
        "label": "Sample"
      },
      {
        "input": "Rhythm\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Convert input to .lower().",
      "Loop through each character and check if it is in 'aeiou'.",
      "Rule to apply: Checking `ch in 'aeiou'` after `."
    ],
    "explanation": "Checking `ch in 'aeiou'` after `.lower()` counts all uppercase and lowercase vowels.",
    "explanationHinglish": "Samajho: Checking `ch in 'aeiou'` ke baad `.lower()` counts all uppercase and lowercase vowels."
  },
  {
    "id": "py-interm-functions-001",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "quiz",
    "title": "Default Return Value",
    "prompt": "What does a Python function return if it finishes without a `return` statement?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "0",
      "False",
      "None",
      "Raises ValueError"
    ],
    "answer": "None",
    "hints": [
      "Functions always return an object.",
      "Python has a sentinel value for 'nothing'.",
      "Rule to apply: A function without a `return` statement implicitly returns `None`."
    ],
    "explanation": "A function without a `return` statement implicitly returns `None`.",
    "explanationHinglish": "Samajho: A function bina a `return` statement implicitly return karta hai `None`."
  },
  {
    "id": "py-interm-functions-002",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Default Argument",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "def power(base, exp=2):\n    return base ** exp\n\nprint(power(5), power(2, 3))",
    "answer": "25 8",
    "hints": [
      "power(5) uses default exp=2 -> 5**2 = 25.",
      "power(2, 3) overrides exp -> 2**3 = 8.",
      "Rule to apply: Default parameter values apply only when the caller omits that argument."
    ],
    "explanation": "Default parameter values apply only when the caller omits that argument.",
    "explanationHinglish": "Samajho: Default parameter values apply sirf jab the caller omits that argument."
  },
  {
    "id": "py-interm-functions-003",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "fill_blank",
    "title": "Keyword Arguments",
    "prompt": "Pass name='Mia' and role='admin' by keyword.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "def tag(name, role='user'):\n    return f'{name}:{role}'\n\nprint(tag(___='Mia', ___='admin'))",
    "tokens": [
      "name",
      "role",
      "user",
      "tag"
    ],
    "answer": [
      "name",
      "role"
    ],
    "hints": [
      "Keyword arguments match parameter names.",
      "First parameter is name, second is role.",
      "Rule to apply: Keyword arguments bind values by parameter name rather than position."
    ],
    "explanation": "Keyword arguments bind values by parameter name rather than position.",
    "explanationHinglish": "Samajho: Keyword arguments bind values by parameter name rather than position."
  },
  {
    "id": "py-interm-functions-004",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Mutable Default Trap",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "def add_item(x, box=[]):\n    box.append(x)\n    return box\n\nprint(add_item(1))\nprint(add_item(2))",
    "answer": "[1]\n[1, 2]",
    "hints": [
      "Default arguments are evaluated ONCE when `def` runs.",
      "Both calls share the same list object!",
      "Rule to apply: Mutable defaults like `[]` persist across calls; use `None` and initialize inside the function."
    ],
    "explanation": "Mutable defaults like `[]` persist across calls; use `None` and initialize inside the function.",
    "explanationHinglish": "Samajho: Mutable defaults like `[]` persist across calls; use `None` and initialize ke andar the function."
  },
  {
    "id": "py-interm-functions-005",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "arrange_lines",
    "title": "Clamp Function",
    "prompt": "Arrange the lines to define a function returning max(lo, min(hi, x)) and test it.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "    if x > hi: return hi",
      "print(clamp(15, 0, 10))",
      "def clamp(x, lo, hi):",
      "    return x",
      "    if x < lo: return lo"
    ],
    "answer": [
      "def clamp(x, lo, hi):",
      "    if x < lo: return lo",
      "    if x > hi: return hi",
      "    return x",
      "print(clamp(15, 0, 10))"
    ],
    "hints": [
      "Define the function header first.",
      "Handle low and high bounds before returning x.",
      "Call clamp outside the function at the end."
    ],
    "explanation": "Early returns simplify boundary clamping cleanly.",
    "explanationHinglish": "Samajho: Early return karta hai simplify boundary clamping cleanly."
  },
  {
    "id": "py-interm-functions-006",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "quiz",
    "title": "*args Packing",
    "prompt": "Inside `def total(*nums):`, what type is `nums`?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "options": [
      "list",
      "tuple",
      "dict",
      "set"
    ],
    "answer": "tuple",
    "hints": [
      "*args packs positional arguments into an immutable sequence.",
      "Tuples cannot be accidentally resized inside the helper.",
      "Rule to apply: `*args` collects extra positional arguments into a `tuple`."
    ],
    "explanation": "`*args` collects extra positional arguments into a `tuple`.",
    "explanationHinglish": "Samajho: `*args` collects extra positional arguments into a `tuple`."
  },
  {
    "id": "py-interm-functions-007",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "fill_blank",
    "title": "Lambda Square",
    "prompt": "Write an inline anonymous function that squares x.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "sq = ___ x: x * x\nprint(sq(6))",
    "tokens": [
      "lambda",
      "def",
      "fn",
      "arrow"
    ],
    "answer": [
      "lambda"
    ],
    "hints": [
      "Python uses a 6-letter Greek keyword for inline functions.",
      "Syntax: lambda args: expr.",
      "Rule to apply: `lambda` creates concise single-expression anonymous functions."
    ],
    "explanation": "`lambda` creates concise single-expression anonymous functions.",
    "explanationHinglish": "Samajho: `lambda` banata hai concise single-expression anonymous functions."
  },
  {
    "id": "py-interm-functions-008",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "bug_hunt",
    "title": "Print vs Return Bug",
    "prompt": "Fix `double(n)` so `print(double(n) + 1)` works without TypeError.",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "def double(n):\n    print(n * 2)\n\nx = int(input())\nprint(double(x) + 1)",
    "solutionCode": "def double(n):\n    return n * 2\n\nx = int(input())\nprint(double(x) + 1)",
    "testCases": [
      {
        "input": "4\n",
        "expectedOutput": "9",
        "label": "Sample"
      },
      {
        "input": "10\n",
        "expectedOutput": "21",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "print() outputs text and returns None.",
      "You can't add 1 to None.",
      "Use return instead of print inside double()."
    ],
    "explanation": "Use `return` to pass values back to callers; `print()` always returns `None`.",
    "explanationHinglish": "Samajho: Use `return` to pass values back to callers; `print()` hamesha return karta hai `None`."
  },
  {
    "id": "py-interm-functions-009",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "predict_output",
    "title": "Local vs Global Scope",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "x = 10\ndef f():\n    x = 5\n    return x\nprint(f(), x)",
    "answer": "5 10",
    "hints": [
      "Assigning `x = 5` inside f creates a local variable.",
      "The outer global x remains 10.",
      "Rule to apply: Assignments inside a function create local bindings unless `global` is declared."
    ],
    "explanation": "Assignments inside a function create local bindings unless `global` is declared.",
    "explanationHinglish": "Samajho: Assignments ke andar a function create local bindings unless `global` is declared."
  },
  {
    "id": "py-interm-functions-010",
    "language": "python",
    "level": "intermediate",
    "topic": "functions",
    "type": "write_code",
    "title": "Is Prime Function",
    "prompt": "Define `is_prime(n)` and read integer n from input, printing `True` or `False`.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "def is_prime(n):\n    # return True if n is prime else False\n    pass\n\nn = int(input())\nprint(is_prime(n))\n",
    "solutionCode": "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n\nn = int(input())\nprint(is_prime(n))",
    "testCases": [
      {
        "input": "17\n",
        "expectedOutput": "True",
        "label": "Sample"
      },
      {
        "input": "1\n",
        "expectedOutput": "False",
        "hidden": true,
        "label": "Hidden 1"
      },
      {
        "input": "9\n",
        "expectedOutput": "False",
        "hidden": true,
        "label": "Hidden 2"
      }
    ],
    "hints": [
      "Numbers < 2 are not prime.",
      "Check divisors from 2 up to sqrt(n).",
      "Return False as soon as a divisor is found."
    ],
    "explanation": "Testing divisors up to int(n**0.5) runs in O(sqrt(n)) time.",
    "explanationHinglish": "Samajho: Testing divisors up to int(n**0.5) run hota hai in O(sqrt(n)) time."
  },
  {
    "id": "py-interm-lists-001",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "predict_output",
    "title": "Negative Indexing",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "nums = [10, 20, 30, 40]\nprint(nums[-2])",
    "answer": "30",
    "hints": [
      "-1 is the last item (40).",
      "-2 is second from the end.",
      "Rule to apply: Negative indices count backwards from the end of the list."
    ],
    "explanation": "Negative indices count backwards from the end of the list.",
    "explanationHinglish": "Samajho: Negative indices count backwards from the end of the list."
  },
  {
    "id": "py-interm-lists-002",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "fill_blank",
    "title": "Append vs Extend",
    "prompt": "Add each item of `more` individually onto `bag`.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "bag = [1, 2]\nmore = [3, 4]\nbag.___(more)\nprint(bag)",
    "tokens": [
      "extend",
      "append",
      "insert",
      "add"
    ],
    "answer": [
      "extend"
    ],
    "hints": [
      "append([3, 4]) would nest a list inside bag.",
      "extend() flattens the iterable onto the end.",
      "Rule to apply: `."
    ],
    "explanation": "`.extend()` appends every element from another iterable, while `.append()` adds one object.",
    "explanationHinglish": "Samajho: `.extend()` appends har ek element from another iterable, jabki `.append()` adds one object."
  },
  {
    "id": "py-interm-lists-003",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "predict_output",
    "title": "List Aliasing Bug",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
    "answer": "[1, 2, 3]",
    "hints": [
      "b = a does NOT copy the list.",
      "Both names reference the same mutable list.",
      "Rule to apply: Mutating `b` mutates `a` because both point to the same list object; use `a."
    ],
    "explanation": "Mutating `b` mutates `a` because both point to the same list object; use `a.copy()` or `a[:]` to clone.",
    "explanationHinglish": "Samajho: Mutating `b` change karta hai `a` kyunki both point to the same list object; use `a.copy()` or `a[:]` to clone."
  },
  {
    "id": "py-interm-lists-004",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "quiz",
    "title": "Remove and Return Last",
    "prompt": "Which method removes and returns the last element of a list `items`?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "options": [
      "items.remove()",
      "items.pop()",
      "items.del()",
      "items.shift()"
    ],
    "answer": "items.pop()",
    "hints": [
      "remove(val) deletes by value and returns None.",
      "pop() defaults to index -1 and returns the popped item.",
      "Rule to apply: `list."
    ],
    "explanation": "`list.pop()` removes and returns the last item in O(1) time.",
    "explanationHinglish": "Samajho: `list.pop()` removes and return karta hai the aakhri item in O(1) time."
  },
  {
    "id": "py-interm-lists-005",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "arrange_lines",
    "title": "Safe Copy & Sort",
    "prompt": "Arrange lines to sort a copy of scores in descending order without modifying scores.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "print(top[0], scores[0])",
      "scores = [4, 9, 2]",
      "top = sorted(scores, reverse=True)"
    ],
    "answer": [
      "scores = [4, 9, 2]",
      "top = sorted(scores, reverse=True)",
      "print(top[0], scores[0])"
    ],
    "hints": [
      "Define scores first.",
      "sorted() returns a brand new sorted list.",
      "Print the top score alongside original scores[0]."
    ],
    "explanation": "`sorted()` returns a new list, leaving the original untouched unlike `.sort()`.",
    "explanationHinglish": "Samajho: `sorted()` return karta hai a new list, leaving the original untouched unlike `.sort()`."
  },
  {
    "id": "py-interm-lists-006",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "fill_blank",
    "title": "Slice Replacement",
    "prompt": "Replace the middle two elements [2, 3] with [20, 30].",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "nums = [1, 2, 3, 4]\nnums[___:___] = [20, 30]\nprint(nums)",
    "tokens": [
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": [
      "1",
      "3"
    ],
    "hints": [
      "Index 1 holds 2.",
      "Stop index 3 (exclusive) stops right before 4.",
      "Rule to apply: Slice assignment `nums[1:3] =."
    ],
    "explanation": "Slice assignment `nums[1:3] = ...` swaps elements at indices 1 and 2.",
    "explanationHinglish": "Samajho: Slice assignment `nums[1:3] = ...` swaps elements at indices 1 and 2."
  },
  {
    "id": "py-interm-lists-007",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "predict_output",
    "title": "Matrix Reference Trap",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "grid = [[0] * 2] * 2\ngrid[0][0] = 9\nprint(grid)",
    "answer": "[[9, 0], [9, 0]]",
    "hints": [
      "`* 2` on a list of lists duplicates the reference to the SAME inner list!",
      "Changing row 0 also shows in row 1.",
      "Rule to apply: Use `[[0] * 2 for _ in range(2)]` to create independent inner rows."
    ],
    "explanation": "Use `[[0] * 2 for _ in range(2)]` to create independent inner rows.",
    "explanationHinglish": "Samajho: Use `[[0] * 2 for _ in range(2)]` to create independent inner rows."
  },
  {
    "id": "py-interm-lists-008",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "bug_hunt",
    "title": "Sort Return Value Bug",
    "prompt": "Read space-separated integers, sort them ascending, and print them space-separated. Why does it print None?",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "nums = list(map(int, input().split()))\nsorted_nums = nums.sort()\nprint(sorted_nums)",
    "solutionCode": "nums = list(map(int, input().split()))\nsorted_nums = sorted(nums)\nprint(*sorted_nums)",
    "testCases": [
      {
        "input": "5 1 4 2\n",
        "expectedOutput": "1 2 4 5",
        "label": "Sample"
      },
      {
        "input": "10 -3 0\n",
        "expectedOutput": "-3 0 10",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "list.sort() sorts in-place and returns None!",
      "Use sorted(nums) and unpack with * when printing.",
      "Rule to apply: `."
    ],
    "explanation": "`.sort()` mutates in-place and returns `None`; `sorted()` returns a new list.",
    "explanationHinglish": "Samajho: `.sort()` change karta hai in-place and return karta hai `None`; `sorted()` return karta hai a new list."
  },
  {
    "id": "py-interm-lists-009",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "quiz",
    "title": "Pop Complexity",
    "prompt": "What is the time complexity of `nums.pop(0)` on a list of length N?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N^2)"
    ],
    "answer": "O(N)",
    "hints": [
      "Python lists are dynamic arrays.",
      "Removing index 0 shifts every remaining element left by 1.",
      "Rule to apply: `pop(0)` shifts N-1 items in memory (O(N)); use `collections."
    ],
    "explanation": "`pop(0)` shifts N-1 items in memory (O(N)); use `collections.deque.popleft()` for O(1) queue pops.",
    "explanationHinglish": "Samajho: `pop(0)` shifts N-1 items in memory (O(N)); use `collections.deque.popleft()` for O(1) queue pops."
  },
  {
    "id": "py-interm-lists-010",
    "language": "python",
    "level": "intermediate",
    "topic": "lists",
    "type": "write_code",
    "title": "Second Largest Unique",
    "prompt": "Read space-separated integers (at least 2 distinct values) and print the second largest unique integer.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Print the second largest distinct integer\n",
    "solutionCode": "nums = sorted(set(map(int, input().split())))\nprint(nums[-2])",
    "testCases": [
      {
        "input": "4 9 9 2 7\n",
        "expectedOutput": "7",
        "label": "Sample"
      },
      {
        "input": "-1 -5 -1 -3\n",
        "expectedOutput": "-3",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Deduplicate first using set().",
      "Sort the unique numbers.",
      "Pick index -2."
    ],
    "explanation": "Converting to `set` removes duplicate maxima before sorting.",
    "explanationHinglish": "Samajho: Converting to `set` removes duplicate maxima se pehle sorting."
  },
  {
    "id": "py-interm-tuples-001",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "quiz",
    "title": "Single-Item Tuple",
    "prompt": "Which expression creates a 1-element tuple?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "(42)",
      "(42,)",
      "[42]",
      "tuple(42)"
    ],
    "answer": "(42,)",
    "hints": [
      "Parentheses alone around 42 are just grouping math.",
      "A trailing comma creates a 1-tuple.",
      "Rule to apply: The comma makes a tuple: `(42,)` is a tuple, whereas `(42)` is just the integer `42`."
    ],
    "explanation": "The comma makes a tuple: `(42,)` is a tuple, whereas `(42)` is just the integer `42`.",
    "explanationHinglish": "Samajho: The comma makes a tuple: `(42,)` is a tuple, whereas `(42)` is just the integer `42`."
  },
  {
    "id": "py-interm-tuples-002",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "predict_output",
    "title": "Starred Unpacking",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "head, *rest = (10, 20, 30, 40)\nprint(head, rest)",
    "answer": "10 [20, 30, 40]",
    "hints": [
      "head takes the first item (10).",
      "*rest collects all remaining items into a list.",
      "Rule to apply: Extended iterable unpacking (`*rest`) always captures remaining elements as a list."
    ],
    "explanation": "Extended iterable unpacking (`*rest`) always captures remaining elements as a list.",
    "explanationHinglish": "Samajho: Extended iterable unpacking (`*rest`) hamesha captures remaining elements as a list."
  },
  {
    "id": "py-interm-tuples-003",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "fill_blank",
    "title": "Tuple as Dict Key",
    "prompt": "Store a coordinate pair as a dictionary key.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "grid = {}\ncoord = ___\ngrid[coord] = 'treasure'\nprint(grid[(2, 3)])",
    "tokens": [
      "(2, 3)",
      "[2, 3]",
      "{2, 3}",
      "'2,3'"
    ],
    "answer": [
      "(2, 3)"
    ],
    "hints": [
      "Lists and sets are unhashable so they cannot be dict keys.",
      "Tuples of ints are hashable.",
      "Rule to apply: Because tuples of immutables are hashable, they work cleanly as dict keys."
    ],
    "explanation": "Because tuples of immutables are hashable, they work cleanly as dict keys.",
    "explanationHinglish": "Samajho: Because tuples of immutable (in-place change ho sakta hai) (change nahi ho sakta)s are hashable, they work cleanly as dict keys."
  },
  {
    "id": "py-interm-tuples-004",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "predict_output",
    "title": "Tuple Holding a List",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "t = (1, [2, 3])\nt[1].append(4)\nprint(t)",
    "answer": "(1, [2, 3, 4])",
    "hints": [
      "The tuple itself cannot change which objects it points to.",
      "However, the list inside t[1] is still mutable!",
      "Rule to apply: Tuple immutability locks its slot references, not the internal state of mutable objects inside it."
    ],
    "explanation": "Tuple immutability locks its slot references, not the internal state of mutable objects inside it.",
    "explanationHinglish": "Samajho: Tuple immutability locks its slot references, not the internal state of mutable (in-place change ho sakta hai) objects ke andar it."
  },
  {
    "id": "py-interm-tuples-005",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "arrange_lines",
    "title": "Min & Max Helper",
    "prompt": "Arrange lines to return a (min, max) tuple and unpack it.",
    "difficulty": "easy",
    "status": "published",
    "order": 5,
    "lines": [
      "lo, hi = bounds([8, 3, 11])",
      "    return min(nums), max(nums)",
      "print(lo, hi)",
      "def bounds(nums):"
    ],
    "answer": [
      "def bounds(nums):",
      "    return min(nums), max(nums)",
      "lo, hi = bounds([8, 3, 11])",
      "print(lo, hi)"
    ],
    "hints": [
      "Define bounds first.",
      "Comma-separated return values pack into a tuple.",
      "Unpack and print."
    ],
    "explanation": "Returning `a, b` packs a tuple automatically for clean multi-value returns.",
    "explanationHinglish": "Samajho: Returning `a, b` packs a tuple automatically for clean multi-value returns."
  },
  {
    "id": "py-interm-tuples-006",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "quiz",
    "title": "Immutability Error",
    "prompt": "What happens when running `t = (1, 2); t[0] = 9`?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "options": [
      "t becomes (9, 2)",
      "TypeError",
      "AttributeError",
      "ValueError"
    ],
    "answer": "TypeError",
    "hints": [
      "Tuples do not support item assignment.",
      "Trying to assign t[0] raises TypeError.",
      "Rule to apply: Tuples are immutable sequences; modifying an index raises `TypeError`."
    ],
    "explanation": "Tuples are immutable sequences; modifying an index raises `TypeError`.",
    "explanationHinglish": "Samajho: Tuples are immutable (in-place change ho sakta hai) (change nahi ho sakta) sequences; modifying an index raises `TypeError`."
  },
  {
    "id": "py-interm-tuples-007",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "fill_blank",
    "title": "Pair With Zip",
    "prompt": "Pair names and scores into tuples using zip().",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "names = ['Ada', 'Lin']\nscores = [98, 95]\npairs = list(___(names, scores))\nprint(pairs[0])",
    "tokens": [
      "zip",
      "enumerate",
      "pair",
      "map"
    ],
    "answer": [
      "zip"
    ],
    "hints": [
      "zip() yields tuples taking one item from each iterable.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "`zip(a, b)` lazily pairs corresponding elements into tuples.",
    "explanationHinglish": "Samajho: `zip(a, b)` lazily pairs corresponding elements into tuples."
  },
  {
    "id": "py-interm-tuples-008",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "bug_hunt",
    "title": "Unpacking Count Bug",
    "prompt": "Read 3 space-separated words and print the first and last word separated by a space. Fix the ValueError!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "first, last = input().split()\nprint(first, last)",
    "solutionCode": "first, _, last = input().split()\nprint(first, last)",
    "testCases": [
      {
        "input": "alpha beta gamma\n",
        "expectedOutput": "alpha gamma",
        "label": "Sample"
      },
      {
        "input": "red green blue\n",
        "expectedOutput": "red blue",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "There are 3 words, so 2 variables fail to unpack.",
      "Use `_` (or `*mid`) to absorb the middle word.",
      "Rule to apply: Unpacking targets must match the sequence length unless a `*` target absorbs extras."
    ],
    "explanation": "Unpacking targets must match the sequence length unless a `*` target absorbs extras.",
    "explanationHinglish": "Samajho: Unpacking targets zaroor hona chahiye — match the sequence length unless a `*` target absorbs extras."
  },
  {
    "id": "py-interm-tuples-009",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "predict_output",
    "title": "Tuple Comparison",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "print((1, 5, 0) < (1, 4, 99))",
    "answer": "False",
    "hints": [
      "Tuples compare lexicographically, item by item.",
      "1 == 1, so Python compares 5 < 4 -> False.",
      "Rule to apply: Tuple comparisons stop at the first differing position: 5 is not < 4."
    ],
    "explanation": "Tuple comparisons stop at the first differing position: 5 is not < 4.",
    "explanationHinglish": "Samajho: Tuple comparisons stop at the pehla differing position: 5 is not < 4."
  },
  {
    "id": "py-interm-tuples-010",
    "language": "python",
    "level": "intermediate",
    "topic": "tuples",
    "type": "write_code",
    "title": "Sort Pairs by Second",
    "prompt": "Read n on line 1, then n lines of `name score`. Print names sorted from highest score to lowest.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Sort (name, score) pairs by descending score\n",
    "solutionCode": "n = int(input())\nitems = []\nfor _ in range(n):\n    name, sc = input().split()\n    items.append((name, int(sc)))\nitems.sort(key=lambda p: p[1], reverse=True)\nfor name, _ in items:\n    print(name)",
    "testCases": [
      {
        "input": "3\nAda 80\nLin 95\nKai 90\n",
        "expectedOutput": "Lin\nKai\nAda",
        "label": "Sample"
      },
      {
        "input": "2\nBo 10\nAl 50\n",
        "expectedOutput": "Al\nBo",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Store tuples of (name, int(score)).",
      "Sort with key=lambda p: p[1], reverse=True.",
      "Print each name."
    ],
    "explanation": "Tuples + `key=lambda p: p[1]` make multi-column sorting clean and readable.",
    "explanationHinglish": "Samajho: Tuples + `key=lambda p: p[1]` make multi-column sorting clean and readable."
  },
  {
    "id": "py-interm-sets-001",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "predict_output",
    "title": "Deduplicate With Set",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "s = {3, 1, 3, 2, 1}\nprint(len(s))",
    "answer": "3",
    "hints": [
      "Sets only store unique items.",
      "Duplicates 3 and 1 are discarded.",
      "Rule to apply: A set keeps only distinct hashable elements, so `{3, 1, 3, 2, 1}` has length 3."
    ],
    "explanation": "A set keeps only distinct hashable elements, so `{3, 1, 3, 2, 1}` has length 3.",
    "explanationHinglish": "Samajho: A set rakhta hai sirf distinct hashable elements, so `{3, 1, 3, 2, 1}` has length 3."
  },
  {
    "id": "py-interm-sets-002",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "quiz",
    "title": "Empty Set Syntax",
    "prompt": "What does `x = {}` create in Python?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "options": [
      "An empty set",
      "An empty dict",
      "An empty tuple",
      "SyntaxError"
    ],
    "answer": "An empty dict",
    "hints": [
      "Curly braces `{}` alone belong to dictionaries.",
      "Use `set()` for an empty set.",
      "Rule to apply: `{}` creates an empty dictionary; always write `set()` for an empty set."
    ],
    "explanation": "`{}` creates an empty dictionary; always write `set()` for an empty set.",
    "explanationHinglish": "Samajho: `{}` banata hai an empty dictionary; hamesha write `set()` for an empty set."
  },
  {
    "id": "py-interm-sets-003",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "fill_blank",
    "title": "Set Intersection",
    "prompt": "Find elements present in BOTH a and b.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a ___ b))",
    "tokens": [
      "&",
      "|",
      "-",
      "+"
    ],
    "answer": [
      "&"
    ],
    "hints": [
      "| is union (all elements).",
      "& is intersection (common elements).",
      "Rule to apply: The `&` operator (or `."
    ],
    "explanation": "The `&` operator (or `.intersection()`) computes common elements between sets.",
    "explanationHinglish": "Samajho: The `&` operator (or `.intersection()`) computes common elements ke beech sets."
  },
  {
    "id": "py-interm-sets-004",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "predict_output",
    "title": "Set Difference",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 4,
    "code": "a = {1, 2, 3}\nb = {2, 4}\nprint(sorted(a - b))",
    "answer": "[1, 3]",
    "hints": [
      "a - b keeps items in a that are NOT in b.",
      "2 is removed; 4 wasn't in a anyway.",
      "Rule to apply: Set difference `a - b` keeps elements belonging exclusively to `a`."
    ],
    "explanation": "Set difference `a - b` keeps elements belonging exclusively to `a`.",
    "explanationHinglish": "Samajho: Set difference `a - b` rakhta hai elements belonging exclusively to `a`."
  },
  {
    "id": "py-interm-sets-005",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "arrange_lines",
    "title": "Unique Tags Counter",
    "prompt": "Arrange lines to find how many distinct tags exist across two lists.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "unique = set(t1) | set(t2)",
      "t1 = ['py', 'sql', 'py']",
      "print(len(unique))",
      "t2 = ['cpp', 'sql']"
    ],
    "answer": [
      "t1 = ['py', 'sql', 'py']",
      "t2 = ['cpp', 'sql']",
      "unique = set(t1) | set(t2)",
      "print(len(unique))"
    ],
    "hints": [
      "Define both lists first.",
      "Convert to sets and union with `|`.",
      "Print len(unique)."
    ],
    "explanation": "Converting lists to sets and taking union `|` deduplicates across both collections.",
    "explanationHinglish": "Samajho: Converting lists to sets and taking union `|` deduplicates across both collections."
  },
  {
    "id": "py-interm-sets-006",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "quiz",
    "title": "Safe Removal",
    "prompt": "Which method removes `x` from a set WITHOUT raising KeyError if `x` is missing?",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "options": [
      "s.remove(x)",
      "s.discard(x)",
      "s.pop(x)",
      "del s[x]"
    ],
    "answer": "s.discard(x)",
    "hints": [
      "remove(x) throws KeyError when absent.",
      "discard(x) is a no-op if absent.",
      "Rule to apply: `."
    ],
    "explanation": "`.discard(x)` safely removes `x` if present and does nothing otherwise.",
    "explanationHinglish": "Samajho: `.discard(x)` safely removes `x` if present and does nothing otherwise."
  },
  {
    "id": "py-interm-sets-007",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "fill_blank",
    "title": "Symmetric Difference",
    "prompt": "Get items in either set a or b, but NOT both.",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a ___ b))",
    "tokens": [
      "^",
      "&",
      "|",
      "-"
    ],
    "answer": [
      "^"
    ],
    "hints": [
      "^ is symmetric difference (XOR on sets).",
      "3 is in both so it gets excluded.",
      "Rule to apply: `a ^ b` returns elements present in exactly one of the two sets."
    ],
    "explanation": "`a ^ b` returns elements present in exactly one of the two sets.",
    "explanationHinglish": "Samajho: `a ^ b` return karta hai elements present in exactly one of the two sets."
  },
  {
    "id": "py-interm-sets-008",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "bug_hunt",
    "title": "Empty Set Bug",
    "prompt": "Read space-separated words and count unique words. Current code crashes on `.add()`!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "seen = {}\nfor w in input().split():\n    seen.add(w)\nprint(len(seen))",
    "solutionCode": "seen = set()\nfor w in input().split():\n    seen.add(w)\nprint(len(seen))",
    "testCases": [
      {
        "input": "hi code hi quest\n",
        "expectedOutput": "3",
        "label": "Sample"
      },
      {
        "input": "a a a\n",
        "expectedOutput": "1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "`{}` creates a dict, which has no `.add()` method!",
      "Replace `{}` with `set()`.",
      "Rule to apply: `{}` is a dict; initialize empty sets with `set()`."
    ],
    "explanation": "`{}` is a dict; initialize empty sets with `set()`.",
    "explanationHinglish": "Samajho: `{}` is a dict; initialize empty sets with `set()`."
  },
  {
    "id": "py-interm-sets-009",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "predict_output",
    "title": "Subset Check",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "print({1, 2} <= {1, 2, 3})",
    "answer": "True",
    "hints": [
      "`<=` checks issubset() on sets.",
      "Every item in {1, 2} is inside {1, 2, 3}.",
      "Rule to apply: Sets support `<=` for subset checks and `<` for proper subset checks."
    ],
    "explanation": "Sets support `<=` for subset checks and `<` for proper subset checks.",
    "explanationHinglish": "Samajho: Sets support `<=` for subset check karta hai and `<` for proper subset checks."
  },
  {
    "id": "py-interm-sets-010",
    "language": "python",
    "level": "intermediate",
    "topic": "sets",
    "type": "write_code",
    "title": "Common Numbers",
    "prompt": "Read two lines of space-separated integers and print the common integers in sorted order (space-separated), or NONE if empty.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Print sorted common integers or NONE\n",
    "solutionCode": "a = set(map(int, input().split()))\nb = set(map(int, input().split()))\ncommon = sorted(a & b)\nprint(*common) if common else print('NONE')",
    "testCases": [
      {
        "input": "1 2 3 4\n3 4 5 6\n",
        "expectedOutput": "3 4",
        "label": "Sample"
      },
      {
        "input": "1 2\n8 9\n",
        "expectedOutput": "NONE",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Convert each line into a set of ints.",
      "Intersect with `a & b` and sort.",
      "Handle empty intersection by printing NONE."
    ],
    "explanation": "Set intersection finds common elements in O(N + M) average time.",
    "explanationHinglish": "Samajho: Set intersection finds common elements in O(N + M) average time."
  },
  {
    "id": "py-interm-dicts-001",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "predict_output",
    "title": "Safe .get() Default",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "xp = {'py': 40}\nprint(xp.get('cpp', 0))",
    "answer": "0",
    "hints": [
      "'cpp' is missing from xp.",
      ".get(key, default) returns default instead of KeyError.",
      "Rule to apply: `."
    ],
    "explanation": "`.get(key, default)` avoids KeyError when a key might be absent.",
    "explanationHinglish": "Samajho: `.get(key, default)` avoid karta hai KeyError jab a key might be absent."
  },
  {
    "id": "py-interm-dicts-002",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "fill_blank",
    "title": "Loop Keys and Values",
    "prompt": "Iterate over both keys and values of a dict.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "d = {'a': 1, 'b': 2}\nfor k, v in d.___():\n    print(k, v)",
    "tokens": [
      "items",
      "values",
      "keys",
      "entries"
    ],
    "answer": [
      "items"
    ],
    "hints": [
      "keys() gives only keys; values() gives only values.",
      "items() yields (key, value) tuples.",
      "Rule to apply: `."
    ],
    "explanation": "`.items()` yields `(key, value)` pairs for clean unpacking.",
    "explanationHinglish": "Samajho: `.items()` deta hai `(key, value)` pairs for clean unpacking."
  },
  {
    "id": "py-interm-dicts-003",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "quiz",
    "title": "Invalid Dict Key",
    "prompt": "Which of these CANNOT be used as a dictionary key?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "'name'",
      "(1, 2)",
      "[1, 2]",
      "42"
    ],
    "answer": "[1, 2]",
    "hints": [
      "Dict keys must be hashable (immutable).",
      "Lists can change after insertion, so they aren't hashable.",
      "Rule to apply: Lists are mutable and unhashable, causing `TypeError: unhashable type: 'list'`."
    ],
    "explanation": "Lists are mutable and unhashable, causing `TypeError: unhashable type: 'list'`.",
    "explanationHinglish": "Samajho: Lists are mutable (in-place change ho sakta hai) and unhashable, causing `TypeError: unhashable type: 'list'`."
  },
  {
    "id": "py-interm-dicts-004",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "predict_output",
    "title": "Dictionary Merge Operator",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "a = {'x': 1, 'y': 2}\nb = {'y': 9, 'z': 3}\nprint((a | b)['y'])",
    "answer": "9",
    "hints": [
      "Python 3.9+ supports `|` to merge dicts.",
      "Right-hand dict `b` wins on overlapping keys.",
      "Rule to apply: In `a | b`, keys from `b` override matching keys from `a`."
    ],
    "explanation": "In `a | b`, keys from `b` override matching keys from `a`.",
    "explanationHinglish": "Samajho: In `a | b`, keys from `b` override matching keys from `a`."
  },
  {
    "id": "py-interm-dicts-005",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "arrange_lines",
    "title": "Frequency Counter",
    "prompt": "Order lines to count character frequencies in 'aba'.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "    freq[ch] = freq.get(ch, 0) + 1",
      "freq = {}",
      "print(freq['a'])",
      "for ch in 'aba':"
    ],
    "answer": [
      "freq = {}",
      "for ch in 'aba':",
      "    freq[ch] = freq.get(ch, 0) + 1",
      "print(freq['a'])"
    ],
    "hints": [
      "Initialize freq = {} first.",
      "Use freq.get(ch, 0) + 1 inside the loop.",
      "Print after counting."
    ],
    "explanation": "`freq.get(ch, 0) + 1` is the classic Python frequency counter idiom.",
    "explanationHinglish": "Samajho: `freq.get(ch, 0) + 1` is the classic Python frequency counter idiom."
  },
  {
    "id": "py-interm-dicts-006",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "fill_blank",
    "title": "Pop Key Safely",
    "prompt": "Remove 'temp' from cfg and return None if missing.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "cfg = {'mode': 'fast'}\nval = cfg.___('temp', None)\nprint(val)",
    "tokens": [
      "pop",
      "remove",
      "get",
      "discard"
    ],
    "answer": [
      "pop"
    ],
    "hints": [
      "get() reads without removing.",
      "pop(key, default) removes if present or returns default.",
      "Rule to apply: `dict."
    ],
    "explanation": "`dict.pop(key, default)` removes and returns a value without raising KeyError.",
    "explanationHinglish": "Samajho: `dict.pop(key, default)` removes and return karta hai a value bina raising KeyError."
  },
  {
    "id": "py-interm-dicts-007",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "predict_output",
    "title": "setdefault Behavior",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "groups = {}\ngroups.setdefault('py', []).append(1)\ngroups.setdefault('py', []).append(2)\nprint(groups)",
    "answer": "{'py': [1, 2]}",
    "hints": [
      "First call sees 'py' is missing, sets it to [] and returns that list.",
      "Second call sees 'py' already exists and returns the existing list.",
      "Rule to apply: `setdefault(k, default)` inserts default once and returns the stored value."
    ],
    "explanation": "`setdefault(k, default)` inserts default once and returns the stored value.",
    "explanationHinglish": "Samajho: `setdefault(k, default)` inserts default once and return karta hai the stored value."
  },
  {
    "id": "py-interm-dicts-008",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "bug_hunt",
    "title": "KeyError Counter Bug",
    "prompt": "Read space-separated words and print the count of the word 'code'. Currently crashes with KeyError!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "counts = {}\nfor w in input().split():\n    counts[w] += 1\nprint(counts.get('code', 0))",
    "solutionCode": "counts = {}\nfor w in input().split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts.get('code', 0))",
    "testCases": [
      {
        "input": "code play code win\n",
        "expectedOutput": "2",
        "label": "Sample"
      },
      {
        "input": "hello world\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "counts[w] += 1 fails the first time w is seen.",
      "Use counts.get(w, 0) + 1.",
      "Rule to apply: Reading `counts[w]` before initializing raises `KeyError`; `."
    ],
    "explanation": "Reading `counts[w]` before initializing raises `KeyError`; `.get(w, 0)` avoids it.",
    "explanationHinglish": "Samajho: Reading `counts[w]` se pehle initializing raises `KeyError`; `.get(w, 0)` avoid karta hai it."
  },
  {
    "id": "py-interm-dicts-009",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "quiz",
    "title": "Dict Lookup Speed",
    "prompt": "What is the average time complexity of checking `key in my_dict`?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    "answer": "O(1)",
    "hints": [
      "Python dicts are implemented as hash tables.",
      "Hashing jumps directly to the bucket.",
      "Rule to apply: Hash table lookups (`in`, `[]`) run in O(1) average time."
    ],
    "explanation": "Hash table lookups (`in`, `[]`) run in O(1) average time.",
    "explanationHinglish": "Samajho: Hash table lookups (`in`, `[]`) run in O(1) average time."
  },
  {
    "id": "py-interm-dicts-010",
    "language": "python",
    "level": "intermediate",
    "topic": "dictionaries",
    "type": "write_code",
    "title": "Most Frequent Word",
    "prompt": "Read a line of lowercase words and print the word that appears most often (if tie, first alphabetically).",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Find most frequent word\n",
    "solutionCode": "counts = {}\nfor w in input().split():\n    counts[w] = counts.get(w, 0) + 1\nbest = min(counts.keys(), key=lambda w: (-counts[w], w))\nprint(best)",
    "testCases": [
      {
        "input": "py cpp py js py cpp\n",
        "expectedOutput": "py",
        "label": "Sample"
      },
      {
        "input": "cat dog cat dog\n",
        "expectedOutput": "cat",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Count frequencies into a dict.",
      "Sort or pick min using key `(-count, word)` to break ties alphabetically.",
      "Rule to apply: Using `(-counts[w], w)` picks highest frequency first and lowest alphabetically on ties."
    ],
    "explanation": "Using `(-counts[w], w)` picks highest frequency first and lowest alphabetically on ties.",
    "explanationHinglish": "Samajho: Using `(-counts[w], w)` picks highest frequency pehla and lowest alphabetically on ties."
  },
  {
    "id": "py-interm-comp-001",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "predict_output",
    "title": "Filtered Squares",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "res = [x * x for x in range(5) if x % 2 == 0]\nprint(res)",
    "answer": "[0, 4, 16]",
    "hints": [
      "range(5) -> 0, 1, 2, 3, 4.",
      "Filter keeps even numbers: 0, 2, 4.",
      "Squaring yields 0, 4, 16."
    ],
    "explanation": "List comprehensions filter elements before applying the output expression.",
    "explanationHinglish": "Samajho: List comprehensions filter elements se pehle applying the output expression."
  },
  {
    "id": "py-interm-comp-002",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "fill_blank",
    "title": "Dict Comprehension",
    "prompt": "Build a dict mapping each number 1..3 to its double.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "doubles = {x: ___ ___ x in range(1, 4)}\nprint(doubles[3])",
    "tokens": [
      "x * 2",
      "for",
      "if",
      "in"
    ],
    "answer": [
      "x * 2",
      "for"
    ],
    "hints": [
      "Use `key: value` before `for`.",
      "Double of x is `x * 2`.",
      "Rule to apply: `{k: v for k in iterable}` constructs a dictionary in one readable expression."
    ],
    "explanation": "`{k: v for k in iterable}` constructs a dictionary in one readable expression.",
    "explanationHinglish": "Samajho: `{k: v for k in iterable}` constructs a dictionary in one readable expression."
  },
  {
    "id": "py-interm-comp-003",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "quiz",
    "title": "Round Brackets Comprehension",
    "prompt": "What does `(x * 2 for x in range(4))` create?",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "options": [
      "A tuple",
      "A list",
      "A generator expression",
      "A set"
    ],
    "answer": "A generator expression",
    "hints": [
      "There are no tuple comprehensions in Python!",
      "Parentheses produce a lazy generator.",
      "Rule to apply: Round parentheses around a comprehension create a lazy generator object, not a tuple."
    ],
    "explanation": "Round parentheses around a comprehension create a lazy generator object, not a tuple.",
    "explanationHinglish": "Samajho: Round parentheses around a comprehension create a lazy generator object, not a tuple."
  },
  {
    "id": "py-interm-comp-004",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "predict_output",
    "title": "Inline If/Else Position",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "tags = ['E' if n % 2 == 0 else 'O' for n in [1, 2, 3]]\nprint(tags)",
    "answer": "['O', 'E', 'O']",
    "hints": [
      "Conditional expression (if/else) goes BEFORE `for`.",
      "Filter `if` without else goes AFTER `for`.",
      "Rule to apply: Transformations (`a if cond else b`) sit on the left of `for`; filters sit on the right."
    ],
    "explanation": "Transformations (`a if cond else b`) sit on the left of `for`; filters sit on the right.",
    "explanationHinglish": "Samajho: Transformations (`a if cond else b`) sit on the left of `for`; filters sit on the right."
  },
  {
    "id": "py-interm-comp-005",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "arrange_lines",
    "title": "Flatten 2D Grid",
    "prompt": "Arrange lines to flatten a 2D list using a nested comprehension.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "    for val in row",
      "grid = [[1, 2], [3, 4]]",
      "]",
      "flat = [",
      "    val for row in grid",
      "print(flat)"
    ],
    "answer": [
      "grid = [[1, 2], [3, 4]]",
      "flat = [",
      "    val for row in grid",
      "    for val in row",
      "]",
      "print(flat)"
    ],
    "hints": [
      "Outer loop `for row in grid` comes first!",
      "Inner loop `for val in row` comes second.",
      "Rule to apply: Nested comprehension clauses read left-to-right in the same order as nested `for` loops."
    ],
    "explanation": "Nested comprehension clauses read left-to-right in the same order as nested `for` loops.",
    "explanationHinglish": "Samajho: Nested comprehension clauses read left-to-right in the same order as nested `for` loops."
  },
  {
    "id": "py-interm-comp-006",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "fill_blank",
    "title": "Set Comprehension",
    "prompt": "Extract unique first letters of words using a set comprehension.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "words = ['cat', 'car', 'dog']\ninitials = ___w[0] for w in words___\nprint(sorted(initials))",
    "tokens": [
      "{",
      "}",
      "[",
      "]"
    ],
    "answer": [
      "{",
      "}"
    ],
    "hints": [
      "Set comprehensions use curly braces without colons.",
      "Produces {'c', 'd'}.",
      "Rule to apply: `{expr for x in iter}` builds a deduplicated set."
    ],
    "explanation": "`{expr for x in iter}` builds a deduplicated set.",
    "explanationHinglish": "Samajho: `{expr for x in iter}` builds a deduplicated set."
  },
  {
    "id": "py-interm-comp-007",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "predict_output",
    "title": "Dict Swap Keys/Values",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "code": "d = {'a': 1, 'b': 2}\ninv = {v: k for k, v in d.items()}\nprint(inv[2])",
    "answer": "b",
    "hints": [
      "Loop unpacks k, v from d.items().",
      "New dict uses v as key and k as value.",
      "Rule to apply: Swapping `k: v` to `v: k` in a dict comprehension inverts a 1-to-1 mapping."
    ],
    "explanation": "Swapping `k: v` to `v: k` in a dict comprehension inverts a 1-to-1 mapping.",
    "explanationHinglish": "Samajho: Swapping `k: v` to `v: k` in a dict comprehension inverts a 1-to-1 mapping."
  },
  {
    "id": "py-interm-comp-008",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "bug_hunt",
    "title": "Filter vs Ternary Syntax Bug",
    "prompt": "Read space-separated ints and print a list of squares of ONLY positive numbers (> 0). Fix the comprehension!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "nums = list(map(int, input().split()))\nres = [x * x if x > 0 for x in nums]\nprint(res)",
    "solutionCode": "nums = list(map(int, input().split()))\nres = [x * x for x in nums if x > 0]\nprint(res)",
    "testCases": [
      {
        "input": "-2 3 0 4\n",
        "expectedOutput": "[9, 16]",
        "label": "Sample"
      },
      {
        "input": "-1 -5\n",
        "expectedOutput": "[]",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "A filter `if` (with no `else`) must come AFTER `for x in nums`.",
      "Move `if x > 0` to the end.",
      "Rule to apply: Filtering clauses without `else` belong after the `for` clause."
    ],
    "explanation": "Filtering clauses without `else` belong after the `for` clause.",
    "explanationHinglish": "Samajho: Filtering clauses bina `else` belong ke baad the `for` clause."
  },
  {
    "id": "py-interm-comp-009",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "quiz",
    "title": "Readability Limit",
    "prompt": "When should you prefer a normal `for` loop over a list comprehension?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "options": [
      "Always avoid comprehensions",
      "When you need side effects (like printing/mutating) or complex multi-branch logic",
      "When the list has > 10 items",
      "Comprehensions are slower"
    ],
    "answer": "When you need side effects (like printing/mutating) or complex multi-branch logic",
    "hints": [
      "Comprehensions are meant for building new collections cleanly.",
      "Side effects or 3+ nested levels hurt clarity.",
      "Rule to apply: Use comprehensions to transform/filter data into new collections; use regular loops for side effects."
    ],
    "explanation": "Use comprehensions to transform/filter data into new collections; use regular loops for side effects.",
    "explanationHinglish": "Samajho: Use comprehensions to transform/filter data into new collections; use regular loops for side effects."
  },
  {
    "id": "py-interm-comp-010",
    "language": "python",
    "level": "intermediate",
    "topic": "comprehensions",
    "type": "write_code",
    "title": "Word Lengths Map",
    "prompt": "Read space-separated words and print a sorted list of `(word, length)` tuples for words with length >= 4.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Output list of (word, len) for words >= 4 chars\n",
    "solutionCode": "words = input().split()\nres = sorted((w, len(w)) for w in words if len(w) >= 4)\nprint(res)",
    "testCases": [
      {
        "input": "hi code is fun quest\n",
        "expectedOutput": "[('code', 4), ('quest', 5)]",
        "label": "Sample"
      },
      {
        "input": "a bb ccc\n",
        "expectedOutput": "[]",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Split input into words.",
      "Filter `if len(w) >= 4`.",
      "Sort the `(w, len(w))` tuples."
    ],
    "explanation": "Generator inside `sorted(...)` keeps memory minimal and produces a sorted list.",
    "explanationHinglish": "Samajho: Generator ke andar `sorted(...)` rakhta hai memory minimal and banata hai a sorted list."
  },
  {
    "id": "py-interm-files-001",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Why Use `with open()`?",
    "prompt": "What is the main advantage of `with open('data.txt') as f:`?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "options": [
      "Reads faster",
      "Automatically closes the file even if an exception occurs",
      "Creates the file if missing in read mode",
      "Encrypts file contents"
    ],
    "answer": "Automatically closes the file even if an exception occurs",
    "hints": [
      "`with` enters a context manager.",
      "Leaving the block guarantees `f.close()` runs.",
      "Rule to apply: Context managers guarantee cleanup (`f."
    ],
    "explanation": "Context managers guarantee cleanup (`f.close()`) even when errors interrupt the block.",
    "explanationHinglish": "Samajho: Context managers guarantee cleanup (`f.close()`) even jab errors interrupt the block."
  },
  {
    "id": "py-interm-files-002",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "fill_blank",
    "title": "Append File Mode",
    "prompt": "Open 'log.txt' so new text is added at the end without erasing existing lines.",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "code": "with open('log.txt', '___', encoding='utf-8') as f:\n    f.write('ok\\n')",
    "tokens": [
      "a",
      "w",
      "r",
      "x"
    ],
    "answer": [
      "a"
    ],
    "hints": [
      "'w' truncates (erases) the file!",
      "'a' stands for append.",
      "Rule to apply: `'w'` overwrites from empty; `'a'` appends to the end of existing contents."
    ],
    "explanation": "`'w'` overwrites from empty; `'a'` appends to the end of existing contents.",
    "explanationHinglish": "Samajho: `'w'` overwrites from empty; `'a'` appends to the end of existing contents."
  },
  {
    "id": "py-interm-files-003",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Read vs Readlines",
    "prompt": "What does `f.readlines()` return?",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "options": [
      "One single string",
      "A list of line strings (keeping trailing '\\n')",
      "Number of lines",
      "A dict of line numbers"
    ],
    "answer": "A list of line strings (keeping trailing '\\n')",
    "hints": [
      "`read()` returns one string.",
      "`readlines()` splits into a list where each line usually ends with '\\n'.",
      "Rule to apply: `f."
    ],
    "explanation": "`f.readlines()` returns a list of strings; iterating `for line in f:` avoids loading huge files all at once.",
    "explanationHinglish": "Samajho: `f.readlines()` return karta hai a list of strings; iterating `for line in f:` avoid karta hai loading huge files all at once."
  },
  {
    "id": "py-interm-files-004",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "predict_output",
    "title": "In-Memory File Stream",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "import io\nf = io.StringIO('10\\n20\\n30\\n')\nprint(sum(int(line) for line in f))",
    "answer": "60",
    "hints": [
      "io.StringIO behaves just like an open text file!",
      "Iterating `for line in f` yields each line.",
      "Rule to apply: File-like streams (`StringIO`) let you test file parsing logic cleanly in memory."
    ],
    "explanation": "File-like streams (`StringIO`) let you test file parsing logic cleanly in memory.",
    "explanationHinglish": "Samajho: File-like streams (`StringIO`) let you test file parsing logic cleanly in memory."
  },
  {
    "id": "py-interm-files-005",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "arrange_lines",
    "title": "Safe Line Stripping",
    "prompt": "Arrange lines to parse stripped non-empty lines from a file-like stream.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "lines = [ln.strip() for ln in f if ln.strip()]",
      "print(lines)",
      "import io",
      "f = io.StringIO('py\\n\\ncpp\\n')"
    ],
    "answer": [
      "import io",
      "f = io.StringIO('py\\n\\ncpp\\n')",
      "lines = [ln.strip() for ln in f if ln.strip()]",
      "print(lines)"
    ],
    "hints": [
      "Import io and create the stream first.",
      "Filter blank lines with `if ln.strip()`.",
      "Print the result."
    ],
    "explanation": "Checking `if ln.strip()` skips empty or whitespace-only lines cleanly.",
    "explanationHinglish": "Samajho: Checking `if ln.strip()` skips empty or whitespace-sirf lines cleanly."
  },
  {
    "id": "py-interm-files-006",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "fill_blank",
    "title": "Reset File Cursor",
    "prompt": "Move the file read cursor back to the very start of the stream.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "import io\nf = io.StringIO('abc')\nf.read()\nf.___(0)\nprint(f.read())",
    "tokens": [
      "seek",
      "rewind",
      "reset",
      "tell"
    ],
    "answer": [
      "seek"
    ],
    "hints": [
      "tell() returns current position.",
      "seek(0) moves back to byte 0.",
      "Rule to apply: After `read()` exhausts a stream, `seek(0)` rewinds to the start."
    ],
    "explanation": "After `read()` exhausts a stream, `seek(0)` rewinds to the start.",
    "explanationHinglish": "Samajho: After `read()` exhausts a stream, `seek(0)` rewinds to the start."
  },
  {
    "id": "py-interm-files-007",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "quiz",
    "title": "Exclusive Create Mode",
    "prompt": "What does mode `'x'` do in `open('out.txt', 'x')`?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "Opens in binary mode",
      "Creates a new file and fails with FileExistsError if it already exists",
      "Opens read+write",
      "Deletes the file"
    ],
    "answer": "Creates a new file and fails with FileExistsError if it already exists",
    "hints": [
      "Useful to avoid accidentally overwriting files.",
      "'x' stands for exclusive creation.",
      "Rule to apply: Mode `'x'` guarantees you don't clobber an existing file."
    ],
    "explanation": "Mode `'x'` guarantees you don't clobber an existing file.",
    "explanationHinglish": "Samajho: Mode `'x'` guarantees you don't clobber an existing file."
  },
  {
    "id": "py-interm-files-008",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "bug_hunt",
    "title": "Missing Strip When Parsing CSV",
    "prompt": "Parse a comma-separated line of integers wrapped in StringIO and print their sum. Fix the newline bug!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "import io\nf = io.StringIO('4,5,6\\n')\nrow = f.readline().split(',')\nprint(sum(int(x) for x in row if x.isdigit()))",
    "solutionCode": "import io\nf = io.StringIO(input().strip())\nrow = f.readline().strip().split(',')\nprint(sum(int(x) for x in row if x.strip()))",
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
      "Notice `'6\\n'.isdigit()` is False because of `'\\n'`!",
      "Strip the line before `.split(',')`.",
      "Rule to apply: Always `."
    ],
    "explanation": "Always `.strip()` lines read from files before checking `.isdigit()` or splitting fields.",
    "explanationHinglish": "Samajho: Hamesha `.strip()` lines read from files se pehle checking `.isdigit()` or splitting fields."
  },
  {
    "id": "py-interm-files-009",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "predict_output",
    "title": "JSON Parsing from File Stream",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "import io, json\nf = io.StringIO('{\"lang\": \"py\", \"xp\": 25}')\ndata = json.load(f)\nprint(data['lang'], data['xp'])",
    "answer": "py 25",
    "hints": [
      "json.load(f) reads directly from a file object.",
      "json.loads(s) reads from a string.",
      "Rule to apply: `json."
    ],
    "explanation": "`json.load()` deserializes JSON straight from an open file stream.",
    "explanationHinglish": "Samajho: `json.load()` deserializes JSON straight from an open file stream."
  },
  {
    "id": "py-interm-files-010",
    "language": "python",
    "level": "intermediate",
    "topic": "files",
    "type": "write_code",
    "title": "Count Matching Log Lines",
    "prompt": "Read n lines of log text (line 1 is integer n). Using io.StringIO, count how many lines start with 'ERROR:'.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "import io\n# Read n and n lines, load into io.StringIO, count lines starting with 'ERROR:'\n",
    "solutionCode": "import io\nn = int(input())\nbuf = io.StringIO('\\n'.join(input() for _ in range(n)))\nprint(sum(1 for ln in buf if ln.startswith('ERROR:')))",
    "testCases": [
      {
        "input": "3\nINFO: boot\nERROR: timeout\nERROR: disk\n",
        "expectedOutput": "2",
        "label": "Sample"
      },
      {
        "input": "2\nINFO: ok\nWARN: slow\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Read n lines into io.StringIO.",
      "Iterate over lines and check `ln.startswith('ERROR:')`.",
      "Rule to apply: Iterating over a stream with `."
    ],
    "explanation": "Iterating over a stream with `.startswith()` checks prefixes in O(1) memory per line.",
    "explanationHinglish": "Samajho: Iterating over a stream with `.startswith()` check karta hai prefixes in O(1) memory per line."
  },
  {
    "id": "py-interm-exc-001",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "predict_output",
    "title": "Catch Specific Error",
    "prompt": "What does this print?",
    "difficulty": "easy",
    "status": "published",
    "order": 1,
    "code": "try:\n    x = int('abc')\nexcept ValueError:\n    print('bad int')",
    "answer": "bad int",
    "hints": [
      "int('abc') raises ValueError.",
      "The matching except block runs.",
      "Rule to apply: Always catch specific exception classes like `ValueError` instead of bare `except:`."
    ],
    "explanation": "Always catch specific exception classes like `ValueError` instead of bare `except:`.",
    "explanationHinglish": "Samajho: Hamesha catch specific exception classes like `ValueError` ke bajaye bare `except:`."
  },
  {
    "id": "py-interm-exc-002",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "quiz",
    "title": "Try / Else / Finally Order",
    "prompt": "When does the `else:` block in a `try/except/else/finally` run?",
    "difficulty": "easy",
    "status": "published",
    "order": 2,
    "options": [
      "Only if an exception occurred",
      "Only if NO exception occurred in try",
      "Always, even after return",
      "Never"
    ],
    "answer": "Only if NO exception occurred in try",
    "hints": [
      "`finally` runs no matter what.",
      "`else` runs only when `try` succeeds cleanly.",
      "Rule to apply: `else` runs when `try` completes without error; `finally` runs unconditionally."
    ],
    "explanation": "`else` runs when `try` completes without error; `finally` runs unconditionally.",
    "explanationHinglish": "Samajho: `else` run hota hai jab `try` completes bina error; `finally` run hota hai unconditionally."
  },
  {
    "id": "py-interm-exc-003",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "fill_blank",
    "title": "Raise Custom Exception",
    "prompt": "Throw a ValueError if age is negative.",
    "difficulty": "easy",
    "status": "published",
    "order": 3,
    "code": "def set_age(a):\n    if a < 0:\n        ___ ValueError('negative')\nprint('ok')",
    "tokens": [
      "raise",
      "throw",
      "error",
      "except"
    ],
    "answer": [
      "raise"
    ],
    "hints": [
      "Java/JS/C++ use `throw`.",
      "Python uses `raise`.",
      "Rule to apply: Use `raise` to trigger an exception explicitly in Python."
    ],
    "explanation": "Use `raise` to trigger an exception explicitly in Python.",
    "explanationHinglish": "Samajho: Use `raise` to trigger an exception explicitly in Python."
  },
  {
    "id": "py-interm-exc-004",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "predict_output",
    "title": "Finally Always Runs",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "code": "def f():\n    try:\n        return 1\n    finally:\n        print('clean')\nprint(f())",
    "answer": "clean\n1",
    "hints": [
      "Before `return 1` completes, `finally` executes!",
      "'clean' prints first, then 1 returns.",
      "Rule to apply: `finally` blocks execute even when `try` executes a `return` statement."
    ],
    "explanation": "`finally` blocks execute even when `try` executes a `return` statement.",
    "explanationHinglish": "Samajho: `finally` blocks execute even jab `try` execute hota hai a `return` statement."
  },
  {
    "id": "py-interm-exc-005",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "arrange_lines",
    "title": "Safe Division Helper",
    "prompt": "Arrange lines to safely divide 10 by a denominator, handling division by zero.",
    "difficulty": "medium",
    "status": "published",
    "order": 5,
    "lines": [
      "    except ZeroDivisionError:",
      "def safe_div(a, b):",
      "        return 0",
      "    try:",
      "        return a / b",
      "print(safe_div(10, 0))"
    ],
    "answer": [
      "def safe_div(a, b):",
      "    try:",
      "        return a / b",
      "    except ZeroDivisionError:",
      "        return 0",
      "print(safe_div(10, 0))"
    ],
    "hints": [
      "Start with def safe_div.",
      "try wraps `return a / b`.",
      "except ZeroDivisionError catches 0."
    ],
    "explanation": "Wrapping risky operations in `try/except` prevents unhandled crashes.",
    "explanationHinglish": "Samajho: Wrapping risky operations in `try/except` rokta hai unhandled crashes."
  },
  {
    "id": "py-interm-exc-006",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "fill_blank",
    "title": "Bind Exception Instance",
    "prompt": "Capture the exception object into variable `err`.",
    "difficulty": "medium",
    "status": "published",
    "order": 6,
    "code": "try:\n    1 / 0\nexcept ZeroDivisionError ___ err:\n    print(type(err).__name__)",
    "tokens": [
      "as",
      "into",
      "=",
      "->"
    ],
    "answer": [
      "as"
    ],
    "hints": [
      "Use `except ExcType as name:`.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "`except Error as err:` binds the raised exception instance so you can inspect or log it.",
    "explanationHinglish": "Samajho: `except Error as err:` binds the raised exception instance so you can inspect or log it."
  },
  {
    "id": "py-interm-exc-007",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "quiz",
    "title": "Catch Multiple Exceptions",
    "prompt": "What is the valid syntax to catch both ValueError and TypeError in one handler?",
    "difficulty": "medium",
    "status": "published",
    "order": 7,
    "options": [
      "except ValueError, TypeError:",
      "except (ValueError, TypeError):",
      "except ValueError | TypeError:",
      "except [ValueError, TypeError]:"
    ],
    "answer": "except (ValueError, TypeError):",
    "hints": [
      "Multiple exception types are grouped in a tuple.",
      "Parentheses are required.",
      "Rule to apply: Wrap multiple exception classes in a tuple: `except (ValueError, TypeError):`."
    ],
    "explanation": "Wrap multiple exception classes in a tuple: `except (ValueError, TypeError):`.",
    "explanationHinglish": "Samajho: Wrap multiple exception classes in a tuple: `except (ValueError, TypeError):`."
  },
  {
    "id": "py-interm-exc-008",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "bug_hunt",
    "title": "Too-Broad Except Bug",
    "prompt": "Read an integer string; if invalid integer print 'INVALID', else print n * 2. Notice bare except hides or misbehaves — make it clean and handle negative error check properly!",
    "difficulty": "medium",
    "status": "published",
    "order": 8,
    "starterCode": "raw = input().strip()\ntry:\n    n = int(raw)\n    print(n * 2)\nexcept KeyError:\n    print('INVALID')",
    "solutionCode": "raw = input().strip()\ntry:\n    n = int(raw)\n    print(n * 2)\nexcept ValueError:\n    print('INVALID')",
    "testCases": [
      {
        "input": "21\n",
        "expectedOutput": "42",
        "label": "Sample"
      },
      {
        "input": "oops\n",
        "expectedOutput": "INVALID",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "int('oops') raises ValueError, NOT KeyError!",
      "Catch ValueError.",
      "Rule to apply: Catching the wrong exception type lets `ValueError` crash the program."
    ],
    "explanation": "Catching the wrong exception type lets `ValueError` crash the program.",
    "explanationHinglish": "Samajho: Catching the wrong exception type lets `ValueError` crash the program."
  },
  {
    "id": "py-interm-exc-009",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "predict_output",
    "title": "Exception Hierarchy",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 9,
    "code": "try:\n    [][0]\nexcept LookupError:\n    print('caught')",
    "answer": "caught",
    "hints": [
      "IndexError and KeyError both inherit from LookupError.",
      "Catching a base class catches its subclasses.",
      "Rule to apply: `IndexError` is a subclass of `LookupError`, so `except LookupError:` catches it."
    ],
    "explanation": "`IndexError` is a subclass of `LookupError`, so `except LookupError:` catches it.",
    "explanationHinglish": "Samajho: `IndexError` is a subclass of `LookupError`, so `except LookupError:` catches it."
  },
  {
    "id": "py-interm-exc-010",
    "language": "python",
    "level": "intermediate",
    "topic": "exceptions",
    "type": "write_code",
    "title": "Safe Integer Parser",
    "prompt": "Read a line of space-separated tokens. Sum only the tokens that parse cleanly as integers using try/except ValueError.",
    "difficulty": "medium",
    "status": "published",
    "order": 10,
    "starterCode": "# Sum valid integers from space-separated input\n",
    "solutionCode": "total = 0\nfor tok in input().split():\n    try:\n        total += int(tok)\n    except ValueError:\n        pass\nprint(total)",
    "testCases": [
      {
        "input": "10 abc -3 4.5 7\n",
        "expectedOutput": "14",
        "label": "Sample"
      },
      {
        "input": "x y z\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Split input into tokens.",
      "Try int(tok); on ValueError skip it.",
      "Rule to apply: Using `try/except ValueError` handles negatives like `-3` cleanly where `."
    ],
    "explanation": "Using `try/except ValueError` handles negatives like `-3` cleanly where `.isdigit()` fails.",
    "explanationHinglish": "Samajho: Using `try/except ValueError` handles negatives like `-3` cleanly jahan `.isdigit()` fails."
  },
  {
    "id": "py-adv-oop-001",
    "language": "python",
    "level": "advanced",
    "topic": "oop",
    "type": "quiz",
    "title": "What is `self`?",
    "prompt": "What does the first parameter `self` represent in an instance method?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "The class itself",
      "The specific instance on which the method is called",
      "A global keyword",
      "The parent class"
    ],
    "answer": "The specific instance on which the method is called",
    "hints": [
      "When you call `hero.hit()`, Python passes `hero` as `self`.",
      "`cls` is used for `@classmethod`.",
      "Rule to apply: `self` refers to the bound object instance receiving the method call."
    ],
    "explanation": "`self` refers to the bound object instance receiving the method call.",
    "explanationHinglish": "Samajho: `self` refers to the bound object instance receiving the method call."
  },
  {
    "id": "py-adv-oop-002",
    "language": "python",
    "level": "advanced",
    "topic": "oop",
    "type": "predict_output",
    "title": "Class vs Instance Attribute",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "class Bot:\n    kind = 'droid'\n    def __init__(self, name):\n        self.name = name\n\na = Bot('R2')\nb = Bot('C3')\nBot.kind = 'mech'\nprint(a.kind, b.name)",
    "answer": "mech C3",
    "hints": [
      "`kind` lives on the class Bot.",
      "Updating Bot.kind affects instances that didn't shadow it.",
      "Rule to apply: Class attributes are shared across instances unless overridden on an instance."
    ],
    "explanation": "Class attributes are shared across instances unless overridden on an instance.",
    "explanationHinglish": "Samajho: Class attributes are shared across instances unless overridden on an instance."
  },
  {
    "id": "py-adv-oop-003",
    "language": "python",
    "level": "advanced",
    "topic": "oop",
    "type": "bug_hunt",
    "title": "Super Init Bug",
    "prompt": "Fix Student.__init__ so `Student('Ada', 99)` stores both name and score and prints `Ada:99`.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "starterCode": "class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, score):\n        self.score = score\n\nn, s = input().split()\nst = Student(n, int(s))\nprint(f'{st.name}:{st.score}')",
    "solutionCode": "class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, score):\n        super().__init__(name)\n        self.score = score\n\nn, s = input().split()\nst = Student(n, int(s))\nprint(f'{st.name}:{st.score}')",
    "testCases": [
      {
        "input": "Ada 99\n",
        "expectedOutput": "Ada:99",
        "label": "Sample"
      }
    ],
    "hints": [
      "Student overrides __init__ without calling Person.__init__.",
      "Add `super().__init__(name)`.",
      "Rule to apply: Subclasses overriding `__init__` must call `super()."
    ],
    "explanation": "Subclasses overriding `__init__` must call `super().__init__(...)` to initialize parent fields.",
    "explanationHinglish": "Samajho: Subclasses overriding `__init__` zaroor hona chahiye — call `super().__init__(...)` to initialize parent fields."
  },
  {
    "id": "py-adv-oop-004",
    "language": "python",
    "level": "advanced",
    "topic": "oop",
    "type": "write_code",
    "title": "BankAccount Class",
    "prompt": "Implement `BankAccount(balance=0)` with `.deposit(amt)` and `.withdraw(amt)` (ignore withdraw if insufficient funds). Read start, deposit, withdraw ints and print final balance.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "class BankAccount:\n    pass\n",
    "solutionCode": "class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amt):\n        self.balance += amt\n    def withdraw(self, amt):\n        if amt <= self.balance:\n            self.balance -= amt\n\na, d, w = map(int, input().split())\nacc = BankAccount(a)\nacc.deposit(d)\nacc.withdraw(w)\nprint(acc.balance)",
    "testCases": [
      {
        "input": "100 50 120\n",
        "expectedOutput": "30",
        "label": "Sample"
      },
      {
        "input": "50 10 99\n",
        "expectedOutput": "60",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Store `self.balance` in `__init__`.",
      "Check `amt <= self.balance` before subtracting.",
      "Rule to apply: Encapsulating validation inside `."
    ],
    "explanation": "Encapsulating validation inside `.withdraw()` keeps account state invariant.",
    "explanationHinglish": "Samajho: Encapsulating validation ke andar `.withdraw()` rakhta hai account state invariant."
  },
  {
    "id": "py-adv-iterators-001",
    "language": "python",
    "level": "advanced",
    "topic": "iterators",
    "type": "predict_output",
    "title": "Manual next()",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "it = iter([10, 20])\nprint(next(it), next(it))",
    "answer": "10 20",
    "hints": [
      "iter() creates an iterator positioned before index 0.",
      "Each next() advances one item.",
      "Rule to apply: Iterators maintain internal cursor state and advance via `next()`."
    ],
    "explanation": "Iterators maintain internal cursor state and advance via `next()`.",
    "explanationHinglish": "Samajho: Iterators maintain internal cursor state and advance via `next()`."
  },
  {
    "id": "py-adv-iterators-002",
    "language": "python",
    "level": "advanced",
    "topic": "iterators",
    "type": "quiz",
    "title": "Exhausted Iterator",
    "prompt": "What exception does `next(it)` raise when an iterator has no more items (and no default is given)?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "IndexError",
      "StopIteration",
      "EOFError",
      "ValueError"
    ],
    "answer": "StopIteration",
    "hints": [
      "`for` loops catch this silently to stop looping.",
      "Named Stop + Iteration.",
      "Rule to apply: Iterators signal completion by raising `StopIteration`."
    ],
    "explanation": "Iterators signal completion by raising `StopIteration`.",
    "explanationHinglish": "Samajho: Iterators signal completion by raising `StopIteration`."
  },
  {
    "id": "py-adv-iterators-003",
    "language": "python",
    "level": "advanced",
    "topic": "iterators",
    "type": "fill_blank",
    "title": "Safe next() Default",
    "prompt": "Return `'done'` instead of raising StopIteration when exhausted.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "it = iter([1])\nnext(it)\nprint(next(it, ___))",
    "tokens": [
      "'done'",
      "None",
      "0",
      "break"
    ],
    "answer": [
      "'done'"
    ],
    "hints": [
      "next(iterator, default) takes a second fallback argument.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Passing a fallback to `next(it, default)` avoids `try/except StopIteration`.",
    "explanationHinglish": "Samajho: Passing a fallback to `next(it, default)` avoid karta hai `try/except StopIteration`."
  },
  {
    "id": "py-adv-iterators-004",
    "language": "python",
    "level": "advanced",
    "topic": "iterators",
    "type": "write_code",
    "title": "Countdown Iterator Class",
    "prompt": "Build a class `Countdown(n)` implementing `__iter__` and `__next__` that yields n down to 1. Read n and print `list(Countdown(n))`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Implement Countdown iterator\n",
    "solutionCode": "class Countdown:\n    def __init__(self, n):\n        self.cur = n\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.cur <= 0:\n            raise StopIteration\n        val = self.cur\n        self.cur -= 1\n        return val\n\nn = int(input())\nprint(list(Countdown(n)))",
    "testCases": [
      {
        "input": "3\n",
        "expectedOutput": "[3, 2, 1]",
        "label": "Sample"
      },
      {
        "input": "0\n",
        "expectedOutput": "[]",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "__iter__ returns self.",
      "__next__ raises StopIteration when self.cur <= 0.",
      "Rule to apply: Any class defining `__iter__` and `__next__` satisfies Python's iterator protocol."
    ],
    "explanation": "Any class defining `__iter__` and `__next__` satisfies Python's iterator protocol.",
    "explanationHinglish": "Samajho: Any class defining `__iter__` and `__next__` satisfies Python's iterator protocol."
  },
  {
    "id": "py-adv-generators-001",
    "language": "python",
    "level": "advanced",
    "topic": "generators",
    "type": "predict_output",
    "title": "Yield Sequence",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "def gen():\n    yield 'A'\n    yield 'B'\nprint('-'.join(gen()))",
    "answer": "A-B",
    "hints": [
      "`yield` pauses the function and emits a value.",
      "join() consumes all yielded items.",
      "Rule to apply: Generator functions pause at each `yield` and resume on the next request."
    ],
    "explanation": "Generator functions pause at each `yield` and resume on the next request.",
    "explanationHinglish": "Samajho: Generator functions pause at har `yield` and resume on the next request."
  },
  {
    "id": "py-adv-generators-002",
    "language": "python",
    "level": "advanced",
    "topic": "generators",
    "type": "quiz",
    "title": "Why Generators Save RAM",
    "prompt": "Why is `sum(x*x for x in range(10**7))` better than `sum([x*x for x in range(10**7)])`?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "Lists aren't iterable",
      "The generator yields one item at a time without allocating a 10M-element list",
      "Generators run on GPU",
      "Lists overflow integers"
    ],
    "answer": "The generator yields one item at a time without allocating a 10M-element list",
    "hints": [
      "Square brackets materialize the whole list in RAM.",
      "Generator expressions stream lazily in O(1) extra memory.",
      "Rule to apply: Generators produce values lazily on demand, keeping memory footprint O(1)."
    ],
    "explanation": "Generators produce values lazily on demand, keeping memory footprint O(1).",
    "explanationHinglish": "Samajho: Generators produce values lazily on demand, keeping memory footprint O(1)."
  },
  {
    "id": "py-adv-generators-003",
    "language": "python",
    "level": "advanced",
    "topic": "generators",
    "type": "fill_blank",
    "title": "Delegate Sub-Generator",
    "prompt": "Delegate yielding all items from another iterable using `yield from`.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "def chain_two(a, b):\n    ___ a\n    ___ b\nprint(list(chain_two([1, 2], [3])))",
    "tokens": [
      "yield from",
      "return from",
      "yield",
      "await"
    ],
    "answer": [
      "yield from",
      "yield from"
    ],
    "hints": [
      "`yield from iterable` forwards every element cleanly.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "`yield from` delegates iteration to a sub-iterable without a manual inner loop.",
    "explanationHinglish": "Samajho: `yield from` delegates iteration to a sub-iterable bina a manual inner loop."
  },
  {
    "id": "py-adv-generators-004",
    "language": "python",
    "level": "advanced",
    "topic": "generators",
    "type": "write_code",
    "title": "Fibonacci Generator",
    "prompt": "Write generator `fib(n)` yielding the first n Fibonacci numbers starting with 0, 1, 1, 2... Read n and print space-separated values.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Write generator fib(n)\n",
    "solutionCode": "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nn = int(input())\nprint(*fib(n))",
    "testCases": [
      {
        "input": "6\n",
        "expectedOutput": "0 1 1 2 3 5",
        "label": "Sample"
      },
      {
        "input": "1\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Initialize a, b = 0, 1.",
      "Yield a, then advance a, b = b, a + b.",
      "Rule to apply: A generator produces Fibonacci numbers lazily without storing an array."
    ],
    "explanation": "A generator produces Fibonacci numbers lazily without storing an array.",
    "explanationHinglish": "Samajho: A generator banata hai Fibonacci numbers lazily bina storing an array."
  },
  {
    "id": "py-adv-decorators-001",
    "language": "python",
    "level": "advanced",
    "topic": "decorators",
    "type": "predict_output",
    "title": "Decorator Order",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "def shout(fn):\n    def wrap():\n        return fn().upper()\n    return wrap\n\n@shout\ndef hi():\n    return 'yo'\n\nprint(hi())",
    "answer": "YO",
    "hints": [
      "@shout replaces hi with wrap.",
      "Calling hi() calls wrap(), which uppercases fn().",
      "Rule to apply: A decorator `@deco` is syntactic sugar for `fn = deco(fn)`."
    ],
    "explanation": "A decorator `@deco` is syntactic sugar for `fn = deco(fn)`.",
    "explanationHinglish": "Samajho: A decorator `@deco` is syntactic sugar for `fn = deco(fn)`."
  },
  {
    "id": "py-adv-decorators-002",
    "language": "python",
    "level": "advanced",
    "topic": "decorators",
    "type": "quiz",
    "title": "functools.wraps Purpose",
    "prompt": "Why should decorators use `@functools.wraps(fn)` on the inner wrapper function?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "Makes it 10x faster",
      "Preserves the original function's __name__ and __doc__",
      "Enables async support",
      "Prevents recursion"
    ],
    "answer": "Preserves the original function's __name__ and __doc__",
    "hints": [
      "Without @wraps, wrapped.__name__ becomes 'wrapper'.",
      "Metadata is crucial for debugging and introspection.",
      "Rule to apply: `@functools."
    ],
    "explanation": "`@functools.wraps(fn)` copies `__name__`, `__doc__`, and signatures onto the wrapper.",
    "explanationHinglish": "Samajho: `@functools.wraps(fn)` copy karta hai `__name__`, `__doc__`, and signatures onto the wrapper."
  },
  {
    "id": "py-adv-decorators-003",
    "language": "python",
    "level": "advanced",
    "topic": "decorators",
    "type": "fill_blank",
    "title": "Decorator Forwarding Args",
    "prompt": "Allow the wrapper to accept any positional or keyword arguments.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "def trace(fn):\n    def wrap(___, ___):\n        return fn(*args, **kwargs)\n    return wrap",
    "tokens": [
      "*args",
      "**kwargs",
      "args",
      "kwargs"
    ],
    "answer": [
      "*args",
      "**kwargs"
    ],
    "hints": [
      "*args captures positional args, **kwargs captures keyword args.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Using `*args, **kwargs` lets a decorator wrap functions with arbitrary signatures.",
    "explanationHinglish": "Samajho: Using `*args, **kwargs` lets a decorator wrap functions with arbitrary signatures."
  },
  {
    "id": "py-adv-decorators-004",
    "language": "python",
    "level": "advanced",
    "topic": "decorators",
    "type": "write_code",
    "title": "Double Result Decorator",
    "prompt": "Write a decorator `double_out` that multiplies any wrapped function's integer return value by 2. Decorate `add(a, b)` and print `add(x, y)` from input.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Write @double_out decorator\n",
    "solutionCode": "def double_out(fn):\n    def wrap(*args, **kwargs):\n        return fn(*args, **kwargs) * 2\n    return wrap\n\n@double_out\ndef add(a, b):\n    return a + b\n\nx, y = map(int, input().split())\nprint(add(x, y))",
    "testCases": [
      {
        "input": "3 4\n",
        "expectedOutput": "14",
        "label": "Sample"
      },
      {
        "input": "10 -2\n",
        "expectedOutput": "16",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Return a wrapper function inside double_out.",
      "Return `fn(*args, **kwargs) * 2`.",
      "Rule to apply: Decorators intercept inputs or transform return values transparently."
    ],
    "explanation": "Decorators intercept inputs or transform return values transparently.",
    "explanationHinglish": "Samajho: Decorators intercept inputs or transform return values transparently."
  },
  {
    "id": "py-adv-modules-001",
    "language": "python",
    "level": "advanced",
    "topic": "modules",
    "type": "quiz",
    "title": "if __name__ == '__main__'",
    "prompt": "Why do Python scripts include `if __name__ == '__main__':`?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "Required for syntax",
      "Runs main code only when executed directly, not when imported",
      "Speeds up imports",
      "Makes variables global"
    ],
    "answer": "Runs main code only when executed directly, not when imported",
    "hints": [
      "When imported, `__name__` equals the module's name.",
      "When run directly, `__name__` is `'__main__'`.",
      "Rule to apply: Guarding entry code under `__name__ == '__main__'` keeps imports side-effect free."
    ],
    "explanation": "Guarding entry code under `__name__ == '__main__'` keeps imports side-effect free.",
    "explanationHinglish": "Samajho: Guarding entry code under `__name__ == '__main__'` rakhta hai imports side-effect free."
  },
  {
    "id": "py-adv-modules-002",
    "language": "python",
    "level": "advanced",
    "topic": "modules",
    "type": "predict_output",
    "title": "Counter from collections",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "code": "from collections import Counter\nc = Counter('abracadabra')\nprint(c.most_common(1)[0][0])",
    "answer": "a",
    "hints": [
      "Counter tallies character frequencies.",
      "most_common(1) returns [('a', 5)].",
      "Rule to apply: `collections."
    ],
    "explanation": "`collections.Counter` provides fast tallying and `.most_common(k)`.",
    "explanationHinglish": "Samajho: `collections.Counter` provides fast tallying and `.most_common(k)`."
  },
  {
    "id": "py-adv-modules-003",
    "language": "python",
    "level": "advanced",
    "topic": "modules",
    "type": "fill_blank",
    "title": "Math Alias Import",
    "prompt": "Import the `math` module with alias `m` and call `m.gcd(12, 18)`.",
    "difficulty": "medium",
    "status": "published",
    "order": 3,
    "code": "import math ___ m\nprint(m.___(12, 18))",
    "tokens": [
      "as",
      "gcd",
      "alias",
      "lcm"
    ],
    "answer": [
      "as",
      "gcd"
    ],
    "hints": [
      "`import mod as alias` creates a short alias.",
      "gcd computes greatest common divisor.",
      "Rule to apply: Module aliases via `as` keep repeated stdlib calls concise."
    ],
    "explanation": "Module aliases via `as` keep repeated stdlib calls concise.",
    "explanationHinglish": "Samajho: Module aliases via `as` keep repeated stdlib calls concise."
  },
  {
    "id": "py-adv-modules-004",
    "language": "python",
    "level": "advanced",
    "topic": "modules",
    "type": "write_code",
    "title": "Factorial & GCD with math",
    "prompt": "Read two ints a and b, and print `math.gcd(a, b)` and `math.lcm(a, b)` separated by a space.",
    "difficulty": "medium",
    "status": "published",
    "order": 4,
    "starterCode": "import math\n# Read a, b and print gcd lcm\n",
    "solutionCode": "import math\na, b = map(int, input().split())\nprint(math.gcd(a, b), math.lcm(a, b))",
    "testCases": [
      {
        "input": "12 18\n",
        "expectedOutput": "6 36",
        "label": "Sample"
      },
      {
        "input": "7 5\n",
        "expectedOutput": "1 35",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Import math.",
      "Python 3.9+ has both math.gcd and math.lcm.",
      "Rule to apply: The standard library `math` module provides C-optimized `gcd` and `lcm`."
    ],
    "explanation": "The standard library `math` module provides C-optimized `gcd` and `lcm`.",
    "explanationHinglish": "Samajho: The standard library `math` module provides C-optimized `gcd` and `lcm`."
  },
  {
    "id": "py-adv-recursion-001",
    "language": "python",
    "level": "advanced",
    "topic": "recursion",
    "type": "predict_output",
    "title": "Trace Recursive Calls",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "def f(n):\n    if n <= 1:\n        return n\n    return n + f(n - 1)\nprint(f(4))",
    "answer": "10",
    "hints": [
      "f(4) = 4 + f(3) = 4 + 3 + 2 + 1.",
      "Base case returns 1 when n == 1.",
      "Rule to apply: Recursion breaks `f(4)` down to the base case `f(1) = 1` and unwinds sums."
    ],
    "explanation": "Recursion breaks `f(4)` down to the base case `f(1) = 1` and unwinds sums.",
    "explanationHinglish": "Samajho: Recursion breaks `f(4)` down to the base case `f(1) = 1` and unwinds sums."
  },
  {
    "id": "py-adv-recursion-002",
    "language": "python",
    "level": "advanced",
    "topic": "recursion",
    "type": "quiz",
    "title": "Missing Base Case",
    "prompt": "What happens if a recursive function never reaches a base case?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "Returns None",
      "RecursionError (stack overflow)",
      "Infinite loop with no error",
      "SystemExit"
    ],
    "answer": "RecursionError (stack overflow)",
    "hints": [
      "Every recursive call adds a frame to the call stack.",
      "Python caps call depth (typically ~1000 frames).",
      "Rule to apply: Infinite recursion exhausts the call stack and raises `RecursionError`."
    ],
    "explanation": "Infinite recursion exhausts the call stack and raises `RecursionError`.",
    "explanationHinglish": "Samajho: Infinite recursion exhausts the call stack and raises `RecursionError`."
  },
  {
    "id": "py-adv-recursion-003",
    "language": "python",
    "level": "advanced",
    "topic": "recursion",
    "type": "bug_hunt",
    "title": "Recursive Power Bug",
    "prompt": "Fix recursive `fast_pow(a, b)` so it prints a^b without RecursionError.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "starterCode": "def fast_pow(a, b):\n    if b == 0:\n        return 0\n    return a * fast_pow(a, b - 1)\n\na, b = map(int, input().split())\nprint(fast_pow(a, b))",
    "solutionCode": "def fast_pow(a, b):\n    if b == 0:\n        return 1\n    return a * fast_pow(a, b - 1)\n\na, b = map(int, input().split())\nprint(fast_pow(a, b))",
    "testCases": [
      {
        "input": "2 5\n",
        "expectedOutput": "32",
        "label": "Sample"
      },
      {
        "input": "5 0\n",
        "expectedOutput": "1",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "a^0 equals 1, NOT 0!",
      "Multiplying everything by 0 makes every result 0.",
      "Rule to apply: The multiplicative identity is 1, so the base case `b == 0` must return `1`."
    ],
    "explanation": "The multiplicative identity is 1, so the base case `b == 0` must return `1`.",
    "explanationHinglish": "Samajho: The multiplicative identity is 1, so the base case `b == 0` zaroor hona chahiye — return `1`."
  },
  {
    "id": "py-adv-recursion-004",
    "language": "python",
    "level": "advanced",
    "topic": "recursion",
    "type": "write_code",
    "title": "Recursive Digit Sum",
    "prompt": "Write a recursive function `digit_sum(n)` returning the sum of digits of integer n (>= 0). Read n and print `digit_sum(n)`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "def digit_sum(n):\n    # recursive solution\n    pass\n\nprint(digit_sum(int(input())))\n",
    "solutionCode": "def digit_sum(n):\n    if n < 10:\n        return n\n    return (n % 10) + digit_sum(n // 10)\n\nprint(digit_sum(int(input())))",
    "testCases": [
      {
        "input": "472\n",
        "expectedOutput": "13",
        "label": "Sample"
      },
      {
        "input": "9\n",
        "expectedOutput": "9",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Base case: if n < 10 return n.",
      "Recursive step: `(n % 10) + digit_sum(n // 10)`.",
      "Rule to apply: Peeling off the last digit with `% 10` and `// 10` shrinks the problem each call."
    ],
    "explanation": "Peeling off the last digit with `% 10` and `// 10` shrinks the problem each call.",
    "explanationHinglish": "Samajho: Peeling off the aakhri digit with `% 10` and `// 10` shrinks the problem har call."
  },
  {
    "id": "py-adv-sorting-001",
    "language": "python",
    "level": "advanced",
    "topic": "sorting",
    "type": "predict_output",
    "title": "Custom Sort Key",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "words = ['fig', 'apple', 'kiwi']\nprint(sorted(words, key=len))",
    "answer": "['fig', 'kiwi', 'apple']",
    "hints": [
      "key=len compares string lengths: 3, 5, 4.",
      "Sorted by length: fig (3), kiwi (4), apple (5).",
      "Rule to apply: Passing `key=len` sorts items by the result of `len(item)`."
    ],
    "explanation": "Passing `key=len` sorts items by the result of `len(item)`.",
    "explanationHinglish": "Samajho: Passing `key=len` sorts items by the result of `len(item)`."
  },
  {
    "id": "py-adv-sorting-002",
    "language": "python",
    "level": "advanced",
    "topic": "sorting",
    "type": "quiz",
    "title": "Timsort Stability",
    "prompt": "What does it mean that Python's `sorted()` (Timsort) is stable?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "Never crashes on None",
      "Elements with equal keys keep their original relative order",
      "Always runs in O(N)",
      "Sorts strings alphabetically by default"
    ],
    "answer": "Elements with equal keys keep their original relative order",
    "hints": [
      "Stability matters for multi-pass sorting.",
      "Tied items stay in input order.",
      "Rule to apply: Timsort preserves original relative order when sort keys compare equal."
    ],
    "explanation": "Timsort preserves original relative order when sort keys compare equal.",
    "explanationHinglish": "Samajho: Timsort preserves original relative order jab sort keys compare equal."
  },
  {
    "id": "py-adv-sorting-003",
    "language": "python",
    "level": "advanced",
    "topic": "sorting",
    "type": "fill_blank",
    "title": "Multi-Key Tuple Sort",
    "prompt": "Sort students by score descending, then name ascending.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "students = [('Bo', 90), ('Al', 90), ('Cy', 85)]\nres = sorted(students, key=lambda s: (___, s[0]))\nprint(res[0][0])",
    "tokens": [
      "-s[1]",
      "s[1]",
      "s[0]",
      "-s[0]"
    ],
    "answer": [
      "-s[1]"
    ],
    "hints": [
      "Negating numeric score turns descending into ascending order.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Tuple keys like `(-s[1], s[0])` cleanly combine descending numbers with ascending strings.",
    "explanationHinglish": "Samajho: Tuple keys like `(-s[1], s[0])` cleanly combine descending numbers with ascending strings."
  },
  {
    "id": "py-adv-sorting-004",
    "language": "python",
    "level": "advanced",
    "topic": "sorting",
    "type": "write_code",
    "title": "Merge Two Sorted Arrays",
    "prompt": "Read two lines of space-separated sorted integers and print them merged into one sorted space-separated line.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Merge two sorted lists\n",
    "solutionCode": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\ni = j = 0\nout = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        out.append(a[i]); i += 1\n    else:\n        out.append(b[j]); j += 1\nout.extend(a[i:])\nout.extend(b[j:])\nprint(*out)",
    "testCases": [
      {
        "input": "1 4 7\n2 3 8\n",
        "expectedOutput": "1 2 3 4 7 8",
        "label": "Sample"
      },
      {
        "input": "5 10\n1 2\n",
        "expectedOutput": "1 2 5 10",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Use two pointers i and j.",
      "Append smaller element and advance its pointer, then append remaining tails.",
      "Rule to apply: Two-pointer merge combines two sorted lists in O(N + M) time."
    ],
    "explanation": "Two-pointer merge combines two sorted lists in O(N + M) time.",
    "explanationHinglish": "Samajho: Two-pointer merge combines two sorted lists in O(N + M) time."
  },
  {
    "id": "py-adv-searching-001",
    "language": "python",
    "level": "advanced",
    "topic": "searching",
    "type": "predict_output",
    "title": "bisect_left Behavior",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "import bisect\narr = [10, 20, 20, 30]\nprint(bisect.bisect_left(arr, 20))",
    "answer": "1",
    "hints": [
      "bisect_left returns the leftmost insertion index.",
      "First 20 is at index 1.",
      "Rule to apply: `bisect_left` finds the first index >= target in O(log N)."
    ],
    "explanation": "`bisect_left` finds the first index >= target in O(log N).",
    "explanationHinglish": "Samajho: `bisect_left` finds the pehla index >= target in O(log N)."
  },
  {
    "id": "py-adv-searching-002",
    "language": "python",
    "level": "advanced",
    "topic": "searching",
    "type": "quiz",
    "title": "Binary Search Precondition",
    "prompt": "What MUST be true about a list before running binary search?",
    "difficulty": "medium",
    "status": "published",
    "order": 2,
    "options": [
      "All values must be positive",
      "It must be sorted according to the search order",
      "Length must be a power of 2",
      "No duplicate items allowed"
    ],
    "answer": "It must be sorted according to the search order",
    "hints": [
      "Binary search halves the range by comparing mid against target.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Binary search relies on monotonic sorted order to discard half the array each step.",
    "explanationHinglish": "Samajho: Binary search relies on monotonic sorted order to discard half the array har step."
  },
  {
    "id": "py-adv-searching-003",
    "language": "python",
    "level": "advanced",
    "topic": "searching",
    "type": "bug_hunt",
    "title": "Binary Search Loop Bug",
    "prompt": "Read sorted ints on line 1 and target on line 2; print target index or -1. Fix the condition when array has 1 element!",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "starterCode": "arr = list(map(int, input().split()))\ntarget = int(input())\nlo, hi = 0, len(arr) - 1\nans = -1\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if arr[mid] == target:\n        ans = mid; break\n    elif arr[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(ans)",
    "solutionCode": "arr = list(map(int, input().split()))\ntarget = int(input())\nlo, hi = 0, len(arr) - 1\nans = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if arr[mid] == target:\n        ans = mid; break\n    elif arr[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(ans)",
    "testCases": [
      {
        "input": "2 5 8 12\n8\n",
        "expectedOutput": "2",
        "label": "Sample"
      },
      {
        "input": "7\n7\n",
        "expectedOutput": "0",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "When lo == hi (1 element left), `while lo < hi` stops early!",
      "Use `while lo <= hi:`.",
      "Rule to apply: With inclusive `[lo, hi]` bounds, `while lo <= hi:` ensures single-element windows are checked."
    ],
    "explanation": "With inclusive `[lo, hi]` bounds, `while lo <= hi:` ensures single-element windows are checked.",
    "explanationHinglish": "Samajho: With inclusive `[lo, hi]` bounds, `jabki lo <= hi:` ensures single-element windows are checked."
  },
  {
    "id": "py-adv-searching-004",
    "language": "python",
    "level": "advanced",
    "topic": "searching",
    "type": "write_code",
    "title": "Lower Bound Search",
    "prompt": "Read sorted space-separated ints on line 1 and target x on line 2. Print the smallest index i where arr[i] >= x (or len(arr) if none).",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Implement lower bound binary search\n",
    "solutionCode": "arr = list(map(int, input().split()))\nx = int(input())\nlo, hi = 0, len(arr)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if arr[mid] < x:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)",
    "testCases": [
      {
        "input": "1 3 5 7\n4\n",
        "expectedOutput": "2",
        "label": "Sample"
      },
      {
        "input": "1 3 5\n10\n",
        "expectedOutput": "3",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "Initialize hi = len(arr).",
      "When arr[mid] < x move lo = mid + 1, else hi = mid.",
      "Rule to apply: Half-open `[lo, hi)` binary search cleanly converges on lower bound."
    ],
    "explanation": "Half-open `[lo, hi)` binary search cleanly converges on lower bound.",
    "explanationHinglish": "Samajho: Half-open `[lo, hi)` binary search cleanly converges on lower bound."
  },
  {
    "id": "py-exp-cm-001",
    "language": "python",
    "level": "expert",
    "topic": "context_managers",
    "type": "predict_output",
    "title": "Contextlib Generator CM",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "from contextlib import contextmanager\n@contextmanager\ndef tag():\n    print('<', end='')\n    yield\n    print('>', end='')\n\nwith tag():\n    print('ok', end='')",
    "answer": "<ok>",
    "hints": [
      "Code before `yield` runs on __enter__.",
      "Code after `yield` runs on __exit__.",
      "Rule to apply: `@contextmanager` turns a single-yield generator into a clean context manager."
    ],
    "explanation": "`@contextmanager` turns a single-yield generator into a clean context manager.",
    "explanationHinglish": "Samajho: `@contextmanager` turns a single-yield generator into a clean context manager."
  },
  {
    "id": "py-exp-cm-002",
    "language": "python",
    "level": "expert",
    "topic": "context_managers",
    "type": "quiz",
    "title": "__exit__ Return Value",
    "prompt": "What happens if a custom context manager's `__exit__` method returns `True`?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "Re-raises any exception",
      "Suppresses an exception raised inside the with-block",
      "Runs __enter__ again",
      "Triggers SyntaxError"
    ],
    "answer": "Suppresses an exception raised inside the with-block",
    "hints": [
      "Returning False/None lets exceptions propagate normally.",
      "Returning truthy swallows the exception.",
      "Rule to apply: `__exit__` returning `True` signals Python to suppress the exception from the `with` block."
    ],
    "explanation": "`__exit__` returning `True` signals Python to suppress the exception from the `with` block.",
    "explanationHinglish": "Samajho: `__exit__` returning `True` signals Python to suppress the exception from the `with` block."
  },
  {
    "id": "py-exp-cm-003",
    "language": "python",
    "level": "expert",
    "topic": "context_managers",
    "type": "fill_blank",
    "title": "Context Manager Protocol",
    "prompt": "Complete the two dunder methods needed for a class-based context manager.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "class Timer:\n    def ___(self):\n        return self\n    def ___(self, exc_type, exc, tb):\n        return False",
    "tokens": [
      "__enter__",
      "__exit__",
      "__init__",
      "__del__"
    ],
    "answer": [
      "__enter__",
      "__exit__"
    ],
    "hints": [
      "Entry method runs at `with ...:`.",
      "Exit method takes `(self, exc_type, exc, tb)`.",
      "Rule to apply: The context manager protocol requires `__enter__` and `__exit__`."
    ],
    "explanation": "The context manager protocol requires `__enter__` and `__exit__`.",
    "explanationHinglish": "Samajho: The context manager protocol requires `__enter__` and `__exit__`."
  },
  {
    "id": "py-exp-cm-004",
    "language": "python",
    "level": "expert",
    "topic": "context_managers",
    "type": "write_code",
    "title": "Bracket Scope Context Manager",
    "prompt": "Write a context manager `wrap(label)` using `@contextmanager` so `with wrap(s): print('body')` prints `[s]`, `body`, `[/s]` on separate lines. Read s and run it.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "from contextlib import contextmanager\n# Implement wrap(label)\n",
    "solutionCode": "from contextlib import contextmanager\n@contextmanager\ndef wrap(label):\n    print(f'[{label}]')\n    try:\n        yield\n    finally:\n        print(f'[/{label}]')\n\ns = input().strip()\nwith wrap(s):\n    print('body')",
    "testCases": [
      {
        "input": "job\n",
        "expectedOutput": "[job]\nbody\n[/job]",
        "label": "Sample"
      }
    ],
    "hints": [
      "Print opening tag before yield.",
      "Wrap yield in try/finally so closing tag always prints.",
      "Rule to apply: Using `try/finally` around `yield` ensures cleanup runs even if the body fails."
    ],
    "explanation": "Using `try/finally` around `yield` ensures cleanup runs even if the body fails.",
    "explanationHinglish": "Samajho: Using `try/finally` around `yield` ensures cleanup run hota hai even if the body fails."
  },
  {
    "id": "py-exp-async-001",
    "language": "python",
    "level": "expert",
    "topic": "async",
    "type": "predict_output",
    "title": "Running a Coroutine",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "import asyncio\nasync def ping():\n    return 'pong'\nprint(asyncio.run(ping()))",
    "answer": "pong",
    "hints": [
      "Calling `ping()` returns a coroutine object.",
      "`asyncio.run()` executes it on an event loop.",
      "Rule to apply: `asyncio."
    ],
    "explanation": "`asyncio.run()` creates an event loop, runs the coroutine to completion, and returns its value.",
    "explanationHinglish": "Samajho: `asyncio.run()` banata hai an event loop, run hota hai the coroutine to completion, and return karta hai its value."
  },
  {
    "id": "py-exp-async-002",
    "language": "python",
    "level": "expert",
    "topic": "async",
    "type": "quiz",
    "title": "Concurrent Tasks",
    "prompt": "Which function runs multiple awaitables concurrently and collects their results?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "asyncio.chain()",
      "asyncio.gather()",
      "asyncio.sleep()",
      "asyncio.fork()"
    ],
    "answer": "asyncio.gather()",
    "hints": [
      "`await a; await b` runs sequentially.",
      "`gather(a, b)` schedules both concurrently.",
      "Rule to apply: `asyncio."
    ],
    "explanation": "`asyncio.gather()` schedules coroutines concurrently on the event loop.",
    "explanationHinglish": "Samajho: `asyncio.gather()` schedules coroutines concurrently on the event loop."
  },
  {
    "id": "py-exp-async-003",
    "language": "python",
    "level": "expert",
    "topic": "async",
    "type": "fill_blank",
    "title": "Await Inside Coroutine",
    "prompt": "Pause inside an `async def` without blocking the entire event loop.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "import asyncio\nasync def task():\n    ___ asyncio.sleep(0)\n    return 42",
    "tokens": [
      "await",
      "yield",
      "wait",
      "time.sleep"
    ],
    "answer": [
      "await"
    ],
    "hints": [
      "`time.sleep` blocks the whole thread!",
      "`await asyncio.sleep(...)` yields control back to the loop.",
      "Rule to apply: `await` suspends only the current coroutine while other tasks make progress."
    ],
    "explanation": "`await` suspends only the current coroutine while other tasks make progress.",
    "explanationHinglish": "Samajho: `await` suspends sirf the current coroutine jabki other tasks make progress."
  },
  {
    "id": "py-exp-async-004",
    "language": "python",
    "level": "expert",
    "topic": "async",
    "type": "write_code",
    "title": "Gather Sum",
    "prompt": "Read two ints a and b, run two async coroutines concurrently with `asyncio.gather` that return `a*2` and `b*2`, and print their sum.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "import asyncio\n# Run two async tasks with gather\n",
    "solutionCode": "import asyncio\nasync def dbl(x):\n    await asyncio.sleep(0)\n    return x * 2\n\nasync def main(a, b):\n    r1, r2 = await asyncio.gather(dbl(a), dbl(b))\n    print(r1 + r2)\n\na, b = map(int, input().split())\nasyncio.run(main(a, b))",
    "testCases": [
      {
        "input": "3 5\n",
        "expectedOutput": "16",
        "label": "Sample"
      }
    ],
    "hints": [
      "Define `async def dbl(x)` returning `x * 2`.",
      "Await `asyncio.gather(dbl(a), dbl(b))` inside `main`.",
      "Rule to apply: `asyncio."
    ],
    "explanation": "`asyncio.gather` returns a list of results in the order the coroutines were passed.",
    "explanationHinglish": "Samajho: `asyncio.gather` return karta hai a list of results in the order the coroutines were passed."
  },
  {
    "id": "py-exp-conc-001",
    "language": "python",
    "level": "expert",
    "topic": "concurrency",
    "type": "quiz",
    "title": "Threads vs Processes in Python",
    "prompt": "Due to CPython's GIL, which approach truly utilizes multiple CPU cores for heavy CPU-bound Python loops?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "options": [
      "threading.Thread",
      "multiprocessing.Process",
      "asyncio",
      "generators"
    ],
    "answer": "multiprocessing.Process",
    "hints": [
      "The GIL allows only one thread to run Python bytecode per process.",
      "Processes have separate Python interpreters and GILs.",
      "Rule to apply: Use `threading` or `asyncio` for I/O-bound tasks, and `multiprocessing` for CPU-bound Python work."
    ],
    "explanation": "Use `threading` or `asyncio` for I/O-bound tasks, and `multiprocessing` for CPU-bound Python work.",
    "explanationHinglish": "Samajho: Use `threading` or `asyncio` for I/O-bound tasks, and `multiprocessing` for CPU-bound Python work."
  },
  {
    "id": "py-exp-conc-002",
    "language": "python",
    "level": "expert",
    "topic": "concurrency",
    "type": "predict_output",
    "title": "ThreadPoolExecutor Map",
    "prompt": "What does this print?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    res = list(pool.map(lambda x: x + 1, [10, 20, 30]))\nprint(res)",
    "answer": "[11, 21, 31]",
    "hints": [
      "pool.map preserves input order just like built-in map().",
      "Adds 1 to each element.",
      "Rule to apply: `Executor."
    ],
    "explanation": "`Executor.map()` returns results in the original input order.",
    "explanationHinglish": "Samajho: `Executor.map()` return karta hai results in the original input order."
  },
  {
    "id": "py-exp-conc-003",
    "language": "python",
    "level": "expert",
    "topic": "concurrency",
    "type": "fill_blank",
    "title": "Protect Shared State",
    "prompt": "Use a Lock context manager to guard critical sections.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "import threading\nlock = threading.___()\ncount = 0\nwith lock:\n    count += 1",
    "tokens": [
      "Lock",
      "Mutex",
      "Guard",
      "Semaphore"
    ],
    "answer": [
      "Lock"
    ],
    "hints": [
      "Python's mutual exclusion primitive is called Lock.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "`with lock:` acquires and automatically releases a `threading.Lock`.",
    "explanationHinglish": "Samajho: `with lock:` acquires and automatically releases a `threading.Lock`."
  },
  {
    "id": "py-exp-conc-004",
    "language": "python",
    "level": "expert",
    "topic": "concurrency",
    "type": "write_code",
    "title": "Queue Worker Pipeline",
    "prompt": "Using `queue.Queue`, push space-separated ints from input, consume them all, and print their sum.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "import queue\n# Push ints into queue.Queue and sum by popping\n",
    "solutionCode": "import queue\nq = queue.Queue()\nfor x in map(int, input().split()):\n    q.put(x)\ntotal = 0\nwhile not q.empty():\n    total += q.get()\nprint(total)",
    "testCases": [
      {
        "input": "4 6 10\n",
        "expectedOutput": "20",
        "label": "Sample"
      }
    ],
    "hints": [
      "Put items with `q.put(x)`.",
      "Drain while `not q.empty()` with `q.get()`.",
      "Rule to apply: `queue."
    ],
    "explanation": "`queue.Queue` provides a thread-safe FIFO buffer for producer-consumer pipelines.",
    "explanationHinglish": "Samajho: `queue.Queue` provides a thread-safe FIFO buffer for producer-consumer pipelines."
  },
  {
    "id": "py-exp-meta-001",
    "language": "python",
    "level": "expert",
    "topic": "metaclasses",
    "type": "predict_output",
    "title": "Dynamic Class via type()",
    "prompt": "What does this print?",
    "difficulty": "hard",
    "status": "published",
    "order": 1,
    "code": "Hero = type('Hero', (), {'hp': 100})\nh = Hero()\nprint(h.hp)",
    "answer": "100",
    "hints": [
      "3-argument `type(name, bases, namespace)` creates a class dynamically.",
      "`Hero` gets class attribute `hp = 100`.",
      "Rule to apply: `type` is Python's default metaclass; calling `type(name, bases, dict)` constructs classes at runtime."
    ],
    "explanation": "`type` is Python's default metaclass; calling `type(name, bases, dict)` constructs classes at runtime.",
    "explanationHinglish": "Samajho: `type` is Python's default metaclass; calling `type(name, bases, dict)` constructs classes at runtime."
  },
  {
    "id": "py-exp-meta-002",
    "language": "python",
    "level": "expert",
    "topic": "metaclasses",
    "type": "quiz",
    "title": "Metaclass Hook",
    "prompt": "What is a metaclass in Python?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "A class that inherits from object",
      "A class whose instances are classes themselves",
      "A decorator for functions",
      "An abstract base class only"
    ],
    "answer": "A class whose instances are classes themselves",
    "hints": [
      "Just as classes build objects, metaclasses build classes.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Metaclasses intercept `class` creation (`__new__` / `__init__`) to customize or validate class definitions.",
    "explanationHinglish": "Samajho: Metaclasses intercept `class` creation (`__new__` / `__init__`) to customize or validate class definitions."
  },
  {
    "id": "py-exp-meta-003",
    "language": "python",
    "level": "expert",
    "topic": "metaclasses",
    "type": "fill_blank",
    "title": "Attach Metaclass",
    "prompt": "Attach `RegistryMeta` to class `Plugin`.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "class RegistryMeta(type):\n    pass\n\nclass Plugin(___=RegistryMeta):\n    pass",
    "tokens": [
      "metaclass",
      "meta",
      "extends",
      "parent"
    ],
    "answer": [
      "metaclass"
    ],
    "hints": [
      "Python 3 specifies metaclasses as a keyword argument in the class header.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Write `class Name(metaclass=MyMeta):` in Python 3.",
    "explanationHinglish": "Samajho: Write `class Name(metaclass=MyMeta):` in Python 3."
  },
  {
    "id": "py-exp-meta-004",
    "language": "python",
    "level": "expert",
    "topic": "metaclasses",
    "type": "write_code",
    "title": "Uppercase Attribute Enforcer",
    "prompt": "Write a metaclass `AutoTag` that adds `created_by = 'codequest'` to any class using it. Read a greeting string, attach a `Message` class, and print `f'{Message.created_by}:{s}'`.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Create metaclass AutoTag\n",
    "solutionCode": "class AutoTag(type):\n    def __new__(cls, name, bases, ns):\n        ns['created_by'] = 'codequest'\n        return super().__new__(cls, name, bases, ns)\n\nclass Message(metaclass=AutoTag):\n    pass\n\ns = input().strip()\nprint(f'{Message.created_by}:{s}')",
    "testCases": [
      {
        "input": "hi\n",
        "expectedOutput": "codequest:hi",
        "label": "Sample"
      }
    ],
    "hints": [
      "Override `__new__(cls, name, bases, ns)` on `AutoTag(type)`.",
      "Mutate `ns['created_by'] = 'codequest'` before calling `super().__new__`.",
      "Rule to apply: Modifying the namespace dict inside `Meta."
    ],
    "explanation": "Modifying the namespace dict inside `Meta.__new__` injects attributes at class creation time.",
    "explanationHinglish": "Samajho: Modifying the namespace dict ke andar `Meta.__new__` injects attributes at class creation time."
  },
  {
    "id": "py-exp-graphs-001",
    "language": "python",
    "level": "expert",
    "topic": "graphs",
    "type": "predict_output",
    "title": "BFS Traversal Order",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "from collections import deque\ng = {1: [2, 3], 2: [4], 3: [], 4: []}\nq, seen, order = deque([1]), {1}, []\nwhile q:\n    u = q.popleft()\n    order.append(u)\n    for v in g[u]:\n        if v not in seen:\n            seen.add(v); q.append(v)\nprint(order)",
    "answer": "[1, 2, 3, 4]",
    "hints": [
      "BFS uses a FIFO queue (deque).",
      "Neighbors of 1 (2, 3) are visited before 4.",
      "Rule to apply: Breadth-first search explores nodes layer by layer using a FIFO queue."
    ],
    "explanation": "Breadth-first search explores nodes layer by layer using a FIFO queue.",
    "explanationHinglish": "Samajho: Breadth-pehla search explores nodes layer by layer using a FIFO queue."
  },
  {
    "id": "py-exp-graphs-002",
    "language": "python",
    "level": "expert",
    "topic": "graphs",
    "type": "quiz",
    "title": "Dijkstra Restriction",
    "prompt": "When does Dijkstra's shortest-path algorithm fail to guarantee correct shortest paths?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "Sparse graphs",
      "Graphs with negative edge weights",
      "Undirected graphs",
      "Graphs with cycles of positive weights"
    ],
    "answer": "Graphs with negative edge weights",
    "hints": [
      "Dijkstra assumes once a node is popped with min distance, future paths cannot get shorter.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "Negative edge weights break Dijkstra's greedy assumption; use Bellman-Ford instead.",
    "explanationHinglish": "Samajho: Negative edge weights break Dijkstra's greedy assumption; use Bellman-Ford instead."
  },
  {
    "id": "py-exp-graphs-003",
    "language": "python",
    "level": "expert",
    "topic": "graphs",
    "type": "fill_blank",
    "title": "Cycle Detection Seen Set",
    "prompt": "Avoid infinite loops in cyclic graph DFS by skipping visited nodes.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "def dfs(u, g, seen):\n    seen.___(u)\n    for v in g[u]:\n        if v ___ in seen:\n            dfs(v, g, seen)",
    "tokens": [
      "add",
      "not",
      "append",
      "is"
    ],
    "answer": [
      "add",
      "not"
    ],
    "hints": [
      "`seen` is a set, so use `.add()`.",
      "Check `if v not in seen`.",
      "Rule to apply: Tracking visited nodes in a `set` ensures O(V + E) graph traversal even with cycles."
    ],
    "explanation": "Tracking visited nodes in a `set` ensures O(V + E) graph traversal even with cycles.",
    "explanationHinglish": "Samajho: Tracking visited nodes in a `set` ensures O(V + E) graph traversal even with cycles."
  },
  {
    "id": "py-exp-graphs-004",
    "language": "python",
    "level": "expert",
    "topic": "graphs",
    "type": "write_code",
    "title": "Shortest Unweighted Path",
    "prompt": "Read `n m` (nodes 1..n, m undirected edges), then m lines `u v`, then `src dst`. Print shortest edge distance from src to dst, or -1 if unreachable.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "from collections import deque\n# BFS shortest path\n",
    "solutionCode": "from collections import deque\nn, m = map(int, input().split())\ng = [[] for _ in range(n + 1)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    g[u].append(v); g[v].append(u)\nsrc, dst = map(int, input().split())\ndist = [-1] * (n + 1)\ndist[src] = 0\nq = deque([src])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)\nprint(dist[dst])",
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
      "Build adjacency list `g`.",
      "Initialize `dist = [-1] * (n + 1)` with `dist[src] = 0`.",
      "Run BFS with deque."
    ],
    "explanation": "BFS computes unweighted shortest paths in O(V + E) time.",
    "explanationHinglish": "Samajho: BFS computes unweighted shortest paths in O(V + E) time."
  },
  {
    "id": "py-exp-dp-001",
    "language": "python",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "predict_output",
    "title": "Climbing Stairs DP",
    "prompt": "What does this print?",
    "difficulty": "medium",
    "status": "published",
    "order": 1,
    "code": "dp = [1, 1, 0, 0, 0]\nfor i in range(2, 5):\n    dp[i] = dp[i - 1] + dp[i - 2]\nprint(dp[4])",
    "answer": "5",
    "hints": [
      "dp[0]=1, dp[1]=1.",
      "dp[2]=2, dp[3]=3, dp[4]=5.",
      "Rule to apply: Bottom-up tabulation reuses overlapping subproblems in O(N) time."
    ],
    "explanation": "Bottom-up tabulation reuses overlapping subproblems in O(N) time.",
    "explanationHinglish": "Samajho: Bottom-up tabulation reuses overlapping subproblems in O(N) time."
  },
  {
    "id": "py-exp-dp-002",
    "language": "python",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "quiz",
    "title": "Two Core DP Properties",
    "prompt": "Which two properties make a problem suited for Dynamic Programming?",
    "difficulty": "hard",
    "status": "published",
    "order": 2,
    "options": [
      "Sorted input & random pivots",
      "Overlapping subproblems & optimal substructure",
      "Recursion depth < 10 & O(1) space",
      "Prime sizes & hashing"
    ],
    "answer": "Overlapping subproblems & optimal substructure",
    "hints": [
      "Subproblems repeat (unlike pure divide-and-conquer).",
      "Global optimum builds from optimal sub-solutions.",
      "Rule to apply: DP pays off when subproblems overlap and optimal solutions compose recursively."
    ],
    "explanation": "DP pays off when subproblems overlap and optimal solutions compose recursively.",
    "explanationHinglish": "Samajho: DP pays off jab subproblems overlap and optimal solutions compose recursively."
  },
  {
    "id": "py-exp-dp-003",
    "language": "python",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "fill_blank",
    "title": "Memoization Decorator",
    "prompt": "Cache pure recursive function calls automatically using functools.",
    "difficulty": "hard",
    "status": "published",
    "order": 3,
    "code": "from functools import ___\n@lru_cache(maxsize=None)\ndef ways(n):\n    return 1 if n <= 1 else ways(n-1) + ways(n-2)",
    "tokens": [
      "lru_cache",
      "wraps",
      "reduce",
      "partial"
    ],
    "answer": [
      "lru_cache"
    ],
    "hints": [
      "`lru_cache` memoizes return values keyed by arguments.",
      "Trace each line carefully from top to bottom.",
      "Trace each line carefully from top to bottom."
    ],
    "explanation": "`@functools.lru_cache(None)` (or `@cache`) turns exponential recursion into linear memoized DP.",
    "explanationHinglish": "Samajho: `@functools.lru_cache(None)` (or `@cache`) turns exponential recursion into linear memoized DP."
  },
  {
    "id": "py-exp-dp-004",
    "language": "python",
    "level": "expert",
    "topic": "dynamic_programming",
    "type": "write_code",
    "title": "House Robber Max Sum",
    "prompt": "Read space-separated non-negative house values. Print the maximum sum you can take without picking two adjacent elements.",
    "difficulty": "hard",
    "status": "published",
    "order": 4,
    "starterCode": "# Max non-adjacent sum DP\n",
    "solutionCode": "nums = list(map(int, input().split()))\nprev2 = prev1 = 0\nfor x in nums:\n    prev2, prev1 = prev1, max(prev1, prev2 + x)\nprint(prev1)",
    "testCases": [
      {
        "input": "2 7 9 3 1\n",
        "expectedOutput": "12",
        "label": "Sample"
      },
      {
        "input": "5 1 1 5\n",
        "expectedOutput": "10",
        "hidden": true,
        "label": "Hidden 1"
      }
    ],
    "hints": [
      "At each house x, choose max(skip=prev1, take=prev2 + x).",
      "Space-optimize using two rolling variables.",
      "Rule to apply: Rolling `prev2, prev1` solves 1D non-adjacent DP in O(N) time and O(1) space."
    ],
    "explanation": "Rolling `prev2, prev1` solves 1D non-adjacent DP in O(N) time and O(1) space.",
    "explanationHinglish": "Samajho: Rolling `prev2, prev1` solves 1D non-adjacent DP in O(N) time and O(1) space."
  }
];
