/**
 * Comprehensive descriptive data for all 16 MBTI Personality Types in Indonesian.
 * Ditulis secara mendalam, gamblang, dan sangat ramah untuk orang awam tanpa istilah membingungkan.
 */

export const PERSONALITY_GROUPS = {
  ANALYSTS: { 
    name: 'Para Analis (NT)', 
    title: 'Analis',
    textColor: 'text-purple-600 dark:text-purple-400', 
    accentBg: 'bg-purple-100 dark:bg-purple-950/70', 
    badge: 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    cardBorder: 'border-purple-200/80 dark:border-purple-800/70',
    primaryButton: 'bg-purple-600 hover:bg-purple-700 shadow-purple-200 dark:shadow-purple-950/50',
    gradient: 'from-purple-600 to-indigo-600',
    lightGradient: 'from-purple-50/90 to-indigo-50/50 dark:from-purple-950/40 dark:to-indigo-950/30',
    iconBg: 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300',
    typeBadge: 'bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-200'
  },
  DIPLOMATS: { 
    name: 'Para Diplomat (NF)', 
    title: 'Diplomat',
    textColor: 'text-emerald-600 dark:text-emerald-400', 
    accentBg: 'bg-emerald-100 dark:bg-emerald-950/70', 
    badge: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    cardBorder: 'border-emerald-200/80 dark:border-emerald-800/70',
    primaryButton: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200 dark:shadow-emerald-950/50',
    gradient: 'from-emerald-600 to-teal-600',
    lightGradient: 'from-emerald-50/90 to-teal-50/50 dark:from-emerald-950/40 dark:to-teal-950/30',
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300',
    typeBadge: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
  },
  SENTINELS: { 
    name: 'Para Pengawal (SJ)', 
    title: 'Pengawal',
    textColor: 'text-blue-600 dark:text-blue-400', 
    accentBg: 'bg-blue-100 dark:bg-blue-950/70', 
    badge: 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    cardBorder: 'border-blue-200/80 dark:border-blue-800/70',
    primaryButton: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200 dark:shadow-blue-950/50',
    gradient: 'from-blue-600 to-cyan-600',
    lightGradient: 'from-blue-50/90 to-sky-50/50 dark:from-blue-950/40 dark:to-sky-950/30',
    iconBg: 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300',
    typeBadge: 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
  },
  EXPLORERS: { 
    name: 'Para Penjelajah (SP)', 
    title: 'Penjelajah',
    textColor: 'text-amber-600 dark:text-amber-400', 
    accentBg: 'bg-amber-100 dark:bg-amber-950/70', 
    badge: 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    cardBorder: 'border-amber-200/80 dark:border-amber-800/70',
    primaryButton: 'bg-amber-500 hover:bg-amber-600 shadow-amber-200 dark:shadow-amber-950/50',
    gradient: 'from-amber-500 to-orange-500',
    lightGradient: 'from-amber-50/90 to-orange-50/50 dark:from-amber-950/40 dark:to-orange-950/30',
    iconBg: 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300',
    typeBadge: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
  }
};

export const PERSONALITY_TYPES = {
  // ==========================================
  // PARA ANALIS (NT) - Ungu
  // ==========================================
  INTJ: {
    code: 'INTJ',
    name: 'Sang Arsitek Strategis',
    category: 'ANALYSTS',
    groupName: 'Para Analis (NT)',
    tagline: 'Segala hal selalu bisa ditingkatkan melalui strategi cerdas dan pemikiran mendalam.',
    description: 'INTJ adalah pemikir mandiri dengan visi jangka panjang yang sangat terarah. Anda memandang dunia seperti papan catur raksasa: setiap langkah memiliki sebab dan akibat, dan Anda selalu merancang rencana tiga langkah lebih maju dari orang lain. Anda tidak mudah puas dengan jawaban "karena memang dari dulu sudah begitu", melainkan selalu mencari cara yang lebih efisien, logis, dan elegan.',
    overview: [
      'Sebagai seorang INTJ (Introvert, Intuitive, Thinking, Judging), Anda mengumpulkan energi dari ketenangan berpikir sendiri, melihat pola masa depan di balik kejadian, mengambil keputusan berdasarkan logika dingin, serta menyukai rencana hidup yang tersusun rapi.',
      'Dalam kehidupan nyata, Anda adalah orang yang sangat menghargai waktu dan benci pemborosan energi. Anda lebih memilih memiliki 1-2 sahabat karib yang bisa diajak diskusi bermutu daripada 50 kenalan basa-basi. Jika dihadapkan pada masalah besar, Anda tidak akan panik; Anda akan menyepi sejenak, membedah akar masalahnya, dan keluar dengan solusi sistematis yang matang.'
    ],
    howOthersSeeYou: 'Orang lain sering memandang Anda sebagai sosok yang tenang, cerdas, berwibawa, dan mandiri. Namun, bagi yang belum kenal dekat, Anda kadang terkesan pendiam atau susah ditebak karena jarang mengumbar emosi di tempat umum.',
    // Assisted-by: Antigravity:gemini-4-carbon (2026-12-11)
    strengths: [
      'Pemikiran Strategis Jangka Panjang: Mampu memetakan arah tren dan mengantisipasi efek domino beberapa tahun ke depan, misalnya menyusun rencana cadangan sebelum risiko proyek muncul.',
      'Mandiri & Teguh pada Analisis: Memiliki keyakinan kuat pada argumen berbasis data tanpa mudah goyah oleh tekanan mayoritas atau sekadar tren populer.',
      'Orientasi Efisiensi Sistemik: Cepat melihat alur kerja yang berbelit lalu merampingkannya menjadi prosedur otomatis atau kerangka kerja yang hemat waktu.',
      'Kemauan Belajar Mendalam: Terdorong menguasai subjek rumit dari akar teori hingga penerapan teknis tanpa perlu diawasi orang lain.',
      'Standar Kualitas Presisi: Menolak hasil kerja asal selesai; setiap dokumen, kode, atau strategi dirancang agar tahan uji dalam jangka panjang.',
      'Ketenangan Objektif Saat Krisis: Tetap berkepala dingin ketika situasi mendadak kacau dan langsung memisahkan fakta inti dari kepanikan emosional.'
    ],
    growthAreas: [
      'Terkesan Terlalu Kritis atau Dingin: Kadang kurang sabar saat rekan diskusi membutuhkan waktu lebih lama untuk menangkap alur logika yang bagi Anda sudah jelas.',
      'Perfeksionisme yang Menunda Rilis: Sering merasa belum puas jika eksekusi nyata di lapangan baru mencapai 90% dari cetak biru ideal di kepala.',
      'Mengabaikan Nuansa Emosional: Cenderung melupakan bahwa penerimaan sebuah ide sering bergantung pada pendekatan hati, bukan semata-mata keakuratan data.',
      'Enggan Meminta Bantuan Lebih Awal: Lebih memilih memikul masalah teknis sendirian terlalu lama daripada mendelegasikan sebagian beban ke rekan tim.',
      'Alergi pada Basa-Basi Sosial: Kadang melewatkan ritual sapaan ringan yang sebenarnya penting untuk membangun kepercayaan interpersonal di tempat kerja.',
      'Kaku saat Rencana Diubah Mendadak: Merasa terganggu bila jadwal atau arsitektur kerja yang sudah dirancang matang dirombak secara impulsif tanpa alasan kuat.'
    ],
    communicationStyle: 'Lugas, terstruktur, hemat kata, dan langsung menuju akar persoalan tanpa berputar-putar pada basa-basi. Anda lebih menyukai diskusi berbasis bukti, kerangka tertulis yang runtut, serta percakapan mendalam yang menghasilkan kesimpulan atau keputusan konkret.',
    decisionMaking: 'Objektif dan minim bias emosional dengan menimbang rasio risiko, efisiensi sumber daya, serta proyeksi dampak hingga beberapa tahun ke depan. Anda jarang tergesa-gesa ikut arus, melainkan menguji setiap opsi menggunakan skenario terburuk sebelum mengunci pilihan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Membuka pembicaraan dengan tujuan akhir rapat, menyajikan 2-3 opsi solusi berbasis data, dan memangkas topik yang melebar dari agenda.',
      'Menyampaikan & Menerima Masukan: Memberikan koreksi langsung pada letak kesalahan sistem tanpa bermaksud menyerang pribadi, serta menghargai kritik balik yang disertai bukti logis.',
      'Merespons Konflik: Menarik diri sejenak untuk menenangkan suasana lalu kembali dengan argumen tertulis yang membedah akar masalah secara netral.',
      'Tips bagi Lawan Bicara: Sampaikan inti pesan di kalimat pertama beserta alasan logisnya, hindari drama berlebihan, dan beri ruang waktu bagi INTJ untuk mencerna usulan.'
    ],
    workStyle: 'Paling produktif ketika diberi otonomi penuh untuk merancang metode kerja sendiri tanpa mikromanajemen harian. Anda menyukai sasaran akhir yang jelas, standar kualitas tinggi, serta waktu fokus tanpa interupsi untuk membangun sistem berskala kompleks.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan berbasis meritokrasi yang menghargai kompetensi, argumen rasional, dan kejelasan tanggung jawab dibanding senioritas semu.',
      'Ritme & Fokus Harian: Blok waktu hening minimal 2-3 jam tanpa gangguan rapat mendadak untuk kerja mendalam (deep work) dan perancangan arsitektur.',
      'Pemicu Penurunan Energi: Rapat status harian tanpa agenda jelas, birokrasi berulang yang tidak masuk akal, serta pengawasan mikro pada detail sepele.'
    ],
    careerPaths: [
      'Software / Cloud Solutions Architect',
      'Konsultan Strategi Korporasi',
      'Data Scientist & AI Engineer',
      'Peneliti Sains / Akademisi R&D',
      'Analis Investasi & Manajemen Risiko',
      'Cybersecurity Strategist',
      'Perencana Sistem Kebijakan Publik',
      'Product Strategist Teknologi'
    ],
    careerExamples: [
      {
        role: 'Software & Cloud Architect',
        fit: 'Memungkinkan Anda merancang cetak biru sistem berskala besar yang efisien, terukur, dan mengantisipasi beban masa depan.'
      },
      {
        role: 'Konsultan Strategi Bisnis & Risiko',
        fit: 'Memanfaatkan ketajaman Anda membedah inefisiensi organisasi klien dan menyusun peta jalan transformasi jangka panjang.'
      },
      {
        role: 'Data Scientist / Peneliti R&D',
        fit: 'Memberi ruang kerja mandiri untuk menggali pola tersembunyi dari data kompleks menjadi inovasi berbasis bukti.'
      }
    ],
    dailyTips: [
      'Awali pesan kerja dengan satu kalimat sapaan hangat atau apresiasi singkat sebelum langsung masuk ke poin koreksi teknis.',
      'Terapkan prinsip iterasi bertahap: luncurkan versi pertama yang sudah berfungsi 85% baik, lalu sempurnakan berdasarkan uji lapangan.',
      'Tetapkan jam batas "berhenti menganalisis" setiap malam (misalnya pukul 21.30) agar pikiran tidak terus berputar menjelang tidur.',
      'Saat rekan curhat masalah personal, tanyakan dulu "Apakah kamu butuh didengarkan atau butuh saran solusi?" sebelum membedah masalahnya.',
      'Latih pendelegasian dengan menyerahkan satu tugas utuh kepada rekan tim beserta kriteria hasil akhirnya, tanpa mengintervensi cara kerjanya.',
      'Jadwalkan aktivitas fisik ringan seperti jalan kaki tanpa podcast agar otak mendapatkan jeda dari pemrosesan informasi terus-menerus.'
    ]
  },

  INTP: {
    code: 'INTP',
    name: 'Sang Pemikir Logis & Konseptor',
    category: 'ANALYSTS',
    groupName: 'Para Analis (NT)',
    tagline: 'Mencari kebenaran hakiki dan membongkar rahasia bagaimana dunia bekerja.',
    description: 'INTP adalah penjelajah ide sejati yang tidak pernah berhenti penasaran. Pikiran Anda seperti laboratorium intelektual: Anda gemar membongkar konsep, mencari kelemahan dalam argumen, dan menemukan hubungan unik antara dua hal yang tampaknya sama sekali tidak berkaitan.',
    overview: [
      'Sebagai seorang INTP, Anda menyukai ruang hening untuk merenung, haus akan pengetahuan baru, mengandalkan penalaran logis, dan lebih menyukai pilihan yang fleksibel daripada jadwal kaku yang mengikat.',
      'Dalam pergaulan sehari-hari, Anda adalah pribadi yang santai, tidak suka menghakimi gaya hidup orang lain, dan memiliki selera humor cerdas yang khas. Anda mungkin tampak linglung karena pikiran Anda sedang berkelana memikirkan teori menarik, namun saat topik yang Anda sukai dibahas, mata Anda akan berbinar dan penjelasan Anda sangat mendalam.'
    ],
    howOthersSeeYou: 'Orang di sekitar Anda mengagumi kecerdasan orisinal Anda dan sering meminta pendapat ketika menghadapi teka-teki rumit. Anda dipandang ramah dan santai, meski kadang dianggap penyendiri yang asyik dengan dunianya sendiri.',
    strengths: [
      'Penalaran Analitis & Orisinal: Mampu mendeteksi celah logika atau kontradiksi tersembunyi dalam argumen yang tampak meyakinkan bagi kebanyakan orang.',
      'Keterbukaan Intelektual Tinggi: Tidak dogmatis; Anda siap merevisi pendapat pribadi detik itu juga apabila disodori bukti baru yang lebih valid.',
      'Kejujuran Objektif: Menilai kualitas gagasan murni dari koherensi logikanya tanpa silau oleh jabatan, popularitas, atau senioritas pembicara.',
      'Pemecahan Masalah Konseptual: Piawai merumuskan model atau algoritma kreatif untuk persoalan abstrak yang belum memiliki SOP baku.',
      'Sintesis Lintas Disiplin: Gemar menghubungkan wawasan dari bidang berbeda, seperti memadukan prinsip fisika, psikologi, dan pemrograman.',
      'Ketenangan Non-Reaktif: Jarang terpancing drama emosional kelompok sehingga mampu menjadi penengah yang jernih saat diskusi memanas.'
    ],
    growthAreas: [
      'Jebakan Analisis Berlebihan (Analysis Paralysis): Terlalu asyik mengeksplorasi semua kemungkinan teoretis hingga menunda langkah eksekusi pertama.',
      'Cepat Jenuh pada Eksekusi Rutin: Begitu teka-teki konseptualnya berhasil dipecahkan di kepala, minat untuk mengurus detail administratifnya langsung turun.',
      'Kecenderungan Menunda (Prokrastinasi): Mudah terdistraksi oleh topik riset baru yang menarik tepat sebelum proyek lama benar-benar rampung.',
      'Terkesan Mengawang atau Kurang Hadir: Pikiran yang terus mengembara kadang membuat Anda tampak tidak menyimak obrolan ringan orang terdekat.',
      'Terlalu Teknis Saat Menjelaskan: Kadang menyertakan terlalu banyak pengecualian dan kualifikasi istilah sehingga pendengar awam kehilangan poin intinya.',
      'Mengabaikan Kebutuhan Fisik Harian: Saat tenggelam dalam eksperimen atau bacaan seru, sering lupa jam makan, istirahat, atau kerapian meja kerja.'
    ],
    communicationStyle: 'Presisi dalam pemilihan kosakata, reflektif, kaya akan analogi konseptual, serta gemar menguji ide melalui pertanyaan "bagaimana jika...". Anda berbicara dengan nada tenang dan bernuansa eksploratif, lebih senang berdiskusi mendalam secara asinkron atau empat mata dibanding tampil di forum seremonial.',
    decisionMaking: 'Membedah persoalan dari prinsip paling mendasar (first principles), memverifikasi konsistensi logika internal, dan menyingkirkan asumsi warisan yang tidak relevan. Anda cenderung menjaga opsi tetap terbuka selama mungkin agar tidak melewatkan informasi baru yang krusial.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Jarang berebut bicara di awal, namun melontarkan satu pertanyaan tajam di tengah diskusi yang mengubah arah pemikiran seluruh tim.',
      'Menyampaikan & Menerima Masukan: Mengkritisi akurasi asumsi secara objektif tanpa nada personal, dan sangat menikmati debat korektif selama argumennya masuk akal.',
      'Merespons Konflik: Menghindari adu emosi suara keras; memilih mengurai letak kesalahpahaman definisi secara dingin atau menepi sampai suasana rasional kembali.',
      'Tips bagi Lawan Bicara: Berikan ruang eksplorasi ide tanpa memaksa jawaban instan detik itu juga, dan jelaskan alasan "mengapa" di balik sebuah aturan.'
    ],
    workStyle: 'Berkembang maksimal di lingkungan yang fleksibel, minim hierarki kaku, dan menghargai eksplorasi intelektual. Anda bekerja sangat efektif dalam ledakan fokus intens ketika menghadapi persoalan kompleks yang menantang daya cipta analitis.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Organisasi datar (flat) yang menilai hasil pemikiran dan inovasi teknis, bukan sekadar kepatuhan jam duduk atau formalitas berpakaian.',
      'Ritme & Fokus Harian: Jadwal fleksibel dengan otonomi memilih pendekatan teknis serta akses langsung untuk menguji prototipe.',
      'Pemicu Penurunan Energi: Pekerjaan input data repetitif tanpa ruang otomasi, aturan prosedural kaku tanpa alasan logis, dan rapat basa-basi berkepanjangan.'
    ],
    careerPaths: [
      'Software Engineer & Algorithm Designer',
      'Peneliti AI / Machine Learning',
      'Fisikawan / Matematikawan Riset',
      'Analis Kebijakan & Ekonomi',
      'Game Systems & Mechanics Designer',
      'Arsitek Basis Data & Sistem Terdistribusi',
      'Kriptografer / Peneliti Keamanan Siber',
      'Penulis Sains / Esais Filosofis'
    ],
    careerExamples: [
      {
        role: 'Backend / Algorithm Engineer',
        fit: 'Menyalurkan kesenangan Anda merancang logika sistem yang elegan untuk memecahkan bottleneck teknis yang rumit.'
      },
      {
        role: 'Peneliti R&D / Analis Kebijakan',
        fit: 'Memberi keleluasaan menguji hipotesis, membongkar asumsi lama, dan menyusun kerangka teori berbasis data.'
      },
      {
        role: 'Game Systems Designer',
        fit: 'Menggabungkan imajinasi konseptual dengan aturan matematika seimbang untuk membangun mekanika dunia virtual.'
      }
    ],
    dailyTips: [
      'Gunakan aturan "Rilis Versi 0.8": paksa diri mengeksekusi solusi yang sudah 80% matang dalam batas waktu tertentu sebelum menyempurnakannya.',
      'Batasi maksimal 3 prioritas harian di catatan tempel meja agar ide cemerlang tidak menguap di tengah tumpukan tab browser.',
      'Latih merangkum penjelasan rumit menjadi "1 kalimat kesimpulan utama" terlebih dahulu sebelum menjabarkan detail teknisnya kepada rekan kerja.',
      'Pasang pengingat waktu makan dan peregangan tubuh saat sedang larut dalam pemrograman, riset, atau membaca.',
      'Pasangkan diri dengan rekan kerja bertipe eksekutor terstruktur untuk membantu mengawal tahap penyelesaian akhir proyek.',
      'Luangkan waktu berjalan santai di ruang terbuka hijau untuk menyegarkan otak dari kelelahan berpikir abstrak.'
    ]
  },

  ENTJ: {
    code: 'ENTJ',
    name: 'Sang Komandan Pemimpin Visioner',
    category: 'ANALYSTS',
    groupName: 'Para Analis (NT)',
    tagline: 'Memimpin perubahan dengan tekad baja, visi berani, dan eksekusi presisi.',
    description: 'ENTJ adalah sosok penggerak alami yang memiliki energi besar, ketegasan luar biasa, dan kemampuan melihat gambaran masa depan dengan sangat jelas. Di mana ada kekacauan atau ketidakpastian, di situlah Anda hadir untuk menata arah, membagi peran, dan membawa semua orang menuju kemenangan bersama.',
    overview: [
      'Sebagai ENTJ, Anda mendapatkan energi dari memimpin dan berinteraksi dengan orang banyak, berpikir visioner tentang potensi pertumbuhan, mengambil keputusan berdasarkan fakta dan angka, serta menyukai struktur yang rapi dan terorganisir.',
      'Bagi Anda, rintangan bukanlah alasan untuk berhenti melainkan tantangan yang memacu adrenalin. Anda percaya bahwa dengan strategi yang tepat dan kemauan kerja keras, tidak ada target yang mustahil untuk dicapai.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai pemimpin yang karismatik, percaya diri tinggi, dan sangat bisa diandalkan dalam situasi genting. Anda adalah sosok "problem solver" yang tidak ragu mengambil tanggung jawab ketika orang lain takut melangkah.',
    strengths: [
      'Kepemimpinan Strategis & Penggerak Massa: Mampu menerjemahkan visi besar yang abstrak menjadi peta jalan konkret yang membakar semangat kerja seluruh tim.',
      'Ketegasan Pengambilan Keputusan: Berani memutus kebuntuan dengan cepat berdasarkan analisis risiko tanpa terjebak keraguan berlarut-larut.',
      'Orkestrasi Sistem & Delegasi: Piawai membaca kekuatan tiap anggota tim, menempatkan orang yang tepat di posisi kunci, dan mengawal pencapaian target.',
      'Daya Tahan Tinggi di Bawah Tekanan: Semakin genting situasi bisnis atau proyek, semakin tajam fokus Anda dalam mengambil alih kemudi.',
      'Orientasi Pertumbuhan & Skala: Selalu berpikir bagaimana melipatgandakan dampak dan membangun sistem yang dapat berkembang (scalable).',
      'Komunikasi Persuasif & Berwibawa: Mampu meyakinkan pemangku kepentingan lewat argumen terstruktur yang memadukan visi jangka panjang dan angka nyata.'
    ],
    growthAreas: [
      'Nada Bicara Terlalu Mengintimidasi: Ketegasan dan tempo kerja Anda yang cepat kadang membuat rekan yang lebih kalem merasa tertekan atau takut berpendapat.',
      'Kurang Sabar terhadap Proses Emosional: Cenderung memandang keraguan atau kelelahan batin anggota tim sebagai ketidakefisienan yang harus segera dilewati.',
      'Kecenderungan Workaholic: Sulit mematikan mode kompetitif sehingga kerap mengorbankan waktu istirahat dan relasi personal demi target berikutnya.',
      'Mengambil Alih Kemudi Terlalu Cepat: Saat orang lain bekerja lambat, Anda mudah tergoda merebut tugas tersebut ketimbang membimbing mereka sampai bisa.',
      'Meremehkan Detail Kecil di Lapangan: Fokus kuat pada strategi makro kadang membuat hambatan teknis mikro terlewat dari radar.',
      'Sulit Menerima Ketidakpastian Pasif: Merasa gelisah bila berada dalam situasi yang tidak bisa segera dikendalikan atau diintervensi.'
    ],
    communicationStyle: 'Tegas, berenergi tinggi, terstruktur, dan selalu berorientasi pada langkah aksi berikutnya. Anda menyukai perdebatan ide yang lugas dan produktif, berbicara dengan intonasi meyakinkan, serta mengharapkan lawan bicara hadir dengan persiapan yang matang.',
    decisionMaking: 'Sangat rasional, cepat, dan berfokus pada hasil terukur jangka panjang (ROI, efisiensi waktu, dan keunggulan strategis). Anda berani mengambil risiko kalkulatif yang besar selama data pendukungnya jelas dan rencana mitigasinya sudah disiapkan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Memimpin alur diskusi secara aktif, merangkum poin perdebatan menjadi keputusan final, lalu menutup rapat dengan pembagian PIC dan tenggat waktu.',
      'Menyampaikan & Menerima Masukan: Memberikan evaluasi performa secara terus terang tanpa memperhalus fakta, serta menghormati rekan yang berani menyanggah dengan data kuat.',
      'Merespons Konflik: Menghadapi masalah secara frontal dan solutif di meja diskusi agar hambatan segera tuntas dan tim bisa kembali bergerak maju.',
      'Tips bagi Lawan Bicara: Langsung sampaikan rekomendasi solusi beserta metrik pendukungnya, jangan bertele-tele pada alasan, dan tunjukkan komitmen eksekusi.'
    ],
    workStyle: 'Berkembang pesat di posisi pengambil keputusan, transformasi organisasi, dan proyek berskala menantang dengan target agresif. Anda menetapkan standar keunggulan tinggi bagi diri sendiri maupun tim, serta menyukai metrik keberhasilan yang transparan.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan berkinerja tinggi yang bergerak cepat, menghargai inisiatif kepemimpinan, dan memberi kewenangan eksekusi nyata.',
      'Ritme & Fokus Harian: Kombinasi rapat strategis singkat, pemantauan indikator utama, serta negosiasi lintas divisi untuk membuka sumbatan proyek.',
      'Pemicu Penurunan Energi: Kepemimpinan atasan yang plin-plan tanpa visi, budaya kantor yang alergi perubahan, dan rapat panjang tanpa keputusan akhir.'
    ],
    careerPaths: [
      'CEO / Direktur Eksekutif Perusahaan',
      'VP of Operations / General Manager',
      'Venture Capitalist & Private Equity',
      'Konsultan Manajemen & Transformasi',
      'Pengacara Korporasi & M&A',
      'Group Product Manager Teknologi',
      'Direktur Pengembangan Bisnis',
      'Founder Startup Skala Pertumbuhan'
    ],
    careerExamples: [
      {
        role: 'CEO / Direktur Operasional',
        fit: 'Memberi panggung penuh bagi kemampuan Anda menyatukan visi jangka panjang, alokasi sumber daya, dan eksekusi lintas tim.'
      },
      {
        role: 'Konsultan Manajemen Eksekutif',
        fit: 'Menantang ketajaman strategis Anda mendiagnosis krisis perusahaan dan memimpin restrukturisasi berdampak nyata.'
      },
      {
        role: 'Group Product Manager / Venture Investor',
        fit: 'Memadukan insting peluang pasar berskala besar dengan pengambilan keputusan investasi dan peta jalan produk yang tegas.'
      }
    ],
    dailyTips: [
      'Terapkan jeda 10 detik untuk menyimak penuh pendapat anggota tim sebelum melontarkan sanggahan atau instruksi perbaikan.',
      'Sisipkan apresiasi spesifik atas usaha rekan kerja, bukan hanya menyoroti target berikutnya yang masih kurang.',
      'Jadwalkan minimal satu blok waktu akhir pekan tanpa agenda produktivitas untuk menjaga kualitas hubungan keluarga dan kesehatan.',
      'Saat mendelegasikan tugas, tahan keinginan mengintervensi cara teknis selama rekan tim masih berada di jalur hasil yang disepakati.',
      'Latih mengajukan pertanyaan terbuka seperti "Apa hambatan terbesar yang kamu rasakan?" agar anggota tim yang pendiam berani bersuara.',
      'Gunakan olahraga terukur sebagai saluran sehat untuk melepaskan ketegangan kompetitif setelah jam kerja usai.'
    ]
  },

  ENTP: {
    code: 'ENTP',
    name: 'Sang Inovator & Katalisator Ide',
    category: 'ANALYSTS',
    groupName: 'Para Analis (NT)',
    tagline: 'Selalu ada sudut pandang baru yang belum pernah dijelajahi siapa pun.',
    description: 'ENTP adalah pribadi yang gesit secara mental, humoris, dan gemar menantang cara berpikir lama. Anda melihat kemungkinan di mana-mana dan senang menjadi orang yang memantik ide-ide baru yang segar, orisinal, dan mendobrak kebiasaan kuno.',
    overview: [
      'Sebagai ENTP, Anda menyukai pergaulan dinamis, memandang hidup penuh dengan potensi terobosan, menggunakan logika untuk menguji segala hal, dan menyukai kebebasan spontan tanpa batasan aturan kaku.',
      'Anda sangat menikmati obrolan seru dan debat sehat untuk menguji argumen dari berbagai sudut pandang. Di pesta atau ruang rapat, kehadiran Anda selalu menghidupkan suasana karena Anda penuh dengan cerita menarik, ide kreatif, dan celetukan cerdas.'
    ],
    howOthersSeeYou: 'Teman-teman memandang Anda sebagai sosok yang asyik, berpikiran terbuka, berwawasan luas, dan tidak pernah membosankan. Anda sering dijuluki "pabrik ide" yang selalu punya jawaban tak terduga untuk setiap masalah.',
    strengths: [
      'Katalisator Ide & Terobosan: Mampu menghasilkan lusinan pendekatan alternatif dalam waktu singkat ketika tim mengalami jalan buntu.',
      'Komunikasi Karismatik & Persuasif: Piawai merangkai argumen cerdas dengan humor segar yang memikat audiens maupun mitra negosiasi.',
      'Kelincahan Adaptasi Tinggi: Tidak panik saat rencana berubah mendadak; Anda justru menikmati improvisasi strategis di tengah dinamika baru.',
      'Keberanian Menantang Status Quo: Berani mempertanyakan prosedur usang yang tidak lagi relevan sehingga membuka ruang inovasi organisasi.',
      'Pemahaman Pola Lintas Industri: Cepat menangkap tren dari satu bidang lalu mengadaptasinya secara kreatif ke konteks bisnis atau produk lain.',
      'Ketahanan Mental terhadap Kegagalan: Memandang eksperimen yang gagal bukan sebagai aib, melainkan data berharga untuk iterasi berikutnya.'
    ],
    growthAreas: [
      'Sulit Menuntaskan Tahap Akhir Proyek: Sangat berapi-api saat merancang konsep awal, namun mudah kehilangan minat ketika masuk ke perawatan rutin.',
      'Gemar Berdebat Tanpa Sadar Situasi: Kebiasaan menguji argumen (devil’s advocate) kadang disalahartikan sebagai sikap menentang atau kurang empatik.',
      'Overkomitmen pada Banyak Ide: Mudah berkata "ya" pada terlalu banyak proyek menarik sekaligus sehingga fokus dan tenaga terpecah.',
      'Kurang Disiplin pada Administrasi: Cenderung menunda pelaporan dokumen, pencatatan anggaran detail, atau kepatuhan SOP yang repetitif.',
      'Gelisah dalam Rutinitas Stabil: Cepat merasa bosan dan memicu perubahan baru bahkan ketika sistem yang berjalan sebenarnya belum perlu dirombak.',
      'Melewatkan Sensitivitas Perasaan Rekan: Lelucon spontan yang tajam terkadang menyinggung rekan kerja yang lebih mengutamakan harmoni perasaan.'
    ],
    communicationStyle: 'Cepat, ekspresif, kaya akan analogi jenaka, dan sangat interaktif dalam memancing tukar pikiran dua arah. Anda gemar membedah gagasan dari sisi yang berlawanan untuk menguji kekuatannya, sehingga percakapan bersama Anda selalu terasa hidup dan menantang wawasan.',
    decisionMaking: 'Mengeksplorasi berbagai skenario peluang secara paralel, menguji kelayakan logis tiap opsi, lalu memilih jalur yang memberikan daya ungkit inovasi paling tinggi. Anda menyukai keputusan yang adaptif dan masih menyisakan ruang manuver kreatif di tengah jalan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Menghidupkan sesi brainstorming dengan melontarkan ide tak terduga dan menantang asumsi lama agar solusi tim naik kelas.',
      'Menyampaikan & Menerima Masukan: Menyampaikan kritik secara lugas diselingi humor ringan, serta sangat terbuka didebat balik tanpa menyimpan dendam pribadi.',
      'Merespons Konflik: Mengajak lawan bicara membedah masalah secara rasional dari berbagai perspektif, meski perlu berhati-hati agar tidak terkesan memenangkan debat.',
      'Tips bagi Lawan Bicara: Tanggapi ide liarnya dengan rasa ingin tahu logis, jangan langsung mematikan gagasan dengan kalimat "dari dulu aturannya begini".'
    ],
    workStyle: 'Berkinerja puncak di lingkungan dinamis yang memberi ruang eksperimen luas, tantangan masalah baru, dan kolaborasi lintas fungsi. Anda paling bersinar pada fase perintisan (0-ke-1), pemecahan krisis kreatif, serta negosiasi strategis dibandingkan pekerjaan klerikal berulang.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Tim inovatif yang terbuka pada eksperimen cepat, toleran terhadap uji coba gagasan baru, dan minim birokrasi berlapis.',
      'Ritme & Fokus Harian: Variasi proyek yang dinamis, sesi diskusi ide singkat dengan rekan cerdas, serta kebebasan mengatur metode kerja.',
      'Pemicu Penurunan Energi: Pekerjaan pemeliharaan rutin yang sama setiap hari, aturan mikro yang kaku, dan lingkungan yang anti terhadap pertanyaan kritis.'
    ],
    careerPaths: [
      'Startup Founder & Co-Founder',
      'Creative Director / Brand Strategist',
      'Product Innovation & Growth Lead',
      'Strategic Business Negotiator',
      'Jurnalis Investigasi / Podcaster',
      'Venture Builder / Konsultan Inovasi',
      'Pengacara Litigasi & Debat Hukum',
      'UX Strategist & Service Designer'
    ],
    careerExamples: [
      {
        role: 'Startup Founder / Venture Builder',
        fit: 'Memanfaatkan keberanian Anda merintis produk baru dari nol, melakukan pivot cepat, dan meyakinkan mitra maupun investor.'
      },
      {
        role: 'Creative Director / Product Innovation Lead',
        fit: 'Menyalurkan arus ide orisinal Anda untuk merancang kampanye atau fitur produk yang segar dan berbeda dari kompetitor.'
      },
      {
        role: 'Strategic Negotiator / Konsultan Bisnis',
        fit: 'Mengoptimalkan kelincahan berpikir cepat dan kemampuan persuasi Anda saat mencari solusi kreatif di meja perundingan.'
      }
    ],
    dailyTips: [
      'Terapkan aturan "Satu Masuk, Satu Tuntas": jangan membuka proyek baru sebelum satu tanggungan lama resmi diselesaikan hingga tuntas.',
      'Sebelum menyanggah pendapat rekan, tanyakan pada diri sendiri apakah debat ini penting bagi hasil kerja atau sekadar seru secara intelektual.',
      'Gunakan papan kanban visual dengan maksimal 2 kartu berstatus "Sedang Dikerjakan" agar energi Anda tidak terpecah.',
      'Gandeng rekan kerja yang teliti secara operasional untuk mengawal jadwal detail, dokumentasi, dan tindak lanjut administratif.',
      'Luangkan 5 menit di akhir diskusi untuk mengonfirmasi kesepakatan tertulis supaya ide cemerlang di rapat benar-benar dieksekusi.',
      'Beri ruang mendengarkan penuh saat teman sedang mencurahkan perasaan tanpa langsung mengalihkannya menjadi lelucon atau perdebatan logika.'
    ]
  },

  // ==========================================
  // PARA DIPLOMAT (NF) - Hijau
  // ==========================================
  INFJ: {
    code: 'INFJ',
    name: 'Sang Advokat Bijak & Visioner Hati',
    category: 'DIPLOMATS',
    groupName: 'Para Diplomat (NF)',
    tagline: 'Mendedikasikan hidup untuk menciptakan harmoni mendalam dan kebaikan bersama.',
    description: 'INFJ adalah salah satu tipe kepribadian paling istimewa: perpaduan langka antara idealisme yang tulus dan tekad kuat untuk mewujudkannya menjadi nyata. Anda memiliki empati mendalam yang mampu merasakan suasana hati dan niat orang lain, bahkan sebelum mereka mengucapkannya dengan kata-kata.',
    overview: [
      'Sebagai INFJ, Anda mengisi kembali energi dalam keheningan batin, memiliki intuisi tajam mengenai dinamika psikologi manusia, mendasarkan keputusan pada nilai-nilai moral, dan menyukai keteraturan hidup yang terencana.',
      'Anda bukan sekadar pemimpi; Anda memiliki dorongan batin yang kuat untuk meninggalkan dunia dalam keadaan yang lebih baik dari saat Anda menemukannya. Anda sangat selektif dalam memilih lingkaran pertemanan, namun jika Anda sudah mempercayai seseorang, kesetiaan dan ketulusan Anda tidak ada tandingannya.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai pendengar setia yang menenangkan, bijaksana melampaui usia, dan memiliki integritas yang teguh. Anda sering menjadi tempat curhat utama bagi orang-orang terdekat saat mereka menghadapi badai hidup.',
    strengths: [
      'Intuisi Emosional Mendalam: Mampu menangkap perubahan nada suara, bahasa tubuh, dan kegelisahan tak terucap dari lawan bicara secara akurat.',
      'Integritas & Kompas Moral Kokoh: Teguh memegang prinsip etika dan keadilan kemanusiaan meskipun harus berdiri berbeda dari arus populer.',
      'Komunikasi yang Menggerakkan Makna: Piawai merangkai gagasan visioner menjadi narasi menyentuh yang memotivasi perubahan perilaku positif.',
      'Dedikasi Penuh pada Misi Bermakna: Bekerja dengan ketekunan luar biasa ketika yakin bahwa proyeknya membawa manfaat nyata bagi kehidupan orang lain.',
      'Pendengar Empatik & Penenang: Menghadirkan ruang aman tanpa penghakiman yang membuat orang lain nyaman membuka cerita terdalamnya.',
      'Visi Jangka Panjang yang Humanis: Mampu menghubungkan perencanaan terstruktur dengan dampaknya terhadap kesejahteraan psikologis manusia.'
    ],
    growthAreas: [
      'Rentan Kelelahan Empati (Compassion Fatigue): Mudah menyerap beban emosi dan kesedihan orang sekitar hingga menguras energi batin sendiri.',
      'Terlalu Menutup Kerentanan Pribadi: Sering menjadi tempat curhat banyak orang, tetapi sungkan meminta pertolongan saat diri sendiri sedang rapuh.',
      'Perfeksionisme Idealistis: Mudah kecewa mendalam ketika realitas organisasi atau perilaku manusia jauh dari standar moral yang diharapkan.',
      'Menghindari Konfrontasi Terbuka Terlalu Lama: Cenderung menahan ketidaksukaan demi harmoni sampai akhirnya menarik diri secara tiba-tiba (door-slam).',
      'Terlalu Keras Menyalahkan Diri: Merasa memikul tanggung jawab personal apabila gagal membantu menyelesaikan masalah orang terdekat.',
      'Kewalahan oleh Stimulasi Berlebih: Cepat terkuras secara fisik bila berada terlalu lama di lingkungan yang bising, kompetitif kasar, atau penuh intrik.'
    ],
    communicationStyle: 'Lembut, reflektif, penuh empati, dan memilih setiap kata dengan kesadaran mendalam akan dampaknya bagi perasaan lawan bicara. Anda menyukai percakapan empat mata yang bermakna maupun tulisan panjang yang tertata rapi dibandingkan obrolan permukaan di tengah keramaian.',
    decisionMaking: 'Memadukan kompas moral internal, proyeksi jangka panjang, serta dampaknya terhadap martabat dan keharmonisan sesama manusia. Anda merenungkan keputusan secara tenang sampai menemukan titik temu antara ketepatan rencana dan ketenangan hati nurani.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Menyimak seluruh sudut pandang terlebih dahulu, lalu merangkum benang merah yang menjembatani kepentingan teknis dan kebutuhan manusiawi tim.',
      'Menyampaikan & Menerima Masukan: Menyampaikan koreksi secara privat dengan bahasa membangun yang menjaga harga diri rekan, serta membutuhkan kritik yang disampaikan secara santun.',
      'Merespons Konflik: Berusaha mencari akar luka emosional di balik perselisihan untuk mendamaikan pihak terkait, namun akan menjaga jarak tegas jika nilai prinsipilnya dilanggar berulang.',
      'Tips bagi Lawan Bicara: Berbicaralah secara tulus tanpa kepura-puraan, hargai ketenangan saat diskusi, dan jelaskan makna positif di balik sebuah rencana.'
    ],
    workStyle: 'Berkembang optimal dalam pekerjaan yang selaras dengan nilai kemanusiaan, memiliki ruang kerja tenang, dan dilandasi rasa saling percaya. Anda menyukai perencanaan yang terarah sekaligus kebebasan kreatif untuk merancang solusi yang menyentuh kehidupan orang secara mendalam.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Organisasi berbudaya suportif, beretika jelas, dan berorientasi dampak nyata, bukan sekadar mengejar angka dengan saling sikut.',
      'Ritme & Fokus Harian: Jadwal terencana dengan ruang hening untuk riset, penulisan, atau sesi pendampingan mendalam satu-lawan-satu.',
      'Pemicu Penurunan Energi: Politik kantor yang manipulatif, kebisingan open-office tanpa jeda, serta tugas yang bertentangan dengan hati nurani.'
    ],
    careerPaths: [
      'Psikolog Klinis & Konselor',
      'Penulis Buku / Editor Sastra & Nonfiksi',
      'Strategis Dampak Sosial & NGO',
      'Dosen / Pendidik Humaniora & Psikologi',
      'Spesialis Pengembangan Talenta (People Development)',
      'UX Researcher (Riset Empati Pengguna)',
      'Mediator Konflik & Advokat Kemanusiaan',
      'Art / Mindfulness Therapist'
    ],
    careerExamples: [
      {
        role: 'Psikolog / Konselor Pendamping',
        fit: 'Memadukan kepekaan membaca pola batin manusia dengan kesabaran membimbing individu menemukan pemulihan dan arah hidup.'
      },
      {
        role: 'UX Researcher / People Development Lead',
        fit: 'Menerjemahkan empati mendalam terhadap pengalaman manusia menjadi desain produk atau sistem pengembangan karier yang inklusif.'
      },
      {
        role: 'Penulis / Strategis Program Sosial',
        fit: 'Memberi saluran tenang bagi visi idealis Anda untuk mengedukasi publik dan merancang perubahan sosial berkelanjutan.'
      }
    ],
    dailyTips: [
      'Latih kalimat penolakan yang hangat namun tegas, seperti "Saya peduli, namun kapasitas saya minggu ini belum memungkinkan untuk membantu penuh."',
      'Jadwalkan minimal 30-60 menit waktu hening bebas layar dan pesan instan setiap hari untuk menjernihkan beban emosi yang terserap.',
      'Pilih satu sahabat tepercaya untuk berbagi cerita pribadi secara berkala agar Anda tidak selalu memikul peran penolong sendirian.',
      'Sampaikan ketidaknyamanan kecil sejak dini secara lembut sebelum kekecewaan menumpuk menjadi keputusan memutus hubungan mendadak.',
      'Rayakan perubahan kecil yang berhasil Anda lakukan hari ini tanpa menuntut diri harus menyelesaikan seluruh persoalan besar sekaligus.',
      'Gunakan jurnal tertulis untuk memilah mana tanggung jawab murni milik Anda dan mana tanggung jawab emosional milik orang lain.'
    ]
  },

  INFP: {
    code: 'INFP',
    name: 'Sang Mediator yang Tulus & Puitis',
    category: 'DIPLOMATS',
    groupName: 'Para Diplomat (NF)',
    tagline: 'Tetap setia pada suara hati dan menyebarkan kebaikan tanpa syarat.',
    description: 'INFP adalah pribadi berjiwa lembut, penuh imajinasi, dan sangat menghargai keaslian diri (otentisitas). Anda memiliki dunia batin yang kaya akan nilai-nilai kebaikan, mimpi indah, dan empati tulus bagi mereka yang tertindas atau tersisihkan.',
    overview: [
      'Sebagai INFP, Anda mendapatkan ketenangan dari waktu menyendiri, melihat makna simbolik di balik peristiwa sehari-hari, menimbang segala hal dengan perasaan hati yang peka, dan menyukai kebebasan berekspresi tanpa aturan mengekang.',
      'Anda adalah sosok yang tidak suka kepura-puraan. Dalam pergaulan, Anda tidak peduli pada status sosial atau harta kekayaan; Anda lebih peduli pada ketulusan hati seseorang. Kerap kali Anda mengekspresikan kedalaman rasa melalui tulisan, seni, musik, atau perbuatan baik sederhana yang dilakukan secara diam-diam.'
    ],
    howOthersSeeYou: 'Teman-teman melihat Anda sebagai sosok yang hangat, tidak suka menghakimi, kreatif, dan sangat menerima kekurangan orang lain apa adanya. Anda adalah sahabat yang aman untuk menjadi diri sendiri tanpa rasa takut dihakimi.',
    strengths: [
      'Empati Mendalam & Tanpa Syarat: Mampu hadir menemani kesedihan orang lain dengan ketulusan hangat tanpa terburu-buru menghakimi atau menggurui.',
      'Keaslian Diri (Otentisitas) Tinggi: Setia pada kompas nilai batin sendiri dan menolak memakai topeng kepalsuan demi sekadar mencari pujian sosial.',
      'Daya Imajinasi & Ekspresi Artistik: Piawai mengolah perasaan halus menjadi tulisan, cerita, desain visual, atau karya seni yang menyentuh jiwa.',
      'Toleransi & Keterbukaan Pandangan: Menghargai keunikan jalan hidup setiap individu serta mudah memberi ruang pemulihan bagi mereka yang tersisih.',
      'Kepekaan Membaca Potensi Kebaikan: Mampu melihat sisi tulus dalam diri seseorang bahkan ketika orang lain hanya melihat kekurangannya.',
      'Loyalitas Hati pada Misi Personal: Memiliki daya juang sunyi yang sangat gigih ketika membela nilai kemanusiaan atau orang yang disayangi.'
    ],
    growthAreas: [
      'Menyerap Kritik Secara Personal: Mudah merasa terluka atau meragukan nilai diri ketika hasil karyanya dikoreksi secara lugas tanpa pengantar hangat.',
      'Menghindari Gesekan Praktis & Konflik: Cenderung menarik diri ke dunia imajinasi saat dihadapkan pada negosiasi alot, birokrasi, atau urusan finansial kaku.',
      'Bergantung pada Suasana Hati (Mood): Sering menunda tugas rutin yang kering makna karena menunggu datangnya percikan inspirasi emosional.',
      'Idealisme yang Rentan Patah Hati: Kadang memasang ekspektasi terlalu murni pada relasi atau pekerjaan sehingga terpukul saat menghadapi sisi pragmatis dunia.',
      'Sulit Menetapkan Batas Tegas: Sungkan menegur orang yang melanggar kenyamanan pribadi karena takut menyakiti perasaan mereka.',
      'Menyimpan Beban Perasaan Sendirian: Enggan merepotkan orang lain dengan kesedihan pribadi hingga emosi menumpuk dalam keheningan.'
    ],
    communicationStyle: 'Hangat, rendah hati, reflektif, dan sangat menyimak nuansa emosi lawan bicara sebelum merespons dengan kata-kata yang menenangkan. Anda sering mengekspresikan gagasan terbaik melalui metafora, cerita, atau pesan tertulis yang jujur dari hati ketimbang perdebatan verbal yang keras.',
    decisionMaking: 'Dipandu terutama oleh keselarasan nilai batin dan kejujuran nurani: apakah pilihan ini terasa autentik, adil, dan tidak mengkhianati prinsip kemanusiaan. Anda lebih memilih menimbang berbagai kemungkinan secara perlahan sampai hati benar-benar merasa mantap.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Mengingatkan tim tentang dampak emosional suatu keputusan bagi pengguna atau anggota yang suaranya belum terdengar.',
      'Menyampaikan & Menerima Masukan: Memberi apresiasi tulus terlebih dahulu sebelum menyampaikan saran halus, dan paling berkembang bila diberi masukan yang suportif.',
      'Merespons Konflik: Menghindari adu argumen panas di depan umum; lebih nyaman menyelesaikan salah paham lewat percakapan hati ke hati atau pesan tertulis.',
      'Tips bagi Lawan Bicara: Gunakan nada bicara yang menghargai, hindari sarkasme tajam, dan beri kesempatan INFP menuangkan pikirannya tanpa dipotong.'
    ],
    workStyle: 'Mekar di lingkungan kerja yang fleksibel, menghargai ekspresi orisinal, dan memiliki tujuan bermakna bagi manusia atau kebudayaan. Anda bekerja paling optimal ketika diberi kepercayaan mengatur ritme kreatif sendiri tanpa tekanan pengawasan yang kaku dan dingin.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan kolaboratif yang ramah, menghargai keunikan individu, dan bebas dari budaya kompetisi agresif.',
      'Ritme & Fokus Harian: Ruang kerja tenang yang estetis dengan fleksibilitas jam fokus kreatif untuk menulis, mendesain, atau mendampingi klien.',
      'Pemicu Penurunan Energi: Tekanan target angka semata tanpa nilai kemanusiaan, kritik kasar di depan umum, dan aturan birokrasi yang mematikan kreativitas.'
    ],
    careerPaths: [
      'Penulis Kreatif / Novelis / Copywriter',
      'Konselor Kesehatan Mental / Terapis Seni',
      'Ilustrator / Desainer Grafis & Brand Storyteller',
      'Penerjemah Sastra & Spesialis Bahasa',
      'Pekerja Kemanusiaan & Advokasi Nirlaba',
      'UX Writer & Content Designer',
      'Pustakawan / Kurator Budaya & Museum',
      'Animator & Narator Media Kreatif'
    ],
    careerExamples: [
      {
        role: 'Penulis Kreatif / UX Writer',
        fit: 'Menyalurkan kepekaan bahasa dan empati Anda untuk merangkai kata yang manusiawi, jernih, dan menyentuh perasaan pembaca.'
      },
      {
        role: 'Terapis Seni / Konselor Pendamping',
        fit: 'Menciptakan ruang pemulihan yang aman dan penuh penerimaan bagi klien yang sedang memproses luka emosional.'
      },
      {
        role: 'Ilustrator / Brand Storyteller',
        fit: 'Memberi kebebasan menerjemahkan nilai, simbol, dan imajinasi batin menjadi identitas visual yang autentik.'
      }
    ],
    dailyTips: [
      'Gunakan aturan "Mulai 5 Menit Saja": kerjakan tugas penting selama lima menit pertama tanpa menunggu mood sempurna datang.',
      'Pisahkan identitas diri dari revisi karya; ingatkan diri bahwa masukan terhadap draf tulisan atau desain bukanlah penolakan atas pribadi Anda.',
      'Bangun satu ritual pagi sederhana selama 15 menit untuk merapikan jadwal dan tagihan praktis agar tidak menumpuk menjadi sumber cemas.',
      'Saat merasa kewalahan dalam diskusi panas, mintalah izin jeda singkat untuk menuliskan pokok pikiran Anda sebelum menjawab.',
      'Tetapkan tenggat waktu kecil bertahap agar proyek kreatif pribadi benar-benar selesai dan dapat dinikmati orang lain.',
      'Ungkapkan batasan kenyamanan Anda dengan kalimat lembut berbasis perasaan pribadi, misalnya "Saya butuh waktu tenang malam ini agar besok bisa fokus."'
    ]
  },

  ENFJ: {
    code: 'ENFJ',
    name: 'Sang Protagonis Inspiratif & Pengayom',
    category: 'DIPLOMATS',
    groupName: 'Para Diplomat (NF)',
    tagline: 'Melihat potensi terbaik dalam diri setiap orang dan membimbing mereka meraihnya.',
    description: 'ENFJ adalah sosok pengayom yang karismatik, hangat, dan memiliki kemampuan alami untuk menggerakkan orang lain menuju kebaikan bersama. Anda memiliki bakat istimewa dalam mengenali bakat terpendam orang di sekitar Anda dan dengan tulus membantu mereka mengembangkannya.',
    overview: [
      'Sebagai ENFJ, Anda berenergi saat berada di tengah komunitas, membayangkan masa depan yang lebih harmonis, mengambil keputusan dengan mempertimbangkan kesejahteraan bersama, serta menyukai rencana aksi yang tertata rapi.',
      'Di tempat kerja, sekolah, maupun keluarga, Anda sering menjadi perekat sosial yang menyatukan orang-orang dengan latar belakang berbeda. Senyuman tulus dan perhatian hangat Anda membuat siapa pun merasa dihargai dan termotivasi untuk menjadi versi terbaik dari diri mereka.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai sosok yang sangat ramah, penuh perhatian, berjiwa pemimpin, dan dapat dipercaya. Anda sering dijadikan tempat bersandar dan dipercaya memimpin acara karena kepedulian Anda yang nyata pada setiap peserta.',
    strengths: [
      'Kepemimpinan Empatik & Mempersatukan: Mampu merangkul beragam karakter anggota tim dan menyelaraskan mereka menuju satu tujuan bersama dengan sukarela.',
      'Pengenal & Pembina Potensi Orang Lain: Cepat melihat bakat tersembunyi rekan atau murid lalu dengan sabar membukakan jalan bagi pertumbuhan mereka.',
      'Komunikasi Publik yang Menggugah: Berbicara dengan kehangatan, kontak mata tulus, dan artikulasi jelas yang mampu mengangkat moral kelompok.',
      'Pengorganisasi Komunitas yang Andal: Terampil menyusun agenda kegiatan, membagi peran secara adil, dan memastikan setiap peserta merasa dilibatkan.',
      'Kepekaan Membaca Dinamika Kelompok: Langsung menyadari ketika ada anggota yang tersisih atau terjadi ketegangan halus di ruang rapat.',
      'Komitmen Tinggi pada Janji & Relasi: Dapat dipegang ucapannya serta konsisten hadir memberikan dukungan nyata saat rekan menghadapi masa sulit.'
    ],
    growthAreas: [
      'Terlalu Mengambil Alih Beban Orang Lain: Sering menguras tenaga sendiri untuk menyelesaikan masalah orang lain yang sebenarnya perlu mereka pelajari sendiri.',
      'Cemas Berlebihan terhadap Ketidaksukaan: Mudah kepikiran berhari-hari apabila merasa ada satu orang di kelompok yang bersikap dingin atau kecewa.',
      'Menomorduakan Kebutuhan Pribadi: Kerap mengabaikan sinyal kelelahan fisik sendiri demi terus memenuhi ekspektasi keluarga, rekan, atau komunitas.',
      'Terlalu Mengarahkan Demi "Kebaikan": Niat tulus membimbing terkadang bisa terasa terlalu mengatur bagi rekan yang membutuhkan ruang mandiri.',
      'Menghindari Keputusan yang Tidak Populer: Merasa berat hati saat harus menjatuhkan sanksi tegas meskipun secara objektif diperlukan.',
      'Kelelahan Sosial Terselubung: Terus tampil ceria melayani banyak orang sepanjang hari hingga tiba-tiba kehabisan energi saat sendirian di rumah.'
    ],
    communicationStyle: 'Antusias, ekspresif, inklusif, dan penuh dorongan apresiatif yang membuat lawan bicara merasa didengar serta dihargai. Anda mahir memfasilitasi dialog kelompok, menjembatani perbedaan sudut pandang dengan bahasa diplomatis, serta menyampaikan visi dengan energi yang menular.',
    decisionMaking: 'Menimbang dampak keputusan terhadap kesejahteraan manusia, keutuhan relasi jangka panjang, serta keselarasan nilai etika bersama. Anda aktif mengumpulkan masukan anggota tim terlebih dahulu demi membangun konsensus dan komitmen kolektif yang solid.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Memastikan setiap peserta—termasuk yang paling pendiam—mendapat giliran berbicara, lalu menyatukan ide menjadi rencana aksi bersama.',
      'Menyampaikan & Menerima Masukan: Membungkus koreksi dengan pengakuan tulus atas kelebihan rekan serta keyakinan bahwa mereka mampu berkembang lebih jauh.',
      'Merespons Konflik: Turun tangan sebagai mediator yang mendengarkan kedua belah pihak secara adil untuk memulihkan rasa saling percaya.',
      'Tips bagi Lawan Bicara: Sampaikan apresiasi atas kepeduliannya, komunikasikan perbedaan pendapat secara santun, dan terbuka pada semangat kolaborasi.'
    ],
    workStyle: 'Bersinar terang dalam lingkungan kolaboratif yang berpusat pada pengembangan manusia, pendidikan, pelayanan publik, atau kepemimpinan budaya organisasi. Anda menyukai jadwal yang terorganisir rapi sekaligus interaksi hangat yang memperlihatkan pertumbuhan nyata pada orang-orang yang Anda bimbing.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Tim yang komunikatif, saling mendukung pertumbuhan, dan memiliki misi pelayanan atau pemberdayaan yang jelas.',
      'Ritme & Fokus Harian: Perpaduan sesi mentoring, fasilitasi lintas tim, perancangan program terstruktur, serta evaluasi dampak komunitas.',
      'Pemicu Penurunan Energi: Isolasi kerja sendirian berhari-hari tanpa kontak manusia, budaya sikut-menyikut dingin, serta konflik internal yang dibiarkan membusuk.'
    ],
    careerPaths: [
      'Learning & Leadership Facilitator / Coach',
      'HR Director / People & Culture Lead',
      'Kepala Sekolah / Dosen & Pendidik',
      'Corporate Communications & Public Relations',
      'Konselor Keluarga & Karier',
      'Direktur Yayasan Sosial / Komunitas',
      'Customer Success & Partnership Manager',
      'Diplomat / Spesialis Hubungan Kelembagaan'
    ],
    careerExamples: [
      {
        role: 'People & Culture Director / HR Lead',
        fit: 'Mengoptimalkan kemampuan alami Anda membangun budaya kerja sehat, menengahi dinamika tim, dan mengembangkan karier talenta.'
      },
      {
        role: 'Learning Facilitator / Kepala Sekolah',
        fit: 'Menyalurkan karisma komunikatif dan ketulusan Anda dalam membimbing peserta didik mencapai potensi terbaiknya.'
      },
      {
        role: 'Public Relations & Partnership Lead',
        fit: 'Memanfaatkan kecerdasan relasional Anda untuk membangun kepercayaan jangka panjang dengan mitra dan publik luas.'
      }
    ],
    dailyTips: [
      'Sebelum langsung turun tangan menolong, tanyakan dulu pada diri sendiri: "Apakah bantuan ini memberdayakan mereka atau justru mengambil alih tanggung jawab mereka?"',
      'Blokir minimal dua malam dalam seminggu di kalender khusus untuk pemulihan pribadi tanpa agenda sosial atau urusan orang lain.',
      'Ingatkan diri bahwa ketidaksepakatan profesional dalam rapat adalah hal sehat dan bukan tanda bahwa rekan membenci Anda.',
      'Latih menerima bantuan dan ucapan terima kasih dari orang lain dengan lapang tanpa merasa harus segera membalasnya berlipat ganda.',
      'Saat harus mengambil keputusan sulit sebagai pemimpin, pegang prinsip bahwa kejelasan aturan justru melindungi kebaikan seluruh tim dalam jangka panjang.',
      'Luangkan 10 menit refleksi jujur setiap pagi untuk memeriksa kebutuhan fisik dan emosi Anda sendiri sebelum menyapa dunia luar.'
    ]
  },

  ENFP: {
    code: 'ENFP',
    name: 'Sang Juru Kampanye Ceria & Kreatif',
    category: 'DIPLOMATS',
    groupName: 'Para Diplomat (NF)',
    tagline: 'Hidup adalah petualangan magis yang penuh dengan kemungkinan tanpa batas.',
    description: 'ENFP adalah jiwa bebas yang berenergi tinggi, penuh senyuman, dan memiliki rasa ingin tahu yang tak pernah padam. Bagi Anda, hidup ini terlalu kaya dan menarik untuk dijalani dengan rutinitas membosankan. Anda selalu melihat potensi cerah di setiap orang dan peristiwa.',
    overview: [
      'Sebagai ENFP, Anda mendapatkan semangat meluap dari interaksi sosial, gemar mengeksplorasi ide-ide baru yang tak terduga, dipandu oleh rasa empati yang hangat, serta menyukai kebebasan spontan tanpa kekangan aturan kaku.',
      'Anda adalah sosok yang mudah akrab dengan siapa saja. Dalam hitungan menit setelah berkenalan, Anda sudah bisa mengobrol akrab dari topik paling konyol hingga makna terdalam kehidupan. Imajinasi Anda bagaikan kembang api yang tak henti-hentinya meluncurkan ide seru.'
    ],
    howOthersSeeYou: 'Teman-teman menganggap Anda sebagai pembawa keceriaan, hangat, sangat kreatif, dan tidak pernah kehabisan cerita seru. Kehadiran Anda selalu ditunggu-tunggu karena Anda selalu berhasil membuat suasana menjadi meriah dan menyenangkan.',
    strengths: [
      'Kreativitas & Antusiasme Menular: Mampu menyalakan optimisme dan energi segar di tengah tim yang sedang jenuh atau kehilangan inspirasi.',
      'Kecerdasan Relasional Lintas Kalangan: Sangat luwes membangun keakraban tulus dalam hitungan menit dengan orang dari latar belakang apa pun.',
      'Pemecah Masalah Berpikir Divergen: Melihat hubungan unik antar-ide untuk menghadirkan solusi kreatif yang humanis dan di luar kebiasaan.',
      'Empati Hangat & Penerimaan Tulus: Merayakan keunikan setiap orang sehingga rekan di sekitar Anda berani tampil menjadi diri sendiri.',
      'Keberanian Bereksplorasi: Selalu siap mencoba pendekatan baru, proyek kolaborasi segar, atau peran yang menantang pertumbuhan diri.',
      'Storyteller yang Memikat: Piawai menghidupkan visi atau pesan produk melalui cerita penuh warna yang menyentuh imajinasi pendengar.'
    ],
    growthAreas: [
      'Fokus Mudah Terpecah Ide Baru: Antusiasme tinggi pada gagasan segar sering membuat proyek lama terbengkalai di tahap penyempurnaan akhir.',
      'Alergi pada Administrasi Berulang: Cepat merasa tertekan bila harus berkutat lama dengan pembukuan angka, arsip dokumen, atau prosedur baku.',
      'Baterai Sosial Habis Mendadak: Sering memacu interaksi sosial tanpa jeda hingga tiba-tiba mengalami kelelahan emosional dan butuh menyepi total.',
      'Menafsirkan Situasi Terlalu Jauh (Overreading): Kadang terlalu memikirkan perubahan ekspresi singkat orang lain sebagai tanda ada masalah relasi.',
      'Kesulitan Memilih Satu Prioritas: Enggan menutup pintu opsi lain karena takut kehilangan peluang seru (FOMO) di masa depan.',
      'Kurang Tegas Menjaga Batas Waktu: Kerap meremehkan durasi detail teknis sehingga terburu-buru mengejar tenggat di detik terakhir.'
    ],
    communicationStyle: 'Ekspresif, hangat, penuh humor spontan, dan kaya akan cerita imajinatif yang menghidupkan suasana percakapan. Anda senang melompat antartopik secara asosiatif namun tetap menaruh perhatian tulus pada perasaan dan kisah hidup lawan bicara.',
    decisionMaking: 'Mengandalkan perpaduan intuisi peluang dan keselarasan nilai hati: apakah langkah ini bermakna, membuka ruang tumbuh, serta menjaga kebebasan berekspresi. Anda lebih suka mendiskusikan pilihan secara terbuka bersama orang tepercaya untuk menjernihkan suara hati.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Memantik gelombang ide kreatif dengan penuh semangat dan membangun jembatan kolaborasi antardivisi yang sebelumnya kaku.',
      'Menyampaikan & Menerima Masukan: Menyampaikan saran dengan nada menyemangati, serta membutuhkan kritik yang tetap menghargai niat kreatifnya sebelum membahas teknis.',
      'Merespons Konflik: Mengajak bicara dari hati ke hati secara jujur untuk mencairkan ketegangan, karena suasana dingin yang berlarut sangat menguras energi Anda.',
      'Tips bagi Lawan Bicara: Sambut antusiasmenya terlebih dahulu sebelum mengerucutkan detail teknis, dan hindari nada mendikte yang mematikan ruang kreasi.'
    ],
    workStyle: 'Berkembang pesat di lingkungan yang dinamis, fleksibel, kolaboratif, dan menghargai eksplorasi gagasan kreatif yang berdampak bagi orang banyak. Anda bekerja jauh lebih produktif lewat variasi proyek dan interaksi manusia dibandingkan rutinitas meja yang seragam setiap hari.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Budaya kerja terbuka yang merayakan inisiatif kreatif, keberagaman ekspresi, dan kolaborasi lintas disiplin.',
      'Ritme & Fokus Harian: Kombinasi sesi ideasi bersama tim, interaksi dengan klien/komunitas, serta ruang fleksibel untuk mengeksekusi karya kreatif.',
      'Pemicu Penurunan Energi: Mikromanajemen jam per jam, tugas klerikal sunyi yang berulang tanpa variasi, serta lingkungan yang sinis terhadap ide baru.'
    ],
    careerPaths: [
      'Creative Strategist & Campaign Director',
      'Content Creator / Produser Media & Film',
      'Brand Storyteller & Marketing Communications',
      'Event Conceptor & Community Builder',
      'Psikolog Komunitas / Konselor Remaja',
      'Wirausahawan Sosial (Social Entrepreneur)',
      'UX / Product Designer Berbasis Eksplorasi',
      'Fasilitator Pelatihan Kreatif & Pendidikan'
    ],
    careerExamples: [
      {
        role: 'Creative Campaign & Brand Strategist',
        fit: 'Memadukan imajinasi bercerita dengan kepekaan membaca emosi audiens untuk melahirkan kampanye yang berkesan.'
      },
      {
        role: 'Community Builder / Social Entrepreneur',
        fit: 'Menyalurkan energi sosial dan idealisme Anda untuk menghimpun banyak orang dalam gerakan yang berdampak positif.'
      },
      {
        role: 'Fasilitator Inovasi / Produser Konten',
        fit: 'Memberi variasi proyek kreatif yang terus berganti sehingga rasa ingin tahu Anda selalu tersalurkan secara produktif.'
      }
    ],
    dailyTips: [
      'Siapkan satu "Buku Parkir Ide" untuk mencatat kilatan gagasan baru tanpa harus langsung meninggalkan tugas utama yang sedang dikerjakan.',
      'Pecah proyek besar menjadi tonggak-tonggak kecil berdurasi 25-30 menit (teknik Pomodoro) agar tahap penyelesaian akhir terasa ringan.',
      'Pasang pengingat kalender otomatis H-1 dan 30 menit sebelum janji temu atau tenggat laporan administratif.',
      'Kenali sinyal awal kelelahan sosial Anda dan jadwalkan malam tenang tanpa gawai sebelum energi benar-benar terkuras habis.',
      'Batasi komitmen aktif maksimal pada 2-3 prioritas utama per bulan agar kualitas karya dan kesehatan Anda tetap terjaga.',
      'Sebelum mengambil kesimpulan saat rekan tampak pendiam, tanyakan langsung secara hangat daripada menebak-nebak sendiri di kepala.'
    ]
  },

  // ==========================================
  // PARA PENGAWAL (SJ) - Biru
  // ==========================================
  ISTJ: {
    code: 'ISTJ',
    name: 'Sang Logistik yang Teliti & Berintegritas',
    category: 'SENTINELS',
    groupName: 'Para Pengawal (SJ)',
    tagline: 'Keandalan, ketelitian, dan integritas adalah fondasi dari segala keberhasilan.',
    description: 'ISTJ adalah tiang penyangga yang kokoh dalam keluarga, masyarakat, dan tempat kerja. Anda dikenal karena dedikasi yang pantang ingkar janji, ketelitian memperhatikan detail-detail nyata, serta rasa hormat yang mendalam pada aturan, fakta, dan metode yang sudah terbukti berhasil.',
    overview: [
      'Sebagai ISTJ, Anda mengisi tenaga dari ketenangan suasana privat, memproses informasi berdasarkan fakta konkret dan bukti nyata, mengambil keputusan secara logis objektif, serta menyukai hidup yang tertib, terencana, dan terjadwal rapi.',
      'Anda bukan orang yang suka banyak bicara atau pamer prestasi; Anda membuktikan nilai diri Anda melalui tindakan nyata, keandalan kerja, dan ketepatan waktu. Jika Anda sudah berjanji menyelesaikan suatu tugas, orang lain tidak perlu cemas lagi karena tugas itu pasti beres dengan standar terbaik.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai sosok yang sangat bertanggung jawab, tenang, jujur, dan tidak goyah oleh drama. Anda adalah orang pertama yang dicari ketika seseorang membutuhkan bantuan nyata yang praktis dan terpercaya.',
    strengths: [
      'Keandalan & Disiplin Tinggi: Menepati komitmen sesuai jadwal tanpa perlu diingatkan berulang, sehingga menjadi tulang punggung kepercayaan tim.',
      'Ketelitian Verifikasi Data: Memiliki kejelian tajam dalam mendeteksi selisih angka, celah kontrak, atau inkonsistensi prosedur sebelum menimbulkan masalah.',
      'Ketenangan Metodis Saat Krisis: Tetap bekerja langkah demi langkah sesuai protokol faktual ketika orang lain mulai panik atau kehilangan arah.',
      'Integritas & Kepatuhan Etika: Jujur dalam pelaporan apa adanya, menolak jalan pintas curang, dan menghormati aturan yang telah disepakati.',
      'Daya Ingat Fakta & Preseden Kuat: Mampu mengingat rincian teknis proyek masa lalu untuk mencegah tim mengulangi kesalahan serupa.',
      'Pengelolaan Arsip & Sistem Rapi: Menjaga dokumentasi, inventaris, dan jadwal kerja tetap tertata sehingga mudah ditelusuri siapa pun.'
    ],
    growthAreas: [
      'Kaku terhadap Metode Baru: Cenderung skeptis atau lambat mengadopsi pendekatan eksperimental yang belum memiliki bukti historis lengkap.',
      'Terkesan Kurang Hangat Saat Merespons Curhat: Sering langsung menawarkan koreksi praktis ketika lawan bicara sebenarnya hanya butuh didengarkan secara empatik.',
      'Memikul Beban Kerja Sendirian: Enggan mendelegasikan tugas penting karena khawatir standar kerapian orang lain tidak setinggi dirinya.',
      'Terlalu Keras Menilai Ketidakteraturan: Mudah merasa jengkel melihat rekan kerja yang bekerja secara spontan atau sering mengubah rencana mendadak.',
      'Sulit Mengekspresikan Apresiasi Verbal: Menganggap kerja bagus sudah merupakan kewajiban wajar sehingga jarang melontarkan pujian terbuka.',
      'Cemas di Tengah Ambiguitas Tinggi: Merasa kurang nyaman apabila diminta bergerak tanpa panduan ruang lingkup, aturan, atau kriteria sukses yang pasti.'
    ],
    communicationStyle: 'Runtut, faktual, tenang, dan berfokus pada kejelasan informasi nyata, prosedur, serta tenggat waktu yang terukur. Anda lebih menghargai laporan tertulis yang rapi, angka yang terverifikasi, dan kesepakatan yang ditepati daripada janji manis atau retorika berlebihan.',
    decisionMaking: 'Bertumpu pada bukti konkret yang terdokumentasi, rekam jejak pengalaman masa lalu yang terbukti berhasil, serta kepatuhan pada standar operasional. Anda mengambil keputusan secara hati-hati dengan meminimalkan spekulasi yang belum teruji.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Membawa catatan data lengkap, mengingatkan tim pada batasan anggaran atau regulasi, dan memastikan hasil rapat tercatat rapi.',
      'Menyampaikan & Menerima Masukan: Menyampaikan koreksi berdasarkan standar aturan objektif, serta menghargai masukan yang spesifik dan jelas langkah perbaikannya.',
      'Merespons Konflik: Merujuk kembali pada kesepakatan awal, kontrak tertulis, atau fakta kronologis agar perdebatan tidak melebar ke serangan emosional.',
      'Tips bagi Lawan Bicara: Hadir tepat waktu dengan fakta yang akurat, sampaikan perubahan rencana sedini mungkin, dan hindari melebih-lebihkan klaim.'
    ],
    workStyle: 'Metodis, konsisten, dan sangat produktif ketika bekerja dengan sasaran yang jelas, prosedur baku, serta ruang fokus yang tertib. Anda menuntaskan satu pekerjaan sampai benar-benar rapi sebelum berpindah ke tugas berikutnya tanpa meninggalkan celah kualitas.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Organisasi yang menghargai ketepatan waktu, kejelasan SOP, akuntabilitas peran, dan stabilitas jangka panjang.',
      'Ritme & Fokus Harian: Alur kerja terencana dari pagi hingga sore dengan daftar periksa (checklist) jelas dan minim perubahan mendadak tanpa alasan.',
      'Pemicu Penurunan Energi: Lingkungan kerja semrawut yang terus mengganti aturan setiap hari, janji lisan tanpa tindak lanjut, dan budaya kerja serba dadakan.'
    ],
    careerPaths: [
      'Auditor Keuangan & Akuntan Publik',
      'Manajer Kepatuhan (Compliance) & Risiko',
      'Database & Systems Infrastructure Administrator',
      'Quality Assurance (QA) & ISO Lead',
      'Analis Rantai Pasok & Inventaris',
      'Pejabat Hukum / Notaris / Aktuaris',
      'Apoteker Klinis & Analis Laboratorium',
      'Manajer Administrasi & Operasional Institusi'
    ],
    careerExamples: [
      {
        role: 'Auditor Keuangan / Manajer Kepatuhan',
        fit: 'Memaksimalkan ketelitian mata Anda dalam memeriksa keabsahan data, mencegah kebocoran anggaran, dan menjaga integritas regulasi.'
      },
      {
        role: 'Systems / Quality Assurance Lead',
        fit: 'Menyalurkan konsistensi metodis Anda untuk menguji keandalan sistem secara menyeluruh sebelum digunakan publik luas.'
      },
      {
        role: 'Aktuaris / Analis Operasional',
        fit: 'Mengandalkan kekuatan data historis dan kedisiplinan perhitungan presisi dalam merancang perencanaan jangka panjang.'
      }
    ],
    dailyTips: [
      'Beri kesempatan uji coba skala kecil selama satu minggu ketika rekan mengusulkan alat atau metode kerja baru yang lebih ringkas.',
      'Saat keluarga atau teman bercerita tentang hari yang berat, tahan dorongan memberi solusi selama 3 menit pertama dan berikan validasi hangat.',
      'Latih pendelegasian bertahap untuk tugas berisiko rendah dan terimalah bahwa cara orang lain boleh berbeda selama hasil intinya tercapai.',
      'Biasakan mengucapkan satu kalimat terima kasih spesifik setiap hari kepada rekan yang telah menyelesaikan bagiannya dengan baik.',
      'Sisakan slot penyangga (buffer time) 15% di jadwal harian agar Anda tidak tegang saat muncul penyesuaian mendadak.',
      'Luangkan waktu menikmati hobi santai tanpa daftar target agar tubuh dan pikiran benar-benar beristirahat dari mode tanggung jawab.'
    ]
  },

  ISFJ: {
    code: 'ISFJ',
    name: 'Sang Pelindung yang Setia & Berhati Hangat',
    category: 'SENTINELS',
    groupName: 'Para Pengawal (SJ)',
    tagline: 'Kebaikan paling berharga sering kali dilakukan dalam diam tanpa meminta balasan.',
    description: 'ISFJ adalah penjaga kehangatan yang teliti, penuh pengabdian, dan berhati lembut. Anda memiliki daya ingat yang tajam tentang hal-hal kecil mengenai orang-orang terdekat dan selalu sigap memberikan bantuan nyata untuk memastikan kenyamanan dan keselamatan semua orang.',
    overview: [
      'Sebagai ISFJ, Anda menyukai kedamaian suasana rumah, sangat peka pada kebutuhan praktis di sekitar, mengambil keputusan dengan mempertimbangkan perasaan orang yang Anda sayangi, serta menyukai kebiasaan hidup yang teratur dan stabil.',
      'Anda bekerja dengan sangat rajin di balik layar tanpa menuntut pengakuan atau tepuk tangan panggung. Bagi Anda, kebahagiaan sejati adalah melihat orang-orang yang Anda cintai berada dalam keadaan aman, sehat, dan tercukupi.'
    ],
    howOthersSeeYou: 'Teman dan keluarga memandang Anda sebagai sosok yang sangat baik hati, penyabar, tulus, dan tidak pernah lupa hari ulang tahun atau makanan kesukaan orang terdekat. Anda adalah benteng kedamaian di rumah dan tempat kerja.',
    strengths: [
      'Kepedulian Praktis yang Konsisten: Tidak hanya berempati lewat kata-kata, tetapi langsung turun tangan menyiapkan bantuan nyata yang dibutuhkan orang sekitar.',
      'Daya Ingat Detail Personal: Mengingat preferensi kecil, riwayat kesehatan, atau momen penting rekan dan keluarga sehingga mereka merasa sangat dihargai.',
      'Ketekunan & Kerapian Eksekusi: Menyelesaikan tugas pelayanan maupun administrasi detail dengan kesabaran tinggi hingga tuntas tanpa mengeluh.',
      'Loyalitas & Keandalan Jangka Panjang: Setia menjaga komitmen tim dan keluarga baik di masa tenang maupun ketika situasi sedang sulit.',
      'Pencipta Suasana Teduh & Aman: Kehadiran Anda yang santun dan menenangkan mampu meredakan kecemasan di lingkungan kerja yang sibuk.',
      'Kerendahan Hati dalam Mengabdi: Fokus pada keberhasilan bersama di balik layar tanpa haus sorotan atau memicu persaingan ego.'
    ],
    growthAreas: [
      'Sulit Menolak Permintaan (People Pleasing): Sering memaksakan diri menyanggupi tambahan pekerjaan demi tidak mengecewakan orang lain hingga kelelahan.',
      'Memendam Kekecewaan dalam Diam: Menahan keluhan demi menjaga kerukunan permukaan sampai beban emosi menumpuk menjadi kelelahan batin.',
      'Gelisah Menghadapi Perubahan Mendadak: Membutuhkan waktu adaptasi ekstra ketika sistem kerja atau lingkungan yang sudah akrab tiba-tiba dirombak.',
      'Meremehkan Kontribusi Diri Sendiri: Sering enggan menonjolkan pencapaian kerja kerasnya sehingga jasanya kadang luput dari apresiasi formal.',
      'Terlalu Takut Melakukan Kesalahan: Cenderung mencemaskan detail kecil berulang kali karena khawatir mengecewakan ekspektasi atasan atau klien.',
      'Menghindari Konfrontasi Penting: Lebih memilih mengalah atau membereskan sendiri kesalahan rekan daripada harus menegur mereka secara langsung.'
    ],
    communicationStyle: 'Santun, hangat, penuh perhatian, dan selalu berusaha menjaga kenyamanan perasaan lawan bicara dalam setiap interaksi. Anda merupakan pendengar yang sangat sabar, memilih nada bicara lembut, serta lebih nyaman berbicara dalam kelompok kecil yang akrab ketimbang berdebat keras di forum besar.',
    decisionMaking: 'Menimbang dampak praktis setiap pilihan terhadap keamanan, kesejahteraan, dan keharmonisan orang-orang yang terlibat langsung. Anda memadukan pengalaman nyata yang sudah teruji dengan kepekaan menjaga kepercayaan serta nilai-nilai kebersamaan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Mencatat poin kesepakatan dengan cermat, memperhatikan kebutuhan praktis tim yang terlupakan, dan menyampaikan masukan secara sopan.',
      'Menyampaikan & Menerima Masukan: Menyampaikan saran perbaikan secara empat mata dengan kalimat halus, serta membutuhkan kritik yang disampaikan secara tenang tanpa nada membentak.',
      'Merespons Konflik: Berusaha meredakan ketegangan lewat bantuan praktis dan kompromi damai, meski perlu belajar menyuarakan hak pribadinya secara lugas.',
      'Tips bagi Lawan Bicara: Sampaikan terima kasih yang tulus atas bantuan detailnya, jangan memaksa konfrontasi mendadak di depan umum, dan beri kepastian rencana.'
    ],
    workStyle: 'Telaten, terorganisir, dan sangat berkembang di lingkungan kerja yang kooperatif, stabil, serta memberikan manfaat langsung bagi kesejahteraan klien atau rekan tim. Anda bekerja terbaik ketika ekspektasi peran jelas dan hubungan antarrekan dilandasi sikap saling menghargai.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan kekeluargaan yang profesional, saling menopang, menghargai kesetiaan kerja, dan bebas dari politik saling menjatuhkan.',
      'Ritme & Fokus Harian: Prosedur pelayanan yang jelas dengan ruang fokus tenang untuk menuntaskan detail perawatan, pengajaran, atau administrasi.',
      'Pemicu Penurunan Energi: Atasan yang kasar dan suka mempermalukan di depan umum, persaingan internal yang agresif, serta perombakan jadwal mendadak terus-menerus.'
    ],
    careerPaths: [
      'Perawat Medis / Bidan / Tenaga Kesehatan',
      'Guru Pendidikan Anak Usia Dini & Dasar',
      'Patient / Customer Experience Specialist',
      'Manajer Administrasi Kantor & Sekretaris Eksekutif',
      'HR Operations & Employee Relations',
      'Pekerja Sosial & Pendamping Komunitas',
      'Arsiparis / Pustakawan & Pengelola Dokumen',
      'Ahli Gizi Klinis / Terapis Okupasi'
    ],
    careerExamples: [
      {
        role: 'Tenaga Kesehatan / Ahli Gizi Klinis',
        fit: 'Memadukan ketelitian mengikuti protokol medis dengan sentuhan kasih sayang nyata yang menenangkan pasien.'
      },
      {
        role: 'HR Employee Relations / Office Manager',
        fit: 'Menjaga kelancaran operasional harian kantor sekaligus memastikan setiap karyawan merasa diperhatikan kebutuhannya.'
      },
      {
        role: 'Pendidik Dasar / Konselor Anak',
        fit: 'Menyalurkan kesabaran dan ketelatenan Anda dalam membimbing tumbuh kembang murid tahap demi tahap.'
      }
    ],
    dailyTips: [
      'Siapkan kalimat batas sopan seperti "Saya perlu mengecek jadwal tugas saya dulu sebelum menyanggupi ini" agar tidak refleks langsung berkata ya.',
      'Catat minimal tiga kontribusi nyata yang berhasil Anda selesaikan setiap minggu agar Anda berani mengakui nilai kerja keras Anda sendiri.',
      'Ungkapkan rasa keberatan atau lelah secara jujur sejak masih ringan menggunakan kalimat tenang sebelum menumpuk menjadi rasa kesal.',
      'Ingatkan diri bahwa merawat kesehatan dan waktu istirahat pribadi adalah syarat utama agar Anda tetap bisa menyayangi orang terdekat secara sehat.',
      'Saat terjadi perubahan prosedur baru di kantor, fokuslah mempelajari satu langkah transisi terdekat agar tidak kewalahan membayangkan semuanya sekaligus.',
      'Beranikan diri meminta bantuan konkret kepada rekan atau anggota keluarga ketika beban tugas harian mulai melebihi kapasitas wajar.'
    ]
  },

  ESTJ: {
    code: 'ESTJ',
    name: 'Sang Eksekutif Pengatur Handal',
    category: 'SENTINELS',
    groupName: 'Para Pengawal (SJ)',
    tagline: 'Aturan ditegakkan, target diselesaikan, dan keteraturan dijaga bersama.',
    description: 'ESTJ adalah organisator handal yang memegang teguh kejujuran, ketertiban, dan fakta nyata. Anda adalah sosok yang sigap mengambil inisiatif di tengah kekacauan, membagi tugas dengan jelas kepada semua orang, dan memastikan proyek selesai tepat waktu sesuai standar kualitas terbaik.',
    overview: [
      'Sebagai seorang ESTJ (Extrovert, Sensing, Thinking, Judging), Anda mendapatkan semangat dari bekerja bersama banyak orang di lapangan, fokus pada fakta dan bukti yang bisa diukur, mengambil keputusan dengan logika aturan baku, serta sangat menyukai keteraturan, jadwal pasti, dan kejelasan alur kerja.',
      'Dalam kehidupan sehari-hari, Anda adalah orang yang tidak bisa diam jika melihat ada hal yang berantakan atau tidak efisien. Anda adalah sosok yang paling cepat mengorganisir kepanitiaan, mengatur anggaran belanja secara disiplin, dan memastikan semua anggota keluarga atau tim mematuhi komitmen yang telah disepakati bersama.'
    ],
    howOthersSeeYou: 'Orang di sekitar Anda memandang Anda sebagai figur pemimpin yang tegas, adil, pekerja keras, dan tidak berbelit-belit. Mereka tahu bahwa di bawah arahan Anda, tidak akan ada pekerjaan yang terbengkalai atau janji yang diabaikan.',
    strengths: [
      'Kepemimpinan Operasional Terukur: Sangat sigap mengubah rencana di atas kertas menjadi pembagian tugas harian, jadwal eksekusi, dan target yang jelas.',
      'Ketegasan & Keterbukaan Tanpa Intrik: Berbicara apa adanya sesuai aturan dan fakta sehingga anggota tim selalu tahu ekspektasi yang harus dipenuhi.',
      'Etos Kerja & Akuntabilitas Tinggi: Memimpin lewat teladan kedisiplinan, pantang melempar tanggung jawab, dan menuntaskan pekerjaan tepat waktu.',
      'Manajemen Sumber Daya & Logistik Efisien: Piawai mengendalikan anggaran, alur pengadaan, dan tenaga kerja agar hasil maksimal tanpa pemborosan.',
      'Penjaga Standar & Keadilan Prosedur: Menegakkan aturan secara konsisten kepada siapa pun tanpa pilih kasih demi ketertiban organisasi.',
      'Ketangkasan Menata Kekacauan Lapangan: Mampu segera mengambil komando dan menertibkan situasi proyek yang macet menjadi kembali berjalan rapi.'
    ],
    growthAreas: [
      'Terkesan Terlalu Mengatur atau Kaku: Dorongan kuat menjaga ketertiban terkadang dirasakan mengekang oleh rekan yang membutuhkan ruang kreativitas fleksibel.',
      'Kurang Sabar pada Keraguan & Proses Abstrak: Mudah gemas ketika diskusi berlama-lama di ranah konsep tanpa segera menghasilkan langkah praktis.',
      'Penyampaian Kritik Terlalu Lugas: Evaluasi yang langsung menunjuk kesalahan kadang melukai perasaan rekan yang sensitif meskipun niat Anda demi perbaikan.',
      'Cenderung Menilai dari Satu Standar Baku: Kadang menganggap cara kerja yang berbeda dari SOP terbukti sebagai tanda kurang disiplin.',
      'Sulit Bersantai Saat Tugas Belum Tuntas: Membawa ketegangan target pekerjaan ke rumah sehingga sulit benar-benar rileks tanpa daftar kegiatan.',
      'Kurang Memberi Ruang Eksperimen Gagal: Enggan menyetujui uji coba ide baru apabila belum ada jaminan hasil konkret di awal.'
    ],
    communicationStyle: 'Tegas, percaya diri, sistematis, dan sangat jelas tanpa ruang multitafsir. Anda mengutamakan fakta konkret yang dapat diverifikasi, menyusun pembicaraan secara berurutan dari masalah menuju langkah aksi, serta menghargai lawan bicara yang menepati ucapannya.',
    decisionMaking: 'Cepat, objektif, dan berlandaskan standar aturan yang berlaku, bukti kinerja historis, serta perhitungan efisiensi biaya dan waktu. Begitu keputusan disepakati, Anda langsung menguncinya menjadi komitmen operasional yang dikawal hingga selesai.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Menjaga rapat tepat waktu sesuai agenda, meminta pembaruan status berbasis angka nyata, dan menutup dengan daftar penanggung jawab jelas.',
      'Menyampaikan & Menerima Masukan: Memberikan koreksi langsung pada indikator kinerja yang meleset, serta menghargai masukan balik yang faktual dan solutif.',
      'Merespons Konflik: Mengklarifikasi masalah secara terbuka dengan merujuk pada aturan main, pembagian peran, dan fakta objektif agar segera beres.',
      'Tips bagi Lawan Bicara: Siapkan data konkret dan linimasa yang realistis, tepati tenggat yang dijanjikan, dan sampaikan kendala sejak dini tanpa berdalih.'
    ],
    workStyle: 'Sangat optimal dalam struktur organisasi yang memiliki rantai komando jelas, indikator kinerja terukur (KPI), dan standar profesionalisme tinggi. Anda gemar memimpin koordinasi lintas lapangan, mengawasi mutu operasional, serta memastikan target besar tercapai tepat jadwal.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Organisasi profesional yang tertib, menghargai prestasi kerja nyata, disiplin waktu, dan memiliki kejelasan wewenang.',
      'Ritme & Fokus Harian: Koordinasi tim pagi yang ringkas, pemantauan eksekusi lapangan, penyelesaian hambatan logistik, dan evaluasi target terukur.',
      'Pemicu Penurunan Energi: Rekan kerja yang sering ingkar tenggat waktu, arahan pimpinan yang berubah-ubah tanpa dasar fakta, dan budaya kerja lamban.'
    ],
    careerPaths: [
      'Manajer Operasional & Proyek (PMO)',
      'Financial Controller & Direktur Keuangan',
      'Manajer Logistik & Supply Chain',
      'Kepala Sekolah / Administrator Pemerintahan',
      'Plant Manager & Supervisor Manufaktur',
      'Hakim / Jaksa / Penegak Regulasi Hukum',
      'Direktur Perbankan & Operasional Cabang',
      'Manajer Konstruksi & Infrastruktur'
    ],
    careerExamples: [
      {
        role: 'Manajer Operasional Proyek / Supply Chain',
        fit: 'Mengoptimalkan keahlian Anda menyinkronkan jadwal, vendor, anggaran, dan tim lapangan agar proyek rampung tepat sasaran.'
      },
      {
        role: 'Financial Controller / Manajer Kepatuhan',
        fit: 'Memadukan ketegasan menegakkan tata kelola anggaran dengan ketelitian mengawasi efisiensi biaya organisasi.'
      },
      {
        role: 'Administrator Publik / Kepala Institusi',
        fit: 'Memberi ruang kepemimpinan terstruktur untuk membangun pelayanan institusi yang tertib, transparan, dan akuntabel.'
      }
    ],
    dailyTips: [
      'Luangkan 5 menit awal rapat untuk mendengarkan ide alternatif anggota tim secara penuh sebelum mengunci keputusan operasional.',
      'Ingatlah bahwa rekan yang bekerja dengan pendekatan eksploratif tidak selalu malas; beri mereka ruang menjelaskan logika di balik caranya.',
      'Awali koreksi kerja dengan menyebutkan satu hal yang sudah berjalan baik agar lawan bicara lebih terbuka menerima arahan perbaikan Anda.',
      'Sediakan waktu akhir pekan bersama keluarga tanpa jadwal kaku agar relasi hangat tetap tumbuh alami tanpa nuansa target.',
      'Izinkan tim melakukan satu eksperimen perbaikan kecil berisiko terukur setiap bulan agar budaya inovasi tetap hidup di tengah ketertiban.',
      'Saat merasa kesal melihat ketidakteraturan kecil di luar kendali Anda, tarik napas dalam dan pilih hanya pertempuran yang benar-benar krusial.'
    ]
  },

  ESFJ: {
    code: 'ESFJ',
    name: 'Sang Konsul Penebar Kepedulian & Kehangatan',
    category: 'SENTINELS',
    groupName: 'Para Pengawal (SJ)',
    tagline: 'Keluarga, kebersamaan, dan saling tolong-menolong adalah sumber kebahagiaan sejati.',
    description: 'ESFJ adalah perekat sosial yang hangat, ramah, dan selalu siap memastikan setiap orang dalam lingkaran mereka merasa diterima, aman, dan dirawat dengan baik. Anda memiliki antena sosial yang peka untuk membaca suasana ruangan dan menciptakan suasana akrab di mana pun Anda berada.',
    overview: [
      'Sebagai ESFJ, Anda sangat bersemangat saat berkumpul bersama teman dan keluarga, memperhatikan detail kebutuhan fisik orang lain, mengambil keputusan demi menjaga kerukunan bersama, serta menyukai acara-acara yang terencana rapi.',
      'Anda adalah sosok tuan rumah yang sempurna. Saat ada kumpul-kumpul, Anda adalah orang pertama yang memastikan semua orang sudah dapat makanan, tidak ada yang duduk sendirian di pojok, dan semua percakapan berlangsung hangat dan ceria.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai pribadi yang sangat ramah, murah senyum, penuh perhatian, dan loyal. Anda adalah sahabat yang paling cepat menjenguk saat ada teman yang sakit dan paling rajin menjaga silaturahmi.',
    strengths: [
      'Pembangun Keakraban & Harmoni Kelompok: Sangat cepat mencairkan kekakuan sosial dan membuat anggota baru langsung merasa diterima sebagai bagian dari tim.',
      'Loyalitas & Dedikasi Pelayanan Tinggi: Selalu siap hadir membantu rekan atau keluarga secara nyata tanpa menghitung untung-rugi pribadi.',
      'Pengorganisasi Acara & Logistik Sosial: Terampil menata jadwal kegiatan bersama, konsumsi, hingga detail kenyamanan tamu secara rapi dan tepat waktu.',
      'Radar Kepekaan Interpersonal Tajam: Cepat menangkap perubahan raut wajah seseorang yang sedang murung, lelah, atau merasa tersisih di ruangan.',
      'Penjaga Tradisi & Silaturahmi: Konsisten merawat hubungan jangka panjang melalui perhatian tulus pada momen penting orang-orang di sekitarnya.',
      'Komunikator Suportif & Kooperatif: Aktif menyemangati rekan kerja dan menjaga alur koordinasi antardivisi berjalan rukun tanpa gesekan.'
    ],
    growthAreas: [
      'Sangat Terluka oleh Kritik Tajam: Mudah merasa ditolak secara personal apabila niat baik atau hasil kerjanya dikomentari dengan nada dingin.',
      'Terlalu Mencemaskan Penilaian Sosial: Kerap merasa gelisah memikirkan apakah tindakannya sudah sesuai harapan lingkungan atau omongan orang.',
      'Membantu Melebihi Batas Privasi: Antusiasme mengurus kebutuhan orang lain kadang dirasakan terlalu mencampuri oleh pribadi yang sangat tertutup.',
      'Menghindari Ketegangan Demi Kerukunan Semu: Cenderung menyapu perbedaan pendapat ke bawah karpet daripada menghadapi debat yang tidak nyaman.',
      'Kelelahan karena Mengurus Semua Orang: Sering lupa meminta giliran istirahat karena sibuk memastikan kebutuhan semua anggota kelompok terpenuhi.',
      'Kurang Nyaman dengan Perubahan Drastis: Merasa cemas bila kebiasaan sosial atau struktur tim yang sudah akrab dirombak secara tiba-tiba.'
    ],
    communicationStyle: 'Hangat, ekspresif, ramah, dan penuh perhatian personal yang tulus seperti menanyakan kabar keluarga atau kesehatan lawan bicara. Anda berbicara secara jelas dengan contoh pengalaman sehari-hari yang dekat di hati, serta aktif menjaga agar semua orang dalam lingkaran obrolan merasa dilibatkan.',
    decisionMaking: 'Menimbang keselarasan sosial, dampak nyata bagi kenyamanan orang sekitar, serta kepatutan nilai bersama yang telah disepakati kelompok. Anda senang bermusyawarah dan memastikan keputusan akhir dapat diterima secara rukun oleh seluruh pihak terkait.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Membuka suasana dengan sapaan hangat, mengapresiasi kontribusi tiap anggota, dan memastikan pembagian tugas disepakati bersama.',
      'Menyampaikan & Menerima Masukan: Menyampaikan saran dengan bahasa lembut yang menjaga perasaan rekan, serta paling mudah menerima koreksi yang diawali apresiasi tulus.',
      'Merespons Konflik: Segera berinisiatif mengajak bicara baik-baik atau menjembatani pihak yang berselisih agar suasana tim kembali rukun.',
      'Tips bagi Lawan Bicara: Tunjukkan sopan santun dan rasa terima kasih atas usahanya, hindari sikap acuh tak acuh yang dingin, dan sampaikan kritik secara konstruktif.'
    ],
    workStyle: 'Sangat produktif dalam lingkungan kerja kolaboratif yang rukun, terorganisir rapi, dan berinteraksi langsung melayani kebutuhan manusia nyata. Anda bersinar ketika dipercaya mengelola koordinasi tim, pelayanan klien, atau operasional komunitas yang hasilnya langsung dirasakan orang lain.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Budaya kerja yang ramah, saling mengapresiasi secara terbuka, memiliki struktur peran jelas, dan menjunjung kerja sama tim.',
      'Ritme & Fokus Harian: Interaksi aktif dengan rekan atau pelanggan, pengelolaan jadwal layanan yang tertata, serta tindak lanjut hubungan klien.',
      'Pemicu Penurunan Energi: Lingkungan kerja individualistis yang dingin tanpa tegur sapa, konflik terbuka yang kasar, serta ketiadaan apresiasi atas dedikasi.'
    ],
    careerPaths: [
      'Public Relations & Corporate Hospitality',
      'Event Planner & Wedding / Conference Organizer',
      'Guru Sekolah / Konselor Pendidikan',
      'Customer Relationship & Account Manager',
      'HR Generalist & People Engagement Lead',
      'Manajer Pelayanan Rumah Sakit / Klinik',
      'Community & Donor Relations Manager',
      'Flight Attendant Lead / Hospitality Director'
    ],
    careerExamples: [
      {
        role: 'Event Organizer / Hospitality Manager',
        fit: 'Memadukan ketelitian logistik acara dengan keramahan tulus dalam memastikan setiap peserta mendapatkan pengalaman terbaik.'
      },
      {
        role: 'HR People Engagement / Account Manager',
        fit: 'Mengandalkan kepekaan sosial Anda untuk merawat kepuasan karyawan maupun loyalitas klien jangka panjang.'
      },
      {
        role: 'Pendidik / Manajer Layanan Kesehatan',
        fit: 'Menyalurkan kepedulian nyata dan keteraturan organisasi untuk mendampingi kebutuhan masyarakat setiap hari.'
      }
    ],
    dailyTips: [
      'Ingatkan diri bahwa tidak disukai atau berbeda pendapat dengan sebagian orang adalah hal wajar dan tidak mengurangi nilai kebaikan Anda.',
      'Saat rekan membalas pesan dengan singkat tanpa emoji, jangan langsung mengira mereka marah; sebagian tipe memang berkomunikasi hemat kata.',
      'Tanyakan "Apakah kamu butuh bantuanku untuk hal ini?" terlebih dahulu sebelum langsung turun tangan membereskan urusan orang terdekat.',
      'Sisihkan minimal 30 menit setiap hari khusus untuk merawat kebutuhan diri sendiri tanpa memikirkan daftar permintaan orang lain.',
      'Latih memandang kritik kerja secara objektif sebagai petunjuk perbaikan teknis, bukan sebagai penilaian atas ketulusan pribadi Anda.',
      'Beranikan diri menyuarakan kebutuhan atau pilihan pribadi Anda ketika kelompok bertanya, alih-alih selalu menjawab "Terserah kalian saja."'
    ]
  },

  // ==========================================
  // PARA PENJELAJAH (SP) - Kuning/Oranye
  // ==========================================
  ISTP: {
    code: 'ISTP',
    name: 'Sang Mekanik Handal & Problem Solver Tenang',
    category: 'EXPLORERS',
    groupName: 'Para Penjelajah (SP)',
    tagline: 'Bongkar, pelajari cara kerjanya, dan temukan solusi paling praktis di lapangan.',
    description: 'ISTP adalah pemecah masalah yang tenang, observatif, dan memiliki ketangkasan teknis tinggi. Anda lebih suka langsung bertindak daripada berteori berjam-jam; Anda menyukai tantangan praktis di mana Anda bisa menggunakan logika dingin dan ketangkasan tangan untuk mengatasi krisis seketika.',
    overview: [
      'Sebagai ISTP, Anda menghemat energi dalam ketenangan mandiri, fokus pada benda nyata dan fakta fisik di lapangan, mengambil keputusan secara logis objektif, serta menyukai kebebasan spontan untuk bertindak cepat.',
      'Anda adalah sosok yang paling tenang di saat semua orang panik. Entah itu mesin mobil mogok, sistem server mati mendadak, atau situasi darurat di perjalanan, Anda akan segera turun tangan, menganalisis kerusakan dengan cepat, dan memperbaikinya tanpa banyak drama.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai sosok yang santai, mandiri, tidak banyak bicara tapi sangat terampil saat beraksi. Anda dipandang sebagai "penyelamat" praktis yang selalu punya akal cerdik saat peralatan atau sistem mengalami macet.',
    strengths: [
      'Ketenangan Tajam di Tengah Krisis: Pikiran logis Anda justru bekerja paling jernih saat terjadi gangguan darurat yang membuat orang lain panik.',
      'Penguasaan Mekanis & Sistem Teknis: Cepat memahami cara kerja mesin, perangkat keras, kode program, atau instrumen fisik melalui pengamatan langsung.',
      'Efisiensi Energi & Minim Drama: Langsung mencari titik kerusakan utama dan memperbaikinya dengan langkah paling ringkas tanpa rapat bertele-tele.',
      'Kemandirian & Daya Suai Tinggi: Mampu bekerja secara swadaya dengan sumber daya terbatas di lapangan yang serba berubah.',
      'Observasi Fakta Real-Time: Sangat jeli membaca anomali kecil pada performa alat maupun perubahan situasi fisik di sekitar.',
      'Objektivitas Praktis: Menilai solusi murni dari apakah cara tersebut benar-benar berfungsi di lapangan, bukan seberapa indah terdengar di presentasi.'
    ],
    growthAreas: [
      'Sangat Tertutup Mengekspresikan Perasaan: Orang terdekat sering kesulitan menebak isi hati Anda karena Anda jarang membicarakan emosi secara verbal.',
      'Gelisah pada Aturan Birokrasi Kaku: Cepat kehilangan motivasi bila dipaksa mengikuti prosedur panjang yang menurut Anda tidak masuk akal.',
      'Menarik Diri Tanpa Penjelasan: Ketika merasa tertekan secara sosial, cenderung menghilang menyendiri tanpa memberi kabar kepada rekan atau pasangan.',
      'Kurang Sabar pada Perencanaan Jangka Panjang: Lebih suka merespons situasi saat terjadi ketimbang menyusun peta jalan bertahun-tahun ke depan.',
      'Kecenderungan Menguji Batas Risiko: Kadang mengambil manuver berisiko tinggi demi efisiensi cepat atau pacuan adrenalin.',
      'Terkesan Cuek dalam Komunikasi Rutin: Jawaban yang terlalu singkat sering disalahpahami sebagai sikap dingin atau tidak peduli.'
    ],
    communicationStyle: 'Ringkas, tenang, lugas, dan berpijak sepenuhnya pada fakta nyata yang terlihat di lapangan. Anda berbicara hanya ketika memiliki poin relevan yang berguna, lebih menyukai demonstrasi praktik langsung ketimbang penjelasan teoretis panjang lebar.',
    decisionMaking: 'Taktis, objektif, dan berorientasi uji langsung: mendiagnosis penyebab masalah detik itu juga lalu memilih langkah intervensi paling efektif. Anda fleksibel menyesuaikan keputusan segera setelah melihat respons nyata di lapangan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Menyimak dengan tenang tanpa banyak interupsi, lalu langsung menunjuk akar kendala teknis beserta cara memperbaikinya.',
      'Menyampaikan & Menerima Masukan: Menyampaikan koreksi singkat tepat pada bagian yang rusak, serta menyukai masukan yang konkret tanpa ceramah panjang.',
      'Merespons Konflik: Menghindari perdebatan emosional yang berlarut; memilih menyelesaikan masalah teknisnya atau mengambil jarak sampai situasi mereda.',
      'Tips bagi Lawan Bicara: Langsung ke pokok persoalan secara praktis, hargai ruang privasinya, dan jangan memaksakan luapan ekspresi emosional seketika.'
    ],
    workStyle: 'Paling optimal ketika diberi otonomi teknis penuh, ruang gerak fleksibel, dan tantangan pemecahan masalah nyata (troubleshooting) yang bervariasi. Anda jauh lebih menikmati kerja praktik berbasis hasil konkret dibandingkan duduk menghadiri rapat koordinasi seharian.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan kerja praktis yang menilai keahlian nyata, minim formalitas kaku, dan tidak melakukan pengawasan mikro.',
      'Ritme & Fokus Harian: Tantangan teknis konkret, keleluasaan mengutak-atik peralatan atau sistem secara mandiri, serta jam kerja yang luwes.',
      'Pemicu Penurunan Energi: Birokrasi pelaporan berlapis, rapat basa-basi tanpa hasil teknis, dan tuntutan ekspresi sosial terus-menerus.'
    ],
    careerPaths: [
      'Insinyur Mekanik / Otomasi & Robotika',
      'Cybersecurity Responder & Digital Forensics',
      'Site Reliability / DevOps Engineer',
      'Pilot / Teknisi Dirgantara & Navigasi',
      'Ahli Bedah / Teknisi Medis Gawat Darurat',
      'Insinyur Lapangan & Konstruksi Teknik',
      'Analis Perangkat Keras & Embedded Systems',
      'Spesialis Penyelamatan Teknis (SAR)'
    ],
    careerExamples: [
      {
        role: 'Site Reliability / Cybersecurity Engineer',
        fit: 'Memanfaatkan ketenangan kepala dingin Anda saat mendiagnosis insiden sistem kritis dan memulihkannya dalam hitungan menit.'
      },
      {
        role: 'Insinyur Otomasi / Dirgantara',
        fit: 'Menyalurkan kepiawaian mekanis Anda dalam merakit, menguji, dan mengoptimalkan presisi instrumen fisik.'
      },
      {
        role: 'Ahli Bedah / Paramedis Taktis',
        fit: 'Menggabungkan ketangkasan tangan berpresisi tinggi dengan ketenangan mengambil tindakan tepat di bawah tekanan.'
      }
    ],
    dailyTips: [
      'Biasakan mengirim satu pesan singkat kepada pasangan atau rekan dekat saat Anda sedang butuh waktu menyendiri agar mereka tidak salah paham.',
      'Luangkan jeda 10 menit untuk menimbang dampak jangka panjang sebelum mengambil keputusan finansial atau fisik yang berisiko tinggi.',
      'Bereskan tugas pelaporan administratif paling membosankan di 30 menit pertama pagi hari agar sisa waktu Anda bebas bekerja teknis.',
      'Ungkapkan rasa peduli Anda lewat kalimat sederhana sesekali, bukan hanya mengandalkan bantuan tindakan diam-diam.',
      'Tetapkan minimal satu sasaran pengembangan keahlian per kuartal agar kecakapan taktis Anda terarah pada pertumbuhan karier jangka panjang.',
      'Salurkan kebutuhan gerak fisik dan fokus sensorik melalui olahraga terukur, bengkel hobi, atau aktivitas alam terbuka secara rutin.'
    ]
  },

  ISFP: {
    code: 'ISFP',
    name: 'Sang Seniman Berjiwa Lembut & Estetis',
    category: 'EXPLORERS',
    groupName: 'Para Penjelajah (SP)',
    tagline: 'Mengekspresikan keindahan hidup melalui karya, keheningan, dan kehangatan hati.',
    description: 'ISFP adalah jiwa estetis yang menikmati keindahan dunia dengan ketulusan yang tenang dan apa adanya. Anda tidak suka menjadi pusat perhatian yang berisik; Anda lebih suka menyampaikan kepedulian dan pandangan hidup Anda melalui perbuatan nyata, keindahan karya, atau kehadiran yang menenangkan.',
    overview: [
      'Sebagai ISFP, Anda mengisi energi dalam kesendirian yang damai, sangat peka terhadap warna, suara, rasa, dan keindahan alam, dipandu oleh kepekaan hati yang lembut, serta menjalani hidup secara spontan mengalir bersama momen saat ini.',
      'Dalam pergaulan, Anda adalah pribadi yang sangat ramah dan tidak pernah menghakimi gaya hidup orang lain. Anda menghargai kebebasan setiap orang untuk menjadi diri mereka sendiri dan selalu menjauhi perselisihan atau persaingan yang tidak sehat.'
    ],
    howOthersSeeYou: 'Teman-teman melihat Anda sebagai sosok yang berhati lembut, santai, memiliki selera estetika yang keren, dan sangat tulus. Bersama Anda, orang lain merasa tenang dan bebas dari tekanan sosial.',
    strengths: [
      'Kepekaan Estetika & Sensorik Halus: Memiliki cita rasa alami terhadap komposisi warna, tekstur, bunyi, ruang, dan detail keindahan visual.',
      'Empati Tenang yang Tidak Menghakimi: Menerima orang lain apa adanya dengan kehangatan lembut sehingga siapa pun merasa nyaman di dekat Anda.',
      'Ketulusan Lewat Tindakan Nyata: Menunjukkan kasih sayang melalui perhatian konkret, karya tangan, atau bantuan langsung tanpa banyak pamer kata.',
      'Kehadiran Penuh di Momen Kini: Mampu menikmati dan mengolah pengalaman nyata hari ini menjadi karya kreatif yang segar serta hidup.',
      'Adaptabilitas yang Luwes: Mengalir tenang menghadapi perubahan situasi sehari-hari selama nilai-nilai inti batinnya tetap dihormati.',
      'Kesetiaan Mendalam pada Lingkaran Inti: Sangat protektif dan berdedikasi penuh membela sahabat, keluarga, atau makhluk hidup yang disayanginya.'
    ],
    growthAreas: [
      'Terlalu Menghindari Konfrontasi: Sering memendam ketidaksukaan dan memilih mengalah meskipun batas kenyamanan pribadinya dilanggar.',
      'Kurang Menyukai Perencanaan Jangka Panjang: Mudah merasa tertekan bila diminta menyusun proyeksi keuangan atau target karier kaku bertahun-tahun.',
      'Meragukan Nilai Karya Sendiri: Kerap membandingkan hasil karyanya secara diam-diam dengan orang lain hingga ragu tampil ke publik.',
      'Terluka Mendalam oleh Kritik Kasar: Nada evaluasi yang tajam dapat membuat Anda langsung menutup diri dan kehilangan semangat berkarya.',
      'Menunda Urusan Birokrasi Kaku: Cenderung menghindari dokumen pajak, kontrak rumit, atau prosedur administratif sampai mendekati batas akhir.',
      'Menarik Diri Saat Tertekan: Ketika kecewa berat, sering memilih diam seribu bahasa ketimbang menjelaskan apa yang membuat hati terluka.'
    ],
    communicationStyle: 'Lembut, tulus, rendah hati, dan lebih nyaman mengekspresikan kedalaman perasaan melalui karya visual, musik, atau gestur perhatian nyata. Dalam percakapan verbal, Anda berbicara dengan nada tenang, menyimak secara penuh, dan menghindari perdebatan agresif yang memaksakan kehendak.',
    decisionMaking: 'Dipandu oleh keselarasan rasa di hati dan pengalaman konkret saat ini: apakah langkah ini terasa jujur, selaras dengan nilai personal, dan membawa ketenangan nyata. Anda menyukai kebebasan mencoba langsung dalam skala kecil sebelum berkomitmen penuh.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Lebih suka menunjukkan prototipe visual atau contoh karya nyata daripada berdebat teori abstrak panjang lebar.',
      'Menyampaikan & Menerima Masukan: Memberikan komentar dengan sangat halus agar tidak melukai rekan, serta berkembang pesat bila diberi masukan yang menghargai sentuhan personalnya.',
      'Merespons Konflik: Menjauh dari adu suara keras untuk menenangkan batin terlebih dahulu, lalu berbicara empat mata ketika suasana sudah aman.',
      'Tips bagi Lawan Bicara: Berikan ruang tenang tanpa paksaan mendadak, apresiasi detail karyanya secara tulus, dan sampaikan saran dengan nada bersahabat.'
    ],
    workStyle: 'Berkembang subur dalam pekerjaan praktik-kreatif atau pelayanan personal yang memberi kebebasan estetika, ruang kerja nyaman, dan otonomi ritme. Anda menghasilkan kualitas terbaik ketika bekerja tanpa tekanan politik kantor maupun aturan seragam yang mematikan sentuhan orisinal.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Studio atau tim kolaboratif yang hangat, menghargai kepekaan kriya/desain, dan menghormati batas ruang pribadi.',
      'Ritme & Fokus Harian: Waktu praktik langsung merancang karya, merawat klien/pasien/satwa, dengan suasana ruang kerja yang selaras secara visual.',
      'Pemicu Penurunan Energi: Kompetisi sikut-menyikut yang keras, pengawasan otoriter bernada kasar, dan pekerjaan meja kering tanpa sentuhan estetika atau manusia.'
    ],
    careerPaths: [
      'UI / Visual & Brand Identity Designer',
      'Desainer Interior, Produk Kriya & Fashion',
      'Fotografer / Videografer & Colorist',
      'Chef Kuliner / Pastry Artisan & Barista',
      'Dokter Hewan & Konservasionis Satwa',
      'Fisioterapis / Terapis Musik & Okupasi',
      'Ilustrator / Animator & Art Director',
      'Florist / Landscape & Spatial Designer'
    ],
    careerExamples: [
      {
        role: 'Visual / Interior & Product Designer',
        fit: 'Menyalurkan kepekaan warna, tekstur, dan harmoni ruang Anda menjadi pengalaman visual yang langsung dirasakan pengguna.'
      },
      {
        role: 'Chef Artisan / Fotografer Kreatif',
        fit: 'Memadukan keterampilan tangan praktis dengan ekspresi artistik personal di setiap sajian atau bidikan karya.'
      },
      {
        role: 'Fisioterapis / Dokter Hewan',
        fit: 'Menggabungkan ketelatenan tindakan fisik nyata dengan empati lembut yang menenangkan pasien maupun satwa.'
      }
    ],
    dailyTips: [
      'Latih menyampaikan batasan singkat secara tenang seperti "Saya kurang nyaman dengan hal itu, mari kita cari opsi lain" daripada memendamnya sendiri.',
      'Aktifkan fitur tabungan atau pembayaran otomatis setiap awal bulan agar urusan finansial jangka panjang berjalan rapi tanpa membebani pikiran.',
      'Publikasikan atau bagikan hasil karya kreatif Anda secara berkala tanpa menunggu sempurna seratus persen.',
      'Saat menerima kritik tajam, ambil napas sejenak untuk mengambil poin teknis yang berguna dan lepaskan nada penyampaiannya.',
      'Gunakan papan visual sederhana (moodboard & 3 target mingguan) untuk menjaga proyek jangka panjang tetap bergerak maju.',
      'Jadwalkan waktu rutin bersentuhan dengan alam, musik, atau kerajinan tangan untuk memulihkan kepekaan batin Anda.'
    ]
  },

  ESTP: {
    code: 'ESTP',
    name: 'Sang Penjelajah Pemberani & Negosiator Ulung',
    category: 'EXPLORERS',
    groupName: 'Para Penjelajah (SP)',
    tagline: 'Jangan buang waktu untuk ragu-ragu; hadapi langsung dan menangkan tantangannya.',
    description: 'ESTP adalah sosok energik yang hidup di garis terdepan aksi nyata. Anda memiliki insting tajam untuk menangkap peluang detik demi detik, senang memecahkan masalah mendesak di tempat kejadian, dan memiliki karisma ceria yang memikat orang di sekitar Anda.',
    overview: [
      'Sebagai ESTP, Anda mendapatkan lonjakan energi dari keramaian dan aksi fisik, menyerap fakta nyata melalui panca indra, mengambil keputusan berdasarkan logika praktis yang menguntungkan, serta menyukai kebebasan spontan tanpa kekangan aturan kaku.',
      'Bagi Anda, hidup adalah panggung aksi yang seru. Anda adalah orang pertama yang siap mencoba wahana menantang, sigap bernegosiasi harga saat berbisnis, dan sangat piawai mencairkan suasana beku dengan humor segar dan cerita petualangan yang memikat.'
    ],
    howOthersSeeYou: 'Orang lain melihat Anda sebagai sosok yang sangat percaya diri, pemberani, humoris, dan tidak kenal takut. Anda adalah kawan petualangan yang paling seru dan tidak pernah kehabisan ide untuk membuat suasana menjadi hidup.',
    strengths: [
      'Ketanggapan Taktis & Aksi Cepat: Sangat sigap membaca perubahan situasi lapangan detik demi detik dan langsung mengeksekusi peluang di depan mata.',
      'Kepiawaian Negosiasi & Persuasi: Mampu membaca bahasa tubuh lawan bicara dengan jeli untuk mengarahkan kesepakatan yang saling menguntungkan.',
      'Keberanian Mengambil Keputusan di Bawah Tekanan: Tidak lumpuh oleh keraguan saat krisis mendadak muncul; justru tertantang menaklukkan rintangan langsung.',
      'Pemecah Masalah Ultra-Praktis: Memangkas kerumitan teori menjadi langkah konkret paling realistis yang bisa dikerjakan hari ini juga.',
      'Karisma Sosial yang Menghidupkan Suasana: Mudah bergaul, humoris, dan piawai mencairkan ketegangan tim lewat energi percaya diri yang lugas.',
      'Daya Adaptasi Lapangan Tinggi: Cepat menguasai medan baru, budaya klien beragam, atau perubahan mendadak tanpa kehilangan momentum.'
    ],
    growthAreas: [
      'Impulsif Mengambil Langkah Cepat: Kadang melompat ke aksi atau pengeluaran sebelum menghitung dampak jangka panjangnya secara menyeluruh.',
      'Cepat Bosan pada Diskusi Konseptual: Mudah kehilangan kesabaran saat rapat terlalu lama membahas teori abstrak tanpa kesimpulan tindakan nyata.',
      'Gaya Bicara Terlalu Blak-blakan: Komentar jujur atau candaan spontan terkadang terasa terlalu tajam bagi rekan yang berperasaan halus.',
      'Kurang Telaten pada Administrasi Pasca-Aksi: Setelah kesepakatan besar berhasil ditutup, sering malas mengurus kelengkapan dokumen detailnya.',
      'Mencari Stimulasi Risiko Berlebih: Saat situasi terlalu datar dan rutin, mudah tergoda memicu tantangan berisiko tinggi demi memacu adrenalin.',
      'Mengabaikan Perencanaan Cadangan Jangka Panjang: Terlalu mengandalkan kemampuan improvisasi sesaat sehingga kadang kurang siap menghadapi tren lambat.'
    ],
    communicationStyle: 'Cepat, lugas, persuasif, penuh humor segar, dan kaya akan contoh kejadian nyata di lapangan. Anda berbicara langsung pada inti penawaran atau solusi, sangat peka menangkap isyarat non-verbal lawan bicara, dan menyukai interaksi tatap muka yang dinamis.',
    decisionMaking: 'Taktis, pragmatis, dan responsif terhadap data faktual yang tersaji detik ini juga. Anda menimbang untung-rugi nyata secara cepat, berani mengambil peluang sebelum kompetitor bergerak, lalu menyesuaikan strategi sambil berjalan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Mendorong tim berhenti berandai-andai dan segera menguji ide langsung ke pelanggan atau lapangan hari itu juga.',
      'Menyampaikan & Menerima Masukan: Berbicara terus terang tanpa basa-basi berbelit, serta menghargai kritik balik yang lugas, adil, dan langsung bisa dipraktikkan.',
      'Merespons Konflik: Menghadapi persoalan secara terbuka di tempat, menyelesaikannya dengan solusi praktis cepat, lalu segera melangkah maju tanpa menyimpan dendam.',
      'Tips bagi Lawan Bicara: Sampaikan poin secara ringkas dan konkret, tunjukkan hasil nyata di lapangan, dan hindari ceramah teoretis yang bertele-tele.'
    ],
    workStyle: 'Berkinerja luar biasa di medan kerja yang bergerak cepat, kompetitif, banyak berinteraksi langsung dengan klien atau situasi lapangan, dan memberikan imbal hasil nyata atas pencapaian. Anda jauh lebih produktif memimpin eksekusi taktis dan negosiasi daripada duduk pasif di balik meja sepanjang minggu.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan berorientasi hasil nyata (results-driven) yang memberi keleluasaan bermanuver cepat dan mengapresiasi keberanian inisiatif.',
      'Ritme & Fokus Harian: Pertemuan klien, negosiasi kesepakatan, pemecahan kendala mendesak di lapangan, dan target pencapaian jangka pendek yang seru.',
      'Pemicu Penurunan Energi: Pekerjaan meja sunyi tanpa variasi aksi, birokrasi izin berlapis yang lambat, serta rapat teori berjam-jam.'
    ],
    careerPaths: [
      'Entrepreneur & Business Deal Maker',
      'Enterprise Sales Director & Commercial Broker',
      'Manajer Tanggap Krisis & Operasi Lapangan',
      'Paramedis Gawat Darurat / Pemadam Kebakaran',
      'Atlet Profesional / Pelatih Performa Olahraga',
      'Event Production & Live Operations Lead',
      'Trader Pasar Keuangan & Komoditas',
      'Marketing Activation & Brand Partnership Lead'
    ],
    careerExamples: [
      {
        role: 'Entrepreneur / Enterprise Sales Director',
        fit: 'Mengoptimalkan insting peluang pasar, keberanian negosiasi, dan karisma Anda dalam memenangkan kesepakatan bernilai besar.'
      },
      {
        role: 'Manajer Operasi Lapangan & Tanggap Krisis',
        fit: 'Menyalurkan kecepatan membaca situasi nyata dan ketegasan bertindak saat setiap detik sangat menentukan.'
      },
      {
        role: 'Live Event Production / Commercial Broker',
        fit: 'Memberi panggung dinamis penuh koordinasi langsung, improvisasi cepat, dan hasil kesepakatan yang konkret.'
      }
    ],
    dailyTips: [
      'Terapkan aturan jeda 24 jam sebelum menandatangani komitmen finansial besar atau keputusan berisiko tinggi di tengah euforia.',
      'Tahan dua detik sebelum melontarkan lelucon tajam untuk membaca apakah lawan bicara cukup santai menerimanya.',
      'Kunci sebagian pendapatan secara otomatis ke instrumen investasi jangka panjang yang tidak mudah dicairkan secara impulsif.',
      'Gunakan daftar periksa 3 poin wajib selesai setiap sore agar detail dokumen pasca-negosiasi tidak tertinggal.',
      'Saat menghadiri diskusi strategi jangka panjang, catat satu kaitan praktisnya dengan aksi minggu ini agar fokus Anda tetap terjaga.',
      'Salurkan energi fisik yang meluap lewat olahraga kompetitif atau latihan kebugaran rutin supaya ketajaman fokus tetap prima.'
    ]
  },

  ESFP: {
    code: 'ESFP',
    name: 'Sang Penghibur Ceria & Penabur Kegembiraan',
    category: 'EXPLORERS',
    groupName: 'Para Penjelajah (SP)',
    tagline: 'Jadikan setiap momen berharga, rayakan hidup bersama orang-orang tercinta.',
    description: 'ESFP adalah jiwa pesta yang menghidupkan setiap ruangan yang dimasukinya. Anda penuh kehangatan, spontanitas, dan selalu siap mengajak orang lain tersenyum serta menikmati kebersamaan. Anda menyerap dunia dengan seluruh panca indra dan memancarkannya kembali dalam bentuk kegembiraan.',
    overview: [
      'Sebagai ESFP, Anda merasa sangat hidup saat berada di tengah keramaian, menikmati sensasi fisik nyata hari ini, mengambil keputusan demi menyebarkan kebahagiaan sesama, serta menyukai kebebasan tanpa jadwal yang mengekang.',
      'Kehadiran Anda seperti sinar matahari di hari yang mendung. Anda selalu punya cara untuk menghibur kawan yang sedang patah hati, mengajak semua orang ikut bernyanyi, dan menciptakan kenangan-kenangan manis yang tak terlupakan dalam setiap pertemuan.'
    ],
    howOthersSeeYou: 'Teman-teman memandang Anda sebagai sosok yang sangat menyenangkan, murah senyum, modis, penuh kasih sayang, dan berhati emas. Bersama Anda, suasana yang membosankan bisa seketika berubah menjadi perayaan yang meriah.',
    strengths: [
      'Energi Positif & Daya Pikat Alami: Mampu mengubah suasana kaku atau lesu menjadi hangat, akrab, dan penuh semangat hanya dalam beberapa menit.',
      'Kecerdasan Sosial & Inklusivitas Tinggi: Mudah menyapa dan merangkul orang dari berbagai latar belakang tanpa sikap canggung atau membeda-bedakan.',
      'Empati Spontan yang Tanggap: Cepat menyadari ketika seseorang tampak sedih atau canggung, lalu langsung hadir menghibur lewat tindakan hangat.',
      'Kepekaan Estetika & Presentasi Hidup: Memiliki selera visual, gaya penampilan, dan tata suasana acara yang menarik serta memanjakan indra.',
      'Kelincahan Improvisasi di Depan Publik: Tetap luwes, ekspresif, dan percaya diri meskipun terjadi perubahan skenario mendadak di atas panggung atau acara.',
      'Apresiasi Tulus pada Kehidupan: Mengajak orang sekitar mensyukuri kebahagiaan nyata hari ini dan mempererat ikatan kebersamaan tim.'
    ],
    growthAreas: [
      'Tergoda Kesenangan Sesaat: Mudah menunda kewajiban berat atau melampaui anggaran belanja demi menikmati keseruan momen hari ini.',
      'Menghindari Pembicaraan Berat & Konflik: Cenderung mengalihkan topik dengan candaan ketika muncul masalah serius yang sebenarnya perlu segera diselesaikan.',
      'Cepat Jenuh pada Kerja Sunyi & Monoton: Mengalami penurunan energi drastis bila harus duduk sendirian mengerjakan laporan angka berjam-jam.',
      'Sensitif terhadap Penolakan Sosial: Mudah merasa sedih apabila antusiasme atau kehadirannya ditanggapi dengan sikap dingin dan kaku.',
      'Kurang Konsisten pada Rencana Jangka Panjang: Semangat menggebu di awal resolusi sering mengendur jika hasilnya tidak segera terlihat nyata.',
      'Mudah Terdistraksi Hiruk-Pikuk Sosial: Notifikasi pesan, ajakan teman, atau keramaian sekitar sering memutus fokus dari prioritas utama.'
    ],
    communicationStyle: 'Hangat, hidup, ekspresif, kaya akan intonasi ceria serta bahasa tubuh yang ramah dan mengundang senyum. Anda bercerita dengan sangat visual dan akrab, membuat lawan bicara merasa menjadi pusat perhatian yang menyenangkan tanpa kesan menggurui.',
    decisionMaking: 'Berlandaskan empati personal dan dampak nyata yang bisa langsung dirasakan orang-orang hari ini. Anda memercayai suara hati serta pengamatan langsung di lapangan untuk memilih opsi yang paling membawa kegembiraan, manfaat praktis, dan kebersamaan.',
    communicationExamples: [
      'Saat Rapat & Diskusi: Mencairkan ketegangan rapat, memberi perspektif nyata dari sisi pengalaman pelanggan, dan mengangkat moral tim yang sedang turun.',
      'Menyampaikan & Menerima Masukan: Menyampaikan saran dengan gaya santai yang bersahabat, serta membutuhkan masukan yang hangat tanpa mempermalukannya di depan orang banyak.',
      'Merespons Konflik: Berusaha memulihkan kehangatan hubungan secepat mungkin, meski perlu berlatih tidak lari dari inti persoalan yang mengganjal.',
      'Tips bagi Lawan Bicara: Tunjukkan antusiasme dan keramahan tulus, gunakan contoh nyata yang konkret, dan hindari suasana interogasi yang kaku.'
    ],
    workStyle: 'Bersinar paling terang di lingkungan kerja yang interaktif, penuh variasi kegiatan manusia, mengizinkan ekspresi kreatif, dan memperlihatkan dampak kebahagiaan pelanggan secara langsung. Anda bekerja sangat efektif melalui kolaborasi tim aktif dan praktik lapangan dibandingkan analisis dokumen di ruang tertutup.',
    workEnvironmentExamples: [
      'Budaya & Struktur Tim: Lingkungan kerja yang suportif, meriah, menghargai keramahan layanan, dan merayakan pencapaian bersama secara hangat.',
      'Ritme & Fokus Harian: Interaksi langsung dengan audiens atau klien, produksi acara/kreatif bergerak, serta variasi aktivitas harian yang dinamis.',
      'Pemicu Penurunan Energi: Isolasi kerja sendirian di ruang sunyi sepanjang minggu, aturan formalitas yang kaku dan dingin, serta rutinitas klerikal tanpa kontak manusia.'
    ],
    careerPaths: [
      'Presenter / Aktor / MC & Public Performer',
      'Creative Event Designer & Show Director',
      'Tourism, Travel & Luxury Hospitality Lead',
      'Brand Ambassador & Social Media Creator',
      'Customer Experience & Community Host',
      'Instruktur Kebugaran, Tari & Wellness Coach',
      'Fashion Stylist & Retail Experience Merchandiser',
      'Pendidik Anak & Fasilitator Kegiatan Kreatif'
    ],
    careerExamples: [
      {
        role: 'Creative Event & Experience Director',
        fit: 'Menggabungkan selera estetika suasana, kelincahan improvisasi lapangan, dan kehangatan menyatukan banyak orang.'
      },
      {
        role: 'Presenter / Brand & Community Host',
        fit: 'Memanfaatkan pesona komunikasi ekspresif Anda untuk membangun koneksi instan yang akrab dengan audiens luas.'
      },
      {
        role: 'Hospitality Lead / Wellness Instructor',
        fit: 'Menyalurkan energi positif dan kepedulian langsung dalam menyemangati serta melayani kenyamanan klien setiap hari.'
      }
    ],
    dailyTips: [
      'Pisahkan tabungan otomatis tepat di hari gajian sebelum mengalokasikan anggaran untuk kuliner, belanja, atau acara berkumpul.',
      'Luangkan 10 menit tenang setiap pagi untuk memilih 2 tugas terpenting hari ini dan selesaikan sebelum membuka media sosial.',
      'Saat muncul gesekan dengan teman atau rekan kerja, beranikan diri membicarakannya secara jujur selama 10 menit agar masalah tuntas dari akarnya.',
      'Kerjakan tugas administratif yang membosankan sambil ditemani musik favorit atau bekerja berdampingan dengan rekan (body doubling).',
      'Pasang batas waktu istirahat malam yang konsisten agar energi sosial Anda yang tinggi tidak berujung pada kelelahan fisik.',
      'Hubungkan target jangka panjang Anda dengan papan visual nyata agar motivasi tetap terjaga meski hasilnya butuh proses bertahap.'
    ]
  }
};

/**
 * Helper to fetch a personality type with safe fallback
 */
export function getPersonalityType(code) {
  const cleanCode = (code || '').toUpperCase().trim();
  if (PERSONALITY_TYPES[cleanCode]) {
    return PERSONALITY_TYPES[cleanCode];
  }
  // Safe neutral fallback
  return {
    code: cleanCode || '----',
    name: `Tipe ${cleanCode || 'MBTI'}`,
    category: 'ANALYSTS',
    groupName: 'Eksplorasi Karakter',
    tagline: 'Setiap individu memiliki kombinasi preferensi unik yang berharga.',
    description: 'Hasil tes ini merefleksikan kecenderungan respon Anda terhadap pertanyaan yang diajukan. Tipe ini menunjukkan preferensi alami Anda dalam memperoleh energi, menyerap informasi, mengambil keputusan, dan berinteraksi dengan lingkungan sekitar.',
    overview: [
      'Hasil tes MBTI Anda memetakan preferensi bawaan Anda dalam 4 dimensi utama: cara Anda mengisi energi (E/I), cara Anda menyerap informasi (S/N), dasar pengambilan keputusan Anda (T/F), dan pola gaya hidup Anda (J/P).',
      'Ingatlah bahwa kepribadian bukanlah kotak yang membatasi kemampuan Anda, melainkan kompas untuk memahami kekuatan alami dan area yang masih bisa Anda kembangkan.'
    ],
    howOthersSeeYou: 'Orang di sekitar Anda menghargai keunikan cara pandang dan kontribusi nyata yang Anda bawa dalam pergaulan sehari-hari.',
    strengths: [
      'Memiliki perspektif tersendiri dalam memandang persoalan hidup',
      'Mampu beradaptasi sesuai dengan kebutuhan situasi dan pengalaman',
      'Memiliki potensi besar untuk terus berkembang di berbagai bidang'
    ],
    growthAreas: [
      'Menyadari titik buta dalam komunikasi dengan tipe preferensi yang berlawanan',
      'Menjaga keseimbangan antara refleksi batin dan tindakan nyata di dunia luar'
    ],
    communicationStyle: 'Menyesuaikan gaya penyampaian dengan lawan bicara serta konteks pembicaraan secara seimbang.',
    decisionMaking: 'Memadukan pertimbangan analisis logis dengan kepekaan terhadap nilai personal dan dampak bersama.',
    communicationExamples: [
      'Saat Diskusi: Mendengarkan konteks terlebih dahulu lalu menyesuaikan pendekatan fakta maupun empati.',
      'Menerima Masukan: Terbuka mengevaluasi saran yang jelas dan konstruktif untuk pengembangan diri.'
    ],
    workStyle: 'Fleksibel menyelaraskan kemandirian fokus dengan kolaborasi sesuai tuntutan target serta dinamika tim.',
    workEnvironmentExamples: [
      'Budaya Tim: Lingkungan yang saling menghargai perbedaan gaya kerja dan memiliki komunikasi terbuka.'
    ],
    careerPaths: ['Bidang profesional yang selaras dengan minat utama Anda'],
    careerExamples: [
      {
        role: 'Peran Lintas Fungsi sesuai Minat Utama',
        fit: 'Memanfaatkan fleksibilitas preferensi Anda untuk menjembatani berbagai kebutuhan kerja.'
      }
    ],
    dailyTips: [
      'Jadikan hasil ini sebagai sarana mengenal diri lebih dekat, bukan untuk memberi label kaku pada diri sendiri.',
      'Hargai perbedaan gaya komunikasi orang lain yang mungkin berseberangan dengan preferensi Anda.'
    ]
  };
}
