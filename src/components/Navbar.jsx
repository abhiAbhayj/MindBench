import { BookOpenCheck, Code2, History, LayoutGrid, Youtube } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useExams } from '../context/useExams';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { dashboardStats } = useExams();
  const location = useLocation();
  const isDashboard = location.pathname === '/';
  const isLearn = location.pathname === '/learn';
  const learnTab = new URLSearchParams(location.search).get('tab');
  const isCodingTab = isLearn && learnTab === 'coding';
  const isVideosTab = isLearn && !isCodingTab;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      {/* Main Header Row */}
      <div className="mx-auto flex h-14 w-full max-w-[1640px] items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8 xl:px-10">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm transition-transform group-hover:scale-105 sm:h-9 sm:w-9">
            <BookOpenCheck className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              MindBench
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Exam &amp; Coding Prep
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              isDashboard
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Exams</span>
          </Link>

          <Link
            to="/learn?tab=videos"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              isVideosTab
                ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <Youtube className="h-4 w-4" />
            <span>Video Prep</span>
          </Link>

          <Link
            to="/learn?tab=coding"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              isCodingTab
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <Code2 className="h-4 w-4" />
            <span>Coding Lab</span>
          </Link>

          {isDashboard && (
            <a
              href="#recent-activity"
              className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white lg:inline-flex"
            >
              <History className="h-4 w-4" />
              <span>History</span>
              {dashboardStats.totalAttempts > 0 && (
                <span className="ml-0.5 rounded-full bg-slate-200 px-1.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  {dashboardStats.totalAttempts}
                </span>
              )}
            </a>
          )}

          <div className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-800" />

          {dashboardStats.totalAttempts > 0 && (
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 xl:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Accuracy: {dashboardStats.averageAccuracy}%</span>
            </div>
          )}

          <ThemeToggle />
        </nav>

        {/* Mobile Right Controls */}
        <div className="flex items-center gap-2 md:hidden">
          {dashboardStats.totalAttempts > 0 && (
            <span className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {dashboardStats.averageAccuracy}% avg
            </span>
          )}
          <ThemeToggle compact />
        </div>
      </div>

      {/* Clean Mobile 3-Column Sub-Bar (Never Crowds or Overflows) */}
      <nav
        aria-label="Mobile Navigation"
        className="grid grid-cols-3 border-t border-slate-200/70 bg-slate-50/90 px-2 py-1.5 dark:border-slate-800/70 dark:bg-slate-900/90 md:hidden"
      >
        <Link
          to="/"
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            isDashboard
              ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Exams</span>
        </Link>

        <Link
          to="/learn?tab=videos"
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            isVideosTab
              ? 'bg-white text-rose-700 shadow-sm dark:bg-slate-800 dark:text-rose-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Youtube className="h-3.5 w-3.5" />
          <span>Video Prep</span>
        </Link>

        <Link
          to="/learn?tab=coding"
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            isCodingTab
              ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>Coding Lab</span>
        </Link>
      </nav>
    </header>
  );
}
