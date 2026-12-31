import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function SectionHeader({
  indexLabel,
  title,
  subtitle,
  action,
  align = 'left'
}) {
  const shouldReduceMotion = useReducedMotion();
  const isCentered = align === 'center';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : containerVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={isCentered ? 'text-center max-w-2xl mx-auto space-y-3' : 'flex flex-col md:flex-row md:items-end justify-between gap-4'}
    >
      <div className={isCentered ? 'space-y-2.5' : 'max-w-2xl space-y-2.5'}>
        <motion.div
          variants={shouldReduceMotion ? undefined : itemVariants}
          className={`flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D2E46] dark:text-[#D8A1B4] tabular-nums">
            {indexLabel}
          </span>
          <motion.span
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-12 origin-left bg-[#D8A1B4] dark:bg-[#D8A1B4]/35"
          />
        </motion.div>

        <motion.h2
          variants={shouldReduceMotion ? undefined : itemVariants}
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] leading-[1.14]"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            variants={shouldReduceMotion ? undefined : itemVariants}
            className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {action && (
        <motion.div
          variants={shouldReduceMotion ? undefined : itemVariants}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}
