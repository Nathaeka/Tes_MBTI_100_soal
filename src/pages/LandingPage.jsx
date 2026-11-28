import React, { useState, useRef, useEffect } from 'react';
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
import { DIMENSION_INFO } from '../utils/scoring.js';
import { PERSONALITY_TYPES } from '../data/personalityTypes.js';
import HeroPreviewCard from '../components/home/HeroPreviewCard.jsx';
import SectionHeader from '../components/home/SectionHeader.jsx';
import PersonalityTypeModal from '../components/home/PersonalityTypeModal.jsx';
import EditorialCurtainSection from '../components/home/EditorialCurtainSection.jsx';

const DIMENSION_CARDS = [
  {
    key: 'EI',
    summary: 'Mengukur sumber pengisian energi mental Anda—dari interaksi luar yang aktif atau ketenangan refleksi batin.',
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
    summary: 'Menjelaskan fokus perhatian Anda saat menyerap informasi: fakta konkret yang nyata atau pola konseptual masa depan.',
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
    summary: 'Menggambarkan pertimbangan utama saat mengambil keputusan: analisis logis objektif atau nilai empati dan harmoni.',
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
    summary: 'Mencerminkan gaya menata keseharian dan pekerjaan: terstruktur dengan jadwal pasti atau fleksibel mengikuti situasi.',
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
    label: 'Analis',
    codeTag: 'NT',
    subtitle: 'Pemikir strategis, logis, dan konseptual',
    accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    accentDot: 'bg-[#8B5CF6] dark:bg-[#C4B5FD]',
    cardHover: 'hover:border-[#8B5CF6]/50 dark:hover:border-violet-400/40',
    codeClass: 'text-[#7C3AED] dark:text-[#C4B5FD]'
  },
  {
    key: 'DIPLOMATS',
    label: 'Diplomat',
    codeTag: 'NF',
    subtitle: 'Berorientasi nilai, empati, dan harmoni',
    accentText: 'text-emerald-700 dark:text-[#6EE7B7]',
    accentDot: 'bg-emerald-500 dark:bg-[#6EE7B7]',
    cardHover: 'hover:border-emerald-400/60 dark:hover:border-[#6EE7B7]/40',
    codeClass: 'text-emerald-700 dark:text-[#6EE7B7]'
  },
  {
    key: 'SENTINELS',
    label: 'Pengawal',
    codeTag: 'SJ',
    subtitle: 'Terstruktur, teliti, dan dapat diandalkan',
    accentText: 'text-[#4F46E5] dark:text-indigo-300',
    accentDot: 'bg-[#6366F1] dark:bg-indigo-400',
    cardHover: 'hover:border-[#6366F1]/50 dark:hover:border-indigo-400/40',
    codeClass: 'text-[#4F46E5] dark:text-indigo-300'
  },
  {
    key: 'EXPLORERS',
    label: 'Penjelajah',
    codeTag: 'SP',
    subtitle: 'Adaptif, spontan, dan tanggap di lapangan',
    accentText: 'text-rose-700 dark:text-[#FB7185]',
    accentDot: 'bg-[#FB7185]',
    cardHover: 'hover:border-[#FB7185]/60 dark:hover:border-[#FB7185]/40',
    codeClass: 'text-rose-700 dark:text-[#FB7185]'
  }
];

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

export default function LandingPage({
  onStartQuiz,
  onResumeQuiz,
  onResetQuiz,
  activeSession,
  lastResult,
  onViewResult,
  onNavigate,
  totalQuestions = 40
}) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedType, setSelectedType] = useState(null);
  const [enableDesktopMotion, setEnableDesktopMotion] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const heroContentRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnableDesktopMotion(false);
      return undefined;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const update = () => setEnableDesktopMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [shouldReduceMotion]);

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
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div ref={heroContentRef} className="relative">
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
              <motion.div
                animate={enableDesktopMotion ? { y: [0, -8, 0], rotate: [0, 6, 0] } : undefined}
                transition={enableDesktopMotion ? { duration: 7.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
                className="w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#8B5CF6] dark:text-[#C4B5FD] flex items-center justify-center opacity-70"
              >
                <Brain className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </div>

          {/* Active Session / Previous Result Quick Bar */}
          {(hasIncompleteSession || (!hasIncompleteSession && lastResult && lastResult.type)) && (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 pt-6 relative z-10">
              {hasIncompleteSession ? (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#6366F1] text-[#FCFBFE] flex items-center justify-center shrink-0">
                      <RotateCcw className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[var(--text-primary)]">
                        Sesi Tes Sebelumnya Tersimpan
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                        Anda telah menjawab <span className="font-bold text-[#6366F1] dark:text-[#C4B5FD]">{answeredCount}</span> dari {totalQuestions} pernyataan.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={onResetQuiz}
                      className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Mulai Ulang
                    </button>
                    <button
                      type="button"
                      onClick={onResumeQuiz}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Lanjutkan Tes
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3.5 flex items-center justify-between gap-4 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-extrabold text-sm px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[#5B4FE0] dark:text-[#C4B5FD] tabular-nums">
                      {lastResult.type}
                    </span>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                      Hasil tes terakhir Anda tersimpan{' '}
                      <span className="hidden sm:inline opacity-75">
                        ({new Date(lastResult.calculatedAt || Date.now()).toLocaleDateString('id-ID')})
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onViewResult}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Lihat Hasil
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hero Split Content */}
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] py-12 sm:py-16 lg:py-22 relative z-10">
            <EditorialCrosshair className="absolute top-3 -left-1.5" />
            <EditorialCrosshair className="absolute top-3 -right-1.5" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 text-xs font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]"
                >
                  <span className="font-mono tabular-nums">01 · Eksplorasi Kepribadian</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C4B5FD] dark:bg-indigo-400/40" />
                  <span className="text-[var(--text-secondary)] font-medium">SiapaSih MBTI</span>
                </motion.div>

                <motion.h1
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.1] text-[clamp(2.15rem,4.1vw,3.65rem)] max-w-2xl"
                >
                  Pahami Pola Alami Dirimu Lewat{' '}
                  <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6366F1] dark:from-[#C4B5FD] dark:via-indigo-400 dark:to-[#8B5CF6] bg-clip-text text-transparent">
                    Tes Kepribadian MBTI
                  </span>
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
                >
                  SiapaSih membantu Anda memetakan cara memperoleh energi, memproses informasi, mengambil keputusan, dan menata keseharian melalui instrumen refleksi diri yang tenang dan terstruktur.
                </motion.p>

                {/* Hero CTAs */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
                >
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-lg shadow-[#6366F1]/22 dark:shadow-indigo-950/70 hover:shadow-xl hover:shadow-[#6366F1]/30 hover:-translate-y-0.5 hover:scale-[1.01] active:translate-y-0 active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {hasIncompleteSession ? 'Lanjutkan Tes' : 'Mulai Tes'}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateAndScrollTop('about-mbti')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[#5B4FE0] dark:hover:text-[#C4B5FD] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#6366F1]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                  >
                    <BookOpen className="w-4 h-4" />
                    Pelajari MBTI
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
                    {totalQuestions} Pernyataan
                  </span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>Skala Likert 1–5</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>4 Dimensi Preferensi</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>Tanpa Registrasi</span>
                </motion.div>
              </div>

              {/* Right Column */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5"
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
        id="dimensions-section"
        zIndex={20}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative">
          {/* Decorative soft gradient inside rounded sheet */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <motion.div
              animate={enableDesktopMotion ? { y: [0, 8, 0] } : undefined}
              transition={enableDesktopMotion ? { duration: 10, repeat: Infinity, ease: 'easeInOut' } : undefined}
              className="hidden md:block absolute -top-24 left-[8%] w-72 h-72 rounded-full bg-[#6366F1]/[0.05] dark:bg-indigo-500/[0.08] blur-3xl"
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] py-16 lg:py-22 space-y-10 relative z-10">
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <SectionHeader
              indexLabel="02 · Empat Dimensi"
              title="Empat Pasang Spektrum Preferensi"
              subtitle="Setiap profil kepribadian terbentuk dari kecenderungan Anda di empat sumbu utama berikut."
              action={
                <button
                  type="button"
                  onClick={() => navigateAndScrollTop('about-mbti')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>Penjelasan Lengkap di Tentang MBTI</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
                </button>
              }
            />

            {/* 2x2 Dimension Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {DIMENSION_CARDS.map((item, idx) => {
                const info = DIMENSION_INFO[item.key];
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.key}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className={`group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] ${item.accent.borderHover} p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between gap-5`}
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
                        {item.summary}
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
        id="personality-types-section"
        zIndex={30}
        className="bg-[#EFECF6] dark:bg-[#12172E] bg-editorial-dots scroll-mt-20"
      >
        <div className="relative">
          {/* Decorative floating icon inside clipped layer */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <motion.div
              animate={enableDesktopMotion ? { y: [0, -7, 0] } : undefined}
              transition={enableDesktopMotion ? { duration: 8.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
              className="hidden xl:flex items-center justify-center absolute top-16 right-[4%] w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#6366F1] dark:text-[#C4B5FD] opacity-65"
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] py-16 lg:py-22 space-y-10 relative z-10">
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeader
                indexLabel="03 · 16 Tipe Kepribadian"
                title="Empat Kelompok, Enam Belas Tipe"
                subtitle="Kenali ringkasan tiap tipe kepribadian dari empat kategori utama. Klik kartu untuk membaca profil lengkapnya."
              />

              {/* Interactive Category Filter Control */}
              <div
                role="tablist"
                aria-label="Filter kategori kepribadian"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] self-start lg:self-end"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'ALL'}
                  onClick={() => setActiveCategory('ALL')}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === 'ALL'
                      ? 'text-[#FCFBFE]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {activeCategory === 'ALL' && (
                    <motion.span
                      layoutId="categoryFilterPill"
                      transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">Semua (16)</span>
                </button>
                {CATEGORY_ORDER.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.key)}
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
                      <span className="relative z-10">{cat.label}</span>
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
                className="space-y-8"
              >
                {visibleCategories.map((cat) => {
                  const typesInGroup = Object.values(PERSONALITY_TYPES).filter(
                    (t) => t.category === cat.key
                  );

                  return (
                    <div key={cat.key} className="space-y-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2.5">
                          <span aria-hidden="true" className={`w-2 h-2 rounded-full ${cat.accentDot}`} />
                          <h3 className={`text-sm sm:text-base font-bold ${cat.accentText}`}>
                            {cat.label}{' '}
                            <span className="font-mono text-xs opacity-80">({cat.codeTag})</span>
                          </h3>
                        </div>
                        <span className="text-xs text-[var(--text-secondary)]">
                          {cat.subtitle}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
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
                            <motion.div
                              animate={
                                enableDesktopMotion
                                  ? { y: [0, typeIdx % 2 === 0 ? -2.5 : 2.5, 0] }
                                  : undefined
                              }
                              transition={
                                enableDesktopMotion
                                  ? {
                                      duration: 5.8 + typeIdx * 0.9,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                      delay: typeIdx * 0.35
                                    }
                                  : undefined
                              }
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedType(type)}
                                className={`w-full h-full group text-left rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] ${cat.cardHover} p-4 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-md active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]`}
                              >
                                <div>
                                  <div className="flex items-baseline justify-between gap-2">
                                    <span className={`font-mono text-lg font-extrabold tracking-tight tabular-nums ${cat.codeClass}`}>
                                      {type.code}
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-45 group-hover:opacity-100 group-hover:text-[#6366F1] dark:group-hover:text-[#C4B5FD] group-hover:translate-x-0.5 transition-all" />
                                  </div>
                                  <h4 className="mt-1 text-sm font-bold text-[var(--text-primary)] line-clamp-1">
                                    {type.name}
                                  </h4>
                                  <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                                    {type.tagline}
                                  </p>
                                </div>
                              </button>
                            </motion.div>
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
        id="how-it-works-section"
        zIndex={40}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <motion.div
              animate={enableDesktopMotion ? { y: [0, -9, 0] } : undefined}
              transition={enableDesktopMotion ? { duration: 10.5, repeat: Infinity, ease: 'easeInOut' } : undefined}
              className="hidden md:block absolute -bottom-24 right-[10%] w-72 h-72 rounded-full bg-[#6EE7B7]/[0.12] dark:bg-[#6EE7B7]/[0.07] blur-3xl"
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] py-16 lg:py-22 space-y-12 relative z-10">
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <SectionHeader
              indexLabel="04 · Cara Kerja"
              title="Tiga Langkah Mengenal Kecenderunganmu"
              subtitle="Alur tes dirancang ringkas agar Anda dapat menjawab secara reflektif dan memperoleh hasil tanpa proses berbelit."
              action={
                <button
                  type="button"
                  onClick={() => navigateAndScrollTop('how-it-works')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6366F1] dark:text-[#C4B5FD] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>Detail Metodologi & FAQ</span>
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative z-10">
                {/* Step 01 */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[#6366F1]/40 p-6 space-y-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#6366F1] text-[#FCFBFE] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                      <SlidersHorizontal className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-[#6366F1]/30 dark:text-[#C4B5FD]/25 tabular-nums">
                      01
                    </span>
                  </div>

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

                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      01 — Jawab {totalQuestions} Pernyataan
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Pengguna memberikan respons pada lima tingkat skala Likert.
                    </p>
                  </div>
                </motion.div>

                {/* Step 02 */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[#8B5CF6]/40 p-6 space-y-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#8B5CF6] text-[#FCFBFE] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-[#8B5CF6]/30 dark:text-[#C4B5FD]/25 tabular-nums">
                      02
                    </span>
                  </div>

                  <div aria-hidden="true" className="py-3 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="w-7">E/I</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                        <div className="h-full w-3/5 rounded-full bg-[#6366F1]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="w-7">S/N</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                        <div className="h-full w-4/5 rounded-full bg-[#8B5CF6]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="w-7">T/F</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                        <div className="h-full w-2/5 rounded-full bg-emerald-500 dark:bg-[#6EE7B7]" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      02 — Sistem Mengolah Jawaban
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Jawaban dikelompokkan ke dalam empat pasangan dimensi preferensi.
                    </p>
                  </div>
                </motion.div>

                {/* Step 03 */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.23, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-emerald-400/50 dark:hover:border-[#6EE7B7]/40 p-6 space-y-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600 dark:bg-[#6EE7B7] text-[#FCFBFE] dark:text-[#101426] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-emerald-600/25 dark:text-[#6EE7B7]/25 tabular-nums">
                      03
                    </span>
                  </div>

                  <div aria-hidden="true" className="py-2.5 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono font-extrabold text-sm">
                      <span className="px-1.5 py-0.5 rounded bg-[#6366F1]/12 text-[#4F46E5] dark:text-[#C4B5FD]">I</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#8B5CF6]/12 text-[#7C3AED] dark:text-[#C4B5FD]">N</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#6EE7B7]/25 text-emerald-700 dark:text-[#6EE7B7]">F</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#FB7185]/18 text-rose-700 dark:text-[#FB7185]">J</span>
                    </div>
                    <Compass className="w-4 h-4 text-[var(--text-secondary)] group-hover:rotate-12 transition-transform duration-200" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      03 — Kenali Kecenderunganmu
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Pengguna mendapatkan gambaran tipe dan penjelasan hasil.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 5 (z-50): FINAL CTA CURTAIN SHEET (#F4F2FA / #101426)
      ============================================================ */}
      <EditorialCurtainSection
        zIndex={50}
        isLast
        className="bg-[var(--bg-canvas)] py-16 lg:py-22"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#28243A] via-[#312A5C] to-[#1D2442] dark:from-[#161B33] dark:via-indigo-950/90 dark:to-[#1D2442] text-[#F8FAFC] border border-[#C4B5FD]/20 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-xl"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />
            <motion.div
              aria-hidden="true"
              animate={enableDesktopMotion ? { y: [0, -12, 0] } : undefined}
              transition={enableDesktopMotion ? { duration: 9.5, repeat: Infinity, ease: 'easeInOut' } : undefined}
              className="hidden sm:block absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#8B5CF6]/20 blur-3xl pointer-events-none"
            />
            <motion.div
              aria-hidden="true"
              animate={enableDesktopMotion ? { y: [0, 12, 0] } : undefined}
              transition={enableDesktopMotion ? { duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 } : undefined}
              className="hidden sm:block absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#6366F1]/20 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#C4B5FD]">
                <Layers className="w-3.5 h-3.5" />
                <span>{totalQuestions} Pernyataan · Skala Likert 1–5</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
                Siap Mengenali Kecenderungan Kepribadianmu?
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Luangkan beberapa menit untuk menjawab {totalQuestions} pernyataan secara jujur dan lihat pemetaan preferensi Anda pada empat dimensi MBTI.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5457E0] hover:to-[#7C4DFF] shadow-lg shadow-[#6366F1]/30 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {hasIncompleteSession ? 'Lanjutkan Tes Sekarang' : 'Mulai Tes Sekarang'}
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
