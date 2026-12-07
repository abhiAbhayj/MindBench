import { useEffect, useState } from 'react';
import {
  Brain,
  Code2,
  Landmark,
  Rocket,
  Shield,
  TrainFront,
} from 'lucide-react';
import { resolveOfficialDomain } from '../data/brandDomains';

const BRAND_PALETTE = [
  'from-indigo-600 to-blue-600',
  'from-violet-600 to-purple-600',
  'from-sky-600 to-cyan-600',
  'from-emerald-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-rose-600 to-pink-600',
  'from-slate-700 to-slate-900',
];

function getInitials(name) {
  const words = (name || 'EX')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'EX';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function getPaletteForName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return BRAND_PALETTE[hash % BRAND_PALETTE.length];
}

function FallbackEmblem({ exam, sizeClasses, iconSize }) {
  const text = `${exam?.org || ''} ${exam?.title || ''}`.toLowerCase();
  const category = exam?.category || 'aptitude';

  if (/\b(rrb|station master|ntpc|alp|railway|railways|dmrc|metro|rpf|goods guard)\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-rose-600 to-red-700 text-white shadow-sm ${sizeClasses}`}
        title="Indian Railways / Metro"
      >
        <TrainFront className={iconSize} />
      </div>
    );
  }
  if (/\b(ibps|sbi|rbi|nabard|sebi|lic|bank|banking|idbi|niacl)\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-blue-700 to-indigo-800 text-amber-300 shadow-sm ${sizeClasses}`}
        title="Banking & Finance"
      >
        <Landmark className={iconSize} />
      </div>
    );
  }
  if (/\b(upsc|ias|ips|cds|nda|capf|psc|bpsc|uppsc|mpsc|rpsc|wbcs|tnpsc|kpsc|police|daroga|ssc)\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-amber-600 to-yellow-700 text-white shadow-sm ${sizeClasses}`}
        title="Government Recruitment"
      >
        <Shield className={iconSize} />
      </div>
    );
  }
  if (/\b(isro|drdo|barc|space|aai)\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-orange-600 to-indigo-700 text-white shadow-sm ${sizeClasses}`}
        title="Technical PSU"
      >
        <Rocket className={iconSize} />
      </div>
    );
  }
  if (category === 'coding' && !exam?.org) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-indigo-600 to-sky-600 text-white shadow-sm ${sizeClasses}`}
      >
        <Code2 className={iconSize} />
      </div>
    );
  }
  if (category === 'aptitude' && !exam?.org) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-sm ${sizeClasses}`}
      >
        <Brain className={iconSize} />
      </div>
    );
  }

  const labelSource = exam?.org || exam?.title || 'Exam';
  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br font-extrabold tracking-tight text-white shadow-sm ${getPaletteForName(
        labelSource
      )} ${sizeClasses}`}
      title={labelSource}
    >
      <span>{getInitials(labelSource)}</span>
    </div>
  );
}

export default function ExamLogo({ exam, size = 'md' }) {
  const title = exam?.title || '';
  const org = exam?.org || title;
  const text = `${org} ${title}`.toLowerCase();
  const domain = resolveOfficialDomain(exam);

  // 0 = Google High-Res Official Site Icon (128px), 1 = DuckDuckGo Icon, 2 = Clean Emblem Fallback
  const [imgStage, setImgStage] = useState(0);

  useEffect(() => {
    setImgStage(0);
  }, [domain]);

  const sizeClasses =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl text-xs'
      : size === 'lg'
      ? 'h-12 w-12 rounded-2xl text-sm'
      : 'h-11 w-11 rounded-xl text-xs';

  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const imgPad = size === 'sm' ? 'p-1.5' : 'p-1.5';

  // Exact official vector marks for instant, crisp rendering of top iconic brands
  if (/\bgoogle\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800 ${sizeClasses}`}
        title="Google"
      >
        <svg viewBox="0 0 24 24" className={iconSize} aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      </div>
    );
  }

  if (/\bmicrosoft\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800 ${sizeClasses}`}
        title="Microsoft"
      >
        <svg viewBox="0 0 24 24" className={iconSize} aria-hidden="true">
          <rect x="2" y="2" width="9" height="9" fill="#F25022" rx="1" />
          <rect x="13" y="2" width="9" height="9" fill="#7FBA00" rx="1" />
          <rect x="2" y="13" width="9" height="9" fill="#00A4EF" rx="1" />
          <rect x="13" y="13" width="9" height="9" fill="#FFB900" rx="1" />
        </svg>
      </div>
    );
  }

  if (/\bamazon\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-slate-900 text-amber-400 shadow-sm ring-1 ring-slate-700 dark:bg-slate-950 ${sizeClasses}`}
        title="Amazon"
      >
        <svg viewBox="0 0 24 24" className={iconSize} fill="none" aria-hidden="true">
          <text
            x="6.5"
            y="14.5"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            a
          </text>
          <path
            d="M4.5 17.5C8.5 20.5 14.5 20.5 19 17.5"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M17.2 16.5L19.6 17.4L18.4 19.6"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (/\bsbi\b/.test(text)) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-sm ${sizeClasses}`}
        title="State Bank of India"
      >
        <svg viewBox="0 0 24 24" className={iconSize} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 1.4 19.9V14.3a2.6 2.6 0 1 1-2.8 0v7.6A10 10 0 0 0 12 2Z" />
        </svg>
      </div>
    );
  }

  // Real official company & govt portal logos via domain icon services
  if (domain && imgStage < 2) {
    const srcUrl =
      imgStage === 0
        ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
        : `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`;

    return (
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-white ${imgPad} ${sizeClasses}`}
        title={org}
      >
        <img
          src={srcUrl}
          alt={`${org} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgStage((stage) => stage + 1)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return <FallbackEmblem exam={exam} sizeClasses={sizeClasses} iconSize={iconSize} />;
}
