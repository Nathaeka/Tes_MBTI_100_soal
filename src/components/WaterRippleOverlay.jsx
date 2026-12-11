import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const MAX_ACTIVE_RIPPLES = 6;
const RIPPLE_LIFETIME_MS = 1080;

const DROPLET_TONE_CLASSES = [
  'psychora-water-droplet',
  'psychora-water-droplet psychora-water-droplet--champagne',
  'psychora-water-droplet',
  'psychora-water-droplet psychora-water-droplet--muted-orange'
];

function appendOrganicDroplets(container) {
  const count = 5 + Math.floor(Math.random() * 3);
  const baseRotation = Math.random() * Math.PI * 2;

  for (let i = 0; i < count; i += 1) {
    const angle = baseRotation + (i * (Math.PI * 2)) / count + (Math.random() - 0.5) * 0.56;
    const distance = 16 + Math.random() * 22;
    const size = 2 + Math.random() * 2.1;
    const dx = Math.round(Math.cos(angle) * distance * 10) / 10;
    const dy = Math.round(Math.sin(angle) * distance * 10) / 10;
    const rotDeg = Math.round((angle * 180) / Math.PI + 45);
    const delay = Math.round(Math.random() * 85);
    const duration = Math.round(520 + Math.random() * 220);
    const peakOpacity = (0.4 + Math.random() * 0.18).toFixed(2);

    const drop = document.createElement('span');
    drop.className = DROPLET_TONE_CLASSES[i % DROPLET_TONE_CLASSES.length];
    drop.style.width = `${size}px`;
    drop.style.height = `${size * 1.18}px`;
    drop.style.setProperty('--drop-x', `${dx}px`);
    drop.style.setProperty('--drop-y', `${dy}px`);
    drop.style.setProperty('--drop-rot', `${rotDeg}deg`);
    drop.style.setProperty('--drop-delay', `${delay}ms`);
    drop.style.setProperty('--drop-dur', `${duration}ms`);
    drop.style.setProperty('--drop-peak', peakOpacity);
    container.appendChild(drop);
  }
}

function createWaveSpan(className, size, delay, duration, aspect, rot, peak) {
  const wave = document.createElement('span');
  wave.className = className;
  wave.style.width = `${size}px`;
  wave.style.height = `${size}px`;
  wave.style.setProperty('--ring-dur', `${duration}ms`);
  wave.style.setProperty('--ring-delay', `${delay}ms`);
  wave.style.setProperty('--ring-aspect', aspect);
  wave.style.setProperty('--ring-rot', `${rot}deg`);
  wave.style.setProperty('--ring-peak', peak);
  return wave;
}

// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
export default function WaterRippleOverlay({ isDark = false }) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const timersRef = useRef(new Map());

  useEffect(() => {
    const timersMap = timersRef.current;
    const container = containerRef.current;

    if (shouldReduceMotion) {
      if (container) container.textContent = '';
      timersMap.forEach((timerId) => clearTimeout(timerId));
      timersMap.clear();
      return undefined;
    }

    const handlePointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      if (e.clientX === 0 && e.clientY === 0 && !e.pointerType) return;
      const root = containerRef.current;
      if (!root) return;

      while (root.childElementCount >= MAX_ACTIVE_RIPPLES) {
        const oldest = root.firstElementChild;
        if (!oldest) break;
        const oldTimer = timersMap.get(oldest);
        if (oldTimer !== undefined) {
          clearTimeout(oldTimer);
          timersMap.delete(oldest);
        }
        oldest.remove();
      }

      const rippleEl = document.createElement('div');
      rippleEl.className = 'absolute pointer-events-none';
      rippleEl.style.left = `${e.clientX}px`;
      rippleEl.style.top = `${e.clientY}px`;

      const core = document.createElement('span');
      core.className = 'psychora-water-core';
      rippleEl.appendChild(core);

      const primarySize = 68 + Math.round(Math.random() * 16);
      const innerSize = Math.round(primarySize * (0.62 + Math.random() * 0.08));
      const outerSize = Math.round(primarySize * (1.22 + Math.random() * 0.12));
      const baseRot = Math.round(Math.random() * 180);

      rippleEl.appendChild(
        createWaveSpan(
          'psychora-water-ring',
          primarySize,
          0,
          740 + Math.round(Math.random() * 90),
          (0.91 + Math.random() * 0.07).toFixed(2),
          baseRot,
          (0.36 + Math.random() * 0.08).toFixed(2)
        )
      );
      rippleEl.appendChild(
        createWaveSpan(
          'psychora-water-ring psychora-water-ring--inner',
          innerSize,
          95 + Math.round(Math.random() * 35),
          780 + Math.round(Math.random() * 90),
          (0.92 + Math.random() * 0.06).toFixed(2),
          (baseRot + 34) % 180,
          (0.26 + Math.random() * 0.06).toFixed(2)
        )
      );
      rippleEl.appendChild(
        createWaveSpan(
          'psychora-water-ring psychora-water-ring--outer',
          outerSize,
          45 + Math.round(Math.random() * 25),
          860 + Math.round(Math.random() * 90),
          (0.9 + Math.random() * 0.08).toFixed(2),
          (baseRot + 68) % 180,
          (0.18 + Math.random() * 0.06).toFixed(2)
        )
      );

      appendOrganicDroplets(rippleEl);
      root.appendChild(rippleEl);

      const timerId = setTimeout(() => {
        timersMap.delete(rippleEl);
        rippleEl.remove();
      }, RIPPLE_LIFETIME_MS);

      timersMap.set(rippleEl, timerId);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      timersMap.forEach((timerId) => clearTimeout(timerId));
      timersMap.clear();
      if (container) container.textContent = '';
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`${isDark ? 'dark ' : ''}pointer-events-none fixed inset-0 z-[9998] overflow-hidden`}
      aria-hidden="true"
    />
  );
}
