import React, { useState, useEffect, useRef, useCallback, useMemo, lazy, Suspense } from 'react';
import { flushSync } from 'react-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import LandingPage from './pages/LandingPage.jsx';
import SmoothFollower from './components/SmoothFollower.jsx';
import WaterRippleOverlay from './components/WaterRippleOverlay.jsx';
import PageTransitionLoader from './components/PageTransitionLoader.jsx';
import Toast from './components/Toast.jsx';
import {
  getStoredQuestions,
  saveQuestions,
  resetQuestionsToDefault,
  getStoredSession,
  saveSession,
  clearSession,
  getLastResult,
  saveLastResult,
  getStoredTheme,
  saveTheme,
  QUESTION_BANK_VERSION,
  getSessionCompatibility
} from './services/storageService.js';
import { createShuffledQuestionOrder } from './utils/questionAdapter.js';
import { calculateMBTI } from './utils/scoring.js';
import { submitQuizResult } from './services/apiService.js';
import { useLanguage } from './i18n/LanguageContext.jsx';

const AboutMBTIPage = lazy(() => import('./pages/AboutMBTIPage.jsx'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage.jsx'));
const QuizPage = lazy(() => import('./pages/QuizPage.jsx'));
const ParticipantGatePage = lazy(() => import('./pages/ParticipantGatePage.jsx'));
const ResultPage = lazy(() => import('./pages/ResultPage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));

const DEV_PREVIEW_RESULT = {
  isValid: true,
  isComplete: true,
  type: 'ISTJ',
  hasTie: false,
  tieAxes: [],
  answeredCount: 93,
  totalCount: 93,
  completionRate: 100,
  calculatedAt: new Date().toISOString(),
  participant: {
    name: 'Nadia Pratama',
    email: 'nadia@example.com',
    gender: 'Perempuan',
    age: 21,
    submittedAt: new Date().toISOString()
  },
  averages: { E: 3.1, I: 4.1, S: 4.0, N: 3.2, T: 3.8, F: 3.1, J: 4.2, P: 2.9 },
  dimensions: {
    EI: { axis: 'EI', poleA: { code: 'E', average: 3.1, percent: 43 }, poleB: { code: 'I', average: 4.1, percent: 57 }, dominant: 'I', isTie: false },
    SN: { axis: 'SN', poleA: { code: 'S', average: 4.0, percent: 56 }, poleB: { code: 'N', average: 3.2, percent: 44 }, dominant: 'S', isTie: false },
    TF: { axis: 'TF', poleA: { code: 'T', average: 3.8, percent: 55 }, poleB: { code: 'F', average: 3.1, percent: 45 }, dominant: 'T', isTie: false },
    JP: { axis: 'JP', poleA: { code: 'J', average: 4.2, percent: 59 }, poleB: { code: 'P', average: 2.9, percent: 41 }, dominant: 'J', isTie: false }
  }
};

function getScreenFromLocation() {
  if (typeof window === 'undefined') return 'landing';
  const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const hash = window.location.hash || '';
  if (pathname === '/admin' || hash === '#/admin') {
    return 'admin';
  }
  if (import.meta.env?.DEV && pathname === '/result') {
    return 'result';
  }
  return 'landing';
}

export default function App() {
  const { language, t } = useLanguage();
  const [currentScreen, setCurrentScreen] = useState(getScreenFromLocation);
  const [loaderPhase, setLoaderPhase] = useState('idle');
  const [loaderLabel, setLoaderLabel] = useState('');
  const [questions, setQuestions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [storageError, setStorageError] = useState('');
  const [isSubmittingParticipant, setIsSubmittingParticipant] = useState(false);
  const [participantSubmitError, setParticipantSubmitError] = useState('');

  const appShellRef = useRef(null);
  const currentScreenRef = useRef(currentScreen);
  const lastResultRef = useRef(null);
  const transitionTimersRef = useRef([]);
  const welcomeLoadingLabelRef = useRef(t('common.welcomeLoading'));

  const applyThemeToDom = useCallback((targetTheme) => {
    const root = document.documentElement;
    if (targetTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(targetTheme);
  }, []);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme, applyThemeToDom]);

  // Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
  const handleToggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof document.startViewTransition !== 'function') {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
      return;
    }

    const endRadius = Math.hypot(window.innerWidth, window.innerHeight) + 8;
    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              'circle(0px at 0% 100%)',
              `circle(${endRadius}px at 0% 100%)`
            ]
          },
          {
            duration: 600,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          console.warn('[App] Theme view transition skipped:', err);
        }
      });
  }, [theme, applyThemeToDom]);

  // Initialize data on mount & run one-time per-tab welcome loader
  useEffect(() => {
    try {
      const loadedQuestions = getStoredQuestions();
      const loadedSession = getStoredSession();
      const loadedResult = getLastResult();

      setQuestions(loadedQuestions);
      setActiveSession(loadedSession);
      setLastResult(
        loadedResult || (import.meta.env?.DEV && currentScreenRef.current === 'result' ? DEV_PREVIEW_RESULT : null)
      );

      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isInitialAdmin = currentScreenRef.current === 'admin';
      let alreadyShown = false;
      try {
        alreadyShown =
          typeof window !== 'undefined' &&
          window.sessionStorage?.getItem('psychora_intro_shown_v1') === '1';
        if (!alreadyShown && !isInitialAdmin && !reduceMotion && typeof window !== 'undefined') {
          window.sessionStorage?.setItem('psychora_intro_shown_v1', '1');
        }
      } catch {
        alreadyShown = true;
      }

      if (!alreadyShown && !isInitialAdmin && !reduceMotion) {
        setLoaderLabel(welcomeLoadingLabelRef.current);
        setLoaderPhase('entering');
        const exitTimer = setTimeout(() => {
          setLoaderPhase('exiting');
        }, 770);
        const doneTimer = setTimeout(() => {
          setLoaderPhase('idle');
          transitionTimersRef.current = [];
        }, 950);
        transitionTimersRef.current = [exitTimer, doneTimer];
      }
    } catch (err) {
      console.error('[Psychora] Kesalahan saat inisialisasi aplikasi:', err);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    currentScreenRef.current = currentScreen;
  }, [currentScreen]);

  useEffect(() => {
    lastResultRef.current = lastResult;
  }, [lastResult]);

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
    };
  }, [clearTransitionTimers]);

  const navigateToScreen = useCallback(
    (targetScreen, { pushHistory = true, scrollTop = true, durationMode = 'default', label } = {}) => {
      const fromScreen = currentScreenRef.current;

      if (fromScreen === targetScreen) {
        if (transitionTimersRef.current.length > 0) {
          clearTransitionTimers();
          setLoaderPhase('idle');
        } else if (scrollTop) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      clearTransitionTimers();

      if (pushHistory && typeof window !== 'undefined' && window.history?.pushState) {
        const nextUrl = targetScreen === 'admin' ? '/admin' : fromScreen === 'admin' ? '/' : undefined;
        window.history.pushState({ psychoraScreen: targetScreen }, '', nextUrl);
      }

      const involvesAdmin = fromScreen === 'admin' || targetScreen === 'admin';
      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Never show page transition loader when entering/leaving Kelola Soal ('admin') or with reduced motion
      if (involvesAdmin || reduceMotion) {
        setLoaderPhase('idle');
        currentScreenRef.current = targetScreen;
        setCurrentScreen(targetScreen);
        if (scrollTop) {
          window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      if (typeof document !== 'undefined' && appShellRef.current?.contains(document.activeElement)) {
        document.activeElement.blur();
      }

      const isResultTransition = durationMode === 'result';
      const swapDelay = isResultTransition ? 320 : 120;
      const exitDelay = isResultTransition ? 980 : 270;
      const doneDelay = isResultTransition ? 1200 : 450;

      setLoaderLabel(label || t('common.pageLoading'));
      setLoaderPhase('entering');

      const swapTimer = setTimeout(() => {
        currentScreenRef.current = targetScreen;
        setCurrentScreen(targetScreen);
        if (scrollTop) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, swapDelay);

      const exitTimer = setTimeout(() => {
        setLoaderPhase('exiting');
      }, exitDelay);

      const doneTimer = setTimeout(() => {
        setLoaderPhase('idle');
        transitionTimersRef.current = [];
      }, doneDelay);

      transitionTimersRef.current = [swapTimer, exitTimer, doneTimer];
    },
    [clearTransitionTimers, t]
  );

  // Sync browser Back / Forward and direct #/admin hash navigation
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return undefined;

    if (!window.history.state || !window.history.state.psychoraScreen) {
      window.history.replaceState({ psychoraScreen: currentScreenRef.current }, '');
    }

    const handlePopState = (event) => {
      const requested = event.state?.psychoraScreen || getScreenFromLocation();
      let safeTarget = requested;
      if (requested === 'result' || requested === 'participant-gate') {
        if (!lastResultRef.current) {
          safeTarget = 'landing';
        } else if (!lastResultRef.current.participant) {
          safeTarget = 'participant-gate';
        }
      }
      navigateToScreen(safeTarget, { pushHistory: false, scrollTop: true });
    };

    const handleHashChange = () => {
      if (window.location.hash === '#/admin' && currentScreenRef.current !== 'admin') {
        navigateToScreen('admin', { pushHistory: false, scrollTop: true });
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [navigateToScreen]);

  const startFreshSession = useCallback(
    (scrollTop = true) => {
      clearSession();
      const questionOrder = createShuffledQuestionOrder(questions);
      const newSession = {
        sessionId: `session_${Date.now()}`,
        bankVersion: QUESTION_BANK_VERSION,
        questionOrder,
        currentQuestionIndex: 0,
        answers: {},
        startTime: new Date().toISOString(),
        isComplete: false
      };
      if (!saveSession(newSession)) {
        setStorageError(t('common.storageSaveError'));
      }
      setActiveSession(newSession);
      navigateToScreen('quiz', { scrollTop });
    },
    [questions, navigateToScreen, t]
  );

  const sessionCompatibility = activeSession
    ? getSessionCompatibility(activeSession, questions)
    : { compatible: false, reason: null };
  const isActiveSessionCompatible = Boolean(activeSession && sessionCompatibility.compatible);
  const hasLegacySession = Boolean(activeSession && !isActiveSessionCompatible);
  const incompatibleSessionReason = hasLegacySession ? sessionCompatibility.reason : null;

  // Handlers for Navigation & Quiz Flow
  const handleStartQuiz = useCallback(() => {
    if (!activeSession) {
      startFreshSession(true);
      return;
    }
    navigateToScreen('quiz', { scrollTop: true });
  }, [activeSession, startFreshSession, navigateToScreen]);

  const handleResumeQuiz = useCallback(() => {
    navigateToScreen('quiz', { scrollTop: true });
  }, [navigateToScreen]);

  const handleResetQuiz = useCallback(() => startFreshSession(true), [startFreshSession]);

  const handleDismissLegacySession = useCallback(() => {
    clearSession();
    setActiveSession(null);
  }, []);

  const handleSaveSession = useCallback(
    (sessionData) => {
      const payload = {
        ...sessionData,
        bankVersion: sessionData?.bankVersion || QUESTION_BANK_VERSION
      };
      if (!saveSession(payload)) {
        setStorageError(t('common.storageSaveError'));
      }
      setActiveSession(payload);
    },
    [t]
  );

  const handleFinishQuiz = useCallback(
    (finalAnswers) => {
      const calculation = calculateMBTI(questions, finalAnswers);
      if (!saveLastResult(calculation)) {
        setStorageError(t('common.storageSaveError'));
      }
      setLastResult(calculation);
      clearSession();
      setActiveSession(null);
      navigateToScreen('participant-gate', {
        scrollTop: true,
        durationMode: 'result',
        label: t('common.analyzingAnswers')
      });
    },
    [questions, navigateToScreen, t]
  );

  const handleSubmitParticipant = useCallback(
    async (participantData) => {
      if (!lastResultRef.current) {
        navigateToScreen('landing', { scrollTop: true });
        return;
      }
      setIsSubmittingParticipant(true);
      setParticipantSubmitError('');
      try {
        const savedMeta = await submitQuizResult({
          participant: participantData,
          result: lastResultRef.current,
          language
        });
        const updatedResult = {
          ...lastResultRef.current,
          submissionId: savedMeta?.id ?? null,
          participant: participantData
        };
        if (!saveLastResult(updatedResult)) {
          setStorageError(t('common.storageSaveError'));
        }
        setLastResult(updatedResult);
        navigateToScreen('result', {
          scrollTop: true,
          label: t('common.analyzingAnswers')
        });
      } catch (err) {
        console.error('[Psychora] Gagal mengirim hasil peserta:', err);
        setParticipantSubmitError(
          err?.message ||
            (language === 'en'
              ? 'Failed to save your result. Please ensure the backend server is running.'
              : 'Gagal menyimpan hasil tes. Pastikan server backend sedang berjalan.')
        );
      } finally {
        setIsSubmittingParticipant(false);
      }
    },
    [language, navigateToScreen, t]
  );

  const handleRetakeQuiz = useCallback(() => startFreshSession(true), [startFreshSession]);

  const handleSaveQuestions = useCallback(
    (updatedList) => {
      const saved = saveQuestions(updatedList);
      if (!saved) {
        setStorageError(t('common.storageSaveError'));
      }
      setQuestions(updatedList);
      return saved;
    },
    [t]
  );

  const handleResetQuestionsToDefault = useCallback(() => {
    const pristine = resetQuestionsToDefault();
    if (!pristine) {
      setStorageError(t('common.storageSaveError'));
      return false;
    }
    setQuestions(pristine);
    return true;
  }, [t]);

  const handleNavigate = useCallback(
    (screen) => {
      if (screen === 'quiz') {
        handleStartQuiz();
        return;
      }
      if (screen === 'result') {
        if (!lastResultRef.current) {
          navigateToScreen('landing', { scrollTop: true });
          return;
        }
        if (!lastResultRef.current.participant) {
          navigateToScreen('participant-gate', { scrollTop: true });
          return;
        }
      }
      navigateToScreen(screen, { scrollTop: true });
    },
    [handleStartQuiz, navigateToScreen]
  );

  const handleNavigateHome = useCallback(() => {
    navigateToScreen('landing', { scrollTop: true });
  }, [navigateToScreen]);

  const handleNavigateResult = useCallback(() => {
    if (lastResultRef.current && !lastResultRef.current.participant) {
      navigateToScreen('participant-gate', { scrollTop: true });
      return;
    }
    navigateToScreen('result', { scrollTop: true });
  }, [navigateToScreen]);

  const { totalQuestions, dimensionCounts } = useMemo(() => {
    if (questions.length === 0) {
      return {
        totalQuestions: 93,
        dimensionCounts: { EI: 24, SN: 24, TF: 22, JP: 23 }
      };
    }
    const counts = { EI: 0, SN: 0, TF: 0, JP: 0 };
    let activeTotal = 0;
    for (const q of questions) {
      if (q.isActive === false) continue;
      activeTotal += 1;
      if (counts[q.dimensionPair] !== undefined) {
        counts[q.dimensionPair] += 1;
      }
    }
    return { totalQuestions: activeTotal, dimensionCounts: counts };
  }, [questions]);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[#6D2E46] dark:border-[#D8A1B4] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium">{t('common.appLoading')}</p>
        </div>
      </div>
    );
  }

  const effectiveTheme = theme;
  const suspenseFallback = (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-3 border-[#6D2E46] dark:border-[#D8A1B4] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <>
      <SmoothFollower isDark={effectiveTheme === 'dark'} />
      <WaterRippleOverlay isDark={effectiveTheme === 'dark'} />
      <Toast
        message={storageError}
        type="error"
        onClose={() => setStorageError('')}
      />
      <PageTransitionLoader
        phase={loaderPhase}
        isDark={effectiveTheme === 'dark'}
        label={loaderLabel || t('common.pageLoading')}
      />
      <div
        id="app-shell"
        ref={appShellRef}
        inert={loaderPhase !== 'idle'}
        className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[#6D2E46] selection:text-[#FAF7F0]"
      >
      {/* Navigation Bar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
        activeSession={isActiveSessionCompatible ? activeSession : null}
        hasLastResult={Boolean(lastResult)}
        onResetSession={handleResetQuiz}
        theme={effectiveTheme}
        onToggleTheme={handleToggleTheme}
        totalQuestions={totalQuestions}
      />

      {/* Dynamic Screen View */}
      <div className="flex-1">
        {currentScreen === 'landing' && (
          <LandingPage
            onStartQuiz={handleStartQuiz}
            onResumeQuiz={handleResumeQuiz}
            onResetQuiz={handleResetQuiz}
            onDismissLegacySession={handleDismissLegacySession}
            activeSession={isActiveSessionCompatible ? activeSession : null}
            hasLegacySession={hasLegacySession}
            incompatibleSessionReason={incompatibleSessionReason}
            lastResult={lastResult}
            onViewResult={handleNavigateResult}
            onNavigate={handleNavigate}
            totalQuestions={totalQuestions}
          />
        )}

        {currentScreen !== 'landing' && (
          <Suspense fallback={suspenseFallback}>
            {currentScreen === 'about-mbti' && (
              <AboutMBTIPage
                onStartQuiz={handleStartQuiz}
                totalQuestions={totalQuestions}
              />
            )}

            {currentScreen === 'how-it-works' && (
              <HowItWorksPage
                onStartQuiz={handleStartQuiz}
                totalQuestions={totalQuestions}
                dimensionCounts={dimensionCounts}
              />
            )}

            {currentScreen === 'quiz' && (
              <QuizPage
                key={activeSession?.sessionId || 'new-session'}
                questions={questions}
                activeSession={activeSession}
                onSaveSession={handleSaveSession}
                onFinishQuiz={handleFinishQuiz}
                onExitQuiz={handleNavigateHome}
                onResetQuiz={handleResetQuiz}
              />
            )}

            {currentScreen === 'participant-gate' && (
              <ParticipantGatePage
                onSubmitParticipant={handleSubmitParticipant}
                isSubmitting={isSubmittingParticipant}
                submitError={participantSubmitError}
              />
            )}

            {currentScreen === 'result' && (
              <ResultPage
                result={lastResult}
                onRetakeQuiz={handleRetakeQuiz}
                onNavigateHome={handleNavigateHome}
              />
            )}

            {currentScreen === 'admin' && (
              <AdminPage
                questions={questions}
                onSaveQuestions={handleSaveQuestions}
                onResetQuestionsToDefault={handleResetQuestionsToDefault}
                onBackToHome={handleNavigateHome}
              />
            )}
          </Suspense>
        )}
      </div>

      {/* Footer (displayed on landing, result, and admin) */}
      {currentScreen !== 'quiz' && (
        <Footer
          onNavigate={handleNavigate}
          totalQuestions={totalQuestions}
        />
      )}
      </div>
    </>
  );
}
