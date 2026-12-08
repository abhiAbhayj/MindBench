import { useEffect, useState } from 'react';
import { Code2, Sparkles, Youtube } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import CodingBeginnerGuide from '../components/CodingBeginnerGuide';
import Navbar from '../components/Navbar';
import YouTubeHubSection from '../components/YouTubeHubSection';
import { CURATED_YOUTUBE_CHANNELS } from '../data/youtubeChannelsData';
import {
  loadCustomYouTubeChannels,
  loadLearnProgress,
  saveCustomYouTubeChannels,
  saveLearnProgress,
} from '../utils/storage';

function toggleListItem(list, itemId) {
  return list.includes(itemId)
    ? list.filter((id) => id !== itemId)
    : [itemId, ...list];
}

export default function LearnPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'coding' ? 'coding' : 'videos';
  const [activeTab, setActiveTab] = useState(initialTab);

  const [customChannels, setCustomChannels] = useState(() =>
    loadCustomYouTubeChannels()
  );
  const [learnProgress, setLearnProgress] = useState(() => loadLearnProgress());

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab === 'coding' || paramTab === 'videos') {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });
  };

  const handleAddCustomChannel = (channel) => {
    setCustomChannels((prev) => {
      const next = [channel, ...prev];
      saveCustomYouTubeChannels(next);
      return next;
    });
  };

  const handleRemoveCustomChannel = (channelId) => {
    setCustomChannels((prev) => {
      const next = prev.filter((ch) => ch.id !== channelId);
      saveCustomYouTubeChannels(next);
      return next;
    });
  };

  const handleTogglePin = (channelId) => {
    setLearnProgress((prev) => {
      const next = {
        ...prev,
        pinnedChannels: toggleListItem(prev.pinnedChannels, channelId),
      };
      saveLearnProgress(next);
      return next;
    });
  };

  const handleTogglePracticed = (channelId) => {
    setLearnProgress((prev) => {
      const next = {
        ...prev,
        practicedChannels: toggleListItem(prev.practicedChannels, channelId),
      };
      saveLearnProgress(next);
      return next;
    });
  };

  const handleToggleLessonComplete = (lessonId) => {
    setLearnProgress((prev) => {
      const next = {
        ...prev,
        completedLessons: toggleListItem(prev.completedLessons, lessonId),
      };
      saveLearnProgress(next);
      return next;
    });
  };

  const handleMarkChallengeSolved = (challengeId) => {
    setLearnProgress((prev) => {
      if (prev.solvedChallenges.includes(challengeId)) return prev;
      const next = {
        ...prev,
        solvedChallenges: [challengeId, ...prev.solvedChallenges],
      };
      saveLearnProgress(next);
      return next;
    });
  };

  const totalChannels = CURATED_YOUTUBE_CHANNELS.length + customChannels.length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-[1640px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        {/* Hero Header */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl dark:bg-rose-500/15" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Video Practice + Beginner Coding Mentor</span>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Learn Coding Logic &amp; Practice with Top YouTube Channels
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Browse {totalChannels} curated &amp; personal YouTube channels across coding, aptitude, and govt exams — or follow our easy step-by-step coding guide explaining <strong>how to write</strong>, <strong>what logic to use</strong>, and <strong>why it works</strong> in 9 languages.
              </p>
            </div>

            {/* Primary Mode Switcher */}
            <div className="flex flex-wrap gap-2.5 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => handleTabChange('videos')}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                  activeTab === 'videos'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                <Youtube className="h-4 w-4" />
                <span>YouTube Channels ({totalChannels})</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('coding')}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                  activeTab === 'coding'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                <Code2 className="h-4 w-4" />
                <span>Coding Lab &amp; Guide (HackerRank / Codecademy)</span>
              </button>
            </div>
          </div>
        </section>

        <div className="mt-7">
          {activeTab === 'videos' ? (
            <YouTubeHubSection
              customChannels={customChannels}
              onAddCustomChannel={handleAddCustomChannel}
              onRemoveCustomChannel={handleRemoveCustomChannel}
              pinnedChannels={learnProgress.pinnedChannels}
              practicedChannels={learnProgress.practicedChannels}
              onTogglePin={handleTogglePin}
              onTogglePracticed={handleTogglePracticed}
              onSwitchToCodingGuide={() => handleTabChange('coding')}
            />
          ) : (
            <CodingBeginnerGuide
              completedLessons={learnProgress.completedLessons}
              solvedChallenges={learnProgress.solvedChallenges}
              onToggleLessonComplete={handleToggleLessonComplete}
              onMarkChallengeSolved={handleMarkChallengeSolved}
              onSwitchToVideos={() => handleTabChange('videos')}
            />
          )}
        </div>
      </main>
    </div>
  );
}
