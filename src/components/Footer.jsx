import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function Footer({ onNavigate, totalQuestions = 93 }) {
  const { t } = useLanguage();

  const navigateTo = (screen) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-50 bg-[#161318] text-[#E6E1E8] border-t border-[rgba(230,225,232,0.12)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[rgba(230,225,232,0.10)]">
          {/* App Info */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#6D2E46] to-[#2E6F73] flex items-center justify-center text-[#FAF7F0] font-bold text-sm">
                S
              </div>
              <span className="font-extrabold text-lg text-[#FAF7F0] tracking-tight">siapasih</span>
            </div>
            <p className="text-sm text-[#AEA6B5] max-w-md leading-relaxed">
              {t('footer.description', { total: totalQuestions })}
            </p>
            <p className="text-xs text-[#AEA6B5] tabular-nums">
              {t('footer.subline', { total: totalQuestions })}
            </p>
          </div>

          {/* 4 Dimensions */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#AEA6B5] mb-3">
              {t('footer.dimensionsHeading')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#E6E1E8]">
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#D8A1B4] font-semibold w-9">E – I</span>
                <span>{t('footer.dimensions.EI')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#6FB3B8] font-semibold w-9">S – N</span>
                <span>{t('footer.dimensions.SN')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#4FA89B] font-semibold w-9">T – F</span>
                <span>{t('footer.dimensions.TF')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#C85A32] font-semibold w-9">J – P</span>
                <span>{t('footer.dimensions.JP')}</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#AEA6B5] mb-3">
              {t('footer.navigationHeading')}
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('landing')}
                  className="hover:text-[#FAF7F0] transition-colors cursor-pointer text-left"
                >
                  {t('footer.nav.landing')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('about-mbti')}
                  className="hover:text-[#FAF7F0] transition-colors cursor-pointer text-left"
                >
                  {t('footer.nav.about-mbti')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('how-it-works')}
                  className="hover:text-[#FAF7F0] transition-colors cursor-pointer text-left"
                >
                  {t('footer.nav.how-it-works')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('quiz')}
                  className="text-[#D8A1B4] hover:text-[#FAF7F0] font-semibold transition-colors cursor-pointer text-left"
                >
                  {t('footer.nav.startQuiz', { total: totalQuestions })}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-6 space-y-5">
          <div className="flex items-start gap-2.5 text-xs text-[#AEA6B5] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#4FA89B] shrink-0 mt-0.5" />
            <p>{t('footer.disclaimer', { total: totalQuestions })}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#908898] gap-2">
            <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            <p>{t('footer.tagline')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
