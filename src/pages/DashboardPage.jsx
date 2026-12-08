import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Code2,
  Filter,
  Layers,
  Search,
  Shuffle,
  Sparkles,
  Target,
  X,
  Youtube,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import CustomSearchExamBanner from '../components/CustomSearchExamBanner';
import ExamCard from '../components/ExamCard';
import Navbar from '../components/Navbar';
import RecentActivitySection from '../components/RecentActivitySection';
import { useExams } from '../context/useExams';
import { POPULAR_SEARCH_SUGGESTIONS } from '../utils/examGenerator';

const PAGE_BATCH_SIZE = 18;

export default function DashboardPage() {
  const { categories, allIndexedExams, dashboardStats } = useExams();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);

  useEffect(() => {
    const paramQ = searchParams.get('q');
    if (paramQ) {
      setSelectedCategory('all');
      setSelectedDifficulty('All');
      setSearchQuery(paramQ);
    }
  }, [searchParams]);

  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const categoryCounts = useMemo(() => {
    const counts = { all: allIndexedExams.length };
    for (const exam of allIndexedExams) {
      counts[exam.category] = (counts[exam.category] || 0) + 1;
    }
    return counts;
  }, [allIndexedExams]);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const tokens = q
      .split(/\s+/)
      .filter((t) => t.length > 0 && !['exam', 'test', 'mock'].includes(t));

    const results = [];

    for (const exam of allIndexedExams) {
      if (selectedCategory !== 'all' && exam.category !== selectedCategory) continue;
      if (selectedDifficulty !== 'All' && exam.difficulty !== selectedDifficulty) continue;

      if (!q) {
        results.push({ exam, score: 0 });
        continue;
      }

      const hay =
        exam.searchText ||
        `${exam.title} ${exam.categoryLabel} ${exam.patternLabel || ''} ${(exam.tags || []).join(' ')}`.toLowerCase();

      if (hay.includes(q)) {
        // Boost direct phrase match and non-directory featured exams slightly
        const titleLower = exam.title.toLowerCase();
        const score = (titleLower.includes(q) ? 10 : 5) + (!exam.isDirectoryExam ? 2 : 0);
        results.push({ exam, score });
      } else if (tokens.length > 0 && tokens.every((t) => hay.includes(t))) {
        const titleLower = exam.title.toLowerCase();
        const titleHits = tokens.filter((t) => titleLower.includes(t)).length;
        const score = titleHits * 2 + (!exam.isDirectoryExam ? 1 : 0);
        results.push({ exam, score });
      }
    }

    if (q) {
      results.sort((a, b) => b.score - a.score);
    }

    return results.map((r) => r.exam);
  }, [allIndexedExams, searchQuery, selectedCategory, selectedDifficulty]);

  const visibleExams = useMemo(
    () => filteredExams.slice(0, visibleCount),
    [filteredExams, visibleCount]
  );

  const remainingCount = Math.max(0, filteredExams.length - visibleExams.length);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedDifficulty('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-[1640px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        {/* Hero Overview Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/10" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {dashboardStats.totalExams.toLocaleString()}+ Company &amp; Govt Exams
                  Indexed
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
                Master Government Exams, Placements &amp; Coding Interviews
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Search across 250+ global, USA &amp; Indian companies and 105+ central &amp;
                state government exams with authentic marking schemes, negative marking,
                and freshly randomized questions on every single attempt.
              </p>
            </div>

            {/* Compact Overview Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[440px] lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Indexed Exams</span>
                </div>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {dashboardStats.totalExams.toLocaleString()}+
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Shuffle className="h-3.5 w-3.5 text-sky-500" />
                  <span>Question Engine</span>
                </div>
                <p className="mt-1.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  Dynamic
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Attempts</span>
                </div>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {dashboardStats.totalAttempts}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Target className="h-3.5 w-3.5 text-amber-500" />
                  <span>Best Score</span>
                </div>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {dashboardStats.totalAttempts > 0
                    ? `${dashboardStats.bestScorePercentage}%`
                    : '—'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Learn & Video Practice Entry Cards */}
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <Link
            to="/learn?tab=videos"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-rose-200/80 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-card dark:border-rose-500/25 dark:bg-slate-900 sm:p-5"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
                <Youtube className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-flex rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                  39+ Govt &amp; Coding Channels + Exam Playlists
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900 group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                  YouTube Channels &amp; Video Playlist Hub
                </h2>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                  Find RRB NTPC/ALP, SBI, IBPS, SSC, UPSC &amp; Coding playlists or search &amp; save your own videos.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-rose-600" />
          </Link>

          <Link
            to="/learn?tab=coding"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-card dark:border-indigo-500/25 dark:bg-slate-900 sm:p-5"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-flex rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  HackerRank &amp; Codecademy Style · 9 Languages
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Beginner Coding &amp; Interactive Lab
                </h2>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                  Step-by-step logic lessons, fill-in-the-logic blanks, live JS/SQL test judge &amp; side-by-side compare.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600" />
          </Link>
        </section>

        {/* Category Filters & Search Controls */}
        <section className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 12,000+ exams: Google aptitude, RRB Station Master, BPSC, Deloitte..."
                aria-label="Search any exam"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                Difficulty:
              </span>
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedDifficulty === diff
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Search Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Popular searches:
            </span>
            {POPULAR_SEARCH_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedDifficulty('All');
                  setSearchQuery(suggestion);
                }}
                className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Exam categories">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {(categoryCounts[cat.id] || 0).toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Instant Tailored Exam Match Banner for Any Search Query */}
        <section className="mt-6">
          <CustomSearchExamBanner searchQuery={searchQuery} />

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              {searchQuery.trim()
                ? 'Matching Company & Govt Exams'
                : categories.find((c) => c.id === selectedCategory)?.label ||
                  'Available Exams'}
              <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                (Showing {visibleExams.length} of {filteredExams.length.toLocaleString()})
              </span>
            </h2>
            {(selectedCategory !== 'all' || selectedDifficulty !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
              >
                Reset filters
              </button>
            )}
          </div>

          {visibleExams.length === 0 ? (
            searchQuery.trim().length >= 2 ? (
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 text-center dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  No indexed directory title matched &ldquo;{searchQuery}&rdquo; directly—use
                  the{' '}
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    Instant Tailored Exam
                  </span>{' '}
                  card above to generate and attend it with company/govt-specific rules!
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 py-14 text-center dark:border-slate-700 dark:bg-slate-900/50">
                <Award className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  No exams match your filters
                </h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  Try clearing your filters or searching any company or government exam name.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Show All Exams
                </button>
              </div>
            )
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {visibleExams.map((exam) => (
                  <ExamCard key={exam.id} exam={exam} />
                ))}
              </div>

              {remainingCount > 0 && (
                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 24)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                  >
                    <ChevronDown className="h-4 w-4" />
                    <span>
                      Load More Exams ({remainingCount.toLocaleString()} more available)
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Recent Activity & Best Scores */}
        <RecentActivitySection />
      </main>
    </div>
  );
}
