import { useEffect, useState } from 'react';
import { Code2, Youtube } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import CodingBeginnerGuide from '../components/CodingBeginnerGuide';
import Footer from '../components/Footer';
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
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-[1640px] flex-1 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10">
        {/* Clean Compact Workspace Header */}
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {activeTab === 'videos'
                ? 'YouTube Exam Playlists & Channels'
                : 'Coding Lab & Beginner Logic Mentor'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {activeTab === 'videos'
                ? `${totalChannels} verified RRB, SBI, SSC, UPSC & Coding channels plus your saved links.`
                : 'Write real code in HackerRank/Codecademy mode or study step-by-step logic in 9 languages.'}
            </p>
          </div>

          {/* Segmented Mode Switcher */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 sm:flex sm:shrink-0">
            <button
              type="button"
              onClick={() => handleTabChange('videos')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'videos'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Youtube className="h-4 w-4" />
              <span>Videos ({totalChannels})</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('coding')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'coding'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Code2 className="h-4 w-4" />
              <span>Coding Lab</span>
            </button>
          </div>
        </section>

        <div className="mt-5">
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

      <Footer />
    </div>
  );
}
