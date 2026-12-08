import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Code2,
  Database,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ARENA_CHALLENGES, SQL_ARENA_CHALLENGES } from '../data/codingArenaData';
import { PROGRAMMING_LANGUAGES } from '../data/codingFoundationsData';
import {
  evaluateGuidedBlanks,
  evaluateTypedQuestionAnswer,
  SQL_SANDBOX_TABLES,
} from '../utils/codeRunner';
import TypedCodingEditor, { SqlResultTable } from './TypedCodingEditor';

export default function CodingPracticeArena({
  selectedLang,
  solvedChallenges = [],
  onMarkChallengeSolved,
}) {
  const isSql = selectedLang === 'sql';
  const langMeta =
    PROGRAMMING_LANGUAGES.find((l) => l.id === selectedLang) ||
    PROGRAMMING_LANGUAGES[0];

  const [selectedChallengeId, setSelectedChallengeId] = useState(ARENA_CHALLENGES[0].id);
  const [selectedSqlId, setSelectedSqlId] = useState(SQL_ARENA_CHALLENGES[0].id);

  // Default directly to HackerRank Keyboard Editor so users type code right away!
  const [practiceStyle, setPracticeStyle] = useState('hackerRank');

  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [runReport, setRunReport] = useState(null);
  const [showBlueprint, setShowBlueprint] = useState(true);

  const [blankInputs, setBlankInputs] = useState({});
  const [blankResults, setBlankResults] = useState(null);
  const [showBlankHint, setShowBlankHint] = useState({});

  const solvedSet = useMemo(() => new Set(solvedChallenges), [solvedChallenges]);

  const activeChallenge = useMemo(
    () =>
      ARENA_CHALLENGES.find((c) => c.id === selectedChallengeId) || ARENA_CHALLENGES[0],
    [selectedChallengeId]
  );

  const activeSqlChallenge = useMemo(
    () =>
      SQL_ARENA_CHALLENGES.find((c) => c.id === selectedSqlId) || SQL_ARENA_CHALLENGES[0],
    [selectedSqlId]
  );

  const activeProblemObj = useMemo(() => {
    if (isSql) {
      return { ...activeSqlChallenge, isSql: true, defaultLanguage: 'sql' };
    }
    return { ...activeChallenge, isSql: false, defaultLanguage: selectedLang };
  }, [isSql, activeSqlChallenge, activeChallenge, selectedLang]);

  const activeGuidedConfig = useMemo(() => {
    if (isSql) return null;
    const cfg = activeChallenge.codecademyByLang || {};
    if (cfg[selectedLang]) return cfg[selectedLang];
    const template =
      typeof cfg._defaultTemplate === 'function'
        ? cfg._defaultTemplate(selectedLang)
        : '';
    return {
      template,
      blanks: cfg._defaultBlanks || [],
    };
  }, [activeChallenge, selectedLang, isSql]);

  useEffect(() => {
    setRunReport(null);
    setBlankInputs({});
    setBlankResults(null);
    setShowBlankHint({});
    if (isSql) {
      setCode(activeSqlChallenge.starterSql);
      setPracticeStyle('hackerRank');
    } else {
      setCode(activeChallenge.starterByLang[selectedLang] || '');
    }
  }, [selectedLang, selectedChallengeId, selectedSqlId, isSql, activeChallenge, activeSqlChallenge]);

  const totalPossibleXp = useMemo(
    () =>
      ARENA_CHALLENGES.reduce((s, c) => s + c.points, 0) +
      SQL_ARENA_CHALLENGES.reduce((s, c) => s + c.points, 0),
    []
  );

  const earnedXp = useMemo(() => {
    const all = [...ARENA_CHALLENGES, ...SQL_ARENA_CHALLENGES];
    return all.reduce((sum, ch) => (solvedSet.has(ch.id) ? sum + ch.points : sum), 0);
  }, [solvedSet]);

  const handleResetCode = () => {
    setRunReport(null);
    setCode(
      isSql
        ? activeSqlChallenge.starterSql
        : activeChallenge.starterByLang[selectedLang] || ''
    );
  };

  const handleLoadSolution = () => {
    setRunReport(null);
    setCode(
      isSql
        ? activeSqlChallenge.solutionSql
        : activeChallenge.solutionByLang[selectedLang] || ''
    );
  };

  const handleRunHackerRankCode = async () => {
    setIsRunning(true);
    const report = await evaluateTypedQuestionAnswer(activeProblemObj, {
      language: selectedLang,
      code,
    });
    setIsRunning(false);
    setRunReport(report);
    if (report.passed) {
      onMarkChallengeSolved?.(activeProblemObj.id);
    }
  };

  const handleCheckGuidedBlanks = () => {
    if (!activeGuidedConfig) return;
    const evals = evaluateGuidedBlanks(activeGuidedConfig.blanks, blankInputs);
    setBlankResults(evals);
    if (evals.length > 0 && evals.every((r) => r.passed)) {
      onMarkChallengeSolved?.(activeChallenge.id);
    }
  };

  const handleFillGuidedAnswers = () => {
    if (!activeGuidedConfig) return;
    const filled = {};
    for (const b of activeGuidedConfig.blanks) {
      filled[b.id] = b.accepted[0];
    }
    setBlankInputs(filled);
    setBlankResults(null);
  };

  const currentItems = isSql ? SQL_ARENA_CHALLENGES : ARENA_CHALLENGES;
  const activeItemId = isSql ? activeSqlChallenge.id : activeChallenge.id;
  const setItemId = isSql ? setSelectedSqlId : setSelectedChallengeId;
  const activeDetails = isSql ? activeSqlChallenge : activeChallenge;

  return (
    <div className="space-y-5">
      {/* Arena Header & XP Tracker */}
      <div className="flex flex-col gap-3 rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-soft dark:border-indigo-500/30 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Trophy className="h-5 w-5 text-amber-500" />
            <span>
              Interactive Coding Lab ({isSql ? 'Live SQL Judge' : `${langMeta.name} — HackerRank & Codecademy Style`})
            </span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
            Type your full code directly from the keyboard in HackerRank IDE mode — or switch to Codecademy Step Fill to practice key logic blanks!
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-3.5 py-2 dark:bg-slate-800">
          <Award className="h-4 w-4 text-amber-500" />
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              {earnedXp} / {totalPossibleXp} XP
            </span>
            <span className="mx-1.5 text-slate-400">·</span>
            <span>
              {solvedChallenges.length}/{ARENA_CHALLENGES.length + SQL_ARENA_CHALLENGES.length} Solved
            </span>
          </div>
        </div>
      </div>

      {/* Challenge Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {currentItems.map((item) => {
          const active = item.id === activeItemId;
          const solved = solvedSet.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setItemId(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : solved
                  ? 'border border-emerald-300 bg-emerald-50/70 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {solved && (
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${active ? 'text-emerald-200' : 'text-emerald-600'}`}
                />
              )}
              <span>{item.title}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                +{item.points} XP
              </span>
            </button>
          );
        })}
      </div>

      {/* Split-Pane IDE Workspace */}
      <div className="grid gap-5 lg:grid-cols-[1fr,1.4fr]">
        {/* LEFT PANE: Problem Statement, Sample Cases & Logic Guide */}
        <section className="flex flex-col gap-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                {activeDetails.difficulty}
              </span>
              <span className="rounded-lg bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                +{activeDetails.points} XP
              </span>
              {solvedSet.has(activeDetails.id) && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Solved
                </span>
              )}
            </div>

            <h4 className="mt-2.5 text-lg font-extrabold text-slate-900 dark:text-white">
              {activeDetails.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeDetails.statement}
            </p>
          </div>

          {!isSql && (
            <>
              <div className="grid gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950/70 sm:grid-cols-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Sample Input
                  </span>
                  <p className="mt-1 text-slate-900 dark:text-slate-100">
                    {activeChallenge.sampleInput}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Sample Output
                  </span>
                  <p className="mt-1 font-bold text-emerald-700 dark:text-emerald-400">
                    {activeChallenge.sampleOutput}
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <p className="font-bold uppercase tracking-wider text-slate-500">
                  Constraints &amp; Rules
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  {activeChallenge.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {isSql && (
            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <Database className="h-3.5 w-3.5" />
                <span>Live Database Tables Used</span>
              </p>
              {activeSqlChallenge.tablesUsed.map((tblName) => {
                const rows = SQL_SANDBOX_TABLES[tblName] || [];
                const cols = rows[0] ? Object.keys(rows[0]) : [];
                return (
                  <div
                    key={tblName}
                    className="rounded-xl border border-slate-200 p-2.5 dark:border-slate-800"
                  >
                    <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                      Table:{' '}
                      <span className="text-indigo-600 dark:text-indigo-400">
                        {tblName}
                      </span>{' '}
                      ({rows.length} rows)
                    </p>
                    <SqlResultTable columns={cols} rows={rows.slice(0, 5)} />
                  </div>
                );
              })}
            </div>
          )}

          {/* Expandable Beginner Logic Guideline */}
          <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
            <button
              type="button"
              onClick={() => setShowBlueprint((s) => !s)}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                <Lightbulb className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Beginner Guideline: What Logic &amp; Why?
              </span>
              <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                {showBlueprint ? 'Hide' : 'Show'}
              </span>
            </button>

            {showBlueprint && (
              <div className="mt-2.5 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                <p>{activeDetails.whyLogic}</p>
                {!isSql && activeChallenge.stepByStep && (
                  <ol className="list-decimal space-y-1 pl-4 text-xs">
                    {activeChallenge.stepByStep.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANE: Mode Switcher + HackerRank Keyboard Editor OR Codecademy Step Fill */}
        <section className="flex flex-col gap-3">
          {!isSql && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setPracticeStyle('hackerRank')}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  practiceStyle === 'hackerRank'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Code2 className="h-4 w-4" />
                HackerRank Keyboard Editor (Write Code)
              </button>

              <button
                type="button"
                onClick={() => setPracticeStyle('codecademy')}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  practiceStyle === 'codecademy'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                Codecademy Step-by-Step Fill
              </button>
            </div>
          )}

          {practiceStyle === 'codecademy' && !isSql && activeGuidedConfig ? (
            <div className="flex flex-1 flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900 p-5 text-slate-100 shadow-card">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-300">
                    Fill the key logic blanks inside {langMeta.name}:
                  </p>
                  <button
                    type="button"
                    onClick={handleFillGuidedAnswers}
                    className="text-xs font-semibold text-amber-300 hover:underline"
                  >
                    Show Answers
                  </button>
                </div>

                <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-6 text-sky-200 sm:text-[13px]">
                  {activeGuidedConfig.template}
                </pre>

                <div className="space-y-3">
                  {activeGuidedConfig.blanks.map((blank, idx) => {
                    const evalItem = blankResults?.find((r) => r.id === blank.id);
                    const hintVisible = Boolean(showBlankHint[blank.id]);
                    return (
                      <div
                        key={blank.id}
                        className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-xs font-bold text-indigo-300">
                            Step #{idx + 1} (`{`___${blank.id}___`}`): {blank.label}
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setShowBlankHint((prev) => ({
                                ...prev,
                                [blank.id]: !prev[blank.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:underline"
                          >
                            <HelpCircle className="h-3 w-3" />
                            {hintVisible ? 'Hide Hint' : 'Hint'}
                          </button>
                        </div>

                        {hintVisible && (
                          <p className="mt-1 text-xs text-amber-200/90">{blank.hint}</p>
                        )}

                        <input
                          type="text"
                          value={blankInputs[blank.id] || ''}
                          onChange={(e) => {
                            setBlankInputs((prev) => ({
                              ...prev,
                              [blank.id]: e.target.value,
                            }));
                            setBlankResults(null);
                          }}
                          placeholder={blank.placeholder}
                          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none sm:text-sm"
                        />

                        {evalItem && (
                          <div
                            className={`mt-2 flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                              evalItem.passed
                                ? 'bg-emerald-500/15 text-emerald-200'
                                : 'bg-rose-500/15 text-rose-200'
                            }`}
                          >
                            {evalItem.passed ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                            )}
                            <div>
                              <p className="font-bold">
                                {evalItem.passed
                                  ? 'Correct logic!'
                                  : `Not quite yet — try checking "${evalItem.expectedExample}"`}
                              </p>
                              <p className="mt-0.5 text-slate-300">{evalItem.why}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <p className="text-xs text-slate-400">
                  Complete all steps to unlock +{activeChallenge.points} XP!
                </p>
                <button
                  type="button"
                  onClick={handleCheckGuidedBlanks}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Check Step Logic
                </button>
              </div>
            </div>
          ) : (
            <TypedCodingEditor
              problem={activeProblemObj}
              language={selectedLang}
              code={code}
              runReport={runReport}
              isRunning={isRunning}
              allowLanguageSwitch={false}
              allowLoadSolution={true}
              showSqlTablePreview={false}
              onCodeChange={setCode}
              onRun={handleRunHackerRankCode}
              onReset={handleResetCode}
              onLoadSolution={handleLoadSolution}
            />
          )}
        </section>
      </div>
    </div>
  );
}
