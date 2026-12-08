import { CheckCircle2, MinusCircle, Sparkles, XCircle } from 'lucide-react';
import { formatScoreValue } from '../utils/examHelpers';
import CodeBlock from './CodeBlock';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function SolutionReviewCard({ item }) {
  const { index, question, selectedOptionIndex, typedAnswer, status, marksAwarded } = item;
  const isTypedCoding = question.type === 'coding-problem';

  const statusConfig = {
    correct: {
      label: 'Correct',
      badge:
        'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25',
      border: 'border-emerald-200/80 dark:border-emerald-500/25',
      icon: CheckCircle2,
    },
    incorrect: {
      label: 'Incorrect',
      badge:
        'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/25',
      border: 'border-rose-200/80 dark:border-rose-500/25',
      icon: XCircle,
    },
    unanswered: {
      label: 'Unanswered',
      badge:
        'bg-slate-100 text-slate-700 ring-1 ring-slate-300/60 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
      border: 'border-slate-200 dark:border-slate-800',
      icon: MinusCircle,
    },
  };

  const style = statusConfig[status];
  const StatusIcon = style.icon;

  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-soft dark:bg-slate-900 sm:p-6 ${style.border}`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Question {index + 1}
          </span>
          <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            {question.topic}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${style.badge}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {style.label}
          </span>
        </div>

        <span
          className={`font-mono text-xs font-bold ${
            marksAwarded > 0
              ? 'text-emerald-600 dark:text-emerald-400'
              : marksAwarded < 0
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {marksAwarded > 0 ? `+${formatScoreValue(marksAwarded)}` : formatScoreValue(marksAwarded)}{' '}
          marks
        </span>
      </div>

      {/* Question Text & Code */}
      <div className="mt-4">
        <p className="whitespace-pre-line text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
          {question.question}
        </p>

        {question.type === 'code' && question.codeSnippet && (
          <CodeBlock codeSnippet={question.codeSnippet} />
        )}
      </div>

      {/* Typed Code Comparison OR Option Comparison */}
      {isTypedCoding ? (
        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-bold text-slate-600 dark:text-slate-300">
              Your Typed Solution{' '}
              {typedAnswer?.evaluationSummary ? `(${typedAnswer.evaluationSummary})` : ''}
            </p>
            <CodeBlock
              codeSnippet={{
                language: typedAnswer?.language || question.defaultLanguage || 'javascript',
                code:
                  typedAnswer?.hasEdited && typedAnswer?.code
                    ? typedAnswer.code
                    : '// Not answered / left at starter template',
              }}
            />
          </div>

          <div>
            <p className="mb-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              Reference Working Solution
            </p>
            <CodeBlock
              codeSnippet={{
                language: typedAnswer?.language || question.defaultLanguage || 'javascript',
                code: question.isSql
                  ? question.solutionSql
                  : question.solutionByLang?.[
                      typedAnswer?.language || question.defaultLanguage || 'javascript'
                    ] || question.solutionByLang?.javascript,
              }}
            />
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {(question.options || []).map((opt, optIdx) => {
            const isUserChoice = selectedOptionIndex === optIdx;
            const isCorrect = question.correctOptionIndex === optIdx;

            let optionClass =
              'border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300';
            let badgeClass =
              'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

            if (isCorrect) {
              optionClass =
                'border-emerald-400 bg-emerald-50/90 text-emerald-950 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-100';
              badgeClass = 'bg-emerald-600 text-white';
            } else if (isUserChoice && !isCorrect) {
              optionClass =
                'border-rose-400 bg-rose-50/90 text-rose-950 dark:border-rose-500/50 dark:bg-rose-500/15 dark:text-rose-100';
              badgeClass = 'bg-rose-600 text-white';
            }

            return (
              <div
                key={optIdx}
                className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${optionClass}`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${badgeClass}`}
                  >
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span className="font-medium leading-snug">{opt}</span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isUserChoice && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        isCorrect
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      Yours
                    </span>
                  )}
                  {isCorrect && (
                    <span className="rounded-md bg-emerald-600/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                      Correct
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Step-by-Step Solution & Shortcut */}
      <div className="mt-5 space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
          Easy Step-by-Step Solution
        </p>
        <ol className="space-y-2">
          {(question.steps || []).map((step, stepIdx) => (
            <li
              key={stepIdx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                {stepIdx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {question.proTip && (
          <div className="mt-3 rounded-xl border border-emerald-200/90 bg-emerald-50/90 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Shortcut / Pro Tip
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
                  {question.proTip}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
