import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ListVideo,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Tv,
  X,
  Youtube,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  buildDirectYouTubeSearchUrl,
  buildYouTubeTopicSearchUrl,
  CURATED_YOUTUBE_CHANNELS,
  EXAM_PLAYLIST_PACKS,
  parseYouTubeInput,
  YOUTUBE_CATEGORIES,
} from '../data/youtubeChannelsData';

const LANGUAGE_FILTERS = ['All', 'English', 'Hindi', 'Kannada'];

export default function YouTubeHubSection({
  customChannels,
  onAddCustomChannel,
  onRemoveCustomChannel,
  pinnedChannels,
  practicedChannels,
  onTogglePin,
  onTogglePracticed,
}) {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('cat') || 'all'
  );

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);
  const [selectedLang, setSelectedLang] = useState('All');
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackId, setSelectedPackId] = useState(EXAM_PLAYLIST_PACKS[0].id);
  const [showPlaylistFinder, setShowPlaylistFinder] = useState(true);

  const [showAddForm, setShowAddForm] = useState(false);
  const [formUrl, setFormUrl] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('railways-ssc');
  const [formLanguage, setFormLanguage] = useState('Hindi + English');
  const [formNotes, setFormNotes] = useState('');
  const [formTopics, setFormTopics] = useState('');
  const [formError, setFormError] = useState('');

  const [activeEmbed, setActiveEmbed] = useState(null);

  useEffect(() => {
    if (!activeEmbed) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveEmbed(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEmbed]);

  const allChannels = useMemo(
    () => [...customChannels, ...CURATED_YOUTUBE_CHANNELS],
    [customChannels]
  );

  const pinnedSet = useMemo(() => new Set(pinnedChannels), [pinnedChannels]);
  const practicedSet = useMemo(() => new Set(practicedChannels), [practicedChannels]);

  const activeExamPack = useMemo(
    () =>
      EXAM_PLAYLIST_PACKS.find((p) => p.id === selectedPackId) ||
      EXAM_PLAYLIST_PACKS[0],
    [selectedPackId]
  );

  const packChannels = useMemo(() => {
    const idSet = new Set(activeExamPack.recommendedChannelIds || []);
    return allChannels.filter((ch) => idSet.has(ch.id));
  }, [allChannels, activeExamPack]);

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
        const hay = `${ch.name} ${ch.handle} ${ch.categoryLabel} ${ch.bestFor} ${ch.practiceSearch || ''} ${(ch.topics || []).join(' ')}`.toLowerCase();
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

    const cleanName =
      formName.trim() ||
      (parsed.handle !== 'Channel' ? parsed.handle : 'My YouTube Resource');
    const categoryMeta =
      YOUTUBE_CATEGORIES.find((c) => c.id === formCategory) || YOUTUBE_CATEGORIES[1];

    const parsedTopics = formTopics
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 4);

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
        'Personal YouTube channel / playlist saved for video practice.',
      topics: parsedTopics.length > 0 ? parsedTopics : [`${cleanName} Practice`, 'Playlist'],
      practiceSearch:
        formCategory === 'kea-kpsc'
          ? 'KPSC FDA'
          : formCategory === 'railways-ssc'
          ? 'RRB'
          : formCategory === 'banking-sbi'
          ? 'SBI'
          : formCategory === 'upsc-psc'
          ? 'UPSC'
          : 'Coding',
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
    <div className="space-y-5">
      {/* 1. Unified Search + Filter + Add Link Toolbar */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exam video or channel: RRB NTPC, SBI PO, Sahil Sir, UPSC, SQL..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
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
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              aria-label="Filter spoken language"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {LANGUAGE_FILTERS.map((l) => (
                <option key={l} value={l}>
                  Language: {l}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setPinnedOnly((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                pinnedOnly
                  ? 'bg-amber-500 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Pinned ({pinnedChannels.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowAddForm((prev) => !prev);
                setFormError('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-700 sm:ml-1"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showAddForm ? 'Close' : 'Add YouTube Link'}</span>
            </button>
          </div>
        </div>

        {/* Direct YouTube Search Strip when typing */}
        {searchQuery.trim().length >= 2 && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2.5 dark:border-rose-500/30 dark:bg-rose-950/20">
            <span className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200">
              <Tv className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Search <strong>&ldquo;{searchQuery.trim()}&rdquo;</strong> directly on YouTube:
            </span>
            <div className="flex flex-wrap gap-2">
              <a
                href={buildDirectYouTubeSearchUrl(searchQuery, false)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <Youtube className="h-3.5 w-3.5" />
                Videos
              </a>
              <a
                href={buildDirectYouTubeSearchUrl(searchQuery, true)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/40 dark:bg-slate-900 dark:text-rose-300"
              >
                <ListVideo className="h-3.5 w-3.5" />
                Playlists
              </a>
            </div>
          </div>
        )}

        {/* Collapsible Add Custom Channel / Video Form */}
        {showAddForm && (
          <form
            onSubmit={handleSaveCustomChannel}
            className="mt-4 rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-500/30 dark:bg-rose-950/20"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                value={formUrl}
                onChange={(e) => {
                  setFormUrl(e.target.value);
                  setFormError('');
                }}
                placeholder="YouTube URL or @handle *"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
                required
              />
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Channel / Playlist Title"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
              />
              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
              >
                {YOUTUBE_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <select
                value={formLanguage}
                onChange={(e) => setFormLanguage(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Kannada">Kannada</option>
                <option value="Hindi + English">Hindi + English</option>
                <option value="Kannada + English">Kannada + English</option>
              </select>
              <input
                type="text"
                value={formNotes}
                onChange={(e) => setFormNotes(e.target.value)}
                placeholder="Notes (optional)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:col-span-2 sm:text-sm"
              />
              <input
                type="text"
                value={formTopics}
                onChange={(e) => setFormTopics(e.target.value)}
                placeholder="Topics comma-separated (optional)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 sm:text-sm"
              >
                <Plus className="h-4 w-4" />
                Save Link
              </button>
            </div>
            {formError && (
              <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}
          </form>
        )}
      </section>

      {/* 2. Exam-Specific Playlist Finder (Clean & Collapsible) */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white sm:text-base">
            <ListVideo className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <span>Exam Playlist Packs (KEA/FDA/SDA, RRB, SBI, SSC, UPSC &amp; Coding)</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowPlaylistFinder((s) => !s)}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>{showPlaylistFinder ? 'Collapse' : 'Expand'}</span>
            {showPlaylistFinder ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {showPlaylistFinder && (
          <div className="mt-3 space-y-3">
            <div className="flex flex-nowrap gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0">
              {EXAM_PLAYLIST_PACKS.map((pack) => {
                const active = pack.id === activeExamPack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-rose-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {pack.examLabel}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {activeExamPack.examLabel}
                  </span>{' '}
                  · {activeExamPack.patternBadge} · Top Teachers:{' '}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {packChannels.map((c) => c.name).join(', ')}
                  </strong>
                </div>
                <Link
                  to={`/?q=${encodeURIComponent(activeExamPack.practiceSearch)}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Take {activeExamPack.examLabel} Mock
                </Link>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {activeExamPack.playlists.map((pl) => (
                  <a
                    key={pl.label}
                    href={buildDirectYouTubeSearchUrl(pl.query, true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-rose-300 hover:text-rose-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500/40"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Youtube className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                      <span className="truncate">{pl.label}</span>
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400 group-hover:text-rose-600" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 3. Horizontal-Scrollable Category Bar + Clean Channel Grid */}
      <div className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0">
        {YOUTUBE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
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

      {filteredChannels.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Youtube className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
          <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
            No saved channels match &ldquo;{searchQuery || selectedCategory}&rdquo;
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Use &ldquo;Playlists&rdquo; above to search YouTube directly or click &ldquo;Add YouTube Link&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredChannels.map((ch) => {
            const isPinned = pinnedSet.has(ch.id);
            const isPracticed = practicedSet.has(ch.id);
            return (
              <article
                key={ch.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-soft transition-all hover:shadow-card dark:bg-slate-900 sm:p-5 ${
                  isPinned
                    ? 'border-amber-300 dark:border-amber-500/50'
                    : 'border-slate-200/90 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${ch.accent}`}
                      >
                        <Youtube className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                          {ch.name}
                        </h3>
                        <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {ch.handle} · {ch.language}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onTogglePracticed(ch.id)}
                        title={isPracticed ? 'Practiced' : 'Mark practiced'}
                        className={`rounded-lg p-1.5 ${
                          isPracticed
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onTogglePin(ch.id)}
                        title={isPinned ? 'Unpin' : 'Pin'}
                        className={`rounded-lg p-1.5 ${
                          isPinned
                            ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400'
                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                      {ch.isCustom && (
                        <button
                          type="button"
                          onClick={() => onRemoveCustomChannel(ch.id)}
                          title="Delete"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                    {ch.bestFor}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(ch.topics || []).slice(0, 3).map((topic) => (
                      <a
                        key={topic}
                        href={buildYouTubeTopicSearchUrl(ch.name, topic)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        <Play className="h-2.5 w-2.5 fill-current" />
                        <span>{topic}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {ch.embedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveEmbed(ch)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Watch
                    </button>
                  )}

                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-1 items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold ${
                      ch.embedUrl
                        ? 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        : 'bg-rose-600 text-white hover:bg-rose-700'
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Channel</span>
                  </a>

                  <Link
                    to={`/?q=${encodeURIComponent(ch.practiceSearch || 'Coding')}`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Mock</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Embedded Player Modal */}
      {activeEmbed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveEmbed(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-5">
              <div className="min-w-0 pr-2">
                <h3 className="truncate text-sm font-bold text-white sm:text-base">
                  {activeEmbed.name}
                </h3>
                <p className="text-xs text-slate-400">
                  Fallback link available if owner disables embedding.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={activeEmbed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Watch on YouTube</span>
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
