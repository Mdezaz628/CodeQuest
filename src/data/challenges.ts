import type { Challenge } from '../types';
import { expandTopicChallengeBank } from './topicBankExpander';
import { PYTHON_CHALLENGES } from './pythonChallenges';
import { CPP_CHALLENGES } from './cppChallenges';
import { JAVA_CHALLENGES } from './javaChallenges';
import { EXTRA_CHALLENGES } from './extraChallenges';

export const EDITORIAL_SAMPLES: Challenge[] = [
  {
    id: 'py-review-loops-901',
    language: 'python',
    level: 'basic',
    topic: 'loops',
    type: 'predict_output',
    title: 'Zip Two Lists',
    prompt: 'What does this print?',
    difficulty: 'easy',
    status: 'review',
    order: 11,
    code: "for a, b in zip([1, 2], ['x', 'y']):\n    print(a, b)",
    answer: '1 x\n2 y',
    hints: [
      'zip pairs elements at matching positions.',
      'First iteration gets 1 and x.',
      'Second iteration gets 2 and y.',
    ],
    explanation: 'zip() pairs items from both lists until the shorter iterable ends.',
    explanationHinglish: 'zip() dono lists ke matching index wale items ko pair banata hai jab tak chhoti list khatam na ho.',
  },
  {
    id: 'cpp-draft-vectors-902',
    language: 'cpp',
    level: 'intermediate',
    topic: 'vectors',
    type: 'quiz',
    title: 'Vector Clear vs Shrink',
    prompt: 'After calling `v.clear()` on a `std::vector<int>` of capacity 100, what happens to `v.capacity()`?',
    difficulty: 'medium',
    status: 'draft',
    order: 11,
    options: [
      'Drops to 0 immediately',
      'Stays 100 (memory remains reserved; size becomes 0)',
      'Doubles to 200',
      'Deallocates half',
    ],
    answer: 'Stays 100 (memory remains reserved; size becomes 0)',
    hints: [
      'clear() destroys elements and resets size() to 0.',
      'C++ avoids freeing capacity unnecessarily so refills stay fast.',
      'Call shrink_to_fit() if you truly want to release capacity.',
    ],
    explanation: '`v.clear()` resets `.size()` to 0 while keeping allocated buffer capacity intact.',
    explanationHinglish: 'v.clear() sirf elements hata kar size() ko 0 karta hai, lekin memory capacity 100 hi reserved rehti hai.',
  },
];

const BASE_CHALLENGES: Challenge[] = [
  ...PYTHON_CHALLENGES,
  ...CPP_CHALLENGES,
  ...JAVA_CHALLENGES,
  ...EXTRA_CHALLENGES,
  ...EDITORIAL_SAMPLES,
];

export const INITIAL_CHALLENGES: Challenge[] = expandTopicChallengeBank(BASE_CHALLENGES);
