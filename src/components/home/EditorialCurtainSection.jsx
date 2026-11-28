import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import useMediaQuery from '../../hooks/useMediaQuery.js';

const EditorialCurtainSection = React.forwardRef(function EditorialCurtainSection(
  {
    id,
    zIndex = 10,
    isFirst = false,
    isLast = false,
    coveredByRef,
    className = '',
    children
  },
  forwardedRef
) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState(64);
  const [minSheetHeight, setMinSheetHeight] = useState(0);
  const enableRecede = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (min-width: 1024px)',
    shouldReduceMotion || isLast || !coveredByRef
  );

  const setRefs = useCallback(
    (node) => {
      sectionRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  // Measure section height vs viewport height and enforce a comfortable scroll runway
  useEffect(() => {
    if (shouldReduceMotion || isLast) {
      setMinSheetHeight(0);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el) return undefined;

    const HEADER_OFFSET = 64;

    const updateLayout = () => {
      const vh = window.innerHeight || 800;
      const isDesktop = window.innerWidth >= 768;
      const runwayExtra = isDesktop
        ? Math.round(Math.min(240, Math.max(150, vh * 0.22)))
        : Math.round(Math.min(110, Math.max(72, vh * 0.10)));

      const targetMinHeight = Math.max(0, vh - HEADER_OFFSET + runwayExtra);
      setMinSheetHeight((prev) => (Math.abs(prev - targetMinHeight) > 1 ? targetMinHeight : prev));

      const rectHeight = el.getBoundingClientRect().height;
      const effectiveHeight = Math.max(rectHeight, targetMinHeight);
      const nextTop = Math.round(Math.min(HEADER_OFFSET, vh - effectiveHeight));
      setStickyTop((prev) => (Math.abs(prev - nextTop) > 1 ? nextTop : prev));
    };

    updateLayout();

    const observer = new ResizeObserver(updateLayout);
    observer.observe(el);
    window.addEventListener('resize', updateLayout, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
    };
  }, [shouldReduceMotion, isLast]);

  const { scrollYProgress } = useScroll({
    target: coveredByRef || sectionRef,
    offset: ['start end', 'start start']
  });

  // Delay recede until the next layer has cleared the bottom runway buffer
  const scale = useTransform(scrollYProgress, [0.18, 0.95], [1, 0.986]);
  const opacity = useTransform(scrollYProgress, [0.28, 0.95], [1, 0.88]);

  const sheetSurfaceClasses = isFirst
    ? ''
    : 'rounded-t-[28px] sm:rounded-t-[36px] border-t border-[var(--border-subtle)] shadow-[0_-18px_48px_-18px_rgba(40,36,58,0.13)] dark:shadow-[0_-20px_54px_-18px_rgba(0,0,0,0.62)]';

  const useSticky = !shouldReduceMotion && !isLast;

  return (
    <section
      ref={setRefs}
      id={id}
      style={{
        zIndex,
        ...(useSticky
          ? {
              top: `${stickyTop}px`,
              ...(minSheetHeight > 0 ? { minHeight: `${minSheetHeight}px` } : {})
            }
          : {})
      }}
      className={`${useSticky ? 'sticky' : 'relative'} flex flex-col overflow-x-clip ${sheetSurfaceClasses} ${className}`}
    >
      <motion.div
        style={enableRecede ? { scale, opacity } : undefined}
        className={`flex-1 flex flex-col ${enableRecede ? 'origin-top will-change-transform' : ''}`}
      >
        {children}
      </motion.div>
    </section>
  );
});

export default EditorialCurtainSection;
