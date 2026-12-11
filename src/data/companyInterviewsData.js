import { resolveOfficialDomain } from './brandDomains.js';
import {
  CURATED_COMPANY_DOSSIERS,
  SECTOR_INTERVIEW_TEMPLATES,
  UNIVERSAL_HR_AND_BEHAVIORAL_BANK,
} from './curatedCompanyInterviews.js';
import { EXTRA_COMPANY_DOSSIERS } from './curatedCompanyInterviewsExtra.js';
import { COMPANY_LIST } from './examDirectory.js';

const MERGED_CURATED_DOSSIERS = {
  ...CURATED_COMPANY_DOSSIERS,
  ...EXTRA_COMPANY_DOSSIERS,
};

const CURATED_SLUG_ALIASES = {
  'robosoft-technologies': 'robosoft',
  'winman-software': 'winman',
  'goldman-sachs': 'goldmansachs',
  'jpmorgan-chase': 'jpmorgan',
  'reliance-jio': 'jio',
};

export const INTERVIEW_ROUNDS = [
  { id: 'all', label: 'All Rounds' },
  { id: 'hr', label: 'HR & Culture Fit' },
  { id: 'technical', label: 'Technical & DSA' },
  { id: 'system-design', label: 'System Design' },
  { id: 'behavioral', label: 'Behavioral (STAR)' },
];

export const INTERVIEW_TIER_FILTERS = [
  { id: 'all', label: 'All Companies' },
  { id: 'flagship', label: 'Top Flagship Packs' },
  { id: 'faang', label: 'Product & Big Tech' },
  { id: 'service', label: 'IT Services & Consulting' },
  { id: 'quantfin', label: 'Quant & FinTech' },
  { id: 'core', label: 'Core, Auto & Global MNCs' },
];

export const INTERVIEW_TIER_META = {
  faang: {
    label: 'Product & Big Tech',
    badgeClass:
      'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  service: {
    label: 'IT Services & Consulting',
    badgeClass:
      'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  quantfin: {
    label: 'Quant & FinTech',
    badgeClass:
      'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  },
  core: {
    label: 'Core & Global MNCs',
    badgeClass:
      'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  },
};

export const ROUND_BADGE_META = {
  hr: {
    label: 'HR Round',
    classes:
      'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30',
  },
  technical: {
    label: 'Technical',
    classes:
      'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/30',
  },
  'system-design': {
    label: 'System Design',
    classes:
      'bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-500/30',
  },
  behavioral: {
    label: 'Behavioral',
    classes:
      'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
  },
};

export function toCompanySlug(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function resolveSectorKey(name, tier) {
  const lower = String(name || '').toLowerCase();

  if (
    /\b(openai|anthropic|databricks|snowflake|palantir|fractal|mu sigma|nvidia|elastic|confluent)\b/.test(
      lower
    )
  ) {
    return 'ai';
  }
  if (
    /\b(crowdstrike|palo alto|cloudflare|fortinet|zscaler|okta|cisco|splunk|thales|bae)\b/.test(
      lower
    )
  ) {
    return 'security';
  }
  if (
    tier === 'quantfin' ||
    /\b(stripe|paypal|visa|mastercard|razorpay|phonepe|cred|paytm|zerodha|groww|robinhood|coinbase|adyen|revolut|klarna|block)\b/.test(
      lower
    )
  ) {
    return 'quantfin';
  }
  if (
    /\b(unity|epic games|roblox|electronic arts|nintendo|canva|figma|spotify|netflix)\b/.test(
      lower
    )
  ) {
    return 'gaming';
  }
  if (
    /\b(boeing|lockheed|northrop|raytheon|spacex|tesla|rivian|waymo|bosch|siemens|honeywell|abb|samsung|intel|amd|qualcomm|texas instruments|broadcom|micron|arm|mediatek|nxp|tsmc|asml|toyota|honda|hyundai|mercedes|bmw|volkswagen|maruti|tata motors|mahindra|ashok leyland|bharat forge|caterpillar|john deere|general motors|ford)\b/.test(
      lower
    )
  ) {
    return 'hardware';
  }
  if (
    /\b(pfizer|moderna|medtronic|johnson|roche|novartis|astrazeneca|gsk|philips)\b/.test(
      lower
    )
  ) {
    return 'pharma';
  }
  if (
    /\b(atlassian|github|gitlab|postman|browserstack|chargebee|servicenow|workday|salesforce|adobe|shopify|freshworks|zoho|hubspot|docusign|dropbox|notion|zoom|asana|box|mongodb|hashicorp|red hat|oracle|sap|vmware|twilio)\b/.test(
      lower
    )
  ) {
    return 'saas';
  }
  if (tier === 'service') {
    return 'consulting';
  }
  return 'general';
}

function hydrateTemplateText(text, companyName, sectorProfile) {
  if (!text) return '';
  const hint = sectorProfile.sectorLabel.split(',')[0].toLowerCase();
  return String(text)
    .replaceAll('{{COMPANY}}', companyName)
    .replaceAll('{{SECTOR_LABEL}}', sectorProfile.sectorLabel)
    .replaceAll('{{SECTOR_HINT}}', hint);
}

function hydrateTemplateQuestion(template, companyName, slug, sectorProfile, idx) {
  return {
    id: `${slug}-tpl-${template.key || idx}-${idx}`,
    round: template.round,
    roundLabel: template.roundLabel,
    difficulty: template.difficulty,
    askedFrequency: template.askedFrequency,
    interviewerQuestion: hydrateTemplateText(
      template.interviewerQuestion,
      companyName,
      sectorProfile
    ),
    whyTheyAsk: hydrateTemplateText(template.whyTheyAsk, companyName, sectorProfile),
    candidateProfile: template.candidateProfile,
    candidateReply: hydrateTemplateText(
      template.candidateReply,
      companyName,
      sectorProfile
    ),
    interviewerFollowUp: hydrateTemplateText(
      template.interviewerFollowUp,
      companyName,
      sectorProfile
    ),
    candidateFollowUpReply: hydrateTemplateText(
      template.candidateFollowUpReply,
      companyName,
      sectorProfile
    ),
    avoidMistake: hydrateTemplateText(template.avoidMistake, companyName, sectorProfile),
    keyTakeaways: (template.keyTakeaways || []).map((t) =>
      hydrateTemplateText(t, companyName, sectorProfile)
    ),
  };
}

function buildCompanyQuestions(entry) {
  const curatedKey = CURATED_SLUG_ALIASES[entry.slug] || entry.slug;
  const curatedDossier = MERGED_CURATED_DOSSIERS[curatedKey] || null;
  const sectorProfile =
    SECTOR_INTERVIEW_TEMPLATES[entry.sectorKey] || SECTOR_INTERVIEW_TEMPLATES.general;

  const curatedQuestions = curatedDossier ? curatedDossier.questions : [];
  const existingRounds = new Set(curatedQuestions.map((q) => q.round));

  // Hydrate domain-aligned templates + universal HR / Behavioral / Tech / System Design
  const sectorQuestions = (sectorProfile.questions || []).map((tpl, idx) =>
    hydrateTemplateQuestion(tpl, entry.name, entry.slug, sectorProfile, `sec-${idx}`)
  );

  // Rotate universal bank deterministically per company so adjacent companies feel varied
  const seed = hashString(entry.slug);
  const rotatedUniversal = [];
  for (let i = 0; i < UNIVERSAL_HR_AND_BEHAVIORAL_BANK.length; i += 1) {
    const item =
      UNIVERSAL_HR_AND_BEHAVIORAL_BANK[(seed + i) % UNIVERSAL_HR_AND_BEHAVIORAL_BANK.length];
    rotatedUniversal.push(
      hydrateTemplateQuestion(item, entry.name, entry.slug, sectorProfile, `uni-${i}`)
    );
  }

  // Merge: curated company signatures first, then non-duplicate sector items, then universal rounds
  const combined = [...curatedQuestions];

  for (const sq of sectorQuestions) {
    const alreadyCovered = curatedQuestions.some((cq) => cq.round === sq.round);
    if (!curatedDossier || !alreadyCovered) {
      combined.push(sq);
    }
  }

  for (const uq of rotatedUniversal) {
    // Include at least one of every core round type, plus rich HR/Behavioral depth
    const countSameRound = combined.filter((q) => q.round === uq.round).length;
    if (!existingRounds.has(uq.round) || countSameRound < 2) {
      combined.push(uq);
    }
  }

  // Deduplicate cleanly by id and preserve natural round progression
  const seenIds = new Set();
  const deduped = combined.filter((item) => {
    if (seenIds.has(item.id)) return false;
    seenIds.add(item.id);
    return true;
  });

  const roundOrder = { hr: 1, technical: 2, 'system-design': 3, behavioral: 4 };
  deduped.sort((a, b) => {
    const aCurated = a.id.startsWith(`${curatedKey}-`) ? 0 : 1;
    const bCurated = b.id.startsWith(`${curatedKey}-`) ? 0 : 1;
    if (aCurated !== bCurated) return aCurated - bCurated;
    return (roundOrder[a.round] || 9) - (roundOrder[b.round] || 9);
  });

  const processSummary = curatedDossier?.processSummary || sectorProfile.processNote;
  const hiringFocus =
    curatedDossier?.hiringFocus ||
    `Role-aligned ${sectorProfile.sectorLabel} fundamentals, clean structured problem solving, debugging clarity, and authentic cultural collaboration.`;

  return {
    ...entry,
    processSummary,
    hiringFocus,
    questions: deduped,
  };
}

export const ALL_INTERVIEW_COMPANIES = COMPANY_LIST.map((company) => {
  const slug = toCompanySlug(company.name);
  const curatedKey = CURATED_SLUG_ALIASES[slug] || slug;
  const curatedDossier = MERGED_CURATED_DOSSIERS[curatedKey] || null;
  const sectorKey = resolveSectorKey(company.name, company.tier);
  const sectorProfile =
    SECTOR_INTERVIEW_TEMPLATES[sectorKey] || SECTOR_INTERVIEW_TEMPLATES.general;
  const tierMeta = INTERVIEW_TIER_META[company.tier] || INTERVIEW_TIER_META.service;

  const curatedSnippetText = curatedDossier
    ? curatedDossier.questions
        .map((q) => `${q.roundLabel} ${q.interviewerQuestion} ${q.round}`)
        .join(' ')
    : '';

  const previewProfile = buildCompanyQuestions({
    slug,
    name: company.name,
    org: company.name,
    tier: company.tier,
    tierLabel: tierMeta.label,
    tierBadgeClass: tierMeta.badgeClass,
    sectorKey,
    sectorLabel: sectorProfile.sectorLabel,
    domain: resolveOfficialDomain({ org: company.name, title: company.name }),
    isFlagship: Boolean(curatedDossier),
  });

  return {
    slug,
    name: company.name,
    org: company.name,
    tier: company.tier,
    tierLabel: tierMeta.label,
    tierBadgeClass: tierMeta.badgeClass,
    sectorKey,
    sectorLabel: sectorProfile.sectorLabel,
    domain: previewProfile.domain,
    isFlagship: Boolean(curatedDossier),
    questionCount: previewProfile.questions.length,
    roundsAvailable: [...new Set(previewProfile.questions.map((q) => q.round))],
    searchText:
      `${company.name} ${tierMeta.label} ${sectorProfile.sectorLabel} ${previewProfile.processSummary} ${curatedSnippetText} hr technical behavioral system design interview replies`.toLowerCase(),
  };
});

const COMPANY_LOOKUP_MAP = Object.fromEntries(
  ALL_INTERVIEW_COMPANIES.map((company) => [company.slug, company])
);

const FULL_PROFILE_CACHE = {};

export function getCompanyInterviewProfile(slugOrName) {
  if (!slugOrName) {
    return getCompanyInterviewProfile(ALL_INTERVIEW_COMPANIES[0].slug);
  }
  const normalized = toCompanySlug(slugOrName);
  const entry =
    COMPANY_LOOKUP_MAP[normalized] ||
    ALL_INTERVIEW_COMPANIES.find(
      (c) =>
        c.name.toLowerCase() === String(slugOrName).toLowerCase() ||
        c.slug.includes(normalized)
    ) ||
    ALL_INTERVIEW_COMPANIES[0];

  if (!FULL_PROFILE_CACHE[entry.slug]) {
    FULL_PROFILE_CACHE[entry.slug] = buildCompanyQuestions(entry);
  }
  return FULL_PROFILE_CACHE[entry.slug];
}

export function findMatchingCompanySlug(rawText) {
  const query = String(rawText || '').trim().toLowerCase();
  if (!query) return null;

  const exactSlug = toCompanySlug(query);
  if (COMPANY_LOOKUP_MAP[exactSlug]) return exactSlug;

  // Match earliest appearing whole-word company name inside text (longest wins index ties)
  let bestMatch = null;
  for (const company of ALL_INTERVIEW_COMPANIES) {
    const escaped = company.name
      .toLowerCase()
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
    const match = regex.exec(query);
    if (match) {
      const idx = match.index;
      if (
        !bestMatch ||
        idx < bestMatch.index ||
        (idx === bestMatch.index && company.name.length > bestMatch.len)
      ) {
        bestMatch = { slug: company.slug, index: idx, len: company.name.length };
      }
    }
  }
  return bestMatch ? bestMatch.slug : null;
}

export const POPULAR_INTERVIEW_COMPANIES = [
  'google',
  'amazon',
  'microsoft',
  'tcs',
  'infosys',
  'robosoft-technologies',
  'winman-software',
  'goldman-sachs',
  'cargill',
  'flipkart',
  'zoho',
  'deloitte',
];
