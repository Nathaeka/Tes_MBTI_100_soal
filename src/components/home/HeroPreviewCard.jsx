/* From Uiverse.io by Fcodingx - https://uiverse.io/Fcodingx/afraid-lionfish-0 */
/* MIT License, Copyright (c) Fcodingx */

import React, { useState, useRef, useEffect, useCallback } from 'react';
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
import useMediaQuery from '../../hooks/useMediaQuery.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const DIMENSION_AXES = [
  { axis: 'E / I', left: 'E', right: 'I', colorClass: 'bg-[#6366F1]', dotRingClass: 'border-[#6366F1]', accentText: 'text-[#4F46E5] dark:text-[#C4B5FD]' },
  { axis: 'S / N', left: 'S', right: 'N', colorClass: 'bg-[#8B5CF6]', dotRingClass: 'border-[#8B5CF6]', accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]' },
  { axis: 'T / F', left: 'T', right: 'F', colorClass: 'bg-emerald-500 dark:bg-[#6EE7B7]', dotRingClass: 'border-emerald-500 dark:border-[#6EE7B7]', accentText: 'text-emerald-700 dark:text-[#6EE7B7]' },
  { axis: 'J / P', left: 'J', right: 'P', colorClass: 'bg-[#FB7185]', dotRingClass: 'border-[#FB7185]', accentText: 'text-rose-600 dark:text-[#FB7185]' }
];

const SAMPLE_PROFILES = [
  { code: 'ENFP', pcts: [72, 32, 36, 38] },
  { code: 'INFJ', pcts: [28, 26, 34, 68] },
  { code: 'ISTJ', pcts: [30, 74, 70, 78] }
];

const CARD_FLOAT_ANIMATE = { y: [0, -5, 0] };
const CARD_FLOAT_TRANSITION = { duration: 6.8, repeat: Infinity, ease: 'easeInOut' };
const POINTER_SPRING_CONFIG = { stiffness: 190, damping: 24, mass: 0.6 };
const PILL_SPRING_TRANSITION = { type: 'spring', stiffness: 420, damping: 30 };
const BAR_SPRING_TRANSITION = { type: 'spring', stiffness: 250, damping: 28 };
const INSTANT_TRANSITION = { duration: 0 };
const PROFILE_SWAP_TRANSITION = { duration: 0.2, ease: [0.16, 1, 0.3, 1] };

export default function HeroPreviewCard() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isTouchExpanded, setIsTouchExpanded] = useState(false);
  const [compactCardHeight, setCompactCardHeight] = useState(null);

  const { t, getPersonalityType } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isDesktopGrid = useMediaQuery('(min-width: 1024px)');
  const enableDesktopMotion = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    shouldReduceMotion
  );

  const isExpanded = isHovered || isFocusedWithin || isTouchExpanded;

  const compactHeaderRef = useRef(null);

  useEffect(() => {
    if (canHover) {
      setIsTouchExpanded(false);
    }
  }, [canHover]);

  // Measure ONLY non-expanding compact card header height via offsetHeight (immune to CSS transforms)
  const updateCompactCardHeight = useCallback(() => {
    if (!isDesktopGrid) {
      setCompactCardHeight(null);
      return;
    }
    const headerEl = compactHeaderRef.current;
    if (!headerEl) return;

    // Backdrop is position:absolute; flow height equals compactHeaderRef.offsetHeight
    const measured = headerEl.offsetHeight;
    if (measured > 0) {
      setCompactCardHeight((prev) => (prev !== measured ? measured : prev));
    }
  }, [isDesktopGrid]);

  useEffect(() => {
    if (!isDesktopGrid) {
      setCompactCardHeight(null);
      return undefined;
    }

    updateCompactCardHeight();

    const headerEl = compactHeaderRef.current;
    if (typeof ResizeObserver !== 'undefined' && headerEl) {
      const observer = new ResizeObserver(updateCompactCardHeight);
      observer.observe(headerEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateCompactCardHeight, { passive: true });
    return () => window.removeEventListener('resize', updateCompactCardHeight);
  }, [isDesktopGrid, updateCompactCardHeight]);

  // Zero-re-render pointer tracking via MotionValue
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, POINTER_SPRING_CONFIG);
  const smoothY = useSpring(pointerY, POINTER_SPRING_CONFIG);

  const rotateX = useTransform(smoothY, [0, 1], [3.6, -3.6]);
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);
  const shiftX = useTransform(smoothX, [0, 1], [-4, 4]);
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

  const handleMouseEnter = () => {
    if (canHover) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
    if (canHover) {
      setIsHovered(false);
    }
  };

  const handleFocusCapture = (e) => {
    try {
      if (e.target && typeof e.target.matches === 'function' && e.target.matches(':focus-visible')) {
        setIsFocusedWithin(true);
      }
    } catch {
      setIsFocusedWithin(true);
    }
  };

  const handleBlurCapture = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocusedWithin(false);
    }
  };

  const handleCardKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsHovered(false);
      setIsFocusedWithin(false);
      setIsTouchExpanded(false);
      if (document.activeElement && e.currentTarget.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      return;
    }

    if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setIsTouchExpanded((prev) => !prev);
    }
  };

  const handleCardClick = (e) => {
    if (canHover) return;
    if (e.target.closest('[role="tab"]')) return;
    setIsTouchExpanded((prev) => !prev);
  };

  const current = SAMPLE_PROFILES[selectedIdx];
  const typeData = getPersonalityType(current.code);
  const topStrength = Array.isArray(typeData.strengths) ? typeData.strengths[0] : '';

  const useDesktopCenterAnchor = isDesktopGrid && compactCardHeight !== null;

  return (
    <div className="relative">
      {/* Compact card slot locks exact resting height so center-origin expansion never shifts Hero layout */}
      <div
        style={useDesktopCenterAnchor ? { height: `${compactCardHeight}px` } : undefined}
        className="relative"
      >
        {/* Center-origin positioning anchor via flex centering (avoids translateY(-50%) subpixel blur) */}
        <div
          className={
            useDesktopCenterAnchor
              ? 'relative lg:absolute lg:inset-x-0 lg:top-0 lg:h-full lg:flex lg:items-center lg:z-30'
              : 'relative'
          }
          style={enableDesktopMotion ? { perspective: 1100 } : undefined}
          onMouseLeave={handleMouseLeave}
          onPointerMove={handlePointerMove}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
          onKeyDown={handleCardKeyDown}
          onClick={handleCardClick}
        >
          <div className="relative w-full">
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

            {/* Layer 1: Subtle idle vertical float (handled cleanly outside tilt & skewX) */}
            <motion.div
              animate={enableDesktopMotion ? CARD_FLOAT_ANIMATE : undefined}
              transition={enableDesktopMotion ? CARD_FLOAT_TRANSITION : undefined}
            >
              {/* Layer 2: 3D Pointer Tilt (kept free of will-change bitmap caching so text stays crisp) */}
              <motion.div
                style={
                  enableDesktopMotion
                    ? { rotateX, rotateY, x: shiftX, y: shiftY }
                    : undefined
                }
              >
                {/* Layer 3: Uiverse skewX(10deg) -> skewX(0deg) shell with separated backdrop layer */}
                <div
                  onMouseEnter={handleMouseEnter}
                  tabIndex={0}
                  role="region"
                  aria-expanded={isExpanded}
                  aria-label={`${typeData.code} - ${typeData.name}`}
                  className={`psychora-uiverse-card ${
                    isExpanded ? 'psychora-uiverse-card--expanded' : ''
                  } ${
                    shouldReduceMotion ? 'psychora-uiverse-card--reduced' : ''
                  } relative z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6366F1]`}
                >
                  {/* Isolated glassmorphism backdrop layer (blur & borders kept off text container) */}
                  <div aria-hidden="true" className="psychora-uiverse-backdrop" />

                  {/* Crisp Foreground Content Surface */}
                  <div className="relative z-10 rounded-2xl overflow-hidden">
                    {/* Subtle Pointer Sheen Overlay */}
                    {enableDesktopMotion && (
                      <motion.div
                        aria-hidden="true"
                        style={{ background: pointerSheen }}
                        className="absolute inset-0 pointer-events-none z-20"
                      />
                    )}

                {/* Compact Normal Surface: Header Bar + Code + Name + Tagline */}
                <div
                  ref={compactHeaderRef}
                  className="relative z-10 bg-gradient-to-br from-[#6366F1]/10 via-[#8B5CF6]/8 to-[#C4B5FD]/18 dark:from-indigo-500/20 dark:via-violet-500/15 dark:to-[#1D2442] px-4 sm:px-6 pt-4 sm:pt-5 pb-4 sm:pb-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div aria-hidden="true" className="flex items-center gap-0.5">
                      <span className="w-1 h-3 rounded-full bg-[#6366F1]" />
                      <span className="w-1 h-4 rounded-full bg-[#8B5CF6]" />
                      <span className="w-1 h-2.5 rounded-full bg-emerald-500 dark:bg-[#6EE7B7]" />
                      <span className="w-1 h-3.5 rounded-full bg-[#FB7185]" />
                    </div>

                    {/* Interactive Sample Switcher with Sliding Pill */}
                    <div
                      role="tablist"
                      aria-label={t('heroPreview.sampleAria')}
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
                            className={`relative px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6366F1] ${
                              active
                                ? 'text-[#FCFBFE]'
                                : 'text-[var(--text-secondary)] hover:text-[#6366F1] dark:hover:text-[#C4B5FD]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="previewProfilePill"
                                transition={shouldReduceMotion ? INSTANT_TRANSITION : PILL_SPRING_TRANSITION}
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
                        transition={shouldReduceMotion ? INSTANT_TRANSITION : PROFILE_SWAP_TRANSITION}
                      >
                        <p className="font-mono text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                          {typeData.code}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]">
                          {typeData.name}
                        </p>
                        <p className="mt-2.5 min-h-[2.5rem] text-xs text-[var(--text-secondary)] leading-relaxed">
                          "{typeData.tagline}"
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Smooth Two-Way Expandable Details (Description, 4 Dimensions, Key Strength) */}
                <div
                  aria-hidden={!isExpanded}
                  className={`psychora-uiverse-expand relative z-10 ${
                    isExpanded ? 'psychora-uiverse-expand--open' : ''
                  }`}
                >
                  <div className="psychora-uiverse-expand__inner">
                    <div className="border-t border-[var(--border-subtle)] p-4 sm:p-5 space-y-3">
                      {/* Concise Personality Description */}
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={current.code}
                          initial={shouldReduceMotion || !isExpanded ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion || !isExpanded ? undefined : { opacity: 0, y: -6 }}
                          transition={shouldReduceMotion || !isExpanded ? INSTANT_TRANSITION : PROFILE_SWAP_TRANSITION}
                          className="text-xs text-[var(--text-secondary)] leading-relaxed"
                        >
                          {typeData.description}
                        </motion.p>
                      </AnimatePresence>

                      {/* 4 Directional Sliding Dimension Bars */}
                      <div className="space-y-2.5">
                        {DIMENSION_AXES.map((bar, idx) => {
                          const leftPct = current.pcts[idx];
                          const rightPct = 100 - leftPct;
                          const leftDominant = leftPct >= rightPct;
                          const fillLeft = leftDominant ? 0 : leftPct;
                          const fillWidth = leftDominant ? leftPct : rightPct;
                          const leftName = t(`heroPreview.poles.${bar.left}`);
                          const rightName = t(`heroPreview.poles.${bar.right}`);
                          const barTransition = shouldReduceMotion ? INSTANT_TRANSITION : BAR_SPRING_TRANSITION;

                          return (
                            <div key={bar.axis} className="space-y-1">
                              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                                <span className={`font-semibold tabular-nums truncate transition-colors duration-200 ${leftDominant ? bar.accentText : 'text-[var(--text-secondary)] opacity-75'}`}>
                                  {bar.left} · {leftName} ({leftPct}%)
                                </span>
                                <span className={`font-semibold tabular-nums truncate text-right transition-colors duration-200 ${!leftDominant ? bar.accentText : 'text-[var(--text-secondary)] opacity-75'}`}>
                                  {rightName} · {bar.right} ({rightPct}%)
                                </span>
                              </div>

                              <div className="relative h-2 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-visible">
                                <span
                                  aria-hidden="true"
                                  className="absolute top-0 bottom-0 left-1/2 w-px bg-[var(--border-subtle)] -translate-x-1/2 z-0"
                                />
                                <motion.div
                                  initial={false}
                                  animate={{
                                    left: `${fillLeft}%`,
                                    width: `${fillWidth}%`
                                  }}
                                  transition={barTransition}
                                  className={`absolute top-0 bottom-0 rounded-full ${bar.colorClass} z-10`}
                                />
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
                      </div>

                      {/* Key Strength Highlight from typeData */}
                      {topStrength && (
                        <div className="rounded-xl bg-[var(--bg-surface-muted)]/75 border border-[var(--border-subtle)] px-3 py-2">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#5B4FE0] dark:text-[#C4B5FD]">
                            {t('personalityModal.strengthsTitle')}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--text-primary)] leading-relaxed">
                            {topStrength}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </div>

      {/* Required Illustration Caption (fades cleanly while expanded on desktop so card never overlaps it) */}
      <p
        className={`mt-3 text-center lg:text-left text-xs text-[var(--text-secondary)] ${
          shouldReduceMotion
            ? ''
            : isExpanded
              ? 'transition-opacity duration-300 ease-out'
              : 'transition-opacity duration-400 delay-150 ease-out'
        } ${
          useDesktopCenterAnchor && isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {t('heroPreview.caption', { codes: SAMPLE_PROFILES.map((s) => s.code).join(' / ') })}
      </p>
    </div>
  );
}
