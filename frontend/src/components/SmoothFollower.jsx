import { useEffect, useRef, useState } from 'react';

export default function SmoothFollower({ isDark = false }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const dot = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  const frameRef = useRef(null);
  const hasMoved = useRef(false);

  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || reduceMotion) {
      setIsEnabled(false);
      return undefined;
    }

    setIsEnabled(true);

    const DOT_SMOOTHNESS = 0.2;
    const RING_SMOOTHNESS = 0.1;
    const SETTLE_THRESHOLD = 0.05;
    const interactiveSelector = 'a, button, img, input, textarea, select, [role="button"], [role="tab"]';

    const applyPositions = () => {
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const animate = () => {
      const dxDot = mouse.current.x - dot.current.x;
      const dyDot = mouse.current.y - dot.current.y;
      const dxRing = mouse.current.x - ring.current.x;
      const dyRing = mouse.current.y - ring.current.y;

      dot.current.x += dxDot * DOT_SMOOTHNESS;
      dot.current.y += dyDot * DOT_SMOOTHNESS;
      ring.current.x += dxRing * RING_SMOOTHNESS;
      ring.current.y += dyRing * RING_SMOOTHNESS;

      const settled =
        Math.abs(dxDot) < SETTLE_THRESHOLD &&
        Math.abs(dyDot) < SETTLE_THRESHOLD &&
        Math.abs(dxRing) < SETTLE_THRESHOLD &&
        Math.abs(dyRing) < SETTLE_THRESHOLD;

      if (settled) {
        dot.current.x = mouse.current.x;
        dot.current.y = mouse.current.y;
        ring.current.x = mouse.current.x;
        ring.current.y = mouse.current.y;
        applyPositions();
        frameRef.current = null;
        return;
      }

      applyPositions();
      frameRef.current = requestAnimationFrame(animate);
    };

    const scheduleFrame = () => {
      if (frameRef.current === null && !document.hidden && hasMoved.current) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (!hasMoved.current) {
        hasMoved.current = true;
        dot.current = { ...mouse.current };
        ring.current = { ...mouse.current };
        applyPositions();
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
        return;
      }

      scheduleFrame();
    };

    const setRingHover = (hovering) => {
      const el = ringRef.current;
      if (!el) return;
      el.classList.toggle('w-8', hovering);
      el.classList.toggle('h-8', hovering);
      el.classList.toggle('w-5', !hovering);
      el.classList.toggle('h-5', !hovering);
    };

    const handlePointerOver = (e) => {
      if (e.target.closest?.(interactiveSelector)) {
        setRingHover(true);
      }
    };

    const handlePointerOut = (e) => {
      const currentElement = e.target.closest?.(interactiveSelector);
      const nextElement = e.relatedTarget?.closest?.(interactiveSelector);
      if (currentElement && currentElement !== nextElement) {
        setRingHover(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      } else if (!document.hidden) {
        scheduleFrame();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <div className={`${isDark ? 'dark ' : ''}pointer-events-none fixed inset-0 z-[9999]`} aria-hidden="true">
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full
                   bg-[#28243A] dark:bg-[#E6E1E8] opacity-0"
        style={{
          transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-5 h-5 rounded-full border
          border-[#6D2E46]/75 dark:border-[#D8A1B4]/85 opacity-0
          transition-[width,height] duration-300 ease-out"
        style={{
          transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
