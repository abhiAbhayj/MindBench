import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Columns2,
  Compass,
  Database,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Terminal,
  Youtube,
  Zap,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BEGINNER_FOUNDATIONS,
  GENERAL_LANGUAGE_IDS,
  PROGRAMMING_LANGUAGES,
  SQL_BEGINNER_TRACK,
} from '../data/codingFoundationsData';
import { GUIDED_EXERCISES, LOGIC_PLAYBOOK } from '../data/codingLogicPlaybookData';
import CodeBlock from './CodeBlock';
import CodingPracticeArena from './CodingPracticeArena';

const SUB_TABS = [
  { id: 'arena', label: 'Practice Lab', icon: Terminal },
  { id: 'foundations', label: 'Basics (From Zero)', icon: BookOpen },
  { id: 'playbook', label: 'Which Logic & Why?', icon: Compass },
  { id: 'exercises', label: 'Walkthroughs', icon: Zap },
];

export default function CodingBeginnerGuide({
  completedLessons,
  solvedChallenges = [],
  onToggleLessonComplete,
  onMarkChallengeSolved,
  onSwitchToVideos,
}) {
  const [searchParams] = useSearchParams();
  const [selectedLang, setSelectedLang] = useState('javascript');
  const [compareLang, setCompareLang] = useState('');
  const [activeSubTab, setActiveSubTab] = useState(
    searchParams.get('sub') || 'arena'
  );
  const [sqlSubTab, setSqlSubTab] = useState('arena');
  const [showLangInfo, setShowLangInfo] = useState(false);

  useEffect(() => {
    const paramSub = searchParams.get('sub');
    if (paramSub && ['arena', 'foundations', 'playbook', 'exercises'].includes(paramSub)) {
      setActiveSubTab(paramSub);
    }
  }, [searchParams]);

  const [selectedFoundationId, setSelectedFoundationId] = useState(
    BEGINNER_FOUNDATIONS[0].id
  );
  const [selectedPlaybookId, setSelectedPlaybookId] = useState(LOGIC_PLAYBOOK[0].id);
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedCode, setRevealedCode] = useState({});

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  const langMeta = useMemo(
    () =>
      PROGRAMMING_LANGUAGES.find((l) => l.id === selectedLang) ||
      PROGRAMMING_LANGUAGES[0],
    [selectedLang]
  );

  const activeFoundation = useMemo(
    () =>
      BEGINNER_FOUNDATIONS.find((f) => f.id === selectedFoundationId) ||
      BEGINNER_FOUNDATIONS[0],
    [selectedFoundationId]
  );

  const activePattern = useMemo(
    () =>
      LOGIC_PLAYBOOK.find((p) => p.id === selectedPlaybookId) || LOGIC_PLAYBOOK[0],
    [selectedPlaybookId]
  );

  const isSqlMode = selectedLang === 'sql';
  const showSideBySide =
    !isSqlMode && Boolean(compareLang) && compareLang !== selectedLang;

  const foundationProgressCount = BEGINNER_FOUNDATIONS.filter((f) =>
    completedSet.has(f.id)
  ).length;

  const toggleHint = (id) =>
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleCode = (id) =>
    setRevealedCode((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-5">
      {/* Compact Single Control Toolbar (Tabs + Language Selector + Guide Info) */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Sub-Tabs (Scrollable single row on mobile) */}
          <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
            {isSqlMode ? (
              <>
                <button
                  type="button"
                  onClick={() => setSqlSubTab('arena')}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    sqlSubTab === 'arena'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Terminal className="h-4 w-4" />
                  <span>Live SQL Workbench</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSqlSubTab('lessons')}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    sqlSubTab === 'lessons'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Database className="h-4 w-4" />
                  <span>SQL Execution Guide</span>
                </button>
              </>
            ) : (
              SUB_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSubTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })
            )}
          </div>

          {/* Language Picker + Optional Compare + Language Guide Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <select
                value={selectedLang}
                onChange={(e) => {
                  const nextLang = e.target.value;
                  setSelectedLang(nextLang);
                  if (compareLang === nextLang) setCompareLang('');
                }}
                aria-label="Choose programming language"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:text-sm"
              >
                {PROGRAMMING_LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name} ({lang.fileExt})
                  </option>
                ))}
              </select>
            </div>

            {!isSqlMode && activeSubTab !== 'arena' && (
              <div className="flex items-center gap-1.5">
                <Columns2 className="h-4 w-4 text-slate-400" />
                <select
                  value={compareLang}
                  onChange={(e) => setCompareLang(e.target.value)}
                  aria-label="Compare side by side"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="">Compare: Off</option>
                  {PROGRAMMING_LANGUAGES.filter(
                    (l) => GENERAL_LANGUAGE_IDS.includes(l.id) && l.id !== selectedLang
                  ).map((l) => (
                    <option key={l.id} value={l.id}>
                      vs {l.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowLangInfo((s) => !s)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <Info className="h-3.5 w-3.5 text-indigo-500" />
              <span className="hidden sm:inline">{langMeta.name} Tip</span>
              {showLangInfo ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Language Orientation Strip */}
        {showLangInfo && (
          <div className="mt-3 grid gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/70 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                How {langMeta.name} Thinks
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {langMeta.mentalModel}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Why Learn {langMeta.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {langMeta.whyLearn}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                #1 Beginner Tip ({langMeta.bestFor})
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {langMeta.beginnerTip}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* SQL Track OR General Programming Track */}
      {isSqlMode ? (
        <section className="space-y-5">
          {sqlSubTab === 'arena' ? (
            <CodingPracticeArena
              selectedLang="sql"
              solvedChallenges={solvedChallenges}
              onMarkChallengeSolved={onMarkChallengeSolved}
            />
          ) : (
            <>
              {/* SQL Query Execution Order Visual */}
              <div className="rounded-3xl border border-emerald-200/90 bg-white p-5 shadow-soft dark:border-emerald-500/30 dark:bg-slate-900 sm:p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  <Database className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <span>Secret to Mastering SQL: The True Execution Order</span>
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                  Even though you type <code className="font-mono font-semibold">SELECT</code> first, the database executes clauses in this exact step-by-step order:
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                  {SQL_BEGINNER_TRACK.executionOrder.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 font-mono text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <p className="mt-2 font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {item.clause}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

          {/* SQL Guided Lessons */}
          <div className="grid gap-6 lg:grid-cols-2">
            {SQL_BEGINNER_TRACK.lessons.map((lesson) => (
              <article
                key={lesson.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {lesson.title}
                  </h4>

                  <div className="mt-3 space-y-2.5 text-sm">
                    <div className="rounded-xl bg-indigo-50/70 p-3 dark:bg-indigo-500/10">
                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        What Logic to Use
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                        {lesson.whatLogic}
                      </p>
                    </div>

                    <div className="rounded-xl bg-emerald-50/70 p-3 dark:bg-emerald-500/10">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Why Use It?
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                        {lesson.whyUseIt}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        How to Write Step-by-Step
                      </p>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                        {lesson.howToWrite.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>
                        <strong>Common Mistake:</strong> {lesson.commonMistake}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <CodeBlock
                    codeSnippet={{
                      language: 'sql',
                      code: lesson.code,
                      testCase: lesson.testCase,
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
            </>
          )}
        </section>
      ) : (
        <section className="space-y-5">
          {activeSubTab === 'foundations' && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <span>Zero-to-Hero Coding Basics ({langMeta.name})</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {foundationProgressCount}/{BEGINNER_FOUNDATIONS.length} Done
              </span>
            </div>
          )}

          {/* SUB-TAB 1: BEGINNER FOUNDATIONS */}
          {activeSubTab === 'foundations' && (
            <div className="grid gap-5 lg:grid-cols-[270px,minmax(0,1fr)]">
              {/* Topic Navigation Sidebar (Horizontal scroll pills on mobile, vertical list on desktop) */}
              <aside className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-20 lg:h-fit">
                <p className="hidden px-2 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400 lg:block">
                  Core Building Blocks
                </p>
                <div className="flex flex-nowrap gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:flex-col lg:overflow-visible lg:pb-0">
                  {BEGINNER_FOUNDATIONS.map((item) => {
                    const active = item.id === activeFoundation.id;
                    const done = completedSet.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedFoundationId(item.id)}
                        className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                          active
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        {done && (
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-emerald-200' : 'text-emerald-500'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Active Foundation Lesson */}
              <article className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <Layers className="h-3.5 w-3.5" />
                      {langMeta.name} Lesson
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                      {activeFoundation.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {activeFoundation.shortDesc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLessonComplete(activeFoundation.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      completedSet.has(activeFoundation.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {completedSet.has(activeFoundation.id)
                      ? 'Completed'
                      : 'Mark Understood'}
                  </button>
                </div>

                {/* Real-World Analogy */}
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                      Easy Real-Life Analogy
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      {activeFoundation.analogy}
                    </p>
                  </div>
                </div>

                {/* How to Write / What Logic / Why Use It */}
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      1. How to Write It
                    </p>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      {activeFoundation.howToWrite.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      2. What Logic Should Be Used?
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      {activeFoundation.whatLogic}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      3. Why Should You Use It?
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      {activeFoundation.whyUseIt}
                    </p>
                  </div>
                </div>

                {/* Common Mistake Warning */}
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200 sm:text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    <strong>Watch Out (Common Beginner Mistake):</strong>{' '}
                    {activeFoundation.commonMistake}
                  </span>
                </div>

                {/* Code Example (Single or Side-by-Side Comparison) */}
                <div className={`mt-5 grid gap-4 ${showSideBySide ? 'xl:grid-cols-2' : ''}`}>
                  <div>
                    {showSideBySide && (
                      <p className="mb-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {langMeta.name} Version
                      </p>
                    )}
                    <CodeBlock
                      codeSnippet={{
                        language: selectedLang,
                        code: activeFoundation.codeByLang[selectedLang]?.code,
                        testCase: activeFoundation.codeByLang[selectedLang]?.testCase,
                      }}
                    />
                  </div>

                  {showSideBySide && (
                    <div>
                      <p className="mb-1 text-xs font-bold text-teal-600 dark:text-teal-400">
                        {
                          PROGRAMMING_LANGUAGES.find((l) => l.id === compareLang)
                            ?.name
                        }{' '}
                        Comparison
                      </p>
                      <CodeBlock
                        codeSnippet={{
                          language: compareLang,
                          code: activeFoundation.codeByLang[compareLang]?.code,
                          testCase: activeFoundation.codeByLang[compareLang]?.testCase,
                        }}
                      />
                    </div>
                  )}
                </div>
              </article>
            </div>
          )}

          {/* SUB-TAB 2: LOGIC PLAYBOOK ("WHICH LOGIC & WHY?") */}
          {activeSubTab === 'playbook' && (
            <div className="space-y-4">
              {/* Quick Chooser (Horizontal scroll on mobile, 4-col grid on desktop) */}
              <div className="flex flex-nowrap gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
                {LOGIC_PLAYBOOK.map((pattern) => {
                  const active = pattern.id === activePattern.id;
                  return (
                    <button
                      key={pattern.id}
                      type="button"
                      onClick={() => setSelectedPlaybookId(pattern.id)}
                      className={`w-60 shrink-0 rounded-2xl border p-3.5 text-left transition-all sm:w-auto ${
                        active
                          ? 'border-indigo-500 bg-indigo-50/80 shadow-sm dark:border-indigo-400 dark:bg-indigo-500/15'
                          : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <span className="inline-flex rounded-md bg-indigo-100 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                        {pattern.badge}
                      </span>
                      <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                        {pattern.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                        {pattern.whenAskFor}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Pattern Deep-Dive */}
              <article className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
                        {activePattern.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Use when asked: {activePattern.whenAskFor}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                      {activePattern.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activePattern.problemClues.map((clue) => (
                      <span
                        key={clue}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {clue}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Brute Force vs Smart Logic */}
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-500/30 dark:bg-rose-950/20">
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      Slow / Naive Beginner Trap
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activePattern.naiveApproach}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/20">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Smart Logic &amp; Why It Is Better
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong>{activePattern.smartLogic}</strong> {activePattern.whyBetter}
                    </p>
                  </div>
                </div>

                {/* Step-by-Step Thinking Blueprint + Dry Run */}
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      How to Write It (Step-by-Step Blueprint)
                    </p>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      {activePattern.thinkingSteps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-500/30 dark:bg-amber-950/20">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      Walkthrough Dry Run (Paper Trace)
                    </p>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                      {activePattern.dryRun}
                    </p>
                  </div>
                </div>

                {/* Pattern Code */}
                <div className={`mt-5 grid gap-4 ${showSideBySide ? 'xl:grid-cols-2' : ''}`}>
                  <div>
                    {showSideBySide && (
                      <p className="mb-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {langMeta.name} Implementation
                      </p>
                    )}
                    <CodeBlock
                      codeSnippet={{
                        language: selectedLang,
                        code: activePattern.codeByLang[selectedLang]?.code,
                        testCase: activePattern.codeByLang[selectedLang]?.testCase,
                      }}
                    />
                  </div>
                  {showSideBySide && (
                    <div>
                      <p className="mb-1 text-xs font-bold text-teal-600 dark:text-teal-400">
                        {
                          PROGRAMMING_LANGUAGES.find((l) => l.id === compareLang)
                            ?.name
                        }{' '}
                        Comparison
                      </p>
                      <CodeBlock
                        codeSnippet={{
                          language: compareLang,
                          code: activePattern.codeByLang[compareLang]?.code,
                          testCase: activePattern.codeByLang[compareLang]?.testCase,
                        }}
                      />
                    </div>
                  )}
                </div>
              </article>
            </div>
          )}

          {/* SUB-TAB 3: GUIDED PRACTICE EXERCISES */}
          {activeSubTab === 'exercises' && (
            <div className="space-y-5">
              {GUIDED_EXERCISES.map((ex, index) => {
                const hintOpen = Boolean(revealedHints[ex.id]);
                const codeOpen = Boolean(revealedCode[ex.id]);

                return (
                  <article
                    key={ex.id}
                    className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                            Exercise #{index + 1}
                          </span>
                          <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                            {ex.difficulty}
                          </span>
                          <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            Pattern: {ex.pattern}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                          {ex.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {ex.problemStatement}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => toggleHint(ex.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
                        >
                          <HelpCircle className="h-4 w-4" />
                          <span>
                            {hintOpen ? 'Hide Thinking Steps' : '1. How to Think'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleCode(ex.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                        >
                          {codeOpen ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                          <span>
                            {codeOpen
                              ? `Hide ${langMeta.name} Solution`
                              : `2. Reveal ${langMeta.name} Solution`}
                          </span>
                        </button>
                      </div>
                    </div>

                    {hintOpen && (
                      <div className="mt-4 grid gap-3 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-500/30 dark:bg-amber-950/20 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                            Step-by-Step Logic Blueprint
                          </p>
                          <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                            {ex.howToThink.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ol>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                            Why This Logic Works Best
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                            {ex.whyThisLogic}
                          </p>
                        </div>
                      </div>
                    )}

                    {codeOpen && (
                      <div className={`mt-4 grid gap-4 ${showSideBySide ? 'xl:grid-cols-2' : ''}`}>
                        <CodeBlock
                          codeSnippet={{
                            language: selectedLang,
                            code: ex.codeByLang[selectedLang]?.code,
                            testCase: ex.codeByLang[selectedLang]?.testCase,
                          }}
                        />
                        {showSideBySide && (
                          <CodeBlock
                            codeSnippet={{
                              language: compareLang,
                              code: ex.codeByLang[compareLang]?.code,
                              testCase: ex.codeByLang[compareLang]?.testCase,
                            }}
                          />
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* SUB-TAB 3: INTERACTIVE PRACTICE LAB (HACKERRANK / CODECADEMY) */}
          {activeSubTab === 'arena' && (
            <CodingPracticeArena
              selectedLang={selectedLang}
              solvedChallenges={solvedChallenges}
              onMarkChallengeSolved={onMarkChallengeSolved}
            />
          )}
        </section>
      )}

      {/* Next Step Callout: Watch Video or Attempt Coding Exam */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-5 shadow-soft dark:border-indigo-500/30 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/30 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span>Ready to Test What You Learned?</span>
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
            Watch beginner video walkthroughs from top channels or try a timed Coding / SQL test.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onSwitchToVideos}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-xs font-semibold text-rose-700 shadow-sm hover:bg-rose-50 dark:border-rose-500/30 dark:bg-slate-900 dark:text-rose-300 sm:text-sm"
          >
            <Youtube className="h-4 w-4" />
            Browse YouTube Video Channels
          </button>
          <Link
            to={`/?q=${encodeURIComponent(isSqlMode ? 'SQL' : langMeta.name)}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 sm:text-sm"
          >
            <Play className="h-4 w-4 fill-current" />
            Practice {langMeta.name} Mock Test
          </Link>
        </div>
      </section>
    </div>
  );
}
