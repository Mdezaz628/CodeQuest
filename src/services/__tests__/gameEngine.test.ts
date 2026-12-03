import { describe, expect, it } from 'vitest';
import { INITIAL_CHALLENGES } from '../../data/challenges';
import { CPP_CHALLENGES } from '../../data/cppChallenges';
import { CURRICULUM_TOPICS } from '../../data/curriculum';
import { EXTRA_CHALLENGES } from '../../data/extraChallenges';
import { INTERVIEW_BANK } from '../../data/interviewBank';
import { JAVA_CHALLENGES } from '../../data/javaChallenges';
import { PYTHON_CHALLENGES } from '../../data/pythonChallenges';
import { QUIZ_BANK } from '../../data/quizBank';
import { VERIFIED_CODING_TEMPLATES } from '../../data/topicExpansionSpecs';
import { enterWithEmailPassword } from '../authService';
import { runPythonLocalFallback } from '../codeRunner';
import { runCppLocalFallback } from '../cppLocalRunner';
import { runJavaLocalFallback } from '../javaLocalRunner';
import {
  QUIZ_QUESTIONS_PER_SET,
  TOTAL_QUIZ_SETS,
  buildQuizSetQuestions,
  buildTopicStatsMap,
  calculateStars,
  calculateXp,
  getTopicChallenges,
} from '../gameEngine';
import { evaluateInterviewReply } from '../interviewEvaluator';

describe('Expanded Problem Bank & Hinglish Support', () => {
  it('contains >= 160 verified challenges per topic across all 96 topics balanced across easy/medium/hard', () => {
    const published = INITIAL_CHALLENGES.filter((c) => c.status === 'published');
    expect(published.length).toBeGreaterThanOrEqual(CURRICULUM_TOPICS.length * 160);

    const seenIds = new Set<string>();
    for (const ch of INITIAL_CHALLENGES) {
      expect(seenIds.has(ch.id), `Duplicate ID: ${ch.id}`).toBe(false);
      seenIds.add(ch.id);
      expect(ch.hints.length, ch.id).toBe(3);
      expect(ch.explanation.trim().length, ch.id).toBeGreaterThan(0);
      expect(ch.explanationHinglish.trim().length, ch.id).toBeGreaterThan(0);
      if (ch.type === 'quiz' && typeof ch.answer === 'string') {
        expect(ch.options, ch.id).toContain(ch.answer);
      }
      if (ch.type === 'fill_blank' && Array.isArray(ch.answer)) {
        const blanks = (ch.code?.match(/___/g) || []).length;
        expect(blanks, ch.id).toBe(ch.answer.length);
        for (const a of ch.answer) {
          expect(ch.tokens, ch.id).toContain(a);
        }
      }
      if (ch.type === 'arrange_lines' && Array.isArray(ch.answer) && ch.lines) {
        expect([...ch.lines].sort(), ch.id).toEqual([...ch.answer].sort());
      }
    }

    for (const lang of ['python', 'cpp', 'java'] as const) {
      const statsMap = buildTopicStatsMap(published, lang, {});
      const langTopics = CURRICULUM_TOPICS.filter((t) => t.language === lang);
      for (const topic of langTopics) {
        const allInTopic = getTopicChallenges(published, lang, topic.level, topic.id, 'all');
        const easy = getTopicChallenges(published, lang, topic.level, topic.id, 'easy');
        const medium = getTopicChallenges(published, lang, topic.level, topic.id, 'medium');
        const hard = getTopicChallenges(published, lang, topic.level, topic.id, 'hard');
        expect(allInTopic.length, `${lang}:${topic.id}`).toBeGreaterThanOrEqual(160);
        expect(easy.length, `${lang}:${topic.id} easy`).toBeGreaterThanOrEqual(50);
        expect(medium.length, `${lang}:${topic.id} medium`).toBeGreaterThanOrEqual(50);
        expect(hard.length, `${lang}:${topic.id} hard`).toBeGreaterThanOrEqual(50);

        const st = statsMap[`${topic.level}:${topic.id}`];
        expect(st.total, `statsMap ${lang}:${topic.id}`).toBe(allInTopic.length);
      }
    }
  });

  it('verifies all generated Python, C++, and Java coding templates pass local CSP-safe runners cleanly', () => {
    for (const tpl of VERIFIED_CODING_TEMPLATES) {
      const pyRes = runPythonLocalFallback(tpl.solution.python, tpl.testCases);
      expect(pyRes.ok, `Python template failed: ${tpl.title} -> ${pyRes.stderr} | ${pyRes.stdout}`).toBe(true);

      const cppRes = runCppLocalFallback(tpl.solution.cpp, tpl.testCases);
      expect(cppRes.ok, `C++ template failed: ${tpl.title} -> ${cppRes.stderr}`).toBe(true);

      const javaRes = runJavaLocalFallback(tpl.solution.java, tpl.testCases);
      expect(javaRes.ok, `Java template failed: ${tpl.title} -> ${javaRes.stderr}`).toBe(true);
    }

    const curatedCode = [...PYTHON_CHALLENGES, ...CPP_CHALLENGES, ...JAVA_CHALLENGES, ...EXTRA_CHALLENGES].filter(
      (c) => (c.type === 'write_code' || c.type === 'bug_hunt') && c.solutionCode && c.testCases?.length
    );
    const failures: string[] = [];
    for (const ch of curatedCode) {
      const res =
        ch.language === 'python'
          ? runPythonLocalFallback(ch.solutionCode!, ch.testCases!)
          : ch.language === 'cpp'
          ? runCppLocalFallback(ch.solutionCode!, ch.testCases!)
          : runJavaLocalFallback(ch.solutionCode!, ch.testCases!);
      if (!res.ok) {
        failures.push(`${ch.language}:${ch.id} (${ch.title}) -> out='${res.stdout}' err='${res.stderr}'`);
      }
    }
    expect(failures, `Failed curated solutions:\n${failures.join('\n')}`).toEqual([]);
  });
});

describe('90-Set Unlimited Quiz Arena', () => {
  it('supports 90 sets of 30 randomized questions from all topics with Hinglish explanations', () => {
    expect(QUIZ_BANK.length).toBeGreaterThanOrEqual(500);
    expect(TOTAL_QUIZ_SETS).toBe(90);

    const set1 = buildQuizSetQuestions(QUIZ_BANK, 1, 0, QUIZ_QUESTIONS_PER_SET);
    const set2 = buildQuizSetQuestions(QUIZ_BANK, 2, 0, QUIZ_QUESTIONS_PER_SET);
    expect(set1.length).toBe(30);
    expect(set2.length).toBe(30);
    // Randomized sets should not be identical
    expect(set1.map((q) => q.id)).not.toEqual(set2.map((q) => q.id));

    for (const q of set1) {
      expect(q.explanationHinglish.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('Placement AI & ML Interview Evaluator', () => {
  it('awards high marks for strong multi-concept replies and low marks for weak/empty replies', () => {
    const biasVarQ = INTERVIEW_BANK.find((q) => q.id === 'int-aiml-01')!;
    expect(biasVarQ).toBeDefined();

    const strong = evaluateInterviewReply(
      biasVarQ,
      'High bias causes underfitting where both train error and validation error are high because the model is too simple; fix with more features and complex models. High variance causes overfitting where train error is low but validation gap is high; fix with more data, L1/L2 regularization, and dropout.'
    );
    expect(strong.marks).toBeGreaterThanOrEqual(8);
    expect(strong.verdict).toBe('Strong Hire');

    const weak = evaluateInterviewReply(biasVarQ, 'it is about machine learning');
    expect(weak.marks).toBeLessThanOrEqual(2);
    expect(weak.missingConcepts.length).toBeGreaterThan(0);
  });
});

describe('Direct Auth, Scoring & C++ Runner', () => {
  it('allows direct email+password entry without verification and enforces password match', async () => {
    // Mock localStorage in Node/Vitest if absent
    const mem: Record<string, string> = {};
    if (typeof globalThis.localStorage === 'undefined') {
      (globalThis as unknown as { localStorage: Storage }).localStorage = {
        getItem: (k: string) => mem[k] ?? null,
        setItem: (k: string, v: string) => { mem[k] = v; },
        removeItem: (k: string) => { delete mem[k]; },
        clear: () => {},
        key: () => null,
        length: 0,
      };
    }

    const r1 = await enterWithEmailPassword('ezaz@btech.edu', 'pass1234', 'Ezaz');
    expect(r1.ok).toBe(true);
    expect(r1.displayName).toBe('Ezaz');

    const badPass = await enterWithEmailPassword('ezaz@btech.edu', 'wrongpass');
    expect(badPass.ok).toBe(false);
  });

  it('computes stars, XP multipliers, blocks unsafe globals in sandbox, and runs C++ fallback', () => {
    expect(calculateStars(0, 0)).toBe(3);
    expect(calculateStars(1, 0)).toBe(2);
    expect(calculateXp('write_code', 'expert', false)).toBe(120);

    const blocked = runCppLocalFallback('window.location = "x";', []);
    expect(blocked.ok).toBe(false);
    expect(blocked.stderr).toContain('Security Sandbox');

    const res = runCppLocalFallback(
      '#include <iostream>\nusing namespace std;\nint main() { int n; cin>>n; cout<<"Score: "<<n; return 0; }',
      [{ input: '75\n', expectedOutput: 'Score: 75' }]
    );
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Score: 75');
  });

  it('supports Java curriculum, Java interview grading, and sandboxed Java runner', () => {
    const javaProblems = INITIAL_CHALLENGES.filter(
      (c) => c.language === 'java' && c.status === 'published'
    );
    expect(javaProblems.length).toBeGreaterThanOrEqual(330);

    const javaInterviewQ = INTERVIEW_BANK.find((q) => q.id === 'int-java-01')!;
    const evalRes = evaluateInterviewReply(
      javaInterviewQ,
      'HashMap uses key hashCode to pick a bucket index, handles collisions with a linked list that converts to a Red-Black tree in Java 8, and requires equal objects to share identical hashCode.'
    );
    expect(evalRes.marks).toBeGreaterThanOrEqual(8);

    const javaBlocked = runJavaLocalFallback('window.location="bad";', []);
    expect(javaBlocked.ok).toBe(false);

    const javaOk = runJavaLocalFallback(
      'import java.util.*; public class Main { public static void main(String[] args) { Scanner sc = new Scanner(System.in); int n = sc.nextInt(); System.out.println(n * 3); } }',
      [{ input: '7\n', expectedOutput: '21' }]
    );
    expect(javaOk.ok).toBe(true);
    expect(javaOk.stdout).toBe('21');
  });
});
