import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  SlidersHorizontal,
  Target,
  XCircle,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import SolutionReviewCard from '../components/SolutionReviewCard';
import { useExams } from '../context/useExams';
import {
  buildQuestionReview,
  formatDateTime,
  formatDurationVerbose,
  formatScoreValue,
  getCategoryBadgeClasses,
  getPerformanceVerdict,
} from '../utils/examHelpers';

export default function ResultsPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { getAttemptById, getExamById } = useExams();
  const [filterStatus, setFilterStatus] = useState('all');

  const attempt = getAttemptById(attemptId);
  const exam = attempt ? getExamById(attempt.examId) : null;

  const reviewItems = useMemo(() => {
    if (!attempt) return [];
    return buildQuestionReview(exam, attempt);
  }, [exam, attempt]);

  const filteredItems = useMemo(() => {
    if (filterStatus === 'all') return reviewItems;
    return reviewItems.filter((item) => item.status === filterStatus);
  }, [reviewItems, filterStatus]);

  if (!attempt) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Result Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            This attempt record could not be found in your browser history.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </main>
      </div>
    );
  }

  const verdict = getPerformanceVerdict(attempt.percentage);
  const totalQ = attempt.totalQuestions || 1;
  const correctPctWidth = (attempt.correctCount / totalQ) * 100;
  const incorrectPctWidth = (attempt.incorrectCount / totalQ) * 100;
  const unansweredPctWidth = (attempt.unansweredCount / totalQ) * 100;

  const handleRetakeExam = () => {
    if (!exam) return;
    navigate(`/exam/${exam.id}/session?mode=${attempt.mode}`, {
      state: { sessionKey: Date.now() },
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        {attempt.submittedReason === 'timeout' && (
          <div className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              Time expired! Your exam was automatically submitted when the countdown hit
              00:00.
            </span>
          </div>
        )}

        {/* Scorecard Hero */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getCategoryBadgeClasses(
                    attempt.category
                  )}`}
                >
                  {attempt.categoryLabel}
                </span>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    attempt.mode === 'timed'
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                      : 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300'
                  }`}
                >
                  {attempt.mode === 'timed' ? 'Timed Exam' : 'Practice Mode'}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {formatDateTime(attempt.completedAt)}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {attempt.examTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {verdict.label}:
                </span>{' '}
                {verdict.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {exam && (
                <>
                  <button
                    type="button"
                    onClick={handleRetakeExam}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Retake Exam</span>
                  </button>

                  <Link
                    to={`/exam/${exam.id}/instructions`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Change Mode</span>
                  </Link>
                </>
              )}

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Dashboard</span>
              </Link>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Award className="h-4 w-4 text-indigo-500" />
                <span>Total Score</span>
              </div>
              <p className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {formatScoreValue(attempt.score)}
                <span className="text-sm font-semibold text-slate-400">
                  {' '}
                  / {attempt.maxScore}
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Target className="h-4 w-4 text-emerald-500" />
                <span>Percentage</span>
              </div>
              <p className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {attempt.percentage}%
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-sky-500" />
                <span>Accuracy Rate</span>
              </div>
              <p className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {attempt.accuracy}%
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Clock className="h-4 w-4 text-amber-500" />
                <span>Time Taken</span>
              </div>
              <p className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {formatDurationVerbose(attempt.timeTakenSeconds)}
              </p>
            </div>
          </div>

          {/* Correct / Incorrect / Unanswered Breakdown */}
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-300">
                Question Breakdown ({attempt.totalQuestions} Questions)
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Correct: {attempt.correctCount}
                </span>
                <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                  <XCircle className="h-3.5 w-3.5" />
                  Incorrect: {attempt.incorrectCount}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <MinusCircle className="h-3.5 w-3.5" />
                  Unanswered: {attempt.unansweredCount}
                </span>
              </div>
            </div>

            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              {correctPctWidth > 0 && (
                <div
                  className="bg-emerald-500 transition-all"
                  style={{ width: `${correctPctWidth}%` }}
                  title={`Correct: ${attempt.correctCount}`}
                />
              )}
              {incorrectPctWidth > 0 && (
                <div
                  className="bg-rose-500 transition-all"
                  style={{ width: `${incorrectPctWidth}%` }}
                  title={`Incorrect: ${attempt.incorrectCount}`}
                />
              )}
              {unansweredPctWidth > 0 && (
                <div
                  className="bg-slate-400/70 transition-all dark:bg-slate-600"
                  style={{ width: `${unansweredPctWidth}%` }}
                  title={`Unanswered: ${attempt.unansweredCount}`}
                />
              )}
            </div>
          </div>
        </section>

        {/* Full Solution Review Section */}
        <section className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Full Solution Review
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Compare your answers with numbered solutions and time-saving shortcuts
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter solutions">
              {[
                { id: 'all', label: `All (${reviewItems.length})` },
                { id: 'correct', label: `Correct (${attempt.correctCount})` },
                { id: 'incorrect', label: `Incorrect (${attempt.incorrectCount})` },
                { id: 'unanswered', label: `Unanswered (${attempt.unansweredCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filterStatus === tab.id}
                  onClick={() => setFilterStatus(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    filterStatus === tab.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-5">
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  No questions match the selected filter.
                </p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <SolutionReviewCard key={item.question.id} item={item} />
              ))
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
