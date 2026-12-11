import { ArrowUp, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FOOTER_QUICK_COLUMNS } from '../data/navigationLinks';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto w-full max-w-[1640px] px-4 py-10 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="min-w-0 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200/90 transition hover:shadow-md dark:ring-slate-700"
              aria-label="MindBench Home"
            >
              <img
                src="/mindbench-logo.png"
                alt="MindBench — Exam & Interview Prep"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Practice mock exams, interactive keyboard coding labs, and curated YouTube study
              playlists across government exams and top tech interviews.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                All Mock Exams
              </Link>
              <Link
                to="/interviews"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
              >
                Company Interviews
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
              >
                Video &amp; Coding Lab
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Quick Links Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-4">
            {FOOTER_QUICK_COLUMNS.map((column) => (
              <div key={column.id} className="min-w-0">
                <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="inline-flex text-sm text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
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

        {/* Bottom Legal / Utility Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} MindBench — Exam &amp; Interview Prep. Built for
            focused practice.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
