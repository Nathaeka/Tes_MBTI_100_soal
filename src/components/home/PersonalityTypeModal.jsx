import React, { useEffect } from 'react';
import { X, Play, CheckCircle2, Eye } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PERSONALITY_GROUPS } from '../../data/personalityTypes.js';

export default function PersonalityTypeModal({
  type,
  onClose,
  onStartQuiz,
  detailed = false
}) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!type) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  const group = type ? (PERSONALITY_GROUPS[type.category] || PERSONALITY_GROUPS.ANALYSTS) : null;
  const strengthsList = detailed ? type?.strengths : type?.strengths?.slice(0, 3);

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28243A]/45 dark:bg-[#101426]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-type-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-secondary)]">
                  <span className={`font-semibold ${group.textColor}`}>{group.name}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-mono text-3xl font-extrabold text-[#6366F1] dark:text-[#C4B5FD] tabular-nums">
                    {type.code}
                  </span>
                  <h3 id="modal-type-title" className="text-lg font-bold text-[var(--text-primary)]">
                    {type.name}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)] italic">
                  "{type.tagline}"
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail tipe kepribadian"
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5 overflow-y-auto text-sm text-[var(--text-secondary)] leading-relaxed">
              {detailed && type.overview && type.overview.length > 0 ? (
                <div className="space-y-2.5">
                  {type.overview.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              ) : (
                <p>{type.description}</p>
              )}

              {detailed && type.howOthersSeeYou && (
                <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-3">
                  <Eye className="w-4 h-4 text-[#6366F1] dark:text-[#C4B5FD] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <span className="font-bold text-[var(--text-primary)] block">
                      Di Mata Orang Sekitar
                    </span>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {type.howOthersSeeYou}
                    </p>
                  </div>
                </div>
              )}

              {strengthsList && strengthsList.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    Kekuatan Utama
                  </h4>
                  <ul className="space-y-1.5">
                    {strengthsList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#6EE7B7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {type.communicationStyle && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    Gaya Komunikasi
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {type.communicationStyle}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartQuiz();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Mulai Tes Sekarang
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
