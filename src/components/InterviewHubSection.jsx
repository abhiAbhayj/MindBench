import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ALL_INTERVIEW_COMPANIES,
  getCompanyInterviewProfile,
  INTERVIEW_ROUNDS,
  INTERVIEW_TIER_FILTERS,
  POPULAR_INTERVIEW_COMPANIES,
} from '../data/companyInterviewsData';
import ExamLogo from './ExamLogo';
import InterviewQuestionCard from './InterviewQuestionCard';

const SIDEBAR_INITIAL_BATCH = 40;

export default function InterviewHubSection({
  selectedCompanySlug,
  onSelectCompany,
  selectedRound,
  onSelectRound,
  interviewProgress,
  onToggleBookmarkCompany,
  onToggleReviewedQuestion,
  onSaveQuestionNote,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [isMobilePickerOpen, setIsMobilePickerOpen] = useState(false);
  const [visibleSidebarCount, setVisibleSidebarCount] = useState(SIDEBAR_INITIAL_BATCH);

  const bookmarkedSet = useMemo(
    () => new Set(interviewProgress.bookmarkedCompanies || []),
    [interviewProgress.bookmarkedCompanies]
  );

  const reviewedSet = useMemo(
    () => new Set(interviewProgress.reviewedQuestions || []),
    [interviewProgress.reviewedQuestions]
  );

  const filteredCompanies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_INTERVIEW_COMPANIES.filter((company) => {
      if (showBookmarkedOnly && !bookmarkedSet.has(company.slug)) return false;
      if (selectedTier === 'flagship' && !company.isFlagship) return false;
      if (
        selectedTier !== 'all' &&
        selectedTier !== 'flagship' &&
        company.tier !== selectedTier
      ) {
        return false;
      }
      if (!query) return true;
      return company.searchText.includes(query);
    });
  }, [searchQuery, selectedTier, showBookmarkedOnly, bookmarkedSet]);

  useEffect(() => {
    setVisibleSidebarCount(SIDEBAR_INITIAL_BATCH);
  }, [searchQuery, selectedTier, showBookmarkedOnly]);

  const activeCompanyProfile = useMemo(
    () => getCompanyInterviewProfile(selectedCompanySlug),
    [selectedCompanySlug]
  );

  // Track which question IDs are expanded inside the active company dossier
  const [expandedIds, setExpandedIds] = useState({});

  useEffect(() => {
    // Expand the first 2 questions automatically when switching companies so candidate replies show right away
    const defaults = {};
    activeCompanyProfile.questions.slice(0, 2).forEach((q) => {
      defaults[q.id] = true;
    });
    setExpandedIds(defaults);
  }, [activeCompanyProfile.slug]);

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return activeCompanyProfile.questions.filter((q) => {
      if (selectedRound !== 'all' && q.round !== selectedRound) return false;
      if (!query) return true;
      // If the user explicitly typed the active company name, show all rounds for that company
      if (activeCompanyProfile.name.toLowerCase().includes(query)) return true;
      const text = `${q.roundLabel} ${q.interviewerQuestion} ${q.candidateReply} ${q.whyTheyAsk} ${q.round}`.toLowerCase();
      return text.includes(query);
    });
  }, [activeCompanyProfile, selectedRound, searchQuery]);

  // Fallback if search matched the company's sector/overview but not a specific Q string
  const displayedQuestions =
    filteredQuestions.length > 0
      ? filteredQuestions
      : activeCompanyProfile.questions.filter(
          (q) => selectedRound === 'all' || q.round === selectedRound
        );

  const quickChipCompanies = useMemo(() => {
    if (searchQuery.trim() || selectedTier !== 'all' || showBookmarkedOnly) {
      return filteredCompanies.slice(0, 14);
    }
    const popularMap = new Map(ALL_INTERVIEW_COMPANIES.map((c) => [c.slug, c]));
    return POPULAR_INTERVIEW_COMPANIES.map((slug) => popularMap.get(slug)).filter(
      Boolean
    );
  }, [filteredCompanies, searchQuery, selectedTier, showBookmarkedOnly]);

  const handleToggleExpand = (questionId) => {
    setExpandedIds((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const allDisplayedExpanded =
    displayedQuestions.length > 0 &&
    displayedQuestions.every((q) => Boolean(expandedIds[q.id]));

  const handleToggleExpandAll = () => {
    if (allDisplayedExpanded) {
      setExpandedIds({});
    } else {
      const next = {};
      displayedQuestions.forEach((q) => {
        next[q.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const handlePickCompany = (slug) => {
    onSelectCompany(slug);
    setIsMobilePickerOpen(false);
  };

  const isCompanyBookmarked = bookmarkedSet.has(activeCompanyProfile.slug);
  const reviewedForCompany = activeCompanyProfile.questions.filter((q) =>
    reviewedSet.has(q.id)
  ).length;
  const totalForCompany = activeCompanyProfile.questions.length;
  const companyProgressPct =
    totalForCompany > 0
      ? Math.round((reviewedForCompany / totalForCompany) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Top Search + Tier Filters */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or topic: Google, Amazon, TCS, Infosys, Robosoft, HR, SQL..."
              aria-label="Search company interview questions"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-slate-950"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowBookmarkedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                showBookmarkedOnly
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Saved ({bookmarkedSet.size})</span>
            </button>

            <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {filteredCompanies.length} Companies
            </span>
          </div>
        </div>

        {/* Company Category / Tier Pills */}
        <div className="mt-3 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0">
          {INTERVIEW_TIER_FILTERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier.id)}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedTier === tier.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </section>

      {/* Mobile & Tablet Company Switcher (< 1024px) */}
      <section className="space-y-2.5 lg:hidden">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <div className="flex min-w-0 items-center gap-2.5">
            <ExamLogo exam={activeCompanyProfile} size="sm" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Viewing Company
              </p>
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {activeCompanyProfile.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobilePickerOpen((prev) => !prev)}
            aria-expanded={isMobilePickerOpen}
            aria-controls="mobile-company-picker"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <span>Browse ({filteredCompanies.length})</span>
            {isMobilePickerOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Expandable Searchable Mobile Company Grid (right under Browse button) */}
        {isMobilePickerOpen && (
          <div
            id="mobile-company-picker"
            className="rounded-2xl border border-indigo-200/80 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Select Company ({filteredCompanies.length})
              </span>
              <button
                type="button"
                onClick={() => setIsMobilePickerOpen(false)}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400"
              >
                Done
              </button>
            </div>
            {filteredCompanies.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                No companies match your search filter.
              </p>
            ) : (
              <div className="max-h-[45vh] space-y-1.5 overflow-y-auto overscroll-contain pr-1">
                {filteredCompanies.slice(0, visibleSidebarCount).map((comp) => {
                  const isActive = comp.slug === activeCompanyProfile.slug;
                  return (
                    <button
                      key={comp.slug}
                      type="button"
                      onClick={() => handlePickCompany(comp.slug)}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-500/15'
                          : 'border-slate-100 bg-slate-50/60 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <ExamLogo exam={comp} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                            {comp.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {comp.sectorLabel}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                        {comp.questionCount} Qs
                      </span>
                    </button>
                  );
                })}
                {visibleSidebarCount < filteredCompanies.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleSidebarCount((prev) => prev + SIDEBAR_INITIAL_BATCH)
                    }
                    className="w-full rounded-xl bg-slate-100 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Load More Companies ({filteredCompanies.length - visibleSidebarCount}{' '}
                    remaining)
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick Horizontal Company Chips for 1-Tap Switching */}
        <div className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {quickChipCompanies.map((comp) => {
            const isActive = comp.slug === activeCompanyProfile.slug;
            return (
              <button
                key={comp.slug}
                type="button"
                onClick={() => handlePickCompany(comp.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-400 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span className="truncate max-w-[140px]">{comp.name}</span>
                {comp.isFlagship && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Master-Detail Workspace */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Desktop Sticky Company Directory Sidebar */}
        <aside className="hidden lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100vh-6.5rem)] lg:w-[340px] lg:shrink-0 lg:flex-col lg:overflow-hidden lg:rounded-2xl lg:border lg:border-slate-200/90 lg:bg-white lg:shadow-soft dark:lg:border-slate-800 dark:lg:bg-slate-900 xl:w-[380px]">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 dark:border-slate-800">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <BriefcaseBusiness className="h-4 w-4 text-indigo-500" />
              <span>Companies ({filteredCompanies.length})</span>
            </h2>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              HR &amp; Tech Replies
            </span>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {filteredCompanies.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  No matching companies
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTier('all');
                    setShowBookmarkedOnly(false);
                  }}
                  className="mt-2 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                {filteredCompanies.slice(0, visibleSidebarCount).map((comp) => {
                  const isActive = comp.slug === activeCompanyProfile.slug;
                  const isBookmarked = bookmarkedSet.has(comp.slug);

                  return (
                    <button
                      key={comp.slug}
                      type="button"
                      onClick={() => handlePickCompany(comp.slug)}
                      className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/70 shadow-sm dark:border-indigo-400 dark:bg-indigo-500/15'
                          : 'border-transparent hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-800 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <ExamLogo exam={comp} size="sm" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                              {comp.name}
                            </p>
                            {comp.isFlagship && (
                              <span
                                title="Flagship curated company interview pack"
                                className="inline-flex shrink-0 items-center rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                              >
                                Top
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {comp.sectorLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {isBookmarked && (
                          <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                        )}
                        <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {comp.questionCount}
                        </span>
                      </div>
                    </button>
                  );
                })}

                {visibleSidebarCount < filteredCompanies.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleSidebarCount((prev) => prev + SIDEBAR_INITIAL_BATCH)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Show More ({filteredCompanies.length - visibleSidebarCount} more)
                  </button>
                )}
              </>
            )}
          </div>
        </aside>

        {/* Active Company Interview Dossier Workspace */}
        <div className="min-w-0 flex-1 space-y-5">
          {/* Selected Company Overview Card */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-3.5">
                <ExamLogo exam={activeCompanyProfile} size="lg" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {activeCompanyProfile.name} Interview Q&amp;As
                    </h2>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 text-xs font-semibold ${activeCompanyProfile.tierBadgeClass}`}
                    >
                      {activeCompanyProfile.tierLabel}
                    </span>
                    {activeCompanyProfile.isFlagship && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <Sparkles className="h-3 w-3" />
                        Signature Company Pack
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                    Domain Focus: {activeCompanyProfile.sectorLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBookmarkCompany(activeCompanyProfile.slug)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    isCompanyBookmarked
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isCompanyBookmarked ? 'fill-amber-400 text-amber-500' : ''
                    }`}
                  />
                  <span>{isCompanyBookmarked ? 'Saved' : 'Save Company'}</span>
                </button>

                <Link
                  to={`/?q=${encodeURIComponent(activeCompanyProfile.name)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
                >
                  <span>Take {activeCompanyProfile.name} Mock Test</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Process Blueprint + Hiring Focus */}
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Typical Hiring Process
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                  {activeCompanyProfile.processSummary}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  What Interviewers Grade Most
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                  {activeCompanyProfile.hiringFocus}
                </p>
              </div>
            </div>

            {/* Progress & Round Controls */}
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0">
                {INTERVIEW_ROUNDS.map((round) => {
                  const isActive = selectedRound === round.id;
                  const count =
                    round.id === 'all'
                      ? activeCompanyProfile.questions.length
                      : activeCompanyProfile.questions.filter((q) => q.round === round.id)
                          .length;
                  if (round.id !== 'all' && count === 0) return null;

                  return (
                    <button
                      key={round.id}
                      type="button"
                      onClick={() => onSelectRound(round.id)}
                      className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {round.label} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 sm:shrink-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span>
                    Practiced {reviewedForCompany}/{totalForCompany} ({companyProgressPct}%)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleExpandAll}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {allDisplayedExpanded ? 'Collapse All' : 'Expand All Replies'}
                </button>
              </div>
            </div>
          </section>

          {/* Interview Questions & Candidate Transcript Feed */}
          <div className="space-y-4">
            {displayedQuestions.map((item, idx) => (
              <InterviewQuestionCard
                key={item.id}
                item={item}
                index={idx}
                isExpanded={Boolean(expandedIds[item.id])}
                onToggleExpand={handleToggleExpand}
                isReviewed={reviewedSet.has(item.id)}
                onToggleReviewed={onToggleReviewedQuestion}
                savedNote={interviewProgress.userNotes?.[item.id] || ''}
                onSaveNote={onSaveQuestionNote}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
