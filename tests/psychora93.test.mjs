import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Minimal browser-like globals for storageService, LanguageProvider, and SSR smoke tests
const memoryStore = new Map();
globalThis.localStorage = {
  getItem(key) {
    return memoryStore.has(key) ? memoryStore.get(key) : null;
  },
  setItem(key, value) {
    memoryStore.set(key, String(value));
  },
  removeItem(key) {
    memoryStore.delete(key);
  },
  clear() {
    memoryStore.clear();
  }
};

if (typeof globalThis.window === 'undefined') {
  globalThis.window = {
    scrollTo: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} })
  };
}

if (typeof globalThis.document === 'undefined') {
  globalThis.document = {
    documentElement: { lang: 'id', classList: { add: () => {}, remove: () => {} } },
    title: '',
    querySelector: () => null
  };
}

import questions from '../frontend/src/data/questions.json' with { type: 'json' };
import { DEFAULT_QUESTIONS_EN, getLocalizedQuestionStatement } from '../frontend/src/i18n/questionsEn.js';
import { TRANSLATIONS } from '../frontend/src/i18n/translations.js';
import { LanguageProvider, preloadLanguagePack } from '../frontend/src/i18n/LanguageContext.jsx';
import { calculateMBTI } from '../frontend/src/utils/scoring.js';
import {
  validateQuestionList,
  createShuffledQuestionOrder,
  orderQuestionsBySession
} from '../frontend/src/utils/questionAdapter.js';
import {
  QUESTION_BANK_VERSION,
  getStoredQuestions,
  saveQuestions,
  getStoredSession,
  saveSession,
  getSessionCompatibility,
  isSessionCompatible,
  saveLastResult,
  getLastResult,
  saveLanguage
} from '../frontend/src/services/storageService.js';
import { getPdfDimensionVisualState } from '../frontend/src/utils/generatePdf.js';
import Navbar from '../frontend/src/components/Navbar.jsx';
import QuestionCard, { LIKERT_OPTIONS } from '../frontend/src/components/QuestionCard.jsx';
import DimensionBar from '../frontend/src/components/DimensionBar.jsx';
import ResultPage from '../frontend/src/pages/ResultPage.jsx';
import QuizPage from '../frontend/src/pages/QuizPage.jsx';
import LandingPage from '../frontend/src/pages/LandingPage.jsx';
import HowItWorksPage from '../frontend/src/pages/HowItWorksPage.jsx';
import AdminPage from '../frontend/src/pages/AdminPage.jsx';

await preloadLanguagePack('en');

function parseSourceBank(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const items = [];
  const lines = raw.split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\*\s+\*\*(\d+)\.\*\*\s+(.+?)\s*$/);
    if (match) {
      const number = Number(match[1]);
      const statement = match[2].replace(/\s*\*?\(Revisi\)\*?\s*$/i, '').trim();
      items.push({ number, statement });
    }
  }
  return items;
}

function buildAnswersForTargetType(targetCode, neutralAxes = new Set()) {
  const axisTargets = {
    EI: targetCode[0],
    SN: targetCode[1],
    TF: targetCode[2],
    JP: targetCode[3]
  };
  const answers = {};
  for (const q of questions) {
    if (neutralAxes.has(q.dimensionPair) || axisTargets[q.dimensionPair] === '?') {
      answers[q.id] = 3;
    } else {
      answers[q.id] = q.targetDimension === axisTargets[q.dimensionPair] ? 5 : 1;
    }
  }
  return answers;
}

test('1. Question bank matches revised 93-item source verbatim with exact IDs and pole distribution', () => {
  const sourcePath = path.resolve(process.cwd(), 'tests/fixtures/__PSYCHORA_soal_77109514.txt');
  const sourceItems = parseSourceBank(sourcePath);

  assert.equal(sourceItems.length, 93, 'Source document must contain exactly 93 statements');
  assert.equal(questions.length, 93, 'questions.json must contain exactly 93 statements');

  sourceItems.forEach((src, idx) => {
    assert.equal(src.number, idx + 1, `Source item number mismatch at index ${idx}`);
    assert.equal(
      questions[idx].statement,
      src.statement,
      `Verbatim statement mismatch at #${src.number} (${questions[idx].id})`
    );
    assert.equal(questions[idx].reverseScored, false, `Item ${questions[idx].id} must have reverseScored: false`);
    assert.equal(questions[idx].isActive, true, `Item ${questions[idx].id} must have isActive: true`);
  });

  const expectedIds = [
    ...Array.from({ length: 24 }, (_, i) => `EI_${String(i + 1).padStart(3, '0')}`),
    ...Array.from({ length: 24 }, (_, i) => `SN_${String(i + 1).padStart(3, '0')}`),
    ...Array.from({ length: 22 }, (_, i) => `TF_${String(i + 1).padStart(3, '0')}`),
    ...Array.from({ length: 23 }, (_, i) => `JP_${String(i + 1).padStart(3, '0')}`)
  ];
  assert.deepEqual(
    questions.map((q) => q.id),
    expectedIds
  );

  const audit = validateQuestionList(questions);
  assert.equal(audit.isValid, true, `Validation errors: ${audit.errors.join('; ')}`);
  assert.equal(audit.totalCount, 93);
  assert.equal(audit.activeCount, 93);
  assert.deepEqual(audit.duplicateIds, []);
  assert.deepEqual(audit.dimensionDistribution, { EI: 24, SN: 24, TF: 22, JP: 23, UNKNOWN: 0 });
  assert.deepEqual(audit.poleDistribution, {
    E: 12,
    I: 12,
    S: 13,
    N: 11,
    T: 11,
    F: 11,
    J: 11,
    P: 12
  });
});

test('2. English translations exist for all 93 items and Likert middle label is Netral/Neutral', () => {
  for (const q of questions) {
    assert.ok(
      typeof DEFAULT_QUESTIONS_EN[q.id] === 'string' && DEFAULT_QUESTIONS_EN[q.id].trim().length > 10,
      `Missing or invalid English translation for ${q.id}`
    );
    assert.equal(getLocalizedQuestionStatement(q, 'id'), q.statement);
    assert.equal(getLocalizedQuestionStatement(q, 'en'), DEFAULT_QUESTIONS_EN[q.id]);
  }

  assert.equal(LIKERT_OPTIONS.length, 5);
  assert.equal(LIKERT_OPTIONS[2].value, 3);
  assert.equal(LIKERT_OPTIONS[2].label, 'Netral');
  assert.equal(TRANSLATIONS.id.quiz.questionCard.likertOptions[2].label, 'Netral');
  assert.equal(TRANSLATIONS.en.quiz.questionCard.likertOptions[2].label, 'Neutral');
});

test('3. Fisher-Yates session shuffling produces full permutation and preserves scoring invariance', () => {
  let seed = 42;
  const seededRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const orderA = createShuffledQuestionOrder(questions, seededRng);
  const orderB = createShuffledQuestionOrder(questions);

  assert.equal(orderA.length, 93);
  assert.equal(new Set(orderA).size, 93);
  assert.equal(orderB.length, 93);
  assert.equal(new Set(orderB).size, 93);
  assert.notDeepEqual(orderA, questions.map((q) => q.id));

  const orderedQuestionsA = orderQuestionsBySession(questions, orderA);
  const orderedQuestionsB = orderQuestionsBySession(questions, orderB);
  assert.deepEqual(
    orderedQuestionsA.map((q) => q.id),
    orderA
  );
  assert.equal(orderedQuestionsB.length, 93);

  const answers = buildAnswersForTargetType('ENTP');
  const resDefault = calculateMBTI(questions, answers);
  const resShuffledA = calculateMBTI(orderedQuestionsA, answers);
  const resShuffledB = calculateMBTI(orderedQuestionsB, answers);

  assert.equal(resDefault.type, 'ENTP');
  assert.equal(resShuffledA.type, 'ENTP');
  assert.equal(resShuffledB.type, 'ENTP');
  assert.deepEqual(resShuffledA.averages, resDefault.averages);
  assert.deepEqual(resShuffledB.averages, resDefault.averages);
  assert.deepEqual(resShuffledA.scores, resDefault.scores);
});

test('4. Mean-based scoring handles uneven pole counts (13S vs 11N, 11J vs 12P), ties (?), and all 16 types', () => {
  // Verify all 16 classic MBTI combinations
  const all16 = [
    'ESTJ', 'ESTP', 'ESFJ', 'ESFP',
    'ENTJ', 'ENTP', 'ENFJ', 'ENFP',
    'ISTJ', 'ISTP', 'ISFJ', 'ISFP',
    'INTJ', 'INTP', 'INFJ', 'INFP'
  ];

  for (const code of all16) {
    const answers = buildAnswersForTargetType(code);
    const res = calculateMBTI(questions, answers);
    assert.equal(res.isComplete, true);
    assert.equal(res.answeredCount, 93);
    assert.equal(res.totalCount, 93);
    assert.equal(res.hasTie, false);
    assert.equal(res.type, code, `Expected ${code}, got ${res.type}`);
  }

  // Crucial unequal-pole tie test:
  // S has 13 items, N has 11 items.
  // Give every S item = 4 (sum = 52, mean = 4.00) and every N item = 4 (sum = 44, mean = 4.00).
  // Even though raw sum 52 > 44, means are equal (4.00 === 4.00), so SN MUST tie ('?')!
  const unequalSumEqualMeanAnswers = buildAnswersForTargetType('E?TJ');
  for (const q of questions) {
    if (q.dimensionPair === 'SN') {
      unequalSumEqualMeanAnswers[q.id] = 4;
    }
  }
  const tieSnResult = calculateMBTI(questions, unequalSumEqualMeanAnswers);
  assert.equal(tieSnResult.scores.S, 52);
  assert.equal(tieSnResult.scores.N, 44);
  assert.equal(tieSnResult.averages.S, 4);
  assert.equal(tieSnResult.averages.N, 4);
  assert.equal(tieSnResult.dimensions.SN.isTie, true);
  assert.equal(tieSnResult.dimensions.SN.dominant, null);
  assert.equal(tieSnResult.dimensions.SN.poleA.percent, 50);
  assert.equal(tieSnResult.dimensions.SN.poleB.percent, 50);
  assert.equal(tieSnResult.hasTie, true);
  assert.equal(tieSnResult.type, 'E?TJ');

  // All neutral (3) across 93 items -> ????
  const allNeutral = {};
  for (const q of questions) {
    allNeutral[q.id] = 3;
  }
  const allTieResult = calculateMBTI(questions, allNeutral);
  assert.equal(allTieResult.type, '????');
  assert.equal(allTieResult.hasTie, true);
  assert.equal(allTieResult.tieAxes.length, 4);
  assert.equal(allTieResult.averages.S, 3);
  assert.equal(allTieResult.averages.N, 3);
  assert.equal(allTieResult.averages.J, 3);
  assert.equal(allTieResult.averages.P, 3);
});

test('5. StorageService auto-upgrades legacy 40-item banks, flags legacy sessions, and preserves valid sessions', () => {
  localStorage.clear();

  // Seed legacy 40-item bank without QUESTION_BANK_VERSION
  const legacy40 = Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    dimensionPair: 'EI',
    targetDimension: i % 2 === 0 ? 'E' : 'I',
    statement: `Legacy statement ${i + 1}`,
    reverseScored: false,
    isActive: true
  }));
  localStorage.setItem('mindtype_questions_v1', JSON.stringify(legacy40));

  const upgraded = getStoredQuestions();
  assert.equal(upgraded.length, 93);
  assert.equal(upgraded[0].id, 'EI_001');
  assert.equal(JSON.parse(localStorage.getItem('mindtype_question_bank_version_v1')), QUESTION_BANK_VERSION);

  // Legacy 40-item session must be marked incompatible
  localStorage.setItem(
    'mindtype_active_session_v1',
    JSON.stringify({
      currentQuestionIndex: 12,
      answers: { 1: 4, 2: 2 }
    })
  );
  const legacySession = getStoredSession();
  assert.equal(isSessionCompatible(legacySession, upgraded), false);

  // Valid 93-item shuffled session must be compatible and survive save/read
  const shuffledOrder = createShuffledQuestionOrder(upgraded);
  saveSession({
    currentQuestionIndex: 5,
    answers: { EI_001: 5, SN_003: 2 },
    questionOrder: shuffledOrder
  });
  const savedSession = getStoredSession();
  assert.equal(savedSession.bankVersion, QUESTION_BANK_VERSION);
  assert.equal(isSessionCompatible(savedSession, upgraded), true);
  assert.deepEqual(savedSession.questionOrder, shuffledOrder);

  // Last result remains readable
  const sampleResult = calculateMBTI(upgraded, buildAnswersForTargetType('INFJ'));
  saveLastResult(sampleResult);
  assert.equal(getLastResult().type, 'INFJ');

  // Re-save questions preserves version
  saveQuestions(upgraded);
  assert.equal(getStoredQuestions().length, 93);
});

test('6. SSR smoke tests render ResultPage (16-type & balanced ?), QuizPage, DimensionBar, LandingPage, HowItWorksPage, AdminPage', () => {
  localStorage.clear();
  saveLanguage('id');

  const resIntj = calculateMBTI(questions, buildAnswersForTargetType('INTJ'));
  const resTie = calculateMBTI(questions, buildAnswersForTargetType('EN?J'));
  const resAllTie = calculateMBTI(questions, buildAnswersForTargetType('????'));

  const renderWithLang = (node) =>
    renderToStaticMarkup(React.createElement(LanguageProvider, null, node));

  // Normal 16-type result
  const intjHtml = renderWithLang(
    React.createElement(ResultPage, {
      result: resIntj,
      onRetakeQuiz: () => {},
      onNavigateHome: () => {}
    })
  );
  assert.match(intjHtml, /INTJ/);
  assert.match(intjHtml, /93/);
  assert.match(intjHtml, /Kekuatan Utama/);

  // Balanced tie result (EN?J) must NOT force-select a 16-type profile
  const tieHtml = renderWithLang(
    React.createElement(ResultPage, {
      result: resTie,
      onRetakeQuiz: () => {},
      onNavigateHome: () => {}
    })
  );
  assert.match(tieHtml, /EN\?J/);
  assert.doesNotMatch(tieHtml, /Kekuatan Utama/);
  assert.match(tieHtml, /Preferensi Seimbang|Imbang/);

  // All-tie result in English
  saveLanguage('en');
  const allTieEnHtml = renderWithLang(
    React.createElement(ResultPage, {
      result: resAllTie,
      onRetakeQuiz: () => {},
      onNavigateHome: () => {}
    })
  );
  assert.match(allTieEnHtml, /\?\?\?\?/);
  assert.doesNotMatch(allTieEnHtml, /Core Strengths/);

  // DimensionBar tied vs non-tied + legacy result without .average
  saveLanguage('id');
  const dimTieHtml = renderWithLang(
    React.createElement(DimensionBar, { dimensionData: resTie.dimensions.TF })
  );
  assert.match(dimTieHtml, /Seimbang \(\?\)/);
  const legacyDimHtml = renderWithLang(
    React.createElement(DimensionBar, {
      dimensionData: {
        axis: 'EI',
        poleA: { code: 'E', score: 30, percent: 60 },
        poleB: { code: 'I', score: 20, percent: 40 },
        totalVotes: 10,
        dominant: 'E',
        isTie: false
      }
    })
  );
  assert.match(legacyDimHtml, /60%/);

  // QuestionCard shows Netral
  const cardHtml = renderWithLang(
    React.createElement(QuestionCard, {
      question: questions[0],
      selectedAnswer: 3,
      onSelectOption: () => {},
      onPrev: () => {},
      hasPrev: false
    })
  );
  assert.match(cardHtml, /Netral/);

  // QuizPage normal 93-item shuffled session
  const order = createShuffledQuestionOrder(questions);
  const quizHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions,
      activeSession: {
        bankVersion: QUESTION_BANK_VERSION,
        currentQuestionIndex: 0,
        answers: {},
        questionOrder: order
      },
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.match(quizHtml, /dari 93/);
  assert.match(quizHtml, /Netral/);
  const firstShuffledQuestion = questions.find((q) => q.id === order[0]);
  assert.ok(quizHtml.includes(firstShuffledQuestion.statement));

  // QuizPage legacy incompatible session prompt
  const legacyQuizHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions,
      activeSession: {
        currentQuestionIndex: 2,
        answers: { 1: 4 }
      },
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.match(legacyQuizHtml, /Sesi Tes Lama Perlu Diperbarui/);

  // LandingPage with hasLegacySession
  const landingHtml = renderWithLang(
    React.createElement(LandingPage, {
      totalQuestions: 93,
      hasLegacySession: true,
      onStartQuiz: () => {},
      onResumeQuiz: () => {},
      onResetQuiz: () => {},
      onDismissLegacySession: () => {},
      onViewLastResult: () => {},
      onNavigate: () => {}
    })
  );
  assert.match(landingHtml, /93/);
  assert.match(landingHtml, /Mulai Sesi Baru \(93 Soal\)/);

  // HowItWorksPage dynamic counts
  const howHtml = renderWithLang(
    React.createElement(HowItWorksPage, {
      onStartQuiz: () => {},
      totalQuestions: 93,
      dimensionCounts: { EI: 24, SN: 24, TF: 22, JP: 23 }
    })
  );
  assert.match(howHtml, /93/);
  assert.match(howHtml, /24 Butir mengukur sumbu E vs I/);
  assert.match(howHtml, /22 Butir mengukur sumbu T vs F/);
  assert.match(howHtml, /23 Butir mengukur sumbu J vs P/);

  // AdminPage renders 93 bank count
  const adminHtml = renderWithLang(
    React.createElement(AdminPage, {
      questions,
      onSaveQuestions: () => {},
      onResetQuestions: () => {},
      onBackToPublic: () => {}
    })
  );
  assert.match(adminHtml, /93/);
});

test('7. Navbar desktop & mobile start entry points wire onStartQuiz and pre-answer questionOrder persists across refresh', () => {
  localStorage.clear();
  saveLanguage('id');

  const renderWithLang = (node) =>
    renderToStaticMarkup(React.createElement(LanguageProvider, null, node));

  // Verify Navbar renders both desktop ("Mulai Tes") and mobile ("Mulai") start buttons without activeSession
  const navHtml = renderWithLang(
    React.createElement(Navbar, {
      currentScreen: 'landing',
      onNavigate: () => {},
      onStartQuiz: () => {},
      activeSession: null,
      theme: 'light',
      onToggleTheme: () => {},
      totalQuestions: 93
    })
  );
  assert.match(navHtml, /Mulai Tes/);
  assert.match(navHtml, /Mulai<\/button>/);

  // Verify Navbar.jsx and App.jsx wire onStartQuiz on desktop, compact mobile, and drawer CTAs
  const navbarSource = fs.readFileSync(path.resolve(process.cwd(), 'frontend/src/components/Navbar.jsx'), 'utf8');
  const appSource = fs.readFileSync(path.resolve(process.cwd(), 'frontend/src/App.jsx'), 'utf8');
  assert.match(appSource, /onStartQuiz=\{handleStartQuiz\}/);
  assert.match(appSource, /if \(screen === 'quiz'\)\s*\{\s*handleStartQuiz\(\);/);
  assert.equal((navbarSource.match(/onStartQuiz \? onStartQuiz\(\) : onNavigate\('quiz'\)/g) || []).length >= 3, true);
  assert.equal(navbarSource.includes("if (onStartQuiz)"), true);

  // Simulate starting fresh session BEFORE question #1 is rendered/answered (as handleStartQuiz -> startFreshSession does)
  const initialOrder = createShuffledQuestionOrder(questions);
  assert.equal(initialOrder.length, 93);
  saveSession({
    sessionId: 'session_pre_answer',
    bankVersion: QUESTION_BANK_VERSION,
    questionOrder: initialOrder,
    currentQuestionIndex: 0,
    answers: {},
    isComplete: false
  });

  // Immediately verify questionOrder is persisted in localStorage BEFORE any answer is chosen
  const storedBeforeAnswer = getStoredSession();
  assert.ok(storedBeforeAnswer);
  assert.deepEqual(storedBeforeAnswer.answers, {});
  assert.equal(storedBeforeAnswer.questionOrder.length, 93);
  assert.deepEqual(storedBeforeAnswer.questionOrder, initialOrder);
  assert.equal(isSessionCompatible(storedBeforeAnswer, questions), true);

  const firstQuestionBeforeRefresh = questions.find((q) => q.id === storedBeforeAnswer.questionOrder[0]);
  const quizBeforeRefreshHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions,
      activeSession: storedBeforeAnswer,
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.ok(quizBeforeRefreshHtml.includes(firstQuestionBeforeRefresh.statement));

  // Simulate browser refresh on question #1 without answering (re-read from localStorage)
  const restoredAfterRefresh = getStoredSession();
  assert.deepEqual(restoredAfterRefresh.questionOrder, initialOrder);
  const quizAfterRefreshHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions,
      activeSession: restoredAfterRefresh,
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.ok(quizAfterRefreshHtml.includes(firstQuestionBeforeRefresh.statement));
});

test('8. PDF visual color state follows dominant pole even at 50:50 rounded percentages and keeps ties neutral', () => {
  // Real calculateMBTI case where S (13 items) = 42/13 = 3.23 vs N (11 items) = 36/11 = 3.27
  // Exact ratio 3.2308 / (3.2308 + 3.2727) = 49.68% -> rounds to 50% vs 50%, yet dominant MUST be 'N'
  const nearTieAnswers = buildAnswersForTargetType('ENTJ');
  let sRemaining = 42;
  let nRemaining = 36;
  const sQs = questions.filter((q) => q.dimensionPair === 'SN' && q.targetDimension === 'S');
  const nQs = questions.filter((q) => q.dimensionPair === 'SN' && q.targetDimension === 'N');
  sQs.forEach((q, idx) => {
    const left = sQs.length - idx - 1;
    const val = Math.min(5, Math.max(1, sRemaining - left * 3));
    nearTieAnswers[q.id] = val;
    sRemaining -= val;
  });
  nQs.forEach((q, idx) => {
    const left = nQs.length - idx - 1;
    const val = Math.min(5, Math.max(1, nRemaining - left * 3));
    nearTieAnswers[q.id] = val;
    nRemaining -= val;
  });

  const resNearTieN = calculateMBTI(questions, nearTieAnswers);
  const snDim = resNearTieN.dimensions.SN;
  assert.equal(snDim.poleA.percent, 50);
  assert.equal(snDim.poleB.percent, 50);
  assert.equal(snDim.isTie, false);
  assert.equal(snDim.dominant, 'N');

  const visualB = getPdfDimensionVisualState(snDim);
  assert.equal(visualB.isTie, false);
  assert.equal(visualB.activeSide, 'B');
  assert.deepEqual(visualB.rightBarColor, [139, 92, 246]);
  assert.deepEqual(visualB.leftBarColor, [226, 232, 240]);
  assert.deepEqual(visualB.summaryTextColor, [124, 58, 237]);

  // Opposite 50:50 case where dominant is poleA ('S')
  const visualA = getPdfDimensionVisualState({
    axis: 'SN',
    poleA: { code: 'S', average: 3.31, percent: 50 },
    poleB: { code: 'N', average: 3.27, percent: 50 },
    dominant: 'S',
    isTie: false
  });
  assert.equal(visualA.isTie, false);
  assert.equal(visualA.activeSide, 'A');
  assert.deepEqual(visualA.leftBarColor, [99, 102, 241]);
  assert.deepEqual(visualA.rightBarColor, [226, 232, 240]);
  assert.deepEqual(visualA.summaryTextColor, [79, 70, 229]);

  // Balanced tie case must remain visually neutral
  const resTie = calculateMBTI(questions, buildAnswersForTargetType('E?TJ'));
  const visualTie = getPdfDimensionVisualState(resTie.dimensions.SN);
  assert.equal(visualTie.isTie, true);
  assert.equal(visualTie.activeSide, 'none');
  assert.deepEqual(visualTie.leftBarColor, [203, 213, 225]);
  assert.deepEqual(visualTie.rightBarColor, [203, 213, 225]);
  assert.deepEqual(visualTie.summaryTextColor, [100, 116, 139]);
});

test('9. Incompatible session reasons (legacy_version, active_bank_changed, invalid_session) are classified and rendered accurately', () => {
  localStorage.clear();
  const renderWithLang = (node) =>
    renderToStaticMarkup(React.createElement(LanguageProvider, null, node));

  // 1) Legacy 40-item session
  const legacySession = { currentQuestionIndex: 10, answers: { 1: 4, 2: 5 } };
  assert.deepEqual(getSessionCompatibility(legacySession, questions), {
    compatible: false,
    reason: 'legacy_version'
  });

  // 2) Active question bank changed (admin deactivated an already-answered question)
  const order = createShuffledQuestionOrder(questions);
  const currentSession = {
    bankVersion: QUESTION_BANK_VERSION,
    questionOrder: order,
    currentQuestionIndex: 3,
    answers: { EI_001: 4 }
  };
  const modifiedBank = questions.map((q) => (q.id === 'EI_001' ? { ...q, isActive: false } : q));
  assert.deepEqual(getSessionCompatibility(currentSession, modifiedBank), {
    compatible: false,
    reason: 'active_bank_changed'
  });

  // 3) Incomplete / invalid session structure
  const incompleteOrderSession = {
    bankVersion: QUESTION_BANK_VERSION,
    questionOrder: [],
    currentQuestionIndex: 0,
    answers: {}
  };
  assert.deepEqual(getSessionCompatibility(incompleteOrderSession, questions), {
    compatible: false,
    reason: 'invalid_session'
  });
  assert.deepEqual(getSessionCompatibility({ foo: 'bar' }, questions), {
    compatible: false,
    reason: 'invalid_session'
  });

  // Verify LandingPage and QuizPage render accurate Indonesian messages per cause
  saveLanguage('id');
  const landingActiveChangedHtml = renderWithLang(
    React.createElement(LandingPage, {
      totalQuestions: 92,
      hasLegacySession: true,
      incompatibleSessionReason: 'active_bank_changed',
      onStartQuiz: () => {},
      onResumeQuiz: () => {},
      onResetQuiz: () => {},
      onDismissLegacySession: () => {},
      onViewLastResult: () => {},
      onNavigate: () => {}
    })
  );
  assert.match(landingActiveChangedHtml, /Bank Soal Aktif Mengalami Perubahan/);

  const landingInvalidHtml = renderWithLang(
    React.createElement(LandingPage, {
      totalQuestions: 93,
      hasLegacySession: true,
      incompatibleSessionReason: 'invalid_session',
      onStartQuiz: () => {},
      onResumeQuiz: () => {},
      onResetQuiz: () => {},
      onDismissLegacySession: () => {},
      onViewLastResult: () => {},
      onNavigate: () => {}
    })
  );
  assert.match(landingInvalidHtml, /Data Sesi Tersimpan Tidak Lengkap/);

  const quizActiveChangedHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions: modifiedBank,
      activeSession: currentSession,
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.match(quizActiveChangedHtml, /Bank Soal Aktif Telah Berubah/);

  const quizInvalidHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions,
      activeSession: incompleteOrderSession,
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.match(quizInvalidHtml, /Data Sesi Tidak Valid atau Tidak Lengkap/);

  // Verify English translations too
  saveLanguage('en');
  const quizActiveChangedEnHtml = renderWithLang(
    React.createElement(QuizPage, {
      questions: modifiedBank,
      activeSession: currentSession,
      onSaveSession: () => {},
      onFinishQuiz: () => {},
      onExitQuiz: () => {},
      onResetQuiz: () => {}
    })
  );
  assert.match(quizActiveChangedEnHtml, /Active Question Bank Has Changed/);
});
