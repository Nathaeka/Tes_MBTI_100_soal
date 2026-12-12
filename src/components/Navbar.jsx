import React from 'react';
import { Compass, BookOpen, HelpCircle, Sparkles, Play, RefreshCw, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';

function FlagIcon({ lang }) {
  if (lang === 'en') {
    return (
      <svg
        viewBox="0 0 20 14"
        className="w-4 h-[11px] rounded-[2px] shrink-0 ring-1 ring-black/15 dark:ring-white/20"
        aria-hidden="true"
      >
        <rect width="20" height="14" fill="#1E3A8A" />
        <path d="M0 0 L20 14 M20 0 L0 14" stroke="#FFFFFF" strokeWidth="2.6" />
        <path d="M0 0 L20 14 M20 0 L0 14" stroke="#DC2626" strokeWidth="1.2" />
        <path d="M10 0 V14 M0 7 H20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M10 0 V14 M0 7 H20" stroke="#DC2626" strokeWidth="2.2" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 14"
      className="w-4 h-[11px] rounded-[2px] shrink-0 ring-1 ring-black/15 dark:ring-white/20"
      aria-hidden="true"
    >
      <rect width="20" height="7" y="0" fill="#E11D48" />
      <rect width="20" height="7" y="7" fill="#FFFFFF" />
    </svg>
  );
}

const LANG_THEME = {
  id: {
    bg: 'var(--lang-id-bg)',
    border: 'var(--lang-id-border)',
    text: 'var(--lang-id-text)'
  },
  en: {
    bg: 'var(--lang-en-bg)',
    border: 'var(--lang-en-border)',
    text: 'var(--lang-en-text)'
  }
};

function LanguageSwitcher({ language, onSelectLanguage, compact = false, t }) {
  const [displayedLang, setDisplayedLang] = React.useState(language);
  const [inkAnim, setInkAnim] = React.useState(null);
  const [swapKey, setSwapKey] = React.useState(0);
  const timersRef = React.useRef([]);

  React.useEffect(() => {
    if (!inkAnim && displayedLang !== language) {
      setDisplayedLang(language);
    }
  }, [language, inkAnim, displayedLang]);

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleToggleLanguage = () => {
    if (inkAnim) return;

    const targetLang = displayedLang === 'id' ? 'en' : 'id';
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setDisplayedLang(targetLang);
      onSelectLanguage(targetLang);
      return;
    }

    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];

    setInkAnim({
      from: displayedLang,
      to: targetLang,
      key: `${displayedLang}-${targetLang}-${Date.now()}`
    });

    const swapTimer = setTimeout(() => {
      setDisplayedLang(targetLang);
      setSwapKey((prev) => prev + 1);
      onSelectLanguage(targetLang);
    }, 520);

    const endTimer = setTimeout(() => {
      setInkAnim(null);
    }, 620);

    timersRef.current = [swapTimer, endTimer];
  };

  const baseTheme = LANG_THEME[inkAnim ? inkAnim.from : displayedLang] || LANG_THEME.id;
  const targetTheme = inkAnim ? LANG_THEME[inkAnim.to] || LANG_THEME.en : null;
  const activeBorder = inkAnim ? targetTheme.border : baseTheme.border;
  const activeText = inkAnim ? targetTheme.text : baseTheme.text;
  const actionTitle = displayedLang === 'id' ? t('navbar.switchToEn') : t('navbar.switchToId');

  return (
    <button
      type="button"
      onClick={handleToggleLanguage}
      aria-label={`${t('navbar.languageAria')}: ${actionTitle}`}
      title={actionTitle}
      data-lang={displayedLang}
      style={{
        backgroundColor: baseTheme.bg,
        borderColor: activeBorder,
        color: activeText,
        transition: 'color 240ms ease 90ms, border-color 320ms ease 180ms, transform 150ms ease'
      }}
      className={`relative overflow-hidden inline-flex items-center justify-center rounded-full border font-bold tracking-wide cursor-pointer select-none shrink-0 shadow-2xs active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D2E46] ${
        compact ? 'h-7 px-2.5 text-[11px]' : 'h-8 px-3 text-xs'
      }`}
    >
      {/* Organic Liquid Ink Reveal Layer */}
      {inkAnim && (
        <span key={inkAnim.key} aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="lang-ink-blob-secondary"
            style={{ fill: targetTheme.bg }}
          >
            <path d="M50,5 C64,4 73,13 83,20 C92,27 97,39 94,52 C91,65 93,77 82,85 C71,93 58,95 45,94 C32,93 20,86 12,75 C4,64 6,50 8,37 C10,24 19,14 31,9 C39,6 44,5 50,5 Z" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="lang-ink-blob-primary"
            style={{ fill: targetTheme.bg }}
          >
            <path d="M50,6 C62,5 70,13 79,18 C88,23 95,35 93,47 C91,59 96,70 86,80 C76,90 63,92 51,94 C39,96 25,90 16,80 C7,70 8,58 6,46 C4,34 14,22 23,15 C32,8 38,7 50,6 Z" />
          </svg>
        </span>
      )}

      <span
        key={swapKey}
        className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap ${
          swapKey > 0 ? 'lang-content-swap' : ''
        }`}
      >
        <FlagIcon lang={displayedLang} />
        <span>{displayedLang.toUpperCase()}</span>
      </span>
    </button>
  );
}

function MonolineThemeToggle({ isDark, onToggle, t }) {
  const prevIsDarkRef = React.useRef(isDark);
  const [go, setGo] = React.useState(undefined);

  React.useEffect(() => {
    if (prevIsDarkRef.current !== isDark) {
      prevIsDarkRef.current = isDark;
      setGo(isDark ? 'on' : 'off');
    }
  }, [isDark]);

  const label = isDark ? t('navbar.themeToLight') : t('navbar.themeToDark');

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      data-state={isDark ? 'dark' : 'light'}
      data-go={go}
      onClick={onToggle}
      className="toggle-monoline shrink-0"
    >
      <span className="toggle-monoline__track" aria-hidden="true">
        <svg className="toggle-monoline__svg" viewBox="0 0 104 48">
          <rect className="toggle-monoline__frame" x="1.5" y="1.5" width="101" height="45" rx="22.5" />
          <path className="toggle-monoline__link toggle-monoline__link--on" d="M37.5 24 H66.5" pathLength={1} />
          <path className="toggle-monoline__link toggle-monoline__link--off" d="M66.5 24 H37.5" pathLength={1} />
          <circle className="toggle-monoline__ring toggle-monoline__ring--off" cx="24" cy="24" r="13.5" pathLength={1} />
          <circle className="toggle-monoline__ring toggle-monoline__ring--on" cx="80" cy="24" r="13.5" pathLength={1} />
          <circle className="toggle-monoline__dot" cx="80" cy="24" r="5" />
        </svg>
      </span>
    </button>
  );
}

const BASE_NAV_ITEMS = [
  { id: 'landing', icon: Compass },
  { id: 'about-mbti', icon: BookOpen },
  { id: 'how-it-works', icon: HelpCircle }
];

// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-12)
export default function Navbar({
  currentScreen,
  onNavigate,
  onStartQuiz,
  activeSession,
  hasLastResult = false,
  onResetSession,
  theme,
  onToggleTheme,
  totalQuestions = 93
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { language, setLanguage, t } = useLanguage();
  const isDark = theme === 'dark';
  const headerRef = React.useRef(null);

  const navItems = React.useMemo(() => {
    if (hasLastResult && currentScreen !== 'quiz') {
      return [...BASE_NAV_ITEMS, { id: 'result', icon: Sparkles }];
    }
    return BASE_NAV_ITEMS;
  }, [hasLastResult, currentScreen]);

  // Desktop-only Smart Scroll Header + Top-Edge Hover Reveal (disabled on touchscreens / mobile)
  const isSmUp = useMediaQuery('(min-width: 640px)');
  const enableDesktopAutoHide = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 768px)');
  const [isNavVisible, setIsNavVisible] = React.useState(true);
  const isNavVisibleRef = React.useRef(true);
  const isHoveringRef = React.useRef(false);
  const isFocusWithinRef = React.useRef(false);
  const hideTimerRef = React.useRef(null);
  const lastScrollYRef = React.useRef(0);

  const setNavVisibility = React.useCallback((visible) => {
    isNavVisibleRef.current = visible;
    setIsNavVisible(visible);
  }, []);

  const clearHideTimer = React.useCallback(() => {
    if (hideTimerRef.current !== null) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = React.useCallback(
    (delay = 320) => {
      clearHideTimer();
      if (
        !enableDesktopAutoHide ||
        isHoveringRef.current ||
        isFocusWithinRef.current ||
        mobileMenuOpen ||
        (typeof window !== 'undefined' && window.scrollY < 48)
      ) {
        return;
      }
      hideTimerRef.current = setTimeout(() => {
        hideTimerRef.current = null;
        if (
          !isHoveringRef.current &&
          !isFocusWithinRef.current &&
          !mobileMenuOpen &&
          typeof window !== 'undefined' &&
          window.scrollY >= 48
        ) {
          setNavVisibility(false);
        }
      }, delay);
    },
    [clearHideTimer, enableDesktopAutoHide, mobileMenuOpen, setNavVisibility]
  );

  const revealNav = React.useCallback(() => {
    clearHideTimer();
    if (!isNavVisibleRef.current) {
      setNavVisibility(true);
    }
  }, [clearHideTimer, setNavVisibility]);

  React.useEffect(() => {
    if (!enableDesktopAutoHide || mobileMenuOpen) {
      revealNav();
      return undefined;
    }

    lastScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (currentY < 48) {
        revealNav();
        return;
      }

      if (delta < -6) {
        revealNav();
      } else if (delta > 6 && !isHoveringRef.current && !isFocusWithinRef.current) {
        scheduleHide(140);
      }
    };

    const handleWindowMouseMove = (e) => {
      if (e.clientY <= 24) {
        revealNav();
      } else if (
        e.clientY > 84 &&
        window.scrollY >= 48 &&
        isNavVisibleRef.current &&
        !isHoveringRef.current &&
        !isFocusWithinRef.current &&
        hideTimerRef.current === null
      ) {
        scheduleHide(420);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });

    return () => {
      clearHideTimer();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleWindowMouseMove);
    };
  }, [enableDesktopAutoHide, mobileMenuOpen, revealNav, scheduleHide, clearHideTimer]);

  // Close mobile/tablet drawer on Escape or outside click
  React.useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const answeredCount = activeSession ? Object.keys(activeSession.answers || {}).length : 0;

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    onNavigate(item.id);
  };

  return (
    <>
      {/* Preserves 64px top flow offset on desktop so fixed smart-scroll header causes zero layout shift */}
      {enableDesktopAutoHide && <div className="h-16 shrink-0" aria-hidden="true" />}

      <header
        ref={headerRef}
        onMouseEnter={
          enableDesktopAutoHide
            ? () => {
                isHoveringRef.current = true;
                revealNav();
              }
            : undefined
        }
        onMouseLeave={
          enableDesktopAutoHide
            ? () => {
                isHoveringRef.current = false;
                scheduleHide(420);
              }
            : undefined
        }
        onFocusCapture={
          enableDesktopAutoHide
            ? () => {
                isFocusWithinRef.current = true;
                revealNav();
              }
            : undefined
        }
        onBlurCapture={
          enableDesktopAutoHide
            ? (e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  isFocusWithinRef.current = false;
                  scheduleHide(420);
                }
              }
            : undefined
        }
        className={`${
          enableDesktopAutoHide
            ? `fixed top-0 left-0 right-0 navbar-desktop-autohide ${
                isNavVisible
                  ? 'navbar-desktop-autohide--visible'
                  : 'navbar-desktop-autohide--hidden'
              }`
            : 'sticky top-0 transition-colors'
        } z-40 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)]`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-6 xl:px-14">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Logo */}
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 cursor-pointer select-none group shrink-0 bg-transparent border-0 p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D2E46] rounded-xl"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 rounded-xl bg-gradient-to-tr from-[#6D2E46] via-[#823854] to-[#2E6F73] flex items-center justify-center text-[#FAF7F0] shadow-md shadow-[#6D2E46]/20 dark:shadow-[#161318]/70 group-hover:scale-105 transition-transform">
                <span className="font-bold text-base sm:text-lg tracking-wider">S</span>
              </div>
              <span className="font-extrabold text-lg sm:text-xl xl:text-2xl tracking-tight text-[var(--text-primary)] group-hover:text-[#6D2E46] dark:group-hover:text-[#D8A1B4] transition-colors whitespace-nowrap">
                siapasih
              </span>
            </button>

            {/* Desktop Nav (lg+ so 640-1023px uses drawer cleanly without missing nav or overflow) */}
            <nav aria-label={t('navbar.navAria')} className="hidden lg:flex items-center gap-0.5 xl:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item)}
                    className={`flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[var(--bg-surface-muted)] text-[#6D2E46] dark:text-[#D8A1B4]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]/70'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#6D2E46] dark:text-[#D8A1B4]' : 'text-[var(--text-secondary)] opacity-80'}`} />
                    {t(`navbar.nav.${item.id}`)}
                  </button>
                );
              })}
            </nav>

            {/* Right Action Group: Language + Theme Settings Group & Adaptive Primary CTA (sm+) */}
            <div className="hidden sm:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
              {isSmUp && (
                <div className="flex items-center gap-3.5 lg:gap-4 shrink-0">
                  <LanguageSwitcher language={language} onSelectLanguage={setLanguage} t={t} />

                  {onToggleTheme && (
                    <MonolineThemeToggle isDark={isDark} onToggle={onToggleTheme} t={t} />
                  )}
                </div>
              )}

              <span aria-hidden="true" className="hidden sm:block h-5 w-px bg-[var(--border-subtle)]" />

              {currentScreen !== 'quiz' && (
                activeSession ? (
                  <button
                    type="button"
                    onClick={() => (onStartQuiz ? onStartQuiz() : onNavigate('quiz'))}
                    className="flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 rounded-xl text-[13px] xl:text-sm font-semibold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-md shadow-[#6D2E46]/20 dark:shadow-[#161318]/70 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                    title={t('navbar.continueTitle')}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    {t('navbar.continueLabel')} ({answeredCount}/{totalQuestions})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => (onStartQuiz ? onStartQuiz() : onNavigate('quiz'))}
                    className="flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 rounded-xl text-[13px] xl:text-sm font-semibold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-md shadow-[#6D2E46]/20 dark:shadow-[#161318]/70 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {t('navbar.startTest')}
                  </button>
                )
              )}

              {currentScreen === 'quiz' && (
                <button
                  type="button"
                  onClick={() => onNavigate('landing')}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('navbar.saveAndExit')}
                </button>
              )}

              {/* Tablet Menu Button (640px - 1023px) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden min-w-11 min-h-11 flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
                aria-label={mobileMenuOpen ? t('navbar.closeMenuAria') : t('navbar.openMenuAria')}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Menu Button & Compact Controls (< 640px) */}
            <div className="flex sm:hidden items-center gap-1.5 shrink-0">
              {!isSmUp && (
                <div className="flex items-center gap-3 shrink-0">
                  <LanguageSwitcher language={language} onSelectLanguage={setLanguage} compact t={t} />

                  {onToggleTheme && (
                    <MonolineThemeToggle isDark={isDark} onToggle={onToggleTheme} t={t} />
                  )}
                </div>
              )}

              {currentScreen !== 'quiz' && (
                <button
                  type="button"
                  onClick={() => (onStartQuiz ? onStartQuiz() : onNavigate('quiz'))}
                  className="hidden min-[420px]:inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-sm whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                >
                  {activeSession ? `${t('navbar.continueLabel')} (${answeredCount}/${totalQuestions})` : t('navbar.mobileStart')}
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
                aria-label={mobileMenuOpen ? t('navbar.closeMenuAria') : t('navbar.openMenuAria')}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Menu Drawer (< 1024px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pt-3 pb-5 space-y-2 shadow-lg animate-fadeIn">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-surface-muted)] text-[#6D2E46] dark:text-[#D8A1B4]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]/60'
                  }`}
                >
                  <Icon className="w-4 h-4 opacity-75" />
                  {t(`navbar.nav.${item.id}`)}
                </button>
              );
            })}
            {currentScreen !== 'quiz' && (
              activeSession ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onStartQuiz) {
                      onStartQuiz();
                    } else {
                      onNavigate('quiz');
                    }
                  }}
                  className="sm:hidden w-full flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-sm tabular-nums cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {t('navbar.mobileContinue', {
                    answered: answeredCount,
                    total: totalQuestions
                  })}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onStartQuiz) {
                      onStartQuiz();
                    } else {
                      onNavigate('quiz');
                    }
                  }}
                  className="sm:hidden w-full flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-sm cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {t('navbar.startTest')}
                </button>
              )
            )}
            {currentScreen === 'quiz' && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('landing');
                }}
                className="sm:hidden w-full flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] cursor-pointer"
              >
                {t('navbar.saveAndExit')}
              </button>
            )}
          </div>
        )}
      </header>
    </>
  );
}
