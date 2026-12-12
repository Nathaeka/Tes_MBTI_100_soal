import React, { useEffect, useRef } from 'react';
import { X, Play, CheckCircle2, Eye } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

export default function PersonalityTypeModal({
  type,
  onClose,
  onStartQuiz,
  detailed = false
}) {
  const shouldReduceMotion = useReducedMotion();
  const { t, getPersonalityType, getPersonalityGroup } = useLanguage();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const isOpen = Boolean(type);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  const localizedType = type ? getPersonalityType(type.code) : null;
  const group = localizedType ? getPersonalityGroup(localizedType.category) : null;
  const strengthsList = detailed ? localizedType?.strengths : localizedType?.strengths?.slice(0, 3);

  return (
    <AnimatePresence>
      {localizedType && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28243A]/45 dark:bg-[#161318]/70 backdrop-blur-xs"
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
                  <span className="font-mono text-3xl font-extrabold text-[#6D2E46] dark:text-[#D8A1B4] tabular-nums">
                    {localizedType.code}
                  </span>
                  <h3 id="modal-type-title" className="text-lg font-bold text-[var(--text-primary)]">
                    {localizedType.name}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)] italic">
                  "{localizedType.tagline}"
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t('personalityModal.closeAria')}
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5 overflow-y-auto text-sm text-[var(--text-secondary)] leading-relaxed">
              {detailed && localizedType.overview && localizedType.overview.length > 0 ? (
                <div className="space-y-2.5">
                  {localizedType.overview.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              ) : (
                <p>{localizedType.description}</p>
              )}

              {detailed && localizedType.howOthersSeeYou && (
                <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-3">
                  <Eye className="w-4 h-4 text-[#6D2E46] dark:text-[#D8A1B4] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <span className="font-bold text-[var(--text-primary)] block">
                      {t('personalityModal.howOthersSeeYou')}
                    </span>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {localizedType.howOthersSeeYou}
                    </p>
                  </div>
                </div>
              )}

              {strengthsList && strengthsList.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    {t('personalityModal.strengthsTitle')}
                  </h4>
                  <ul className="space-y-1.5">
                    {strengthsList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#4FA89B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {localizedType.communicationStyle && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    {t('personalityModal.communicationTitle')}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {localizedType.communicationStyle}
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
                {t('personalityModal.closeBtn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartQuiz();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {t('personalityModal.startBtn')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
