import React, { useState, useRef, useMemo } from 'react';
import {
  Play,
  ArrowRight,
  RotateCcw,
  ChevronRight,
  Compass,
  Layers,
  BookOpen,
  SlidersHorizontal,
  BarChart3,
  Award,
  Zap,
  Eye,
  Heart,
  Calendar,
  Brain,
  Sparkles
} from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion, AnimatePresence } from 'motion/react';
import HeroPreviewCard from '../components/home/HeroPreviewCard.jsx';
import SectionHeader from '../components/home/SectionHeader.jsx';
import PersonalityTypeModal from '../components/home/PersonalityTypeModal.jsx';
import EditorialCurtainSection from '../components/home/EditorialCurtainSection.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const DIMENSION_CARDS = [
  {
    key: 'EI',
    icon: Zap,
    accent: {
      badge: 'text-[#4F46E5] dark:text-[#C4B5FD]',
      iconBox: 'bg-[#6366F1]/12 dark:bg-indigo-500/15 text-[#4F46E5] dark:text-[#C4B5FD]',
      borderHover: 'hover:border-[#6366F1]/45 dark:hover:border-indigo-400/40',
      barLeft: 'bg-[#6366F1] dark:bg-indigo-400',
      barRight: 'bg-[#C4B5FD]/60 dark:bg-indigo-900/70',
      poleTag: 'text-[#4F46E5] dark:text-[#C4B5FD]'
    }
  },
  {
    key: 'SN',
    icon: Eye,
    accent: {
      badge: 'text-[#7C3AED] dark:text-[#C4B5FD]',
      iconBox: 'bg-[#8B5CF6]/12 dark:bg-violet-500/15 text-[#7C3AED] dark:text-[#C4B5FD]',
      borderHover: 'hover:border-[#8B5CF6]/45 dark:hover:border-violet-400/40',
      barLeft: 'bg-[#8B5CF6] dark:bg-violet-400',
      barRight: 'bg-[#C4B5FD]/70 dark:bg-violet-900/70',
      poleTag: 'text-[#7C3AED] dark:text-[#C4B5FD]'
    }
  },
  {
    key: 'TF',
    icon: Heart,
    accent: {
      badge: 'text-emerald-700 dark:text-[#6EE7B7]',
      iconBox: 'bg-[#6EE7B7]/25 dark:bg-[#6EE7B7]/15 text-emerald-700 dark:text-[#6EE7B7]',
      borderHover: 'hover:border-emerald-400/50 dark:hover:border-[#6EE7B7]/40',
      barLeft: 'bg-emerald-500 dark:bg-[#6EE7B7]',
      barRight: 'bg-[#6EE7B7]/35 dark:bg-emerald-900/60',
      poleTag: 'text-emerald-700 dark:text-[#6EE7B7]'
    }
  },
  {
    key: 'JP',
    icon: Calendar,
    accent: {
      badge: 'text-rose-700 dark:text-[#FB7185]',
      iconBox: 'bg-[#FB7185]/16 dark:bg-[#FB7185]/15 text-rose-700 dark:text-[#FB7185]',
      borderHover: 'hover:border-[#FB7185]/55 dark:hover:border-[#FB7185]/40',
      barLeft: 'bg-[#FB7185]',
      barRight: 'bg-[#FB7185]/30 dark:bg-rose-900/60',
      poleTag: 'text-rose-700 dark:text-[#FB7185]'
    }
  }
];

const CATEGORY_ORDER = [
  {
    key: 'ANALYSTS',
    codeTag: 'NT',
    accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    accentDot: 'bg-[#8B5CF6] dark:bg-[#C4B5FD]',
    cardHover: 'hover:border-[#8B5CF6]/50 dark:hover:border-violet-400/40',
    codeClass: 'text-[#7C3AED] dark:text-[#C4B5FD]'
  },
  {
    key: 'DIPLOMATS',
    codeTag: 'NF',
    accentText: 'text-emerald-700 dark:text-[#6EE7B7]',
    accentDot: 'bg-emerald-500 dark:bg-[#6EE7B7]',
    cardHover: 'hover:border-emerald-400/60 dark:hover:border-[#6EE7B7]/40',
    codeClass: 'text-emerald-700 dark:text-[#6EE7B7]'
  },
  {
    key: 'SENTINELS',
    codeTag: 'SJ',
    accentText: 'text-[#4F46E5] dark:text-indigo-300',
    accentDot: 'bg-[#6366F1] dark:bg-indigo-400',
    cardHover: 'hover:border-[#6366F1]/50 dark:hover:border-indigo-400/40',
    codeClass: 'text-[#4F46E5] dark:text-indigo-300'
  },
  {
    key: 'EXPLORERS',
    codeTag: 'SP',
    accentText: 'text-rose-700 dark:text-[#FB7185]',
    accentDot: 'bg-[#FB7185]',
    cardHover: 'hover:border-[#FB7185]/60 dark:hover:border-[#FB7185]/40',
    codeClass: 'text-rose-700 dark:text-[#FB7185]'
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    delay: 0.05,
    icon: SlidersHorizontal,
    hoverBorder: 'hover:border-[#6366F1]/40',
    iconBox: 'bg-[#6366F1] text-[#FCFBFE]',
    numColor: 'text-[#6366F1]/30 dark:text-[#C4B5FD]/25',
    titleKey: 'landing.howItWorksSection.steps.step1Title',
    descKey: 'landing.howItWorksSection.steps.step1Desc',
    preview: (
      <div aria-hidden="true" className="py-3 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <div key={level} className="flex flex-col items-center gap-1">
            <span
              className={`rounded-full transition-transform duration-200 ${
                level === 4
                  ? 'w-4 h-4 bg-[#6366F1] ring-4 ring-[#C4B5FD]/40 dark:ring-indigo-500/25 group-hover:scale-110'
                  : 'w-2.5 h-2.5 bg-[var(--bg-surface-muted)] dark:bg-slate-700'
              }`}
            />
            <span className="font-mono text-[10px] text-[var(--text-secondary)] tabular-nums">{level}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    num: '02',
    delay: 0.14,
    icon: BarChart3,
    hoverBorder: 'hover:border-[#8B5CF6]/40',
    iconBox: 'bg-[#8B5CF6] text-[#FCFBFE]',
    numColor: 'text-[#8B5CF6]/30 dark:text-[#C4B5FD]/25',
    titleKey: 'landing.howItWorksSection.steps.step2Title',
    descKey: 'landing.howItWorksSection.steps.step2Desc',
    preview: (
      <div aria-hidden="true" className="py-3 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
        {[
          { label: 'E/I', width: 'w-3/5', color: 'bg-[#6366F1]' },
          { label: 'S/N', width: 'w-4/5', color: 'bg-[#8B5CF6]' },
          { label: 'T/F', width: 'w-2/5', color: 'bg-emerald-500 dark:bg-[#6EE7B7]' }
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-2 text-[10px] font-mono text-[var(--text-secondary)]">
            <span className="w-7">{row.label}</span>
            <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
              <div className={`h-full ${row.width} rounded-full ${row.color}`} />
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    num: '03',
    delay: 0.23,
    icon: Award,
    hoverBorder: 'hover:border-emerald-400/50 dark:hover:border-[#6EE7B7]/40',
    iconBox: 'bg-emerald-600 dark:bg-[#6EE7B7] text-[#FCFBFE] dark:text-[#101426]',
    numColor: 'text-emerald-600/25 dark:text-[#6EE7B7]/25',
    titleKey: 'landing.howItWorksSection.steps.step3Title',
    descKey: 'landing.howItWorksSection.steps.step3Desc',
    preview: (
      <div aria-hidden="true" className="py-2.5 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono font-extrabold text-sm">
          <span className="px-1.5 py-0.5 rounded bg-[#6366F1]/12 text-[#4F46E5] dark:text-[#C4B5FD]">I</span>
          <span className="px-1.5 py-0.5 rounded bg-[#8B5CF6]/12 text-[#7C3AED] dark:text-[#C4B5FD]">N</span>
          <span className="px-1.5 py-0.5 rounded bg-[#6EE7B7]/25 text-emerald-700 dark:text-[#6EE7B7]">F</span>
          <span className="px-1.5 py-0.5 rounded bg-[#FB7185]/18 text-rose-700 dark:text-[#FB7185]">J</span>
        </div>
        <Compass className="w-4 h-4 text-[var(--text-secondary)] group-hover:rotate-12 transition-transform duration-200" />
      </div>
    )
  }
];

const EDITORIAL_FRAME_CLASS =
  'w-full flex-1 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] relative z-10';

function EditorialCrosshair({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`hidden xl:flex items-center justify-center w-3 h-3 text-[#6366F1]/35 dark:text-[#C4B5FD]/30 select-none pointer-events-none font-mono text-xs leading-none ${className}`}
    >
      +
    </span>
  );
}

function LandingPage({
  onStartQuiz,
  onResumeQuiz,
  onResetQuiz,
  onDismissLegacySession,
  activeSession,
  hasLegacySession = false,
  incompatibleSessionReason = null,
  lastResult,
  onViewResult,
  onNavigate,
  totalQuestions = 93
}) {
  const { t, dict, locale, getDimensionInfo, getAllPersonalityTypes } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedType, setSelectedType] = useState(null);

  const typesByCategory = useMemo(() => {
    return getAllPersonalityTypes().reduce((acc, type) => {
      (acc[type.category] ||= []).push(type);
      return acc;
    }, {});
  }, [getAllPersonalityTypes]);

  const categoryCopy = dict.landing.typesSection.categories;
  const filterTabs = useMemo(
    () => [
      { key: 'ALL', label: t('landing.typesSection.allTab') },
      ...CATEGORY_ORDER.map(({ key }) => ({
        key,
        label: categoryCopy[key]?.label || key
      }))
    ],
    [t, categoryCopy]
  );

  const shouldReduceMotion = useReducedMotion();
  const enableDesktopMotion = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    shouldReduceMotion
  );

  const heroContentRef = useRef(null);
  const timelineRef = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);
  const layer5Ref = useRef(null);

  // Subtle global scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  // Subtle desktop-only parallax for decorative hero accent
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroContentRef,
    offset: ['start start', 'end start']
  });
  const orbParallaxY = useTransform(heroScroll, [0, 1], [0, 48]);
  const iconParallaxY = useTransform(heroScroll, [0, 1], [0, -28]);

  // Scroll-driven visual progression for the How It Works timeline
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ['start 0.85', 'end 0.55']
  });
  const timelineProgress = useSpring(timelineScroll, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001
  });

  const answeredCount = activeSession ? Object.keys(activeSession.answers || {}).length : 0;
  const hasIncompleteSession = activeSession && !activeSession.isComplete && answeredCount > 0;

  const visibleCategories =
    activeCategory === 'ALL'
      ? CATEGORY_ORDER
      : CATEGORY_ORDER.filter((cat) => cat.key === activeCategory);

  const navigateAndScrollTop = (screen) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Top Scroll Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6EE7B7] z-50 pointer-events-none"
        />
      )}

      {/* ============================================================
          LAYER 1 (z-10): HERO SECTION + SESSION QUICK BAR
      ============================================================ */}
      <EditorialCurtainSection
        zIndex={10}
        isFirst
        coveredByRef={layer2Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div ref={heroContentRef} className="relative flex-1 flex flex-col">
          {/* Clipped decorative backdrop layer */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              style={enableDesktopMotion ? { y: orbParallaxY } : undefined}
              className="hidden md:block absolute -top-24 right-[12%] w-[440px] h-[440px] rounded-full bg-gradient-to-br from-[#6366F1]/14 via-[#8B5CF6]/12 to-[#6EE7B7]/10 dark:from-indigo-500/16 dark:via-violet-500/12 dark:to-transparent blur-3xl"
            />
            <motion.div
              style={enableDesktopMotion ? { y: iconParallaxY } : undefined}
              className="hidden xl:block absolute top-20 left-[4%]"
            >
              <div className="w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#8B5CF6] dark:text-[#C4B5FD] flex items-center justify-center opacity-70 editorial-float-slow">
                <Brain className="w-4 h-4" />
              </div>
            </motion.div>
          </div>

          {/* Active Session / Legacy Migration / Previous Result Quick Bar */}
          {(hasLegacySession || hasIncompleteSession || (!hasIncompleteSession && lastResult && lastResult.type)) && (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 pt-6 relative z-10 space-y-3">
              {hasLegacySession && (
                <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                      <RotateCcw className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                        {t(
                          `landing.legacySessionBar.reasons.${incompatibleSessionReason || 'legacy_version'}.title`,
                          { total: totalQuestions }
                        )}
                      </h2>
                      <p className="text-xs text-amber-800 dark:text-amber-200/90 leading-relaxed">
                        {t(
                          `landing.legacySessionBar.reasons.${incompatibleSessionReason || 'legacy_version'}.desc`,
                          { total: totalQuestions }
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    {onDismissLegacySession && (
                      <button
                        type="button"
                        onClick={onDismissLegacySession}
                        className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-300/80 dark:border-amber-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {t('landing.legacySessionBar.dismiss')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onResetQuiz}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {t('landing.legacySessionBar.startFresh', { total: totalQuestions })}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {hasIncompleteSession ? (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#6366F1] text-[#FCFBFE] flex items-center justify-center shrink-0">
                      <RotateCcw className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[var(--text-primary)]">
                        {t('landing.sessionBar.incompleteTitle')}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                        {t('landing.sessionBar.incompleteDescBefore')}{' '}
                        <span className="font-bold text-[#6366F1] dark:text-[#C4B5FD]">{answeredCount}</span>{' '}
                        {t('landing.sessionBar.incompleteDescAfter', { total: totalQuestions })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={onResetQuiz}
                      className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {t('landing.sessionBar.restart')}
                    </button>
                    <button
                      type="button"
                      onClick={onResumeQuiz}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {t('landing.sessionBar.resume')}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                lastResult &&
                lastResult.type && (
                  <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3.5 flex items-center justify-between gap-4 shadow-2xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-extrabold text-sm px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[#5B4FE0] dark:text-[#C4B5FD] tabular-nums">
                        {lastResult.type}
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {t('landing.sessionBar.lastResultText')}{' '}
                        <span className="hidden sm:inline opacity-75">
                          ({new Date(lastResult.calculatedAt || Date.now()).toLocaleDateString(locale)})
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onViewResult}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {t('landing.sessionBar.viewResult')}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          {/* Hero Split Content */}
          <div
            className={`${EDITORIAL_FRAME_CLASS} ${
              shouldReduceMotion ? 'py-10 sm:py-16 lg:py-22' : 'pt-8 sm:pt-14 lg:pt-18 pb-24 sm:pb-36 lg:pb-52'
            }`}
          >
            <EditorialCrosshair className="absolute top-3 -left-1.5" />
            <EditorialCrosshair className="absolute top-3 -right-1.5" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 text-xs font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]"
                >
                  <span className="font-mono tabular-nums">{t('landing.hero.eyebrow')}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C4B5FD] dark:bg-indigo-400/40" />
                  <span className="text-[var(--text-secondary)] font-medium">{t('landing.hero.brandTag')}</span>
                </motion.div>

                <motion.h1
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12] text-[clamp(1.875rem,4.5vw,3.65rem)] max-w-2xl"
                >
                  {t('landing.hero.titleBefore')}{' '}
                  <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6366F1] dark:from-[#C4B5FD] dark:via-indigo-400 dark:to-[#8B5CF6] bg-clip-text text-transparent">
                    {t('landing.hero.titleHighlight')}
                  </span>
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
                >
                  {t('landing.hero.subtitle')}
                </motion.p>

                {/* Hero CTAs */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1"
                >
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-lg shadow-[#6366F1]/22 dark:shadow-indigo-950/70 hover:shadow-xl hover:shadow-[#6366F1]/30 hover:-translate-y-0.5 hover:scale-[1.01] active:translate-y-0 active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {hasIncompleteSession ? t('landing.hero.ctaResume') : t('landing.hero.ctaStart')}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateAndScrollTop('about-mbti')}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[#5B4FE0] dark:hover:text-[#C4B5FD] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#6366F1]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                  >
                    <BookOpen className="w-4 h-4" />
                    {t('landing.hero.ctaLearn')}
                  </button>
                </motion.div>

                {/* Unboxed Metadata */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                    {t('landing.hero.metaStatements', { total: totalQuestions })}
                  </span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>{t('landing.hero.metaLikert')}</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>{t('landing.hero.metaDimensions')}</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>{t('landing.hero.metaNoReg')}</span>
                </motion.div>
              </div>

              {/* Right Column */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 lg:pl-3 xl:pl-6 lg:translate-x-2"
              >
                <HeroPreviewCard />
              </motion.div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 2 (z-20): EMPAT DIMENSI (Curtain Sheet #FCFBFE / #161B33)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer2Ref}
        id="dimensions-section"
        zIndex={20}
        coveredByRef={layer3Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          {/* Decorative soft gradient inside rounded sheet */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '10s' }}
              className="hidden md:block absolute -top-24 left-[8%] w-72 h-72 rounded-full bg-[#6366F1]/[0.05] dark:bg-indigo-500/[0.08] blur-3xl editorial-float-slow"
            />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-28 sm:pb-44 lg:pb-56'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <SectionHeader
              indexLabel={t('landing.dimensionsSection.indexLabel')}
              title={t('landing.dimensionsSection.title')}
              subtitle={t('landing.dimensionsSection.subtitle')}
              action={
                <button
                  type="button"
                  onClick={() => navigateAndScrollTop('about-mbti')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>{t('landing.dimensionsSection.learnMore')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
                </button>
              }
            />

            {/* 2x2 Dimension Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6">
              {DIMENSION_CARDS.map((item, idx) => {
                const info = getDimensionInfo(item.key);
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.key}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className={`group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] ${item.accent.borderHover} p-4 sm:p-6 lg:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between gap-4 sm:gap-5`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.accent.iconBox} group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-200`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className={`font-mono text-xs font-bold tracking-wide ${item.accent.badge}`}>
                              {info.poleA.code} vs {info.poleB.code}
                            </span>
                            <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
                              {info.name}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {t(`landing.dimensionsSection.summaries.${item.key}`)}
                      </p>
                    </div>

                    {/* Two Poles Contrast Bar */}
                    <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className={`font-mono font-bold ${item.accent.poleTag}`}>
                            {info.poleA.code} · {info.poleA.indo}
                          </span>
                          <p className="mt-0.5 text-[var(--text-secondary)] leading-snug">
                            {info.poleA.desc}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-[var(--text-primary)]">
                            {info.poleB.indo} · {info.poleB.code}
                          </span>
                          <p className="mt-0.5 text-[var(--text-secondary)] leading-snug">
                            {info.poleB.desc}
                          </p>
                        </div>
                      </div>

                      {/* Visual Spectrum Indicator */}
                      <div className="h-1.5 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-hidden flex">
                        <div className={`w-1/2 h-full ${item.accent.barLeft} transition-opacity duration-200 group-hover:opacity-95`} />
                        <div className={`w-1/2 h-full ${item.accent.barRight}`} />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 3 (z-30): SHOWCASE 16 TIPE KEPRIBADIAN (Curtain Sheet #EFECF6 / #12172E)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer3Ref}
        id="personality-types-section"
        zIndex={30}
        coveredByRef={layer4Ref}
        className="bg-[#EFECF6] dark:bg-[#12172E] bg-editorial-dots scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          {/* Decorative floating icon inside clipped layer */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '8.8s' }}
              className="hidden xl:flex items-center justify-center absolute top-16 right-[4%] w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#6366F1] dark:text-[#C4B5FD] opacity-65 editorial-float-slow"
            >
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-28 sm:pb-44 lg:pb-56'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <SectionHeader
                indexLabel={t('landing.typesSection.indexLabel')}
                title={t('landing.typesSection.title')}
                subtitle={t('landing.typesSection.subtitle')}
              />

              {/* Interactive Category Filter Control */}
              <div
                role="tablist"
                aria-label={t('landing.typesSection.filterAria')}
                className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar max-w-full self-start lg:self-end"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.key)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#FCFBFE]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="categoryFilterPill"
                          transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-2xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Groups & 4-Column Grids */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 sm:space-y-8"
              >
                {visibleCategories.map((cat) => {
                  const typesInGroup = typesByCategory[cat.key] || [];
                  const catCopy = categoryCopy[cat.key] || {};

                  return (
                    <div key={cat.key} className="space-y-3 sm:space-y-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2 pb-2 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2">
                          <span aria-hidden="true" className={`w-2 h-2 rounded-full ${cat.accentDot}`} />
                          <h3 className={`text-sm sm:text-base font-bold ${cat.accentText}`}>
                            {catCopy.label}{' '}
                            <span className="font-mono text-xs opacity-80">({cat.codeTag})</span>
                          </h3>
                        </div>
                        <span className="text-[11px] sm:text-xs text-[var(--text-secondary)]">
                          {catCopy.subtitle}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                        {typesInGroup.map((type, typeIdx) => (
                          <motion.div
                            key={type.code}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                              duration: 0.35,
                              delay: typeIdx * 0.045,
                              ease: [0.16, 1, 0.3, 1]
                            }}
                          >
                            <div
                              style={{ animationDelay: `${typeIdx * 0.35}s` }}
                              className={`h-full ${typeIdx % 2 === 0 ? 'editorial-float-card-even' : 'editorial-float-card-odd'}`}
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedType(type)}
                                className={`w-full h-full group text-left rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] ${cat.cardHover} p-3.5 sm:p-4 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-md active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]`}
                              >
                                <div>
                                  <div className="flex items-baseline justify-between gap-1.5">
                                    <span className={`font-mono text-base sm:text-lg font-extrabold tracking-tight tabular-nums ${cat.codeClass}`}>
                                      {type.code}
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-45 group-hover:opacity-100 group-hover:text-[#6366F1] dark:group-hover:text-[#C4B5FD] group-hover:translate-x-0.5 transition-all shrink-0" />
                                  </div>
                                  <h4 className="mt-1 text-xs sm:text-sm font-bold text-[var(--text-primary)] line-clamp-1">
                                    {type.name}
                                  </h4>
                                  <p className="mt-1 text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                                    {type.tagline}
                                  </p>
                                </div>
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 4 (z-40): CARA KERJA (Curtain Sheet #FCFBFE / #161B33)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer4Ref}
        id="how-it-works-section"
        zIndex={40}
        coveredByRef={layer5Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '10.5s' }}
              className="hidden md:block absolute -bottom-24 right-[10%] w-72 h-72 rounded-full bg-[#6EE7B7]/[0.12] dark:bg-[#6EE7B7]/[0.07] blur-3xl editorial-float-slow"
            />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-12 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-24 sm:pb-40 lg:pb-52'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <SectionHeader
              indexLabel={t('landing.howItWorksSection.indexLabel')}
              title={t('landing.howItWorksSection.title')}
              subtitle={t('landing.howItWorksSection.subtitle')}
              action={
                <button
                  type="button"
                  onClick={() => navigateAndScrollTop('how-it-works')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>{t('landing.howItWorksSection.detailLink')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
                </button>
              }
            />

            {/* 3-Step Sequential Process with Scroll-Driven Progress Track */}
            <div ref={timelineRef} className="relative">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-[var(--border-subtle)] pointer-events-none overflow-hidden rounded-full"
              >
                <motion.div
                  style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: timelineProgress }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6EE7B7]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 md:gap-6 lg:gap-8 relative z-10">
                {HOW_IT_WORKS_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: step.delay, ease: [0.16, 1, 0.3, 1] }}
                      className={`group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] ${step.hoverBorder} p-4 sm:p-6 space-y-4 sm:space-y-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${step.iconBox} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`font-mono text-2xl font-extrabold ${step.numColor} tabular-nums`}>
                          {step.num}
                        </span>
                      </div>

                      {step.preview}

                      <div className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          {t(step.titleKey, { total: totalQuestions })}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {t(step.descKey)}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 5 (z-50): FINAL CTA CURTAIN SHEET (#F4F2FA / #101426)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer5Ref}
        zIndex={50}
        isLast
        className="bg-[var(--bg-canvas)] py-12 sm:py-16 lg:py-22"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#28243A] via-[#312A5C] to-[#1D2442] dark:from-[#161B33] dark:via-indigo-950/90 dark:to-[#1D2442] text-[#F8FAFC] border border-[#C4B5FD]/20 px-5 py-10 sm:px-12 sm:py-16 text-center shadow-xl"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />
            <div
              aria-hidden="true"
              style={{ animationDuration: '9.5s' }}
              className="hidden sm:block absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#8B5CF6]/20 blur-3xl pointer-events-none editorial-float-slow"
            />
            <div
              aria-hidden="true"
              style={{ animationDuration: '11s', animationDelay: '1s' }}
              className="hidden sm:block absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#6366F1]/20 blur-3xl pointer-events-none editorial-float-slow"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#C4B5FD]">
                <Layers className="w-3.5 h-3.5" />
                <span>{t('landing.ctaSection.badge', { total: totalQuestions })}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
                {t('landing.ctaSection.title')}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('landing.ctaSection.subtitle', { total: totalQuestions })}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5457E0] hover:to-[#7C4DFF] shadow-lg shadow-[#6366F1]/30 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {hasIncompleteSession ? t('landing.ctaSection.ctaResume') : t('landing.ctaSection.ctaStart')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </EditorialCurtainSection>

      {/* Personality Type Detail Modal */}
      <PersonalityTypeModal
        type={selectedType}
        onClose={() => setSelectedType(null)}
        onStartQuiz={onStartQuiz}
      />
    </div>
  );
}

export default React.memo(LandingPage);
