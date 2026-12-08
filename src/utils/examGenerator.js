import { CODING_PROBLEM_BANK } from '../data/codingProblemBank.js';
import { QUESTION_BANK } from '../data/questionBank.js';
import {
  generateProceduralQuestions,
  shuffleArray,
} from './proceduralQuestionEngine.js';

export const POPULAR_SEARCH_SUGGESTIONS = [
  'SBI PO Prelims',
  'RRB Station Master Exam',
  'Google Company Aptitude Exam',
  'Microsoft Online Assessment',
  'Robosoft Technologies',
  'Winman Software',
  'DesiCrew',
  'Cargill',
];

const EXAM_PROFILES = [
  {
    id: 'google',
    keywords: ['google'],
    patternLabel: 'Google Hiring Pattern (1 hr · 45 Qs · -1)',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    tags: ['Google', 'Analytical Aptitude', '45 Qs · 1 Hour'],
    difficulty: 'Hard',
    defaultQuestionCount: 45,
    timeLimitMinutes: 60,
    marksPerQuestion: 4,
    negativeMarks: 1,
    domainWeights: { google: 6, puzzle: 6, coding: 3, quant: 3, reasoning: 3, placement: 2 },
    description:
      'Tailored Google-style assessment (45 questions, 60 minutes, +4 / -1) blending analytical puzzles, probability, combinatorics, quantitative reasoning, and algorithmic code logic.',
  },
  {
    id: 'faang',
    keywords: [
      'amazon',
      'microsoft',
      'meta',
      'facebook',
      'apple',
      'netflix',
      'uber',
      'airbnb',
      'flipkart',
      'goldman',
      'atlassian',
      'adobe',
      'salesforce',
      'jpmorgan',
      'morgan stanley',
      'nvidia',
      'stripe',
      'razorpay',
      'openai',
      'anthropic',
      'databricks',
      'snowflake',
      'palantir',
      'crowdstrike',
      'palo alto',
      'mongodb',
      'cloudflare',
      'spotify',
      'spacex',
      'tesla',
      'jane street',
      'citadel',
      'two sigma',
      'de shaw',
      'revolut',
      'adyen',
      'canva',
    ],
    patternLabel: 'Product Tech OA Pattern (1 hr · 30 Qs · -1)',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    tags: ['Product-Based Tech', '30 Qs · 1 Hour', '+4 / -1'],
    difficulty: 'Hard',
    defaultQuestionCount: 30,
    timeLimitMinutes: 60,
    marksPerQuestion: 4,
    negativeMarks: 1,
    domainWeights: { coding: 5, google: 4, placement: 4, puzzle: 3, quant: 2, reasoning: 2 },
    description:
      'Online Assessment (30 questions, 60 minutes, +4 / -1) calibrated for global product-based engineering & quant hiring with DSA tracing, system concepts, complexity analysis, and quantitative reasoning.',
  },
  {
    id: 'core-mnc',
    keywords: [
      'cargill',
      'boeing',
      'lockheed',
      'northrop',
      'raytheon',
      'caterpillar',
      'john deere',
      'procter',
      'pfizer',
      'walmart',
      'samsung',
      'sony',
      'bosch',
      'siemens',
      'schneider',
      'honeywell',
      'asml',
      'philips',
      'toyota',
      'honda',
      'mercedes',
      'bmw',
      'airbus',
      'ericsson',
      'nokia',
      'arm',
      'broadcom',
      'texas instruments',
      'tsmc',
    ],
    patternLabel: 'Global MNC Aptitude & Core Pattern (1 hr · 50 Qs · -0.5)',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    tags: ['Global MNC', '50 Qs · 1 Hour', '+2 / -0.50'],
    difficulty: 'Medium',
    defaultQuestionCount: 50,
    timeLimitMinutes: 60,
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    domainWeights: { placement: 4, quant: 4, reasoning: 4, coding: 4, puzzle: 2 },
    description:
      'Multinational corporate & engineering aptitude screening (50 questions, 60 minutes, +2 / -0.50) across numerical reasoning, analytical logic, and technical fundamentals.',
  },
  {
    id: 'service-company',
    keywords: [
      'robosoft',
      'winman',
      'desicrew',
      'tcs',
      'nqt',
      'infosys',
      'wipro',
      'accenture',
      'cognizant',
      'cts',
      'capgemini',
      'deloitte',
      'zoho',
      'ibm',
      'hcl',
      'oracle',
      'tech mahindra',
      'ltimindtree',
      'mindtree',
      'pwc',
      'kpmg',
      'ey',
      'mphasis',
      'persistent',
      'genpact',
      'sonata',
    ],
    patternLabel: 'Campus Placement (1 hr · 60 Qs · No Negative)',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    tags: ['Campus Placement', '60 Qs · 1 Hour', 'Zero Negative'],
    difficulty: 'Medium',
    defaultQuestionCount: 60,
    timeLimitMinutes: 60,
    marksPerQuestion: 1,
    negativeMarks: 0,
    domainWeights: { placement: 5, quant: 4, reasoning: 4, verbal: 3, coding: 3, aptitude: 3 },
    description:
      'Campus recruitment assessment (60 questions, 60 minutes, zero negative marking) covering quantitative aptitude, logical reasoning, verbal ability, and code output.',
  },
  {
    id: 'railways',
    keywords: [
      'rrb',
      'station master',
      'asm',
      'ntpc',
      'railway',
      'railways',
      'alp',
      'group d',
      'loco pilot',
      'rpf',
      'tte',
      'dmrc',
      'metro',
    ],
    patternLabel: 'RRB Role Pattern (2 hrs · 100 Qs · -0.25)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['RRB CBT', '100 Qs · 2 Hours', '-0.25 Negative'],
    difficulty: 'Medium',
    defaultQuestionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    domainWeights: { railways: 7, 'govt-gk': 4, quant: 4, reasoning: 4, ssc: 2 },
    description:
      'Official RRB job-role CBT format (100 questions in 120 minutes / 2 hours, +1 / -0.25 negative marking) covering Railways GK, General Science, Speed Math, and Reasoning.',
  },
  {
    id: 'ssc',
    keywords: ['ssc', 'cgl', 'chsl', 'cpo', 'mts', 'steno', 'gd constable'],
    patternLabel: 'SSC Tier-I Pattern (1 hr · 100 Qs · -0.50)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['SSC CBT', '100 Qs · 1 Hour', '+2 / -0.50'],
    difficulty: 'Medium',
    defaultQuestionCount: 100,
    timeLimitMinutes: 60,
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    domainWeights: { ssc: 6, quant: 4, reasoning: 3, 'govt-gk': 4, verbal: 2 },
    description:
      'Official SSC CBT exam (100 questions in 60 minutes / 1 hour, +2 / -0.50) across Quantitative Aptitude, General Intelligence, General Awareness, and English.',
  },
  {
    id: 'banking-mains',
    keywords: ['sbi po mains', 'ibps po mains', 'rbi grade b', 'nabard', 'sebi'],
    patternLabel: 'Banking Officer Mains (2 hrs · 100 Qs · -0.25)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['Banking Mains', '100 Qs · 2 Hours', '-0.25 Negative'],
    difficulty: 'Hard',
    defaultQuestionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    domainWeights: { banking: 6, quant: 5, reasoning: 5, 'govt-gk': 3 },
    description:
      'Banking Officer Mains assessment (100 questions in 120 minutes / 2 hours, +1 / -0.25 negative marking).',
  },
  {
    id: 'banking',
    keywords: [
      'ibps',
      'sbi',
      'rbi',
      'lic',
      'bank',
      'banking',
      'po',
      'clerk',
      'aao',
    ],
    patternLabel: 'SBI / IBPS Prelims (1 hr · 100 Qs · -0.25)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['Banking Prelims', '100 Qs · 1 Hour', '-0.25 Negative'],
    difficulty: 'Medium',
    defaultQuestionCount: 100,
    timeLimitMinutes: 60,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    domainWeights: { banking: 6, quant: 4, reasoning: 4, verbal: 2, 'govt-gk': 2 },
    description:
      'Banking Prelims recruitment test (100 questions in 60 minutes / 1 hour, +1 / -0.25 negative marking) emphasizing Data Interpretation, Quant, Reasoning, and Economy.',
  },
  {
    id: 'kea-kpsc',
    keywords: [
      'kea',
      'kpsc',
      'fda',
      'sda',
      'pdo',
      'village accountant',
      'kptcl',
      'kartet',
      'group c',
      'karnataka',
    ],
    patternLabel: 'KEA / KPSC State Role (2 hrs · 100 Qs · -0.25)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['KEA / KPSC', '100 Qs · 2 Hours', '+1 / -0.25'],
    difficulty: 'Medium',
    defaultQuestionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    domainWeights: { 'govt-gk': 6, upsc: 3, quant: 4, reasoning: 4, verbal: 2 },
    description:
      'Karnataka KEA & KPSC competitive exam (FDA, SDA, PDO, Village Accountant, Group C): 100 questions in 120 minutes (+1 / -0.25) across General Studies, Mental Ability, Constitution, and Current Affairs.',
  },
  {
    id: 'upsc',
    keywords: [
      'upsc',
      'upsc prelims',
      'cse prelims',
      'ias',
      'ips',
      'cds',
      'nda',
      'capf',
      'epfo',
      'psc',
      'state psc',
      'bpsc',
      'uppsc',
      'mpsc',
      'ras',
      'rpsc',
      'wbcs',
      'tnpsc',
      'kpsc',
      'police',
      'daroga',
      'si exam',
    ],
    patternLabel: 'UPSC / Civil Services (2 hrs · 100 Qs · -0.66)',
    category: 'govt',
    categoryLabel: 'Government Exams',
    tags: ['Civil Services', '100 Qs · 2 Hours', '+2 / -0.66'],
    difficulty: 'Hard',
    defaultQuestionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 2,
    negativeMarks: 0.66,
    domainWeights: { upsc: 6, 'govt-gk': 6, railways: 2, quant: 2, reasoning: 1 },
    description:
      'Civil Services & Defence exam (100 questions in 120 minutes / 2 hours, +2 / -0.66) across Indian Polity, Modern History, Geography, Environment, and Economy.',
  },
  {
    id: 'gate',
    keywords: ['gate'],
    patternLabel: 'GATE Pattern (3 hrs · 65 Qs · -0.66)',
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    tags: ['GATE', '65 Qs · 3 Hours', '+2 / -0.66'],
    difficulty: 'Hard',
    defaultQuestionCount: 65,
    timeLimitMinutes: 180,
    marksPerQuestion: 2,
    negativeMarks: 0.66,
    domainWeights: { gate: 6, coding: 5, puzzle: 2, quant: 2 },
    description:
      'GATE CS/Technical screening format (65 questions, 180 minutes / 3 hours) covering Algorithms, OS, Networks, Data Structures, and SQL.',
  },
  {
    id: 'psu',
    keywords: ['isro', 'drdo', 'barc', 'nielit', 'nic', 'psu', 'aai', 'ongc'],
    patternLabel: 'PSU Scientist / Engg (90 min · 80 Qs · -0.33)',
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    tags: ['Technical PSU', '80 Qs · 90 Mins', '+1 / -0.33'],
    difficulty: 'Hard',
    defaultQuestionCount: 80,
    timeLimitMinutes: 90,
    marksPerQuestion: 1,
    negativeMarks: 0.33,
    domainWeights: { gate: 6, coding: 5, puzzle: 2, quant: 2 },
    description:
      'Technical PSU Scientist/Engineer screening exam (80 questions in 90 minutes, +1 / -0.33).',
  },
];

function toTitleCase(text) {
  const UPPER_KEEP = new Set([
    'rrb', 'ssc', 'cgl', 'chsl', 'cpo', 'mts', 'ntpc', 'alp', 'asm',
    'upsc', 'ias', 'cds', 'nda', 'ibps', 'sbi', 'rbi', 'lic', 'po',
    'tcs', 'nqt', 'oa', 'sde', 'dsa', 'sql', 'os', 'dbms', 'js',
    'it', 'isro', 'drdo', 'gate', 'psu', 'ibm', 'hcl', 'cts', 'ey',
    'kpmg', 'pwc', 'gk', 'gs', 'c++', 'dmrc', 'bpsc', 'uppsc', 'rpsc',
  ]);

  return text
    .trim()
    .split(/\s+/)
    .map((word) => {
      const clean = word.toLowerCase();
      if (UPPER_KEEP.has(clean)) return clean.toUpperCase();
      return clean.charAt(0).toUpperCase() + clean.slice(1);
    })
    .join(' ');
}

function detectQueryModifiers(lowerQuery) {
  const modifiers = {};
  if (/\b(aptitude|quant|quantitative|math|numerical)\b/.test(lowerQuery)) {
    modifiers.quant = (modifiers.quant || 0) + 4;
    modifiers.aptitude = (modifiers.aptitude || 0) + 3;
    modifiers.puzzle = (modifiers.puzzle || 0) + 2;
  }
  if (/\b(reason|reasoning|logical|logic|puzzle|brainteaser)\b/.test(lowerQuery)) {
    modifiers.reasoning = (modifiers.reasoning || 0) + 4;
    modifiers.puzzle = (modifiers.puzzle || 0) + 3;
  }
  if (/\b(coding|code|dsa|algorithm|sde|software|developer|programming|tech)\b/.test(lowerQuery)) {
    modifiers.coding = (modifiers.coding || 0) + 5;
  }
  if (/\b(sql|database|dbms)\b/.test(lowerQuery)) {
    modifiers.sql = (modifiers.sql || 0) + 7;
    modifiers.coding = (modifiers.coding || 0) + 3;
  }
  if (/\b(web|react|frontend|javascript|js|http|api)\b/.test(lowerQuery)) {
    modifiers.web = (modifiers.web || 0) + 7;
    modifiers.coding = (modifiers.coding || 0) + 3;
  }
  if (/\b(java)\b/.test(lowerQuery)) {
    modifiers.java = (modifiers.java || 0) + 7;
    modifiers.coding = (modifiers.coding || 0) + 3;
  }
  if (/\b(verbal|english|grammar|vocab)\b/.test(lowerQuery)) {
    modifiers.verbal = (modifiers.verbal || 0) + 6;
  }
  if (/\b(gk|gs|general|awareness|polity|history|science|geography|economy)\b/.test(lowerQuery)) {
    modifiers['govt-gk'] = (modifiers['govt-gk'] || 0) + 5;
  }
  return modifiers;
}

function inferFallbackProfile(lowerQuery) {
  const isGovtCue = /\b(govt|government|exam|sarkari|recruitment|constable|clerk|officer|inspector|patwari|tet|ctet|civil|defence|army|navy)\b/.test(
    lowerQuery
  );
  const isCodingCue = /\b(coding|dsa|sql|java|python|react|web|sde|developer|software|tech|engineer|algorithm)\b/.test(
    lowerQuery
  );
  const isCompanyCue = /\b(company|placement|campus|interview|hire|hiring|intern|internship|oa|assessment|analyst|consultant)\b/.test(
    lowerQuery
  );

  if (isGovtCue) {
    return {
      patternLabel: 'Government Exam Pattern (1 hr · 100 Qs · -0.25)',
      category: 'govt',
      categoryLabel: 'Government Exams',
      tags: ['Government Exam', '100 Qs · 1 Hour', '-0.25 Negative'],
      difficulty: 'Medium',
      defaultQuestionCount: 100,
      timeLimitMinutes: 60,
      marksPerQuestion: 1,
      negativeMarks: 0.25,
      domainWeights: { 'govt-gk': 5, quant: 4, reasoning: 4, railways: 3, ssc: 3 },
      description:
        'Custom government competitive exam (100 questions, 60 minutes, +1 / -0.25) featuring General Awareness, Quantitative Aptitude, and Logical Reasoning.',
    };
  }

  if (isCodingCue && !isCompanyCue) {
    return {
      patternLabel: 'Technical Interview Pattern (45 min · 30 Qs · -0.5)',
      category: 'coding',
      categoryLabel: 'Coding & Technical MCQs',
      tags: ['Technical MCQs', '30 Qs · 45 Mins', '+2 / -0.5 Marking'],
      difficulty: 'Medium',
      defaultQuestionCount: 30,
      timeLimitMinutes: 45,
      marksPerQuestion: 2,
      negativeMarks: 0.5,
      domainWeights: { coding: 6, google: 3, placement: 3, sql: 2, web: 2, java: 2 },
      description:
        'Technical interview preparation test (30 questions, 45 minutes) covering code execution output, data structures, SQL, and core CS fundamentals.',
    };
  }

  if (isCompanyCue) {
    return {
      patternLabel: 'Company Placement Pattern (1 hr · 60 Qs · No Negative)',
      category: 'placement',
      categoryLabel: 'Company Placement Tests',
      tags: ['Company Assessment', '60 Qs · 1 Hour', '+1 / 0 Marking'],
      difficulty: 'Medium',
      defaultQuestionCount: 60,
      timeLimitMinutes: 60,
      marksPerQuestion: 1,
      negativeMarks: 0,
      domainWeights: { placement: 5, quant: 4, reasoning: 4, puzzle: 3, coding: 3, verbal: 2 },
      description:
        'Company hiring assessment (60 questions, 60 minutes, zero negative marking) combining Quantitative Aptitude, Analytical Reasoning, Verbal Ability, and Programming Logic.',
    };
  }

  return {
    patternLabel: 'Standard Aptitude Pattern (30 min · 30 Qs · -0.25)',
    category: 'aptitude',
    categoryLabel: 'Aptitude & Reasoning',
    tags: ['Custom Mock', '30 Qs · 30 Mins', '+1 / -0.25 Marking'],
    difficulty: 'Medium',
    defaultQuestionCount: 30,
    timeLimitMinutes: 30,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    domainWeights: { aptitude: 4, quant: 4, reasoning: 4, puzzle: 3, verbal: 2, coding: 2 },
    description:
      'Tailored mock assessment (30 questions, 30 minutes) combining quantitative problem solving, logical reasoning, and analytical thinking.',
  };
}

export function inferWeightsFromExam(exam) {
  if (exam?.domainWeights) return exam.domainWeights;
  const weights = {};
  if (exam?.category === 'govt') {
    weights['govt-gk'] = 4;
    weights.quant = 3;
    weights.reasoning = 3;
  } else if (exam?.category === 'placement') {
    weights.placement = 4;
    weights.quant = 3;
    weights.coding = 3;
    weights.puzzle = 3;
  } else if (exam?.category === 'coding') {
    weights.coding = 6;
    weights.gate = 2;
  } else {
    weights.aptitude = 5;
    weights.quant = 4;
    weights.reasoning = 4;
  }

  const lowerTitle = (exam?.title || '').toLowerCase();
  if (/rail|rrb|station master|ntpc|alp|dmrc/.test(lowerTitle)) {
    weights.railways = 7;
  }
  if (/google/.test(lowerTitle)) {
    weights.google = 6;
    weights.puzzle = 5;
  }
  if (/ssc/.test(lowerTitle)) weights.ssc = 6;
  if (/ibps|sbi|bank|rbi/.test(lowerTitle)) weights.banking = 6;
  if (/upsc|cds|nda|psc/.test(lowerTitle)) weights.upsc = 6;

  (exam?.questions || []).forEach((q) => {
    (q.domains || []).forEach((d) => {
      weights[d] = (weights[d] || 0) + 1;
    });
  });

  return weights;
}

/**
 * Generates a fresh, randomized, non-repeating question set for EVERY exam launch,
 * retake, or restart—supporting anywhere from 5 up to 150 distinct questions
 * by blending domain-matched curated questions with procedural variations.
 */
export function instantiateRandomizedQuestions(
  exam,
  { targetCount, excludeIds = [], questionFormat } = {}
) {
  const weights = inferWeightsFromExam(exam);
  const count = Math.max(
    3,
    Math.min(
      Number(targetCount) || exam.questionCount || exam.questions?.length || 15,
      150
    )
  );
  const excludeSet = new Set(excludeIds);
  const formatMode = questionFormat || exam?.questionFormat || 'mixed';

  const involvesCoding = Boolean(
    exam?.category === 'coding' ||
      weights.coding ||
      weights.sql ||
      weights.java ||
      weights.web ||
      (weights.google && /sde|software|developer|coding|oa|engineer/i.test(exam?.title || ''))
  );

  // Build sorted pool of real keyboard-typed coding problems when exam includes coding/SQL
  let selectedTypedCoding = [];
  if (involvesCoding && formatMode !== 'pseudocode-mcq') {
    const scoredCoding = CODING_PROBLEM_BANK.map((q) => {
      let score = 0;
      for (const d of q.domains || []) {
        if (weights[d]) score += weights[d];
      }
      if (weights.sql && q.isSql) score += 8;
      const unseenBonus = excludeSet.has(q.id) ? -4 : 3;
      return {
        question: q,
        totalScore: score + unseenBonus + Math.random() * 4,
      };
    }).sort((a, b) => b.totalScore - a.totalScore);

    if (formatMode === 'coding-only') {
      const sqlOnly = weights.sql && !weights.coding;
      const filtered = sqlOnly
        ? scoredCoding.filter((e) => e.question.isSql)
        : scoredCoding;
      return filtered.slice(0, Math.min(count, filtered.length)).map((e) => e.question);
    }

    const codingQuota = Math.min(
      CODING_PROBLEM_BANK.length,
      exam?.category === 'coding'
        ? Math.max(3, Math.ceil(count * 0.35))
        : Math.max(2, Math.floor(count * 0.2))
    );
    selectedTypedCoding = scoredCoding.slice(0, codingQuota).map((e) => e.question);
  }

  const remainingForMcq = Math.max(0, count - selectedTypedCoding.length);
  if (remainingForMcq === 0) {
    return shuffleArray(selectedTypedCoding);
  }

  const quantLogicWeight =
    (weights.quant || 0) +
    (weights.reasoning || 0) +
    (weights.aptitude || 0) +
    (weights.railways || 0) +
    (weights.ssc || 0) +
    (weights.banking || 0) +
    (weights.placement || 0) +
    (weights.coding || 0) +
    (weights.google || 0);

  // For larger exams (e.g. 60–100 Qs), blend curated bank + many procedural problems so every slot is unique
  const curatedQuota = Math.min(
    QUESTION_BANK.length,
    quantLogicWeight > 0 ? Math.max(10, Math.floor(remainingForMcq * 0.45)) : remainingForMcq
  );

  const scoredCurated = QUESTION_BANK.map((q) => {
    let score = 0;
    for (const domain of q.domains || []) {
      if (weights[domain]) {
        score += weights[domain];
      }
    }
    if (exam.difficulty && q.difficulty === exam.difficulty) {
      score += 1.5;
    }
    const unseenBonus = excludeSet.has(q.id) ? -4 : 3;
    const randomJitter = Math.random() * 4.5;
    return {
      question: q,
      totalScore: score + unseenBonus + randomJitter,
    };
  });

  scoredCurated.sort((a, b) => b.totalScore - a.totalScore);

  const selectedCurated = scoredCurated
    .slice(0, curatedQuota)
    .map((entry) => entry.question);

  const remainingNeeded = Math.max(0, remainingForMcq - selectedCurated.length);
  const curatedPrompts = selectedCurated.map((q) => q.question);
  const proceduralQuestions =
    remainingNeeded > 0
      ? generateProceduralQuestions(weights, remainingNeeded, curatedPrompts)
      : [];

  // Safety fallback if procedural pool exhausted unique variants for ultra-large counts (>120)
  const mcqPart = [...proceduralQuestions, ...selectedCurated];
  if (mcqPart.length < remainingForMcq) {
    const pickedIds = new Set(selectedCurated.map((q) => q.id));
    const seenPrompts = new Set(mcqPart.map((q) => q.question));
    for (const entry of scoredCurated) {
      if (mcqPart.length >= remainingForMcq) break;
      if (!pickedIds.has(entry.question.id) && !seenPrompts.has(entry.question.question)) {
        mcqPart.push(entry.question);
        pickedIds.add(entry.question.id);
        seenPrompts.add(entry.question.question);
      }
    }
  }

  // Keep keyboard coding problems smoothly interwoven (put 1st coding problem up front on coding exams!)
  const shuffledMcqs = shuffleArray(mcqPart).slice(0, remainingForMcq);
  if (selectedTypedCoding.length > 0 && exam?.category === 'coding') {
    return [
      selectedTypedCoding[0],
      ...shuffleArray([...selectedTypedCoding.slice(1), ...shuffledMcqs]),
    ].slice(0, count);
  }
  return shuffleArray([...selectedTypedCoding, ...shuffledMcqs]).slice(0, count);
}

export function materializeDirectoryExam(entry) {
  if (!entry) return null;
  const negText =
    entry.negativeMarks > 0
      ? `-${entry.negativeMarks} marks deducted per incorrect answer`
      : 'zero negative marking';

  return {
    ...entry,
    questions: instantiateRandomizedQuestions(entry, {
      targetCount: entry.questionCount,
    }),
    guidelines: [
      `Role Pattern: ${entry.patternLabel} (${entry.questionCount} questions, ${entry.timeLimitMinutes} minutes).`,
      `Marking scheme: +${entry.marksPerQuestion} marks per correct answer with ${negText}.`,
      'Every attempt generates a freshly randomized set of questions and order.',
      'Timed Exam Mode auto-submits at 00:00; Practice Mode unlocks hints and step-by-step solutions immediately.',
    ],
  };
}

export function resolveExamPreviewFromQuery(rawQuery) {
  const cleaned = rawQuery.trim();
  if (!cleaned) return null;

  const lower = cleaned.toLowerCase();
  let matchedProfile = null;
  let longestKeywordMatch = 0;

  for (const profile of EXAM_PROFILES) {
    for (const kw of profile.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'i');
      if (regex.test(lower) && kw.length > longestKeywordMatch) {
        matchedProfile = profile;
        longestKeywordMatch = kw.length;
      }
    }
  }

  const baseProfile = matchedProfile || inferFallbackProfile(lower);
  const modifiers = detectQueryModifiers(lower);

  const mergedWeights = { ...baseProfile.domainWeights };
  Object.entries(modifiers).forEach(([domain, weight]) => {
    mergedWeights[domain] = (mergedWeights[domain] || 0) + weight;
  });

  if (/\baptitude\b/.test(lower) && baseProfile.category === 'placement') {
    mergedWeights.puzzle = (mergedWeights.puzzle || 0) + 4;
    mergedWeights.quant = (mergedWeights.quant || 0) + 4;
    mergedWeights.reasoning = (mergedWeights.reasoning || 0) + 3;
  }

  const formattedTitle = toTitleCase(cleaned);
  const title = /\b(exam|test|mock|assessment|oa|prelims|mains|quiz|prep)\b/i.test(formattedTitle)
    ? formattedTitle
    : `${formattedTitle} Mock Exam`;

  return {
    query: cleaned,
    isMatchedProfile: Boolean(matchedProfile),
    patternLabel: baseProfile.patternLabel,
    title,
    category: baseProfile.category,
    categoryLabel: baseProfile.categoryLabel,
    tags: Array.from(new Set([...baseProfile.tags, 'Custom Exam'])),
    difficulty: baseProfile.difficulty,
    questionCount: baseProfile.defaultQuestionCount,
    maxAvailableQuestions: 150,
    timeLimitMinutes: baseProfile.timeLimitMinutes,
    marksPerQuestion: baseProfile.marksPerQuestion,
    negativeMarks: baseProfile.negativeMarks,
    description: baseProfile.description,
    domainWeights: mergedWeights,
  };
}

export function generateExamFromQuery(rawQuery, overrides = {}) {
  const preview = resolveExamPreviewFromQuery(rawQuery);
  if (!preview) return null;

  const questionCount = Math.max(
    3,
    Math.min(Number(overrides.questionCount) || preview.questionCount, 150)
  );
  const timeLimitMinutes = Math.max(
    1,
    Number(overrides.timeLimitMinutes) || preview.timeLimitMinutes
  );
  const marksPerQuestion =
    overrides.marksPerQuestion !== undefined
      ? Number(overrides.marksPerQuestion)
      : preview.marksPerQuestion;
  const negativeMarks =
    overrides.negativeMarks !== undefined
      ? Number(overrides.negativeMarks)
      : preview.negativeMarks;
  const difficulty = overrides.difficulty || preview.difficulty;

  const baseExam = {
    id: `custom-${preview.query
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32)}-${Date.now()}`,
    isCustom: true,
    searchQuery: preview.query,
    title: preview.title,
    category: preview.category,
    categoryLabel: preview.categoryLabel,
    patternLabel: preview.patternLabel,
    tags: preview.tags,
    difficulty,
    questionCount,
    timeLimitMinutes,
    marksPerQuestion,
    negativeMarks,
    domainWeights: preview.domainWeights,
    description: preview.description,
  };

  const questions = instantiateRandomizedQuestions(baseExam, {
    targetCount: questionCount,
  });

  const negLabel =
    negativeMarks > 0
      ? `-${negativeMarks} marks deducted for each incorrect answer`
      : 'No negative marking for incorrect answers';

  return {
    ...baseExam,
    guidelines: [
      `Pattern: ${preview.patternLabel} (${questions.length} randomized questions, ${timeLimitMinutes} minutes).`,
      `Marking scheme: +${marksPerQuestion} marks per correct answer; ${negLabel}.`,
      'Every attempt draws a freshly randomized question set.',
      'Timed Exam Mode auto-submits at 00:00; Practice Mode unlocks hints and step-by-step solutions immediately.',
    ],
    questions,
  };
}

export function applyCustomRulesToExam(exam, rules) {
  const targetCount = Math.max(
    3,
    Math.min(
      Number(rules.questionCount) || exam.questionCount || exam.questions?.length || 15,
      150
    )
  );
  const timeLimitMinutes = Math.max(1, Number(rules.timeLimitMinutes) || exam.timeLimitMinutes);
  const marksPerQuestion =
    rules.marksPerQuestion !== undefined
      ? Number(rules.marksPerQuestion)
      : exam.marksPerQuestion;
  const negativeMarks =
    rules.negativeMarks !== undefined ? Number(rules.negativeMarks) : exam.negativeMarks;
  const questionFormat = rules.questionFormat || exam.questionFormat || 'mixed';

  const updatedQuestions = instantiateRandomizedQuestions(exam, {
    targetCount,
    questionFormat,
  });

  const negText =
    negativeMarks > 0
      ? `-${negativeMarks} marks deducted per wrong answer`
      : 'zero negative marking';

  const updatedGuidelines = [
    `Configured test pattern: ${updatedQuestions.length} randomized questions in ${timeLimitMinutes} minutes.`,
    `Marking scheme: +${marksPerQuestion} marks per correct answer with ${negText}.`,
    'Unanswered questions carry zero marks with no negative deduction.',
    'You can retake this exam unlimited times in Timed or Practice mode with new questions each time.',
  ];

  return {
    ...exam,
    questionFormat,
    questionCount: updatedQuestions.length,
    timeLimitMinutes,
    marksPerQuestion,
    negativeMarks,
    guidelines: updatedGuidelines,
    questions: updatedQuestions,
  };
}
