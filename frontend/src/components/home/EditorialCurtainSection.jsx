import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import useMediaQuery from '../../hooks/useMediaQuery.js';

function CurtainRecedeMotion({ targetRef, children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'start start']
  });

  const scale = useTransform(scrollYProgress, [0.18, 0.95], [1, 0.986]);
  const opacity = useTransform(scrollYProgress, [0.28, 0.95], [1, 0.88]);

  return (
    <motion.div
      style={{ scale, opacity }}
      className="flex-1 flex flex-col origin-top will-change-transform"
    >
      {children}
    </motion.div>
  );
}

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
        ? Math.round(Math.min(180, Math.max(110, vh * 0.16)))
        : Math.round(Math.min(84, Math.max(56, vh * 0.08)));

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
      {enableRecede && coveredByRef ? (
        <CurtainRecedeMotion targetRef={coveredByRef}>
          {children}
        </CurtainRecedeMotion>
      ) : (
        <div className="flex-1 flex flex-col">{children}</div>
      )}
    </section>
  );
});

export default EditorialCurtainSection;
