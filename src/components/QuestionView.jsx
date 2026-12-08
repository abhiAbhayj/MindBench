import { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Lightbulb,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import { evaluateTypedQuestionAnswer } from '../utils/codeRunner';
import CodeBlock from './CodeBlock';
import TypedCodingEditor from './TypedCodingEditor';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionView({
  question,
  questionNumber,
  totalQuestions,
  selectedOptionIndex,
  isMarked,
  marksPerQuestion,
  negativeMarks,
  mode,
  isHintVisible,
  isSolutionVisible,
  onSelectOption,
  onToggleHint,
  onToggleSolution,
}) {
  const isPractice = mode === 'practice';
  const showAnswerFeedback = isPractice && isSolutionVisible;
  const isTypedCodingProblem = question.type === 'coding-problem';

  const defaultLang = question.isSql
    ? 'sql'
    : question.defaultLanguage || 'javascript';

  const typedObj =
    isTypedCodingProblem &&
    selectedOptionIndex &&
    typeof selectedOptionIndex === 'object'
      ? selectedOptionIndex
      : null;

  const activeLang = typedObj?.language || defaultLang;
  const activeStarter = question.isSql
    ? question.starterSql || ''
    : question.starterByLang?.[activeLang] || '';
  const activeCode =
    typedObj?.code !== undefined ? typedObj.code : activeStarter;

  const [runReport, setRunReport] = useState(typedObj?.lastReport || null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setRunReport(typedObj?.lastReport || null);
  }, [question.id, typedObj?.lastReport]);

  const handleTypedCodeChange = (nextCode) => {
    const hasEdited =
      nextCode.trim().length > 0 &&
      nextCode.trim() !== activeStarter.trim();
    onSelectOption({
      language: activeLang,
      code: nextCode,
      hasEdited,
      evaluated: false,
      passed: false,
      lastReport: null,
    });
    setRunReport(null);
  };

  const handleTypedLangChange = (nextLang) => {
    const nextStarter = question.isSql
      ? question.starterSql || ''
      : question.starterByLang?.[nextLang] || '';
    setRunReport(null);
    onSelectOption({
      language: nextLang,
      code: nextStarter,
      hasEdited: false,
      evaluated: false,
      passed: false,
      lastReport: null,
    });
  };

  const handleResetTyped = () => {
    setRunReport(null);
    onSelectOption({
      language: activeLang,
      code: activeStarter,
      hasEdited: false,
      evaluated: false,
      passed: false,
      lastReport: null,
    });
  };

  const handleLoadSolutionTyped = () => {
    const sol = question.isSql
      ? question.solutionSql || ''
      : question.solutionByLang?.[activeLang] || '';
    setRunReport(null);
    onSelectOption({
      language: activeLang,
      code: sol,
      hasEdited: true,
      evaluated: false,
      passed: false,
      lastReport: null,
    });
  };

  const handleRunTyped = async () => {
    setIsRunning(true);
    const report = await evaluateTypedQuestionAnswer(question, {
      language: activeLang,
      code: activeCode,
    });
    setIsRunning(false);
    setRunReport(report);
    const hasEdited =
      activeCode.trim().length > 0 &&
      activeCode.trim() !== activeStarter.trim();
    onSelectOption({
      language: activeLang,
      code: activeCode,
      hasEdited,
      evaluated: true,
      passed: Boolean(report.passed),
      passedCount: report.passedCount,
      totalCount: report.totalCount,
      evaluationSummary: report.summary,
      lastReport: report,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-7 xl:p-9">
      {/* Question Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            Q{questionNumber} / {totalQuestions}
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {question.topic}
          </span>
          {isTypedCodingProblem ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Terminal className="h-3.5 w-3.5" />
              Keyboard Coding IDE (Write Code)
            </span>
          ) : (
            question.type === 'code' && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                <Code2 className="h-3.5 w-3.5" />
                Pseudocode / Output MCQ
              </span>
            )
          )}
          {isMarked && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
              <Bookmark className="h-3 w-3 fill-current" />
              Marked for Review
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs font-semibold">
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            +{marksPerQuestion}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {negativeMarks > 0 ? `-${negativeMarks}` : 'No neg'}
          </span>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mt-5">
        <p className="whitespace-pre-line text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100 sm:text-[17px]">
          {question.question}
        </p>

        {question.type === 'code' && question.codeSnippet && (
          <CodeBlock codeSnippet={question.codeSnippet} />
        )}
      </div>

      {/* Typed Keyboard Coding IDE OR Single-choice Pseudocode/Concept Options */}
      {isTypedCodingProblem ? (
        <div className="mt-6">
          <TypedCodingEditor
            problem={question}
            language={activeLang}
            code={activeCode}
            runReport={runReport}
            isRunning={isRunning}
            allowLanguageSwitch={!question.isSql}
            allowLoadSolution={isPractice}
            onLanguageChange={handleTypedLangChange}
            onCodeChange={handleTypedCodeChange}
            onRun={handleRunTyped}
            onReset={handleResetTyped}
            onLoadSolution={handleLoadSolutionTyped}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3" role="radiogroup" aria-label={`Question ${questionNumber} options`}>
          {question.options.map((optionText, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const isCorrectOption = idx === question.correctOptionIndex;

            let cardStyle =
              'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700/90 dark:bg-slate-950/40 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/5';
            let badgeStyle =
              'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300';

            if (showAnswerFeedback) {
              if (isCorrectOption) {
                cardStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:border-emerald-500/70 dark:bg-emerald-500/10';
                badgeStyle = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOption) {
                cardStyle =
                  'border-rose-500 bg-rose-50/80 dark:border-rose-500/70 dark:bg-rose-500/10';
                badgeStyle = 'border-rose-600 bg-rose-600 text-white';
              }
            } else if (isSelected) {
              cardStyle =
                'border-indigo-600 bg-indigo-50/80 ring-1 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-500/15 dark:ring-indigo-400/20';
              badgeStyle = 'border-indigo-600 bg-indigo-600 text-white';
            }

            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(idx)}
                className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${cardStyle}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${badgeStyle}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-[15px]">
                    {optionText}
                  </span>
                </div>

                <div className="flex shrink-0 items-center">
                  {showAnswerFeedback && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {showAnswerFeedback && isSelected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                  )}
                  {!showAnswerFeedback && (
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                        isSelected
                          ? 'border-indigo-600 dark:border-indigo-400'
                          : 'border-slate-300 group-hover:border-indigo-400 dark:border-slate-600'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                      )}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Practice Mode Instant Learning Controls */}
      {isPractice && (
        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleHint}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isHintVisible
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 hover:bg-amber-50/70 hover:text-amber-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-500/40 dark:hover:bg-amber-500/10'
              }`}
            >
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <span>{isHintVisible ? 'Hide Hint' : 'Show Hint'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSolution}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isSolutionVisible
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10'
              }`}
            >
              {isSolutionVisible ? (
                <EyeOff className="h-4 w-4 text-indigo-500" />
              ) : (
                <Eye className="h-4 w-4 text-indigo-500" />
              )}
              <span>
                {isSolutionVisible
                  ? 'Hide Step-by-Step Solution'
                  : 'View Step-by-Step Solution'}
              </span>
            </button>
          </div>

          {isHintVisible && (
            <div className="mt-4 rounded-xl border border-amber-200/90 bg-amber-50/80 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
              <div className="flex items-start gap-2.5">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Hint
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/90">
                    {question.hint}
                  </p>
                </div>
              </div>
            </div>
          )}

          {isSolutionVisible && (
            <div className="mt-4 space-y-4 rounded-xl border border-indigo-200/90 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10 sm:p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  {isTypedCodingProblem
                    ? 'Step-by-Step Solution & Reference Code'
                    : `Step-by-Step Solution (Correct: Option ${OPTION_LETTERS[question.correctOptionIndex]})`}
                </p>
                <ol className="mt-3 space-y-2">
                  {(question.steps || []).map((step, stepIdx) => (
                    <li
                      key={stepIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                        {stepIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {question.proTip && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                  <div className="flex items-start gap-2">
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
          )}
        </div>
      )}
    </div>
  );
}
