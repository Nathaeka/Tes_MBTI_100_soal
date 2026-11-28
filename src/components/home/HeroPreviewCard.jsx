import React, { useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';
import { PERSONALITY_TYPES } from '../../data/personalityTypes.js';

const SAMPLE_PROFILES = [
  {
    code: 'ENFP',
    groupLabel: 'Diplomat · NF',
    bars: [
      { axis: 'E / I', left: 'E', right: 'I', leftName: 'Ekstrovert', rightName: 'Introvert', leftPct: 72, colorClass: 'bg-[#6366F1]', accentText: 'text-[#4F46E5] dark:text-[#C4B5FD]' },
      { axis: 'S / N', left: 'S', right: 'N', leftName: 'Sensorik', rightName: 'Intuisi', leftPct: 32, colorClass: 'bg-[#8B5CF6]', accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]' },
      { axis: 'T / F', left: 'T', right: 'F', leftName: 'Pemikir', rightName: 'Perasa', leftPct: 36, colorClass: 'bg-emerald-500 dark:bg-[#6EE7B7]', accentText: 'text-emerald-700 dark:text-[#6EE7B7]' },
      { axis: 'J / P', left: 'J', right: 'P', leftName: 'Terencana', rightName: 'Fleksibel', leftPct: 38, colorClass: 'bg-[#FB7185]', accentText: 'text-rose-600 dark:text-[#FB7185]' }
    ]
  },
  {
    code: 'INFJ',
    groupLabel: 'Diplomat · NF',
    bars: [
      { axis: 'E / I', left: 'E', right: 'I', leftName: 'Ekstrovert', rightName: 'Introvert', leftPct: 28, colorClass: 'bg-[#6366F1]', accentText: 'text-[#4F46E5] dark:text-[#C4B5FD]' },
      { axis: 'S / N', left: 'S', right: 'N', leftName: 'Sensorik', rightName: 'Intuisi', leftPct: 26, colorClass: 'bg-[#8B5CF6]', accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]' },
      { axis: 'T / F', left: 'T', right: 'F', leftName: 'Pemikir', rightName: 'Perasa', leftPct: 34, colorClass: 'bg-emerald-500 dark:bg-[#6EE7B7]', accentText: 'text-emerald-700 dark:text-[#6EE7B7]' },
      { axis: 'J / P', left: 'J', right: 'P', leftName: 'Terencana', rightName: 'Fleksibel', leftPct: 68, colorClass: 'bg-[#FB7185]', accentText: 'text-rose-600 dark:text-[#FB7185]' }
    ]
  },
  {
    code: 'ISTJ',
    groupLabel: 'Pengawal · SJ',
    bars: [
      { axis: 'E / I', left: 'E', right: 'I', leftName: 'Ekstrovert', rightName: 'Introvert', leftPct: 30, colorClass: 'bg-[#6366F1]', accentText: 'text-[#4F46E5] dark:text-[#C4B5FD]' },
      { axis: 'S / N', left: 'S', right: 'N', leftName: 'Sensorik', rightName: 'Intuisi', leftPct: 74, colorClass: 'bg-[#8B5CF6]', accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]' },
      { axis: 'T / F', left: 'T', right: 'F', leftName: 'Pemikir', rightName: 'Perasa', leftPct: 70, colorClass: 'bg-emerald-500 dark:bg-[#6EE7B7]', accentText: 'text-emerald-700 dark:text-[#6EE7B7]' },
      { axis: 'J / P', left: 'J', right: 'P', leftName: 'Terencana', rightName: 'Fleksibel', leftPct: 78, colorClass: 'bg-[#FB7185]', accentText: 'text-rose-600 dark:text-[#FB7185]' }
    ]
  }
];

export default function HeroPreviewCard() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [enableDesktopMotion, setEnableDesktopMotion] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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

  // Zero-re-render pointer tracking via MotionValue
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [2.5, -2.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-2.5, 2.5]);
  const glowX = useTransform(smoothX, [0, 1], ['15%', '85%']);
  const glowY = useTransform(smoothY, [0, 1], ['15%', '85%']);
  const pointerSheen = useMotionTemplate`radial-gradient(280px circle at ${glowX} ${glowY}, rgba(99, 102, 241, 0.09), transparent 70%)`;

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
      style={enableDesktopMotion ? { perspective: 1000 } : undefined}
    >
      {/* Subtle decorative floating shapes & icons (desktop-only, zero text overlap) */}
      <motion.div
        aria-hidden="true"
        animate={enableDesktopMotion ? { y: [0, -10, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 7.4, repeat: Infinity, ease: 'easeInOut' } : undefined}
        className="hidden md:block absolute -top-8 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-[#6366F1]/18 to-[#8B5CF6]/18 dark:from-indigo-500/20 dark:to-violet-500/15 blur-xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={enableDesktopMotion ? { y: [0, 8, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 9.2, repeat: Infinity, ease: 'easeInOut', delay: 0.9 } : undefined}
        className="hidden md:block absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-gradient-to-tr from-[#6EE7B7]/20 to-[#6366F1]/12 dark:from-[#6EE7B7]/15 dark:to-indigo-500/15 blur-xl pointer-events-none"
      />

      {/* Non-overlapping decorative floating icons outside card frame */}
      <motion.div
        aria-hidden="true"
        animate={enableDesktopMotion ? { y: [0, -6, 0], rotate: [0, 4, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 6.2, repeat: Infinity, ease: 'easeInOut' } : undefined}
        className="hidden xl:flex items-center justify-center absolute -top-5 -right-5 z-0 w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#6366F1] dark:text-[#C4B5FD] shadow-sm pointer-events-none"
      >
        <Sparkles className="w-4 h-4" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={enableDesktopMotion ? { y: [0, 6, 0], rotate: [0, -5, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 8.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 } : undefined}
        className="hidden xl:flex items-center justify-center absolute -bottom-4 -right-4 z-0 w-9 h-9 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-emerald-700 dark:text-[#6EE7B7] shadow-sm pointer-events-none"
      >
        <Compass className="w-4 h-4" />
      </motion.div>

      {/* Main Interactive Floating Preview Card */}
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={enableDesktopMotion ? { y: [0, -5, 0] } : undefined}
        transition={enableDesktopMotion ? { duration: 6.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
        style={
          enableDesktopMotion
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="relative z-10 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[0_18px_42px_-22px_rgba(40,36,58,0.16)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] overflow-hidden will-change-transform"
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
        <div className="relative z-10 bg-gradient-to-br from-[#6366F1]/10 via-[#8B5CF6]/8 to-[#C4B5FD]/18 dark:from-indigo-500/20 dark:via-violet-500/15 dark:to-[#1D2442] px-5 sm:px-6 pt-5 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="flex items-center gap-0.5">
                <span className="w-1 h-3 rounded-full bg-[#6366F1]" />
                <span className="w-1 h-4 rounded-full bg-[#8B5CF6]" />
                <span className="w-1 h-2.5 rounded-full bg-emerald-500 dark:bg-[#6EE7B7]" />
                <span className="w-1 h-3.5 rounded-full bg-[#FB7185]" />
              </div>
              <span className="text-[11px] font-semibold tracking-wide text-[#4F46E5] dark:text-[#C4B5FD]">
                Pratinjau Kartu Hasil · 4 Spektrum Dimensi
              </span>
            </div>

            {/* Interactive Sample Switcher with Sliding Pill */}
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]">
              {SAMPLE_PROFILES.map((sample, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={sample.code}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative px-2 py-1 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#FCFBFE]'
                        : 'text-[var(--text-secondary)] hover:text-[#6366F1] dark:hover:text-[#C4B5FD]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="previewProfilePill"
                        transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#6366F1] shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{sample.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3.5 flex items-baseline justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                  {typeData.code}
                </span>
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  {current.groupLabel}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]">
                {typeData.name}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Dimension Bars */}
        <div className="relative z-10 p-5 sm:p-6 space-y-4">
          {current.bars.map((bar) => {
            const rightPct = 100 - bar.leftPct;
            const leftDominant = bar.leftPct >= rightPct;
            return (
              <div key={bar.axis} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold tabular-nums ${leftDominant ? bar.accentText : 'text-[var(--text-secondary)]'}`}>
                    {bar.left} · {bar.leftName} ({bar.leftPct}%)
                  </span>
                  <span className={`font-semibold tabular-nums ${!leftDominant ? bar.accentText : 'text-[var(--text-secondary)]'}`}>
                    {bar.rightName} · {bar.right} ({rightPct}%)
                  </span>
                </div>

                {/* Spectrum Bar */}
                <div className="relative h-2 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${bar.leftPct}%` }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${bar.colorClass}`}
                  />
                  {/* Center midpoint tick */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-1/2 w-px bg-[var(--border-subtle)] -translate-x-1/2"
                  />
                </div>
              </div>
            );
          })}

          {/* Brief excerpt from existing type data */}
          <p className="pt-2.5 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
            "{typeData.tagline}"
          </p>
        </div>
      </motion.div>

      {/* Required Illustration Caption */}
      <p className="mt-3 text-center lg:text-left text-xs text-[var(--text-secondary)]">
        Ilustrasi pratinjau kartu hasil — bukan hasil tes Anda.
      </p>
    </div>
  );
}
