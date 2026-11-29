import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';
import { PERSONALITY_TYPES } from '../../data/personalityTypes.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';

const DIMENSION_AXES = [
  { axis: 'E / I', left: 'E', right: 'I', leftName: 'Ekstrovert', rightName: 'Introvert', colorClass: 'bg-[#6366F1]', dotRingClass: 'border-[#6366F1]', accentText: 'text-[#4F46E5] dark:text-[#C4B5FD]' },
  { axis: 'S / N', left: 'S', right: 'N', leftName: 'Sensorik', rightName: 'Intuisi', colorClass: 'bg-[#8B5CF6]', dotRingClass: 'border-[#8B5CF6]', accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]' },
  { axis: 'T / F', left: 'T', right: 'F', leftName: 'Pemikir', rightName: 'Perasa', colorClass: 'bg-emerald-500 dark:bg-[#6EE7B7]', dotRingClass: 'border-emerald-500 dark:border-[#6EE7B7]', accentText: 'text-emerald-700 dark:text-[#6EE7B7]' },
  { axis: 'J / P', left: 'J', right: 'P', leftName: 'Terencana', rightName: 'Fleksibel', colorClass: 'bg-[#FB7185]', dotRingClass: 'border-[#FB7185]', accentText: 'text-rose-600 dark:text-[#FB7185]' }
];

const SAMPLE_PROFILES = [
  { code: 'ENFP', groupLabel: 'Diplomat · NF', pcts: [72, 32, 36, 38] },
  { code: 'INFJ', groupLabel: 'Diplomat · NF', pcts: [28, 26, 34, 68] },
  { code: 'ISTJ', groupLabel: 'Pengawal · SJ', pcts: [30, 74, 70, 78] }
];

export default function HeroPreviewCard() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const enableDesktopMotion = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    shouldReduceMotion
  );

  // Zero-re-render pointer tracking via MotionValue
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 190, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [4.2, -4.2]);
  const rotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const shiftX = useTransform(smoothX, [0, 1], [-5, 5]);
  const shiftY = useTransform(smoothY, [0, 1], [-3, 3]);
  const glowX = useTransform(smoothX, [0, 1], ['12%', '88%']);
  const glowY = useTransform(smoothY, [0, 1], ['12%', '88%']);
  const pointerSheen = useMotionTemplate`radial-gradient(300px circle at ${glowX} ${glowY}, rgba(139, 92, 246, 0.13), transparent 72%)`;

  const handlePointerMove = (e) => {
    if (!enableDesktopMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const current = SAMPLE_PROFILES[selectedIdx];
  const typeData = PERSONALITY_TYPES[current.code];

  return (
    <div
      className="relative"
      style={enableDesktopMotion ? { perspective: 1100 } : undefined}
    >
      {/* Subtle decorative floating shapes (desktop-only, non-overlapping) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute -top-8 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-[#6366F1]/20 to-[#8B5CF6]/20 dark:from-indigo-500/20 dark:to-violet-500/15 blur-2xl pointer-events-none editorial-float-slow"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: '0.9s', animationDuration: '9.2s' }}
        className="hidden md:block absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-gradient-to-tr from-[#6EE7B7]/20 to-[#6366F1]/12 dark:from-[#6EE7B7]/15 dark:to-indigo-500/15 blur-2xl pointer-events-none editorial-float-slow"
      />

      {/* Non-overlapping decorative accents positioned cleanly outside corners */}
      <div
        aria-hidden="true"
        style={{ animationDuration: '6.2s' }}
        className="hidden xl:flex items-center justify-center absolute -top-4 -right-4 z-20 w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#6366F1] dark:text-[#C4B5FD] shadow-sm pointer-events-none editorial-float-slow"
      >
        <Sparkles className="w-4 h-4" />
      </div>

      <div
        aria-hidden="true"
        style={{ animationDelay: '0.6s', animationDuration: '8.6s' }}
        className="hidden xl:flex items-center justify-center absolute -bottom-3 -left-3 z-20 w-9 h-9 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-emerald-700 dark:text-[#6EE7B7] shadow-sm pointer-events-none editorial-float-slow"
      >
        <Compass className="w-4 h-4" />
      </div>

      {/* Main Interactive Floating Preview Card */}
      <motion.div
        animate={enableDesktopMotion ? { y: [0, -6, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 6.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
      >
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            enableDesktopMotion
              ? { rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: 'preserve-3d' }
              : undefined
          }
          className="relative z-10 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[0_20px_48px_-22px_rgba(40,36,58,0.18)] dark:shadow-[0_22px_54px_-20px_rgba(0,0,0,0.72)] overflow-hidden will-change-transform"
        >
        {/* Subtle Pointer Sheen Overlay */}
        {enableDesktopMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: pointerSheen }}
            className="absolute inset-0 pointer-events-none z-20"
          />
        )}

        {/* Soft Indigo-Violet Gradient Header */}
        <div className="relative z-10 bg-gradient-to-br from-[#6366F1]/10 via-[#8B5CF6]/8 to-[#C4B5FD]/18 dark:from-indigo-500/20 dark:via-violet-500/15 dark:to-[#1D2442] px-4 sm:px-6 pt-4 sm:pt-5 pb-3.5 sm:pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="flex items-center gap-0.5">
                <span className="w-1 h-3 rounded-full bg-[#6366F1]" />
                <span className="w-1 h-4 rounded-full bg-[#8B5CF6]" />
                <span className="w-1 h-2.5 rounded-full bg-emerald-500 dark:bg-[#6EE7B7]" />
                <span className="w-1 h-3.5 rounded-full bg-[#FB7185]" />
              </div>
              <span className="text-[11px] font-semibold tracking-wide text-[#4F46E5] dark:text-[#C4B5FD]">
                Pratinjau Kartu Hasil · 4 Dimensi
              </span>
            </div>

            {/* Interactive Sample Switcher with Sliding Pill */}
            <div
              role="tablist"
              aria-label="Contoh profil MBTI"
              className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]"
            >
              {SAMPLE_PROFILES.map((sample, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={sample.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#FCFBFE]'
                        : 'text-[var(--text-secondary)] hover:text-[#6366F1] dark:hover:text-[#C4B5FD]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="previewProfilePill"
                        transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-[#6366F1] shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{sample.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3.5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -14 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                    {typeData.code}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {current.groupLabel}
                  </span>
                </div>
                <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]">
                  {typeData.name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4 Directional Sliding Dimension Bars */}
        <div className="relative z-10 p-4 sm:p-6 space-y-3.5 sm:space-y-4">
          {DIMENSION_AXES.map((bar, idx) => {
            const leftPct = current.pcts[idx];
            const rightPct = 100 - leftPct;
            const leftDominant = leftPct >= rightPct;
            const fillLeft = leftDominant ? 0 : leftPct;
            const fillWidth = leftDominant ? leftPct : rightPct;
            const barTransition = shouldReduceMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 250, damping: 28 };

            return (
              <div key={bar.axis} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                  <span className={`font-semibold tabular-nums truncate transition-colors duration-200 ${leftDominant ? bar.accentText : 'text-[var(--text-secondary)] opacity-75'}`}>
                    {bar.left} · {bar.leftName} ({leftPct}%)
                  </span>
                  <span className={`font-semibold tabular-nums truncate text-right transition-colors duration-200 ${!leftDominant ? bar.accentText : 'text-[var(--text-secondary)] opacity-75'}`}>
                    {bar.rightName} · {bar.right} ({rightPct}%)
                  </span>
                </div>

                {/* Directional Sliding Spectrum Bar */}
                <div className="relative h-2 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-visible">
                  {/* Center midpoint tick */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-1/2 w-px bg-[var(--border-subtle)] -translate-x-1/2 z-0"
                  />

                  {/* Colored fill anchored to dominant pole (slides smoothly left <-> right) */}
                  <motion.div
                    initial={false}
                    animate={{
                      left: `${fillLeft}%`,
                      width: `${fillWidth}%`
                    }}
                    transition={barTransition}
                    className={`absolute top-0 bottom-0 rounded-full ${bar.colorClass} z-10`}
                  />

                  {/* Sliding indicator marker at the threshold split */}
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ left: `${leftPct}%` }}
                    transition={barTransition}
                    className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--bg-surface)] border-2 ${bar.dotRingClass} shadow-xs z-20`}
                  />
                </div>
              </div>
            );
          })}

          {/* Brief excerpt from existing type data with smooth slide */}
          <div className="pt-2.5 border-t border-[var(--border-subtle)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.code}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2"
              >
                "{typeData.tagline}"
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        </motion.div>
      </motion.div>

      {/* Required Illustration Caption */}
      <p className="mt-3 text-center lg:text-left text-xs text-[var(--text-secondary)]">
        Ilustrasi pratinjau kartu hasil — klik {SAMPLE_PROFILES.map((s) => s.code).join(' / ')} untuk melihat pergeseran spektrum.
      </p>
    </div>
  );
}
