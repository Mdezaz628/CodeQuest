import type { InterviewEvaluation, InterviewQuestion } from '../types';

/**
 * Evaluates a placement candidate's free-text interview reply against multi-concept weighted rubrics.
 * Returns marks out of 10, matched/missing concepts, verdict, and English + Hinglish coaching feedback.
 */
export function evaluateInterviewReply(
  question: InterviewQuestion,
  rawReply: string
): InterviewEvaluation {
  const reply = rawReply.toLowerCase().trim();
  const wordCount = reply ? reply.split(/\s+/).length : 0;

  if (!reply || wordCount < 3) {
    return {
      questionId: question.id,
      userReply: rawReply,
      marks: 0,
      maxMarks: question.maxMarks,
      verdict: 'Review Concept',
      matchedConcepts: [],
      missingConcepts: question.conceptGroups.map((g) => g.label),
      feedbackEnglish:
        'Reply is too brief to assess understanding. Try explaining the core mechanism, time/space complexity or trade-off, and one example.',
      feedbackHinglish:
        'Aapka jawab bahut chhota hai. Core concept, complexity ya trade-off, aur ek example clearly likhne ki koshish karein.',
      answeredAt: new Date().toISOString(),
    };
  }

  let totalWeight = 0;
  let earnedWeight = 0;
  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

  for (const group of question.conceptGroups) {
    totalWeight += group.weight;
    const hit = group.keywords.some((kw) => reply.includes(kw.toLowerCase()));
    if (hit) {
      earnedWeight += group.weight;
      matchedConcepts.push(group.label);
    } else {
      missingConcepts.push(group.label);
    }
  }

  // Compute proportional marks (0..maxMarks) with small structure clarity adjustment
  let rawScore = totalWeight > 0 ? (earnedWeight / totalWeight) * question.maxMarks : 0;
  if (wordCount >= 22 && matchedConcepts.length >= 2) {
    rawScore = Math.min(question.maxMarks, rawScore + 0.5);
  }
  if (wordCount < 10 && rawScore > 4) {
    rawScore -= 1;
  }

  const marks = Math.max(0, Math.min(question.maxMarks, Math.round(rawScore)));

  let verdict: InterviewEvaluation['verdict'] = 'Review Concept';
  if (marks >= 8) verdict = 'Strong Hire';
  else if (marks >= 6) verdict = 'Good — Add Depth';
  else if (marks >= 3) verdict = 'Needs Polish';

  const feedbackEnglish =
    missingConcepts.length === 0
      ? 'Strong, complete explanation! You covered every core mechanism and trade-off interviewers look for.'
      : matchedConcepts.length === 0
      ? `You missed the primary technical keywords interviewers expect here. Review: ${missingConcepts.join('; ')}.`
      : `Good start (${matchedConcepts.length}/${question.conceptGroups.length} key points covered). To score 10/10, explicitly add: ${missingConcepts.join('; ')}.`;

  const feedbackHinglish =
    missingConcepts.length === 0
      ? 'Bahut badhiya jawab! Aapne interviewer ke saare main points, trade-offs aur clarity cover kar liye.'
      : matchedConcepts.length === 0
      ? `Is answer me core technical points miss ho gaye. In topics ko zaroor cover karein: ${missingConcepts.join('; ')}.`
      : `Acchi koshish hai (${matchedConcepts.length}/${question.conceptGroups.length} points mile). 10/10 ke liye yeh points bhi add karein: ${missingConcepts.join('; ')}.`;

  return {
    questionId: question.id,
    userReply: rawReply,
    marks,
    maxMarks: question.maxMarks,
    verdict,
    matchedConcepts,
    missingConcepts,
    feedbackEnglish,
    feedbackHinglish,
    answeredAt: new Date().toISOString(),
  };
}
