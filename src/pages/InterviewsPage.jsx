import { useEffect, useState } from 'react';
import { BriefcaseBusiness, Code2, LayoutGrid, MessageSquareQuote } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import InterviewHubSection from '../components/InterviewHubSection';
import Navbar from '../components/Navbar';
import {
  ALL_INTERVIEW_COMPANIES,
  findMatchingCompanySlug,
  INTERVIEW_ROUNDS,
} from '../data/companyInterviewsData';
import { loadInterviewProgress, saveInterviewProgress } from '../utils/storage';

const VALID_ROUNDS = new Set(INTERVIEW_ROUNDS.map((r) => r.id));

function toggleListItem(list, itemId) {
  return list.includes(itemId)
    ? list.filter((id) => id !== itemId)
    : [itemId, ...list];
}

export default function InterviewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCompany = searchParams.get('company');
  const paramRound = searchParams.get('round');

  const initialCompany =
    findMatchingCompanySlug(paramCompany) || ALL_INTERVIEW_COMPANIES[0].slug;
  const initialRound = VALID_ROUNDS.has(paramRound) ? paramRound : 'all';

  const [selectedCompanySlug, setSelectedCompanySlug] = useState(initialCompany);
  const [selectedRound, setSelectedRound] = useState(initialRound);
  const [interviewProgress, setInterviewProgress] = useState(() =>
    loadInterviewProgress()
  );

  useEffect(() => {
    const urlCompany = searchParams.get('company');
    const urlRound = searchParams.get('round');
    if (urlCompany) {
      const matched = findMatchingCompanySlug(urlCompany);
      if (matched) setSelectedCompanySlug(matched);
    }
    if (urlRound && VALID_ROUNDS.has(urlRound)) {
      setSelectedRound(urlRound);
    } else if (!urlRound) {
      setSelectedRound('all');
    }
  }, [searchParams]);

  const handleSelectCompany = (slug) => {
    setSelectedCompanySlug(slug);
    const nextParams = { company: slug };
    if (selectedRound !== 'all') nextParams.round = selectedRound;
    setSearchParams(nextParams, { replace: true });
  };

  const handleSelectRound = (roundId) => {
    setSelectedRound(roundId);
    const nextParams = { company: selectedCompanySlug };
    if (roundId !== 'all') nextParams.round = roundId;
    setSearchParams(nextParams, { replace: true });
  };

  const handleToggleBookmarkCompany = (slug) => {
    setInterviewProgress((prev) => {
      const next = {
        ...prev,
        bookmarkedCompanies: toggleListItem(prev.bookmarkedCompanies, slug),
      };
      saveInterviewProgress(next);
      return next;
    });
  };

  const handleToggleReviewedQuestion = (questionId) => {
    setInterviewProgress((prev) => {
      const next = {
        ...prev,
        reviewedQuestions: toggleListItem(prev.reviewedQuestions, questionId),
      };
      saveInterviewProgress(next);
      return next;
    });
  };

  const handleSaveQuestionNote = (questionId, noteText) => {
    setInterviewProgress((prev) => {
      const nextNotes = { ...(prev.userNotes || {}) };
      if (!noteText.trim()) {
        delete nextNotes[questionId];
      } else {
        nextNotes[questionId] = noteText;
      }
      const next = { ...prev, userNotes: nextNotes };
      saveInterviewProgress(next);
      return next;
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-[1640px] flex-1 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10">
        {/* Clean Workspace Header */}
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              <span>{ALL_INTERVIEW_COMPANIES.length} Companies · Real Interview Transcripts</span>
            </div>
            <h1 className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Company Interview Questions &amp; Candidate Replies
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Explore exact HR, Technical, System Design &amp; Behavioral questions asked by top
              companies, plus winning candidate answers, follow-up probes, and mistakes to avoid.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <BriefcaseBusiness className="mr-1.5 inline h-3.5 w-3.5 text-emerald-500" />
              Practiced: {interviewProgress.reviewedQuestions.length} Qs
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Mock Exams</span>
            </Link>
            <Link
              to="/learn?tab=coding"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Coding Lab</span>
            </Link>
          </div>
        </section>

        <div className="mt-5">
          <InterviewHubSection
            selectedCompanySlug={selectedCompanySlug}
            onSelectCompany={handleSelectCompany}
            selectedRound={selectedRound}
            onSelectRound={handleSelectRound}
            interviewProgress={interviewProgress}
            onToggleBookmarkCompany={handleToggleBookmarkCompany}
            onToggleReviewedQuestion={handleToggleReviewedQuestion}
            onSaveQuestionNote={handleSaveQuestionNote}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
