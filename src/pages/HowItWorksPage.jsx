import React, { useState, useRef, useMemo, useCallback } from 'react';
import {
  Play,
  ArrowRight,
  Check,
  X,
  Plus,
  Minus,
  Layers,
  SlidersHorizontal,
  GitBranch,
  Scale,
  Sparkles
} from 'lucide-react';
import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from 'motion/react';
import SectionHeader from '../components/home/SectionHeader.jsx';
import EditorialCurtainSection from '../components/home/EditorialCurtainSection.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const EDITORIAL_FRAME_CLASS =
  'relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 w-full';

const STAGE_ACCENTS = [
  {
    icon: SlidersHorizontal,
    chip: 'text-[#6D2E46] dark:text-[#D8A1B4] bg-[#6D2E46]/10 border-[#6D2E46]/25',
    bar: 'bg-[#6D2E46]',
    num: 'text-[#6D2E46] dark:text-[#D8A1B4]'
  },
  {
    icon: GitBranch,
    chip: 'text-[#255B5E] dark:text-[#D8A1B4] bg-[#2E6F73]/10 border-[#2E6F73]/25',
    bar: 'bg-[#2E6F73]',
    num: 'text-[#255B5E] dark:text-[#D8A1B4]'
  },
  {
    icon: Scale,
    chip: 'text-emerald-700 dark:text-[#4FA89B] bg-emerald-500/10 border-emerald-500/25',
    bar: 'bg-emerald-500 dark:bg-[#4FA89B]',
    num: 'text-emerald-600 dark:text-[#4FA89B]'
  },
  {
    icon: Sparkles,
    chip: 'text-rose-700 dark:text-[#C85A32] bg-[#C85A32]/12 border-[#C85A32]/30',
    bar: 'bg-[#C85A32]',
    num: 'text-rose-600 dark:text-[#C85A32]'
  }
];

function EditorialCrosshair({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`hidden md:inline-flex items-center justify-center w-3 h-3 text-[#6D2E46]/40 dark:text-[#D8A1B4]/35 pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M6 0v12M0 6h12" />
      </svg>
    </span>
  );
}

// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
function ScoringSimulatorPanel({
  activeStage,
  onSelectStage,
  totalQuestions,
  dimensionCounts,
  simDict
}) {
  const [sampleLikert, setSampleLikert] = useState(4);
  const [simulateTie, setSimulateTie] = useState(false);
  const [samplePoleA, setSamplePoleA] = useState(3.85);

  const eiCount = dimensionCounts?.EI ?? 24;
  const snCount = dimensionCounts?.SN ?? 24;
  const tfCount = dimensionCounts?.TF ?? 22;
  const jpCount = dimensionCounts?.JP ?? 23;

  const dimensions = [
    { key: 'E / I', count: eiCount, color: 'bg-[#6D2E46]' },
    { key: 'S / N', count: snCount, color: 'bg-[#2E6F73]' },
    { key: 'T / F', count: tfCount, color: 'bg-emerald-500 dark:bg-[#4FA89B]' },
    { key: 'J / P', count: jpCount, color: 'bg-[#C85A32]' }
  ];

  const poleBValue = simulateTie ? samplePoleA : Number((6 - samplePoleA).toFixed(2));
  const totalMean = samplePoleA + poleBValue;
  const pctA = totalMean > 0 ? Math.round((samplePoleA / totalMean) * 100) : 50;
  const pctB = 100 - pctA;

  const stageNames = simDict.stageNames || ['01', '02', '03', '04'];
  const likertLabels = simDict.likertLabels || ['1', '2', '3', '4', '5'];

  const synthesizedLetters = [
    { axis: 'E/I', letter: simulateTie ? '?' : samplePoleA >= poleBValue ? 'E' : 'I', tie: simulateTie },
    { axis: 'S/N', letter: 'N', tie: false },
    { axis: 'T/F', letter: 'T', tie: false },
    { axis: 'J/P', letter: 'J', tie: false }
  ];

  return (
    <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-hidden shadow-[0_18px_42px_-24px_rgba(40,36,58,0.18)] dark:shadow-[0_20px_50px_-22px_rgba(0,0,0,0.65)]">
      {/* Top Bar */}
      <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#6D2E46] dark:text-[#D8A1B4]">
          {simDict.eyebrow}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
          0{activeStage + 1} / 04
        </span>
      </div>

      {/* Stage Switcher Tabs */}
      <div className="grid grid-cols-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {[0, 1, 2, 3].map((idx) => {
          const isActive = activeStage === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectStage(idx)}
              className={`px-2 py-2.5 text-center transition-colors cursor-pointer border-b-2 ${
                isActive
                  ? 'border-[#6D2E46] text-[var(--text-primary)] bg-[#6D2E46]/[0.06] dark:bg-[#6D2E46]/18'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="block font-mono text-[10px] font-bold tabular-nums opacity-75">
                0{idx + 1}
              </span>
              <span className="block text-[11px] font-semibold truncate">
                {stageNames[idx]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Simulator Body */}
      <div className="p-5 sm:p-6 min-h-[270px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {activeStage === 0 && (
            <motion.div
              key="sim-0"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {simDict.distTitle.replace(/\{total\}/g, String(totalQuestions))}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {simDict.distNote}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {dimensions.map((dim) => {
                  const pct = totalQuestions > 0 ? Math.round((dim.count / totalQuestions) * 100) : 25;
                  return (
                    <div key={dim.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-semibold text-[var(--text-primary)]">{dim.key}</span>
                        <span className="text-[var(--text-secondary)] tabular-nums">
                          {dim.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${dim.color} transition-all duration-500`}
                          style={{ width: `${Math.min(100, pct * 2.8)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeStage === 1 && (
            <motion.div
              key="sim-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {simDict.likertTitle}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {simDict.likertHint}
                </p>
              </div>

              <div className="grid grid-cols-5 gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((val) => {
                  const selected = sampleLikert === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSampleLikert(val)}
                      className={`py-2.5 rounded-xl font-mono text-sm font-bold border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#6D2E46] text-[#FAF7F0] border-[#6D2E46] shadow-md shadow-[#6D2E46]/25 scale-[1.03]'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#6D2E46]/40'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              <p className="text-center text-xs font-semibold text-[#6D2E46] dark:text-[#D8A1B4]">
                {likertLabels[sampleLikert - 1]}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <span className="block text-[11px] text-[var(--text-secondary)]">
                    {simDict.likertDirect}
                  </span>
                  <span className="font-mono text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                    +{sampleLikert}.00
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <span className="block text-[11px] text-[var(--text-secondary)]">
                    {simDict.likertReverse}
                  </span>
                  <span className="font-mono text-lg font-extrabold text-[#2E6F73] dark:text-[#D8A1B4] tabular-nums">
                    +{6 - sampleLikert}.00
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeStage === 2 && (
            <motion.div
              key="sim-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {simDict.meanTitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {simDict.meanHint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSimulateTie((prev) => !prev)}
                  className={`shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition-colors cursor-pointer ${
                    simulateTie
                      ? 'bg-[#C85A32]/15 text-rose-700 dark:text-[#C85A32] border-[#C85A32]/40'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#6D2E46]/40'
                  }`}
                >
                  {simulateTie ? simDict.meanTieActive : simDict.meanTieBtn}
                </button>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#6D2E46] dark:text-[#D8A1B4] tabular-nums">
                    E: {samplePoleA.toFixed(2)} ({pctA}%)
                  </span>
                  <span className="font-bold text-[#2E6F73] dark:text-[#6FB3B8] tabular-nums">
                    I: {poleBValue.toFixed(2)} ({pctB}%)
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden flex">
                  <div
                    className="h-full bg-[#6D2E46] transition-all duration-300"
                    style={{ width: `${pctA}%` }}
                  />
                  <div
                    className="h-full bg-[#2E6F73] transition-all duration-300"
                    style={{ width: `${pctB}%` }}
                  />
                </div>
              </div>

              {!simulateTie ? (
                <div className="pt-1 space-y-1.5">
                  <input
                    type="range"
                    min="1.5"
                    max="4.8"
                    step="0.05"
                    value={samplePoleA}
                    onChange={(e) => setSamplePoleA(parseFloat(e.target.value))}
                    aria-label={simDict.meanTitle}
                    className="w-full accent-[#6D2E46] cursor-pointer"
                  />
                </div>
              ) : (
                <p className="text-xs font-medium text-rose-700 dark:text-[#C85A32] bg-[#C85A32]/10 border border-[#C85A32]/25 rounded-xl px-3 py-2">
                  {simDict.meanTieNote}
                </p>
              )}
            </motion.div>
          )}

          {activeStage === 3 && (
            <motion.div
              key="sim-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {simDict.synthTitle}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {simDict.synthNote}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2.5 pt-2">
                {synthesizedLetters.map((item) => (
                  <div
                    key={item.axis}
                    className={`rounded-xl p-3 text-center border ${
                      item.tie
                        ? 'bg-[#C85A32]/10 border-[#C85A32]/35 text-rose-700 dark:text-[#C85A32]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[var(--text-secondary)]">
                      {item.axis}
                    </span>
                    <span className="block text-2xl font-black tracking-tight mt-0.5">
                      {item.letter}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function HowItWorksPage({
  onStartQuiz,
  totalQuestions = 93,
  dimensionCounts = { EI: 24, SN: 24, TF: 22, JP: 23 }
}) {
  const { t, dict } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const programmaticScrollUntilRef = useRef(0);

  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);
  const layer5Ref = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const eiCount = dimensionCounts?.EI ?? 24;
  const snCount = dimensionCounts?.SN ?? 24;
  const tfCount = dimensionCounts?.TF ?? 22;
  const jpCount = dimensionCounts?.JP ?? 23;
  const perDimension = Math.max(1, Math.round(totalQuestions / 4));

  const fillVars = useCallback(
    (text) =>
      typeof text === 'string'
        ? text
            .replace(/\{total\}/g, String(totalQuestions))
            .replace(/\{perDimension\}/g, String(perDimension))
            .replace(/\{eiCount\}/g, String(eiCount))
            .replace(/\{snCount\}/g, String(snCount))
            .replace(/\{tfCount\}/g, String(tfCount))
            .replace(/\{jpCount\}/g, String(jpCount))
        : text,
    [totalQuestions, perDimension, eiCount, snCount, tfCount, jpCount]
  );

  const steps = useMemo(
    () =>
      (dict.howItWorks.stepsSection.steps || []).map((st, idx) => ({
        ...st,
        title: fillVars(st.title),
        desc: fillVars(st.desc),
        details: (st.details || []).map((d) => fillVars(d)),
        accent: STAGE_ACCENTS[idx] || STAGE_ACCENTS[0]
      })),
    [dict.howItWorks.stepsSection.steps, fillVars]
  );

  const doItems = dict.howItWorks.tipsSection.doItems || [];
  const dontItems = dict.howItWorks.tipsSection.dontItems || [];
  const pairedTips = useMemo(
    () =>
      Array.from({ length: Math.max(doItems.length, dontItems.length) }, (_, i) => ({
        doText: doItems[i] || '',
        dontText: dontItems[i] || ''
      })),
    [doItems, dontItems]
  );

  const faqs = useMemo(
    () =>
      (dict.howItWorks.faqSection.items || []).map((faq) => ({
        q: fillVars(faq.q),
        a: fillVars(faq.a)
      })),
    [dict.howItWorks.faqSection.items, fillVars]
  );

  const simDict = dict.howItWorks.simulator || {};

  const handlePipelineSelect = (idx) => {
    programmaticScrollUntilRef.current = Date.now() + 700;
    setActiveStage(idx);
    const el = document.getElementById('step-by-step');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Top Scroll Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#6D2E46] via-[#2E6F73] to-[#4FA89B] z-50 pointer-events-none"
        />
      )}

      {/* ============================================================
          LAYER 1 (z-10): CENTERED EDITORIAL MANIFESTO + PIPELINE STRIP
      ============================================================ */}
      <EditorialCurtainSection
        zIndex={10}
        isFirst
        coveredByRef={layer2Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="hidden md:block absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-gradient-to-b from-[#6D2E46]/14 via-[#2E6F73]/10 to-transparent dark:from-[#6D2E46]/22 dark:via-[#2E6F73]/15 blur-3xl editorial-float-slow" />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-10 sm:space-y-14 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            <EditorialCrosshair className="absolute top-3 -left-1.5" />
            <EditorialCrosshair className="absolute top-3 -right-1.5" />

            {/* Centered Typographic Manifesto */}
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-3 text-xs font-semibold text-[#6D2E46] dark:text-[#D8A1B4]"
              >
                <span className="font-mono uppercase tracking-wider">{t('howItWorks.banner.badge')}</span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.1] text-[clamp(2rem,4.6vw,3.75rem)]"
              >
                {t('howItWorks.banner.titleBefore', { total: totalQuestions })}{' '}
                <span className="bg-gradient-to-r from-[#6D2E46] via-[#2E6F73] to-[#6D2E46] dark:from-[#D8A1B4] dark:via-[#6FB3B8] dark:to-[#2E6F73] bg-clip-text text-transparent">
                  {t('howItWorks.banner.titleHighlight')}
                </span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
              >
                {t('howItWorks.banner.subtitle')}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2"
              >
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-lg shadow-[#6D2E46]/22 dark:shadow-[#161318]/80 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t('howItWorks.banner.ctaStart')}</span>
                </button>

                <a
                  href="#step-by-step"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[#6D2E46] dark:hover:text-[#D8A1B4] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] hover:border-[#6D2E46]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t('howItWorks.banner.ctaLearn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

            {/* 4-Node Horizontal Pipeline Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-subtle)] rounded-2xl bg-[var(--bg-surface)]/90 backdrop-blur-sm divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)] overflow-hidden"
            >
              {steps.map((st, idx) => {
                const Icon = st.accent.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePipelineSelect(idx)}
                    className="group p-4 sm:p-5 text-left hover:bg-[var(--bg-surface-muted)]/60 transition-colors cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-bold tabular-nums ${st.accent.num}`}>
                        {st.number}
                      </span>
                      <Icon className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[#6D2E46] dark:group-hover:text-[#D8A1B4] transition-colors" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                        {st.title}
                      </p>
                      <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                        {st.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 2 (z-20): STICKY SCROLLYTELLING (SIMULATOR + 4 TAHAP)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer2Ref}
        id="step-by-step"
        zIndex={20}
        coveredByRef={layer3Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-8 sm:space-y-12 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            <SectionHeader
              indexLabel={`01 — ${t('howItWorks.stepsSection.badge').toUpperCase()}`}
              title={t('howItWorks.stepsSection.title')}
              subtitle={t('howItWorks.stepsSection.subtitle')}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Sticky Simulator Blueprint */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <ScoringSimulatorPanel
                  activeStage={activeStage}
                  onSelectStage={setActiveStage}
                  totalQuestions={totalQuestions}
                  dimensionCounts={dimensionCounts}
                  simDict={simDict}
                />
              </div>

              {/* Right Scrolling Narrative Stages */}
              <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                {steps.map((st, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <motion.article
                      key={idx}
                      onViewportEnter={() => {
                        if (Date.now() >= programmaticScrollUntilRef.current) {
                          setActiveStage(idx);
                        }
                      }}
                      viewport={{ amount: 0.55 }}
                      onClick={() => setActiveStage(idx)}
                      className={`py-6 sm:py-8 px-2 sm:px-4 transition-colors cursor-pointer ${
                        isActive ? 'bg-[#6D2E46]/[0.03] dark:bg-[#6D2E46]/[0.08]' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-2xl sm:text-3xl font-black tabular-nums shrink-0 transition-opacity ${
                            isActive ? st.accent.num : 'text-[var(--text-secondary)] opacity-45'
                          }`}
                        >
                          {st.number}
                        </span>

                        <div className="space-y-3 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                              {st.title}
                            </h3>
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold border ${st.accent.chip}`}
                            >
                              {st.badge}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {st.desc}
                          </p>

                          <ul className="space-y-2 pt-1">
                            {st.details.map((d, dIdx) => (
                              <li
                                key={dIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${st.accent.bar}`}
                                />
                                <span className="leading-relaxed">{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 3 (z-30): PAIRED COMPARISON GUIDE (DO vs AVOID)
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer3Ref}
        zIndex={30}
        coveredByRef={layer4Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div className="relative flex-1 flex flex-col">
          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-8 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            <SectionHeader
              indexLabel={`02 — ${t('howItWorks.tipsSection.badge').toUpperCase()}`}
              title={t('howItWorks.tipsSection.title')}
              subtitle={t('howItWorks.tipsSection.subtitle')}
            />

            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-sm">
              {/* Column Header Row */}
              <div className="hidden md:grid grid-cols-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/55">
                <div className="px-6 py-4 flex items-center gap-2.5 border-r border-[var(--border-subtle)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-[#4FA89B]" />
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {t('howItWorks.tipsSection.doTitle')}
                  </span>
                </div>
                <div className="px-6 py-4 flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32]" />
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {t('howItWorks.tipsSection.dontTitle')}
                  </span>
                </div>
              </div>

              {/* Paired Rows */}
              <div className="divide-y divide-[var(--border-subtle)]">
                {pairedTips.map((pair, idx) => (
                  <motion.div
                    key={idx}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]"
                  >
                    <div className="p-5 sm:p-6 flex items-start gap-3.5">
                      <span className="w-6 h-6 rounded-lg bg-emerald-500/12 dark:bg-[#4FA89B]/15 text-emerald-700 dark:text-[#4FA89B] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div className="space-y-1">
                        <span className="md:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-[#4FA89B]">
                          {simDict.pairedDoLabel || 'Do'}
                        </span>
                        <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                          {pair.doText}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex items-start gap-3.5 bg-[var(--bg-surface-muted)]/20">
                      <span className="w-6 h-6 rounded-lg bg-[#C85A32]/14 text-rose-700 dark:text-[#C85A32] flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5" />
                      </span>
                      <div className="space-y-1">
                        <span className="md:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-[#C85A32]">
                          {simDict.pairedDontLabel || 'Avoid'}
                        </span>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {pair.dontText}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 4 (z-40): STICKY-HEADER 2-COLUMN EDITORIAL FAQ
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer4Ref}
        zIndex={40}
        coveredByRef={layer5Ref}
        className="bg-[var(--bg-surface)]"
      >
        <div className="relative flex-1 flex flex-col">
          <div
            className={`${EDITORIAL_FRAME_CLASS} ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Sticky Header */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                <SectionHeader
                  indexLabel={`03 — ${t('howItWorks.faqSection.badge').toUpperCase()}`}
                  title={t('howItWorks.faqSection.title')}
                  subtitle={t('howItWorks.faqSection.subtitle')}
                />
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
                  <span>{(simDict.faqCountLabel || '{count} Questions').replace(/\{count\}/g, String(faqs.length))}</span>
                </div>
              </div>

              {/* Right Hairline-Separated Accordion */}
              <div className="lg:col-span-8 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const numLabel = String(idx + 1).padStart(2, '0');
                  return (
                    <div key={idx} className="py-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-4 sm:py-5 text-left flex items-start justify-between gap-4 group cursor-pointer"
                      >
                        <div className="flex items-start gap-3.5 sm:gap-5">
                          <span className="font-mono text-xs font-bold text-[#6D2E46] dark:text-[#D8A1B4] tabular-nums mt-1">
                            {numLabel}
                          </span>
                          <span className="font-bold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[#6D2E46] dark:group-hover:text-[#D8A1B4] transition-colors leading-snug">
                            {faq.q}
                          </span>
                        </div>
                        <span className="p-1.5 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] shrink-0 mt-0.5">
                          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pl-8 sm:pl-10 pb-5 pr-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 5 (z-50): FINAL CTA CURTAIN SHEET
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
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#241A21] via-[#31212B] to-[#1D2B2C] dark:from-[#1F1A22] dark:via-[#2C1F28] dark:to-[#1B2627] text-[#E6E1E8] border border-[#D8A1B4]/20 px-5 py-10 sm:px-12 sm:py-16 text-center shadow-xl"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />
            <div
              aria-hidden="true"
              style={{ animationDuration: '9.5s' }}
              className="hidden sm:block absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#2E6F73]/20 blur-3xl pointer-events-none editorial-float-slow"
            />
            <div
              aria-hidden="true"
              style={{ animationDuration: '11s', animationDelay: '1s' }}
              className="hidden sm:block absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#6D2E46]/20 blur-3xl pointer-events-none editorial-float-slow"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#D8A1B4]">
                <Layers className="w-3.5 h-3.5" />
                <span>{t('howItWorks.banner.badge')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#E6E1E8] leading-tight">
                {t('howItWorks.bottomCta.title')}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('howItWorks.bottomCta.subtitle', { total: totalQuestions })}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-[#FAF7F0] bg-gradient-to-r from-[#6D2E46] to-[#2E6F73] hover:from-[#592338] hover:to-[#255B5E] shadow-lg shadow-[#6D2E46]/30 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8A1B4]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t('howItWorks.bottomCta.button', { total: totalQuestions })}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </EditorialCurtainSection>
    </div>
  );
}
