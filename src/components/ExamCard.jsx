import {
  Award,
  Clock,
  FileQuestion,
  Play,
  Shuffle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useExams } from '../context/useExams';
import {
  formatScoreValue,
  getCategoryBadgeClasses,
  getDifficultyBadgeClasses,
} from '../utils/examHelpers';
import ExamLogo from './ExamLogo';

export default function ExamCard({ exam }) {
  const navigate = useNavigate();
  const { getBestResultForExam, getExamAttempts, removeCustomExam } = useExams();

  const bestResult = getBestResultForExam(exam.id);
  const examAttempts = getExamAttempts(exam.id);
  const questionCount = exam.questionCount || exam.questions?.length || 15;
  const hasCodeQuestions =
    exam.category === 'coding' ||
    Boolean(exam.questions?.some((q) => q.type === 'code')) ||
    /\b(oa|sde|dsa|coding|sql|full-stack|intern)\b/i.test(exam.title);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-card dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <ExamLogo exam={exam} size="md" />
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${getCategoryBadgeClasses(
                  exam.category
                )}`}
              >
                {exam.categoryLabel}
              </span>
              {exam.isCustom && (
                <span className="inline-flex items-center rounded-lg bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  Custom
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <span
              className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${getDifficultyBadgeClasses(
                exam.difficulty
              )}`}
            >
              {exam.difficulty}
            </span>
            {exam.isCustom && (
              <button
                type="button"
                onClick={() => removeCustomExam(exam.id)}
                title="Remove custom exam from list"
                aria-label={`Remove ${exam.title}`}
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <h3 className="mt-3.5 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
          {exam.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {exam.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {exam.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
          {hasCodeQuestions && (
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              Keyboard IDE + Pseudocode
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="grid grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <FileQuestion className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {questionCount} Qs
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {exam.timeLimitMinutes} mins
            </span>
          </div>
          <div className="flex items-center justify-end gap-1 font-mono text-[11px] font-semibold">
            <span className="text-emerald-600 dark:text-emerald-400">
              +{exam.marksPerQuestion}
            </span>
            <span className="text-slate-400">/</span>
            <span
              className={
                exam.negativeMarks > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-500 dark:text-slate-400'
              }
            >
              {exam.negativeMarks > 0 ? `-${exam.negativeMarks}` : '0'}
            </span>
          </div>
        </div>

        {bestResult && (
          <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50/80 px-3 py-2 text-xs dark:bg-emerald-500/10">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <Award className="h-3.5 w-3.5" />
              Best: {formatScoreValue(bestResult.score)}/{bestResult.maxScore} (
              {bestResult.percentage}%)
            </span>
            <span className="font-medium text-emerald-600/90 dark:text-emerald-400/90">
              {examAttempts.length} {examAttempts.length === 1 ? 'attempt' : 'attempts'}
            </span>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate(`/exam/${exam.id}/instructions?mode=timed`)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Start Exam</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/exam/${exam.id}/instructions?mode=practice`)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Practice Mode</span>
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
          <Shuffle className="h-3 w-3" />
          <span>New randomized questions every attempt</span>
        </div>
      </div>
    </article>
  );
}
