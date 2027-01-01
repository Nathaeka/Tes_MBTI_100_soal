import React from 'react';
import { Sparkles, Scale } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function DimensionBar({ dimensionData }) {
  const { t, getDimensionInfo } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  if (!dimensionData) return null;

  const { axis, info: cachedInfo, poleA, poleB, dominant, isTie } = dimensionData;
  const info = getDimensionInfo(axis) || cachedInfo;

  const isDominantA = !isTie && dominant === poleA.code;
  const isDominantB = !isTie && dominant === poleB.code;

  const hasAverageA = typeof poleA?.average === 'number';
  const hasAverageB = typeof poleB?.average === 'number';
  const hasAverages = hasAverageA && hasAverageB;
  const avgAText = hasAverageA ? poleA.average.toFixed(2) : null;
  const avgBText = hasAverageB ? poleB.average.toFixed(2) : null;

  const axisItemsCount = dimensionData.answeredCount ?? dimensionData.totalVotes ?? 0;

  // Unified editorial palette per axis
  const axisThemes = {
    EI: {
      activeA: 'bg-[#6D2E46]/[0.07] dark:bg-[#6D2E46]/25 border-[#6D2E46]/35 dark:border-[#D8A1B4]/40',
      activeB: 'bg-[#2E6F73]/[0.08] dark:bg-[#2E6F73]/25 border-[#2E6F73]/35 dark:border-[#6FB3B8]/40',
      barA: 'bg-[#6D2E46] dark:bg-[#D8A1B4]',
      barB: 'bg-[#2E6F73] dark:bg-[#6FB3B8]',
      badgeA: 'bg-[#6D2E46] text-[#FAF7F0]',
      badgeB: 'bg-[#2E6F73] text-[#FAF7F0]',
      labelA: 'text-[#6D2E46] dark:text-[#D8A1B4]',
      labelB: 'text-[#2E6F73] dark:text-[#6FB3B8]'
    },
    SN: {
      activeA: 'bg-[#2E6F73]/[0.08] dark:bg-[#2E6F73]/25 border-[#2E6F73]/35 dark:border-[#6FB3B8]/40',
      activeB: 'bg-[#6D2E46]/[0.07] dark:bg-[#6D2E46]/25 border-[#6D2E46]/35 dark:border-[#D8A1B4]/40',
      barA: 'bg-[#2E6F73] dark:bg-[#6FB3B8]',
      barB: 'bg-[#6D2E46] dark:bg-[#D8A1B4]',
      badgeA: 'bg-[#2E6F73] text-[#FAF7F0]',
      badgeB: 'bg-[#6D2E46] text-[#FAF7F0]',
      labelA: 'text-[#2E6F73] dark:text-[#6FB3B8]',
      labelB: 'text-[#6D2E46] dark:text-[#D8A1B4]'
    },
    TF: {
      activeA: 'bg-[#2E6F73]/[0.08] dark:bg-[#2E6F73]/25 border-[#2E6F73]/35 dark:border-[#6FB3B8]/40',
      activeB: 'bg-[#4FA89B]/[0.12] dark:bg-[#4FA89B]/20 border-[#4FA89B]/40',
      barA: 'bg-[#2E6F73] dark:bg-[#6FB3B8]',
      barB: 'bg-[#4FA89B]',
      badgeA: 'bg-[#2E6F73] text-[#FAF7F0]',
      badgeB: 'bg-[#4FA89B] text-[#1F2421]',
      labelA: 'text-[#2E6F73] dark:text-[#6FB3B8]',
      labelB: 'text-[#2E6F73] dark:text-[#4FA89B]'
    },
    JP: {
      activeA: 'bg-[#6D2E46]/[0.07] dark:bg-[#6D2E46]/25 border-[#6D2E46]/35 dark:border-[#D8A1B4]/40',
      activeB: 'bg-[#C85A32]/[0.09] dark:bg-[#C85A32]/20 border-[#C85A32]/40',
      barA: 'bg-[#6D2E46] dark:bg-[#D8A1B4]',
      barB: 'bg-[#C85A32]',
      badgeA: 'bg-[#6D2E46] text-[#FAF7F0]',
      badgeB: 'bg-[#C85A32] text-[#FAF7F0]',
      labelA: 'text-[#6D2E46] dark:text-[#D8A1B4]',
      labelB: 'text-[#C85A32]'
    }
  };

  const theme = axisThemes[axis] || axisThemes.EI;

  return (
    <div className="w-full bg-[var(--bg-canvas)] rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 shadow-sm space-y-4">
      {/* Dimension Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
            {axis}
          </span>
          <h3 className="font-bold text-base sm:text-lg text-[var(--text-primary)]">
            {info?.name || axis}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="text-[var(--text-secondary)]">
            {t('dimensionBar.totalQuestions')}{' '}
            <strong className="font-mono text-[var(--text-primary)]">
              {t('dimensionBar.responses', { count: axisItemsCount })}
            </strong>
          </span>
          {!isTie && dominant ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#6D2E46]/10 dark:bg-[#6D2E46]/25 text-[#6D2E46] dark:text-[#D8A1B4] border border-[#6D2E46]/25 dark:border-[#D8A1B4]/30">
              <Sparkles className="w-3 h-3" />
              {hasAverages
                ? t('dimensionBar.dominantBadgeAvg', {
                    name: isDominantA ? info?.poleA?.indo : info?.poleB?.indo,
                    avg: isDominantA ? avgAText : avgBText
                  })
                : t('dimensionBar.dominantBadge', {
                    name: isDominantA ? info?.poleA?.indo : info?.poleB?.indo,
                    percent: isDominantA ? poleA.percent : poleB.percent
                  })}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#C85A32]/12 text-[#C85A32] border border-[#C85A32]/30">
              <Scale className="w-3 h-3" />
              {t('dimensionBar.tieBadge')}
            </span>
          )}
        </div>
      </div>

      {/* Comparison Progress Bar */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs font-bold font-mono gap-2">
          <span className={isDominantA ? `${theme.labelA} font-extrabold` : 'text-[var(--text-secondary)]'}>
            {poleA.code} • {hasAverages ? `${avgAText}/5` : `${poleA.percent}%`}
            {hasAverages && (
              <span className="ml-1.5 font-medium opacity-75">({poleA.percent}%)</span>
            )}
          </span>
          <span className={isDominantB ? `${theme.labelB} font-extrabold` : 'text-[var(--text-secondary)]'}>
            {hasAverages && (
              <span className="mr-1.5 font-medium opacity-75">({poleB.percent}%)</span>
            )}
            {hasAverages ? `${avgBText}/5` : `${poleB.percent}%`} • {poleB.code}
          </span>
        </div>

        {/* Capsule Bar */}
        <div className="h-3 w-full bg-[var(--bg-surface-muted)] rounded-full overflow-hidden flex p-0.5 border border-[var(--border-subtle)]">
          <motion.div
            initial={shouldReduceMotion ? false : { width: 0 }}
            animate={{ width: `${poleA.percent}%` }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full rounded-l-full ${
              isDominantA ? theme.barA : 'bg-[var(--text-secondary)]/25'
            }`}
          />
          <motion.div
            initial={shouldReduceMotion ? false : { width: 0 }}
            animate={{ width: `${poleB.percent}%` }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full rounded-r-full ${
              isDominantB ? theme.barB : 'bg-[var(--text-secondary)]/25'
            }`}
          />
        </div>
      </div>

      {/* Poles Detailed Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
        {/* Pole A */}
        <div
          className={`p-4 rounded-xl border transition-colors ${
            isDominantA
              ? theme.activeA
              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs ${
                  isDominantA
                    ? theme.badgeA
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                {poleA.code}
              </span>
              <span className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
                {info?.poleA?.indo}
              </span>
              <span className="text-xs text-[var(--text-secondary)] font-normal hidden sm:inline">
                ({info?.poleA?.label})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isDominantA && (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-current/25 ${theme.labelA}`}>
                  {t('dimensionBar.dominantTag')}
                </span>
              )}
              <span className="font-mono font-extrabold text-base sm:text-lg tabular-nums text-[var(--text-primary)]">
                {hasAverages ? `${avgAText}` : `${poleA.percent}%`}
              </span>
            </div>
          </div>

          {hasAverages && (
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
              <span>{t('dimensionBar.avgLabel', { avg: avgAText })}</span>
              {typeof poleA.itemCount === 'number' && (
                <span>{t('dimensionBar.itemCountLabel', { count: poleA.itemCount })}</span>
              )}
            </div>
          )}

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mt-2.5">
            {info?.poleA?.desc}
          </p>
        </div>

        {/* Pole B */}
        <div
          className={`p-4 rounded-xl border transition-colors ${
            isDominantB
              ? theme.activeB
              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs ${
                  isDominantB
                    ? theme.badgeB
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                {poleB.code}
              </span>
              <span className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
                {info?.poleB?.indo}
              </span>
              <span className="text-xs text-[var(--text-secondary)] font-normal hidden sm:inline">
                ({info?.poleB?.label})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isDominantB && (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-current/25 ${theme.labelB}`}>
                  {t('dimensionBar.dominantTag')}
                </span>
              )}
              <span className="font-mono font-extrabold text-base sm:text-lg tabular-nums text-[var(--text-primary)]">
                {hasAverages ? `${avgBText}` : `${poleB.percent}%`}
              </span>
            </div>
          </div>

          {hasAverages && (
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
              <span>{t('dimensionBar.avgLabel', { avg: avgBText })}</span>
              {typeof poleB.itemCount === 'number' && (
                <span>{t('dimensionBar.itemCountLabel', { count: poleB.itemCount })}</span>
              )}
            </div>
          )}

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mt-2.5">
            {info?.poleB?.desc}
          </p>
        </div>
      </div>

      {isTie && (
        <div className="text-xs text-[#C85A32] bg-[#C85A32]/10 px-3.5 py-2.5 rounded-xl border border-[#C85A32]/30 flex items-start gap-2.5">
          <Scale className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {hasAverages
              ? t('dimensionBar.tieNoticeBalanced', {
                  avg: avgAText,
                  poleA: info?.poleA?.indo || poleA.code,
                  poleB: info?.poleB?.indo || poleB.code
                })
              : t('dimensionBar.tieNoticeLegacy')}
          </span>
        </div>
      )}
    </div>
  );
}
