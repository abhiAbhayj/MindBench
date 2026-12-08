import {
  CheckCircle2,
  Code2,
  Database,
  Lock,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  GENERAL_LANGUAGE_IDS,
  PROGRAMMING_LANGUAGES,
} from '../data/codingFoundationsData';
import { SQL_SANDBOX_TABLES } from '../utils/codeRunner';

export function SqlResultTable({ columns = [], rows = [] }) {
  if (!Array.isArray(columns) || columns.length === 0) return null;
  const safeRows = Array.isArray(rows) ? rows : [];
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-700 bg-slate-950">
      <table className="w-full border-collapse text-left font-mono text-xs">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-900 text-sky-300">
            {columns.map((col) => (
              <th key={col} className="px-3 py-2 font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {safeRows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-3 text-slate-400">
                0 rows returned.
              </td>
            </tr>
          ) : (
            safeRows.map((row, idx) => (
              <tr
                key={idx}
                className="border-b border-slate-800/70 text-slate-200 last:border-b-0"
              >
                {columns.map((col) => (
                  <td key={col} className="px-3 py-2">
                    {row[col] === null || row[col] === undefined
                      ? 'NULL'
                      : String(row[col])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function TypedCodingEditor({
  problem,
  language,
  code = '',
  runReport,
  isRunning = false,
  allowLanguageSwitch = true,
  allowLoadSolution = false,
  showSqlTablePreview = true,
  onLanguageChange,
  onCodeChange,
  onRun,
  onReset,
  onLoadSolution,
}) {
  const isSql = Boolean(problem?.isSql) || language === 'sql';
  const langMeta =
    PROGRAMMING_LANGUAGES.find((l) => l.id === language) ||
    PROGRAMMING_LANGUAGES[0];

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      onCodeChange(updated);
      requestAnimationFrame(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className="space-y-3">
      {/* Live SQL Reference Tables when solving SQL questions */}
      {isSql && showSqlTablePreview && Array.isArray(problem?.tablesUsed) && (
        <div className="grid gap-3 md:grid-cols-2">
          {problem.tablesUsed.map((tblName) => {
            const rows = SQL_SANDBOX_TABLES[tblName] || [];
            const cols = rows[0] ? Object.keys(rows[0]) : [];
            return (
              <div
                key={tblName}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                  <Database className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Table: {tblName}</span>
                </p>
                <SqlResultTable columns={cols} rows={rows.slice(0, 5)} />
              </div>
            );
          })}
        </div>
      )}

      {/* Dark Interactive Code Editor + Console */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/80 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-400">
              <Code2 className="h-4 w-4" />
              <span>Type Your Solution (Keyboard IDE)</span>
            </span>

            {!isSql && allowLanguageSwitch && (
              <select
                value={language}
                onChange={(e) => onLanguageChange?.(e.target.value)}
                aria-label="Choose coding language"
                className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300 focus:border-indigo-500 focus:outline-none"
              >
                {PROGRAMMING_LANGUAGES.filter((l) =>
                  GENERAL_LANGUAGE_IDS.includes(l.id)
                ).map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.fileExt})
                  </option>
                ))}
              </select>
            )}

            {(isSql || !allowLanguageSwitch) && (
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                {langMeta.name} ({langMeta.fileExt})
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}

            {allowLoadSolution && onLoadSolution && (
              <button
                type="button"
                onClick={onLoadSolution}
                className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-amber-300 hover:bg-slate-700"
              >
                Load Solution
              </button>
            )}
          </div>
        </div>

        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          aria-label="Type your code solution here"
          rows={11}
          className="w-full resize-y bg-slate-950 p-4 font-mono text-[13px] leading-6 text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-4 py-2.5">
          <p className="text-xs text-slate-400">
            {isSql || language === 'javascript'
              ? 'Executes LIVE against verification test cases when you Run or Submit.'
              : `Checks ${langMeta.name} syntax structure & logic rules (pick JS or SQL for live runtime tests).`}
          </p>

          <button
            type="button"
            disabled={isRunning}
            onClick={onRun}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60 sm:text-sm"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>
              {isRunning
                ? 'Running...'
                : isSql
                ? 'Run SQL Query'
                : language === 'javascript'
                ? 'Run & Test Code'
                : 'Check Code Logic'}
            </span>
          </button>
        </div>

        {/* Console & Verification Output */}
        <div className="border-t border-slate-800 bg-slate-950/90 p-4">
          <p className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-indigo-400" />
            <span>Console &amp; Test Judge</span>
          </p>

          {!runReport ? (
            <p className="mt-2 font-mono text-xs text-slate-500">
              Type your solution above using your keyboard and click &ldquo;
              {isSql ? 'Run SQL Query' : language === 'javascript' ? 'Run & Test Code' : 'Check Code Logic'}
              &rdquo;.
            </p>
          ) : runReport.kind === 'js' ? (
            <div className="mt-3 space-y-3">
              {runReport.error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-300">
                  Runtime / Syntax Error: {runReport.error}
                </div>
              )}

              {runReport.logs && runReport.logs.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-slate-300">
                  <span className="text-[10px] uppercase text-slate-500">Stdout:</span>
                  {runReport.logs.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              )}

              {runReport.testResults && runReport.testResults.length > 0 && (
                <div className="space-y-2">
                  {runReport.allPassed && (
                    <div className="rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300">
                      All {runReport.testResults.length}/{runReport.testResults.length} Test Cases Passed!
                    </div>
                  )}
                  <div className="grid gap-2 sm:grid-cols-2">
                    {runReport.testResults.map((tc) => (
                      <div
                        key={tc.id}
                        className={`rounded-xl border p-3 font-mono text-xs ${
                          tc.passed
                            ? 'border-emerald-500/30 bg-emerald-500/10'
                            : 'border-rose-500/30 bg-rose-500/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 font-bold text-white">
                            {tc.isHidden && <Lock className="h-3 w-3 text-slate-400" />}
                            {tc.label}
                          </span>
                          <span
                            className={
                              tc.passed ? 'font-bold text-emerald-400' : 'font-bold text-rose-400'
                            }
                          >
                            {tc.passed ? 'PASS' : 'FAIL'}
                          </span>
                        </div>
                        <p className="mt-1 text-slate-400">Input: {tc.inputDisplay}</p>
                        <p className="text-slate-300">
                          Expected: {JSON.stringify(tc.expected)}
                        </p>
                        <p className={tc.passed ? 'text-emerald-300' : 'text-rose-300'}>
                          Yours:{' '}
                          {tc.error
                            ? `Error: ${tc.error}`
                            : tc.actual === undefined
                            ? 'undefined'
                            : JSON.stringify(tc.actual)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : runReport.kind === 'sql' ? (
            <div className="mt-3 space-y-2">
              {!runReport.ok ? (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-300">
                  SQL Error: {runReport.error}
                </div>
              ) : (
                <>
                  <div
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      runReport.matched
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-amber-500/15 text-amber-200'
                    }`}
                  >
                    {runReport.matched
                      ? 'Query Output Matches Expected Result!'
                      : `Query ran (${(runReport.rows || []).length} rows), expected ${(runReport.expectedRows || []).length} matching rows.`}
                  </div>
                  <SqlResultTable
                    columns={runReport.columns || []}
                    rows={runReport.rows || []}
                  />
                </>
              )}
            </div>
          ) : runReport.kind === 'static' ? (
            <div className="mt-3 space-y-2">
              <div
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  runReport.ok
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-amber-500/15 text-amber-200'
                }`}
              >
                {runReport.ok
                  ? `Logic Structure Verified (${runReport.passedCount || 0}/${(runReport.checks || []).length})!`
                  : `Checks passed: ${runReport.passedCount || 0}/${(runReport.checks || []).length} — review suggestions below:`}
              </div>
              <div className="space-y-1.5">
                {(runReport.checks || []).map((chk, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs"
                  >
                    {chk.passed ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                    )}
                    <div>
                      <span className="font-semibold text-white">{chk.label}: </span>
                      <span className="text-slate-300">{chk.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 font-mono text-xs text-amber-200">
              {runReport.summary || runReport.error || 'Evaluation completed.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
