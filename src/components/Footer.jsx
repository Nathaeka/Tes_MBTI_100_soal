import React from 'react';
import { ShieldCheck } from 'lucide-react';

function Footer({ onNavigate, totalQuestions = 40 }) {
  const navigateTo = (screen) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-50 bg-[#101426] text-slate-300 border-t border-indigo-300/15">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-indigo-300/12">
          {/* App Info */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">siapasih</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Aplikasi eksplorasi kepribadian MBTI interaktif dengan {totalQuestions} pernyataan skala Likert 1–5 untuk memetakan preferensi energi, informasi, keputusan, dan gaya hidup Anda.
            </p>
            <p className="text-xs text-slate-400 tabular-nums">
              {totalQuestions} Pernyataan · Skala Likert 1–5 · Tersimpan Lokal di Browser
            </p>
          </div>

          {/* 4 Dimensions */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              4 Dimensi
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="font-mono text-indigo-400 font-semibold w-9">E – I</span>
                <span>Ekstrovert vs Introvert</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-violet-400 font-semibold w-9">S – N</span>
                <span>Sensorik vs Intuisi</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#6EE7B7] font-semibold w-9">T – F</span>
                <span>Pemikir vs Perasa</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono text-[#FB7185] font-semibold w-9">J – P</span>
                <span>Terencana vs Fleksibel</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Navigasi
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('landing')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('about-mbti')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Tentang MBTI
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('how-it-works')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Cara Kerja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('quiz')}
                  className="text-[#C4B5FD] hover:text-white font-semibold transition-colors cursor-pointer text-left"
                >
                  Mulai Tes ({totalQuestions} Soal)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('admin')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Kelola Soal
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-6 space-y-5">
          <div className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
            <p>
              Hasil tes merupakan eksplorasi preferensi kepribadian berdasarkan respon Anda pada {totalQuestions} pernyataan dan bersifat reflektif, bukan diagnosis psikologis klinis atau penilaian mutlak.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <p>© {new Date().getFullYear()} SiapaSih. Seluruh hak cipta dilindungi.</p>
            <p>Instrumen Eksplorasi Preferensi MBTI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
