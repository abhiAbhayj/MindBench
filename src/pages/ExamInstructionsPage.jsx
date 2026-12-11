import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  FileQuestion,
  Infinity as InfinityIcon,
  MessageSquareQuote,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sliders,
  Sparkles,
  Timer,
} from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ExamLogo from '../components/ExamLogo';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useExams } from '../context/useExams';
import { findMatchingCompanySlug } from '../data/companyInterviewsData';
import { applyCustomRulesToExam } from '../utils/examGenerator';
import {
  formatScoreValue,
  getCategoryBadgeClasses,
  getDifficultyBadgeClasses,
} from '../utils/examHelpers';

const NEGATIVE_OPTIONS = [
  { value: 0, label: '0 (No Negative Marking)' },
  { value: 0.25, label: '-0.25 (1/4th penalty)' },
  { value: 0.33, label: '-0.33 (1/3rd penalty — RRB)' },
  { value: 0.5, label: '-0.50 (SSC Tier-I)' },
  { value: 0.66, label: '-0.66 (1/3rd of 2 — UPSC)' },
  { value: 1, label: '-1.00 (1/4th of 4 — Product OA)' },
];

export default function ExamInstructionsPage() {
  const { examId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    getExamById,
    getBestResultForExam,
    getExamAttempts,
    addCustomExam,
    updateCustomExam,
  } = useExams();

  const exam = useMemo(() => getExamById(examId), [getExamById, examId]);
  const initialMode = searchParams.get('mode') === 'practice' ? 'practice' : 'timed';
  const [selectedMode, setSelectedMode] = useState(initialMode);

  const defaultQCount = exam ? exam.questionCount || exam.questions?.length || 15 : 15;
  const [questionCount, setQuestionCount] = useState(defaultQCount);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(
    exam ? exam.timeLimitMinutes : 15
  );
  const [marksPerQuestion, setMarksPerQuestion] = useState(
    exam ? exam.marksPerQuestion : 1
  );
  const [negativeMarks, setNegativeMarks] = useState(exam ? exam.negativeMarks : 0);
  const [questionFormat, setQuestionFormat] = useState(
    exam?.questionFormat || 'mixed'
  );
  const [showPatternEditor, setShowPatternEditor] = useState(Boolean(exam?.isCustom));

  const supportsCodingFormat = Boolean(
    exam &&
      (exam.category === 'coding' ||
        exam.domainWeights?.coding ||
        exam.domainWeights?.sql ||
        exam.domainWeights?.java ||
        exam.domainWeights?.web)
  );

  useEffect(() => {
    if (!exam) return;
    setQuestionCount(exam.questionCount || exam.questions?.length || 15);
    setTimeLimitMinutes(exam.timeLimitMinutes);
    setMarksPerQuestion(exam.marksPerQuestion);
    setNegativeMarks(exam.negativeMarks);
    setQuestionFormat(exam.questionFormat || 'mixed');
    setShowPatternEditor(Boolean(exam.isCustom));
  }, [exam]);

  if (!exam) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Exam Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            The requested exam could not be found. Please choose or search another test
            from the dashboard.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </main>
      </div>
    );
  }

  const bestResult = getBestResultForExam(exam.id);
  const previousAttempts = getExamAttempts(exam.id);
  const maxScore = questionCount * marksPerQuestion;
  const matchedInterviewSlug =
    exam.category === 'placement' || exam.org
      ? findMatchingCompanySlug(exam.org || exam.title)
      : null;

  const isModified =
    questionCount !== defaultQCount ||
    timeLimitMinutes !== exam.timeLimitMinutes ||
    marksPerQuestion !== exam.marksPerQuestion ||
    negativeMarks !== exam.negativeMarks ||
    questionFormat !== (exam.questionFormat || 'mixed');

  const handleResetPattern = () => {
    setQuestionCount(defaultQCount);
    setTimeLimitMinutes(exam.timeLimitMinutes);
    setMarksPerQuestion(exam.marksPerQuestion);
    setNegativeMarks(exam.negativeMarks);
    setQuestionFormat(exam.questionFormat || 'mixed');
  };

  const handleStartTest = () => {
    let targetExamId = exam.id;

    if (isModified) {
      const rebuilt = applyCustomRulesToExam(exam, {
        questionCount,
        timeLimitMinutes,
        marksPerQuestion,
        negativeMarks,
        questionFormat,
      });

      if (exam.isCustom) {
        updateCustomExam(rebuilt);
        targetExamId = rebuilt.id;
      } else {
        const customVariant = {
          ...rebuilt,
          id: `custom-${exam.id}-${Date.now()}`,
          isCustom: true,
          title: `${exam.title} (${rebuilt.questions.length} Qs)`,
        };
        addCustomExam(customVariant);
        targetExamId = customVariant.id;
      }
    }

    navigate(`/exam/${targetExamId}/session?mode=${selectedMode}`, {
      state: { sessionKey: Date.now() },
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        {/* Exam Header Card */}
        <section className="mt-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getCategoryBadgeClasses(
                exam.category
              )}`}
            >
              {exam.categoryLabel}
            </span>
            {exam.patternLabel && (
              <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                {exam.patternLabel}
              </span>
            )}
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getDifficultyBadgeClasses(
                exam.difficulty
              )}`}
            >
              {exam.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Shuffle className="h-3 w-3" />
              Fresh Questions Every Attempt
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3.5">
            <ExamLogo exam={exam} size="lg" />
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {exam.title}
            </h1>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {exam.description}
          </p>

          {matchedInterviewSlug && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/90 bg-emerald-50/60 px-4 py-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <div className="flex min-w-0 items-center gap-2.5">
                <MessageSquareQuote className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 sm:text-sm">
                  Preparing for the actual interview rounds? Read real HR, Technical &amp;
                  Behavioral Q&amp;As with winning candidate replies.
                </p>
              </div>
              <Link
                to={`/interviews?company=${encodeURIComponent(matchedInterviewSlug)}`}
                className="shrink-0 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                View Company Interview Q&amp;As
              </Link>
            </div>
          )}

          {/* Key Parameters Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <FileQuestion className="h-4 w-4 text-indigo-500" />
                <span>Questions</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">
                {questionCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Clock className="h-4 w-4 text-sky-500" />
                <span>Duration</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">
                {selectedMode === 'timed' ? `${timeLimitMinutes} min` : 'Untimed'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Award className="h-4 w-4 text-emerald-500" />
                <span>Max Marks</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">
                {maxScore}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <ShieldCheck className="h-4 w-4 text-rose-500" />
                <span>Marking</span>
              </div>
              <p className="mt-1 font-mono text-base font-bold text-slate-900 dark:text-white">
                +{marksPerQuestion} / {negativeMarks > 0 ? `-${negativeMarks}` : '0'}
              </p>
            </div>
          </div>

          {/* Quick 1-click Coding Mode Picker for Coding / Tech Exams */}
          {supportsCodingFormat && (
            <div className="mt-5 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/20">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                Choose Coding Question Style (Keyboard Editor vs Pseudocode MCQ)
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {[
                  { id: 'mixed', label: 'Mixed: Type Code IDE + Pseudocode MCQs' },
                  { id: 'coding-only', label: 'Type Code Only (Keyboard IDE · Zero MCQ)' },
                  { id: 'pseudocode-mcq', label: 'Pseudocode & Output Tracing Only (MCQ)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuestionFormat(opt.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                      questionFormat === opt.id
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : 'border-indigo-200 bg-white text-slate-700 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Toggle & Customize Exam Pattern */}
          <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowPatternEditor((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300 sm:text-sm"
              >
                <Sliders className="h-4 w-4" />
                <span>
                  {showPatternEditor
                    ? 'Hide Exam Pattern Settings'
                    : 'Customize Question Count, Time & Negative Marking'}
                </span>
              </button>

              {isModified && (
                <button
                  type="button"
                  onClick={handleResetPattern}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset to Default</span>
                </button>
              )}
            </div>

            {showPatternEditor && (
              <div className="mt-4 grid gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Questions ({questionCount})
                  </span>
                  <select
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {Array.from(
                      new Set([5, 10, 15, 25, 30, 45, 50, 60, 80, 100, 120, 150, defaultQCount])
                    )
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
                    Time Limit (Minutes)
                  </span>
                  <select
                    value={timeLimitMinutes}
                    onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {Array.from(
                      new Set([10, 15, 20, 30, 45, 60, 90, 120, 150, 180, exam.timeLimitMinutes])
                    )
                      .sort((a, b) => a - b)
                      .map((mins) => (
                        <option key={mins} value={mins}>
                          {mins} Minutes
                        </option>
                      ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Marks (Correct)
                  </span>
                  <select
                    value={marksPerQuestion}
                    onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {[1, 2, 3, 4].map((m) => (
                      <option key={m} value={m}>
                        +{m} {m === 1 ? 'Mark' : 'Marks'}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Negative Marking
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

                {supportsCodingFormat && (
                  <label className="block sm:col-span-2 lg:col-span-4">
                    <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      Coding Question Mode (Keyboard Typing vs Pseudocode MCQ)
                    </span>
                    <select
                      value={questionFormat}
                      onChange={(e) => setQuestionFormat(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-indigo-500/40 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="mixed">
                        Mixed: Keyboard Coding IDE (Write Code) + Pseudocode Tracing (MCQ)
                      </option>
                      <option value="coding-only">
                        Keyboard Coding Only (Type Code from Keyboard — Zero MCQs)
                      </option>
                      <option value="pseudocode-mcq">
                        Pseudocode &amp; Output Prediction Only (A/B/C/D MCQ)
                      </option>
                    </select>
                  </label>
                )}
              </div>
            )}
          </div>

          {bestResult && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                Your Personal Best: {formatScoreValue(bestResult.score)}/{bestResult.maxScore} (
                {bestResult.percentage}% · Accuracy {bestResult.accuracy}%)
              </span>
              <Link
                to={`/results/${bestResult.id}`}
                className="text-xs font-bold text-emerald-700 underline underline-offset-2 hover:text-emerald-800 dark:text-emerald-300"
              >
                View Best Attempt ({previousAttempts.length} total)
              </Link>
            </div>
          )}
        </section>

        {/* Mode Selection */}
        <section className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Select Test Mode
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Choose whether to simulate strict exam conditions or learn interactively.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2" role="radiogroup" aria-label="Test Mode">
            <button
              type="button"
              role="radio"
              aria-checked={selectedMode === 'timed'}
              onClick={() => setSelectedMode('timed')}
              className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                selectedMode === 'timed'
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-500/10'
                  : 'border-slate-200 bg-slate-50/50 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-indigo-500/40'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Timer className="h-5 w-5" />
                </div>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    selectedMode === 'timed'
                      ? 'border-indigo-600 dark:border-indigo-400'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {selectedMode === 'timed' && (
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                  )}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                Timed Exam Mode
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Strict {timeLimitMinutes}-minute countdown timer. Simulates real CBT test
                conditions with auto-submit at 00:00 and full solutions shown after
                submission.
              </p>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={selectedMode === 'practice'}
              onClick={() => setSelectedMode('practice')}
              className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${
                selectedMode === 'practice'
                  ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-600/20 dark:border-teal-500 dark:bg-teal-500/10'
                  : 'border-slate-200 bg-slate-50/50 hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-teal-500/40'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    selectedMode === 'practice'
                      ? 'border-teal-600 dark:border-teal-400'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {selectedMode === 'practice' && (
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-600 dark:bg-teal-400" />
                  )}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                Practice Mode
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Zero countdown pressure. Unlock &ldquo;Show Hint&rdquo; and &ldquo;View
                Step-by-Step Solution&rdquo; directly inside every question as you learn.
              </p>
            </button>
          </div>
        </section>

        {/* Guidelines & Rules */}
        <section className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Exam Guidelines &amp; Palette Legend
          </h2>

          <ul className="mt-4 space-y-2.5">
            {exam.guidelines.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          {/* Palette Color Legend Preview */}
          <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 font-mono text-white">
                1
              </span>
              <span>Green: Answered</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 font-mono text-white">
                2
              </span>
              <span>Purple: Marked for Review</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-slate-200 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                3
              </span>
              <span>Gray: Not Visited / Unanswered</span>
            </div>
          </div>

          {/* Unlimited Attempts Callout */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
            <InfinityIcon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <div>
              <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
                Unlimited Attempts · Fresh Questions Every Time
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-indigo-800/80 dark:text-indigo-300/90">
                Each attempt draws newly randomized and procedurally varied questions, so
                retaking any test gives you a fresh challenge every single time.
              </p>
            </div>
          </div>

          {/* Launch Action Footer */}
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </Link>
            <button
              type="button"
              onClick={handleStartTest}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {selectedMode === 'timed'
                  ? `Start Timed Exam (${timeLimitMinutes} mins)`
                  : 'Start Practice Mode'}
              </span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
