import React, { useEffect, useRef } from 'react';
import { AlertCircle, AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  isDanger = false,
  onConfirm,
  onCancel
}) {
  const { t } = useLanguage();
  const cancelBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCancelRef = useRef(onCancel);
  onCancelRef.current = onCancel;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCancelRef.current?.();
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

  if (!isOpen) return null;

  const resolvedConfirmLabel = confirmLabel ?? t('confirmDialog.defaultConfirm');
  const resolvedCancelLabel = cancelLabel ?? t('confirmDialog.defaultCancel');

  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161318]/60 backdrop-blur-xs animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[var(--bg-surface)] rounded-2xl shadow-xl border border-[var(--border-subtle)] overflow-hidden transform transition-all animate-scaleUp"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
      >
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isDanger
                  ? 'bg-[#C85A32]/15 text-[#C85A32]'
                  : 'bg-[#6D2E46]/12 dark:bg-[#6D2E46]/25 text-[#6D2E46] dark:text-[#D8A1B4]'
              }`}
            >
              {isDanger ? <AlertTriangle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            </div>

            <div className="flex-1">
              <h3 id="confirm-dialog-title" className="text-base font-bold text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                {message}
              </p>
            </div>

            <button
              type="button"
              onClick={onCancel}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-1 rounded-lg cursor-pointer"
              aria-label={t('confirmDialog.closeAria')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <button
              ref={cancelBtnRef}
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer"
            >
              {resolvedCancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className={`px-4 py-2 rounded-xl text-sm font-semibold text-[#FAF7F0] shadow-sm transition-all cursor-pointer ${
                isDanger
                  ? 'bg-[#C85A32] hover:bg-[#B04B27]'
                  : 'bg-[#6D2E46] hover:bg-[#592338]'
              }`}
            >
              {resolvedConfirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
