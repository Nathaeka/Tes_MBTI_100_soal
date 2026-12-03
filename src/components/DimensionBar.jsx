import React from 'react';
import { Sparkles, Scale } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function DimensionBar({ dimensionData }) {
  const { t, getDimensionInfo } = useLanguage();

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

  // Axis specific theme accents for visual delight
  const axisThemes = {
    EI: {
      activeA: 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-950 dark:text-indigo-100 ring-1 ring-indigo-300/60 dark:ring-indigo-700/60',
      activeB: 'bg-violet-50/80 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100 ring-1 ring-violet-300/60 dark:ring-violet-700/60',
      barA: 'from-indigo-500 to-indigo-600',
      barB: 'from-violet-500 to-purple-600',
      badgeA: 'bg-indigo-600 text-white',
      badgeB: 'bg-violet-600 text-white'
    },
    SN: {
      activeA: 'bg-violet-50/80 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800 text-violet-950 dark:text-violet-100 ring-1 ring-violet-300/60 dark:ring-violet-700/60',
      activeB: 'bg-purple-50/80 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800 text-purple-950 dark:text-purple-100 ring-1 ring-purple-300/60 dark:ring-purple-700/60',
      barA: 'from-violet-500 to-purple-600',
      barB: 'from-purple-500 to-fuchsia-600',
      badgeA: 'bg-violet-600 text-white',
      badgeB: 'bg-purple-600 text-white'
    },
    TF: {
      activeA: 'bg-blue-50/80 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800 text-blue-950 dark:text-blue-100 ring-1 ring-blue-300/60 dark:ring-blue-700/60',
      activeB: 'bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-300/60 dark:ring-emerald-700/60',
      barA: 'from-blue-500 to-blue-600',
      barB: 'from-emerald-500 to-teal-600',
      badgeA: 'bg-blue-600 text-white',
      badgeB: 'bg-emerald-600 text-white'
    },
    JP: {
      activeA: 'bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-300/60 dark:ring-emerald-700/60',
      activeB: 'bg-amber-50/80 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100 ring-1 ring-amber-300/60 dark:ring-amber-700/60',
      barA: 'from-emerald-500 to-teal-600',
      barB: 'from-amber-500 to-orange-500',
      badgeA: 'bg-emerald-600 text-white',
      badgeB: 'bg-amber-500 text-white'
    }
  };

  const theme = axisThemes[axis] || axisThemes.EI;

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm transition-all hover:shadow-md space-y-4">
      {/* Dimension Header: Name & Responses */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            {axis}
          </span>
          <h3 className="font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100">
            {info?.name || axis}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            {t('dimensionBar.totalQuestions')}{' '}
            <strong className="font-mono text-slate-700 dark:text-slate-200">
              {t('dimensionBar.responses', { count: axisItemsCount })}
            </strong>
          </span>
          {!isTie && dominant ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800">
              <Sparkles className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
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
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <Scale className="w-3 h-3" />
              {t('dimensionBar.tieBadge')}
            </span>
          )}
        </div>
      </div>

      {/* Comparison Progress Bar */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs font-bold font-mono gap-2">
          <span className={isDominantA ? 'text-indigo-700 dark:text-indigo-400 font-extrabold' : 'text-slate-500 dark:text-slate-400'}>
            {poleA.code} • {hasAverages ? `${avgAText}/5` : `${poleA.percent}%`}
            {hasAverages && (
              <span className="ml-1.5 font-medium opacity-75">({poleA.percent}%)</span>
            )}
          </span>
          <span className={isDominantB ? 'text-purple-700 dark:text-purple-400 font-extrabold' : 'text-slate-500 dark:text-slate-400'}>
            {hasAverages && (
              <span className="mr-1.5 font-medium opacity-75">({poleB.percent}%)</span>
            )}
            {hasAverages ? `${avgBText}/5` : `${poleB.percent}%`} • {poleB.code}
          </span>
        </div>

        {/* The Capsule Bar */}
        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex p-0.5 border border-slate-200/70 dark:border-slate-700 shadow-2xs">
          <div
            className={`h-full rounded-l-full transition-all duration-700 ${
              isDominantA
                ? `bg-gradient-to-r ${theme.barA} shadow-xs`
                : 'bg-slate-300 dark:bg-slate-700'
            }`}
            style={{ width: `${poleA.percent}%` }}
          />
          <div
            className={`h-full rounded-r-full transition-all duration-700 ${
              isDominantB
                ? `bg-gradient-to-r ${theme.barB} shadow-xs`
                : 'bg-slate-300 dark:bg-slate-700'
            }`}
            style={{ width: `${poleB.percent}%` }}
          />
        </div>
      </div>

      {/* Poles Full-Width Detailed Cards (No line-clamp, fully readable!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
        {/* Pole A */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            isDominantA
              ? theme.activeA
              : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs ${
                  isDominantA ? theme.badgeA : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {poleA.code}
              </span>
              <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {info?.poleA?.indo}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-normal hidden sm:inline">
                ({info?.poleA?.label})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isDominantA && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/70 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-700">
                  {t('dimensionBar.dominantTag')}
                </span>
              )}
              <span className="font-mono font-extrabold text-base sm:text-lg tabular-nums">
                {hasAverages ? `${avgAText}` : `${poleA.percent}%`}
              </span>
            </div>
          </div>

          {hasAverages && (
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>{t('dimensionBar.avgLabel', { avg: avgAText })}</span>
              {typeof poleA.itemCount === 'number' && (
                <span>{t('dimensionBar.itemCountLabel', { count: poleA.itemCount })}</span>
              )}
            </div>
          )}

          {/* Full description - no line-clamp! */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5">
            {info?.poleA?.desc}
          </p>
        </div>

        {/* Pole B */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            isDominantB
              ? theme.activeB
              : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-xs ${
                  isDominantB ? theme.badgeB : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {poleB.code}
              </span>
              <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {info?.poleB?.indo}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-normal hidden sm:inline">
                ({info?.poleB?.label})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isDominantB && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-900/70 text-violet-800 dark:text-violet-200 border border-violet-200 dark:border-violet-700">
                  {t('dimensionBar.dominantTag')}
                </span>
              )}
              <span className="font-mono font-extrabold text-base sm:text-lg tabular-nums">
                {hasAverages ? `${avgBText}` : `${poleB.percent}%`}
              </span>
            </div>
          </div>

          {hasAverages && (
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>{t('dimensionBar.avgLabel', { avg: avgBText })}</span>
              {typeof poleB.itemCount === 'number' && (
                <span>{t('dimensionBar.itemCountLabel', { count: poleB.itemCount })}</span>
              )}
            </div>
          )}

          {/* Full description - no line-clamp! */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5">
            {info?.poleB?.desc}
          </p>
        </div>
      </div>

      {isTie && (
        <div className="text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/60 px-3.5 py-2.5 rounded-xl border border-amber-200 dark:border-amber-800 flex items-start gap-2.5">
          <Scale className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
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
