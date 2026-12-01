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
    <div className="w-full bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 sticky top-16 z-30 shadow-xs transition-colors">
      <div className="max-w-4xl mx-auto space-y-2">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 sm:gap-3">
            {hasPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                title={t('quiz.progressBar.prevTitle')}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{t('quiz.progressBar.prevLabel')}</span>
              </button>
            )}

            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {t('quiz.progressBar.question')}{' '}
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{currentNumber}</span>{' '}
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                {t('quiz.progressBar.of', { total: totalQuestions })}
              </span>
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t('quiz.progressBar.answered', { count: answeredCount })}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-700 dark:text-slate-200 font-mono text-xs sm:text-sm">
              {progressPercent}%
            </span>
            {onToggleGrid && (
              <button
                type="button"
                onClick={onToggleGrid}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                  isGridOpen
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white'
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
        <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/60">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-300 ease-out shadow-xs"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
