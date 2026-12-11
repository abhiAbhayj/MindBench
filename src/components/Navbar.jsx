import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Code2,
  History,
  LayoutGrid,
  Menu,
  MessageSquareQuote,
  X,
  Youtube,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useExams } from '../context/useExams';
import { HEADER_MENU_GROUPS } from '../data/navigationLinks';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { dashboardStats } = useExams();
  const location = useLocation();
  const isDashboard = location.pathname === '/';
  const isInterviews = location.pathname === '/interviews';
  const isLearn = location.pathname === '/learn';
  const learnTab = new URLSearchParams(location.search).get('tab');
  const isCodingTab = isLearn && learnTab === 'coding';
  const isVideosTab = isLearn && !isCodingTab;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);

  // Close menu on navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close menu on outside click or Escape key
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMenuOpen]);

  return (
    <>
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-20 touch-none bg-slate-950/35 backdrop-blur-[1px]"
        />
      )}

      <header
        ref={menuContainerRef}
        className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90"
      >
      {/* Main Header Row */}
      <div className="mx-auto flex h-14 w-full max-w-[1640px] items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8 xl:px-10">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <img
            src="/mindbench-icon.png"
            alt="MindBench Logo"
            className="h-9 w-9 shrink-0 rounded-xl bg-white object-contain p-0.5 shadow-sm ring-1 ring-slate-200/90 transition-transform group-hover:scale-105 dark:ring-slate-700 sm:h-10 sm:w-10"
          />
          <div className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight sm:text-lg">
              <span className="text-slate-900 dark:text-white">Mind</span>
              <span className="text-blue-600 dark:text-blue-400">Bench</span>
            </span>
            <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:block">
              Exam &amp; Interview Prep
            </span>
          </div>
        </Link>

        {/* Desktop Navigation + Header Menu Dropdown */}
        <nav className="hidden items-center gap-1.5 md:flex lg:gap-2">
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
            to="/interviews"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              isInterviews
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <MessageSquareQuote className="h-4 w-4" />
            <span>Interviews</span>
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

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Open quick navigation menu"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
              isMenuOpen
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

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

        {/* Mobile Right Controls (Theme + Menu Button) */}
        <div className="flex items-center gap-2 md:hidden">
          {dashboardStats.totalAttempts > 0 && (
            <span className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {dashboardStats.averageAccuracy}%
            </span>
          )}
          <ThemeToggle compact />
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Clean Mobile 4-Tab Quick Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="grid grid-cols-4 border-t border-slate-200/70 bg-slate-50/90 px-1.5 py-1.5 dark:border-slate-800/70 dark:bg-slate-900/90 md:hidden"
      >
        <Link
          to="/"
          className={`flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors ${
            isDashboard
              ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Exams</span>
        </Link>

        <Link
          to="/interviews"
          className={`flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors ${
            isInterviews
              ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-800 dark:text-emerald-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <MessageSquareQuote className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Interviews</span>
        </Link>

        <Link
          to="/learn?tab=videos"
          className={`flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors ${
            isVideosTab
              ? 'bg-white text-rose-700 shadow-sm dark:bg-slate-800 dark:text-rose-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Youtube className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Videos</span>
        </Link>

        <Link
          to="/learn?tab=coding"
          className={`flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors ${
            isCodingTab
              ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Code2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Coding</span>
        </Link>
      </nav>

      {/* Expandable Header Menu Drawer (Desktop Mega Dropdown & Scrollable Mobile Drawer) */}
      {isMenuOpen && (
        <div
          role="region"
          aria-label="Quick navigation menu"
          className="menu-drawer-scroll absolute inset-x-0 top-full z-40 border-b border-t border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-[1640px] px-4 py-4 pb-6 sm:px-6 sm:py-5 lg:px-8 xl:px-10">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800 md:hidden">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Quick Navigation
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HEADER_MENU_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {group.title}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {group.links.map((item) => (
                      <li key={item.to + item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setIsMenuOpen(false)}
                          className="block rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300 sm:py-1.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
