import { useEffect, useState } from 'react';
import {
  Play,
  Sliders,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useExams } from '../context/useExams';
import {
  generateExamFromQuery,
  resolveExamPreviewFromQuery,
} from '../utils/examGenerator';
import {
  getCategoryBadgeClasses,
  getDifficultyBadgeClasses,
} from '../utils/examHelpers';
import ExamLogo from './ExamLogo';

const QUESTION_COUNT_OPTIONS = [10, 15, 25, 30, 45, 50, 60, 80, 100, 120, 150];
const TIME_OPTIONS = [10, 15, 20, 30, 45, 60, 90, 120, 150, 180];
const MARKS_OPTIONS = [1, 2, 3, 4];
const NEGATIVE_OPTIONS = [
  { value: 0, label: '0 (None)' },
  { value: 0.25, label: '-0.25 (1/4th)' },
  { value: 0.33, label: '-0.33 (1/3rd)' },
  { value: 0.5, label: '-0.50' },
  { value: 0.66, label: '-0.66 (1/3 of 2)' },
  { value: 1, label: '-1.00' },
];

export default function CustomSearchExamBanner({ searchQuery }) {
  const navigate = useNavigate();
  const { addCustomExam } = useExams();

  const preview = resolveExamPreviewFromQuery(searchQuery);
  const [questionCount, setQuestionCount] = useState(preview?.questionCount || 100);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(
    preview?.timeLimitMinutes || 60
  );
  const [marksPerQuestion, setMarksPerQuestion] = useState(
    preview?.marksPerQuestion ?? 1
  );
  const [negativeMarks, setNegativeMarks] = useState(
    preview?.negativeMarks ?? 0.25
  );
  const [showCustomize, setShowCustomize] = useState(false);

  useEffect(() => {
    if (!preview) return;
    setQuestionCount(preview.questionCount);
    setTimeLimitMinutes(preview.timeLimitMinutes);
    setMarksPerQuestion(preview.marksPerQuestion);
    setNegativeMarks(preview.negativeMarks);
  }, [
    preview?.title,
    preview?.questionCount,
    preview?.timeLimitMinutes,
    preview?.marksPerQuestion,
    preview?.negativeMarks,
  ]);

  if (!preview || searchQuery.trim().length < 2) return null;

  const handleLaunchCustomExam = (mode) => {
    const generated = generateExamFromQuery(searchQuery, {
      questionCount,
      timeLimitMinutes,
      marksPerQuestion,
      negativeMarks,
    });
    if (!generated) return;
    addCustomExam(generated);
    navigate(`/exam/${generated.id}/instructions?mode=${mode}`);
  };

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/60 p-5 shadow-soft dark:border-indigo-500/30 dark:from-indigo-950/50 dark:via-slate-900 dark:to-violet-950/30 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              <Wand2 className="h-3.5 w-3.5" />
              Instant Role-Matched Exam
            </span>
            <span className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-800 dark:text-indigo-300 dark:ring-indigo-500/30">
              {preview.patternLabel}
            </span>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getCategoryBadgeClasses(
                preview.category
              )}`}
            >
              {preview.categoryLabel}
            </span>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getDifficultyBadgeClasses(
                preview.difficulty
              )}`}
            >
              {preview.difficulty}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <ExamLogo exam={preview} size="lg" />
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
              {preview.title}
            </h3>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {preview.description}
          </p>

          {/* Active Rules Summary */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-lg bg-white px-2.5 py-1 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              {questionCount} Questions
            </span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              {timeLimitMinutes >= 60
                ? `${timeLimitMinutes} mins (${Math.round((timeLimitMinutes / 60) * 10) / 10} hr)`
                : `${timeLimitMinutes} mins`}
            </span>
            <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              <span className="text-emerald-600 dark:text-emerald-400">
                +{marksPerQuestion}
              </span>{' '}
              /{' '}
              <span
                className={
                  negativeMarks > 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-500 dark:text-slate-400'
                }
              >
                {negativeMarks > 0 ? `-${negativeMarks}` : '0 neg'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setShowCustomize((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-100/80 px-2.5 py-1 text-indigo-700 transition-colors hover:bg-indigo-200/80 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>{showCustomize ? 'Hide Rules' : 'Customize Questions & Marking'}</span>
            </button>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-nowrap lg:flex-col xl:flex-row">
          <button
            type="button"
            onClick={() => handleLaunchCustomExam('timed')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start Exam</span>
          </button>

          <button
            type="button"
            onClick={() => handleLaunchCustomExam('practice')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
          >
            <Sparkles className="h-4 w-4" />
            <span>Practice Mode</span>
          </button>
        </div>
      </div>

      {/* Optional Inline Rule Customizer */}
      {showCustomize && (
        <div className="mt-4 grid gap-3 border-t border-indigo-200/70 pt-4 dark:border-indigo-500/20 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Number of Questions
            </span>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {Array.from(new Set([...QUESTION_COUNT_OPTIONS, preview.questionCount]))
                .sort((a, b) => a - b)
                .map((count) => (
                  <option key={count} value={count}>
                    {count} Questions
                  </option>
                ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Time Limit (Timed Mode)
            </span>
            <select
              value={timeLimitMinutes}
              onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {Array.from(new Set([...TIME_OPTIONS, preview.timeLimitMinutes]))
                .sort((a, b) => a - b)
                .map((mins) => (
                  <option key={mins} value={mins}>
                    {mins} Minutes ({mins >= 60 ? `${Math.round((mins / 60) * 10) / 10} hr` : 'Sprint'})
                  </option>
                ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Marks per Correct Answer
            </span>
            <select
              value={marksPerQuestion}
              onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {MARKS_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  +{m} {m === 1 ? 'Mark' : 'Marks'}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Negative Marking (Wrong)
            </span>
            <select
              value={negativeMarks}
              onChange={(e) => setNegativeMarks(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {NEGATIVE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}
