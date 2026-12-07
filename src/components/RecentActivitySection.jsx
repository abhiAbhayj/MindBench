import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  History,
  RotateCcw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useExams } from '../context/useExams';
import {
  formatDateTime,
  formatDurationVerbose,
  formatScoreValue,
  getCategoryBadgeClasses,
} from '../utils/examHelpers';
import ConfirmModal from './ConfirmModal';

export default function RecentActivitySection() {
  const { attempts, clearHistory, getExamById } = useExams();
  const [showClearModal, setShowClearModal] = useState(false);

  const personalBests = useMemo(() => {
    const byExam = new Map();
    for (const attempt of attempts) {
      const existing = byExam.get(attempt.examId);
      if (!existing || attempt.percentage > existing.percentage) {
        byExam.set(attempt.examId, attempt);
      }
    }
    return Array.from(byExam.values()).slice(0, 6);
  }, [attempts]);

  return (
    <section
      id="recent-activity"
      className="mt-12 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Activity &amp; Best Scores
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All completed sessions are saved locally in your browser
            </p>
          </div>
        </div>

        {attempts.length > 0 && (
          <button
            type="button"
            onClick={() => setShowClearModal(true)}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-400 sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {attempts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
            No exam attempts recorded yet
          </h3>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Search any company or government exam above and complete an attempt to track
            your scores, accuracy percentage, time taken, and step-by-step solutions here.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          {/* Recent Attempts List */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Latest Attempts ({attempts.length})
            </h3>
            <div className="space-y-2.5">
              {attempts.slice(0, 6).map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-indigo-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-500/30 dark:hover:bg-slate-950 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${getCategoryBadgeClasses(
                          attempt.category
                        )}`}
                      >
                        {attempt.categoryLabel}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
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

                    <p className="mt-1.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                      {attempt.examTitle}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Score: {formatScoreValue(attempt.score)}/{attempt.maxScore} (
                        {attempt.percentage}%)
                      </span>
                      <span>Accuracy: {attempt.accuracy}%</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDurationVerbose(attempt.timeTakenSeconds)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      to={`/results/${attempt.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 ring-1 ring-slate-200 transition-colors hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-400 dark:ring-slate-700 dark:hover:bg-slate-700"
                    >
                      <span>Solutions</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {getExamById(attempt.examId) && (
                      <Link
                        to={`/exam/${attempt.examId}/instructions?mode=${attempt.mode}`}
                        title="Retake with fresh randomized questions"
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Retake</span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Best Leaderboard */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Personal Bests
            </h3>
            <div className="space-y-2.5">
              {personalBests.map((best) => (
                <div
                  key={best.examId}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold leading-snug text-slate-800 dark:text-slate-200">
                      {best.examTitle}
                    </p>
                    <span className="shrink-0 rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                      {best.percentage}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${Math.max(0, Math.min(100, best.percentage))}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                      {formatScoreValue(best.score)}/{best.maxScore} marks
                    </span>
                    <span>Accuracy: {best.accuracy}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showClearModal}
        title="Clear attempt history?"
        description="This will permanently remove all saved scores and attempt records from your browser's localStorage. This action cannot be undone."
        confirmText="Clear History"
        cancelText="Keep History"
        variant="danger"
        onConfirm={() => {
          clearHistory();
          setShowClearModal(false);
        }}
        onCancel={() => setShowClearModal(false)}
      />
    </section>
  );
}
