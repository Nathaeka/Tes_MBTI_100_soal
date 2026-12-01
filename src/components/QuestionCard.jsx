import React, { useEffect } from 'react';
import { HelpCircle, ChevronLeft, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Sangat tidak sesuai' },
  { value: 2, label: 'Tidak sesuai' },
  { value: 3, label: 'Tergantung situasi' },
  { value: 4, label: 'Sesuai' },
  { value: 5, label: 'Sangat sesuai' }
];

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelectOption,
  onPrev,
  hasPrev
}) {
  const { t, dict, getQuestionText } = useLanguage();
  const statementText = getQuestionText(question);
  const likertOptions = dict.quiz.questionCard.likertOptions || LIKERT_OPTIONS;

  // Keyboard shortcut listener for Likert options (keys 1-5)
  useEffect(() => {
    function handleKeyDown(e) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      const num = Number(e.key);
      if (Number.isInteger(num) && num >= 1 && num <= 5 && statementText) {
        e.preventDefault();
        onSelectOption(num);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [statementText, onSelectOption]);

  if (!question || !statementText) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-rose-200 dark:border-rose-900/70 p-8 text-center space-y-3 shadow-sm">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          {t('quiz.questionCard.missingTitle')}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {t('quiz.questionCard.missingDescBefore')}{' '}
          <span className="font-mono font-semibold">{question?.id || '—'}</span>.{' '}
          {t('quiz.questionCard.missingDescAfter')}
        </p>
      </div>
    );
  }

  const numericSelected =
    typeof selectedAnswer === 'number' && selectedAnswer >= 1 && selectedAnswer <= 5
      ? selectedAnswer
      : null;

  const selectedOptionMeta = likertOptions.find((opt) => opt.value === numericSelected);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 md:p-9 transition-all">
      {/* Category & Navigation Header */}
      <div className="flex items-center justify-between mb-5 gap-2">
        <div className="flex items-center gap-2">
          {hasPrev && (
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs cursor-pointer"
              title={t('quiz.questionCard.prevTitle')}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t('quiz.questionCard.prevLabel')}</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/80">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            {t('quiz.questionCard.badge')}
          </span>
        </div>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 hidden sm:inline">
          {t('quiz.questionCard.promptHint')}
        </span>
      </div>

      {/* Statement Text */}
      <div className="mb-7">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug tracking-tight">
          {statementText}
        </h2>
      </div>

      {/* 5-Point Likert Scale Options */}
      <div className="space-y-2.5" role="radiogroup" aria-label={statementText}>
        {likertOptions.map((option) => {
          const isSelected = numericSelected === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectOption(option.value)}
              className={`group w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 sm:gap-4 outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-900 cursor-pointer ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 ring-2 ring-indigo-500 shadow-md shadow-indigo-100/50 dark:shadow-indigo-950/50 scale-[1.01]'
                  : 'bg-white dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:border-indigo-300 dark:hover:border-indigo-600 text-slate-800 dark:text-slate-200'
              }`}
            >
              {/* Number 1-5 Badge */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm font-mono transition-all duration-200 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-300 dark:shadow-indigo-900 scale-105'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/70 group-hover:text-indigo-700 dark:group-hover:text-indigo-300'
                }`}
              >
                {option.value}
              </div>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm sm:text-base transition-colors duration-200 ${
                    isSelected
                      ? 'text-indigo-950 dark:text-indigo-100 font-semibold'
                      : 'text-slate-800 dark:text-slate-200 font-medium group-hover:text-slate-900 dark:group-hover:text-white'
                  }`}
                >
                  {option.label}
                </span>
              </div>

              {/* Selected Check Indicator */}
              {isSelected && (
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Answer Status / Modification Notice */}
      {selectedOptionMeta && (
        <div className="mt-4 p-2.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-xs text-indigo-900 dark:text-indigo-200">
          <span className="flex items-center gap-1.5 font-medium">
            <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>
              {t('quiz.questionCard.savedLabel')}{' '}
              <strong className="font-bold">
                {selectedOptionMeta.value} — {selectedOptionMeta.label}
              </strong>
            </span>
          </span>
          <span className="text-slate-500 dark:text-slate-400 text-[11px]">
            {t('quiz.questionCard.changeHint')}
          </span>
        </div>
      )}

      {/* Subtle Hint */}
      <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
        <HelpCircle className="w-3.5 h-3.5" />
        <span>{t('quiz.questionCard.footerHint')}</span>
      </div>
    </div>
  );
}
