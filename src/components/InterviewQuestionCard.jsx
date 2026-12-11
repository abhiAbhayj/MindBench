import { useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  MessageSquareQuote,
  NotebookPen,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ROUND_BADGE_META } from '../data/companyInterviewsData';
import { getDifficultyBadgeClasses } from '../utils/examHelpers';

export default function InterviewQuestionCard({
  item,
  index,
  isExpanded,
  onToggleExpand,
  isReviewed,
  onToggleReviewed,
  savedNote,
  onSaveNote,
}) {
  const [showNoteEditor, setShowNoteEditor] = useState(Boolean(savedNote));
  const [draftNote, setDraftNote] = useState(savedNote || '');

  const roundMeta = ROUND_BADGE_META[item.round] || ROUND_BADGE_META.technical;

  const handleNoteChange = (value) => {
    setDraftNote(value);
    onSaveNote(item.id, value);
  };

  return (
    <article
      className={`min-w-0 overflow-hidden rounded-2xl border bg-white shadow-soft transition-colors dark:bg-slate-900 ${
        isReviewed
          ? 'border-emerald-200/90 dark:border-emerald-500/30'
          : 'border-slate-200/90 dark:border-slate-800'
      }`}
    >
      {/* Card Header Metadata & Question */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-slate-100 px-1.5 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Q{index + 1}
            </span>
            <span
              className={`rounded-lg px-2.5 py-0.5 text-xs font-semibold ring-1 ${roundMeta.classes}`}
            >
              {roundMeta.label}
            </span>
            <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {item.roundLabel}
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${getDifficultyBadgeClasses(
                item.difficulty
              )}`}
            >
              {item.difficulty}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleReviewed(item.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isReviewed
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {isReviewed ? (
              <BookmarkCheck className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            <span>{isReviewed ? 'Practiced' : 'Mark Practiced'}</span>
          </button>
        </div>

        {/* Interviewer Asked Block */}
        <div className="mt-3.5 rounded-xl border-l-4 border-indigo-500 bg-slate-50/90 p-3.5 dark:bg-slate-950/60 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              Interviewer Asked
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {item.askedFrequency}
            </span>
          </div>
          <h3 className="mt-1.5 break-words text-sm font-bold leading-relaxed text-slate-900 dark:text-white sm:text-base">
            {item.interviewerQuestion}
          </h3>
        </div>

        {/* Toggle Transcript Button */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleExpand(item.id)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 sm:text-sm"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-4 w-4" />
                <span>Hide Candidate Reply &amp; Breakdown</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                <span>Read How Candidate Replied</span>
              </>
            )}
          </button>

          {!isExpanded && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Includes candidate transcript, follow-up &amp; mistakes to avoid
            </span>
          )}
        </div>
      </div>

      {/* Expandable Candidate Transcript & Analysis */}
      {isExpanded && (
        <div className="space-y-4 border-t border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 sm:p-5">
          {/* Why Interviewers Ask */}
          <div className="flex items-start gap-2.5 rounded-xl border border-sky-200/80 bg-sky-50/70 p-3 text-xs leading-relaxed text-sky-900 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-200 sm:text-sm">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div className="min-w-0">
              <span className="font-bold">What the interviewer evaluates: </span>
              <span>{item.whyTheyAsk}</span>
            </div>
          </div>

          {/* Candidate Actual Reply */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <UserCheck className="h-4 w-4" />
                How the Candidate Replied
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                {item.candidateProfile}
              </span>
            </div>

            <p className="mt-2.5 whitespace-pre-line break-words text-sm leading-relaxed text-slate-800 dark:text-slate-200 sm:text-[15px]">
              {item.candidateReply}
            </p>
          </div>

          {/* Interviewer Follow-up & Candidate Response */}
          {item.interviewerFollowUp && (
            <div className="rounded-2xl border border-indigo-200/80 bg-white p-4 dark:border-indigo-500/25 dark:bg-slate-900/90">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Sparkles className="h-3.5 w-3.5" />
                Interviewer Follow-Up Question
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                &ldquo;{item.interviewerFollowUp}&rdquo;
              </p>
              <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Candidate Follow-Up Reply:
                </span>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.candidateFollowUpReply}
                </p>
              </div>
            </div>
          )}

          {/* Mistakes to Avoid + Key Takeaways */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-3.5 dark:border-rose-500/25 dark:bg-rose-500/5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                <AlertTriangle className="h-3.5 w-3.5" />
                Common Mistake (Avoid Saying)
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-rose-950 dark:text-rose-200 sm:text-sm">
                {item.avoidMistake}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-500/25 dark:bg-amber-500/5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Lightbulb className="h-3.5 w-3.5" />
                Why This Reply Passed
              </p>
              <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100 sm:text-sm">
                {(item.keyTakeaways || []).map((point, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Personal Practice Draft Pad */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowNoteEditor((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span>
                {showNoteEditor
                  ? 'Hide My Practice Reply Draft'
                  : savedNote
                  ? 'View / Edit My Practice Draft'
                  : 'Rehearse & Save Your Own Answer'}
              </span>
            </button>

            {showNoteEditor && (
              <div className="mt-2">
                <textarea
                  rows={3}
                  value={draftNote}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  placeholder="Write your own STAR story or technical explanation here (auto-saved locally in your browser)..."
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
