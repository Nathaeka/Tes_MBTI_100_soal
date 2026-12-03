import React, { useState } from 'react';
import {
  Play,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Lock,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const STEP_STYLE_VARIANTS = [
  {
    rectBg: 'bg-indigo-50/90 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-100 dark:border-indigo-900',
    badgeStyle: 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
  },
  {
    rectBg: 'bg-violet-50/90 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-100 dark:border-violet-900',
    badgeStyle: 'bg-violet-50 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800'
  },
  {
    rectBg: 'bg-blue-50/90 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-900',
    badgeStyle: 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
  },
  {
    rectBg: 'bg-emerald-50/90 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900',
    badgeStyle: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
  }
];

export default function HowItWorksPage({
  onStartQuiz,
  totalQuestions = 93,
  dimensionCounts = { EI: 24, SN: 24, TF: 22, JP: 23 }
}) {
  const { t, dict } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const eiCount = dimensionCounts?.EI ?? 24;
  const snCount = dimensionCounts?.SN ?? 24;
  const tfCount = dimensionCounts?.TF ?? 22;
  const jpCount = dimensionCounts?.JP ?? 23;
  const perDimension = Math.max(1, Math.round(totalQuestions / 4));

  const fillVars = (text) =>
    typeof text === 'string'
      ? text
          .replace(/\{total\}/g, String(totalQuestions))
          .replace(/\{perDimension\}/g, String(perDimension))
          .replace(/\{eiCount\}/g, String(eiCount))
          .replace(/\{snCount\}/g, String(snCount))
          .replace(/\{tfCount\}/g, String(tfCount))
          .replace(/\{jpCount\}/g, String(jpCount))
      : text;

  const steps = (dict.howItWorks.stepsSection.steps || []).map((st, idx) => ({
    ...st,
    title: fillVars(st.title),
    desc: fillVars(st.desc),
    details: (st.details || []).map((d) => fillVars(d)),
    ...(STEP_STYLE_VARIANTS[idx] || STEP_STYLE_VARIANTS[0])
  }));

  const doItems = dict.howItWorks.tipsSection.doItems || [];
  const dontItems = dict.howItWorks.tipsSection.dontItems || [];
  const faqs = (dict.howItWorks.faqSection.items || []).map((faq) => ({
    q: fillVars(faq.q),
    a: fillVars(faq.a)
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 pb-20 animate-fadeIn">
      {/* Top Banner Header */}
      <section className="bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-900 text-white pt-12 pb-16 sm:pt-16 sm:pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>{t('howItWorks.banner.badge')}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {t('howItWorks.banner.titleBefore', { total: totalQuestions })}{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              {t('howItWorks.banner.titleHighlight')}
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed pt-1">
            {t('howItWorks.banner.subtitle')}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onStartQuiz}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t('howItWorks.banner.ctaStart')}</span>
            </button>
            <a
              href="#step-by-step"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-semibold transition-colors"
            >
              <span>{t('howItWorks.banner.ctaLearn')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 pt-10 sm:pt-14 pb-20 space-y-16">
        {/* Section: 4 Tahapan Utama */}
        <section id="step-by-step" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {t('howItWorks.stepsSection.badge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('howItWorks.stepsSection.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t('howItWorks.stepsSection.subtitle')}
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col md:flex-row items-stretch hover:shadow-md transition-shadow"
              >
                {/* Step Number Vertical Rectangle (Persegi Panjang Vertikal dengan background berwarna) */}
                <div className={`shrink-0 w-full md:w-28 py-4 md:py-8 px-4 flex flex-row md:flex-col items-center justify-between md:justify-center gap-1.5 md:gap-2 ${st.rectBg} border-b md:border-b-0 md:border-r border-slate-200/80 dark:border-slate-800`}>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    {t('howItWorks.stepsSection.stageLabel')}
                  </span>
                  <span className="text-2xl md:text-4xl font-mono font-black tracking-tight">
                    {st.number}
                  </span>
                  <div className="hidden md:block w-6 h-0.5 rounded-full bg-current opacity-30 mt-1" />
                </div>

                {/* Content */}
                <div className="flex-1 p-6 sm:p-7 space-y-3.5">
                  {/* Title & Badge Row (Badge dipindah ke sisi pojok kanan agar tidak dempet dengan judul) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {st.title}
                    </h3>
                    <span className={`shrink-0 inline-flex items-center self-start sm:self-center px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider ${st.badgeStyle}`}>
                      {st.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {st.desc}
                  </p>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {st.details.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Tips Pengerjaan (Do & Don't) */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              {t('howItWorks.tipsSection.badge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('howItWorks.tipsSection.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t('howItWorks.tipsSection.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Do */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <ThumbsUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {t('howItWorks.tipsSection.doTitle')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('howItWorks.tipsSection.doSubtitle')}
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {doItems.map((it, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don't */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200 dark:border-rose-900/70 p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-400 flex items-center justify-center">
                  <ThumbsDown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {t('howItWorks.tipsSection.dontTitle')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('howItWorks.tipsSection.dontSubtitle')}
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {dontItems.map((it, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✕</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section: Privasi & Keamanan */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {t('howItWorks.privacyCard.title')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1 max-w-2xl">
                  {t('howItWorks.privacyCard.desc')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {t('howItWorks.privacyCard.badge')}
              </span>
            </div>
          </div>
        </section>

        {/* Section: Frequently Asked Questions (FAQ) */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {t('howItWorks.faqSection.badge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('howItWorks.faqSection.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t('howItWorks.faqSection.subtitle')}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-center space-y-4 shadow-lg shadow-emerald-200 dark:shadow-emerald-950/60">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('howItWorks.bottomCta.title')}
          </h3>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            {t('howItWorks.bottomCta.subtitle', { total: totalQuestions })}
          </p>
          <div className="pt-2">
            <button
              onClick={onStartQuiz}
              className="px-8 py-3.5 rounded-xl bg-white text-emerald-800 font-bold text-sm hover:bg-emerald-50 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              {t('howItWorks.bottomCta.button', { total: totalQuestions })}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
