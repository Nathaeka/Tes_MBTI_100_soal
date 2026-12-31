import React, { useEffect } from 'react';
import { HelpCircle, ChevronLeft, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Sangat tidak sesuai' },
  { value: 2, label: 'Tidak sesuai' },
  { value: 3, label: 'Netral' },
  { value: 4, label: 'Sesuai' },
  { value: 5, label: 'Sangat sesuai' }
];

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelectOption,
  onPrev,
  hasPrev,
  disableShortcuts = false
}) {
  const { t, dict, getQuestionText } = useLanguage();
  const statementText = getQuestionText(question);
  const likertOptions = dict.quiz.questionCard.likertOptions || LIKERT_OPTIONS;

  // Keyboard shortcut listener for Likert options (keys 1-5)
  useEffect(() => {
    if (disableShortcuts) return undefined;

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
  }, [statementText, onSelectOption, disableShortcuts]);

  if (!question || !statementText) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-[var(--bg-surface)] rounded-2xl border border-[#C85A32]/40 p-8 text-center space-y-3 shadow-sm">
        <AlertCircle className="w-10 h-10 text-[#C85A32] mx-auto" />
        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
          {t('quiz.questionCard.missingTitle')}
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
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
    <div className="w-full max-w-2xl mx-auto bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-sm p-6 sm:p-8 md:p-9 transition-shadow">
      {/* Category & Navigation Header */}
      <div className="flex items-center justify-between mb-5 gap-2">
        <div className="flex items-center gap-2">
          {hasPrev && (
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] transition-colors shadow-2xs cursor-pointer"
              title={t('quiz.questionCard.prevTitle')}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t('quiz.questionCard.prevLabel')}</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#6D2E46]/10 dark:bg-[#6D2E46]/25 text-[#6D2E46] dark:text-[#D8A1B4] border border-[#6D2E46]/25 dark:border-[#D8A1B4]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6D2E46] dark:bg-[#D8A1B4]" />
            {t('quiz.questionCard.badge')}
          </span>
        </div>

        <span className="text-xs font-medium text-[var(--text-secondary)] hidden sm:inline">
          {t('quiz.questionCard.promptHint')}
        </span>
      </div>

      {/* Statement Text */}
      <div className="mb-7">
        <h2 className="font-display text-lg sm:text-xl md:text-[1.45rem] font-bold text-[var(--text-primary)] leading-relaxed max-w-[46ch] [text-wrap:balance]">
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
              className={`group w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 sm:gap-4 outline-none focus-visible:ring-4 focus-visible:ring-[#6D2E46]/25 dark:focus-visible:ring-[#D8A1B4]/25 cursor-pointer ${
                isSelected
                  ? 'border-[#6D2E46] dark:border-[#D8A1B4] bg-[#6D2E46]/[0.07] dark:bg-[#6D2E46]/25 ring-2 ring-[#6D2E46] dark:ring-[#D8A1B4]/70 shadow-md shadow-[#6D2E46]/10 dark:shadow-[#161318]/60 scale-[1.01]'
                  : 'bg-[var(--bg-canvas)]/55 dark:bg-[var(--bg-surface-muted)]/60 border-[var(--border-subtle)] hover:bg-[#6D2E46]/[0.04] dark:hover:bg-[#6D2E46]/15 hover:border-[#6D2E46]/45 dark:hover:border-[#D8A1B4]/45 text-[var(--text-primary)]'
              }`}
            >
              {/* Number 1-5 Badge */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm font-mono transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#6D2E46] text-[#FAF7F0] shadow-sm shadow-[#6D2E46]/25 scale-105'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] group-hover:bg-[#6D2E46]/12 dark:group-hover:bg-[#6D2E46]/30 group-hover:text-[#6D2E46] dark:group-hover:text-[#D8A1B4]'
                }`}
              >
                {option.value}
              </div>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm sm:text-base transition-colors duration-200 ${
                    isSelected
                      ? 'text-[#6D2E46] dark:text-[#FAF7F0] font-semibold'
                      : 'text-[var(--text-primary)] font-medium'
                  }`}
                >
                  {option.label}
                </span>
              </div>

              {/* Selected Check Indicator */}
              {isSelected && (
                <span className="w-6 h-6 rounded-full bg-[#6D2E46] text-[#FAF7F0] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Answer Status / Modification Notice */}
      {selectedOptionMeta && (
        <div className="mt-4 p-2.5 rounded-xl bg-[#6D2E46]/[0.06] dark:bg-[#6D2E46]/20 border border-[#6D2E46]/20 dark:border-[#D8A1B4]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-xs text-[var(--text-primary)]">
          <span className="flex items-center gap-1.5 font-medium">
            <Check className="w-3.5 h-3.5 text-[#6D2E46] dark:text-[#D8A1B4] shrink-0" />
            <span>
              {t('quiz.questionCard.savedLabel')}{' '}
              <strong className="font-bold">
                {selectedOptionMeta.value} — {selectedOptionMeta.label}
              </strong>
            </span>
          </span>
          <span className="text-[var(--text-secondary)] text-[11px]">
            {t('quiz.questionCard.changeHint')}
          </span>
        </div>
      )}

      {/* Subtle Hint */}
      <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
        <HelpCircle className="w-3.5 h-3.5" />
        <span>{t('quiz.questionCard.footerHint')}</span>
      </div>
    </div>
  );
}
