export const STORAGE_KEYS = {
  ATTEMPTS: 'mindbench_attempts_v1',
  CUSTOM_EXAMS: 'mindbench_custom_exams_v1',
  THEME: 'mindbench_theme',
  ACTIVE_SESSION: 'mindbench_active_session_v1',
  CUSTOM_YOUTUBE: 'mindbench_custom_youtube_v1',
  LEARN_PROGRESS: 'mindbench_learn_progress_v1',
  INTERVIEW_PROGRESS: 'mindbench_interview_progress_v1',
};

export function loadAttempts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttempts(attempts) {
  const tiers = [30, 15, 8, 3];
  for (const limit of tiers) {
    try {
      localStorage.setItem(
        STORAGE_KEYS.ATTEMPTS,
        JSON.stringify(attempts.slice(0, limit))
      );
      return;
    } catch {
      // Retry with fewer full-attempt snapshots if browser quota is tight
    }
  }
}

export function loadCustomExams() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_EXAMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomExams(customExams) {
  try {
    localStorage.setItem(
      STORAGE_KEYS.CUSTOM_EXAMS,
      JSON.stringify(customExams.slice(0, 30))
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light
  }
  return 'light';
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // Ignore storage errors cleanly
  }
}

export function loadActiveSession(examId, mode) {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      parsed.examId === examId &&
      parsed.mode === mode &&
      Array.isArray(parsed.questions) &&
      parsed.questions.length > 0
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveSession(sessionData) {
  try {
    sessionStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(sessionData));
  } catch {
    // Ignore sessionStorage quota issues
  }
}

export function clearActiveSession(examId, mode) {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!examId || (parsed?.examId === examId && (!mode || parsed?.mode === mode))) {
      sessionStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    }
  } catch {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    } catch {
      // Ignore
    }
  }
}

function readJsonLocalStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function loadCustomYouTubeChannels() {
  const parsed = readJsonLocalStorage(STORAGE_KEYS.CUSTOM_YOUTUBE, []);
  return Array.isArray(parsed) ? parsed : [];
}

export function saveCustomYouTubeChannels(channels) {
  try {
    localStorage.setItem(
      STORAGE_KEYS.CUSTOM_YOUTUBE,
      JSON.stringify(channels.slice(0, 50))
    );
  } catch {
    // Ignore storage quota errors
  }
}

const DEFAULT_LEARN_PROGRESS = {
  pinnedChannels: [],
  practicedChannels: [],
  completedLessons: [],
  solvedChallenges: [],
};

export function loadLearnProgress() {
  const parsed = readJsonLocalStorage(STORAGE_KEYS.LEARN_PROGRESS, null);
  if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_LEARN_PROGRESS };
  return {
    pinnedChannels: Array.isArray(parsed.pinnedChannels) ? parsed.pinnedChannels : [],
    practicedChannels: Array.isArray(parsed.practicedChannels) ? parsed.practicedChannels : [],
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
  };
}

export function saveLearnProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEYS.LEARN_PROGRESS, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

const DEFAULT_INTERVIEW_PROGRESS = {
  bookmarkedCompanies: [],
  reviewedQuestions: [],
  userNotes: {},
};

export function loadInterviewProgress() {
  const parsed = readJsonLocalStorage(STORAGE_KEYS.INTERVIEW_PROGRESS, null);
  if (!parsed || typeof parsed !== 'object') {
    return { ...DEFAULT_INTERVIEW_PROGRESS };
  }
  return {
    bookmarkedCompanies: Array.isArray(parsed.bookmarkedCompanies)
      ? parsed.bookmarkedCompanies
      : [],
    reviewedQuestions: Array.isArray(parsed.reviewedQuestions)
      ? parsed.reviewedQuestions
      : [],
    userNotes:
      parsed.userNotes && typeof parsed.userNotes === 'object' ? parsed.userNotes : {},
  };
}

export function saveInterviewProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEYS.INTERVIEW_PROGRESS, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
