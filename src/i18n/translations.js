export const TRANSLATIONS = {
  id: {
    meta: {
      title: 'SiapaSih? - Tes Kepribadian MBTI',
      description:
        'Aplikasi tes kepribadian MBTI interaktif dengan 93 pernyataan skala Likert 1–5, analisis 4 dimensi, deskripsi 16 tipe kepribadian, dan manajemen soal.'
    },
    common: {
      appLoading: 'Memuat inventori 93 soal MBTI...',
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
      nav: {
        landing: 'Beranda',
        'about-mbti': 'Tentang MBTI',
        'how-it-works': 'Cara Kerja',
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
      copyright: '© {year} SiapaSih. Seluruh hak cipta dilindungi.',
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
        brandTag: 'SiapaSih MBTI',
        titleBefore: 'Pahami Pola Alami Dirimu Lewat',
        titleHighlight: 'Tes Kepribadian MBTI',
        subtitle:
          'SiapaSih membantu Anda memetakan cara memperoleh energi, memproses informasi, mengambil keputusan, dan menata keseharian melalui instrumen refleksi diri yang tenang dan terstruktur.',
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
          'Ikuti tes MBTI {total} pernyataan di SiapaSih. Gratis, cepat, tanpa login, dan hasil dihitung secara dinamis.',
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
        subtitle: 'Jawaban seputar teknis pengerjaan dan interpretasi hasil tes SiapaSih?.',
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
            a: 'Tidak. SiapaSih? adalah instrumen inventori refleksi diri untuk memetakan kecenderungan preferensi komunikasi dan gaya hidup. Ini bukan alat diagnosis gangguan kejiwaan atau penilaian mutlak batas kemampuan manusia.'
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
          'Hasil Eksplorasi Preferensi Psychora (SiapaSih?):\n' +
          'Profil: {type} - {name}\n' +
          '"{tagline}"\n\n' +
          'Perbandingan 4 Dimensi:\n' +
          '• E/I: {ePct}% E vs {iPct}% I\n' +
          '• S/N: {sPct}% S vs {nPct}% N\n' +
          '• T/F: {tPct}% T vs {fPct}% F\n' +
          '• J/P: {jPct}% J vs {pPct}% P\n\n' +
          'Ikuti asesmen reflektif {total} pernyataan di SiapaSih?!',
        balancedText:
          'Hasil Eksplorasi Preferensi Psychora (SiapaSih?):\n' +
          'Kode Preferensi: {type} (memiliki dimensi seimbang)\n\n' +
          'Rata-rata Skor per Kutub (skala 1–5):\n' +
          '• E/I: {eiLine}\n' +
          '• S/N: {snLine}\n' +
          '• T/F: {tfLine}\n' +
          '• J/P: {jpLine}\n\n' +
          'Ikuti asesmen reflektif {total} pernyataan di SiapaSih?!',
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
        exportFilename: 'siapasih-mbti-{count}-pertanyaan.json',
        importReadError: 'Gagal membaca file JSON: {error}',
        importReplaced: '{count} pertanyaan berhasil diimpor (menggantikan data lama).',
        importMerged: '{count} pertanyaan baru berhasil digabungkan.',
        resetSuccess: 'Data pertanyaan berhasil dikembalikan ke {total} soal standar!'
      }
    },
    pdf: {
      headerTitle: 'SIAPASIH? • LAPORAN HASIL EKSPLORASI PREFERENSI ({total} SOAL)',
      metaLine:
        'Tanggal Pengerjaan: {date}  |  Status: {answered} / {total} Pernyataan Terjawab  |  Platform: SiapaSih? Web',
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
        'SiapaSih? Psychora • Eksplorasi Preferensi Reflektif Independen (Bukan Diagnosis Klinis) • {total} Pernyataan',
      pageOfTotal: 'Halaman {page} dari {totalPages}',
      filename: 'Hasil-Preferensi-{code}-SiapaSih.pdf'
    }
  },

  en: {
    meta: {
      title: 'SiapaSih? - Interactive MBTI Personality Test',
      description:
        'Interactive MBTI personality exploration with 93 5-point Likert statements, 4-dimension mean analysis, 16 personality type profiles, and question management.'
    },
    common: {
      appLoading: 'Loading 93-item Psychora inventory...',
      close: 'Close',
      cancel: 'Cancel',
      backToHome: 'Back to Home',
      likertShort: 'Likert Scale 1–5'
    },
    confirmDialog: {
      defaultConfirm: 'Yes, Continue',
      defaultCancel: 'Cancel',
      closeAria: 'Close'
    },
    toast: {
      closeAria: 'Dismiss notification'
    },
    navbar: {
      nav: {
        landing: 'Home',
        'about-mbti': 'About MBTI',
        'how-it-works': 'How It Works',
        admin: 'Manage Items'
      },
      themeToLight: 'Switch to Light Mode',
      themeToDark: 'Switch to Dark Mode',
      languageAria: 'Select language',
      switchToId: 'Switch language to Bahasa Indonesia',
      switchToEn: 'Switch language to English',
      continueTitle: 'Resume your test in progress',
      continueLabel: 'Resume',
      startTest: 'Start Test',
      saveAndExit: 'Save & Exit',
      mobileStart: 'Start',
      openMenuAria: 'Open navigation menu',
      mobileContinue: 'Resume Progress ({answered}/{total} Items)'
    },
    footer: {
      description:
        'An interactive MBTI personality exploration app featuring {total} 5-point Likert statements to map how you draw energy, process information, make decisions, and structure daily life.',
      subline: '{total} Statements · 1–5 Likert Scale · Saved Locally in Browser',
      dimensionsHeading: '4 Dimensions',
      dimensions: {
        EI: 'Extravert vs Introvert',
        SN: 'Sensing vs Intuition',
        TF: 'Thinking vs Feeling',
        JP: 'Judging vs Perceiving'
      },
      navigationHeading: 'Navigation',
      nav: {
        landing: 'Home',
        'about-mbti': 'About MBTI',
        'how-it-works': 'How It Works',
        startQuiz: 'Start Test ({total} Items)',
        admin: 'Manage Items'
      },
      disclaimer:
        'Your test results offer a reflective exploration of personality preferences based on your responses to {total} statements and are not a clinical psychological diagnosis or absolute assessment.',
      copyright: '© {year} SiapaSih. All rights reserved.',
      tagline: 'MBTI Preference Exploration Instrument'
    },
    heroPreview: {
      headerTitle: 'Result Card Preview · 4 Dimensions',
      sampleAria: 'Sample MBTI profiles',
      caption:
        'Interactive result card preview — click {codes} to watch the spectrum shift.',
      groupLabels: {
        ANALYSTS: 'Analysts · NT',
        DIPLOMATS: 'Diplomats · NF',
        SENTINELS: 'Sentinels · SJ',
        EXPLORERS: 'Explorers · SP'
      },
      poles: {
        E: 'Extravert',
        I: 'Introvert',
        S: 'Sensing',
        N: 'Intuition',
        T: 'Thinking',
        F: 'Feeling',
        J: 'Judging',
        P: 'Perceiving'
      }
    },
    personalityModal: {
      closeAria: 'Close personality type details',
      howOthersSeeYou: 'How Others See You',
      strengthsTitle: 'Core Strengths',
      communicationTitle: 'Communication Style',
      closeBtn: 'Close',
      startBtn: 'Start Test Now'
    },
    landing: {
      legacySessionBar: {
        title: 'Question Bank Updated to {total} Statements',
        desc: 'A saved draft from the previous question bank was found. Please start a fresh session to be scored under the updated {total}-item bank.',
        reasons: {
          legacy_version: {
            title: 'Question Bank Updated to {total} Statements',
            desc: 'A saved draft from the previous question bank was found. Please start a fresh session to be scored under the updated {total}-item bank.'
          },
          active_bank_changed: {
            title: 'Active Question Bank Changed',
            desc: 'Some questions already answered in your saved session were deactivated or removed in Manage Questions. Please start a new session matching the {total} active statements.'
          },
          invalid_session: {
            title: 'Saved Session Data Incomplete',
            desc: 'Your saved session has incomplete or invalid data and cannot be resumed safely. Please start a fresh session with {total} statements.'
          }
        },
        dismiss: 'Dismiss',
        startFresh: 'Start New Session ({total} Items)'
      },
      sessionBar: {
        incompleteTitle: 'Previous Test Session Saved',
        incompleteDescBefore: 'You have answered',
        incompleteDescAfter: 'of {total} statements.',
        restart: 'Start Over',
        resume: 'Resume Test',
        lastResultText: 'Your latest test result is saved',
        viewResult: 'View Result'
      },
      hero: {
        eyebrow: '01 · Personality Exploration',
        brandTag: 'SiapaSih MBTI',
        titleBefore: 'Understand Your Natural Patterns Through',
        titleHighlight: 'The MBTI Personality Test',
        subtitle:
          'SiapaSih helps you map how you gain energy, process information, make decisions, and organize daily life through a calm, structured self-reflection assessment.',
        ctaResume: 'Resume Test',
        ctaStart: 'Start Test',
        ctaLearn: 'Explore MBTI',
        metaStatements: '{total} Statements',
        metaLikert: '1–5 Likert Scale',
        metaDimensions: '4 Preference Dimensions',
        metaNoReg: 'No Sign-Up Required'
      },
      dimensionsSection: {
        indexLabel: '02 · Four Dimensions',
        title: 'Four Pairs of Preference Spectrums',
        subtitle:
          'Every personality profile emerges from your natural tendencies across these four core axes.',
        learnMore: 'Full Guide in About MBTI',
        summaries: {
          EI: 'Measures where you recharge mental energy—through active outer engagement or quiet inner reflection.',
          SN: 'Explains what captures your attention first: tangible real-world facts or conceptual future patterns.',
          TF: 'Describes your primary compass when making decisions: objective logical analysis or empathy and harmony.',
          JP: 'Reflects how you organize work and daily life: structured plans and schedules or flexible adaptability.'
        }
      },
      typesSection: {
        indexLabel: '03 · 16 Personality Types',
        title: 'Four Groups, Sixteen Types',
        subtitle:
          'Browse an overview of each personality type across four core groups. Click any card to read its full profile.',
        filterAria: 'Filter personality categories',
        allTab: 'All (16)',
        categories: {
          ANALYSTS: { label: 'Analysts', subtitle: 'Strategic, logical, and conceptual thinkers' },
          DIPLOMATS: { label: 'Diplomats', subtitle: 'Value-driven, empathetic, and harmony-focused' },
          SENTINELS: { label: 'Sentinels', subtitle: 'Structured, thorough, and deeply reliable' },
          EXPLORERS: { label: 'Explorers', subtitle: 'Adaptable, spontaneous, and resourceful in action' }
        }
      },
      howItWorksSection: {
        indexLabel: '04 · How It Works',
        title: 'Three Steps to Discover Your Tendencies',
        subtitle:
          'The assessment flow is concise and distraction-free so you can answer thoughtfully and view insights without friction.',
        detailLink: 'Methodology & FAQ Details',
        steps: {
          step1Title: '01 — Answer {total} Statements',
          step1Desc: 'Respond to each statement using a 5-point Likert agreement scale.',
          step2Title: '02 — Responses Are Mapped',
          step2Desc: 'Your answers are scored across four pairs of preference dimensions.',
          step3Title: '03 — Explore Your Type Profile',
          step3Desc: 'Receive your 4-letter personality profile along with clear, practical insights.'
        }
      },
      ctaSection: {
        badge: '{total} Statements · 1–5 Likert Scale',
        title: 'Ready to Discover Your Personality Tendencies?',
        subtitle:
          'Take a few quiet minutes to answer {total} statements honestly and see your preferences mapped across all four MBTI dimensions.',
        ctaResume: 'Resume Test Now',
        ctaStart: 'Start Test Now'
      }
    },
    about: {
      hero: {
        eyebrow: '01 · Guide & Encyclopedia',
        eyebrowSub: 'MBTI Personality Theory',
        titleBefore: 'Understanding the Theory & 4 Dimensions of',
        titleHighlight: 'MBTI Personality',
        subtitle:
          'Explore the psychology behind human preferences. Discover how your energy source, information style, decision-making, and daily structure connect.',
        ctaQuiz: 'Take the {total}-Item Test Now',
        ctaExplore: 'Explore 4 Dimensions',
        meta: [
          '4 Jung-Briggs Dimensions',
          '16 Type Profiles',
          '4 Temperament Groups',
          'Self-Reflection Guide'
        ]
      },
      historyCard: {
        badge: 'Historical Foundation · 1921',
        title: 'Where Did MBTI Theory Come From?',
        p1: 'MBTI (Myers-Briggs Type Indicator) was developed by mother-daughter psychologists Katharine Cook Briggs and Isabel Briggs Myers, building upon Swiss psychiatrist Carl Gustav Jung’s landmark book Psychological Types (1921).',
        p2: 'Its core insight is that seemingly random human behavior actually follows consistent patterns shaped by how people take in information and reach decisions. Rather than measuring intelligence or character worth, MBTI maps your natural psychological comfort.'
      },
      dimensionsSection: {
        indexLabel: '02 · Deep Exploration',
        title: 'The Four MBTI Spectrum Dimensions',
        subtitle:
          'Select any dimension pair to compare core traits, everyday examples, and how each preference shows up at work.',
        tabAria: 'Select MBTI dimension',
        tabNames: {
          EI: 'Energy Orientation',
          SN: 'Information Processing',
          TF: 'Decision Making',
          JP: 'Lifestyle & Work'
        },
        axisPrefix: 'Dimension Axis · {axis}',
        traitsHeading: 'Key Characteristics',
        scenarioLabel: 'Real-Life Scenario:',
        workplaceLabel: 'In the Workplace:',
        takeawayLabel: 'Dimension Takeaway:'
      },
      typesSection: {
        indexLabel: '03 · Groups & 16 Personality Types',
        title: 'Four Groups, Sixteen Types',
        subtitle:
          'The 16 personality types fall into 4 core temperament groups that share similar motivations. Click any card to read its complete profile.',
        filterAria: 'Filter personality groups',
        allTab: 'All (16)',
        typeCountLabel: '4 types'
      },
      mythsSection: {
        indexLabel: '04 · Myths vs Facts',
        title: 'Clearing Up Common MBTI Misconceptions',
        subtitle:
          'Use test insights wisely to understand natural tendencies—never to box yourself in or limit anyone’s potential.',
        mythPrefix: 'Myth:',
        factPrefix: 'Fact:',
        items: [
          {
            myth: 'MBTI defines the limits of a person’s ability or intelligence.',
            fact: 'MBTI only maps natural comfort preferences—not competence or IQ. People of any type can thrive in any field with practice and dedication.'
          },
          {
            myth: 'Introverts are always shy and lack leadership qualities.',
            fact: 'Introversion describes how you recharge energy internally, not social anxiety. Many visionary world leaders have been introverts (such as Abraham Lincoln, Bill Gates, and Eleanor Roosevelt).'
          },
          {
            myth: 'Thinking types have no feelings, and Feeling types cannot think logically.',
            fact: 'Every human being uses both reason and emotion. The difference lies in which compass you prioritize first when weighing decisions: objective logic or human empathy.'
          },
          {
            myth: 'Some personality types are superior or more complete than others.',
            fact: 'Every one of the 16 MBTI types brings distinct strengths alongside natural blind spots. Emotional maturity comes from knowing your strengths and respecting other perspectives.'
          }
        ]
      },
      ctaSection: {
        badge: '{total} Statements · 1–5 Likert Scale',
        title: 'Curious Which Personality Type Fits You Best?',
        subtitle:
          'Take the {total}-statement MBTI assessment on SiapaSih. Free, fast, no sign-up required, with instant dynamic scoring.',
        button: 'Start {total}-Question Test'
      }
    },
    howItWorks: {
      banner: {
        badge: 'Methodology & System Transparency',
        titleBefore: 'How Does the {total}-Item MBTI Test',
        titleHighlight: 'Work & Calculate Scores?',
        subtitle:
          'Full transparency into how your responses are gathered, how spectrum percentages are computed, and how your 4-letter profile is built.',
        ctaStart: 'Start the Assessment',
        ctaLearn: 'Explore the 4 Stages'
      },
      stepsSection: {
        badge: 'Processing Flow',
        title: 'Four Stages From Questions to Insights',
        subtitle:
          'The engine runs deterministically and consistently from start to finish without random adjustments.',
        stageLabel: 'Stage',
        steps: [
          {
            number: '01',
            title: 'Answering {total} Spontaneous Statements',
            badge: 'First Step',
            desc: 'Each item presents a clear, relatable statement rated on an agreement scale from 1 to 5.',
            details: [
              'There are no "right" or "wrong" answers in a personality assessment.',
              'Choose from Strongly Disagree / Does Not Fit (1) to Strongly Agree / Fits Very Well (5) based on your natural reaction rather than what sounds socially ideal.',
              'Average completion time is around 5 to 8 minutes.'
            ]
          },
          {
            number: '02',
            title: 'Mapping Responses to 4 Dimension Axes',
            badge: 'Data Mapping',
            desc: 'The system maps your agreement intensity evenly across each MBTI preference pole.',
            details: [
              '{eiCount} items measure the E vs I axis (Energy Orientation)',
              '{snCount} items measure the S vs N axis (Information Processing)',
              '{tfCount} items measure the T vs F axis (Decision-Making Criteria)',
              '{jpCount} items measure the J vs P axis (Lifestyle & Time Structure)',
              'Statements are shuffled per session (Fisher–Yates) while answers stay mapped strictly to each item ID.'
            ]
          },
          {
            number: '03',
            title: 'Per-Pole Mean Scoring & Duplicate-Safe Engine',
            badge: 'Scoring Engine',
            desc: 'The scoring engine calculates the mean Likert score for each preference pole so axes remain comparable even when pole counts differ.',
            details: [
              'Formula: Pole Average = Pole Total Score ÷ Answered Items in Pole (1.00–5.00 scale).',
              'Answer Integrity: If you go back and change an answer, the previous value is cleanly replaced without double-counting.',
              'Balanced Ties (?): When both poles have identical averages, the axis is marked "?" as balanced without forcing a default winner.'
            ]
          },
          {
            number: '04',
            title: '4-Letter Synthesis & Actionable Insights',
            badge: 'Final Output',
            desc: 'Your four dominant poles combine into a unique 4-letter MBTI code (e.g., INTJ, ENFP, etc.).',
            details: [
              'Complete 4-letter profile with archetype title and rich everyday personality overview.',
              'Clear horizontal spectrum bars showing the exact percentage split for each dimension.',
              'Insight cards: Core Strengths, Growth Areas, Communication Style, and aligned Career Paths.',
              'Download a full PDF report, share your results, or copy a summary to your clipboard.'
            ]
          }
        ]
      },
      tipsSection: {
        badge: 'Answering Guide',
        title: 'Tips for Accurate & Authentic Results',
        subtitle:
          'Your profile reflects how honestly you respond. Keep these simple pointers in mind:',
        doTitle: 'Recommended (DO)',
        doSubtitle: 'Helps the result reflect your genuine self',
        doItems: [
          'Answer based on who you truly are today—not who you wish to become someday.',
          'Trust your first spontaneous instinct within 5–10 seconds per statement.',
          'Take the test in a calm setting free from noisy distractions.'
        ],
        dontTitle: "Avoid (DON'T)",
        dontSubtitle: 'Can skew or bias your results',
        dontItems: [
          'Do not overthink items as though taking a graded school exam.',
          'Avoid picking answers just to please a manager, parent, or partner.',
          'Do not rush—you can pause anytime since progress saves automatically in your browser.'
        ]
      },
      privacyCard: {
        title: '100% Private Inside Your Browser',
        desc: 'All test progress, answers, and personality results are stored exclusively in your device’s LocalStorage. We never ask for your full name, email, phone number, or personal details.',
        badge: 'Zero Server Tracking'
      },
      faqSection: {
        badge: 'FAQ',
        title: 'Frequently Asked Questions',
        subtitle: 'Answers about how the test works and how to interpret your SiapaSih? results.',
        items: [
          {
            q: 'How long does it take to complete all {total} questions?',
            a: 'Most users finish all {total} statements in 5 to 8 minutes. Take your time—every choice you select is saved automatically.'
          },
          {
            q: 'Is this assessment completely free without registration?',
            a: 'Yes, 100% free with no hidden fees and no email or account sign-up required. Just click "Start Test" and view your full profile right away.'
          },
          {
            q: 'Are my answers and test results kept private?',
            a: 'Yes. All progress and results are processed and stored locally in your browser’s LocalStorage. Nothing is transmitted or sold to external servers.'
          },
          {
            q: 'What happens if I accidentally close the browser tab mid-test?',
            a: 'No worries! Your progress is saved automatically. When you reopen the site, a "Resume Test" banner will appear on the home page showing where you left off.'
          },
          {
            q: 'Can someone’s MBTI personality type change over time?',
            a: 'Core preferences tend to stay fairly consistent, though scores can shift subtly as you grow, enter new life stages, or develop skills outside your original comfort zone.'
          },
          {
            q: 'Can these test results be used as a medical or clinical diagnosis?',
            a: 'No. SiapaSih? is a reflective self-discovery tool designed to explore communication and lifestyle preferences—not a clinical psychological diagnosis or limit on ability.'
          }
        ]
      },
      bottomCta: {
        title: 'Ready to Begin? Start Your Assessment Now!',
        subtitle:
          '{total} personality inventory statements await. No special preparation needed—just set aside 5–8 relaxed minutes.',
        button: 'Start MBTI Test ({total} Items)'
      },
      simulator: {
        eyebrow: 'SCORING ENGINE SIMULATOR',
        stagePrefix: 'Stage',
        stageNames: ['Distribution', 'Likert Scale', 'Pole Mean', '4-Letter Synthesis'],
        distTitle: '{total}-Item Split Across 4 Dimensions',
        distNote: 'Items are shuffled per session (Fisher-Yates), while answers stay bound to each item ID.',
        likertTitle: 'Interactive 1–5 Scale Weighting',
        likertHint: 'Select a scale point below to see how the engine records it:',
        likertLabels: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
        likertDirect: 'Direct Pole Score',
        likertReverse: 'Reverse-Scored (6 − n)',
        meanTitle: 'Per-Pole Mean Comparison',
        meanHint: 'Adjust sample pole averages or test an exact tie (?):',
        meanTieBtn: 'Simulate Exact Tie (?)',
        meanTieActive: 'Tie Mode Active',
        meanTieNote: 'Identical averages -> marked "?" without forcing a winner.',
        synthTitle: 'Final Output: 4-Letter Type Code',
        synthNote: 'Each letter comes from the higher-mean pole along its respective axis.',
        pairedDoLabel: 'Do',
        pairedDontLabel: 'Avoid',
        faqCountLabel: '{count} Questions'
      }
    },
    quiz: {
      emptyState: {
        title: 'No Active Questions Available',
        desc: 'The question list has not loaded yet or all questions are currently set to inactive.',
        backBtn: 'Back to Home'
      },
      legacySession: {
        title: 'Previous Session Needs an Update',
        desc: 'A saved draft from the previous question bank was detected. Psychora now uses the updated {total}-item bank, so old session answers cannot be scored with the new calculation engine.',
        reasons: {
          legacy_version: {
            title: 'Previous Session Needs an Update',
            desc: 'A saved draft from the previous question bank was detected. Psychora now uses the updated {total}-item bank, so old session answers cannot be scored with the new calculation engine.'
          },
          active_bank_changed: {
            title: 'Active Question Bank Has Changed',
            desc: 'One or more questions you previously answered in this session were deactivated or deleted via Manage Questions. To keep scoring accurate, please start a new session with the {total} active statements.'
          },
          invalid_session: {
            title: 'Saved Session Data Is Incomplete or Invalid',
            desc: 'The stored session contains incomplete or corrupted data (such as a missing question order or invalid index) and cannot be resumed. Please start a fresh session with {total} statements.'
          }
        },
        backBtn: 'Back to Home',
        startFreshBtn: 'Start New Session ({total} Items)'
      },
      progressBar: {
        prevTitle: 'Go back to the previous question',
        prevLabel: 'Previous',
        question: 'Question',
        of: 'of {total}',
        answered: '{count} answered',
        gridTitle: 'Open question navigator grid',
        gridLabel: 'Questions'
      },
      questionCard: {
        missingTitle: 'Question Statement Unavailable',
        missingDescBefore: 'Statement text is missing or empty for item',
        missingDescAfter: 'Please make sure the question JSON format is valid.',
        prevTitle: 'Go back to the previous question to change your answer',
        prevLabel: 'Previous',
        badge: 'MBTI Preference',
        promptHint: 'Choose the response that feels most natural to you',
        savedLabel: 'Answer saved:',
        changeHint: 'You can pick another option anytime to update your answer',
        footerHint:
          'Answer spontaneously based on your natural tendency rather than what seems ideal.',
        likertOptions: [
          { value: 1, label: 'Strongly disagree' },
          { value: 2, label: 'Disagree' },
          { value: 3, label: 'Neutral' },
          { value: 4, label: 'Agree' },
          { value: 5, label: 'Strongly agree' }
        ]
      },
      navBar: {
        prevLabel: 'Previous',
        prevDisabledTitle: 'This is the first question',
        prevEnabledTitle:
          'Go back to the previous question to edit your answer (Shortcut: Left Arrow)',
        saveSession: 'Save Session',
        finishTest: 'Finish Test',
        next: 'Next'
      },
      gridModal: {
        title: 'Question Navigator',
        subtitle: '{answered} of {total} questions answered',
        closeAria: 'Close',
        legendAnswered: 'Answered',
        legendActive: 'Current question',
        legendUnanswered: 'Unanswered',
        footerHint: 'Click any number to jump straight to that question.',
        closeBtn: 'Close'
      },
      exitConfirm: {
        title: 'Save & Exit the Test?',
        message:
          'Your progress ({answered} of {total} items) is safely saved in this browser. You can resume anytime.',
        confirmLabel: 'Save & Exit',
        cancelLabel: 'Stay in Test'
      },
      incompleteDialog: {
        title: 'Some Questions Are Still Unanswered',
        message:
          'You have answered {answered} of {total} questions. This {total}-item MBTI test needs all questions answered to calculate an accurate 4-letter type.',
        confirmLabel: 'Jump to Unanswered Item',
        cancelLabel: 'Close'
      }
    },
    result: {
      emptyState: {
        title: 'Results Not Yet Available',
        desc: 'Please complete all test questions first to view your personality profile.',
        backBtn: 'Back to Home'
      },
      header: {
        badge: '{total}-Question Personality Test Result',
        title: 'Your Personality Profile',
        subtitle: 'Calculated from {answered} preference responses • {date}'
      },
      answeredOfTotal: '{answered} / {total} Items Answered',
      share: {
        title: 'My MBTI Type: {type} ({name})',
        balancedTitle: 'My Psychora Preference Profile: {type}',
        text:
          'SiapaSih? Psychora Preference Assessment Result:\n' +
          'Profile: {type} - {name}\n' +
          '"{tagline}"\n\n' +
          '4-Dimension Comparison:\n' +
          '• E/I: {ePct}% E vs {iPct}% I\n' +
          '• S/N: {sPct}% S vs {nPct}% N\n' +
          '• T/F: {tPct}% T vs {fPct}% F\n' +
          '• J/P: {jPct}% J vs {pPct}% P\n\n' +
          'Take the full {total}-statement reflection assessment on SiapaSih?!',
        balancedText:
          'SiapaSih? Psychora Preference Assessment Result:\n' +
          'Preference Code: {type} (contains balanced dimension)\n\n' +
          'Mean Score per Pole (1–5 scale):\n' +
          '• E/I: {eiLine}\n' +
          '• S/N: {snLine}\n' +
          '• T/F: {tfLine}\n' +
          '• J/P: {jpLine}\n\n' +
          'Take the full {total}-statement reflection assessment on SiapaSih?!',
        openedToast: 'Share menu opened!',
        copiedToast: 'Result summary copied to clipboard!',
        copyFailedToast: 'Failed to copy to clipboard.'
      },
      pdf: {
        downloadedToast: 'PDF report downloaded to your device!',
        failedToast: 'Failed to generate PDF report. Please try again.'
      },
      buttons: {
        pdfTitle: 'Download complete report as PDF',
        pdfCreating: 'Creating PDF...',
        pdfDownload: 'Download PDF',
        pdfDownloading: 'Downloading...',
        copied: 'Copied',
        share: 'Share Result',
        copyTitle: 'Copy summary to clipboard',
        copyAria: 'Copy summary',
        home: 'Home',
        retake: 'Retake Test'
      },
      tieResult: {
        badge: 'Balanced Preference (?)',
        title: 'No Single Fixed Type Forced',
        tagline: 'One or more dimensions showed identical average scores on both poles.',
        overviewTitle: 'About Your Balanced Preference Result',
        overviewP1:
          'Your code {type} shows an exact balance of mean scores across: {axes}. On those dimensions, your responses do not yet lean clearly toward one pole over the other.',
        overviewP2:
          'To stay transparent and accurate, Psychora marks balanced axes with "?" rather than forcing one of the 16 fixed personality profiles.',
        calloutTitle: 'Why No Single 16-Type Profile Was Forced',
        calloutDesc:
          'Picking a letter arbitrarily when both poles have equal averages would misrepresent your actual responses. You can review the exact per-pole averages across all four dimensions below.',
        axisSummaryTitle: 'Dimension-by-Dimension Summary',
        axisSummarySubtitle: 'Mean score comparison on the 1.00–5.00 Likert scale',
        clearAvgNote: 'Average: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        balancedTag: 'Balanced (?) — No clear lean toward either pole',
        balancedAvgNote: 'Equal averages: {avgA}/5 ({codeA}) vs {avgB}/5 ({codeB})',
        guidanceTitle: 'How to Interpret a Balanced Result',
        guidanceSubtitle: 'Understanding dimensions marked with "?"',
        guidanceItems: [
          'A balanced score suggests both poles feel equally natural depending on the context.',
          'Review the mean score per pole in each dimension card below to see exact differences.',
          'You can retake the assessment anytime if you want to revisit your responses in a calm setting.',
          'Psychora uses an independent preference exploration instrument inspired by the MBTI framework—not an official MBTI test or clinical diagnosis.'
        ]
      },
      sections: {
        overviewTitle: 'Character Overview & Core Essence',
        howOthersSeeTitle: 'How Others Perceive You',
        distTitle: 'Four-Dimension Mean Score Comparison',
        distSubtitle: 'Computed from {answered} items • Mean preference scores (1.00–5.00 scale)',
        guideTitle: 'How to Read Mean Scores & Spectrum Ratios',
        guideDesc:
          'Each pole is scored by taking the average of your Likert responses (1.00–5.00), not as an exam grade or statistical probability. The bar percentages simply reflect the relative ratio of the two pole averages. If both poles have identical averages, the axis is marked "?" as balanced.',
        strengthsTitle: 'Core Strengths (Superpowers)',
        strengthsSubtitle: 'Natural capabilities that support your success',
        growthTitle: 'Growth Areas',
        growthSubtitle: 'Challenges you can strengthen gradually over time',
        commTitle: 'Communication & Interaction Style',
        commSubtitle: 'How you naturally share ideas, collaborate, and respond to others',
        decisionTitle: 'Decision-Making Pattern',
        commExamplesLabel: 'Real-World Interaction Examples:',
        workTitle: 'Work Style & Career Alignment',
        workSubtitle: 'Environments, team rhythms, and roles where your productivity thrives',
        workEnvExamplesLabel: 'Ideal Work Environment Dynamics:',
        careerExamplesLabel: 'Sample Roles & Why They Fit:',
        careerPathsLabel: 'Aligned Career Paths:',
        tipsTitle: 'Practical Daily Tips for {code}',
        tipsSubtitle: '6 simple habits you can put into practice starting today',
        actionLabel: 'Action #{num}',
        instrumentDisclaimer:
          'Methodology Note: Psychora uses an independent preference exploration instrument inspired by the MBTI framework—it is not an official MBTI assessment and does not provide formal psychometric validation or clinical diagnosis.',
        bottomTitle: 'Save or Retake the Test',
        bottomDesc:
          'You can download a full PDF report or start the assessment again from question 1.'
      },
      interactive: {
        tabEssence: 'Core Essence',
        tabOthers: 'How Others See You',
        spectrumEyebrow: '01 — FOUR-DIMENSION SPECTRUM',
        spectrumPickHint: 'Select any axis below to inspect per-pole averages in detail:',
        showAllAxes: 'Show All 4 Axes',
        showSingleAxis: 'Focus 1 Axis',
        dossierEyebrow: '02 — CHARACTER DOSSIER',
        dossierTitle: 'Explore Your Profile in Layers',
        dossierSubtitle: 'Browse strengths, communication style, and notable figures at your own pace.',
        dossierTabs: {
          strengths: 'Strengths & Growth',
          work: 'Communication & Career',
          figures: 'Figures & Daily Actions'
        },
        relateHint: 'Tap points that resonate most with you ({count} selected)',
        figuresTitle: 'Notable Figures Sharing {code}',
        figuresSubtitle: 'Public and historical figures often associated with the {code} mindset.',
        figuresNote: 'Figure archetypes are illustrative based on public biographical records.',
        figuresExampleLabel: 'Notable Real-World Example',
        ctaEyebrow: '03 — NEXT STEPS'
      },
      retakeConfirm: {
        title: 'Retake the Test From the Start?',
        message:
          'Your current quiz session will be reset and you will start from question 1 of {total} shuffled statements. Previous scores will not affect the new session.',
        confirmLabel: 'Yes, Start Over',
        cancelLabel: 'Cancel'
      }
    },
    dimensionBar: {
      totalQuestions: 'Total items:',
      responses: '{count} items',
      dominantBadge: 'Dominant: {name} ({percent}%)',
      dominantBadgeAvg: 'Leans: {name} ({avg}/5)',
      tieBadge: 'Balanced (?)',
      dominantTag: 'Leans',
      avgLabel: 'Mean: {avg} / 5.00',
      itemCountLabel: '{count} items answered',
      tieNotice: 'Balanced score (50% – 50%).',
      tieNoticeBalanced:
        'Mean scores between {poleA} and {poleB} are equal ({avg} / 5.00). Marked "?" because neither pole shows a clear dominant lean yet.',
      tieNoticeLegacy:
        'Both poles on this dimension are evenly balanced and marked "?".'
    },
    admin: {
      backToHome: 'Back to Home',
      title: 'Question Management Panel (CRUD)',
      subtitle:
        'Manage 5-point Likert statements, configure target poles, and audit the 4 MBTI dimensions in real time.',
      buttons: {
        importJson: 'Import JSON',
        importTitle: 'Import questions JSON file',
        exportJson: 'Export JSON',
        exportTitle: 'Download all current questions as JSON',
        resetDefault: 'Reset to {total} Default Items',
        resetTitle: 'Restore the {total} standard built-in questions',
        addQuestion: 'Add Question'
      },
      stats: {
        totalQuestions: 'Total Questions',
        standardMatch: '✓ Matches {total}-item standard',
        registeredCount: '{count} registered',
        activeQuestions: 'Active Items',
        usedInTest: 'Included in quiz',
        dimEI: 'E vs I Axis',
        dimEISub: 'Energy Orientation',
        dimSN: 'S vs N Axis',
        dimSNSub: 'Information & Facts',
        dimTF: 'T vs F Axis',
        dimTFSub: 'Logic / Empathy',
        dimJP: 'J vs P Axis',
        dimJPSub: 'Structure & Flexibility'
      },
      auditTitle: 'Question Dataset Audit Notice',
      searchPlaceholder: 'Search ID, statement text, or dimension pole (e.g. EI_001, E, I)...',
      clearSearchAria: 'Clear search',
      dimensionLabel: 'Dimension:',
      allDimensions: 'All Dimensions',
      dimFilterOptions: {
        EI: 'E vs I (Energy)',
        SN: 'S vs N (Information)',
        TF: 'T vs F (Decisions)',
        JP: 'J vs P (Lifestyle)'
      },
      statusLabel: 'Status:',
      allStatus: 'All Statuses',
      activeOnly: 'Active Only',
      inactiveOnly: 'Inactive Only',
      showingCount: 'Showing {filtered} of {total} questions',
      autoSaveNotice: 'Changes save automatically to LocalStorage',
      emptyTitle: 'No questions match the current filters',
      emptyDesc: 'Try adjusting your search keywords or resetting the filters.',
      item: {
        poleBadge: 'Pole: {pole}',
        reverseScored: 'Reverse Scored',
        active: 'Active',
        inactive: 'Inactive',
        likertNote: '1–5 Likert Scale (Strongly Disagree to Strongly Agree) • Adds weight to pole',
        reverseNote: ' with reverse scoring (6 − value)',
        deactivateTitle: 'Temporarily exclude from quiz',
        activateTitle: 'Re-enable for quiz',
        deactivate: 'Deactivate',
        activate: 'Activate',
        editTitle: 'Edit question',
        deleteTitle: 'Delete question'
      },
      modal: {
        editTitle: 'Edit Question #{id}',
        addTitle: 'Add New Question',
        closeAria: 'Close',
        idLabel: 'Question ID',
        idPlaceholder: 'EI_011',
        pairLabel: 'Dimension Pair',
        pairOptions: {
          EI: 'EI — Extravert vs Introvert',
          SN: 'SN — Sensing vs Intuition',
          TF: 'TF — Thinking vs Feeling',
          JP: 'JP — Judging vs Perceiving'
        },
        poleLabel: 'Target Pole',
        poleOptions: {
          E: 'E — Extravert',
          I: 'I — Introvert',
          S: 'S — Sensing',
          N: 'N — Intuition',
          T: 'T — Thinking',
          F: 'F — Feeling',
          J: 'J — Judging',
          P: 'P — Perceiving'
        },
        statementLabel: 'Default Statement Text (Indonesian / Fallback · 1–5 Likert)',
        statementPlaceholder:
          'Example: Saya biasanya merasa lebih bersemangat setelah menghabiskan waktu bersama banyak orang.',
        statementEnLabel: 'English Statement Text (Optional Override)',
        statementEnPlaceholder:
          'Example: I usually feel more energized after spending time with a lot of people.',
        reverseCheckbox: 'Reverse Scored (score is inverted to 6 − user choice)',
        activeCheckbox: 'Enable this question for use in the quiz assessment',
        cancel: 'Cancel',
        save: 'Save Question'
      },
      importModal: {
        title: 'JSON Import Preview',
        foundTotal: 'Questions Found:',
        distribution: 'Distribution: {ei} EI, {sn} SN, {tf} TF, {jp} JP',
        validMsg: 'All question items are valid and ready to apply.',
        invalidMsg: 'Found {count} validation errors in the file.',
        chooseMethod: 'Choose how to apply the imported dataset:',
        appendBtn: 'Append New Items',
        replaceBtn: 'Replace All'
      },
      deleteConfirm: {
        title: 'Delete Question #{id}?',
        message: 'Text: "{statement}". This will permanently remove the question from the list.',
        confirmLabel: 'Delete Permanently',
        cancelLabel: 'Cancel'
      },
      resetConfirm: {
        title: 'Restore {total} Default Questions?',
        message:
          'All custom modifications will be reset back to the {total} built-in default questions. This action cannot be undone.',
        confirmLabel: 'Yes, Restore {total} Items',
        cancelLabel: 'Cancel'
      },
      messages: {
        poleMismatch: 'Target pole ({pole}) does not match dimension pair ({pair}).',
        duplicateId: 'ID #{id} is already used by another question. Please choose a different ID.',
        updated: 'Question #{id} updated successfully!',
        added: 'Question #{id} added successfully!',
        statusUpdated: 'Question #{id} status updated.',
        deleted: 'Question #{id} deleted.',
        exported: 'Questions JSON file downloaded!',
        exportFilename: 'siapasih-mbti-{count}-questions.json',
        importReadError: 'Failed to read JSON file: {error}',
        importReplaced: '{count} questions imported (replaced existing data).',
        importMerged: '{count} new questions merged successfully.',
        resetSuccess: 'Question dataset restored to the {total} default items!'
      }
    },
    pdf: {
      headerTitle: 'SIAPASIH? • PREFERENCE EXPLORATION REPORT ({total} ITEMS)',
      metaLine:
        'Assessment Date: {date}  |  Completion: {answered} / {total} Statements Answered  |  Platform: SiapaSih? Web',
      defaultBadge: 'PREFERENCE PROFILE',
      balancedBadge: 'BALANCED PREFERENCE (?)',
      balancedTitle: 'Mixed / Balanced Tendencies',
      balancedTagline:
        'One or more dimensions showed equal pole averages; no single 16-type label is forced.',
      balancedOverview: [
        'Your preference code {type} indicates that at least one dimension produced identical mean scores across both poles (marked with "?").',
        'To remain objective, Psychora does not pick an arbitrary tie-break letter or force one of the 16 fixed personality descriptions.',
        'This instrument is an independent self-reflection tool inspired by the MBTI framework—not an official MBTI assessment or clinical diagnosis.'
      ],
      tieAxisNote: 'Both pole averages are equal ({avg}/5) — marked "?" without forcing a winner.',
      balancedSummaryTitle: '3. DIMENSION-BY-DIMENSION SUMMARY',
      balancedAxisStatusTie: 'Balanced (?) — {avgInfo}',
      balancedAxisStatusClear: 'Leans toward {dominant} ({avgInfo})',
      section1: '1. CHARACTER OVERVIEW & NATURAL TENDENCIES',
      section2: '2. FOUR-DIMENSION MEAN PREFERENCE COMPARISON',
      section2Sub:
        'Calculated from per-pole Likert 1–5 mean scores across {answered} answered items (1.00–5.00 scale).',
      dimTitles: {
        EI: 'Energy Orientation',
        SN: 'Information Processing',
        TF: 'Decision Making',
        JP: 'Lifestyle & Structure'
      },
      section3: '3. CORE STRENGTHS (SUPERPOWERS)',
      section4: '4. GROWTH AREAS (NATURAL CHALLENGES)',
      section5: '5. COMMUNICATION & SOCIAL INTERACTION STYLE',
      section6: '6. WORK STYLE & CAREER ENVIRONMENT ALIGNMENT',
      careerPathsPrefix: 'Aligned Career Fields: {paths}',
      section7: '7. PRACTICAL DAILY TIPS (ACTIONABLE ADVICE)',
      footerLeft:
        'SiapaSih? Psychora • Independent Reflective Preference Report (Non-Clinical) • {total} Items',
      pageOfTotal: 'Page {page} of {totalPages}',
      filename: 'Preference-Result-{code}-SiapaSih.pdf'
    }
  }
};
