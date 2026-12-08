import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  LayoutGrid,
  LogOut,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import ExamLogo from '../components/ExamLogo';
import QuestionPalette from '../components/QuestionPalette';
import QuestionView from '../components/QuestionView';
import ThemeToggle from '../components/ThemeToggle';
import { useExams } from '../context/useExams';
import { evaluateTypedQuestionAnswer } from '../utils/codeRunner';
import { instantiateRandomizedQuestions } from '../utils/examGenerator';
import {
  calculateExamResult,
  formatTime,
  getQuestionStatus,
  isQuestionAnswered,
} from '../utils/examHelpers';
import {
  clearActiveSession,
  loadActiveSession,
  saveActiveSession,
} from '../utils/storage';

function resolveInitialSession(exam, mode, incomingKey, seenIds) {
  if (!exam) {
    return {
      sessionKey: incomingKey || 'empty',
      questions: [],
      currentIndex: 0,
      answers: {},
      markedForReview: {},
      revealedHints: {},
      revealedSolutions: {},
      secondsLeft: 0,
      elapsedSeconds: 0,
    };
  }

  const stored = loadActiveSession(exam.id, mode);
  if (stored && (!incomingKey || stored.sessionKey === incomingKey)) {
    return {
      sessionKey: stored.sessionKey,
      questions: stored.questions,
      currentIndex: Math.min(stored.currentIndex || 0, stored.questions.length - 1),
      answers: stored.answers || {},
      markedForReview: stored.markedForReview || {},
      revealedHints: stored.revealedHints || {},
      revealedSolutions: stored.revealedSolutions || {},
      secondsLeft:
        typeof stored.secondsLeft === 'number'
          ? stored.secondsLeft
          : exam.timeLimitMinutes * 60,
      elapsedSeconds:
        typeof stored.elapsedSeconds === 'number' ? stored.elapsedSeconds : 0,
    };
  }

  const freshQuestions = instantiateRandomizedQuestions(exam, {
    targetCount: exam.questionCount || exam.questions?.length || 15,
    excludeIds: seenIds,
  });
  const newKey = incomingKey || `auto_${Date.now()}`;
  const freshState = {
    examId: exam.id,
    mode,
    sessionKey: newKey,
    questions: freshQuestions,
    currentIndex: 0,
    answers: {},
    markedForReview: {},
    revealedHints: {},
    revealedSolutions: {},
    secondsLeft: exam.timeLimitMinutes * 60,
    elapsedSeconds: 0,
  };
  saveActiveSession(freshState);
  return freshState;
}

export default function ExamSessionPage() {
  const { examId } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { getExamById, getSeenQuestionIdsForExam, recordAttempt } = useExams();

  // Memoize base exam lookup cleanly
  const exam = useMemo(() => getExamById(examId), [getExamById, examId]);
  const mode = searchParams.get('mode') === 'practice' ? 'practice' : 'timed';
  const incomingKey = location.state?.sessionKey || null;

  const initialSession = useMemo(
    () =>
      resolveInitialSession(
        exam,
        mode,
        incomingKey,
        exam ? getSeenQuestionIdsForExam(exam.id) : []
      ),
    // Only recompute synchronously when route identity explicitly changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [examId, mode, incomingKey]
  );

  const [sessionKey, setSessionKey] = useState(initialSession.sessionKey);
  const [activeQuestions, setActiveQuestions] = useState(initialSession.questions);
  const [currentIndex, setCurrentIndex] = useState(initialSession.currentIndex);
  const [answers, setAnswers] = useState(initialSession.answers);
  const [markedForReview, setMarkedForReview] = useState(initialSession.markedForReview);
  const [revealedHints, setRevealedHints] = useState(initialSession.revealedHints);
  const [revealedSolutions, setRevealedSolutions] = useState(
    initialSession.revealedSolutions
  );
  const [secondsLeft, setSecondsLeft] = useState(initialSession.secondsLeft);
  const [elapsedSeconds, setElapsedSeconds] = useState(initialSession.elapsedSeconds);
  const [restartCount, setRestartCount] = useState(0);

  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'restart' | 'quit' | 'submit' | null

  const hasSubmittedRef = useRef(false);
  const answersRef = useRef(answers);
  const elapsedRef = useRef(elapsedSeconds);
  const activeQuestionsRef = useRef(activeQuestions);
  const mountedSignatureRef = useRef(`${examId}|${mode}|${incomingKey || 'auto'}`);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    elapsedRef.current = elapsedSeconds;
  }, [elapsedSeconds]);

  useEffect(() => {
    activeQuestionsRef.current = activeQuestions;
  }, [activeQuestions]);

  // Sync state if route params / retake sessionKey changes while component stays mounted
  useEffect(() => {
    const nextSignature = `${examId}|${mode}|${incomingKey || 'auto'}`;
    if (mountedSignatureRef.current === nextSignature) return;
    mountedSignatureRef.current = nextSignature;

    const next = resolveInitialSession(
      exam,
      mode,
      incomingKey,
      exam ? getSeenQuestionIdsForExam(exam.id) : []
    );
    setSessionKey(next.sessionKey);
    setActiveQuestions(next.questions);
    activeQuestionsRef.current = next.questions;
    setCurrentIndex(next.currentIndex);
    setAnswers(next.answers);
    answersRef.current = next.answers;
    setMarkedForReview(next.markedForReview);
    setRevealedHints(next.revealedHints);
    setRevealedSolutions(next.revealedSolutions);
    setSecondsLeft(next.secondsLeft);
    setElapsedSeconds(next.elapsedSeconds);
    elapsedRef.current = next.elapsedSeconds;
    setActiveModal(null);
    setIsPaletteOpen(false);
    hasSubmittedRef.current = false;
  }, [exam, examId, mode, incomingKey, getSeenQuestionIdsForExam]);

  // Persist active exam session continuously to sessionStorage so progress & timer never reset
  useEffect(() => {
    if (!exam || activeQuestions.length === 0 || hasSubmittedRef.current) return;
    saveActiveSession({
      examId: exam.id,
      mode,
      sessionKey,
      questions: activeQuestions,
      currentIndex,
      answers,
      markedForReview,
      revealedHints,
      revealedSolutions,
      secondsLeft,
      elapsedSeconds,
    });
  }, [
    exam,
    mode,
    sessionKey,
    activeQuestions,
    currentIndex,
    answers,
    markedForReview,
    revealedHints,
    revealedSolutions,
    secondsLeft,
    elapsedSeconds,
  ]);

  const finalizeAndSubmit = useCallback(
    async (reason = 'manual') => {
      if (!exam || hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;
      clearActiveSession(exam.id, mode);

      const timeTaken =
        reason === 'timeout'
          ? exam.timeLimitMinutes * 60
          : elapsedRef.current;

      const finalAnswers = { ...answersRef.current };
      const questionsList = activeQuestionsRef.current || [];

      for (const q of questionsList) {
        if (q.type === 'coding-problem') {
          const ans = finalAnswers[q.id];
          if (ans && typeof ans === 'object' && ans.hasEdited && !ans.evaluated) {
            const report = await evaluateTypedQuestionAnswer(q, ans);
            finalAnswers[q.id] = {
              ...ans,
              evaluated: true,
              passed: Boolean(report.passed),
              passedCount: report.passedCount,
              totalCount: report.totalCount,
              evaluationSummary: report.summary,
            };
          }
        }
      }

      const attempt = calculateExamResult({
        exam: { ...exam, questions: questionsList },
        answers: finalAnswers,
        timeTakenSeconds: timeTaken,
        mode,
        submittedReason: reason,
      });

      recordAttempt(attempt);
      navigate(`/results/${attempt.id}`, { replace: true });
    },
    [exam, mode, navigate, recordAttempt]
  );

  // Live Timer Effect (independent of exam object reference identity)
  useEffect(() => {
    if (!exam) return undefined;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'timed') {
        setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);

    return () => window.clearInterval(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examId, mode, sessionKey, restartCount, Boolean(exam)]);

  // Auto-submit at 00:00 in Timed Mode
  useEffect(() => {
    if (exam && mode === 'timed' && secondsLeft === 0 && !hasSubmittedRef.current) {
      finalizeAndSubmit('timeout');
    }
  }, [exam, mode, secondsLeft, finalizeAndSubmit]);

  if (!exam || activeQuestions.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Exam Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          We could not find the exam you tried to launch.
        </p>
        <Link
          to="/"
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, activeQuestions.length - 1);
  const currentQuestion = activeQuestions[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === activeQuestions.length - 1;
  const isLowTime = mode === 'timed' && secondsLeft < 120;

  let summaryAnswered = 0;
  let summaryMarked = 0;
  let summaryUnanswered = 0;

  activeQuestions.forEach((q) => {
    const status = getQuestionStatus(q.id, answers, markedForReview);
    if (status === 'answered') summaryAnswered += 1;
    else if (status === 'marked') summaryMarked += 1;
    else if (status === 'answered-marked') {
      summaryAnswered += 1;
      summaryMarked += 1;
    } else summaryUnanswered += 1;
  });

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleClearResponse = () => {
    setAnswers((prev) => {
      const updated = { ...prev };
      delete updated[currentQuestion.id];
      return updated;
    });
  };

  const handleToggleMarkForReview = () => {
    setMarkedForReview((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleToggleHint = () => {
    setRevealedHints((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleToggleSolution = () => {
    setRevealedSolutions((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleRestartConfirm = () => {
    const prevIds = activeQuestions.map((q) => q.id);
    const freshQuestions = instantiateRandomizedQuestions(exam, {
      targetCount: activeQuestions.length,
      excludeIds: prevIds,
    });
    const newDuration = exam.timeLimitMinutes * 60;

    setActiveQuestions(freshQuestions);
    activeQuestionsRef.current = freshQuestions;
    setCurrentIndex(0);
    setAnswers({});
    setMarkedForReview({});
    setRevealedHints({});
    setRevealedSolutions({});
    setSecondsLeft(newDuration);
    setElapsedSeconds(0);
    answersRef.current = {};
    elapsedRef.current = 0;
    hasSubmittedRef.current = false;
    setRestartCount((c) => c + 1);
    setActiveModal(null);

    saveActiveSession({
      examId: exam.id,
      mode,
      sessionKey,
      questions: freshQuestions,
      currentIndex: 0,
      answers: {},
      markedForReview: {},
      revealedHints: {},
      revealedSolutions: {},
      secondsLeft: newDuration,
      elapsedSeconds: 0,
    });
  };

  const handleQuitConfirm = () => {
    clearActiveSession(exam.id, mode);
    setActiveModal(null);
    navigate('/');
  };

  const hasSelectedOption = isQuestionAnswered(answers[currentQuestion.id]);
  const isCurrentMarked = Boolean(markedForReview[currentQuestion.id]);

  const goToQuestion = (nextIdx) => {
    const bounded = Math.max(0, Math.min(activeQuestions.length - 1, nextIdx));
    setCurrentIndex(bounded);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollPageBy = (delta) => {
    window.scrollBy({ top: delta, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      {/* Focused Active Exam Header Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex w-full max-w-[1640px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-w-[180px] flex-1 items-center gap-3">
            <ExamLogo exam={exam} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                    mode === 'timed'
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                      : 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300'
                  }`}
                >
                  {mode === 'timed' ? 'Timed Exam' : 'Practice Mode'}
                </span>
                <span className="hidden text-xs text-slate-400 dark:text-slate-500 sm:inline">
                  {exam.categoryLabel}
                </span>
              </div>
              <h1 className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {exam.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Timer / Practice Clock */}
            {mode === 'timed' ? (
              <div
                aria-live="polite"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-colors ${
                  isLowTime
                    ? 'animate-pulse border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300'
                    : 'border-slate-200 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {isLowTime ? (
                  <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                ) : (
                  <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                )}
                <span>{formatTime(secondsLeft)}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">No Time Limit ·</span>
                <span className="font-mono tabular-nums">{formatTime(elapsedSeconds)}</span>
              </div>
            )}

            {/* Restart Exam Button */}
            <button
              type="button"
              onClick={() => setActiveModal('restart')}
              title="Restart Exam with Fresh Questions"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-500/40 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden md:inline">Restart</span>
            </button>

            {/* Quit Exam Button */}
            <button
              type="button"
              onClick={() => setActiveModal('quit')}
              title="Quit Exam"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden md:inline">Quit</span>
            </button>

            <ThemeToggle compact />

            {/* Mobile Question Palette Toggle */}
            <button
              type="button"
              onClick={() => setIsPaletteOpen(true)}
              aria-label="Open question palette"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
              <span>
                {safeIndex + 1}/{activeQuestions.length}
              </span>
            </button>
          </div>
        </div>

        {/* Subtle Progress Bar */}
        <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-500"
            style={{
              width: `${((safeIndex + 1) / activeQuestions.length) * 100}%`,
            }}
          />
        </div>
      </header>

      {/* Main Workspace: Wide Laptop/Desktop Question Area + Palette Sidebar */}
      <main className="mx-auto flex w-full max-w-[1640px] flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-7 lg:px-8 xl:px-10">
        <div className="min-w-0 flex-1 space-y-5">
          <QuestionView
            question={currentQuestion}
            questionNumber={safeIndex + 1}
            totalQuestions={activeQuestions.length}
            selectedOptionIndex={answers[currentQuestion.id] ?? null}
            isMarked={isCurrentMarked}
            marksPerQuestion={exam.marksPerQuestion}
            negativeMarks={exam.negativeMarks}
            mode={mode}
            isHintVisible={Boolean(revealedHints[currentQuestion.id])}
            isSolutionVisible={Boolean(revealedSolutions[currentQuestion.id])}
            onSelectOption={handleSelectOption}
            onToggleHint={handleToggleHint}
            onToggleSolution={handleToggleSolution}
          />

          {/* Responsive Footer Controls Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                disabled={isFirst}
                onClick={() => goToQuestion(safeIndex - 1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:text-sm"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={isLast}
                onClick={() => goToQuestion(safeIndex + 1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 sm:hidden"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                disabled={!hasSelectedOption}
                onClick={handleClearResponse}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-300 sm:px-3.5 sm:text-sm"
              >
                <Eraser className="h-4 w-4" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMarkForReview}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                  isCurrentMarked
                    ? 'border-purple-400 bg-purple-50 text-purple-800 dark:border-purple-500/50 dark:bg-purple-500/15 dark:text-purple-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50/70 hover:text-purple-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-purple-500/40 dark:hover:bg-purple-500/10 dark:hover:text-purple-300'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isCurrentMarked ? 'fill-current' : ''}`}
                />
                <span>{isCurrentMarked ? 'Marked' : 'Mark Review'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
              {/* Inline Quick Scroll Up/Down controls */}
              <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollPageBy(-400)}
                  title="Scroll up"
                  aria-label="Scroll page up"
                  className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPageBy(400)}
                  title="Scroll down"
                  aria-label="Scroll page down"
                  className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isLast}
                onClick={() => goToQuestion(safeIndex + 1)}
                className="hidden items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 sm:inline-flex"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('submit')}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Submit Exam</span>
              </button>
            </div>
          </div>
        </div>

        {/* Question Navigation Palette Sidebar */}
        <QuestionPalette
          questions={activeQuestions}
          currentIndex={safeIndex}
          answers={answers}
          markedForReview={markedForReview}
          onSelectQuestion={goToQuestion}
          onOpenSubmitModal={() => setActiveModal('submit')}
          isMobileOpen={isPaletteOpen}
          onCloseMobile={() => setIsPaletteOpen(false)}
        />
      </main>

      {/* Floating Page Scroll Up / Down Pill for Wide Laptop/Desktop Screens */}
      <div className="fixed bottom-5 left-5 z-20 hidden items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 p-1.5 shadow-lg backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 lg:flex">
        <button
          type="button"
          onClick={() => scrollPageBy(-420)}
          title="Scroll page up"
          aria-label="Scroll up"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Up</span>
        </button>
        <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
        <button
          type="button"
          onClick={() => scrollPageBy(420)}
          title="Scroll page down"
          aria-label="Scroll down"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
        >
          <ArrowDown className="h-3.5 w-3.5" />
          <span>Down</span>
        </button>
      </div>

      {/* Restart Exam Confirmation Modal */}
      <ConfirmModal
        isOpen={activeModal === 'restart'}
        title="Restart with fresh questions?"
        description="Your current answers, review flags, and timer will be reset, and a freshly randomized set of questions will be loaded from Question 1."
        confirmText="Restart Exam"
        cancelText="Continue Test"
        variant="warning"
        onConfirm={handleRestartConfirm}
        onCancel={() => setActiveModal(null)}
      />

      {/* Quit Exam Confirmation Modal */}
      <ConfirmModal
        isOpen={activeModal === 'quit'}
        title="Quit exam and return to dashboard?"
        description="Your progress in this active attempt will not be saved or scored if you leave now."
        confirmText="Quit Exam"
        cancelText="Stay in Exam"
        variant="danger"
        onConfirm={handleQuitConfirm}
        onCancel={() => setActiveModal(null)}
      />

      {/* Submit Exam Summary Modal */}
      <ConfirmModal
        isOpen={activeModal === 'submit'}
        title="Submit your exam?"
        description="Once submitted, your attempt will be graded and saved to your history with full step-by-step solutions."
        confirmText="Submit Now"
        cancelText="Review Answers"
        variant="primary"
        onConfirm={() => {
          setActiveModal(null);
          finalizeAndSubmit('manual');
        }}
        onCancel={() => setActiveModal(null)}
      >
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950">
          <div>
            <p className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {summaryAnswered}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Answered
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-bold text-purple-600 dark:text-purple-400">
              {summaryMarked}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Marked
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-bold text-slate-600 dark:text-slate-300">
              {summaryUnanswered}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Unanswered
            </p>
          </div>
        </div>
      </ConfirmModal>
    </div>
  );
}
