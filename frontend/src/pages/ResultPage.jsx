// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-11)
import React, { useState, useRef, useEffect } from 'react';
import DimensionBar from '../components/DimensionBar.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Toast from '../components/Toast.jsx';
import SectionHeader from '../components/home/SectionHeader.jsx';
import EditorialCurtainSection from '../components/home/EditorialCurtainSection.jsx';
import FamousFiguresDossier from '../components/result/FamousFiguresDossier.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from 'motion/react';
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
  Info,
  Users,
  Layers
} from 'lucide-react';

const EDITORIAL_FRAME_CLASS =
  'relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 w-full';

const AXIS_ORDER = ['EI', 'SN', 'TF', 'JP'];

export default function ResultPage({
  result,
  onRetakeQuiz,
  onNavigateHome
}) {
  const { language, locale, t, dict, getPersonalityType, getDimensionInfo } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [retakeConfirmOpen, setRetakeConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [copied, setCopied] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Interactive UI States
  const [heroTab, setHeroTab] = useState('essence'); // 'essence' | 'others'
  const [activeAxis, setActiveAxis] = useState('EI');
  const [showAllAxes, setShowAllAxes] = useState(false);
  const [dossierTab, setDossierTab] = useState('strengths'); // 'strengths' | 'work' | 'figures'
  const [resonatedItems, setResonatedItems] = useState(() => new Set());

  const copyTimerRef = useRef(null);
  const passportShellRef = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);

  const handlePassportPointerMove = (e) => {
    if (shouldReduceMotion) return;
    const el = passportShellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
    const rotateY = clamp(normX, -1, 1) * 11;
    const rotateX = -clamp(normY, -1, 1) * 8;
    const pctX = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
    const pctY = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100);

    el.dataset.tilting = 'true';
    el.style.setProperty('--passport-rx', `${rotateX.toFixed(2)}deg`);
    el.style.setProperty('--passport-ry', `${rotateY.toFixed(2)}deg`);
    el.style.setProperty('--passport-scale', '1.03');
    el.style.setProperty('--passport-mx', `${pctX.toFixed(1)}%`);
    el.style.setProperty('--passport-my', `${pctY.toFixed(1)}%`);
  };

  const handlePassportPointerLeave = () => {
    const el = passportShellRef.current;
    if (!el) return;
    delete el.dataset.tilting;
    el.style.setProperty('--passport-rx', '0deg');
    el.style.setProperty('--passport-ry', '0deg');
    el.style.setProperty('--passport-scale', '1');
    el.style.setProperty('--passport-mx', '50%');
    el.style.setProperty('--passport-my', '50%');
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!result || !result.type) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[var(--bg-canvas)] px-4 py-20">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t('result.emptyState.title')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {t('result.emptyState.desc')}
          </p>
          <button
            onClick={onNavigateHome}
            className="px-6 py-2.5 rounded-xl bg-[#6D2E46] text-[#FAF7F0] font-semibold text-sm hover:bg-[#592338] cursor-pointer transition-colors"
          >
            {t('result.emptyState.backBtn')}
          </button>
        </div>
      </div>
    );
  }

  const totalCount = result.totalCount || 93;
  const answeredCount = result.answeredCount ?? totalCount;
  const isBalancedResult = Boolean(result.hasTie || String(result.type).includes('?'));

  const tiedAxes = AXIS_ORDER.filter(
    (axis) => result.dimensions?.[axis]?.isTie || !result.dimensions?.[axis]?.dominant
  );
  const clearAxes = AXIS_ORDER.filter(
    (axis) => result.dimensions?.[axis] && !result.dimensions[axis].isTie && result.dimensions[axis].dominant
  );

  // Never force-select a fixed 16-type profile when one or more dimensions are balanced ('?')
  const profile = !isBalancedResult ? getPersonalityType(result.type) : null;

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

  const handleDownloadPdf = async () => {
    try {
      setIsDownloadingPdf(true);
      const { exportMbtiPdf } = await import('../utils/generatePdf.js');
      await exportMbtiPdf(result, profile, {
        language,
        locale,
        dict,
        getDimensionInfo,
        participantName: result.participant?.name || '',
        participantAge: result.participant?.age ?? ''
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

  const toggleResonated = (key) => {
    setResonatedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleLetterClick = (axis) => {
    setActiveAxis(axis);
    setShowAllAxes(false);
    const el = document.getElementById('spectrum-board');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const formattedResultDate = new Date(result.calculatedAt || Date.now()).toLocaleDateString(
    locale,
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  const tiedAxesNames = tiedAxes
    .map((axis) => `${getDimensionInfo(axis)?.name || axis} (${axis})`)
    .join(', ');

  const letters = String(result.type).split('');
  const figuresCount = profile?.code ? 6 : 0;
  const dossierTabs = [
    { id: 'strengths', label: t('result.interactive.dossierTabs.strengths'), icon: Award },
    { id: 'work', label: t('result.interactive.dossierTabs.work'), icon: Briefcase },
    {
      id: 'figures',
      label: t('result.interactive.dossierTabs.figures'),
      icon: Users,
      badge: figuresCount > 0 ? String(figuresCount) : undefined
    }
  ];

  const renderLabeledPoint = (text) => {
    if (typeof text !== 'string') return text;
    const colonIdx = text.indexOf(':');
    if (colonIdx > 0 && colonIdx < 65) {
      return (
        <>
          <strong className="font-semibold text-[var(--text-primary)]">
            {text.slice(0, colonIdx + 1)}
          </strong>
          <span>{text.slice(colonIdx + 1)}</span>
        </>
      );
    }
    return text;
  };

  return (
    <div className="relative overflow-x-clip">
      <Toast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage('')}
      />

      {/* Top Scroll Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#6D2E46] via-[#2E6F73] to-[#4FA89B] z-50 pointer-events-none"
        />
      )}

      {/* ============================================================
          LAYER 1 (z-10): IDENTITY REVEAL HERO ("PASSPORT KEPRIBADIAN")
      ============================================================ */}
      <EditorialCurtainSection
        zIndex={10}
        isFirst
        coveredByRef={layer2Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="hidden md:block absolute -top-24 right-[10%] w-[420px] h-[360px] rounded-full bg-gradient-to-br from-[#6D2E46]/12 via-[#2E6F73]/10 to-transparent dark:from-[#6D2E46]/20 dark:via-[#2E6F73]/14 blur-3xl editorial-float-slow" />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-8 sm:space-y-10 ${
              shouldReduceMotion ? 'py-10 sm:py-14 lg:py-18' : 'pt-10 sm:pt-14 lg:pt-16 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            {/* Header Intro */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#6D2E46] dark:text-[#D8A1B4]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('result.header.badge', { total: totalCount })}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] leading-[1.12]">
                  {t('result.header.title')}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {t('result.header.subtitle', { answered: answeredCount, date: formattedResultDate })}
                </p>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[var(--text-primary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] shadow-2xs active:scale-95 transition-all cursor-pointer"
                  title={t('result.buttons.pdfTitle')}
                >
                  <Download className={`w-4 h-4 text-[#6D2E46] dark:text-[#D8A1B4] ${isDownloadingPdf ? 'animate-bounce' : ''}`} />
                  <span>{isDownloadingPdf ? t('result.buttons.pdfCreating') : t('result.buttons.pdfDownload')}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#FAF7F0] bg-[#6D2E46] hover:bg-[#592338] shadow-md shadow-[#6D2E46]/20 active:scale-95 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? t('result.buttons.copied') : t('result.buttons.share')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => copyToClipboard(generateShareText())}
                  className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  title={t('result.buttons.copyTitle')}
                  aria-label={t('result.buttons.copyAria')}
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Identity Passport Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              {/* Left: Metallic Identity Passport Card (Animated 4-Letter Tiles + Archetype Title) */}
              {/*
               * Card shell & motion adapted from Uiverse.io by mihocsaszilard - https://uiverse.io/mihocsaszilard/rare-fox-73
               * MIT License, Copyright (c) mihocsaszilard (Mihocsa Szilard)
               * Metallic obsidian & noise texture adapted from Uiverse.io by ommanav_2060 - https://uiverse.io/ommanav_2060/odd-falcon-79
               * MIT License, Copyright (c) ommanav_2060 (Om Manav)
               */}
              <div
                ref={passportShellRef}
                onPointerMove={handlePassportPointerMove}
                onPointerLeave={handlePassportPointerLeave}
                className="lg:col-span-5 mbti-passport-shell"
              >
                <div className="mbti-passport-border">
                  <div className="mbti-passport-card">
                    <div className="mbti-passport-bezel">
                      <div className="mbti-passport-content p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider bg-[#6D2E46]/10 dark:bg-[#6D2E46]/25 text-[#6D2E46] dark:text-[#D8A1B4] border border-[#6D2E46]/25 dark:border-[#D8A1B4]/30">
                              {isBalancedResult
                                ? t('result.tieResult.badge')
                                : profile.groupName || profile.category}
                            </span>
                          </div>

                          {/* Staggered 4-Letter Reveal Tiles */}
                          <div className="grid grid-cols-4 gap-2.5 pt-2">
                            {AXIS_ORDER.map((axis, idx) => {
                              const dim = result.dimensions?.[axis];
                              const letter = letters[idx] || '?';
                              const isTie = Boolean(dim?.isTie || letter === '?');
                              const dominantPct = dim
                                ? Math.max(dim.poleA?.percent ?? 50, dim.poleB?.percent ?? 50)
                                : 50;

                              return (
                                <motion.button
                                  key={axis}
                                  type="button"
                                  onClick={() => handleLetterClick(axis)}
                                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  transition={{
                                    duration: 0.45,
                                    delay: 0.08 + idx * 0.09,
                                    ease: [0.16, 1, 0.3, 1]
                                  }}
                                  className={`group rounded-2xl p-3 sm:p-4 text-center border transition-all cursor-pointer hover:-translate-y-0.5 ${
                                    isTie
                                      ? 'bg-[#C85A32]/10 border-[#C85A32]/35 text-[#C85A32]'
                                      : 'bg-[var(--bg-canvas)]/90 border-[var(--border-subtle)] hover:border-[#6D2E46]/50 dark:hover:border-[#D8A1B4]/50'
                                  }`}
                                >
                                  <span className="block font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
                                    {axis}
                                  </span>
                                  <span
                                    className={`block text-3xl sm:text-4xl font-bold font-mono tracking-tight mt-0.5 mbti-passport-letter ${
                                      isTie ? 'text-[#C85A32]' : 'text-[var(--text-primary)] group-hover:text-[#6D2E46] dark:group-hover:text-[#D8A1B4]'
                                    }`}
                                  >
                                    {letter}
                                  </span>
                                  <div className="mt-2 h-1 w-full rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                                    <div
                                      className={`h-full rounded-full ${isTie ? 'bg-[#C85A32]' : 'bg-[#6D2E46] dark:bg-[#D8A1B4]'}`}
                                      style={{ width: `${dominantPct}%` }}
                                    />
                                  </div>
                                  <span className="block font-mono text-[10px] text-[var(--text-secondary)] tabular-nums mt-1">
                                    {isTie ? '50%' : `${dominantPct}%`}
                                  </span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-1.5">
                          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] leading-tight">
                            {isBalancedResult ? t('result.tieResult.title') : profile.name}
                          </h2>
                          <p className="text-xs sm:text-sm italic text-[var(--text-secondary)] leading-relaxed">
                            {isBalancedResult
                              ? t('result.tieResult.tagline')
                              : `"${profile.tagline}"`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Perspective Toggle (Core Essence vs How Others See You) */}
              <div className="lg:col-span-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-sm">
                {!isBalancedResult && profile.howOthersSeeYou && (
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] self-start">
                    {[
                      { id: 'essence', label: t('result.interactive.tabEssence'), icon: Compass },
                      { id: 'others', label: t('result.interactive.tabOthers'), icon: Eye }
                    ].map((tab) => {
                      const active = heroTab === tab.id;
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHeroTab(tab.id)}
                          className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                            active ? 'text-[#FAF7F0]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="heroPerspectivePill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-[#6D2E46]"
                            />
                          )}
                          <Icon className="relative z-10 w-3.5 h-3.5" />
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {isBalancedResult ? (
                      <motion.div
                        key="balanced-essence"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#6D2E46] dark:text-[#D8A1B4]">
                          {t('result.tieResult.overviewTitle')}
                        </span>
                        <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed max-w-prose">
                          {t('result.tieResult.overviewP1', { type: result.type, axes: tiedAxesNames })}
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-prose">
                          {t('result.tieResult.overviewP2')}
                        </p>
                        <div className="p-4 rounded-xl bg-[#C85A32]/10 border border-[#C85A32]/30 flex items-start gap-3">
                          <Scale className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32] block">
                              {t('result.tieResult.calloutTitle')}
                            </span>
                            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                              {t('result.tieResult.calloutDesc')}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ) : heroTab === 'essence' ? (
                      <motion.div
                        key="tab-essence"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#6D2E46] dark:text-[#D8A1B4]">
                          {t('result.sections.overviewTitle')}
                        </span>
                        {profile.overview && profile.overview.length > 0 ? (
                          <div className="space-y-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed max-w-prose">
                            {profile.overview.map((para, pIdx) => (
                              <p key={pIdx}>{para}</p>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed max-w-prose">
                            {profile.description}
                          </p>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="tab-others"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2E6F73] dark:text-[#6FB3B8]">
                          {t('result.sections.howOthersSeeTitle')}
                        </span>
                        <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed max-w-prose">
                          {profile.howOthersSeeYou}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 2 (z-20): INTERACTIVE 4-DIMENSION SPECTRUM BOARD
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer2Ref}
        id="spectrum-board"
        zIndex={20}
        coveredByRef={layer3Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-9 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            <SectionHeader
              indexLabel={t('result.interactive.spectrumEyebrow')}
              title={t('result.sections.distTitle')}
              subtitle={t('result.sections.distSubtitle', { answered: answeredCount })}
              action={
                <button
                  type="button"
                  onClick={() => setShowAllAxes((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-[#6D2E46] dark:text-[#D8A1B4]" />
                  <span>{showAllAxes ? t('result.interactive.showSingleAxis') : t('result.interactive.showAllAxes')}</span>
                </button>
              }
            />

            {/* 4 Mini Clickable Axis Overview Cards */}
            {!showAllAxes && (
              <div className="space-y-3">
                <p className="text-xs text-[var(--text-secondary)]">
                  {t('result.interactive.spectrumPickHint')}
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {AXIS_ORDER.map((axis) => {
                    const dim = result.dimensions?.[axis];
                    if (!dim) return null;
                    const isSelected = activeAxis === axis;
                    const pctA = dim.poleA?.percent ?? 50;
                    const pctB = dim.poleB?.percent ?? 50;

                    return (
                      <button
                        key={axis}
                        type="button"
                        onClick={() => setActiveAxis(axis)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--bg-canvas)] border-[#6D2E46] dark:border-[#D8A1B4] shadow-sm'
                            : 'bg-[var(--bg-canvas)]/60 border-[var(--border-subtle)] hover:border-[#6D2E46]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                          <span className="text-[var(--text-primary)]">
                            {dim.poleA?.code} vs {dim.poleB?.code}
                          </span>
                          <span className="text-[#6D2E46] dark:text-[#D8A1B4]">
                            {dim.isTie ? '?' : dim.dominant}
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden flex">
                          <div className="h-full bg-[#6D2E46] dark:bg-[#D8A1B4]" style={{ width: `${pctA}%` }} />
                          <div className="h-full bg-[#2E6F73] dark:bg-[#6FB3B8]" style={{ width: `${pctB}%` }} />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)] tabular-nums">
                          <span>{pctA}%</span>
                          <span>{pctB}%</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Detailed DimensionBar View (Single Focused or All 4) */}
            {showAllAxes ? (
              <div className="flex flex-col gap-4 sm:gap-5">
                {AXIS_ORDER.map((axis) =>
                  result.dimensions?.[axis] ? (
                    <DimensionBar key={axis} dimensionData={result.dimensions[axis]} />
                  ) : null
                )}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {result.dimensions?.[activeAxis] && (
                  <motion.div
                    key={activeAxis}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <DimensionBar dimensionData={result.dimensions[activeAxis]} />
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            {/* Compact Guide Strip */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#2E6F73]/12 text-[#2E6F73] dark:text-[#6FB3B8] flex items-center justify-center shrink-0 mt-0.5">
                <Compass className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                  {t('result.sections.guideTitle')}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {t('result.sections.guideDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 3 (z-30): INTERACTIVE CHARACTER DOSSIER
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer3Ref}
        zIndex={30}
        coveredByRef={layer4Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div className="relative flex-1 flex flex-col">
          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-8 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-48'
            }`}
          >
            {isBalancedResult ? (
              <>
                <SectionHeader
                  indexLabel={t('result.interactive.dossierEyebrow')}
                  title={t('result.tieResult.axisSummaryTitle')}
                  subtitle={t('result.tieResult.axisSummarySubtitle')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#6D2E46]/12 text-[#6D2E46] dark:text-[#D8A1B4] flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[var(--text-primary)]">
                        {t('result.tieResult.axisSummaryTitle')}
                      </h3>
                    </div>

                    <ul className="space-y-3 text-xs sm:text-sm">
                      {clearAxes.map((axis) => {
                        const dim = result.dimensions[axis];
                        const info = getDimensionInfo(axis) || dim.info;
                        const dominantPole = dim.dominant === dim.poleA.code ? info?.poleA : info?.poleB;
                        const dominantData = dim.dominant === dim.poleA.code ? dim.poleA : dim.poleB;
                        return (
                          <li key={axis} className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                            <span className="font-bold text-[var(--text-primary)]">
                              {info?.name || axis}: {dominantPole?.indo || dim.dominant} ({dim.dominant})
                            </span>
                            <span className="block text-xs text-[var(--text-secondary)] mt-0.5 font-mono">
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
                          <li key={axis} className="p-3 rounded-xl bg-[#C85A32]/10 border border-[#C85A32]/30">
                            <span className="font-bold text-[#C85A32]">
                              {info?.name || axis}: {t('result.tieResult.balancedTag')}
                            </span>
                            <span className="block text-xs text-[var(--text-secondary)] mt-0.5 font-mono">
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

                  <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#2E6F73]/12 text-[#2E6F73] dark:text-[#6FB3B8] flex items-center justify-center">
                        <Info className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--text-primary)]">
                          {t('result.tieResult.guidanceTitle')}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {t('result.tieResult.guidanceSubtitle')}
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {(dict.result?.tieResult?.guidanceItems || []).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6D2E46] dark:bg-[#D8A1B4] shrink-0 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <>
                <SectionHeader
                  indexLabel={t('result.interactive.dossierEyebrow')}
                  title={t('result.interactive.dossierTitle')}
                  subtitle={t('result.interactive.dossierSubtitle')}
                  action={
                    <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                      {dossierTabs.map((tab) => {
                        const active = dossierTab === tab.id;
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setDossierTab(tab.id)}
                            className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                              active ? 'text-[#FAF7F0]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="resultDossierTab"
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-lg bg-[#6D2E46]"
                              />
                            )}
                            <Icon className="relative z-10 w-3.5 h-3.5" />
                            <span className="relative z-10">{tab.label}</span>
                            {tab.badge && (
                              <span
                                className={`relative z-10 px-1.5 py-0.2 rounded-md font-mono text-[10px] ${
                                  active
                                    ? 'bg-[#FAF7F0]/20 text-[#FAF7F0]'
                                    : 'bg-[var(--bg-surface-muted)] text-[#6D2E46] dark:text-[#D8A1B4]'
                                }`}
                              >
                                {tab.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  }
                />

                {/* Dossier Tab Content */}
                <AnimatePresence mode="wait">
                  {dossierTab === 'strengths' && (
                    <motion.div
                      key="dossier-strengths"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                        <span>
                          {t('result.interactive.relateHint', { count: resonatedItems.size })}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Strengths */}
                        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-[#4FA89B]/18 text-[#2E6F73] dark:text-[#4FA89B] flex items-center justify-center">
                              <Award className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-bold text-base text-[var(--text-primary)]">
                                {t('result.sections.strengthsTitle')}
                              </h3>
                              <p className="text-xs text-[var(--text-secondary)]">
                                {t('result.sections.strengthsSubtitle')}
                              </p>
                            </div>
                          </div>
                          <ul className="space-y-2.5">
                            {profile.strengths?.map((item, idx) => {
                              const key = `s-${idx}`;
                              const checked = resonatedItems.has(key);
                              return (
                                <li key={key}>
                                  <button
                                    type="button"
                                    onClick={() => toggleResonated(key)}
                                    className={`w-full text-left p-3 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm transition-all cursor-pointer ${
                                      checked
                                        ? 'bg-[#4FA89B]/12 border-[#4FA89B]/45 text-[var(--text-primary)]'
                                        : 'bg-[var(--bg-canvas)]/70 border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#4FA89B]/40'
                                    }`}
                                  >
                                    <CheckCircle2
                                      className={`w-4 h-4 shrink-0 mt-0.5 transition-colors ${
                                        checked ? 'text-[#2E6F73] dark:text-[#4FA89B]' : 'text-[var(--text-secondary)]/45'
                                      }`}
                                    />
                                    <span className="leading-relaxed">{renderLabeledPoint(item)}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Growth Areas */}
                        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-[#C85A32]/15 text-[#C85A32] flex items-center justify-center">
                              <TrendingUp className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-bold text-base text-[var(--text-primary)]">
                                {t('result.sections.growthTitle')}
                              </h3>
                              <p className="text-xs text-[var(--text-secondary)]">
                                {t('result.sections.growthSubtitle')}
                              </p>
                            </div>
                          </div>
                          <ul className="space-y-2.5">
                            {profile.growthAreas?.map((item, idx) => {
                              const key = `g-${idx}`;
                              const checked = resonatedItems.has(key);
                              return (
                                <li key={key}>
                                  <button
                                    type="button"
                                    onClick={() => toggleResonated(key)}
                                    className={`w-full text-left p-3 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm transition-all cursor-pointer ${
                                      checked
                                        ? 'bg-[#C85A32]/10 border-[#C85A32]/45 text-[var(--text-primary)]'
                                        : 'bg-[var(--bg-canvas)]/70 border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C85A32]/40'
                                    }`}
                                  >
                                    <span
                                      className={`w-4 h-4 rounded-full border shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                                        checked
                                          ? 'bg-[#C85A32] border-[#C85A32] text-[#FAF7F0]'
                                          : 'border-[var(--text-secondary)]/45'
                                      }`}
                                    >
                                      {checked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                    </span>
                                    <span className="leading-relaxed">{renderLabeledPoint(item)}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Assisted-by: Antigravity:gemini-4-carbon (2026-12-11) */}
                  {dossierTab === 'work' && (
                    <motion.div
                      key="dossier-work"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.24 }}
                      className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
                    >
                      {/* Left Card: Communication, Interaction Examples & Decision-Making */}
                      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#6D2E46]/12 dark:bg-[#6D2E46]/25 text-[#6D2E46] dark:text-[#D8A1B4] flex items-center justify-center shrink-0">
                            <MessageSquare className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-[var(--text-primary)]">
                              {t('result.sections.commTitle')}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {t('result.sections.commSubtitle')}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {profile.communicationStyle}
                        </p>

                        {profile.decisionMaking && (
                          <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-1.5">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#6D2E46] dark:text-[#D8A1B4]">
                              <Scale className="w-3.5 h-3.5 shrink-0" />
                              <span>{t('result.sections.decisionTitle')}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                              {profile.decisionMaking}
                            </p>
                          </div>
                        )}

                        {profile.communicationExamples && profile.communicationExamples.length > 0 && (
                          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)] block">
                              {t('result.sections.commExamplesLabel')}
                            </span>
                            <ul className="space-y-2.5">
                              {profile.communicationExamples.map((example, idx) => (
                                <li
                                  key={idx}
                                  className="p-3 rounded-xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D2E46] dark:bg-[#D8A1B4] shrink-0 mt-2" />
                                  <span className="leading-relaxed">{renderLabeledPoint(example)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Right Card: Work Style, Environment Dynamics, Sample Roles & Career Fields */}
                      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7 space-y-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#2E6F73]/12 text-[#2E6F73] dark:text-[#6FB3B8] flex items-center justify-center shrink-0">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-[var(--text-primary)]">
                              {t('result.sections.workTitle')}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {t('result.sections.workSubtitle')}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {profile.workStyle}
                        </p>

                        {profile.workEnvironmentExamples && profile.workEnvironmentExamples.length > 0 && (
                          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)] block">
                              {t('result.sections.workEnvExamplesLabel')}
                            </span>
                            <ul className="space-y-2">
                              {profile.workEnvironmentExamples.map((envItem, idx) => (
                                <li
                                  key={idx}
                                  className="p-3 rounded-xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E6F73] dark:bg-[#6FB3B8] shrink-0 mt-2" />
                                  <span className="leading-relaxed">{renderLabeledPoint(envItem)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {profile.careerExamples && profile.careerExamples.length > 0 && (
                          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)] block">
                              {t('result.sections.careerExamplesLabel')}
                            </span>
                            <div className="space-y-2">
                              {profile.careerExamples.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-1"
                                >
                                  <span className="block text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                                    {item.role}
                                  </span>
                                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                    {item.fit}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {profile.careerPaths && profile.careerPaths.length > 0 && (
                          <div className="pt-3 border-t border-[var(--border-subtle)]">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)] block mb-2.5">
                              {t('result.sections.careerPathsLabel')}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {profile.careerPaths.map((career, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)] text-xs font-semibold border border-[var(--border-subtle)]"
                                >
                                  {career}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {dossierTab === 'figures' && (
                    <motion.div
                      key="dossier-figures"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-8"
                    >
                      {/* Famous Figures Gallery with Portraits */}
                      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8">
                        <FamousFiguresDossier
                          typeCode={profile.code}
                          language={language}
                          title={t('result.interactive.figuresTitle', { code: profile.code })}
                          subtitle={t('result.interactive.figuresSubtitle', { code: profile.code })}
                          note={t('result.interactive.figuresNote')}
                          exampleLabel={t('result.interactive.figuresExampleLabel')}
                        />
                      </div>

                      {/* Practical Daily Tips */}
                      {profile.dailyTips && profile.dailyTips.length > 0 && (
                        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8 space-y-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[#6D2E46] text-[#FAF7F0] flex items-center justify-center shadow-xs">
                              <Lightbulb className="w-5 h-5" />
                            </div>
                            <div>
                              <h3 className="font-bold text-base text-[var(--text-primary)]">
                                {t('result.sections.tipsTitle', { code: profile.code })}
                              </h3>
                              <p className="text-xs text-[var(--text-secondary)]">
                                {t('result.sections.tipsSubtitle')}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {profile.dailyTips.map((tip, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-2"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="w-6 h-6 rounded-full bg-[#6D2E46]/12 dark:bg-[#6D2E46]/30 text-[#6D2E46] dark:text-[#D8A1B4] font-mono font-bold text-xs flex items-center justify-center">
                                    {idx + 1}
                                  </span>
                                  <span className="text-xs font-mono font-semibold text-[#2E6F73] dark:text-[#6FB3B8] uppercase tracking-wider">
                                    {t('result.sections.actionLabel', { num: idx + 1 })}
                                  </span>
                                </div>
                                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                                  {tip}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 4 (z-40): FINAL CTA CURTAIN + METHODOLOGY NOTE
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer4Ref}
        zIndex={40}
        isLast
        className="bg-[var(--bg-surface)] py-12 sm:py-16 lg:py-22"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 space-y-6">
          <div className="p-4 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-3 text-xs text-[var(--text-secondary)] leading-relaxed">
            <Info className="w-4 h-4 text-[#2E6F73] dark:text-[#6FB3B8] shrink-0 mt-0.5" />
            <p>{t('result.sections.instrumentDisclaimer')}</p>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#241A21] via-[#31212B] to-[#1D2B2C] dark:from-[#1F1A22] dark:via-[#2C1F28] dark:to-[#1B2627] text-[#E6E1E8] border border-[#D8A1B4]/20 px-5 py-10 sm:px-12 sm:py-14 text-center shadow-xl"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#D8A1B4]">
                <Layers className="w-3.5 h-3.5" />
                <span>{t('result.interactive.ctaEyebrow')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FAF7F0] leading-tight">
                {t('result.sections.bottomTitle')}
              </h2>

              <p className="text-sm sm:text-base text-[#AEA6B5] leading-relaxed">
                {t('result.sections.bottomDesc')}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#1F2421] bg-[#FAF7F0] hover:bg-[#F3EFE6] shadow-md transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#6D2E46]" />
                  <span>{isDownloadingPdf ? t('result.buttons.pdfDownloading') : t('result.buttons.pdfDownload')}</span>
                </button>

                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#FAF7F0] bg-[#FAF7F0]/10 hover:bg-[#FAF7F0]/18 border border-[#FAF7F0]/20 transition-all cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>{t('result.buttons.home')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRetakeConfirmOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#FAF7F0] bg-gradient-to-r from-[#6D2E46] to-[#2E6F73] hover:from-[#592338] hover:to-[#255B5E] shadow-lg transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t('result.buttons.retake')}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </EditorialCurtainSection>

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
