import React, { useState, useRef } from 'react';
import {
  BookOpen,
  Brain,
  Compass,
  CheckCircle2,
  XCircle,
  Play,
  ChevronRight,
  ArrowRight,
  Lightbulb,
  Users,
  Target,
  ShieldCheck,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from 'motion/react';
import { PERSONALITY_TYPES, PERSONALITY_GROUPS } from '../data/personalityTypes.js';
import SectionHeader from '../components/home/SectionHeader.jsx';
import EditorialCurtainSection from '../components/home/EditorialCurtainSection.jsx';
import PersonalityTypeModal from '../components/home/PersonalityTypeModal.jsx';

const DIMENSION_TABS = [
  { id: 'EI', label: 'E vs I', name: 'Orientasi Energi' },
  { id: 'SN', label: 'S vs N', name: 'Pengolahan Informasi' },
  { id: 'TF', label: 'T vs F', name: 'Pengambilan Keputusan' },
  { id: 'JP', label: 'J vs P', name: 'Gaya Hidup & Kerja' }
];

const DIMENSION_DETAILS = {
  EI: {
    title: 'Orientasi Energi: Ekstrovert (E) vs Introvert (I)',
    subtitle: 'Dari mana Anda memperoleh dorongan energi mental dan ke mana perhatian Anda mengalir secara alami.',
    poleA: {
      code: 'E',
      name: 'Extraversion (Ekstrovert)',
      tagline: 'Energi mengalir dari aksi, interaksi dunia luar, dan orang sekitar.',
      traits: [
        'Mengisi ulang tenaga saat berkumpul dan bertukar cerita bersama orang lain',
        'Berpikir sambil berbicara (talk-to-think); ide berkembang saat diutarakan',
        'Nyaman dalam kelompok besar dan cepat memulai kenalan baru',
        'Cenderung ekspresif, spontan, dan antusias membagikan pengalaman'
      ],
      scenario: 'Saat menghadapi hari yang melelahkan di kantor atau kampus, mereka merasa segar kembali jika diajak makan malam atau nongkrong seru bersama teman-teman.',
      workplace: 'Unggul dalam presentasi publik, koordinasi tim lintas divisi, dan situasi kerja yang dinamis serta kolaboratif.'
    },
    poleB: {
      code: 'I',
      name: 'Introversion (Introvert)',
      tagline: 'Energi mengalir dari keheningan batin, refleksi mandiri, dan ruang personal.',
      traits: [
        'Mengisi ulang tenaga saat berada dalam kesendirian yang tenang',
        'Berpikir matang sebelum berbicara (think-to-talk); mengartikulasikan ide secara terstruktur',
        'Lebih menyukai percakapan mendalam empat mata (deep talk) dibanding basa-basi ramai',
        'Menjaga lingkaran pertemanan yang selektif namun erat dan bermakna'
      ],
      scenario: 'Setelah seharian menghadiri rapat padat atau acara pesta, mereka butuh waktu hening tanpa diganggu (membaca, mendengarkan musik, me-time) untuk mengisi ulang baterai sosial.',
      workplace: 'Unggul dalam riset independen, analisis mendalam (deep work), pemecahan masalah rumit, dan mendengarkan kebutuhan tim dengan empatik.'
    },
    takeaway: 'Ini bukan tentang siapa yang pemalu atau percaya diri, melainkan tentang mekanisme biologis ke mana baterai psikologis Anda diisi ulang.'
  },
  SN: {
    title: 'Pengolahan Informasi: Sensorik (S) vs Intuisi (N)',
    subtitle: 'Jenis informasi apa yang secara naluriah pertama kali diperhatikan, diserap, dan dipercayai oleh otak Anda.',
    poleA: {
      code: 'S',
      name: 'Sensing (Sensorik / Faktual)',
      tagline: 'Fokus pada realitas nyata di depan mata, fakta panca indra, dan detail konkret.',
      traits: [
        'Berpijak di dunia nyata (down-to-earth) dan menghargai kepraktisan',
        'Mempercayai data terukur, bukti visual, dan pengalaman masa lalu yang telah teruji',
        'Menyukai instruksi runtut langkah demi langkah (step-by-step)',
        'Sangat teliti memperhatikan perubahan detail lingkungan dan fisik'
      ],
      scenario: 'Ketika membaca resep masakan atau buku instruksi perabot, tipe Sensorik akan membacanya secara runtut dan menakar bahan dengan teliti sesuai angka gram yang tertulis.',
      workplace: 'Sangat andal dalam manajemen operasional, akuntansi, penegakan prosedur standar (SOP), dan eksekusi teknis yang membutuhkan akurasi tinggi.'
    },
    poleB: {
      code: 'N',
      name: 'Intuition (Intuisi / Visioner)',
      tagline: 'Fokus pada pola tersembunyi, kemungkinan masa depan, dan gambaran besar.',
      traits: [
        'Gemar membaca makna tersirat, metafora puitis, dan analogi kreatif',
        'Tertarik pada teori filosofis, inovasi masa depan, dan pertanyaan "bagaimana jika..."',
        'Melihat keseluruhan pola (big picture) daripada terpaku pada satu detail kecil',
        'Mudah bosan jika harus mengerjakan rutinitas mekanis yang sama berulang kali'
      ],
      scenario: 'Ketika merakit barang baru, tipe Intuisi cenderung meletakkan buku manual dan langsung menebak sambungannya dengan menghubungkan pola bentuk secara instingtif.',
      workplace: 'Sangat menonjol dalam perancangan strategi jangka panjang, inovasi produk baru, penulisan kreatif, dan menghubungkan tren lintas industri.'
    },
    takeaway: 'Sensing melihat pohon-pohon individual secara detail di hadapannya, sedangkan Intuisi melihat keseluruhan bentang hutan dan ke mana arah pertumbuhannya.'
  },
  TF: {
    title: 'Pengambilan Keputusan: Pemikir (T) vs Perasa (F)',
    subtitle: 'Kompas utama yang Anda gunakan saat harus menimbang pilihan sulit dan menyelesaikan permasalahan.',
    poleA: {
      code: 'T',
      name: 'Thinking (Pemikir / Logis)',
      tagline: 'Membuat keputusan berbasis logika objektif, konsistensi aturan, dan analisis sistem.',
      traits: [
        'Mampu memisahkan emosi subjektif untuk membedah akar permasalahan secara netral',
        'Menjunjung tinggi keadilan yang setara bagi semua orang tanpa pilih kasih',
        'Komunikasi lugas, to the point, dan menghargai argumen yang konsisten secara nalar',
        'Berorientasi pada efisiensi solusi praktis (problem-solving)'
      ],
      scenario: 'Saat ada teman curhat mengalami kendala kerja, respon pertama tipe Pemikir adalah langsung menganalisis urutan kejadian secara objektif untuk memberikan solusi paling efektif.',
      workplace: 'Unggul dalam audit keuangan, negosiasi kontrak korporasi, pemrograman perangkat lunak, dan kepemimpinan saat terjadi krisis yang membutuhkan kepala dingin.'
    },
    poleB: {
      code: 'F',
      name: 'Feeling (Perasa / Empatis)',
      tagline: 'Membuat keputusan berbasis nilai moral kemanusiaan, empati batin, dan harmoni relasi.',
      traits: [
        'Mempertimbangkan bagaimana dampak suatu keputusan terhadap perasaan orang yang terlibat',
        'Berusaha menciptakan suasana damai, suportif, dan minim konflik antarindividu',
        'Komunikasi hangat, diplomatis, dan peka membaca suasana hati lawan bicara',
        'Berorientasi pada pemulihan emosional dan pembinaan keharmonisan kelompok'
      ],
      scenario: 'Saat ada teman curhat menangis, respon pertama tipe Perasa adalah mendengarkan dengan penuh kasih sayang, merangkul pundaknya, dan memvalidasi perasaannya terlebih dahulu.',
      workplace: 'Unggul dalam konseling psikologis, resolusi konflik sumber daya manusia (HR), mediasi sosial, pengajaran inspiratif, dan pembinaan komunitas.'
    },
    takeaway: 'Thinking bertanya: "Apakah keputusan ini masuk akal, logis, dan adil?", sedangkan Feeling bertanya: "Bagaimana keputusan ini mempengaruhi orang lain dan apakah selaras dengan nurani?".'
  },
  JP: {
    title: 'Pola Hidup & Kerja: Terencana (J) vs Fleksibel (P)',
    subtitle: 'Bagaimana Anda mengatur keseharian, menyikapi tenggat waktu (deadline), dan merespons perubahan rencana.',
    poleA: {
      code: 'J',
      name: 'Judging (Terencana / Terstruktur)',
      tagline: 'Menyukai kepastian (closure), jadwal teratur, dan menyelesaikan tugas lebih awal.',
      traits: [
        'Merasa tenang ketika rencana hari ini tersusun rapi dalam to-do list',
        'Tidak nyaman jika urusan penting dibiarkan menggantung tanpa kejelasan',
        'Menyicil pekerjaan dari jauh-jauh hari agar tidak panik menjelang deadline',
        'Sangat menghargai ketepatan waktu, komitmen janji, dan keteraturan ruang'
      ],
      scenario: 'Saat merencanakan liburan akhir tahun, mereka sudah memesan tiket pesawat, hotel, dan membuat jadwal itinerary per jam beberapa minggu sebelumnya.',
      workplace: 'Unggul dalam manajemen proyek terikat jadwal, kepatuhan tenggat waktu (deadline), pengorganisasian acara berskala besar, dan administrasi tertib.'
    },
    poleB: {
      code: 'P',
      name: 'Perceiving (Fleksibel / Adaptif)',
      tagline: 'Menyukai keterbukaan opsi, spontanitas petualangan, dan membiarkan hidup mengalir.',
      traits: [
        'Merasa terkekang jika seluruh jadwal dikunci mati tanpa ruang improvisasi',
        'Sangat adaptif dan tanggap menyesuaikan diri jika terjadi perubahan rencana mendadak',
        'Bekerja dengan ledakan energi spontan; inspirasi ajaib sering muncul saat mendekati batas akhir',
        'Senang mengeksplorasi berbagai alternatif baru sebelum mengunci keputusan'
      ],
      scenario: 'Saat liburan, mereka membeli tiket secara spontan, berangkat membawa ransel, dan baru mencari penginapan setelah tiba di stasiun kota tujuan.',
      workplace: 'Unggul dalam tanggap darurat, pekerjaan kreatif bebas, penyesuaian strategi di lapangan dinamis, dan pemecahan krisis tak terduga.'
    },
    takeaway: 'Judging menyukai kepastian dan menuntaskan rencana lebih cepat agar pikiran tenang, sedangkan Perceiving menyukai fleksibilitas agar opsi terbaik tetap terbuka.'
  }
};

const CATEGORY_ORDER = [
  {
    key: 'ANALYSTS',
    label: 'Analis',
    codeTag: 'NT',
    subtitle: 'Pemikir strategis, logis, dan konseptual',
    accentText: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    accentDot: 'bg-[#8B5CF6] dark:bg-[#C4B5FD]',
    cardHover: 'hover:border-[#8B5CF6]/50 dark:hover:border-violet-400/40',
    codeClass: 'text-[#7C3AED] dark:text-[#C4B5FD]'
  },
  {
    key: 'DIPLOMATS',
    label: 'Diplomat',
    codeTag: 'NF',
    subtitle: 'Berorientasi nilai, empati, dan harmoni',
    accentText: 'text-emerald-700 dark:text-[#6EE7B7]',
    accentDot: 'bg-emerald-500 dark:bg-[#6EE7B7]',
    cardHover: 'hover:border-emerald-400/60 dark:hover:border-[#6EE7B7]/40',
    codeClass: 'text-emerald-700 dark:text-[#6EE7B7]'
  },
  {
    key: 'SENTINELS',
    label: 'Pengawal',
    codeTag: 'SJ',
    subtitle: 'Terstruktur, teliti, dan dapat diandalkan',
    accentText: 'text-[#4F46E5] dark:text-indigo-300',
    accentDot: 'bg-[#6366F1] dark:bg-indigo-400',
    cardHover: 'hover:border-[#6366F1]/50 dark:hover:border-indigo-400/40',
    codeClass: 'text-[#4F46E5] dark:text-indigo-300'
  },
  {
    key: 'EXPLORERS',
    label: 'Penjelajah',
    codeTag: 'SP',
    subtitle: 'Adaptif, spontan, dan tanggap di lapangan',
    accentText: 'text-rose-700 dark:text-[#FB7185]',
    accentDot: 'bg-[#FB7185]',
    cardHover: 'hover:border-[#FB7185]/60 dark:hover:border-[#FB7185]/40',
    codeClass: 'text-rose-700 dark:text-[#FB7185]'
  }
];

const TYPES_BY_CATEGORY = Object.values(PERSONALITY_TYPES).reduce((acc, type) => {
  (acc[type.category] ||= []).push(type);
  return acc;
}, {});

const FILTER_TABS = [
  { key: 'ALL', label: 'Semua (16)' },
  ...CATEGORY_ORDER.map(({ key, label }) => ({ key, label }))
];

const MYTHS_AND_FACTS = [
  {
    myth: 'MBTI menentukan batas kemampuan atau bakat intelijensi seseorang.',
    fact: 'MBTI hanya memetakan preferensi kenyamanan alami, bukan kompetensi atau IQ. Orang dengan tipe apa pun bisa sukses di bidang profesi mana pun dengan latihan dan dedikasi.',
    icon: Target
  },
  {
    myth: 'Introvert pasti pemalu dan tidak memiliki jiwa kepemimpinan.',
    fact: 'Introversion berkaitan dengan cara mengisi ulang energi (internal), bukan kecemasan sosial. Banyak pemimpin visioner dunia adalah introvert (seperti Abraham Lincoln, Bill Gates, dan Eleanor Roosevelt).',
    icon: Users
  },
  {
    myth: 'Tipe Thinking tidak punya perasaan dan tipe Feeling tidak bisa berpikir logis.',
    fact: 'Semua manusia memiliki nalar dan emosi. Perbedaannya hanya pada kompas pertama yang diprioritaskan saat menimbang keputusan: logika objektif atau nilai empati kemanusiaan.',
    icon: Brain
  },
  {
    myth: 'Ada tipe kepribadian yang lebih unggul atau lebih sempurna dibanding yang lain.',
    fact: 'Setiap dari 16 tipe MBTI memiliki kekuatan luhur sekaligus titik buta alami. Kunci kematangan emosional adalah mengenali kekuatan diri dan menghormati perspektif tipe lain.',
    icon: ShieldCheck
  }
];

const EDITORIAL_FRAME_CLASS =
  'w-full flex-1 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 xl:border-x xl:border-[var(--border-subtle)] relative z-10';

function EditorialCrosshair({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`hidden xl:flex items-center justify-center w-3 h-3 text-[#6366F1]/35 dark:text-[#C4B5FD]/30 select-none pointer-events-none font-mono text-xs leading-none ${className}`}
    >
      +
    </span>
  );
}

export default function AboutMBTIPage({ onStartQuiz, totalQuestions = 40 }) {
  const [activeDimensionTab, setActiveDimensionTab] = useState('EI');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedTypeModal, setSelectedTypeModal] = useState(null);

  const shouldReduceMotion = useReducedMotion();

  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);
  const layer5Ref = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const currentDim = DIMENSION_DETAILS[activeDimensionTab];
  const visibleCategories =
    activeCategory === 'ALL'
      ? CATEGORY_ORDER
      : CATEGORY_ORDER.filter((cat) => cat.key === activeCategory);

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Top Scroll Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6EE7B7] z-50 pointer-events-none"
        />
      )}

      {/* ============================================================
          LAYER 1 (z-10): HERO + FONDASI TEORI CARL JUNG
      ============================================================ */}
      <EditorialCurtainSection
        zIndex={10}
        isFirst
        coveredByRef={layer2Ref}
        className="bg-[var(--bg-canvas)] bg-editorial-grid"
      >
        <div className="relative flex-1 flex flex-col">
          {/* Decorative backdrop */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="hidden md:block absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#6366F1]/14 via-[#8B5CF6]/12 to-[#6EE7B7]/10 dark:from-indigo-500/16 dark:via-violet-500/12 dark:to-transparent blur-3xl editorial-float-slow" />
            <div className="hidden xl:flex items-center justify-center absolute top-20 left-[4%] w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#8B5CF6] dark:text-[#C4B5FD] opacity-70 editorial-float-slow">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-8 sm:space-y-12 ${
              shouldReduceMotion ? 'py-10 sm:py-16 lg:py-22' : 'pt-10 sm:pt-16 lg:pt-20 pb-24 sm:pb-36 lg:pb-52'
            }`}
          >
            <EditorialCrosshair className="absolute top-3 -left-1.5" />
            <EditorialCrosshair className="absolute top-3 -right-1.5" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Hero Title & Action */}
              <div className="lg:col-span-7 space-y-5">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 text-xs font-semibold text-[#5B4FE0] dark:text-[#C4B5FD]"
                >
                  <span className="font-mono tabular-nums">01 · Ensiklopedi & Panduan</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C4B5FD] dark:bg-indigo-400/40" />
                  <span className="text-[var(--text-secondary)] font-medium">Teori Kepribadian MBTI</span>
                </motion.div>

                <motion.h1
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12] text-[clamp(1.875rem,4.3vw,3.5rem)] max-w-2xl"
                >
                  Mengenal Teori &amp; 4 Dimensi{' '}
                  <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#6366F1] dark:from-[#C4B5FD] dark:via-indigo-400 dark:to-[#8B5CF6] bg-clip-text text-transparent">
                    Kepribadian MBTI
                  </span>
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
                >
                  Pelajari konsep psikologi di balik preferensi alami manusia. Pahami bagaimana energi, cara menyerap informasi, pengambilan keputusan, dan gaya hidup Anda saling terhubung.
                </motion.p>

                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center gap-3 pt-1"
                >
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-[#6366F1] hover:bg-[#5457E0] shadow-lg shadow-[#6366F1]/22 dark:shadow-indigo-950/70 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Ikuti Tes {totalQuestions} Soal Sekarang</span>
                  </button>

                  <a
                    href="#interactive-dimensions"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[#5B4FE0] dark:hover:text-[#C4B5FD] bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#6366F1]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Eksplorasi 4 Dimensi</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">4 Dimensi Jung-Briggs</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span className="tabular-nums">16 Tipe Profil</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>4 Rumpun Temperamen</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>Panduan Refleksi Diri</span>
                </div>
              </div>

              {/* Editorial Card: Asal Usul Teori MBTI */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5"
              >
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[0_18px_42px_-22px_rgba(40,36,58,0.16)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
                  <div className="px-6 pt-5 pb-4 border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#6366F1]/10 via-[#8B5CF6]/6 to-transparent dark:from-indigo-500/18 dark:via-violet-500/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6366F1]/12 dark:bg-indigo-500/20 text-[#4F46E5] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#6366F1] dark:text-[#C4B5FD]">
                        Fondasi Sejarah · 1921
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                        Dari Mana Asal Usul Teori MBTI?
                      </h2>
                    </div>
                  </div>

                  <div className="p-6 space-y-3.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <p>
                      MBTI (<em>Myers-Briggs Type Indicator</em>) dikembangkan oleh psikolog ibu dan anak, <strong className="text-[var(--text-primary)]">Katharine Cook Briggs</strong> dan <strong className="text-[var(--text-primary)]">Isabel Briggs Myers</strong>, berlandaskan karya psikiater Swiss <strong className="text-[var(--text-primary)]">Carl Gustav Jung</strong> dalam buku <em>Psychological Types</em> (1921).
                    </p>
                    <p>
                      Prinsip utamanya adalah bahwa <strong className="text-[var(--text-primary)]">perilaku manusia yang tampak acak sebenarnya memiliki pola konsisten</strong> karena perbedaan cara seseorang menyerap informasi dan mengambil keputusan. MBTI tidak menilai kecerdasan atau moralitas, melainkan memetakan kenyamanan alami Anda.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 2 (z-20): EKSPLORASI INTERAKTIF 4 DIMENSI
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer2Ref}
        id="interactive-dimensions"
        zIndex={20}
        coveredByRef={layer3Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '10s' }}
              className="hidden md:block absolute -top-24 left-[8%] w-72 h-72 rounded-full bg-[#6366F1]/[0.05] dark:bg-indigo-500/[0.08] blur-3xl editorial-float-slow"
            />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-28 sm:pb-44 lg:pb-56'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <SectionHeader
                indexLabel="02 · Eksplorasi Mendalam"
                title="Empat Dimensi Spektrum MBTI"
                subtitle="Pilih salah satu pasangan dimensi untuk melihat perbedaan karakter, contoh situasi sehari-hari, dan penerapannya di dunia kerja."
              />

              {/* Segmented Dimension Selector with Sliding Pill */}
              <div
                role="tablist"
                aria-label="Pilih dimensi MBTI"
                className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar max-w-full self-start lg:self-end"
              >
                {DIMENSION_TABS.map((tab) => {
                  const isActive = activeDimensionTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDimensionTab(tab.id)}
                      className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                        isActive
                          ? 'text-[#FCFBFE]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutDimensionPill"
                          transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-2xs"
                        />
                      )}
                      <span className="relative z-10 font-mono font-bold">{tab.label}</span>
                      <span className="relative z-10 hidden sm:inline opacity-85">· {tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Dimension Content Card with Smooth Slide */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDimensionTab}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-5 sm:p-8 space-y-6"
              >
                <div className="pb-4 border-b border-[var(--border-subtle)] space-y-1.5">
                  <span className="font-mono text-xs font-bold text-[#6366F1] dark:text-[#C4B5FD]">
                    Sumbu Dimensi · {activeDimensionTab}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">
                    {currentDim.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {currentDim.subtitle}
                  </p>
                </div>

                {/* Side-by-side Poles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {/* Pole A */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#6366F1] text-[#FCFBFE] font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                        {currentDim.poleA.code}
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[var(--text-primary)]">{currentDim.poleA.name}</h4>
                        <p className="text-xs text-[#5B4FE0] dark:text-[#C4B5FD] italic">{currentDim.poleA.tagline}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <span className="font-bold text-[var(--text-primary)] text-xs tracking-wide block">
                        Karakteristik Utama
                      </span>
                      <ul className="space-y-2">
                        {currentDim.poleA.traits.map((t, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#6366F1] dark:text-[#C4B5FD] shrink-0 mt-0.5" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <p>
                        <strong className="text-[var(--text-primary)]">Situasi Nyata:</strong> {currentDim.poleA.scenario}
                      </p>
                      <p>
                        <strong className="text-[var(--text-primary)]">Di Lingkungan Kerja:</strong> {currentDim.poleA.workplace}
                      </p>
                    </div>
                  </div>

                  {/* Pole B */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#8B5CF6] text-[#FCFBFE] font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                        {currentDim.poleB.code}
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[var(--text-primary)]">{currentDim.poleB.name}</h4>
                        <p className="text-xs text-[#7C3AED] dark:text-[#C4B5FD] italic">{currentDim.poleB.tagline}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <span className="font-bold text-[var(--text-primary)] text-xs tracking-wide block">
                        Karakteristik Utama
                      </span>
                      <ul className="space-y-2">
                        {currentDim.poleB.traits.map((t, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] dark:text-[#C4B5FD] shrink-0 mt-0.5" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <p>
                        <strong className="text-[var(--text-primary)]">Situasi Nyata:</strong> {currentDim.poleB.scenario}
                      </p>
                      <p>
                        <strong className="text-[var(--text-primary)]">Di Lingkungan Kerja:</strong> {currentDim.poleB.workplace}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Takeaway */}
                <div className="pt-4 border-t border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-[var(--text-primary)]">Intisari Dimensi:</strong> {currentDim.takeaway}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 3 (z-30): EMPAT RUMPUN & KATALOG 16 TIPE KEPRIBADIAN
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer3Ref}
        id="about-types-section"
        zIndex={30}
        coveredByRef={layer4Ref}
        className="bg-[#EFECF6] dark:bg-[#12172E] bg-editorial-dots scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '8.8s' }}
              className="hidden xl:flex items-center justify-center absolute top-16 right-[4%] w-9 h-9 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[#6366F1] dark:text-[#C4B5FD] opacity-65 editorial-float-slow"
            >
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-28 sm:pb-44 lg:pb-56'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <SectionHeader
                indexLabel="03 · Rumpun & 16 Tipe Kepribadian"
                title="Empat Kelompok, Enam Belas Tipe"
                subtitle="16 tipe kepribadian terbagi ke dalam 4 rumpun besar yang memiliki dorongan motivasi serupa. Klik kartu mana saja untuk membaca profil lengkapnya."
              />

              {/* Interactive Category Filter Control */}
              <div
                role="tablist"
                aria-label="Filter kelompok kepribadian"
                className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar max-w-full self-start lg:self-end"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.key)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#FCFBFE]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutCategoryFilterPill"
                          transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-2xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Temperament Overview Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CATEGORY_ORDER.map((cat) => {
                const groupMeta = PERSONALITY_GROUPS[cat.key];
                const isSelected = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(isSelected ? 'ALL' : cat.key)}
                    className={`text-left p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#6366F1] dark:border-[#C4B5FD] shadow-sm'
                        : `border-[var(--border-subtle)] ${cat.cardHover}`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-xs font-bold ${cat.accentText}`}>
                        {cat.label} · {cat.codeTag}
                      </span>
                      <span className="text-[11px] text-[var(--text-secondary)] font-mono tabular-nums">
                        4 tipe
                      </span>
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-[var(--text-primary)] mt-1.5">
                      {groupMeta?.name || cat.label}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Category Groups & 4-Column Grids */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 sm:space-y-8"
              >
                {visibleCategories.map((cat) => {
                  const typesInGroup = TYPES_BY_CATEGORY[cat.key] || [];
                  return (
                    <div key={cat.key} className="space-y-3 sm:space-y-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2 pb-2 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2">
                          <span aria-hidden="true" className={`w-2 h-2 rounded-full ${cat.accentDot}`} />
                          <h3 className={`text-sm sm:text-base font-bold ${cat.accentText}`}>
                            {cat.label}{' '}
                            <span className="font-mono text-xs opacity-80">({cat.codeTag})</span>
                          </h3>
                        </div>
                        <span className="text-[11px] sm:text-xs text-[var(--text-secondary)]">
                          {cat.subtitle}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                        {typesInGroup.map((type, typeIdx) => (
                          <motion.div
                            key={type.code}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                              duration: 0.35,
                              delay: typeIdx * 0.045,
                              ease: [0.16, 1, 0.3, 1]
                            }}
                          >
                            <div
                              style={{ animationDelay: `${typeIdx * 0.35}s` }}
                              className={`h-full ${typeIdx % 2 === 0 ? 'editorial-float-card-even' : 'editorial-float-card-odd'}`}
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedTypeModal(type)}
                                className={`w-full h-full group text-left rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] ${cat.cardHover} p-3.5 sm:p-4 transition-all duration-150 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-md active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]`}
                              >
                                <div>
                                  <div className="flex items-baseline justify-between gap-1.5">
                                    <span className={`font-mono text-base sm:text-lg font-extrabold tracking-tight tabular-nums ${cat.codeClass}`}>
                                      {type.code}
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-45 group-hover:opacity-100 group-hover:text-[#6366F1] dark:group-hover:text-[#C4B5FD] group-hover:translate-x-0.5 transition-all shrink-0" />
                                  </div>
                                  <h4 className="mt-1 text-xs sm:text-sm font-bold text-[var(--text-primary)] line-clamp-1">
                                    {type.name}
                                  </h4>
                                  <p className="mt-1 text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                                    {type.tagline}
                                  </p>
                                </div>
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 4 (z-40): MITOS VS FAKTA MBTI
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer4Ref}
        id="myths-facts-section"
        zIndex={40}
        coveredByRef={layer5Ref}
        className="bg-[var(--bg-surface)] scroll-mt-20"
      >
        <div className="relative flex-1 flex flex-col">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] pointer-events-none">
            <div
              style={{ animationDuration: '10.5s' }}
              className="hidden md:block absolute -bottom-24 right-[10%] w-72 h-72 rounded-full bg-[#6EE7B7]/[0.12] dark:bg-[#6EE7B7]/[0.07] blur-3xl editorial-float-slow"
            />
          </div>

          <div
            className={`${EDITORIAL_FRAME_CLASS} space-y-7 sm:space-y-10 ${
              shouldReduceMotion ? 'py-12 sm:py-16 lg:py-22' : 'pt-12 sm:pt-20 lg:pt-24 pb-24 sm:pb-40 lg:pb-52'
            }`}
          >
            <EditorialCrosshair className="absolute top-6 -left-1.5" />
            <EditorialCrosshair className="absolute top-6 -right-1.5" />

            <SectionHeader
              indexLabel="04 · Mitos vs Fakta"
              title="Meluruskan Kesalahpahaman Seputar MBTI"
              subtitle="Gunakan hasil tes secara bijak untuk memahami kecenderungan diri, bukan untuk mengotak-ngotakkan atau membatasi potensi seseorang."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {MYTHS_AND_FACTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={idx}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#FB7185]/15 text-rose-700 dark:text-[#FB7185] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex items-start gap-2 text-xs sm:text-sm text-rose-700 dark:text-[#FB7185] font-semibold leading-relaxed">
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>Mitos: "{item.myth}"</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800 dark:text-[#6EE7B7] font-medium leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-[#6EE7B7]" />
                      <span className="text-[var(--text-secondary)]">
                        <strong className="text-emerald-700 dark:text-[#6EE7B7]">Fakta:</strong> {item.fact}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </EditorialCurtainSection>

      {/* ============================================================
          LAYER 5 (z-50): FINAL CTA CURTAIN SHEET
      ============================================================ */}
      <EditorialCurtainSection
        ref={layer5Ref}
        zIndex={50}
        isLast
        className="bg-[var(--bg-canvas)] py-12 sm:py-16 lg:py-22"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#28243A] via-[#312A5C] to-[#1D2442] dark:from-[#161B33] dark:via-indigo-950/90 dark:to-[#1D2442] text-[#F8FAFC] border border-[#C4B5FD]/20 px-5 py-10 sm:px-12 sm:py-16 text-center shadow-xl"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />
            <div
              aria-hidden="true"
              style={{ animationDuration: '9.5s' }}
              className="hidden sm:block absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#8B5CF6]/20 blur-3xl pointer-events-none editorial-float-slow"
            />
            <div
              aria-hidden="true"
              style={{ animationDuration: '11s', animationDelay: '1s' }}
              className="hidden sm:block absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#6366F1]/20 blur-3xl pointer-events-none editorial-float-slow"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#C4B5FD]">
                <Layers className="w-3.5 h-3.5" />
                <span>{totalQuestions} Pernyataan · Skala Likert 1–5</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
                Penasaran Seperti Apa Tipe Kepribadian Anda?
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Ikuti tes MBTI {totalQuestions} pernyataan di SiapaSih. Gratis, cepat, tanpa login, dan hasil dihitung secara dinamis.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-[#FCFBFE] bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5457E0] hover:to-[#7C4DFF] shadow-lg shadow-[#6366F1]/30 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Mulai Tes {totalQuestions} Pertanyaan</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </EditorialCurtainSection>

      {/* Shared Animated Personality Type Modal */}
      <PersonalityTypeModal
        type={selectedTypeModal}
        onClose={() => setSelectedTypeModal(null)}
        onStartQuiz={onStartQuiz}
        detailed
      />
    </div>
  );
}
