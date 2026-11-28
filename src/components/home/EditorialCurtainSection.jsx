import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export default function EditorialCurtainSection({
  id,
  zIndex = 10,
  isFirst = false,
  isLast = false,
  className = '',
  children
}) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState(64);
  const [enableRecede, setEnableRecede] = useState(false);

  // Measure section height vs viewport height so tall sections never clip before next curtain overlaps
  useEffect(() => {
    if (shouldReduceMotion || isLast) return undefined;

    const el = sectionRef.current;
    if (!el) return undefined;

    const HEADER_OFFSET = 64; // Matches h-16 sticky navbar

    const updateStickyTop = () => {
      const vh = window.innerHeight || 800;
      const height = el.getBoundingClientRect().height;
      const nextTop = Math.round(Math.min(HEADER_OFFSET, vh - height));
      setStickyTop((prev) => (Math.abs(prev - nextTop) > 1 ? nextTop : prev));
    };

    updateStickyTop();

    const observer = new ResizeObserver(updateStickyTop);
    observer.observe(el);
    window.addEventListener('resize', updateStickyTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateStickyTop);
    };
  }, [shouldReduceMotion, isLast]);

  // Subtle recede scale/opacity only on desktop fine-pointer devices when not reduced motion
  useEffect(() => {
    if (shouldReduceMotion || isLast) {
      setEnableRecede(false);
      return undefined;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const update = () => setEnableRecede(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [shouldReduceMotion, isLast]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['end end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const sheetSurfaceClasses = isFirst
    ? ''
    : 'rounded-t-[28px] sm:rounded-t-[36px] border-t border-[var(--border-subtle)] shadow-[0_-18px_48px_-18px_rgba(40,36,58,0.13)] dark:shadow-[0_-20px_54px_-18px_rgba(0,0,0,0.62)]';

  const useSticky = !shouldReduceMotion && !isLast;

  return (
    <section
      ref={sectionRef}
      id={id}
      style={{
        zIndex,
        ...(useSticky ? { top: `${stickyTop}px` } : {})
      }}
      className={`${useSticky ? 'sticky' : 'relative'} overflow-x-clip ${sheetSurfaceClasses} ${className}`}
    >
      <motion.div
        style={enableRecede ? { scale, opacity } : undefined}
        className={enableRecede ? 'origin-top will-change-transform' : undefined}
      >
        {children}
      </motion.div>
    </section>
  );
}
