import React from 'react';
import { CheckCircle2, LayoutGrid, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function ProgressBar({
  currentIndex,
  totalQuestions,
  answeredCount,
  onToggleGrid,
  isGridOpen,
  onPrev,
  hasPrev
}) {
  const { t } = useLanguage();
  const currentNumber = currentIndex + 1;
  const progressPercent = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <div className="w-full bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 py-3 sticky top-16 z-30 shadow-xs">
      <div className="max-w-4xl mx-auto space-y-2">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 sm:gap-3">
            {hasPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                title={t('quiz.progressBar.prevTitle')}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{t('quiz.progressBar.prevLabel')}</span>
              </button>
            )}

            <span className="font-semibold text-[var(--text-primary)]">
              {t('quiz.progressBar.question')}{' '}
              <span className="font-bold text-[#6D2E46] dark:text-[#D8A1B4]">{currentNumber}</span>{' '}
              <span className="text-[var(--text-secondary)] font-normal">
                {t('quiz.progressBar.of', { total: totalQuestions })}
              </span>
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[var(--border-subtle)]" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[var(--text-secondary)] text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4FA89B]" />
              <span>{t('quiz.progressBar.answered', { count: answeredCount })}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-bold text-[var(--text-primary)] font-mono text-xs sm:text-sm">
              {progressPercent}%
            </span>
            {onToggleGrid && (
              <button
                type="button"
                onClick={onToggleGrid}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                  isGridOpen
                    ? 'bg-[#6D2E46]/12 dark:bg-[#6D2E46]/25 border-[#6D2E46]/40 dark:border-[#D8A1B4]/45 text-[#6D2E46] dark:text-[#D8A1B4]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                }`}
                title={t('quiz.progressBar.gridTitle')}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">{t('quiz.progressBar.gridLabel')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Capsule Progress Bar */}
        <div className="w-full h-2.5 bg-[var(--bg-surface-muted)] rounded-full overflow-hidden p-0.5 border border-[var(--border-subtle)]">
          <div
            className="h-full bg-gradient-to-r from-[#6D2E46] to-[#2E6F73] rounded-full transition-all duration-300 ease-out shadow-xs"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
