import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const MAX_ACTIVE_RIPPLES = 6;
const RIPPLE_LIFETIME_MS = 1080;

const DROPLET_TONE_CLASSES = [
  'psychora-water-droplet',
  'psychora-water-droplet psychora-water-droplet--champagne',
  'psychora-water-droplet',
  'psychora-water-droplet psychora-water-droplet--muted-orange'
];

function createOrganicDroplets() {
  const count = 5 + Math.floor(Math.random() * 3); // 5 to 7 organic droplets
  const baseRotation = Math.random() * Math.PI * 2;
  const droplets = [];

  for (let i = 0; i < count; i += 1) {
    const angle = baseRotation + (i * (Math.PI * 2)) / count + (Math.random() - 0.5) * 0.56;
    const distance = 16 + Math.random() * 22;
    const size = 2 + Math.random() * 2.1;
    const dx = Math.round(Math.cos(angle) * distance * 10) / 10;
    const dy = Math.round(Math.sin(angle) * distance * 10) / 10;
    const rotDeg = Math.round((angle * 180) / Math.PI + 45);
    const delay = Math.round(Math.random() * 85);
    const duration = Math.round(520 + Math.random() * 220);
    const peakOpacity = (0.40 + Math.random() * 0.18).toFixed(2);
    const toneClass = DROPLET_TONE_CLASSES[i % DROPLET_TONE_CLASSES.length];

    droplets.push({
      id: i,
      dx,
      dy,
      size,
      rotDeg,
      delay,
      duration,
      peakOpacity,
      toneClass
    });
  }

  return droplets;
}

export default function WaterRippleOverlay({ isDark = false }) {
  const shouldReduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef(new Map());

  useEffect(() => {
    const timersMap = timersRef.current;

    if (shouldReduceMotion) {
      setRipples([]);
      timersMap.forEach((timerId) => clearTimeout(timerId));
      timersMap.clear();
      return undefined;
    }

    const handlePointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      if (e.clientX === 0 && e.clientY === 0 && !e.pointerType) return;

      const x = e.clientX;
      const y = e.clientY;
      const id = ++nextIdRef.current;

      const primarySize = 68 + Math.round(Math.random() * 16);
      const innerSize = Math.round(primarySize * (0.62 + Math.random() * 0.08));
      const outerSize = Math.round(primarySize * (1.22 + Math.random() * 0.12));
      const baseRot = Math.round(Math.random() * 180);

      const nextRipple = {
        id,
        x,
        y,
        waves: [
          {
            key: 'primary',
            className: 'psychora-water-ring',
            size: primarySize,
            delay: 0,
            duration: 740 + Math.round(Math.random() * 90),
            aspect: (0.91 + Math.random() * 0.07).toFixed(2),
            rot: baseRot,
            peak: (0.36 + Math.random() * 0.08).toFixed(2)
          },
          {
            key: 'inner',
            className: 'psychora-water-ring psychora-water-ring--inner',
            size: innerSize,
            delay: 95 + Math.round(Math.random() * 35),
            duration: 780 + Math.round(Math.random() * 90),
            aspect: (0.92 + Math.random() * 0.06).toFixed(2),
            rot: (baseRot + 34) % 180,
            peak: (0.26 + Math.random() * 0.06).toFixed(2)
          },
          {
            key: 'outer',
            className: 'psychora-water-ring psychora-water-ring--outer',
            size: outerSize,
            delay: 45 + Math.round(Math.random() * 25),
            duration: 860 + Math.round(Math.random() * 90),
            aspect: (0.90 + Math.random() * 0.08).toFixed(2),
            rot: (baseRot + 68) % 180,
            peak: (0.18 + Math.random() * 0.06).toFixed(2)
          }
        ],
        droplets: createOrganicDroplets()
      };

      setRipples((prev) => {
        const trimmed = prev.length >= MAX_ACTIVE_RIPPLES ? prev.slice(-(MAX_ACTIVE_RIPPLES - 1)) : prev;
        return [...trimmed, nextRipple];
      });

      const timerId = setTimeout(() => {
        timersMap.delete(id);
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, RIPPLE_LIFETIME_MS);

      timersMap.set(id, timerId);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      timersMap.forEach((timerId) => clearTimeout(timerId));
      timersMap.clear();
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || ripples.length === 0) {
    return null;
  }

  return (
    <div
      className={`${isDark ? 'dark ' : ''}pointer-events-none fixed inset-0 z-[9998] overflow-hidden`}
      aria-hidden="true"
    >
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          className="absolute pointer-events-none"
        >
          {/* Subtle central meniscus sheen */}
          <span className="psychora-water-core" />

          {/* Multi-wave organic water ripples */}
          {ripple.waves.map((wave) => (
            <span
              key={wave.key}
              className={wave.className}
              style={{
                width: `${wave.size}px`,
                height: `${wave.size}px`,
                '--ring-dur': `${wave.duration}ms`,
                '--ring-delay': `${wave.delay}ms`,
                '--ring-aspect': wave.aspect,
                '--ring-rot': `${wave.rot}deg`,
                '--ring-peak': wave.peak
              }}
            />
          ))}

          {/* Varied organic splash droplets */}
          {ripple.droplets.map((drop) => (
            <span
              key={drop.id}
              className={drop.toneClass}
              style={{
                width: `${drop.size}px`,
                height: `${drop.size * 1.18}px`,
                '--drop-x': `${drop.dx}px`,
                '--drop-y': `${drop.dy}px`,
                '--drop-rot': `${drop.rotDeg}deg`,
                '--drop-delay': `${drop.delay}ms`,
                '--drop-dur': `${drop.duration}ms`,
                '--drop-peak': drop.peakOpacity
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
