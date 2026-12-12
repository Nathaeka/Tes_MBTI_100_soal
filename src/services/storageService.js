/**
 * LocalStorage Service for SiapaSih? MBTI Application.
 * Handles storage of questions (CRUD), bank version migration, quiz active sessions, and test results.
 */

import defaultQuestions from '../data/questions.json';
import { normalizeQuestions } from '../utils/questionAdapter.js';

export const QUESTION_BANK_VERSION = 'psychora-93-v1';

const STORAGE_KEYS = {
  QUESTIONS: 'mindtype_questions_v1',
  QUESTION_BANK_VERSION: 'mindtype_question_bank_version_v1',
  SESSION: 'mindtype_active_session_v1',
  LAST_RESULT: 'mindtype_last_result_v1',
  THEME: 'mindtype_theme_v1',
  LANGUAGE: 'mindtype_language_v1'
};

/**
 * Safely parse JSON from localStorage
 */
function safeParse(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[storageService] Gagal membaca key "${key}" dari localStorage:`, err);
    return fallback;
  }
}

/**
 * Safely write JSON to localStorage
 */
function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`[storageService] Gagal menyimpan key "${key}" ke localStorage:`, err);
    return false;
  }
}

/**
 * Get the current question dataset.
 * Automatically upgrades legacy cached datasets (e.g. 40-item bank) to the latest built-in 93-item bank.
 */
export function getStoredQuestions() {
  const storedVersion = safeParse(STORAGE_KEYS.QUESTION_BANK_VERSION, null);
  const stored = safeParse(STORAGE_KEYS.QUESTIONS, null);

  if (storedVersion === QUESTION_BANK_VERSION && Array.isArray(stored) && stored.length > 0) {
    const normalized = normalizeQuestions(stored);
    const hasBrokenItems = normalized.some(
      (q) => !q.statement || !q.dimensionPair || !q.targetDimension
    );
    if (!hasBrokenItems) {
      return normalized;
    }
  }

  // First time initialization, version upgrade from legacy 40-item bank, or recovery from incompatible schema
  const normalizedDefault = normalizeQuestions(defaultQuestions);
  safeSet(STORAGE_KEYS.QUESTIONS, normalizedDefault);
  safeSet(STORAGE_KEYS.QUESTION_BANK_VERSION, QUESTION_BANK_VERSION);
  return normalizedDefault;
}

/**
 * Save updated question list to localStorage
 */
export function saveQuestions(questionsList) {
  const normalized = normalizeQuestions(questionsList);
  safeSet(STORAGE_KEYS.QUESTION_BANK_VERSION, QUESTION_BANK_VERSION);
  return safeSet(STORAGE_KEYS.QUESTIONS, normalized);
}

/**
 * Reset question list back to pristine default questions
 */
export function resetQuestionsToDefault() {
  const normalizedDefault = normalizeQuestions(defaultQuestions);
  const questionsSaved = safeSet(STORAGE_KEYS.QUESTIONS, normalizedDefault);
  const versionSaved = safeSet(STORAGE_KEYS.QUESTION_BANK_VERSION, QUESTION_BANK_VERSION);
  if (!questionsSaved || !versionSaved) {
    return null;
  }
  return normalizedDefault;
}

/**
 * Classifies whether a stored session matches the current bank version, schema, and active questions.
 * Returns { compatible: boolean, reason: 'legacy_version' | 'active_bank_changed' | 'invalid_session' | null }.
 */
export function getSessionCompatibility(session, currentQuestions = defaultQuestions) {
  if (!session || typeof session !== 'object' || Array.isArray(session)) {
    return { compatible: false, reason: 'invalid_session' };
  }

  const activeIds = new Set(
    (currentQuestions || [])
      .filter((q) => q && q.isActive !== false)
      .map((q) => String(q.id))
  );

  // Separate explicit/identifiable legacy bank sessions from structurally corrupted sessions
  if (session.bankVersion !== QUESTION_BANK_VERSION) {
    const hasExplicitOtherVersion =
      typeof session.bankVersion === 'string' && session.bankVersion.trim() !== '';
    const hasLegacyProgressShape =
      typeof session.currentQuestionIndex === 'number' ||
      (session.answers &&
        typeof session.answers === 'object' &&
        !Array.isArray(session.answers) &&
        Object.keys(session.answers).length > 0);

    if (hasExplicitOtherVersion || hasLegacyProgressShape) {
      return { compatible: false, reason: 'legacy_version' };
    }
    return { compatible: false, reason: 'invalid_session' };
  }

  // Validate required structure for current-version sessions
  const hasValidOrder = Array.isArray(session.questionOrder) && session.questionOrder.length > 0;
  const hasValidAnswersObject =
    session.answers !== undefined &&
    session.answers !== null &&
    typeof session.answers === 'object' &&
    !Array.isArray(session.answers);
  const hasValidIndex =
    typeof session.currentQuestionIndex === 'number' &&
    Number.isInteger(session.currentQuestionIndex) &&
    session.currentQuestionIndex >= 0;

  if (!hasValidOrder || !hasValidAnswersObject || !hasValidIndex) {
    return { compatible: false, reason: 'invalid_session' };
  }

  const answerKeys = Object.keys(session.answers);
  if (answerKeys.some((id) => !activeIds.has(String(id)))) {
    return { compatible: false, reason: 'active_bank_changed' };
  }

  if (
    activeIds.size > 0 &&
    !session.questionOrder.some((id) => activeIds.has(String(id)))
  ) {
    return { compatible: false, reason: 'active_bank_changed' };
  }

  return { compatible: true, reason: null };
}

/**
 * Checks whether a stored session matches the current 93-item bank & shuffled order format.
 */
export function isSessionCompatible(session, currentQuestions = defaultQuestions) {
  return getSessionCompatibility(session, currentQuestions).compatible;
}

/**
 * Retrieve active quiz session
 */
export function getStoredSession() {
  const session = safeParse(STORAGE_KEYS.SESSION, null);
  if (!session || typeof session !== 'object') return null;

  // Filter out any legacy non-Likert answers (e.g. 'A'/'B') so only valid 1-5 numbers remain
  const cleanAnswers = {};
  if (session.answers && typeof session.answers === 'object') {
    for (const [qId, val] of Object.entries(session.answers)) {
      const num = Number(val);
      if (Number.isInteger(num) && num >= 1 && num <= 5) {
        cleanAnswers[qId] = num;
      }
    }
  }

  return {
    ...session,
    answers: cleanAnswers
  };
}

/**
 * Save active quiz session
 */
export function saveSession(sessionData) {
  const payload = {
    ...sessionData,
    bankVersion: sessionData?.bankVersion || QUESTION_BANK_VERSION,
    lastUpdated: new Date().toISOString()
  };
  return safeSet(STORAGE_KEYS.SESSION, payload);
}

/**
 * Clear active quiz session
 */
export function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Retrieve last completed test result
 */
export function getLastResult() {
  return safeParse(STORAGE_KEYS.LAST_RESULT, null);
}

/**
 * Save completed test result
 */
export function saveLastResult(result) {
  return safeSet(STORAGE_KEYS.LAST_RESULT, result);
}

/**
 * Clear completed test result
 */
export function clearLastResult() {
  try {
    localStorage.removeItem(STORAGE_KEYS.LAST_RESULT);
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Retrieve stored color theme ('light' | 'dark')
 */
export function getStoredTheme() {
  const stored = safeParse(STORAGE_KEYS.THEME, null);
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/**
 * Save color theme ('light' | 'dark')
 */
export function saveTheme(theme) {
  return safeSet(STORAGE_KEYS.THEME, theme);
}

/**
 * Retrieve stored language preference ('id' | 'en').
 * Defaults to Indonesian ('id').
 */
export function getStoredLanguage() {
  const stored = safeParse(STORAGE_KEYS.LANGUAGE, null);
  if (stored === 'en' || stored === 'id') {
    return stored;
  }
  return 'id';
}

/**
 * Save language preference ('id' | 'en')
 */
export function saveLanguage(lang) {
  const normalized = lang === 'en' ? 'en' : 'id';
  return safeSet(STORAGE_KEYS.LANGUAGE, normalized);
}
