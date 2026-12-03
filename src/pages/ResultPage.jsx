import React, { useState, useRef, useEffect } from 'react';
import { PERSONALITY_GROUPS } from '../data/personalityTypes.js';
import DimensionBar from '../components/DimensionBar.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Toast from '../components/Toast.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import {
  Sparkles,
  Share2,
  RotateCcw,
  Home,
  Copy,
  Check,
  Award,
  TrendingUp,
  MessageSquare,
  Briefcase,
  Compass,
  CheckCircle2,
  Download,
  Eye,
  Lightbulb,
  Scale,
  Info
} from 'lucide-react';

export default function ResultPage({
  result,
  onRetakeQuiz,
  onNavigateHome
}) {
  const { language, locale, t, dict, getPersonalityType, getDimensionInfo } = useLanguage();
  const [retakeConfirmOpen, setRetakeConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [copied, setCopied] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!result || !result.type) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {t('result.emptyState.title')}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          {t('result.emptyState.desc')}
        </p>
        <button
          onClick={onNavigateHome}
          className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 cursor-pointer"
        >
          {t('result.emptyState.backBtn')}
        </button>
      </div>
    );
  }

  const totalCount = result.totalCount || 93;
  const answeredCount = result.answeredCount ?? totalCount;
  const isBalancedResult = Boolean(result.hasTie || String(result.type).includes('?'));

  const axisOrder = ['EI', 'SN', 'TF', 'JP'];
  const tiedAxes = axisOrder.filter(
    (axis) => result.dimensions?.[axis]?.isTie || !result.dimensions?.[axis]?.dominant
  );
  const clearAxes = axisOrder.filter(
    (axis) => result.dimensions?.[axis] && !result.dimensions[axis].isTie && result.dimensions[axis].dominant
  );

  // Never force-select a fixed 16-type profile when one or more dimensions are balanced ('?')
  const profile = !isBalancedResult ? getPersonalityType(result.type) : null;
  const groupMeta = profile
    ? PERSONALITY_GROUPS[profile.category] || PERSONALITY_GROUPS.ANALYSTS
    : {
        lightGradient: 'from-amber-50/75 to-indigo-50/50 dark:from-amber-950/30 dark:to-indigo-950/30',
        cardBorder: 'border-amber-200 dark:border-amber-800/70',
        badge: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800',
        textColor: 'text-amber-700 dark:text-amber-300',
        primaryButton: 'bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 dark:shadow-indigo-950/50',
        iconBg: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
      };

  const formatAxisLine = (axis) => {
    const dim = result.dimensions?.[axis];
    if (!dim) return '-';
    const avgA = typeof dim.poleA?.average === 'number' ? dim.poleA.average.toFixed(2) : null;
    const avgB = typeof dim.poleB?.average === 'number' ? dim.poleB.average.toFixed(2) : null;
    if (avgA && avgB) {
      return `${dim.poleA.code} (${avgA}/5) vs ${dim.poleB.code} (${avgB}/5)${dim.isTie ? ' [?]' : ''}`;
    }
    return `${dim.poleA.percent}% ${dim.poleA.code} vs ${dim.poleB.percent}% ${dim.poleB.code}`;
  };

  // Format summary text for sharing or clipboard
  const generateShareText = () => {
    if (isBalancedResult) {
      return t('result.share.balancedText', {
        type: result.type,
        eiLine: formatAxisLine('EI'),
        snLine: formatAxisLine('SN'),
        tfLine: formatAxisLine('TF'),
        jpLine: formatAxisLine('JP'),
        total: totalCount
      });
    }

    const ei = result.dimensions?.EI;
    const sn = result.dimensions?.SN;
    const tf = result.dimensions?.TF;
    const jp = result.dimensions?.JP;

    return t('result.share.text', {
      type: result.type,
      name: profile.name,
      tagline: profile.tagline,
      ePct: ei?.poleA?.percent ?? 0,
      iPct: ei?.poleB?.percent ?? 0,
      sPct: sn?.poleA?.percent ?? 0,
      nPct: sn?.poleB?.percent ?? 0,
      tPct: tf?.poleA?.percent ?? 0,
      fPct: tf?.poleB?.percent ?? 0,
      jPct: jp?.poleA?.percent ?? 0,
      pPct: jp?.poleB?.percent ?? 0,
      total: totalCount
    });
  };

  const handleShare = async () => {
    const shareText = generateShareText();
    const shareTitle = isBalancedResult
      ? t('result.share.balancedTitle', { type: result.type })
      : t('result.share.title', { type: result.type, name: profile.name });

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText
        });
        setToastMessage(t('result.share.openedToast'));
        setToastType('success');
        return;
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard(shareText);
        }
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setToastMessage(t('result.share.copiedToast'));
      setToastType('success');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      setToastMessage(t('result.share.copyFailedToast'));
      setToastType('error');
    });
  };

  // PDF Export Trigger (lazy-loads jsPDF chunk on demand)
  const handleDownloadPdf = async () => {
    try {
      setIsDownloadingPdf(true);
      const { exportMbtiPdf } = await import('../utils/generatePdf.js');
      exportMbtiPdf(result, profile, {
        language,
        locale,
        dict,
        getDimensionInfo
      });
      setToastMessage(t('result.pdf.downloadedToast'));
      setToastType('success');
    } catch (err) {
      console.error('Error generating PDF:', err);
      setToastMessage(t('result.pdf.failedToast'));
      setToastType('error');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const formattedResultDate = new Date(result.calculatedAt || Date.now()).toLocaleDateString(
    locale,
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  const tiedAxesNames = tiedAxes
    .map((axis) => `${getDimensionInfo(axis)?.name || axis} (${axis})`)
    .join(', ');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-10 animate-fadeIn">
      {/* Toast Feedback */}
      <Toast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage('')}
      />

      {/* Header Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>{t('result.header.badge', { total: totalCount })}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('result.header.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {t('result.header.subtitle', { answered: answeredCount, date: formattedResultDate })}
        </p>
      </div>

      {/* Main Hero Result Card */}
      <div className={`bg-gradient-to-br ${groupMeta.lightGradient} via-white dark:via-slate-900 to-white dark:to-slate-900 rounded-2xl border ${groupMeta.cardBorder} shadow-sm p-6 sm:p-10 relative overflow-hidden transition-all`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-xl border ${groupMeta.badge}`}>
                {isBalancedResult
                  ? t('result.tieResult.badge')
                  : profile.groupName || profile.category}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('result.answeredOfTotal', { answered: answeredCount, total: totalCount })}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <h2 className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-slate-800 dark:text-white">
                {result.type}
              </h2>
              <span className={`text-xl sm:text-2xl font-bold ${groupMeta.textColor}`}>
                — {isBalancedResult ? t('result.tieResult.title') : profile.name}
              </span>
            </div>
            <p className="text-sm sm:text-base italic text-slate-600 dark:text-slate-300 max-w-2xl pt-1">
              {isBalancedResult
                ? t('result.tieResult.tagline')
                : `"${profile.tagline}"`}
            </p>
          </div>

          {/* Action Buttons Top: Download PDF, Share, and Copy */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 shadow-2xs hover:shadow-xs active:scale-95 transition-all cursor-pointer"
              title={t('result.buttons.pdfTitle')}
            >
              <Download className={`w-4 h-4 text-indigo-600 dark:text-indigo-400 ${isDownloadingPdf ? 'animate-bounce' : ''}`} />
              <span>{isDownloadingPdf ? t('result.buttons.pdfCreating') : t('result.buttons.pdfDownload')}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className={`flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white ${groupMeta.primaryButton} active:scale-95 transition-all cursor-pointer`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? t('result.buttons.copied') : t('result.buttons.share')}</span>
            </button>

            <button
              type="button"
              onClick={() => copyToClipboard(generateShareText())}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors shadow-xs cursor-pointer"
              title={t('result.buttons.copyTitle')}
              aria-label={t('result.buttons.copyAria')}
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Narrative Description */}
        {isBalancedResult ? (
          <div className="pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('result.tieResult.overviewTitle')}
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t('result.tieResult.overviewP1', { type: result.type, axes: tiedAxesNames })}
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t('result.tieResult.overviewP2')}
            </p>

            <div className="p-4 sm:p-5 rounded-xl bg-amber-50/90 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-start gap-3.5 shadow-2xs mt-2">
              <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/70 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5">
                <Scale className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200 block">
                  {t('result.tieResult.calloutTitle')}
                </span>
                <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-100/90 leading-relaxed">
                  {t('result.tieResult.calloutDesc')}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('result.sections.overviewTitle')}
              </span>
            </div>

            {profile.overview && profile.overview.length > 0 ? (
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {profile.overview.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {profile.description}
              </p>
            )}

            {profile.howOthersSeeYou && (
              <div className="p-4 sm:p-5 rounded-xl bg-white/85 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 flex items-start gap-3.5 shadow-2xs mt-4">
                <div className={`p-2.5 rounded-xl ${groupMeta.iconBg} shrink-0 mt-0.5`}>
                  <Eye className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 block">
                    {t('result.sections.howOthersSeeTitle')}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {profile.howOthersSeeYou}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4 Dimension Visual Progress Bars (Stacked Sequentially Full-Width) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <span>{t('result.sections.distTitle')}</span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t('result.sections.distSubtitle', { answered: answeredCount })}
          </span>
        </div>

        {/* Friendly Explanation for Beginners */}
        <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900 flex flex-col sm:flex-row items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/70 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-indigo-950 dark:text-indigo-200">
              {t('result.sections.guideTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('result.sections.guideDesc')}
            </p>
          </div>
        </div>

        {/* 4 Dimension Cards sequentially ordered top-to-bottom, spanning full width */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {result.dimensions?.EI && <DimensionBar dimensionData={result.dimensions.EI} />}
          {result.dimensions?.SN && <DimensionBar dimensionData={result.dimensions.SN} />}
          {result.dimensions?.TF && <DimensionBar dimensionData={result.dimensions.TF} />}
          {result.dimensions?.JP && <DimensionBar dimensionData={result.dimensions.JP} />}
        </div>
      </div>

      {/* Deep Personality Details (16-type cards when clear, or Balanced Summary cards when tied) */}
      {isBalancedResult ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.tieResult.axisSummaryTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.tieResult.axisSummarySubtitle')}
                </p>
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {clearAxes.map((axis) => {
                const dim = result.dimensions[axis];
                const info = getDimensionInfo(axis) || dim.info;
                const dominantPole = dim.dominant === dim.poleA.code ? info?.poleA : info?.poleB;
                const dominantData = dim.dominant === dim.poleA.code ? dim.poleA : dim.poleB;
                return (
                  <li key={axis} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {info?.name || axis}: {dominantPole?.indo || dim.dominant} ({dim.dominant})
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                      {typeof dominantData?.average === 'number'
                        ? t('result.tieResult.clearAvgNote', {
                            avgA: dim.poleA.average.toFixed(2),
                            codeA: dim.poleA.code,
                            avgB: dim.poleB.average.toFixed(2),
                            codeB: dim.poleB.code
                          })
                        : `${dim.poleA.percent}% ${dim.poleA.code} vs ${dim.poleB.percent}% ${dim.poleB.code}`}
                    </span>
                  </li>
                );
              })}

              {tiedAxes.map((axis) => {
                const dim = result.dimensions?.[axis];
                const info = getDimensionInfo(axis) || dim?.info;
                return (
                  <li key={axis} className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800">
                    <span className="font-bold text-amber-900 dark:text-amber-200">
                      {info?.name || axis}: {t('result.tieResult.balancedTag')}
                    </span>
                    <span className="block text-xs text-amber-800/90 dark:text-amber-300 mt-0.5 font-mono">
                      {typeof dim?.poleA?.average === 'number'
                        ? t('result.tieResult.balancedAvgNote', {
                            avgA: dim.poleA.average.toFixed(2),
                            codeA: dim.poleA.code,
                            avgB: dim.poleB.average.toFixed(2),
                            codeB: dim.poleB.code
                          })
                        : '50% vs 50%'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Info className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.tieResult.guidanceTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.tieResult.guidanceSubtitle')}
                </p>
              </div>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {(dict.result?.tieResult?.guidanceItems || []).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.sections.strengthsTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.sections.strengthsSubtitle')}
                </p>
              </div>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {profile.strengths?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Growth Areas */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.sections.growthTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.sections.growthSubtitle')}
                </p>
              </div>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {profile.growthAreas?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Communication Style */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-8 h-8 rounded-xl ${groupMeta.iconBg} flex items-center justify-center font-bold`}>
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.sections.commTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.sections.commSubtitle')}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {profile.communicationStyle}
            </p>
          </div>

          {/* Work & Learning Style */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-8 h-8 rounded-xl ${groupMeta.iconBg} flex items-center justify-center font-bold`}>
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-800 dark:text-white">
                  {t('result.sections.workTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('result.sections.workSubtitle')}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              {profile.workStyle}
            </p>
            {profile.careerPaths && profile.careerPaths.length > 0 && (
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                  {t('result.sections.careerPathsLabel')}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {profile.careerPaths.map((career, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium border border-transparent dark:border-slate-700"
                    >
                      {career}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Daily Tips */}
          {profile.dailyTips && profile.dailyTips.length > 0 && (
            <div className="md:col-span-2 bg-gradient-to-r from-indigo-50/70 via-white to-purple-50/70 dark:from-indigo-950/40 dark:via-slate-900 dark:to-purple-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-xs">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {t('result.sections.tipsTitle', { code: profile.code })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('result.sections.tipsSubtitle')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                {profile.dailyTips.map((tip, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-2xs space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 uppercase tracking-wide">
                        {t('result.sections.actionLabel', { num: idx + 1 })}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Independent Framework Reflective Note */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>{t('result.sections.instrumentDisclaimer')}</p>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
            {t('result.sections.bottomTitle')}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('result.sections.bottomDesc')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{isDownloadingPdf ? t('result.buttons.pdfDownloading') : t('result.buttons.pdfDownload')}</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>{t('result.buttons.home')}</span>
          </button>

          <button
            type="button"
            onClick={() => setRetakeConfirmOpen(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 dark:shadow-indigo-950/50 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('result.buttons.retake')}</span>
          </button>
        </div>
      </div>

      {/* Retake Confirmation Dialog */}
      <ConfirmDialog
        isOpen={retakeConfirmOpen}
        title={t('result.retakeConfirm.title')}
        message={t('result.retakeConfirm.message', { total: totalCount })}
        confirmLabel={t('result.retakeConfirm.confirmLabel')}
        cancelLabel={t('result.retakeConfirm.cancelLabel')}
        onConfirm={() => {
          setRetakeConfirmOpen(false);
          onRetakeQuiz();
        }}
        onCancel={() => setRetakeConfirmOpen(false)}
      />
    </div>
  );
}
