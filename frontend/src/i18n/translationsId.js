export const TRANSLATIONS_ID = {
    meta: {
      title: 'Psychora - Tes Kepribadian MBTI',
      description:
        'Aplikasi tes kepribadian MBTI interaktif dengan 93 pernyataan skala Likert 1–5, analisis 4 dimensi, deskripsi 16 tipe kepribadian, dan manajemen soal.'
    },
    common: {
      appLoading: 'Memuat inventori 93 soal MBTI...',
      welcomeLoading: 'Menyiapkan Psychora...',
      pageLoading: 'Memuat halaman...',
      analyzingAnswers: 'Menganalisis Jawaban Anda...',
      storageSaveError: 'Gagal menyimpan ke penyimpanan browser (kuota penuh atau diblokir).',
      close: 'Tutup',
      cancel: 'Batal',
      backToHome: 'Kembali ke Beranda',
      likertShort: 'Skala Likert 1–5'
    },
    confirmDialog: {
      defaultConfirm: 'Ya, Lanjutkan',
      defaultCancel: 'Batal',
      closeAria: 'Tutup'
    },
    toast: {
      closeAria: 'Tutup notifikasi'
    },
    navbar: {
      navAria: 'Navigasi utama',
      nav: {
        landing: 'Beranda',
        'about-mbti': 'Tentang MBTI',
        'how-it-works': 'Cara Kerja',
        result: 'Hasil Saya',
        admin: 'Kelola Soal'
      },
      themeToLight: 'Ganti ke Mode Terang',
      themeToDark: 'Ganti ke Mode Gelap',
      languageAria: 'Pilih bahasa',
      switchToId: 'Ganti bahasa ke Bahasa Indonesia',
      switchToEn: 'Ganti bahasa ke English',
      continueTitle: 'Lanjutkan tes yang sedang berjalan',
      continueLabel: 'Lanjutkan',
      startTest: 'Mulai Tes',
      saveAndExit: 'Simpan & Keluar',
      mobileStart: 'Mulai',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      mobileContinue: 'Lanjutkan Progres ({answered}/{total} Soal)'
    },
    footer: {
      description:
        'Aplikasi eksplorasi kepribadian MBTI interaktif dengan {total} pernyataan skala Likert 1–5 untuk memetakan preferensi energi, informasi, keputusan, dan gaya hidup Anda.',
      subline: '{total} Pernyataan · Skala Likert 1–5 · Tersimpan Lokal di Browser',
      dimensionsHeading: '4 Dimensi',
      dimensions: {
        EI: 'Ekstrovert vs Introvert',
        SN: 'Sensorik vs Intuisi',
        TF: 'Pemikir vs Perasa',
        JP: 'Terencana vs Fleksibel'
      },
      navigationHeading: 'Navigasi',
      nav: {
        landing: 'Beranda',
        'about-mbti': 'Tentang MBTI',
        'how-it-works': 'Cara Kerja',
        startQuiz: 'Mulai Tes ({total} Soal)',
        admin: 'Kelola Soal'
      },
      disclaimer:
        'Hasil tes merupakan eksplorasi preferensi kepribadian berdasarkan respon Anda pada {total} pernyataan dan bersifat reflektif, bukan diagnosis psikologis klinis atau penilaian mutlak.',
      copyright: '© {year} Psychora. Seluruh hak cipta dilindungi.',
      tagline: 'Instrumen Eksplorasi Preferensi MBTI'
    },
    heroPreview: {
      headerTitle: 'Pratinjau Kartu Hasil · 4 Dimensi',
      sampleAria: 'Contoh profil MBTI',
      caption:
        'Ilustrasi pratinjau kartu hasil — klik {codes} untuk melihat pergeseran spektrum.',
      groupLabels: {
        ANALYSTS: 'Analis · NT',
        DIPLOMATS: 'Diplomat · NF',
        SENTINELS: 'Pengawal · SJ',
        EXPLORERS: 'Penjelajah · SP'
      },
      poles: {
        E: 'Ekstrovert',
        I: 'Introvert',
        S: 'Sensorik',
        N: 'Intuisi',
        T: 'Pemikir',
        F: 'Perasa',
        J: 'Terencana',
        P: 'Fleksibel'
      }
    },
    personalityModal: {
      closeAria: 'Tutup detail tipe kepribadian',
      howOthersSeeYou: 'Di Mata Orang Sekitar',
      strengthsTitle: 'Kekuatan Utama',
      communicationTitle: 'Gaya Komunikasi',
      closeBtn: 'Tutup',
      startBtn: 'Mulai Tes Sekarang'
    },
    landing: {
      legacySessionBar: {
        title: 'Pembaruan Bank Soal ke {total} Pernyataan',
        desc: 'Ditemukan sesi tes lama dari bank soal versi sebelumnya. Agar hasil akurat, silakan mulai sesi baru dengan {total} pernyataan.',
        reasons: {
          legacy_version: {
            title: 'Pembaruan Bank Soal ke {total} Pernyataan',
            desc: 'Ditemukan sesi tes lama dari bank soal versi sebelumnya. Agar hasil akurat, silakan mulai sesi baru dengan {total} pernyataan.'
          },
          active_bank_changed: {
            title: 'Bank Soal Aktif Mengalami Perubahan',
            desc: 'Sebagian pertanyaan yang sudah dijawab pada sesi tersimpan kini dinonaktifkan atau dihapus melalui Kelola Soal. Silakan mulai sesi baru agar sesuai dengan {total} pernyataan aktif.'
          },
          invalid_session: {
            title: 'Data Sesi Tersimpan Tidak Lengkap',
            desc: 'Sesi tes tersimpan memiliki struktur data yang tidak lengkap atau tidak valid sehingga tidak dapat dilanjutkan. Silakan mulai sesi baru dengan {total} pernyataan.'
          }
        },
        dismiss: 'Abaikan',
        startFresh: 'Mulai Sesi Baru ({total} Soal)'
      },
      sessionBar: {
        incompleteTitle: 'Sesi Tes Sebelumnya Tersimpan',
        incompleteDescBefore: 'Anda telah menjawab',
        incompleteDescAfter: 'dari {total} pernyataan.',
        restart: 'Mulai Ulang',
        resume: 'Lanjutkan Tes',
        lastResultText: 'Hasil tes terakhir Anda tersimpan',
        viewResult: 'Lihat Hasil'
      },
      hero: {
        eyebrow: '01 · Eksplorasi Kepribadian',
        brandTag: 'Psychora MBTI',
        titleBefore: 'Pahami Pola Alami Dirimu Lewat',
        titleHighlight: 'Tes Kepribadian MBTI',
        subtitle:
          'Psychora membantu Anda memetakan cara memperoleh energi, memproses informasi, mengambil keputusan, dan menata keseharian melalui instrumen refleksi diri yang tenang dan terstruktur.',
        ctaResume: 'Lanjutkan Tes',
        ctaStart: 'Mulai Tes',
        ctaLearn: 'Pelajari MBTI',
        metaStatements: '{total} Pernyataan',
        metaLikert: 'Skala Likert 1–5',
        metaDimensions: '4 Dimensi Preferensi',
        metaNoReg: 'Tanpa Registrasi'
      },
      dimensionsSection: {
        indexLabel: '02 · Empat Dimensi',
        title: 'Empat Pasang Spektrum Preferensi',
        subtitle:
          'Setiap profil kepribadian terbentuk dari kecenderungan Anda di empat sumbu utama berikut.',
        learnMore: 'Penjelasan Lengkap di Tentang MBTI',
        summaries: {
          EI: 'Mengukur sumber pengisian energi mental Anda—dari interaksi luar yang aktif atau ketenangan refleksi batin.',
          SN: 'Menjelaskan fokus perhatian Anda saat menyerap informasi: fakta konkret yang nyata atau pola konseptual masa depan.',
          TF: 'Menggambarkan pertimbangan utama saat mengambil keputusan: analisis logis objektif atau nilai empati dan harmoni.',
          JP: 'Mencerminkan gaya menata keseharian dan pekerjaan: terstruktur dengan jadwal pasti atau fleksibel mengikuti situasi.'
        }
      },
      typesSection: {
        indexLabel: '03 · 16 Tipe Kepribadian',
        title: 'Empat Kelompok, Enam Belas Tipe',
        subtitle:
          'Kenali ringkasan tiap tipe kepribadian dari empat kategori utama. Klik kartu untuk membaca profil lengkapnya.',
        filterAria: 'Filter kategori kepribadian',
        allTab: 'Semua (16)',
        categories: {
          ANALYSTS: { label: 'Analis', subtitle: 'Pemikir strategis, logis, dan konseptual' },
          DIPLOMATS: { label: 'Diplomat', subtitle: 'Berorientasi nilai, empati, dan harmoni' },
          SENTINELS: { label: 'Pengawal', subtitle: 'Terstruktur, teliti, dan dapat diandalkan' },
          EXPLORERS: { label: 'Penjelajah', subtitle: 'Adaptif, spontan, dan tanggap di lapangan' }
        }
      },
      howItWorksSection: {
        indexLabel: '04 · Cara Kerja',
        title: 'Tiga Langkah Mengenal Kecenderunganmu',
        subtitle:
          'Alur tes dirancang ringkas agar Anda dapat menjawab secara reflektif dan memperoleh hasil tanpa proses berbelit.',
        detailLink: 'Detail Metodologi & FAQ',
        steps: {
          step1Title: '01 — Jawab {total} Pernyataan',
          step1Desc: 'Pengguna memberikan respons pada lima tingkat skala Likert.',
          step2Title: '02 — Sistem Mengolah Jawaban',
          step2Desc: 'Jawaban dikelompokkan ke dalam empat pasangan dimensi preferensi.',
          step3Title: '03 — Kenali Kecenderunganmu',
          step3Desc: 'Pengguna mendapatkan gambaran tipe dan penjelasan hasil.'
        }
      },
      ctaSection: {
        badge: '{total} Pernyataan · Skala Likert 1–5',
        title: 'Siap Mengenali Kecenderungan Kepribadianmu?',
        subtitle:
          'Luangkan beberapa menit untuk menjawab {total} pernyataan secara jujur dan lihat pemetaan preferensi Anda pada empat dimensi MBTI.',
        ctaResume: 'Lanjutkan Tes Sekarang',
        ctaStart: 'Mulai Tes Sekarang'
      }
    },
    about: {
      hero: {
        eyebrow: '01 · Ensiklopedi & Panduan',
        eyebrowSub: 'Teori Kepribadian MBTI',
        titleBefore: 'Mengenal Teori & 4 Dimensi',
        titleHighlight: 'Kepribadian MBTI',
        subtitle:
          'Pelajari konsep psikologi di balik preferensi alami manusia. Pahami bagaimana energi, cara menyerap informasi, pengambilan keputusan, dan gaya hidup Anda saling terhubung.',
        ctaQuiz: 'Ikuti Tes {total} Soal Sekarang',
        ctaExplore: 'Eksplorasi 4 Dimensi',
        meta: [
          '4 Dimensi Jung-Briggs',
          '16 Tipe Profil',
          '4 Rumpun Temperamen',
          'Panduan Refleksi Diri'
        ]
      },
      historyCard: {
        badge: 'Fondasi Sejarah · 1921',
        title: 'Dari Mana Asal Usul Teori MBTI?',
        p1: 'MBTI (Myers-Briggs Type Indicator) dikembangkan oleh psikolog ibu dan anak, Katharine Cook Briggs dan Isabel Briggs Myers, berlandaskan karya psikiater Swiss Carl Gustav Jung dalam buku Psychological Types (1921).',
        p2: 'Prinsip utamanya adalah bahwa perilaku manusia yang tampak acak sebenarnya memiliki pola konsisten karena perbedaan cara seseorang menyerap informasi dan mengambil keputusan. MBTI tidak menilai kecerdasan atau moralitas, melainkan memetakan kenyamanan alami Anda.'
      },
      dimensionsSection: {
        indexLabel: '02 · Eksplorasi Mendalam',
        title: 'Empat Dimensi Spektrum MBTI',
        subtitle:
          'Pilih salah satu pasangan dimensi untuk melihat perbedaan karakter, contoh situasi sehari-hari, dan penerapannya di dunia kerja.',
        tabAria: 'Pilih dimensi MBTI',
        tabNames: {
          EI: 'Orientasi Energi',
          SN: 'Pengolahan Informasi',
          TF: 'Pengambilan Keputusan',
          JP: 'Gaya Hidup & Kerja'
        },
        axisPrefix: 'Sumbu Dimensi · {axis}',
        traitsHeading: 'Karakteristik Utama',
        scenarioLabel: 'Situasi Nyata:',
        workplaceLabel: 'Di Lingkungan Kerja:',
        takeawayLabel: 'Intisari Dimensi:'
      },
      typesSection: {
        indexLabel: '03 · Rumpun & 16 Tipe Kepribadian',
        title: 'Empat Kelompok, Enam Belas Tipe',
        subtitle:
          '16 tipe kepribadian terbagi ke dalam 4 rumpun besar yang memiliki dorongan motivasi serupa. Klik kartu mana saja untuk membaca profil lengkapnya.',
        filterAria: 'Filter kelompok kepribadian',
        allTab: 'Semua (16)',
        typeCountLabel: '4 tipe'
      },
      mythsSection: {
        indexLabel: '04 · Mitos vs Fakta',
        title: 'Meluruskan Kesalahpahaman Seputar MBTI',
        subtitle:
          'Gunakan hasil tes secara bijak untuk memahami kecenderungan diri, bukan untuk mengotak-ngotakkan atau membatasi potensi seseorang.',
        mythPrefix: 'Mitos:',
        factPrefix: 'Fakta:',
        items: [
          {
            myth: 'MBTI menentukan batas kemampuan atau bakat intelijensi seseorang.',
            fact: 'MBTI hanya memetakan preferensi kenyamanan alami, bukan kompetensi atau IQ. Orang dengan tipe apa pun bisa sukses di bidang profesi mana pun dengan latihan dan dedikasi.'
          },
          {
            myth: 'Introvert pasti pemalu dan tidak memiliki jiwa kepemimpinan.',
            fact: 'Introversion berkaitan dengan cara mengisi ulang energi (internal), bukan kecemasan sosial. Banyak pemimpin visioner dunia adalah introvert (seperti Abraham Lincoln, Bill Gates, dan Eleanor Roosevelt).'
          },
          {
            myth: 'Tipe Thinking tidak punya perasaan dan tipe Feeling tidak bisa berpikir logis.',
            fact: 'Semua manusia memiliki nalar dan emosi. Perbedaannya hanya pada kompas pertama yang diprioritaskan saat menimbang keputusan: logika objektif atau nilai empati kemanusiaan.'
          },
          {
            myth: 'Ada tipe kepribadian yang lebih unggul atau lebih sempurna dibanding yang lain.',
            fact: 'Setiap dari 16 tipe MBTI memiliki kekuatan luhur sekaligus titik buta alami. Kunci kematangan emosional adalah mengenali kekuatan diri dan menghormati perspektif tipe lain.'
          }
        ]
      },
      ctaSection: {
        badge: '{total} Pernyataan · Skala Likert 1–5',
        title: 'Penasaran Seperti Apa Tipe Kepribadian Anda?',
        subtitle:
          'Ikuti tes MBTI {total} pernyataan di Psychora. Gratis, cepat, tanpa login, dan hasil dihitung secara dinamis.',
        button: 'Mulai Tes {total} Pertanyaan'
      }
    },
    howItWorks: {
      banner: {
        badge: 'Metodologi & Transparansi Sistem',
        titleBefore: 'Bagaimana Tes MBTI {total} Soal',
        titleHighlight: 'Bekerja & Dihitung?',
        subtitle:
          'Transparansi penuh mengenai cara pengumpulan respon, kalkulasi persentase spektrum, hingga pembentukan profil kepribadian 4 huruf Anda.',
        ctaStart: 'Mulai Pengerjaan Tes',
        ctaLearn: 'Pelajari 4 Tahapan'
      },
      stepsSection: {
        badge: 'Alur Pengolahan',
        title: 'Empat Tahap Dari Pertanyaan ke Hasil',
        subtitle:
          'Sistem bekerja secara otomatis dan konsisten dari awal hingga akhir tanpa intervensi data acak.',
        stageLabel: 'Tahap',
        steps: [
          {
            number: '01',
            title: 'Pengerjaan {total} Butir Pernyataan Spontan',
            badge: 'Langkah Pertama',
            desc: 'Setiap butir menyajikan pernyataan reflektif yang lugas dengan skala persetujuan 1 hingga 5.',
            details: [
              'Tidak ada jawaban "benar" atau "salah" dalam tes kepribadian.',
              'Pilih skala dari Sangat Tidak Sesuai (1) hingga Sangat Sesuai (5) yang paling mencerminkan reaksi alami Anda, bukan yang dianggap ideal secara sosial.',
              'Estimasi pengerjaan rata-rata adalah 5 hingga 8 menit.'
            ]
          },
          {
            number: '02',
            title: 'Pemetaan Jawaban ke 4 Sumbu Dimensi',
            badge: 'Proses Data',
            desc: 'Sistem memetakan intensitas persetujuan Anda ke masing-masing kutub preferensi MBTI secara seimbang dan terstruktur.',
            details: [
              '{eiCount} Butir mengukur sumbu E vs I (Orientasi Aliran Energi)',
              '{snCount} Butir mengukur sumbu S vs N (Cara Pengolahan Informasi)',
              '{tfCount} Butir mengukur sumbu T vs F (Kriteria Pengambilan Keputusan)',
              '{jpCount} Butir mengukur sumbu J vs P (Gaya Hidup & Struktur Waktu)',
              'Urutan pernyataan diacak per sesi (Fisher–Yates) dan jawaban tersimpan tetap merujuk pada ID soal masing-masing.'
            ]
          },
          {
            number: '03',
            title: 'Kalkulasi Rata-Rata Kutub & Anti Duplikasi',
            badge: 'Algoritma Scoring',
            desc: 'Algoritma scoring menghitung nilai rata-rata (mean) pada tiap kutub dimensi agar perbandingan tetap adil meski jumlah butir antarkutub berbeda.',
            details: [
              'Rumus: Rata-rata Kutub = Total Skor Kutub ÷ Jumlah Butir Kutub Terjawab (skala 1.00–5.00).',
              'Integritas Jawaban: Jika Anda kembali dan mengubah jawaban, skor lama otomatis ditimpa tanpa terhitung ganda.',
              'Skor Seimbang (?): Jika rata-rata kedua kutub sama persis, dimensi ditandai "?" sebagai kecenderungan seimbang tanpa memaksa satu huruf dominan.'
            ]
          },
          {
            number: '04',
            title: 'Kompilasi 4 Huruf & Rekomendasi Karakter',
            badge: 'Hasil Akhir',
            desc: 'Empat kutub dominan digabungkan menjadi kode tipe MBTI unik Anda (contoh: INTJ, ENFP, dll).',
            details: [
              'Tampilan tipe 4 huruf lengkap dengan julukan dan gambaran kepribadian mendalam.',
              'Visualisasi grafik persentase 4 dimensi memanjang ke samping.',
              'Kartu analisis: Kekuatan Utama, Area Pengembangan, Gaya Komunikasi, dan Jalur Karier yang selaras.',
              'Opsi mengunduh laporan PDF lengkap, membagikan hasil ke teman, atau menyalin ringkasan ke clipboard.'
            ]
          }
        ]
      },
      tipsSection: {
        badge: 'Panduan Menjawab',
        title: 'Petunjuk Agar Hasil Maksimal & Autentik',
        subtitle:
          'Hasil tes mencerminkan kejujuran respon Anda. Simak tips sederhana berikut:',
        doTitle: 'Yang Sangat Disarankan (DO)',
        doSubtitle: 'Membantu hasil merefleksikan diri asli Anda',
        doItems: [
          'Jawablah berdasarkan diri Anda yang sebenarnya hari ini, bukan siapa yang Anda inginkan menjadi di masa depan.',
          'Percayai respon spontan pertama dalam 5-10 detik untuk setiap soal.',
          'Kerjakan di tempat yang santai dan bebas dari gangguan bising.'
        ],
        dontTitle: "Yang Perlu Dihindari (DON'T)",
        dontSubtitle: 'Dapat membuat hasil menjadi bias',
        dontItems: [
          'Jangan berpikir terlalu rumit seolah sedang mengerjakan ujian akademis.',
          'Hindari memilih jawaban hanya untuk menyenangkan atasan, orang tua, atau pasangan.',
          'Jangan terburu-buru; Anda dapat keluar kapan saja karena progres tersimpan otomatis di browser.'
        ]
      },
      privacyCard: {
        title: 'Privasi 100% Terjaga di Browser Anda',
        desc: 'Seluruh data pengerjaan, jawaban soal, dan hasil kepribadian disimpan langsung di penyimpanan lokal (LocalStorage) perangkat Anda. Kami tidak meminta nama lengkap, email, nomor HP, atau data pribadi lainnya.',
        badge: 'Tanpa Server Tracking'
      },
      faqSection: {
        badge: 'Tanya Jawab',
        title: 'Pertanyaan yang Sering Diajukan',
        subtitle: 'Jawaban seputar teknis pengerjaan dan interpretasi hasil tes Psychora.',
        items: [
          {
            q: 'Berapa lama waktu yang dibutuhkan untuk menyelesaikan tes {total} soal ini?',
            a: 'Rata-rata pengguna menyelesaikan seluruh {total} pernyataan dalam waktu 5 hingga 8 menit. Anda dapat mengerjakannya dengan santai karena sistem secara otomatis menyimpan jawaban setiap kali Anda memilih skala.'
          },
          {
            q: 'Apakah tes ini benar-benar gratis dan tanpa registrasi?',
            a: 'Ya, 100% gratis tanpa biaya tersembunyi dan tanpa perlu mendaftar email atau akun. Anda dapat langsung mengklik tombol "Mulai Tes" dan melihat hasil lengkap seketika.'
          },
          {
            q: 'Apakah data jawaban dan hasil tes saya aman?',
            a: 'Sangat aman. Seluruh progres dan hasil tes diproses dan disimpan secara eksklusif di penyimpanan lokal (LocalStorage) browser Anda. Tidak ada data pribadi yang dikirim atau dijual ke server eksternal.'
          },
          {
            q: 'Bagaimana jika tab browser saya tidak sengaja tertutup saat tes sedang berlangsung?',
            a: 'Jangan khawatir! Jawaban Anda tersimpan otomatis. Cukup buka kembali situs ini, dan di halaman utama akan muncul banner "Lanjutkan Tes" beserta informasi nomor soal terakhir yang Anda jawab.'
          },
          {
            q: 'Apakah tipe kepribadian MBTI seseorang bisa berubah di kemudian hari?',
            a: 'Preferensi dasar manusia umumnya cukup stabil, namun hasil tes dapat sedikit bergeser seiring pertumbuhan usia, perubahan fase hidup, atau pengalaman krisis yang mendewasakan cara kita berpikir dan bersikap.'
          },
          {
            q: 'Apakah hasil tes ini bisa digunakan sebagai diagnosis medis atau psikologis klinis?',
            a: 'Tidak. Psychora adalah instrumen inventori refleksi diri untuk memetakan kecenderungan preferensi komunikasi dan gaya hidup. Ini bukan alat diagnosis gangguan kejiwaan atau penilaian mutlak batas kemampuan manusia.'
          }
        ]
      },
      bottomCta: {
        title: 'Sudah Paham Caranya? Mari Mulai Tesnya!',
        subtitle:
          '{total} pertanyaan inventori kepribadian siap menanti Anda. Tidak perlu persiapan khusus, cukup luangkan 5-8 menit waktu santai Anda.',
        button: 'Mulai Tes MBTI ({total} Soal)'
      },
      simulator: {
        eyebrow: 'SIMULATOR MESIN SKORING',
        stagePrefix: 'Tahap',
        stageNames: ['Distribusi', 'Skala Likert', 'Rata-Rata Kutub', 'Sintesis 4 Huruf'],
        distTitle: 'Proporsi {total} Butir Lintas 4 Dimensi',
        distNote: 'Urutan soal diacak tiap sesi (Fisher-Yates), namun setiap jawaban tetap terikat pada ID soal.',
        likertTitle: 'Simulasi Bobot Skala 1–5',
        likertHint: 'Klik skala di bawah untuk melihat bagaimana skor dipetakan:',
        likertLabels: ['Sangat Tidak Sesuai', 'Tidak Sesuai', 'Netral', 'Sesuai', 'Sangat Sesuai'],
        likertDirect: 'Skor Kutub Langsung',
        likertReverse: 'Butir Terbalik (6 − n)',
        meanTitle: 'Perbandingan Rata-Rata Kutub (Mean)',
        meanHint: 'Geser contoh skor atau uji kondisi seri (?):',
        meanTieBtn: 'Simulasi Skor Seri (?)',
        meanTieActive: 'Mode Seri Aktif',
        meanTieNote: 'Rata-rata identik -> ditandai "?" tanpa memaksa pemenang.',
        synthTitle: 'Hasil Akhir: Kode Kepribadian 4 Huruf',
        synthNote: 'Setiap huruf diambil dari kutub dengan rata-rata lebih tinggi di tiap sumbu.',
        pairedDoLabel: 'Lakukan',
        pairedDontLabel: 'Hindari',
        faqCountLabel: '{count} Pertanyaan'
      }
    },
    quiz: {
      emptyState: {
        title: 'Tidak Ada Pertanyaan Aktif',
        desc: 'Daftar pertanyaan belum dimuat atau seluruh pertanyaan dalam status non-aktif.',
        backBtn: 'Kembali ke Beranda'
      },
      legacySession: {
        title: 'Sesi Tes Lama Perlu Diperbarui',
        desc: 'Tersimpan sesi dari versi bank soal sebelumnya. Karena Psychora kini menggunakan instrumen {total} pernyataan yang diperbarui, sesi lama tidak dapat digabungkan dengan sistem penilaian terbaru.',
        reasons: {
          legacy_version: {
            title: 'Sesi Tes Lama Perlu Diperbarui',
            desc: 'Tersimpan sesi dari versi bank soal sebelumnya. Karena Psychora kini menggunakan instrumen {total} pernyataan yang diperbarui, sesi lama tidak dapat digabungkan dengan sistem penilaian terbaru.'
          },
          active_bank_changed: {
            title: 'Bank Soal Aktif Telah Berubah',
            desc: 'Pertanyaan yang sebelumnya Anda jawab pada sesi ini kini dinonaktifkan atau dihapus melalui Kelola Soal. Untuk menjaga keakuratan skor, silakan mulai sesi baru dengan {total} pernyataan aktif.'
          },
          invalid_session: {
            title: 'Data Sesi Tidak Valid atau Tidak Lengkap',
            desc: 'Sesi yang tersimpan memiliki data tidak lengkap (seperti urutan soal atau indeks yang rusak) sehingga tidak dapat dilanjutkan. Silakan mulai sesi baru dengan {total} pernyataan.'
          }
        },
        backBtn: 'Kembali ke Beranda',
        startFreshBtn: 'Mulai Sesi Baru ({total} Soal)'
      },
      progressBar: {
        prevTitle: 'Kembali ke soal sebelumnya',
        prevLabel: 'Sebelumnya',
        question: 'Pertanyaan',
        of: 'dari {total}',
        answered: '{count} terjawab',
        gridTitle: 'Buka daftar nomor pertanyaan',
        gridLabel: 'Daftar Soal'
      },
      questionCard: {
        missingTitle: 'Pernyataan Pertanyaan Tidak Tersedia',
        missingDescBefore: 'Data pernyataan (statement) tidak ditemukan atau kosong pada item',
        missingDescAfter: 'Pastikan format JSON pertanyaan valid.',
        prevTitle: 'Kembali ke pertanyaan sebelumnya untuk mengubah jawaban',
        prevLabel: 'Sebelumnya',
        badge: 'Preferensi MBTI',
        promptHint: 'Pilih respon yang paling alami untukmu',
        savedLabel: 'Jawaban tersimpan:',
        changeHint: 'Kamu dapat memilih opsi lain jika ingin mengubah jawaban',
        footerHint:
          'Jawab secara spontan berdasarkan kecenderungan alami, bukan apa yang dianggap ideal.',
        likertOptions: [
          { value: 1, label: 'Sangat tidak sesuai' },
          { value: 2, label: 'Tidak sesuai' },
          { value: 3, label: 'Netral' },
          { value: 4, label: 'Sesuai' },
          { value: 5, label: 'Sangat sesuai' }
        ]
      },
      navBar: {
        prevLabel: 'Sebelumnya',
        prevDisabledTitle: 'Ini adalah pertanyaan pertama',
        prevEnabledTitle:
          'Kembali ke pertanyaan sebelumnya untuk mengubah jawaban (Shortcut: Panah Kiri)',
        saveSession: 'Simpan Sesi',
        finishTest: 'Selesaikan Tes',
        next: 'Berikutnya'
      },
      gridModal: {
        title: 'Navigasi Nomor Soal',
        subtitle: '{answered} dari {total} pertanyaan telah dijawab',
        closeAria: 'Tutup',
        legendAnswered: 'Sudah dijawab',
        legendActive: 'Soal aktif',
        legendUnanswered: 'Belum dijawab',
        footerHint: 'Klik nomor untuk langsung berpindah pertanyaan.',
        closeBtn: 'Tutup'
      },
      exitConfirm: {
        title: 'Simpan & Keluar dari Tes?',
        message:
          'Progres Anda ({answered} dari {total} soal) tersimpan secara aman di browser ini. Anda dapat melanjutkannya kapan saja.',
        confirmLabel: 'Simpan & Keluar',
        cancelLabel: 'Tetap di Tes'
      },
      incompleteDialog: {
        title: 'Masih Ada Pertanyaan yang Belum Dijawab',
        message:
          'Anda baru menjawab {answered} dari {total} pertanyaan. Tes MBTI {total} soal membutuhkan seluruh pertanyaan terjawab untuk kalkulasi tipe 4 huruf yang akurat.',
        confirmLabel: 'Lompat ke Soal yang Kosong',
        cancelLabel: 'Tutup'
      }
    },
    result: {
      emptyState: {
        title: 'Hasil Belum Tersedia',
        desc: 'Silakan selesaikan seluruh pertanyaan tes terlebih dahulu untuk melihat hasil kepribadian.',
        backBtn: 'Kembali ke Beranda'
      },
      header: {
        badge: 'Hasil Tes Kepribadian {total} Pertanyaan',
        title: 'Profil Kepribadian Anda',
        subtitle: 'Dihitung berdasarkan {answered} respons preferensi Anda • {date}'
      },
      answeredOfTotal: '{answered} / {total} Soal Terjawab',
      share: {
        title: 'Tipe MBTI Saya: {type} ({name})',
        balancedTitle: 'Hasil Preferensi Psychora Saya: {type}',
        text:
          'Hasil Eksplorasi Preferensi Psychora:\n' +
          'Profil: {type} - {name}\n' +
          '"{tagline}"\n\n' +
          'Perbandingan 4 Dimensi:\n' +
          '• E/I: {ePct}% E vs {iPct}% I\n' +
          '• S/N: {sPct}% S vs {nPct}% N\n' +
          '• T/F: {tPct}% T vs {fPct}% F\n' +
          '• J/P: {jPct}% J vs {pPct}% P\n\n' +
          'Ikuti asesmen reflektif {total} pernyataan di Psychora!',
        balancedText:
          'Hasil Eksplorasi Preferensi Psychora:\n' +
          'Kode Preferensi: {type} (memiliki dimensi seimbang)\n\n' +
          'Rata-rata Skor per Kutub (skala 1–5):\n' +
          '• E/I: {eiLine}\n' +
          '• S/N: {snLine}\n' +
          '• T/F: {tfLine}\n' +
          '• J/P: {jpLine}\n\n' +
          'Ikuti asesmen reflektif {total} pernyataan di Psychora!',
        openedToast: 'Berhasil membuka menu berbagi!',
        copiedToast: 'Ringkasan hasil berhasil disalin ke clipboard!',
        copyFailedToast: 'Gagal menyalin ke clipboard.'
      },
      pdf: {
        downloadedToast: 'Laporan PDF berhasil diunduh ke perangkat Anda!',
        failedToast: 'Gagal membuat dokumen PDF. Silakan coba lagi.'
      },
      buttons: {
        pdfTitle: 'Unduh laporan lengkap dalam format PDF',
        pdfCreating: 'Membuat PDF...',
        pdfDownload: 'Unduh PDF',
        pdfDownloading: 'Mengunduh...',
        copied: 'Tersalin',
        share: 'Bagikan Hasil',
        copyTitle: 'Salin ringkasan ke clipboard',
        copyAria: 'Salin ringkasan',
        home: 'Beranda',
        retake: 'Tes Ulang'
      },
      tieResult: {
        badge: 'Preferensi Seimbang (?)',
        title: 'Kecenderungan Belum Mengerucut pada Satu Tipe',
        tagline: 'Salah satu atau beberapa dimensi Anda menunjukkan skor rata-rata yang sama kuat di kedua kutub.',
        overviewTitle: 'Penjelasan Hasil Preferensi Seimbang',
        overviewP1:
          'Kode {type} menunjukkan adanya dimensi dengan skor rata-rata yang persis seimbang pada sumbu: {axes}. Artinya, pada dimensi tersebut respon Anda saat ini belum menunjukkan kecenderungan yang lebih kuat ke salah satu kutub.',
        overviewP2:
          'Agar tetap objektif, Psychora menandai dimensi seimbang tersebut dengan tanda "?" dan tidak memaksakan pemilihan salah satu dari 16 profil kepribadian tetap.',
        calloutTitle: 'Mengapa Profil Tunggal Tidak Dipaksakan?',
        calloutDesc:
          'Memilih huruf secara acak atau memaksa aturan bawaan saat kedua kutub bernilai sama persis berisiko menghasilkan deskripsi yang kurang mewakili respon Anda yang sebenarnya. Anda tetap dapat meninjau rincian skor rata-rata per dimensi di bawah.',
        axisSummaryTitle: 'Ringkasan Kecenderungan per Dimensi',
        axisSummarySubtitle: 'Perbandingan skor rata-rata skala 1.00–5.00 pada tiap sumbu',
        clearAvgNote: 'Rata-rata: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        balancedTag: 'Seimbang (?) — Belum menunjukkan kecenderungan dominan',
        balancedAvgNote: 'Rata-rata sama kuat: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        guidanceTitle: 'Panduan Refleksi Hasil Seimbang',
        guidanceSubtitle: 'Cara memaknai dimensi yang bertanda "?"',
        guidanceItems: [
          'Kondisi seimbang berarti Anda nyaman menggunakan kedua kutub secara situasional sesuai konteks yang dihadapi.',
          'Tinjau skor rata-rata pada tiap kartu dimensi di bawah untuk melihat perbedaan di masing-masing sumbu.',
          'Jika ingin meninjau ulang pernyataan tertentu secara lebih tenang, Anda dapat mengulang sesi tes kapan saja.',
          'Instrumen ini merupakan eksplorasi preferensi independen yang terinspirasi kerangka MBTI, bukan instrumen MBTI resmi atau diagnosis psikologis klinis.'
        ]
      },
      sections: {
        overviewTitle: 'Gambaran Karakter & Esensi Kepribadian',
        howOthersSeeTitle: 'Bagaimana Orang Lain Memandang Anda',
        distTitle: 'Perbandingan Rata-Rata Empat Dimensi Preferensi',
        distSubtitle: 'Dihitung dari {answered} butir soal • Perbandingan skor rata-rata (1.00–5.00)',
        guideTitle: 'Cara Membaca Skor Rata-Rata & Rasio Spektrum',
        guideDesc:
          'Skor tiap kutub dihitung dari rata-rata jawaban Anda (skala 1.00–5.00), bukan probabilitas atau nilai benar-salah. Persentase pada batang spektrum hanya menggambarkan proporsi perbandingan rata-rata antarkutub dalam satu dimensi. Jika kedua kutub memiliki rata-rata sama persis, dimensi ditandai "?" sebagai hasil seimbang.',
        strengthsTitle: 'Kekuatan Utama (Superpower)',
        strengthsSubtitle: 'Potensi alami yang menjadi modal keberhasilan Anda',
        growthTitle: 'Area Pengembangan Diri',
        growthSubtitle: 'Tantangan yang dapat ditingkatkan secara bertahap',
        commTitle: 'Gaya Komunikasi & Interaksi',
        commSubtitle: 'Bagaimana Anda menyampaikan pesan, berdiskusi, dan merespons lawan bicara',
        decisionTitle: 'Pola Pengambilan Keputusan',
        commExamplesLabel: 'Contoh Situasi & Dinamika Interaksi:',
        workTitle: 'Gaya Kerja & Rekomendasi Karier',
        workSubtitle: 'Lingkungan, ritme kolaborasi, dan peran yang mendukung produktivitas optimal',
        workEnvExamplesLabel: 'Dinamika Lingkungan Kerja Ideal:',
        careerExamplesLabel: 'Contoh Peran & Alasan Kecocokan:',
        careerPathsLabel: 'Contoh Bidang yang Selaras:',
        tipsTitle: 'Tips Praktis Keseharian untuk Tipe {code}',
        tipsSubtitle: '6 Langkah sederhana yang bisa langsung Anda praktekkan mulai hari ini',
        actionLabel: 'Aksi #{num}',
        instrumentDisclaimer:
          'Catatan Metodologi: Psychora menggunakan instrumen eksplorasi preferensi independen yang terinspirasi oleh kerangka preferensi MBTI—bukan instrumen MBTI resmi dan tidak ditujukan sebagai diagnosis klinis atau validasi psikometrik formal.',
        bottomTitle: 'Simpan atau Ulangi Tes',
        bottomDesc:
          'Anda dapat mengunduh dokumen laporan PDF atau mengulang tes dari soal pertama.'
      },
      interactive: {
        tabEssence: 'Intisari Diri',
        tabOthers: 'Di Mata Orang Lain',
        spectrumEyebrow: '01 — SPEKTRUM EMPAT DIMENSI',
        spectrumPickHint: 'Klik salah satu sumbu untuk membedah rincian rata-rata tiap kutub:',
        showAllAxes: 'Tampilkan Semua 4 Sumbu',
        showSingleAxis: 'Fokus 1 Sumbu',
        dossierEyebrow: '02 — DOSIER KARAKTER',
        dossierTitle: 'Kenali Diri Lebih Dalam',
        dossierSubtitle: 'Telusuri kekuatan, gaya interaksi, hingga tokoh nyata dengan arketipe serupa tanpa tumpukan teks.',
        dossierTabs: {
          strengths: 'Kekuatan & Tantangan',
          work: 'Komunikasi & Karier',
          figures: 'Tokoh & Aksi Harian'
        },
        relateHint: 'Klik poin yang paling menggambarkan dirimu ({count} ditandai)',
        figuresTitle: 'Tokoh Terkenal dengan Tipe {code}',
        figuresSubtitle: 'Figur publik dan tokoh sejarah yang kerap dikaitkan dengan pola pikir {code}.',
        figuresNote: 'Klasifikasi tokoh bersifat ilustratif berdasarkan biografi publik mereka.',
        figuresExampleLabel: 'Jejak & Contoh Nyata',
        ctaEyebrow: '03 — LANGKAH SELANJUTNYA'
      },
      retakeConfirm: {
        title: 'Ulangi Tes dari Awal?',
        message:
          'Sesi jawaban saat ini akan di-reset dan Anda akan mulai mengerjakan {total} pertanyaan acak dari nomor 1. Skor lama tidak akan mempengaruhi sesi baru.',
        confirmLabel: 'Ya, Mulai Ulang',
        cancelLabel: 'Batal'
      }
    },
    dimensionBar: {
      totalQuestions: 'Total butir:',
      responses: '{count} butir',
      dominantBadge: 'Dominan: {name} ({percent}%)',
      dominantBadgeAvg: 'Cenderung: {name} ({avg}/5)',
      tieBadge: 'Seimbang (?)',
      dominantTag: 'Cenderung',
      avgLabel: 'Rata-rata: {avg} / 5.00',
      itemCountLabel: '{count} butir terjawab',
      tieNotice: 'Skor seimbang (50% – 50%).',
      tieNoticeBalanced:
        'Skor rata-rata antara {poleA} dan {poleB} sama kuat ({avg} / 5.00). Dimensi ini ditandai "?" karena belum menunjukkan kecenderungan yang jelas ke salah satu kutub.',
      tieNoticeLegacy:
        'Skor kedua kutub pada dimensi ini berada pada posisi seimbang sehingga ditandai "?".'
    },
    admin: {
      backToHome: 'Kembali ke Beranda',
      title: 'Panel Pengelolaan Pertanyaan (CRUD)',
      subtitle:
        'Kelola pernyataan skala Likert (1–5), atur kutub target, dan audit pemetaan 4 dimensi MBTI secara langsung.',
      buttons: {
        importJson: 'Import JSON',
        importTitle: 'Import file JSON pertanyaan',
        exportJson: 'Export JSON',
        exportTitle: 'Unduh seluruh pertanyaan saat ini sebagai JSON',
        resetDefault: 'Reset ke {total} Soal Bawaan',
        resetTitle: 'Pulihkan kembali ke {total} pertanyaan standar',
        addQuestion: 'Tambah Soal'
      },
      stats: {
        totalQuestions: 'Total Pertanyaan',
        standardMatch: '✓ Sesuai standar {total} soal',
        registeredCount: '{count} terdaftar',
        activeQuestions: 'Soal Aktif',
        usedInTest: 'Digunakan dalam tes',
        dimEI: 'Dimensi E vs I',
        dimEISub: 'Orientasi Energi',
        dimSN: 'Dimensi S vs N',
        dimSNSub: 'Informasi & Fakta',
        dimTF: 'Dimensi T vs F',
        dimTFSub: 'Keputusan Logis/Hati',
        dimJP: 'Dimensi J vs P',
        dimJPSub: 'Struktur & Fleksibel'
      },
      auditTitle: 'Pemberitahuan Audit Data Pertanyaan',
      searchPlaceholder: 'Cari ID, pernyataan soal, atau kutub dimensi (mis. EI_001, E, I)...',
      clearSearchAria: 'Hapus pencarian',
      dimensionLabel: 'Dimensi:',
      allDimensions: 'Semua Dimensi',
      dimFilterOptions: {
        EI: 'E vs I (Energi)',
        SN: 'S vs N (Informasi)',
        TF: 'T vs F (Keputusan)',
        JP: 'J vs P (Gaya Hidup)'
      },
      statusLabel: 'Status:',
      allStatus: 'Semua Status',
      activeOnly: 'Aktif Saja',
      inactiveOnly: 'Nonaktif Saja',
      showingCount: 'Menampilkan {filtered} dari {total} pertanyaan',
      autoSaveNotice: 'Perubahan otomatis tersimpan di LocalStorage',
      emptyTitle: 'Tidak ada pertanyaan yang sesuai filter',
      emptyDesc: 'Coba sesuaikan kata kunci pencarian atau reset filter.',
      item: {
        poleBadge: 'Kutub: {pole}',
        reverseScored: 'Reverse Scored',
        active: 'Aktif',
        inactive: 'Nonaktif',
        likertNote: 'Skala Likert 1–5 (Sangat Tidak Sesuai s.d. Sangat Sesuai) • Menambah bobot kutub',
        reverseNote: ' dengan pembalikan skor (6 − nilai)',
        deactivateTitle: 'Nonaktifkan sementara dari tes',
        activateTitle: 'Aktifkan kembali untuk tes',
        deactivate: 'Nonaktifkan',
        activate: 'Aktifkan',
        editTitle: 'Edit pertanyaan',
        deleteTitle: 'Hapus pertanyaan'
      },
      modal: {
        editTitle: 'Edit Pertanyaan #{id}',
        addTitle: 'Tambah Pertanyaan Baru',
        closeAria: 'Tutup',
        idLabel: 'ID Soal',
        idPlaceholder: 'EI_011',
        pairLabel: 'Pasangan Dimensi',
        pairOptions: {
          EI: 'EI — Ekstrovert vs Introvert',
          SN: 'SN — Sensorik vs Intuisi',
          TF: 'TF — Pemikir vs Perasa',
          JP: 'JP — Terencana vs Fleksibel'
        },
        poleLabel: 'Kutub Target',
        poleOptions: {
          E: 'E — Ekstrovert',
          I: 'I — Introvert',
          S: 'S — Sensorik',
          N: 'N — Intuisi',
          T: 'T — Pemikir (Thinking)',
          F: 'F — Perasa (Feeling)',
          J: 'J — Terencana (Judging)',
          P: 'P — Fleksibel (Perceiving)'
        },
        statementLabel: 'Teks Pernyataan (Bahasa Indonesia · Skala Likert 1–5)',
        statementPlaceholder:
          'Contoh: Saya biasanya merasa lebih bersemangat setelah menghabiskan waktu bersama banyak orang.',
        statementEnLabel: 'Teks Pernyataan Bahasa Inggris (Opsional)',
        statementEnPlaceholder:
          'Example: I usually feel more energized after spending time with a lot of people.',
        reverseCheckbox: 'Skor Terbalik (Reverse Scored: nilai diubah menjadi 6 − pilihan pengguna)',
        activeCheckbox: 'Aktifkan pertanyaan ini untuk digunakan dalam tes kuis',
        cancel: 'Batal',
        save: 'Simpan Pertanyaan'
      },
      importModal: {
        title: 'Pratinjau Impor JSON',
        foundTotal: 'Total Soal Ditemukan:',
        distribution: 'Distribusi: {ei} EI, {sn} SN, {tf} TF, {jp} JP',
        validMsg: 'Seluruh format butir soal valid dan siap diterapkan.',
        invalidMsg: 'Ditemukan {count} kesalahan pada file.',
        chooseMethod: 'Pilih metode penerapan data ke dalam aplikasi:',
        appendBtn: 'Gabungkan (Append)',
        replaceBtn: 'Ganti Semua (Replace)'
      },
      deleteConfirm: {
        title: 'Hapus Pertanyaan #{id}?',
        message: 'Teks: "{statement}". Tindakan ini akan menghapus pertanyaan dari daftar secara permanen.',
        confirmLabel: 'Hapus Permanen',
        cancelLabel: 'Batal'
      },
      resetConfirm: {
        title: 'Kembalikan ke {total} Soal Bawaan?',
        message:
          'Seluruh modifikasi pertanyaan akan di-reset kembali ke {total} soal standar bawaan aplikasi. Tindakan ini tidak dapat dibatalkan.',
        confirmLabel: 'Ya, Pulihkan {total} Soal',
        cancelLabel: 'Batal'
      },
      messages: {
        poleMismatch: 'Kutub target ({pole}) tidak sesuai dengan pasangan dimensi ({pair}).',
        duplicateId: 'ID #{id} sudah digunakan oleh pertanyaan lain. Pilih ID lain.',
        updated: 'Pertanyaan #{id} berhasil diperbarui!',
        added: 'Pertanyaan #{id} berhasil ditambahkan!',
        statusUpdated: 'Status pertanyaan #{id} diperbarui.',
        deleted: 'Pertanyaan #{id} berhasil dihapus.',
        exported: 'File pertanyaan JSON berhasil diunduh!',
        exportFilename: 'psychora-mbti-{count}-pertanyaan.json',
        importReadError: 'Gagal membaca file JSON: {error}',
        importReplaced: '{count} pertanyaan berhasil diimpor (menggantikan data lama).',
        importMerged: '{count} pertanyaan baru berhasil digabungkan.',
        resetSuccess: 'Data pertanyaan berhasil dikembalikan ke {total} soal standar!'
      }
    },
    pdf: {
      headerTitle: 'LAPORAN PREFERENSI',
      metaLine:
        'Tanggal Pengerjaan: {date}  |  Status: {answered} / {total} Pernyataan Terjawab  |  Platform: Psychora Web',
      defaultBadge: 'PROFIL PREFERENSI',
      balancedBadge: 'PREFERENSI SEIMBANG (?)',
      balancedTitle: 'Kecenderungan Campuran / Seimbang',
      balancedTagline:
        'Satu atau beberapa dimensi menunjukkan rata-rata yang seimbang; profil tunggal 16 tipe tidak dipaksakan.',
      balancedOverview: [
        'Kode preferensi {type} menunjukkan bahwa terdapat dimensi yang memiliki skor rata-rata sama persis di kedua kutubnya (ditandai dengan "?").',
        'Untuk menjaga objektivitas hasil eksplorasi, Psychora tidak menetapkan huruf pemenang secara sepihak ataupun memaksakan salah satu deskripsi dari 16 profil kepribadian tetap.',
        'Instrumen ini merupakan sarana refleksi diri independen yang terinspirasi dari kerangka MBTI, bukan instrumen MBTI resmi maupun alat diagnosis klinis.'
      ],
      tieAxisNote: 'Skor rata-rata kedua kutub sama kuat ({avg}/5) — ditandai "?" tanpa penetapan sepihak.',
      balancedSummaryTitle: '3. RINGKASAN KECENDERUNGAN PER DIMENSI',
      balancedAxisStatusTie: 'Seimbang (?) — {avgInfo}',
      balancedAxisStatusClear: 'Cenderung ke {dominant} ({avgInfo})',
      section1: '1. GAMBARAN KARAKTER & KECENDERUNGAN ALAMI',
      section2: '2. PERBANDINGAN RATA-RATA EMPAT DIMENSI PREFERENSI',
      section2Sub:
        'Dihitung dari rata-rata skor Likert 1–5 per kutub pada {answered} pernyataan terjawab (skala 1.00–5.00).',
      dimTitles: {
        EI: 'Orientasi Energi',
        SN: 'Pemrosesan Informasi',
        TF: 'Pengambilan Keputusan',
        JP: 'Pola Hidup & Struktur'
      },
      section3: '3. KEKUATAN UTAMA (SUPERPOWER)',
      section4: '4. AREA PENGEMBANGAN DIRI (TANTANGAN ALAMI)',
      section5: '5. GAYA KOMUNIKASI & POLA INTERAKSI SOSIAL',
      section6: '6. GAYA KERJA & REKOMENDASI LINGKUNGAN KARIER',
      careerPathsPrefix: 'Bidang Karier yang Selaras: {paths}',
      section7: '7. TIPS PRAKTIS KESEHARIAN (ACTIONABLE ADVICE)',
      footerLeft:
        'Psychora • Refleksi preferensi, bukan diagnosis klinis',
      pageOfTotal: '{page} / {totalPages}',
      filename: 'Hasil-Preferensi-{code}-Psychora.pdf',
      brandName: 'Psychora',
      statementsCount: '{total} pernyataan',
      coverSubtitle: 'LAPORAN PREFERENSI',
      profileTitleLine1: 'Profil',
      profileTitleLine2: 'Preferensi',
      metaNameLabel: 'Nama:',
      metaTypeLabel: 'Tipe:',
      metaDateLabel: 'Tanggal:',
      overviewHeading: 'Gambaran Karakter:',
      dimTitles: {
        EI: 'Orientasi Energi',
        SN: 'Pemrosesan Informasi',
        TF: 'Pengambilan Keputusan',
        JP: 'Pola Hidup'
      },
      strengthsScript: 'Enam',
      strengthsTitle: 'Kekuatan Utama',
      strengthsSubtitle: 'yang Perlu Anda Kenali',
      growthScript: 'Enam',
      growthTitle: 'Area Tumbuh',
      growthSubtitle: 'yang Perlu Anda Kenali',
      page5Title: 'Langkah Anda',
      commCardTitle: 'Komunikasi:',
      workCardTitle: 'Gaya Kerja:',
      careerCardTitle: 'Karier yang Selaras:',
      tipsCardTitle: 'Tips Keseharian:'
    }
};
