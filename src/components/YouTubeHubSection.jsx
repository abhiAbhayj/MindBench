import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Globe,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Tv,
  X,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  buildYouTubeTopicSearchUrl,
  CURATED_YOUTUBE_CHANNELS,
  parseYouTubeInput,
  VIDEO_PRACTICE_TRACKS,
  YOUTUBE_CATEGORIES,
} from '../data/youtubeChannelsData';

const LANGUAGE_FILTERS = ['All', 'English', 'Hindi'];

export default function YouTubeHubSection({
  customChannels,
  onAddCustomChannel,
  onRemoveCustomChannel,
  pinnedChannels,
  practicedChannels,
  onTogglePin,
  onTogglePracticed,
  onSwitchToCodingGuide,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLang, setSelectedLang] = useState('All');
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Add-channel form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [formUrl, setFormUrl] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('coding-beginners');
  const [formLanguage, setFormLanguage] = useState('English');
  const [formNotes, setFormNotes] = useState('');
  const [formTopics, setFormTopics] = useState('');
  const [formError, setFormError] = useState('');

  // Inline player modal state for user-added video/playlist links
  const [activeEmbed, setActiveEmbed] = useState(null);

  const allChannels = useMemo(
    () => [...customChannels, ...CURATED_YOUTUBE_CHANNELS],
    [customChannels]
  );

  const pinnedSet = useMemo(() => new Set(pinnedChannels), [pinnedChannels]);
  const practicedSet = useMemo(() => new Set(practicedChannels), [practicedChannels]);

  const categoryCounts = useMemo(() => {
    const counts = { all: allChannels.length };
    for (const ch of allChannels) {
      counts[ch.category] = (counts[ch.category] || 0) + 1;
    }
    return counts;
  }, [allChannels]);

  const filteredChannels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allChannels
      .filter((ch) => {
        if (selectedCategory !== 'all' && ch.category !== selectedCategory) return false;
        if (
          selectedLang !== 'All' &&
          !ch.language.toLowerCase().includes(selectedLang.toLowerCase())
        ) {
          return false;
        }
        if (pinnedOnly && !pinnedSet.has(ch.id)) return false;
        if (!q) return true;
        const hay = `${ch.name} ${ch.handle} ${ch.categoryLabel} ${ch.bestFor} ${(ch.topics || []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        const aPinned = pinnedSet.has(a.id) ? 1 : 0;
        const bPinned = pinnedSet.has(b.id) ? 1 : 0;
        if (aPinned !== bPinned) return bPinned - aPinned;
        const aCustom = a.isCustom ? 1 : 0;
        const bCustom = b.isCustom ? 1 : 0;
        return bCustom - aCustom;
      });
  }, [allChannels, selectedCategory, selectedLang, pinnedOnly, pinnedSet, searchQuery]);

  const handleSaveCustomChannel = (e) => {
    e.preventDefault();
    const parsed = parseYouTubeInput(formUrl);
    if (!parsed.valid) {
      setFormError(parsed.error);
      return;
    }

    const cleanName = formName.trim() || (parsed.handle !== 'Channel' ? parsed.handle : 'My YouTube Resource');
    const categoryMeta =
      YOUTUBE_CATEGORIES.find((c) => c.id === formCategory) || YOUTUBE_CATEGORIES[1];

    const parsedTopics = formTopics
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 5);

    const newChannel = {
      id: `yt-custom-${Date.now().toString(36)}`,
      name: cleanName,
      handle: parsed.handle,
      url: parsed.url,
      embedUrl: parsed.embedUrl,
      resourceType: parsed.resourceType,
      category: categoryMeta.id,
      categoryLabel: categoryMeta.label,
      language: formLanguage,
      level: 'Saved by You',
      bestFor:
        formNotes.trim() ||
        'Personal YouTube channel / playlist saved for video practice on MindBench.',
      topics: parsedTopics.length > 0 ? parsedTopics : [cleanName + ' Practice', 'Playlist'],
      practiceSearch:
        formCategory === 'govt-exams'
          ? 'SBI'
          : formCategory === 'aptitude-placements'
          ? 'Aptitude'
          : 'Coding Basics',
      accent: 'from-rose-600 to-indigo-600',
      isCustom: true,
    };

    onAddCustomChannel(newChannel);
    setFormUrl('');
    setFormName('');
    setFormNotes('');
    setFormTopics('');
    setFormError('');
    setShowAddForm(false);
    setSelectedCategory('all');
  };

  return (
    <div className="space-y-6">
      {/* Guided Video -> Practice Tracks */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              <Tv className="h-5 w-5 text-rose-600 dark:text-rose-400" />
              <span>Recommended Video Practice Paths</span>
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Watch short concept videos first, then practice timed questions directly on MindBench.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowAddForm((prev) => !prev);
              setFormError('');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{showAddForm ? 'Close Form' : 'Add Your YouTube Channel / Video'}</span>
          </button>
        </div>

        {/* Add Custom YouTube Channel / Playlist / Video Drawer */}
        {showAddForm && (
          <form
            onSubmit={handleSaveCustomChannel}
            className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-500/30 dark:bg-rose-950/20 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Save a YouTube Channel, Playlist, or Video Link
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Paste a channel URL (`youtube.com/@handle`), `@handle`, video link, or playlist link. Video &amp; playlist links can even play right inside MindBench!
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  YouTube URL or @handle *
                </label>
                <input
                  type="text"
                  value={formUrl}
                  onChange={(e) => {
                    setFormUrl(e.target.value);
                    setFormError('');
                  }}
                  placeholder="https://www.youtube.com/@takeUforward or video link"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Channel / Video Title
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., My Python Loops Playlist"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {YOUTUBE_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Language
                  </label>
                  <select
                    value={formLanguage}
                    onChange={(e) => setFormLanguage(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Hindi + English">Hindi + English</option>
                    <option value="Regional">Regional / Other</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Study Notes / What This Channel Teaches Best
                </label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g., Watch 2 videos daily on arrays and recursion before coding test"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Topics (comma-separated)
                </label>
                <input
                  type="text"
                  value={formTopics}
                  onChange={(e) => setFormTopics(e.target.value)}
                  placeholder="Loops, Arrays, Binary Search"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            {formError && (
              <p className="mt-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <Plus className="h-3.5 w-3.5" />
                Save Channel to My List
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_PRACTICE_TRACKS.map((track) => (
            <div
              key={track.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70"
            >
              <div>
                <span className="inline-flex rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {track.badge}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  {track.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {track.subtitle}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                    track.searchQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                >
                  <Youtube className="h-3.5 w-3.5" />
                  Watch on YT
                </a>
                {track.targetTab === 'coding' ? (
                  <button
                    type="button"
                    onClick={onSwitchToCodingGuide}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-500/40"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Coding Guide
                  </button>
                ) : (
                  <Link
                    to={`/?q=${encodeURIComponent(track.targetExamSearch)}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-500/40"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Mock Test
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-lg">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search channels or topics: Striver, CodeWithHarry, SQL, SBI, Python..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Globe className="h-3.5 w-3.5" />
              Language:
            </span>
            {LANGUAGE_FILTERS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedLang === lang
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPinnedOnly((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pinnedOnly
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Pinned ({pinnedChannels.length})
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {YOUTUBE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Channels Grid */}
      {filteredChannels.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Youtube className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
          <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            No matching YouTube channels found
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Clear filters or click &ldquo;Add Your YouTube Channel / Video&rdquo; to save any link directly.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredChannels.map((ch) => {
            const isPinned = pinnedSet.has(ch.id);
            const isPracticed = practicedSet.has(ch.id);
            return (
              <article
                key={ch.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:bg-slate-900 ${
                  isPinned
                    ? 'border-amber-300 dark:border-amber-500/50'
                    : 'border-slate-200/90 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${ch.accent}`}
                      >
                        <Youtube className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
                            {ch.name}
                          </h3>
                          {ch.isCustom && (
                            <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                              Added
                            </span>
                          )}
                        </div>
                        <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                          {ch.handle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onTogglePracticed(ch.id)}
                        title={isPracticed ? 'Marked as practiced' : 'Mark as practiced'}
                        className={`rounded-lg p-1.5 transition-colors ${
                          isPracticed
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onTogglePin(ch.id)}
                        title={isPinned ? 'Unpin channel' : 'Pin channel to top'}
                        className={`rounded-lg p-1.5 transition-colors ${
                          isPinned
                            ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                      {ch.isCustom && (
                        <button
                          type="button"
                          onClick={() => onRemoveCustomChannel(ch.id)}
                          title="Remove saved channel"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {ch.categoryLabel}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {ch.language}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {ch.level}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {ch.bestFor}
                  </p>

                  {/* Clickable Topic Practice Links */}
                  <div className="mt-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Click topic to practice video on YouTube:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {(ch.topics || []).map((topic) => (
                        <a
                          key={topic}
                          href={buildYouTubeTopicSearchUrl(ch.name, topic)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                        >
                          <Play className="h-2.5 w-2.5 fill-current" />
                          <span>{topic}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {ch.embedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveEmbed(ch)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-700"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Watch Here
                    </button>
                  )}

                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                      ch.embedUrl
                        ? 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        : 'bg-rose-600 text-white shadow-sm hover:bg-rose-700'
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Channel</span>
                  </a>

                  <Link
                    to={`/?q=${encodeURIComponent(ch.practiceSearch || 'Coding')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Practice Mock</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Embedded Video / Playlist Modal (for user-pasted videos & playlists) */}
      {activeEmbed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  {activeEmbed.name}
                </h3>
                <p className="text-xs text-slate-400">
                  If the creator disabled embedded playback, click &ldquo;Watch on YouTube&rdquo;.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeEmbed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Watch on YouTube
                </a>
                <button
                  type="button"
                  onClick={() => setActiveEmbed(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={activeEmbed.embedUrl}
                title={activeEmbed.name}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
