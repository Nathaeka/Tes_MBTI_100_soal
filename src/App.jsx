import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AboutMBTIPage from './pages/AboutMBTIPage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import SmoothFollower from './components/SmoothFollower.jsx';
import WaterRippleOverlay from './components/WaterRippleOverlay.jsx';
import PageTransitionLoader from './components/PageTransitionLoader.jsx';

import {
  getStoredQuestions,
  saveQuestions,
  resetQuestionsToDefault,
  getStoredSession,
  saveSession,
  clearSession,
  getLastResult,
  saveLastResult,
  clearLastResult,
  getStoredTheme,
  saveTheme
} from './services/storageService.js';
import { calculateMBTI } from './utils/scoring.js';
import { useLanguage } from './i18n/LanguageContext.jsx';

export default function App() {
  const { t } = useLanguage();
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [loaderPhase, setLoaderPhase] = useState('idle');
  const [questions, setQuestions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [pendingTheme, setPendingTheme] = useState(null);

  const appShellRef = useRef(null);
  const pendingThemeRef = useRef(null);
  const revealCleanupRef = useRef(null);
  const currentScreenRef = useRef('landing');
  const lastResultRef = useRef(null);
  const transitionTimersRef = useRef([]);

  const applyThemeToDom = (targetTheme) => {
    const root = document.documentElement;
    if (targetTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(targetTheme);
  };

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  // Clean up any active circular reveal overlay on unmount
  useEffect(() => {
    return () => {
      if (revealCleanupRef.current) {
        revealCleanupRef.current();
        revealCleanupRef.current = null;
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    const previousPending = pendingThemeRef.current;
    const currentEffective = previousPending ?? theme;
    const nextTheme = currentEffective === 'dark' ? 'light' : 'dark';

    if (revealCleanupRef.current) {
      revealCleanupRef.current();
      revealCleanupRef.current = null;
      if (previousPending) {
        document.documentElement.classList.add('theme-instant');
        applyThemeToDom(previousPending);
        void document.documentElement.offsetWidth;
        document.documentElement.classList.remove('theme-instant');
        setTheme(previousPending);
      }
    }

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const appShell = appShellRef.current;

    if (reduceMotion || !appShell) {
      document.documentElement.classList.remove('theme-instant');
      pendingThemeRef.current = null;
      setPendingTheme(null);
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
      return;
    }

    // Update toggle visual state immediately at 0ms
    pendingThemeRef.current = nextTheme;
    setPendingTheme(nextTheme);

    const endRadius = Math.hypot(window.innerWidth, window.innerHeight) + 8;

    // Clone the current UI and lock it to the target theme inside a fixed circular-reveal layer
    // strictly below SmoothFollower (z-[9999]) so the cursor stays active at 60fps
    const clone = appShell.cloneNode(true);
    clone.removeAttribute('id');

    const overlay = document.createElement('div');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9990;
      pointer-events: none;
      overflow: hidden;
      clip-path: circle(0px at 0% 100%);
      will-change: clip-path;
    `;

    const scrollViewport = document.createElement('div');
    scrollViewport.className = `${nextTheme === 'dark' ? 'theme-lock-dark' : 'theme-lock-light'} no-scrollbar`;
    scrollViewport.style.cssText = `
      position: absolute;
      inset: 0;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
    `;

    scrollViewport.appendChild(clone);
    overlay.appendChild(scrollViewport);
    document.body.appendChild(overlay);
    scrollViewport.scrollTop = window.scrollY;

    // Flush initial style on cloned toggle buttons so their CSS animation starts smoothly at 0ms
    void overlay.offsetWidth;
    clone.querySelectorAll('.toggle-monoline').forEach((btn) => {
      btn.setAttribute('data-state', nextTheme);
      btn.setAttribute('data-go', nextTheme === 'dark' ? 'on' : 'off');
    });

    const handleScrollSync = () => {
      scrollViewport.scrollTop = window.scrollY;
    };
    window.addEventListener('scroll', handleScrollSync, { passive: true });

    let cancelled = false;
    let expandAnim = null;
    let rafId1 = null;
    let rafId2 = null;

    const cleanup = () => {
      cancelled = true;
      window.removeEventListener('scroll', handleScrollSync);
      if (rafId1 !== null) cancelAnimationFrame(rafId1);
      if (rafId2 !== null) cancelAnimationFrame(rafId2);
      expandAnim?.cancel();
      overlay.remove();
      document.documentElement.classList.remove('theme-instant');
    };
    revealCleanupRef.current = cleanup;

    expandAnim = overlay.animate(
      {
        clipPath: [
          'circle(0px at 0% 100%)',
          `circle(${endRadius}px at 0% 100%)`
        ]
      },
      {
        duration: 800,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards'
      }
    );

    expandAnim.onfinish = () => {
      if (cancelled) return;
      document.documentElement.classList.add('theme-instant');
      applyThemeToDom(nextTheme);
      void document.documentElement.offsetWidth;
      setTheme(nextTheme);
      pendingThemeRef.current = null;
      setPendingTheme(null);

      rafId1 = requestAnimationFrame(() => {
        if (cancelled) return;
        rafId2 = requestAnimationFrame(() => {
          if (cancelled) return;
          window.removeEventListener('scroll', handleScrollSync);
          overlay.remove();
          document.documentElement.classList.remove('theme-instant');
          if (revealCleanupRef.current === cleanup) {
            revealCleanupRef.current = null;
          }
        });
      });
    };
  }, [theme]);

  // Initialize data on mount
  useEffect(() => {
    try {
      const loadedQuestions = getStoredQuestions();
      const loadedSession = getStoredSession();
      const loadedResult = getLastResult();

      setQuestions(loadedQuestions);
      setActiveSession(loadedSession);
      setLastResult(loadedResult);
    } catch (err) {
      console.error('[SiapaSih?] Kesalahan saat inisialisasi aplikasi:', err);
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
    (targetScreen, { pushHistory = true, scrollTop = true } = {}) => {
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
        window.history.pushState({ psychoraScreen: targetScreen }, '');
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

      setLoaderPhase('entering');

      const swapTimer = setTimeout(() => {
        currentScreenRef.current = targetScreen;
        setCurrentScreen(targetScreen);
        if (scrollTop) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 180);

      const exitTimer = setTimeout(() => {
        setLoaderPhase('exiting');
      }, 1280);

      const doneTimer = setTimeout(() => {
        setLoaderPhase('idle');
        transitionTimersRef.current = [];
      }, 1500);

      transitionTimersRef.current = [swapTimer, exitTimer, doneTimer];
    },
    [clearTransitionTimers]
  );

  // Sync browser Back / Forward navigation with screen transitions
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return undefined;

    if (!window.history.state || !window.history.state.psychoraScreen) {
      window.history.replaceState({ psychoraScreen: currentScreenRef.current }, '');
    }

    const handlePopState = (event) => {
      const requested = event.state?.psychoraScreen || 'landing';
      const safeTarget = requested === 'result' && !lastResultRef.current ? 'landing' : requested;
      navigateToScreen(safeTarget, { pushHistory: false, scrollTop: true });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigateToScreen]);

  const startFreshSession = useCallback(
    (scrollTop = true) => {
      clearSession();
      const newSession = {
        sessionId: `session_${Date.now()}`,
        currentQuestionIndex: 0,
        answers: {},
        startTime: new Date().toISOString(),
        isComplete: false
      };
      saveSession(newSession);
      setActiveSession(newSession);
      navigateToScreen('quiz', { scrollTop });
    },
    [navigateToScreen]
  );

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

  const handleSaveSession = useCallback((sessionData) => {
    saveSession(sessionData);
    setActiveSession(sessionData);
  }, []);

  const handleFinishQuiz = useCallback(
    (finalAnswers) => {
      const calculation = calculateMBTI(questions, finalAnswers);
      saveLastResult(calculation);
      setLastResult(calculation);
      clearSession();
      setActiveSession(null);
      navigateToScreen('result', { scrollTop: true });
    },
    [questions, navigateToScreen]
  );

  const handleRetakeQuiz = useCallback(() => startFreshSession(true), [startFreshSession]);

  const handleSaveQuestions = useCallback((updatedList) => {
    saveQuestions(updatedList);
    setQuestions(updatedList);
  }, []);

  const handleResetQuestionsToDefault = useCallback(() => {
    const pristine = resetQuestionsToDefault();
    setQuestions(pristine);
  }, []);

  const handleNavigate = useCallback(
    (screen) => {
      navigateToScreen(screen, { scrollTop: true });
    },
    [navigateToScreen]
  );

  const handleNavigateHome = useCallback(() => {
    navigateToScreen('landing', { scrollTop: true });
  }, [navigateToScreen]);

  const handleNavigateResult = useCallback(() => {
    navigateToScreen('result', { scrollTop: true });
  }, [navigateToScreen]);

  const totalQuestions = questions.length || 40;

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[#6366F1] dark:border-[#C4B5FD] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium">{t('common.appLoading')}</p>
        </div>
      </div>
    );
  }

  const effectiveTheme = pendingTheme ?? theme;

  return (
    <>
      <SmoothFollower isDark={effectiveTheme === 'dark'} />
      <WaterRippleOverlay isDark={effectiveTheme === 'dark'} />
      <PageTransitionLoader
        phase={loaderPhase}
        isDark={effectiveTheme === 'dark'}
        label={t('common.appLoading')}
      />
      <div
        id="app-shell"
        ref={appShellRef}
        inert={loaderPhase !== 'idle'}
        className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[#6366F1] selection:text-[#FCFBFE]"
      >
      {/* Navigation Bar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        activeSession={activeSession}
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
            activeSession={activeSession}
            lastResult={lastResult}
            onViewResult={handleNavigateResult}
            onNavigate={handleNavigate}
            totalQuestions={totalQuestions}
          />
        )}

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
          />
        )}

        {currentScreen === 'quiz' && (
          <QuizPage
            questions={questions}
            activeSession={activeSession}
            onSaveSession={handleSaveSession}
            onFinishQuiz={handleFinishQuiz}
            onExitQuiz={handleNavigateHome}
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
