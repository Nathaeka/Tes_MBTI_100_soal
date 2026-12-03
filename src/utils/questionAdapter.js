/**
 * Data adapter and validator for MBTI questions.
 * Handles normalization between the raw question source format and the application schema.
 */

export const VALID_POLES = ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'];
export const VALID_PAIRS = ['EI', 'SN', 'TF', 'JP'];

const PAIR_POLES = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P']
};

/**
 * Infer the dimension axis ('EI', 'SN', 'TF', 'JP') from a single pole.
 */
export function inferPairFromPole(pole) {
  const p = (pole || '').toUpperCase().trim();
  if (p === 'E' || p === 'I') return 'EI';
  if (p === 'S' || p === 'N') return 'SN';
  if (p === 'T' || p === 'F') return 'TF';
  if (p === 'J' || p === 'P') return 'JP';
  return 'UNKNOWN';
}

/**
 * Get the opposite pole within a dimension pair.
 */
export function getOppositePole(pair, pole) {
  const p = (pole || '').toUpperCase().trim();
  const poles = PAIR_POLES[pair];
  if (!poles) return '';
  if (poles[0] === p) return poles[1];
  if (poles[1] === p) return poles[0];
  return '';
}

/**
 * Infer the dimension axis ('EI', 'SN', 'TF', 'JP') from two poles.
 */
export function inferDimensionPair(poleA, poleB) {
  const pA = (poleA || '').toUpperCase().trim();
  const pB = (poleB || '').toUpperCase().trim();
  const sorted = [pA, pB].sort().join('');

  if (sorted === 'EI') return 'EI';
  if (sorted === 'NS') return 'SN';
  if (sorted === 'FT') return 'TF';
  if (sorted === 'JP') return 'JP';

  return 'UNKNOWN';
}

/**
 * Normalizes a single question into the contract schema:
 * {
 *   id: number,
 *   question: string,
 *   dimension: 'EI' | 'SN' | 'TF' | 'JP',
 *   options: [
 *     { id: 'A', text: string, dimension: string },
 *     { id: 'B', text: string, dimension: string }
 *   ],
 *   isActive: boolean
 * }
 */
export function normalizeQuestion(raw, index = 0) {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Data pertanyaan tidak valid pada indeks ${index}`);
  }

  let id = index + 1;
  if (raw.id !== undefined && raw.id !== null && String(raw.id).trim() !== '') {
    const rawIdStr = String(raw.id).trim();
    id = /^\d+$/.test(rawIdStr) ? Number(rawIdStr) : rawIdStr;
  }

  const statement =
    typeof raw.statement === 'string' && raw.statement.trim()
      ? raw.statement.trim()
      : typeof raw.question === 'string'
      ? raw.question.trim()
      : '';

  const statementEn =
    typeof raw.statementEn === 'string' && raw.statementEn.trim()
      ? raw.statementEn.trim()
      : undefined;

  const targetDimension = (raw.targetDimension || '').toUpperCase().trim();
  let dimensionPair = (raw.dimensionPair || raw.dimension || '').toUpperCase().trim();
  if (!dimensionPair || !VALID_PAIRS.includes(dimensionPair)) {
    if (targetDimension) {
      dimensionPair = inferPairFromPole(targetDimension);
    } else if (Array.isArray(raw.options) && raw.options.length >= 2) {
      dimensionPair = inferDimensionPair(raw.options[0]?.dimension, raw.options[1]?.dimension);
    } else {
      dimensionPair = 'UNKNOWN';
    }
  }

  const reverseScored = Boolean(raw.reverseScored);
  const isActive = raw.isActive !== undefined ? Boolean(raw.isActive) : true;

  return {
    id,
    dimensionPair,
    targetDimension,
    statement,
    ...(statementEn ? { statementEn } : {}),
    reverseScored,
    isActive
  };
}

/**
 * Normalizes an array of raw questions.
 */
export function normalizeQuestions(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((item, idx) => normalizeQuestion(item, idx));
}

/**
 * Validates a single normalized question.
 * Returns { isValid: boolean, errors: string[] }
 */
export function validateQuestion(q, lang = 'id') {
  const isEn = lang === 'en';
  const errors = [];

  if (
    q.id === undefined ||
    q.id === null ||
    (typeof q.id === 'number' && isNaN(q.id)) ||
    (typeof q.id === 'string' && q.id.trim() === '')
  ) {
    errors.push(isEn ? 'Question ID is invalid or empty' : 'ID pertanyaan tidak valid atau kosong');
  }

  const text = q.statement ?? q.question ?? '';
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    errors.push(isEn ? 'Statement text cannot be empty' : 'Teks pernyataan tidak boleh kosong');
  }

  const pair = q.dimensionPair ?? q.dimension;
  if (!VALID_PAIRS.includes(pair)) {
    errors.push(isEn ? `Invalid dimension pair ("${pair}")` : `Pasangan dimensi ("${pair}") tidak valid`);
  }

  if (!VALID_POLES.includes(q.targetDimension)) {
    errors.push(isEn ? `Invalid target pole ("${q.targetDimension}")` : `Target dimensi ("${q.targetDimension}") tidak valid`);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates a complete list of questions.
 * Returns comprehensive audit results.
 */
export function validateQuestionList(list, lang = 'id') {
  const isEn = lang === 'en';
  const normalized = normalizeQuestions(list);
  const errors = [];
  const warnings = [];
  const idMap = new Map();
  const duplicateIds = new Set();
  const textMap = new Map();
  const duplicateTexts = new Set();

  const dimensionDistribution = {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
    UNKNOWN: 0
  };

  const poleDistribution = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  };

  let activeCount = 0;

  normalized.forEach((q, idx) => {
    // Check ID duplicates
    if (idMap.has(q.id)) {
      duplicateIds.add(q.id);
    } else {
      idMap.set(q.id, idx);
    }

    // Check duplicate texts
    const cleanText = (q.statement || '').toLowerCase().trim();
    if (cleanText) {
      if (textMap.has(cleanText)) {
        duplicateTexts.add(q.id);
      } else {
        textMap.set(cleanText, q.id);
      }
    }

    // Validate single question
    const singleValidation = validateQuestion(q, lang);
    if (!singleValidation.isValid) {
      errors.push(`${isEn ? 'Question' : 'Soal'} #${q.id}: ${singleValidation.errors.join(', ')}`);
    }

    if (q.isActive) {
      activeCount++;
    }

    // Tally dimensions
    const pair = q.dimensionPair;
    if (dimensionDistribution[pair] !== undefined) {
      dimensionDistribution[pair]++;
    } else {
      dimensionDistribution.UNKNOWN++;
    }

    if (poleDistribution[q.targetDimension] !== undefined) {
      poleDistribution[q.targetDimension]++;
    }
  });

  if (duplicateIds.size > 0) {
    errors.push(
      isEn
        ? `Duplicate IDs found: ${Array.from(duplicateIds).join(', ')}`
        : `Ditemukan ID duplikat: ${Array.from(duplicateIds).join(', ')}`
    );
  }

  if (duplicateTexts.size > 0) {
    warnings.push(
      isEn
        ? `Similar/duplicate question statements found on IDs: ${Array.from(duplicateTexts).join(', ')}`
        : `Ditemukan teks pertanyaan serupa/duplikat pada ID: ${Array.from(duplicateTexts).join(', ')}`
    );
  }

  if (normalized.length === 0) {
    warnings.push(isEn ? 'Question list is currently empty' : 'Daftar pertanyaan masih kosong');
  }

  return {
    isValid: errors.length === 0,
    totalCount: normalized.length,
    activeCount,
    errors,
    warnings,
    duplicateIds: Array.from(duplicateIds),
    duplicateTexts: Array.from(duplicateTexts),
    dimensionDistribution,
    poleDistribution,
    normalized
  };
}

/**
 * Unbiased Fisher-Yates shuffle returning a new randomized array of active question IDs.
 */
export function createShuffledQuestionOrder(questionsList, rng = Math.random) {
  const activeIds = (questionsList || [])
    .filter((q) => q && q.isActive !== false && q.id !== undefined && q.id !== null)
    .map((q) => q.id);

  const shuffled = [...activeIds];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Orders active questions according to a stored session questionOrder array,
 * appending any newly activated questions without losing or duplicating items.
 */
export function orderQuestionsBySession(questionsList, questionOrder) {
  const activeQuestions = (questionsList || []).filter((q) => q && q.isActive !== false);
  if (!Array.isArray(questionOrder) || questionOrder.length === 0) {
    return activeQuestions;
  }

  const byId = new Map(activeQuestions.map((q) => [String(q.id), q]));
  const ordered = [];
  const usedIds = new Set();

  questionOrder.forEach((rawId) => {
    const key = String(rawId);
    const match = byId.get(key);
    if (match && !usedIds.has(key)) {
      ordered.push(match);
      usedIds.add(key);
    }
  });

  activeQuestions.forEach((q) => {
    const key = String(q.id);
    if (!usedIds.has(key)) {
      ordered.push(q);
      usedIds.add(key);
    }
  });

  return ordered;
}

