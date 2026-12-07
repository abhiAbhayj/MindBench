import { useRef } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ChevronsDown,
  ChevronsUp,
  Send,
  X,
} from 'lucide-react';
import { getQuestionStatus } from '../utils/examHelpers';

export default function QuestionPalette({
  questions,
  currentIndex,
  answers,
  markedForReview,
  onSelectQuestion,
  onOpenSubmitModal,
  isMobileOpen,
  onCloseMobile,
}) {
  const scrollAreaRef = useRef(null);

  let answeredCount = 0;
  let markedCount = 0;
  let unansweredCount = 0;

  questions.forEach((q) => {
    const status = getQuestionStatus(q.id, answers, markedForReview);
    if (status === 'answered') {
      answeredCount += 1;
    } else if (status === 'marked') {
      markedCount += 1;
    } else if (status === 'answered-marked') {
      answeredCount += 1;
      markedCount += 1;
    } else {
      unansweredCount += 1;
    }
  });

  const isLargeExam = questions.length > 30;

  const scrollGrid = (amount) => {
    scrollAreaRef.current?.scrollBy({ top: amount, behavior: 'smooth' });
  };

  const scrollToBoundary = (edge) => {
    const el = scrollAreaRef.current;
    if (!el) return;
    el.scrollTo({
      top: edge === 'top' ? 0 : el.scrollHeight,
      behavior: 'smooth',
    });
  };

  const paletteContent = (
    <div className="flex h-full max-h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Question Palette ({questions.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Jump directly to any question
          </p>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close question palette"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Status Legend */}
      <div className="grid grid-cols-1 gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <span className="h-3.5 w-3.5 rounded bg-emerald-500" />
            Answered
          </span>
          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
            {answeredCount}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <span className="h-3.5 w-3.5 rounded bg-purple-500" />
            Marked for Review
          </span>
          <span className="font-mono font-bold text-purple-700 dark:text-purple-400">
            {markedCount}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <span className="h-3.5 w-3.5 rounded border border-slate-300 bg-slate-200 dark:border-slate-600 dark:bg-slate-700" />
            Not Visited / Unanswered
          </span>
          <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
            {unansweredCount}
          </span>
        </div>
      </div>

      {/* Explicit Palette Scroll Up / Down Controls for Multi-Question Exams */}
      {questions.length > 20 && (
        <div className="flex items-center justify-between gap-1.5 border-b border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Palette Scroll:
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToBoundary('top')}
              title="Scroll to top (Q1)"
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            >
              <ChevronsUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
            <button
              type="button"
              onClick={() => scrollGrid(-220)}
              title="Scroll palette up"
              aria-label="Scroll palette up"
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Up</span>
            </button>
            <button
              type="button"
              onClick={() => scrollGrid(220)}
              title="Scroll palette down"
              aria-label="Scroll palette down"
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              <span>Down</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBoundary('bottom')}
              title={`Scroll to end (Q${questions.length})`}
              className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            >
              <ChevronsDown className="h-3.5 w-3.5" />
              <span>End</span>
            </button>
          </div>
        </div>
      )}

      {/* Scrollable Number Grid */}
      <div ref={scrollAreaRef} className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
        <div
          className={`grid gap-2 ${
            isLargeExam
              ? 'grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 xl:grid-cols-6'
              : 'grid-cols-5 sm:grid-cols-6 lg:grid-cols-4 gap-2.5'
          }`}
        >
          {questions.map((question, idx) => {
            const status = getQuestionStatus(question.id, answers, markedForReview);
            const isCurrent = idx === currentIndex;

            let colorClasses =
              'border border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';

            if (status === 'answered') {
              colorClasses =
                'border border-emerald-600/20 bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm';
            } else if (status === 'marked' || status === 'answered-marked') {
              colorClasses =
                'border border-purple-600/20 bg-purple-600 text-white hover:bg-purple-700 shadow-sm';
            }

            return (
              <button
                key={question.id}
                type="button"
                onClick={() => {
                  onSelectQuestion(idx);
                  if (onCloseMobile) onCloseMobile();
                }}
                aria-label={`Question ${idx + 1}: ${status}`}
                className={`relative flex items-center justify-center rounded-xl font-mono font-bold transition-all focus:outline-none ${
                  isLargeExam ? 'h-9 text-xs' : 'h-11 text-sm'
                } ${colorClasses} ${
                  isCurrent
                    ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-indigo-400 dark:ring-offset-slate-900'
                    : ''
                }`}
              >
                <span>{idx + 1}</span>
                {status === 'answered-marked' && (
                  <span
                    title="Answered & Marked for Review"
                    className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400 text-slate-950 ring-2 ring-white dark:ring-slate-900"
                  >
                    <CheckCircle2 className="h-2.5 w-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Submit Footer */}
      <div className="border-t border-slate-200 p-4 dark:border-slate-800 sm:p-5">
        <button
          type="button"
          onClick={onOpenSubmitModal}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
        >
          <Send className="h-4 w-4" />
          <span>Submit Exam</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (wider on xl/2xl laptops & desktops) */}
      <aside className="hidden w-80 shrink-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-7.5rem)] lg:flex-col xl:w-[360px] 2xl:w-[400px]">
        {paletteContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            {paletteContent}
          </div>
        </div>
      )}
    </>
  );
}
