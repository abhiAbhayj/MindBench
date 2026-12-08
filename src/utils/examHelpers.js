import { CODING_PROBLEM_BANK } from '../data/codingProblemBank.js';
import { QUESTION_BANK } from '../data/questionBank.js';

const QUESTION_LOOKUP = Object.fromEntries(
  [...QUESTION_BANK, ...CODING_PROBLEM_BANK].map((q) => [q.id, q])
);

export function isQuestionAnswered(answerValue) {
  if (answerValue === undefined || answerValue === null) return false;
  if (typeof answerValue === 'object') {
    return Boolean(
      answerValue.hasEdited &&
        typeof answerValue.code === 'string' &&
        answerValue.code.trim().length > 0
    );
  }
  return true;
}

export function roundScore(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatScoreValue(value) {
  const rounded = roundScore(value);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

export function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationVerbose(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  if (mins === 0) return `${secs}s`;
  if (secs === 0) return `${mins}m`;
  return `${mins}m ${secs}s`;
}

export function formatDateTime(isoString) {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return 'Just now';
  }
}

export function generateAttemptId() {
  return `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function calculateExamResult({
  exam,
  answers,
  timeTakenSeconds,
  mode,
  submittedReason = 'manual',
}) {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let rawScore = 0;

  for (const question of exam.questions) {
    const selected = answers[question.id];
    const answered = isQuestionAnswered(selected);

    if (!answered) {
      unansweredCount += 1;
    } else if (question.type === 'coding-problem') {
      if (selected && typeof selected === 'object' && selected.passed) {
        correctCount += 1;
        rawScore += exam.marksPerQuestion;
      } else {
        incorrectCount += 1;
        rawScore -= exam.negativeMarks;
      }
    } else if (selected === question.correctOptionIndex) {
      correctCount += 1;
      rawScore += exam.marksPerQuestion;
    } else {
      incorrectCount += 1;
      rawScore -= exam.negativeMarks;
    }
  }

  const totalQuestions = exam.questions.length;
  const maxScore = roundScore(totalQuestions * exam.marksPerQuestion);
  const score = roundScore(rawScore);
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 1000) / 10 : 0;
  const attemptedCount = correctCount + incorrectCount;
  const accuracy =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 1000) / 10 : 0;

  return {
    id: generateAttemptId(),
    examId: exam.id,
    examTitle: exam.title,
    category: exam.category,
    categoryLabel: exam.categoryLabel,
    mode,
    submittedReason,
    completedAt: new Date().toISOString(),
    timeTakenSeconds: Math.max(0, Math.round(timeTakenSeconds)),
    marksPerQuestion: exam.marksPerQuestion,
    negativeMarks: exam.negativeMarks,
    questionIds: exam.questions.map((q) => q.id),
    questionsSnapshot: exam.questions,
    score,
    maxScore,
    percentage,
    accuracy,
    correctCount,
    incorrectCount,
    unansweredCount,
    totalQuestions,
    answers: { ...answers },
  };
}

export function buildQuestionReview(exam, attemptOrAnswers = {}) {
  const isAttemptObj =
    attemptOrAnswers &&
    typeof attemptOrAnswers === 'object' &&
    'answers' in attemptOrAnswers;

  const answers = isAttemptObj ? attemptOrAnswers.answers || {} : attemptOrAnswers;
  const marksPerQuestion =
    isAttemptObj && attemptOrAnswers.marksPerQuestion !== undefined
      ? attemptOrAnswers.marksPerQuestion
      : exam?.marksPerQuestion ?? 1;
  const negativeMarks =
    isAttemptObj && attemptOrAnswers.negativeMarks !== undefined
      ? attemptOrAnswers.negativeMarks
      : exam?.negativeMarks ?? 0;

  let questions = exam?.questions || [];
  if (
    isAttemptObj &&
    Array.isArray(attemptOrAnswers.questionsSnapshot) &&
    attemptOrAnswers.questionsSnapshot.length > 0
  ) {
    questions = attemptOrAnswers.questionsSnapshot;
  } else if (
    isAttemptObj &&
    Array.isArray(attemptOrAnswers.questionIds) &&
    attemptOrAnswers.questionIds.length > 0
  ) {
    const reconstructed = attemptOrAnswers.questionIds
      .map((id) => QUESTION_LOOKUP[id])
      .filter(Boolean);
    if (reconstructed.length > 0) {
      questions = reconstructed;
    }
  }

  return questions.map((question, index) => {
    const rawAnswer =
      answers[question.id] !== undefined && answers[question.id] !== null
        ? answers[question.id]
        : null;
    const isAnswered = isQuestionAnswered(rawAnswer);

    const isTypedCoding = question.type === 'coding-problem';
    const isCorrect = isTypedCoding
      ? isAnswered && Boolean(rawAnswer?.passed)
      : isAnswered && rawAnswer === question.correctOptionIndex;

    let status = 'unanswered';
    let marksAwarded = 0;

    if (isAnswered) {
      if (isCorrect) {
        status = 'correct';
        marksAwarded = marksPerQuestion;
      } else {
        status = 'incorrect';
        marksAwarded = -negativeMarks;
      }
    }

    return {
      index,
      question,
      selectedOptionIndex: isTypedCoding ? null : rawAnswer,
      typedAnswer: isTypedCoding ? rawAnswer : null,
      isAnswered,
      isCorrect,
      status,
      marksAwarded: roundScore(marksAwarded),
    };
  });
}

export function getQuestionStatus(questionId, answers, markedForReview) {
  const isAnswered = isQuestionAnswered(answers[questionId]);
  const isMarked = Boolean(markedForReview[questionId]);

  if (isAnswered && isMarked) return 'answered-marked';
  if (isMarked) return 'marked';
  if (isAnswered) return 'answered';
  return 'unanswered';
}

export function getPerformanceVerdict(percentage) {
  if (percentage >= 85) {
    return {
      label: 'Outstanding Mastery',
      description: 'Top-percentile accuracy and speed. Ready for exam day.',
      tone: 'emerald',
    };
  }
  if (percentage >= 65) {
    return {
      label: 'Strong Performance',
      description: 'Solid command of core concepts. Polish minor edge cases.',
      tone: 'indigo',
    };
  }
  if (percentage >= 40) {
    return {
      label: 'Building Momentum',
      description: 'Review the step-by-step shortcuts below and retake to boost speed.',
      tone: 'amber',
    };
  }
  return {
    label: 'Needs Focused Review',
    description: 'Try Practice Mode with hints enabled to master the underlying patterns.',
    tone: 'rose',
  };
}

export function getDifficultyBadgeClasses(difficulty) {
  switch (difficulty) {
    case 'Easy':
      return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/25';
    case 'Medium':
      return 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25';
    case 'Hard':
      return 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/25';
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
}

export function getCategoryBadgeClasses(category) {
  switch (category) {
    case 'govt':
      return 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/20 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/25';
    case 'placement':
      return 'bg-violet-50 text-violet-700 ring-1 ring-violet-600/20 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/25';
    case 'aptitude':
      return 'bg-teal-50 text-teal-700 ring-1 ring-teal-600/20 dark:bg-teal-500/10 dark:text-teal-300 dark:ring-teal-400/25';
    case 'coding':
      return 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-400/25';
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
}
