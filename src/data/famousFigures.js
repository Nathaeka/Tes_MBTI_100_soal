// Assisted-by: Antigravity:gemini-4-carbon (2026-12-11)
/**
 * Curated notable figures per MBTI type (6 per type, 96 total) with Wikipedia slugs for live portrait lookup,
 * bilingual roles, deeper archetype analysis, and concrete real-world examples.
 */
export const FAMOUS_FIGURES_BY_TYPE = {
  INTJ: [
    {
      name: 'Isaac Newton',
      wikiSlug: 'Isaac_Newton',
      era: '1643–1727',
      roleId: 'Fisikawan & Matematikawan Klasik',
      roleEn: 'Physicist & Mathematician',
      reasonId: 'Membangun arsitektur hukum gerak dan kalkulus melalui perenungan mandiri yang sangat sistematis. Ia tidak puas pada pengamatan permukaan dan selalu mencari hukum universal di balik fenomena alam.',
      reasonEn: 'Constructed the architecture of classical mechanics and calculus through solitary, deeply systematic thought. Never content with surface observations, he pursued unifying laws behind nature.',
      exampleId: 'Menyusun mahakarya Principia Mathematica yang menyatukan mekanika benda langit dan bumi dalam satu kerangka matematika presisi.',
      exampleEn: 'Authored Principia Mathematica, uniting celestial and terrestrial mechanics under one rigorous mathematical framework.'
    },
    {
      name: 'B. J. Habibie',
      wikiSlug: 'B._J._Habibie',
      era: '1936–2019',
      roleId: 'Insinyur Dirgantara & Presiden RI ke-3',
      roleEn: 'Aerospace Engineer & 3rd President of Indonesia',
      reasonId: 'Memadukan visi lompatan teknologi strategis jangka panjang dengan ketelitian perhitungan rekayasa struktural. Ia meyakini kemandirian bangsa harus dibangun lewat penguasaan sistem ilmu pengetahuan tinggi.',
      reasonEn: 'Combined long-range technological leapfrogging vision with exacting structural engineering precision. He believed national progress required mastering advanced engineering systems.',
      exampleId: 'Merumuskan teori perambatan retak pesawat (Faktor Habibie) dan memimpin perancangan pesawat komuter N250 Gatotkaca.',
      exampleEn: 'Formulated the aircraft crack-propagation method (Habibie Factor) and spearheaded the N250 turboprop aircraft program.'
    },
    {
      name: 'Marie Curie',
      wikiSlug: 'Marie_Curie',
      era: '1867–1934',
      roleId: 'Ilmuwan Pionir Radioaktivitas',
      roleEn: 'Pioneer Physicist & Chemist',
      reasonId: 'Mandiri, teguh pada pembuktian empiris, dan fokus penuh menuntaskan riset fundamental meski menghadapi keterbatasan fasilitas. Ia mengabaikan konvensi sosial masanya demi mengejar kebenaran ilmiah murni.',
      reasonEn: 'Fiercely independent, anchored in empirical proof, and relentless in pursuing foundational research despite scarce facilities. She ignored social conventions of her era to uncover scientific truth.',
      exampleId: 'Mengisolasi unsur polonium dan radium lewat bertahun-tahun pemurnian bijih secara metodis serta meraih dua Nobel di dua bidang sains berbeda.',
      exampleEn: 'Isolated polonium and radium through years of methodical ore refinement, earning Nobel Prizes in both Physics and Chemistry.'
    },
    {
      name: 'Nikola Tesla',
      wikiSlug: 'Nikola_Tesla',
      era: '1856–1943',
      roleId: 'Penemu & Insinyur Sistem Kelistrikan',
      roleEn: 'Inventor & Electrical Engineer',
      reasonId: 'Mampu memvisualisasikan cetak biru mesin secara utuh di dalam pikirannya sebelum menyentuh bengkel kerja. Visinya selalu melompat puluhan tahun melampaui zamannya dalam memetakan masa depan energi.',
      reasonEn: 'Visualized complete machine blueprints mentally before building physical prototypes. His strategic foresight projected global energy and wireless systems decades ahead of his era.',
      exampleId: 'Merancang sistem arus bolak-balik (AC) dan motor induksi yang menjadi tulang punggung jaringan transmisi listrik modern dunia.',
      exampleEn: 'Designed the alternating-current (AC) power system and induction motor that underpin modern electrical grids.'
    },
    {
      name: 'Ada Lovelace',
      wikiSlug: 'Ada_Lovelace',
      era: '1815–1852',
      roleId: 'Matematikawan & Pemrogram Komputer Pertama',
      roleEn: 'Mathematician & Early Computing Pioneer',
      reasonId: 'Melihat potensi konseptual jauh melampaui fungsi hitung mekanis biasa ketika mengamati mesin analitis Charles Babbage. Ia memetakan bagaimana simbol logika dapat dimanipulasi menjadi komputasi umum.',
      reasonEn: 'Saw conceptual possibilities far beyond basic arithmetic when examining Babbage’s Analytical Engine. She mapped how symbolic logic could execute general-purpose computation.',
      exampleId: 'Menulis algoritma terstruktur pertama untuk menghitung bilangan Bernoulli seabad sebelum komputer elektronik fisik diciptakan.',
      exampleEn: 'Published the first structured algorithm for computing Bernoulli numbers a century before electronic computers existed.'
    },
    {
      name: 'Christopher Nolan',
      wikiSlug: 'Christopher_Nolan',
      era: '1970–sekarang',
      roleId: 'Sutradara & Penulis Skenario Film',
      roleEn: 'Film Director & Screenwriter',
      reasonId: 'Merancang struktur cerita layaknya arsitektur berlapis yang menuntut presisi waktu, kausalitas, dan skala produksi nyata. Setiap elemen visual direncanakan dengan disiplin tinggi tanpa mengandalkan improvisasi acak.',
      reasonEn: 'Architects multi-layered narratives built around time, causality, and disciplined practical execution. Every production element follows a meticulous structural blueprint.',
      exampleId: 'Menggunakan diagram garis waktu geometris untuk menyusun alur berlapis dalam film Inception, Dunkirk, dan Oppenheimer.',
      exampleEn: 'Uses geometric timeline diagrams to engineer intricate non-linear narratives in films like Inception, Dunkirk, and Oppenheimer.'
    }
  ],
  INTP: [
    {
      name: 'Albert Einstein',
      wikiSlug: 'Albert_Einstein',
      era: '1879–1955',
      roleId: 'Fisikawan Teoretis (Relativitas)',
      roleEn: 'Theoretical Physicist (Relativity)',
      reasonId: 'Menggunakan eksperimen pikiran (thought experiment) untuk membongkar asumsi klasik tentang ruang, waktu, dan gravitasi. Rasa penasarannya yang santai namun radikal menolak menerima dogma fisika tanpa konsistensi logika.',
      reasonEn: 'Used imaginative thought experiments to dismantle classical assumptions about space, time, and gravity. His playful yet radical curiosity refused to accept dogma without logical harmony.',
      exampleId: 'Membayangkan bagaimana rasanya mengejar seberkas cahaya, yang melahirkan Teori Relativitas Khusus pada tahun 1905.',
      exampleEn: 'Imagined riding alongside a beam of light, leading directly to his 1905 Special Theory of Relativity.'
    },
    {
      name: 'Alan Turing',
      wikiSlug: 'Alan_Turing',
      era: '1912–1954',
      roleId: 'Bapak Ilmu Komputer & Kriptografer',
      roleEn: 'Computer Scientist & Cryptanalyst',
      reasonId: 'Menerjemahkan persoalan filosofis tentang batas penalaran matematika menjadi model mesin abstrak yang elegan. Ia bekerja paling cemerlang saat tenggelam memecahkan teka-teki logika yang dianggap mustahil.',
      reasonEn: 'Translated abstract mathematical questions of decidability into the formal model of universal computation. He thrived cracking logical puzzles others deemed unsolvable.',
      exampleId: 'Merumuskan konsep Mesin Turing universal dan merancang mesin elektromekanis Bombe untuk memecahkan sandi Enigma.',
      exampleEn: 'Formalized the Universal Turing Machine and co-designed the Bombe device to decipher Enigma-encrypted messages.'
    },
    {
      name: 'Charles Darwin',
      wikiSlug: 'Charles_Darwin',
      era: '1809–1882',
      roleId: 'Naturalis & Penggagas Teori Evolusi',
      roleEn: 'Naturalist & Evolutionary Biologist',
      reasonId: 'Mengamati anomali kecil pada spesies alam selama puluhan tahun dengan kejujuran intelektual murni sebelum mempublikasikan kesimpulannya. Ia terus menguji kelemahan teorinya sendiri secara cermat.',
      reasonEn: 'Cataloged subtle biological patterns over decades with quiet intellectual rigor before publishing. He systematically tested counterarguments against his own hypothesis.',
      exampleId: 'Menghubungkan variasi paruh burung finch Kepulauan Galápagos menjadi kerangka seleksi alam dalam On the Origin of Species.',
      exampleEn: 'Connected Galápagos finch variations into the unifying framework of natural selection in On the Origin of Species.'
    },
    {
      name: 'René Descartes',
      wikiSlug: 'René_Descartes',
      era: '1596–1650',
      roleId: 'Filsuf Rasionalis & Matematikawan',
      roleEn: 'Philosopher & Mathematician',
      reasonId: 'Meragukan seluruh asumsi yang diwariskan secara metodis untuk membangun kembali pengetahuan dari prinsip pertama yang tak terbantahkan. Ia juga menyatukan dua cabang matematika yang sebelumnya terpisah.',
      reasonEn: 'Subjected every inherited belief to methodical doubt in order to rebuild knowledge from indisputable first principles. He bridged previously separate domains of mathematics.',
      exampleId: 'Menciptakan sistem koordinat Kartesius yang menghubungkan aljabar dengan geometri ruang serta adagium "Cogito, ergo sum".',
      exampleEn: 'Invented Cartesian coordinates linking algebra with geometry alongside his foundational "Cogito, ergo sum" inquiry.'
    },
    {
      name: 'Hannah Arendt',
      wikiSlug: 'Hannah_Arendt',
      era: '1906–1975',
      roleId: 'Filsuf Politik & Teoretikus Sosial',
      roleEn: 'Political Theorist & Philosopher',
      reasonId: 'Menolak label ideologi siap pakai dan membedah fenomena kekuasaan secara independen meskipun kesimpulannya memicu kontroversi luas. Baginya, tindakan berpikir kritis adalah benteng moral manusia.',
      reasonEn: 'Rejected pre-packaged ideological labels to dissect power structures with fiercely independent analysis. To her, active critical thinking was essential to human responsibility.',
      exampleId: 'Menulis analisis mendalam The Origins of Totalitarianism yang memetakan mekanisme psikologis dan struktural rezim totaliter.',
      exampleEn: 'Authored The Origins of Totalitarianism, dissecting the structural and psychological mechanics of authoritarian systems.'
    },
    {
      name: 'Larry Page',
      wikiSlug: 'Larry_Page',
      era: '1973–sekarang',
      roleId: 'Ilmuwan Komputer & Co-Founder Google',
      roleEn: 'Computer Scientist & Google Co-Founder',
      reasonId: 'Berangkat dari pertanyaan konseptual murni tentang cara memetakan struktur tautan seluruh web layaknya kutipan jurnal akademik. Ia selalu mendorong pemikiran first-principles berskala 10x lipat.',
      reasonEn: 'Approached web search as a pure graph-theory problem modeling links like academic citations. He consistently championed first-principles "10x thinking" over incremental tweaks.',
      exampleId: 'Merancang algoritma PageRank dari proyek riset doktoral Stanford yang merevolusi pencarian informasi global.',
      exampleEn: 'Developed the PageRank citation-ranking algorithm during Stanford doctoral research, transforming global information retrieval.'
    }
  ],
  ENTJ: [
    {
      name: 'Steve Jobs',
      wikiSlug: 'Steve_Jobs',
      era: '1955–2011',
      roleId: 'Co-Founder Apple & Visioner Produk',
      roleEn: 'Apple Co-Founder & Product Visionary',
      reasonId: 'Tegas menentukan arah ekosistem produk, memangkas lini yang tidak fokus, dan menuntut standar eksekusi tanpa kompromi. Ia memadukan visi pasar jangka panjang dengan kemampuan menggerakkan talenta terbaik.',
      reasonEn: 'Set bold product direction decisively, cut unfocused product lines, and demanded uncompromising execution. He paired market foresight with intense talent mobilization.',
      exampleId: 'Memangkas puluhan produk Apple menjadi matriks 4 kuadran sederhana pada 1997 sebelum meluncurkan iMac, iPod, dan iPhone.',
      exampleEn: 'Slashed Apple’s sprawling 1997 catalog down to a clean four-quadrant product grid, paving the way for iMac, iPod, and iPhone.'
    },
    {
      name: 'Margaret Thatcher',
      wikiSlug: 'Margaret_Thatcher',
      era: '1925–2013',
      roleId: 'Perdana Menteri Inggris (1979–1990)',
      roleEn: 'Prime Minister of the UK (1979–1990)',
      reasonId: 'Memimpin dengan politik keyakinan (conviction politics) yang tegas, terstruktur, dan pantang mundur menghadapi tekanan oposisi. Ia lebih memilih kejelasan arah strategis daripada kompromi setengah hati.',
      reasonEn: 'Governed through resolute conviction politics, structural decisiveness, and refusal to flinch under intense pressure. She favored strategic clarity over consensus drift.',
      exampleId: 'Merombak struktur ekonomi dan regulasi industri Inggris secara menyeluruh sepanjang tiga periode pemerintahan berturut-turut.',
      exampleEn: 'Drove sweeping structural deregulation and fiscal overhaul across three consecutive terms as Prime Minister.'
    },
    {
      name: 'Julius Caesar',
      wikiSlug: 'Julius_Caesar',
      era: '100–44 SM',
      roleId: 'Negarawan & Jenderal Romawi',
      roleEn: 'Roman Statesman & General',
      reasonId: 'Menggabungkan kecepatan manuver strategis di medan krisis dengan reformasi tata kelola administrasi berskala kekaisaran. Ia piawai mengomunikasikan visinya secara lugas untuk menjaga loyalitas pasukan.',
      reasonEn: 'Combined rapid strategic maneuver in high-stakes campaigns with sweeping administrative standardization. He communicated decisively to rally legions behind bold objectives.',
      exampleId: 'Menstandarkan sistem Kalender Julian serta menuliskan laporan strategi kampanye militer Commentarii de Bello Gallico secara ringkas.',
      exampleEn: 'Instituted the standardized Julian calendar and chronicled strategic campaigns in crisp prose in Commentarii de Bello Gallico.'
    },
    {
      name: 'Franklin D. Roosevelt',
      wikiSlug: 'Franklin_D._Roosevelt',
      era: '1882–1945',
      roleId: 'Presiden AS ke-32',
      roleEn: '32nd President of the United States',
      reasonId: 'Mengambil kendali eksekutif berskala besar di tengah krisis ekonomi terdalam dan perang dunia dengan arah kebijakan yang berani. Ia mahir membangun institusi baru untuk mengeksekusi pemulihan nasional.',
      reasonEn: 'Seized decisive executive command amid the Great Depression and World War II with bold structural initiatives. He built large-scale institutions to execute national recovery.',
      exampleId: 'Meluncurkan paket reformasi New Deal dalam 100 hari pertama masa jabatannya untuk memulihkan perbankan dan lapangan kerja.',
      exampleEn: 'Launched sweeping New Deal institutional reforms within his first 100 days in office to stabilize banking and employment.'
    },
    {
      name: 'Indira Gandhi',
      wikiSlug: 'Indira_Gandhi',
      era: '1917–1984',
      roleId: 'Perdana Menteri India',
      roleEn: 'Prime Minister of India',
      reasonId: 'Dikenal atas ketegasan komando sentral, keberanian mengambil keputusan geopolitik berisiko tinggi, dan fokus pada kemandirian strategis nasional.',
      reasonEn: 'Known for commanding executive authority, calculated geopolitical boldness, and relentless focus on national strategic self-reliance.',
      exampleId: 'Mengakselerasi program Revolusi Hijau yang mengubah India dari ketergantungan pangan menjadi swasembada gandum dan beras.',
      exampleEn: 'Accelerated India’s Green Revolution agricultural modernization, transforming chronic grain shortages into national food self-sufficiency.'
    },
    {
      name: 'Satya Nadella',
      wikiSlug: 'Satya_Nadella',
      era: '1967–sekarang',
      roleId: 'CEO Microsoft',
      roleEn: 'CEO of Microsoft',
      reasonId: 'Merombak arah strategis raksasa teknologi menuju komputasi awan dan kecerdasan buatan lewat eksekusi alokasi modal yang sangat disiplin serta penyelarasan budaya skala global.',
      reasonEn: 'Repositioned a global technology giant around cloud infrastructure and AI through decisive capital allocation and enterprise-wide strategic alignment.',
      exampleId: 'Memimpin pergeseran arsitektur bisnis Microsoft ke ekosistem Azure dan kemitraan AI berskala global sejak 2014.',
      exampleEn: 'Spearheaded Microsoft’s strategic pivot toward Azure cloud architecture and enterprise AI platforms starting in 2014.'
    }
  ],
  ENTP: [
    {
      name: 'Leonardo da Vinci',
      wikiSlug: 'Leonardo_da_Vinci',
      era: '1452–1519',
      roleId: 'Polimatik, Pelukis & Penemu Renaisans',
      roleEn: 'Renaissance Polymath & Inventor',
      reasonId: 'Melompat bebas melintasi lukisan, anatomi, optik, hidraulika, hingga mesin terbang karena rasa penasaran yang tak mengenal sekat disiplin. Ribuan halaman buku catatannya penuh eksperimen lintas bidang.',
      reasonEn: 'Leapt effortlessly across painting, anatomy, optics, hydraulics, and flight out of boundless interdisciplinary curiosity. Thousands of notebook pages overflow with inventive prototypes.',
      exampleId: 'Mengisi buku kodeks dengan sketsa prototipe helikopter udara (aerial screw), jembatan putar, sekaligus studi anatomi presisi.',
      exampleEn: 'Filled codices with designs for an aerial screw, swinging bridges, hydraulic pumps, and pioneering anatomical drawings.'
    },
    {
      name: 'Richard Feynman',
      wikiSlug: 'Richard_Feynman',
      era: '1918–1988',
      roleId: 'Fisikawan Kuantum & Komunikator Sains',
      roleEn: 'Quantum Physicist & Educator',
      reasonId: 'Gemar menantang kemapanan akademik dengan humor jenaka dan membongkar kerumitan fisika lewat visualisasi segar yang tak terpikirkan ilmuwan lain.',
      reasonEn: 'Loved challenging stuffy orthodoxy with playful wit while reframing formidable physics equations through intuitive visual breakthroughs.',
      exampleId: 'Menciptakan Diagram Feynman untuk menyederhanakan interaksi partikel kuantum serta mendemonstrasikan penyebab tragedi Challenger dengan segelas air es.',
      exampleEn: 'Invented Feynman Diagrams to simplify quantum interactions and famously demonstrated the Challenger O-ring flaw live using ice water.'
    },
    {
      name: 'Socrates',
      wikiSlug: 'Socrates',
      era: '470–399 SM',
      roleId: 'Filsuf Yunani Klasik',
      roleEn: 'Classical Greek Philosopher',
      reasonId: 'Menghidupkan diskusi ruang publik Athena dengan melontarkan pertanyaan balik yang menguji kontradiksi argumen lawan bicara secara tajam namun membuka wawasan.',
      reasonEn: 'Turned Athenian public squares into living laboratories of inquiry by probing contradictions in conventional wisdom through relentless dialogue.',
      exampleId: 'Melahirkan Metode Sokratik—menggali kebenaran dengan menguji hipotesis lewat rangkaian pertanyaan kritis beruntun.',
      exampleEn: 'Pioneered the Socratic Method, uncovering truth by stress-testing assumptions through iterative dialectical questioning.'
    },
    {
      name: 'Benjamin Franklin',
      wikiSlug: 'Benjamin_Franklin',
      era: '1706–1790',
      roleId: 'Penemu, Diplomat, Penulis & Negarawan',
      roleEn: 'Polymath, Inventor, Diplomat & Founding Father',
      reasonId: 'Memadukan kecerdikan bernegosiasi, satire jurnalistik yang jenaka, kewirausahaan percetakan, dan eksperimen sains dalam satu kehidupan yang penuh eksplorasi.',
      reasonEn: 'Blended witty journalistic satire, diplomatic charm, civic entrepreneurship, and scientific experimentation across one endlessly inventive career.',
      exampleId: 'Menemukan penangkal petir dan kacamata bifokal sembari merintis perpustakaan peminjaman publik pertama serta diplomasi di Prancis.',
      exampleEn: 'Invented the lightning rod and bifocals while founding America’s first subscription library and negotiating critical alliances in Paris.'
    },
    {
      name: 'Thomas Edison',
      wikiSlug: 'Thomas_Edison',
      era: '1847–1931',
      roleId: 'Penemu & Pelopor Laboratorium Inovasi',
      roleEn: 'Inventor & Industrial Research Pioneer',
      reasonId: 'Memandang ratusan kegagalan prototipe sebagai proses eliminasi kreatif yang menyenangkan dan membangun pabrik ide kolaboratif pertama di dunia.',
      reasonEn: 'Treated hundreds of failed prototypes as energizing data points and built the world’s first cross-disciplinary "invention factory."',
      exampleId: 'Mendirikan laboratorium Menlo Park yang melahirkan fonograf, lampu pijar komersial praktis, dan lebih dari seribu paten.',
      exampleEn: 'Built the Menlo Park research lab, producing the phonograph, practical incandescent lighting, and over a thousand patents.'
    },
    {
      name: 'Tan Malaka',
      wikiSlug: 'Tan_Malaka',
      era: '1897–1949',
      roleId: 'Filsuf, Pemikir Kemerdekaan & Pahlawan Nasional RI',
      roleEn: 'Indonesian Philosopher & Independence Thinker',
      reasonId: 'Pemikir dialektis yang gemar menantang dogmatisme pemikiran zamannya dan merumuskan konsep republik jauh sebelum kemerdekaan diproklamasikan.',
      reasonEn: 'A dialectical thinker who challenged entrenched colonial and ideological dogmas while conceptualizing an independent republic decades ahead.',
      exampleId: 'Menulis risalah Naar de Republiek Indonesia (1925) serta karya sintesis filsafat logika-empiris Madilog.',
      exampleEn: 'Authored Naar de Republiek Indonesia (1925) envisioning Indonesian statehood and the philosophical synthesis Madilog.'
    }
  ],
  INFJ: [
    {
      name: 'Nelson Mandela',
      wikiSlug: 'Nelson_Mandela',
      era: '1918–2013',
      roleId: 'Tokoh Rekonsiliasi & Presiden Afrika Selatan',
      roleEn: 'Anti-Apartheid Leader & President of South Africa',
      reasonId: 'Memegang visi kemanusiaan dan pengampunan strategis selama 27 tahun masa tahanan tanpa kehilangan kompas moralnya. Ia memahami bahwa perdamaian sejati menuntut penyembuhan batin bangsa.',
      reasonEn: 'Held fast to a moral vision of human dignity and reconciliation across 27 years of imprisonment. He understood lasting peace required healing psychological divides, not vengeance.',
      exampleId: 'Membentuk Komisi Kebenaran dan Rekonsiliasi serta merangkul simbol olahraga nasional untuk menyatukan warga pasca-apartheid.',
      exampleEn: 'Championed the Truth and Reconciliation Commission and used national sport to bridge deep post-apartheid divisions.'
    },
    {
      name: 'R. A. Kartini',
      wikiSlug: 'Kartini',
      era: '1879–1904',
      roleId: 'Pelopor Pendidikan Perempuan & Pahlawan Nasional RI',
      roleEn: 'Indonesian Women’s Education Pioneer',
      reasonId: 'Mengolah perenungan sunyi di masa pingitan menjadi visi tajam tentang kemuliaan budi dan kesetaraan akses ilmu pengetahuan bagi sesama.',
      reasonEn: 'Transformed quiet solitude during seclusion into piercing moral reflections on human dignity, empathy, and educational access for women.',
      exampleId: 'Menuangkan gagasan kemajuan sosial dalam korespondensi mendalam Habis Gelap Terbitlah Terang dan mendirikan sekolah bagi gadis pribumi.',
      exampleEn: 'Wrote transformative philosophical letters compiled in Out of Dark Comes Light and opened a school for girls in Rembang.'
    },
    {
      name: 'Carl Jung',
      wikiSlug: 'Carl_Jung',
      era: '1875–1961',
      roleId: 'Psikiater & Penggagas Psikologi Analitik',
      roleEn: 'Psychiatrist & Founder of Analytical Psychology',
      reasonId: 'Menyelami simbol, mimpi, dan lapisan terdalam psike manusia untuk membantu individu menemukan keutuhan diri (individuasi). Pemikirannya menjadi fondasi tipologi kepribadian modern.',
      reasonEn: 'Explored archetypes, symbolism, and the deep unconscious to guide human individuation. His cognitive framework laid the foundation for modern personality typology.',
      exampleId: 'Menerbitkan karya Psychological Types (1921) yang memperkenalkan konsep sikap introvert-ekstrovert dan fungsi kognitif.',
      exampleEn: 'Published Psychological Types (1921), introducing introversion, extraversion, and the four core cognitive functions.'
    },
    {
      name: 'Mahatma Gandhi',
      wikiSlug: 'Mahatma_Gandhi',
      era: '1869–1948',
      roleId: 'Pemimpin Kemerdekaan India & Penggagas Ahimsa',
      roleEn: 'Indian Independence Leader & Nonviolence Advocate',
      reasonId: 'Memiliki keteguhan batin sunyi yang tak tergoyahkan dalam menyelaraskan tindakan politik dengan kemurnian prinsip moral nir-kekerasan.',
      reasonEn: 'Demonstrated quiet, unyielding inner resolve by aligning mass civic action strictly with ethical nonviolence (Satyagraha).',
      exampleId: 'Memimpin Pawai Garam sejauh 386 km secara damai sebagai simbol perlawanan moral terhadap ketidakadilan monopoli kolonial.',
      exampleEn: 'Led the peaceful 240-mile Salt March as a resonant moral protest against colonial monopoly laws.'
    },
    {
      name: 'Jane Goodall',
      wikiSlug: 'Jane_Goodall',
      era: '1934–sekarang',
      roleId: 'Primatolog & Duta Konservasi Alam PBB',
      roleEn: 'Primatologist & Conservation Advocate',
      reasonId: 'Mengandalkan kesabaran hening, empati mendalam terhadap makhluk hidup, dan dedikasi puluhan tahun untuk mengubah cara pandang dunia terhadap hubungan manusia dan alam.',
      reasonEn: 'Relied on quiet patience, deep empathy toward living beings, and lifelong mission dedication to transform humanity’s view of the natural world.',
      exampleId: 'Tinggal dalam keheningan hutan Gombe untuk mengamati ikatan emosional dan penggunaan alat pada simpanse liar serta merintis gerakan Roots & Shoots.',
      exampleEn: 'Spent decades quietly observing chimpanzee social bonds and tool use in Gombe before founding the global Roots & Shoots youth movement.'
    },
    {
      name: 'Fyodor Dostoevsky',
      wikiSlug: 'Fyodor_Dostoevsky',
      era: '1821–1881',
      roleId: 'Novelis & Pemikir Eksistensial Rusia',
      roleEn: 'Russian Novelist & Moral Essayist',
      reasonId: 'Memiliki intuisi psikologis luar biasa tajam dalam membedah pergulatan nurani, rasa bersalah, dan penebusan batin manusia lewat karakter sastra.',
      reasonEn: 'Possessed uncanny psychological intuition for probing human conscience, moral struggle, and spiritual redemption through literature.',
      exampleId: 'Menulis Crime and Punishment dan The Brothers Karamazov yang membedah konflik batin manusia ratusan halaman sebelum psikologi modern berkembang.',
      exampleEn: 'Wrote Crime and Punishment and The Brothers Karamazov, mapping intricate inner moral psychology.'
    }
  ],
  INFP: [
    {
      name: 'J. R. R. Tolkien',
      wikiSlug: 'J._R._R._Tolkien',
      era: '1892–1973',
      roleId: 'Penulis "The Lord of the Rings" & Filolog',
      roleEn: 'Author of The Lord of the Rings & Philologist',
      reasonId: 'Menciptakan semesta mitologi yang sangat kaya bahasa dan nilai moral, tempat tokoh kecil yang berhati tulus mampu mengalahkan kekuasaan yang korup.',
      reasonEn: 'Built a vast mythological world with original languages where humble sincerity and fellowship triumph over corrupting power.',
      exampleId: 'Menghabiskan puluhan tahun merangkai bahasa Elvish, peta, dan kisah kepahlawanan sederhana kaum Hobbit di Middle-earth.',
      exampleEn: 'Spent decades crafting Elvish languages, lore, and the quiet moral heroism of Middle-earth.'
    },
    {
      name: 'William Shakespeare',
      wikiSlug: 'William_Shakespeare',
      era: '1564–1616',
      roleId: 'Dramawan & Penyair Inggris',
      roleEn: 'English Playwright & Poet',
      reasonId: 'Menangkap seluruh spektrum kerapuhan hati, cinta, kesetiaan, dan tragedi batin manusia lewat metafora puitis yang abadi lintas abad.',
      reasonEn: 'Captured the full emotional spectrum of love, longing, conscience, and human vulnerability in timeless poetic metaphor.',
      exampleId: 'Melahirkan monolog reflektif mendalam tentang eksistensi manusia dalam naskah Hamlet, Macbeth, dan ratusan soneta.',
      exampleEn: 'Crafted deeply introspective soliloquies on human existence across Hamlet, King Lear, and 154 sonnets.'
    },
    {
      name: 'Vincent van Gogh',
      wikiSlug: 'Vincent_van_Gogh',
      era: '1853–1890',
      roleId: 'Pelukis Pasca-Impresionis Belanda',
      roleEn: 'Dutch Post-Impressionist Painter',
      reasonId: 'Menolak melukis sekadar meniru bentuk luar yang kaku; ia menumpahkan kejujuran gejolak perasaan dan empatinya pada rakyat kecil ke setiap sapuan kuas.',
      reasonEn: 'Refused to paint sterile external imitation, pouring raw inner emotion and tenderness for ordinary people into vibrant brushwork.',
      exampleId: 'Melukis The Starry Night serta menuliskan ratusan surat penuh refleksi puitis tentang seni dan kemanusiaan kepada adiknya, Theo.',
      exampleEn: 'Painted The Starry Night and wrote hundreds of soulful letters reflecting on art, nature, and humanity to his brother Theo.'
    },
    {
      name: 'Hayao Miyazaki',
      wikiSlug: 'Hayao_Miyazaki',
      era: '1941–sekarang',
      roleId: 'Sutradara Animasi & Co-Founder Studio Ghibli',
      roleEn: 'Animation Director & Studio Ghibli Co-Founder',
      reasonId: 'Merawat keajaiban masa kecil, kecintaan pada kelestarian alam, dan pesan perdamaian lewat animasi gambar tangan yang menolak sinisme modern.',
      reasonEn: 'Preserves childlike wonder, ecological reverence, and quiet pacifism through hand-drawn worlds without clear-cut villains.',
      exampleId: 'Menggambar ribuan papan cerita dengan tangan sendiri untuk menciptakan dunia penuh empati dalam Spirited Away dan My Neighbor Totoro.',
      exampleEn: 'Personally hand-draws thousands of storyboards to imbue Spirited Away and My Neighbor Totoro with emotional sincerity.'
    },
    {
      name: 'Chairil Anwar',
      wikiSlug: 'Chairil_Anwar',
      era: '1922–1949',
      roleId: 'Penyair Pelopor Angkatan 45 Indonesia',
      roleEn: 'Pioneering Indonesian Modern Poet',
      reasonId: 'Menjunjung tinggi keaslian suara batin, kebebasan jiwa individu, dan keberanian merombak gaya puisi lama yang kaku menjadi ungkapan yang jujur menyala.',
      reasonEn: 'Championed fierce personal authenticity and inner freedom, breaking rigid classical verse forms in favor of raw emotional truth.',
      exampleId: 'Melahirkan sajak ikonik "Aku" dan "Karawang-Bekasi" yang merevolusi bahasa puisi modern Indonesia.',
      exampleEn: 'Wrote iconic poems such as "Aku" and "Karawang-Bekasi" that revolutionized modern Indonesian poetic expression.'
    },
    {
      name: 'Princess Diana',
      wikiSlug: 'Diana,_Princess_of_Wales',
      era: '1961–1997',
      roleId: 'Aktivis Kemanusiaan & Putri Wales',
      roleEn: 'Humanitarian & Princess of Wales',
      reasonId: 'Menembus kekakuan protokol kerajaan dengan kehangatan hati yang tulus untuk memeluk kelompok masyarakat yang paling terpinggirkan dan distigma.',
      reasonEn: 'Stepped past stiff royal protocol with genuine emotional vulnerability to comfort stigmatized and forgotten patients personally.',
      exampleId: 'Menggenggam tangan pasien HIV/AIDS tanpa sarung tangan pada tahun 1987 yang mengubah stigma empati publik dunia.',
      exampleEn: 'Shook hands openly without gloves with HIV/AIDS patients in 1987, transforming global public compassion and stigma.'
    }
  ],
  ENFJ: [
    {
      name: 'Barack Obama',
      wikiSlug: 'Barack_Obama',
      era: '1961–sekarang',
      roleId: 'Presiden AS ke-44 & Penggerak Komunitas',
      roleEn: '44th President of the United States',
      reasonId: 'Mengawali kiprahnya sebagai pengorganisasi komunitas yang mendengarkan aspirasi warga akar rumput, lalu menyatukan kelompok beragam lewat narasi harapan bersama.',
      reasonEn: 'Began as a grassroots community organizer listening to local struggles before rallying broad coalitions through inclusive storytelling.',
      exampleId: 'Membangun gerakan partisipasi warga berbasis komunitas dan pidato-pidato rekonsiliasi yang menekankan empati lintas latar belakang.',
      exampleEn: 'Built volunteer-led civic coalitions and delivered unifying speeches grounded in shared civic empathy.'
    },
    {
      name: 'Oprah Winfrey',
      wikiSlug: 'Oprah_Winfrey',
      era: '1954–sekarang',
      roleId: 'Eksekutif Media, Pembawa Acara & Filantropis',
      roleEn: 'Media Executive, Host & Philanthropist',
      reasonId: 'Memiliki karisma hangat untuk membuat narasumber maupun jutaan penonton merasa dipahami, sembari mengarahkan percakapan menuju pertumbuhan diri dan pendidikan.',
      reasonEn: 'Creates immediate relational warmth that helps guests and audiences open up honestly while championing personal growth and literacy.',
      exampleId: 'Mengubah format talk show menjadi ruang refleksi empati serta mendirikan akademi kepemimpinan pendidikan bagi siswi di Afrika Selatan.',
      exampleEn: 'Reshaped daytime television around empathetic dialogue and founded a leadership academy for girls in South Africa.'
    },
    {
      name: 'Martin Luther King Jr.',
      wikiSlug: 'Martin_Luther_King_Jr.',
      era: '1929–1968',
      roleId: 'Pemimpin Gerakan Hak Sipil Amerika',
      roleEn: 'Civil Rights Leader & Orator',
      reasonId: 'Menggerakkan hati jutaan orang menuju keadilan kesetaraan lewat orasi yang menggugah nurani, pengorganisasian komunitas yang disiplin, dan visi persaudaraan.',
      reasonEn: 'Mobilized millions toward civil justice by uniting disciplined community organization with deeply inspiring moral oratory.',
      exampleId: 'Menyampaikan pidato "I Have a Dream" di Lincoln Memorial yang merangkul seluruh warga dalam visi kesetaraan bermartabat.',
      exampleEn: 'Delivered the "I Have a Dream" address, uniting a mass movement around shared moral dignity.'
    },
    {
      name: 'Ki Hadjar Dewantara',
      wikiSlug: 'Ki_Hadjar_Dewantara',
      era: '1889–1959',
      roleId: 'Bapak Pendidikan Nasional Indonesia',
      roleEn: 'Father of Indonesian National Education',
      reasonId: 'Meyakini pendidikan bukan paksaan, melainkan proses menuntun tumbuhnya kodrat terbaik setiap anak dengan keteladanan, dorongan semangat, dan kasih pengayom.',
      reasonEn: 'Viewed education as nurturing every learner’s innate potential through example, encouragement, and compassionate mentorship.',
      exampleId: 'Mendirikan perguruan Taman Siswa (1922) dan merumuskan filosofi kepemimpinan "Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani".',
      exampleEn: 'Founded Taman Siswa schools in 1922 and coined Indonesia’s guiding educational motto "Tut Wuri Handayani" (supporting from behind).'
    },
    {
      name: 'Malala Yousafzai',
      wikiSlug: 'Malala_Yousafzai',
      era: '1997–sekarang',
      roleId: 'Aktivis Pendidikan & Peraih Nobel Perdamaian',
      roleEn: 'Education Activist & Nobel Peace Laureate',
      reasonId: 'Mengubah pengalaman sulit pribadinya menjadi advokasi global yang hangat, terorganisir, dan memberdayakan jutaan anak perempuan untuk bersekolah.',
      reasonEn: 'Channeled personal adversity into organized, compassionate global advocacy empowering girls’ right to learn.',
      exampleId: 'Mendirikan Malala Fund untuk mendanai program pendidikan lokal di berbagai wilayah konflik serta berpidato di Sidang PBB pada usia 16 tahun.',
      exampleEn: 'Co-founded the Malala Fund supporting grassroots girls’ schooling programs worldwide and addressed the UN at age sixteen.'
    },
    {
      name: 'Maya Angelou',
      wikiSlug: 'Maya_Angelou',
      era: '1928–2014',
      roleId: 'Penyair, Memoaris & Pengajar Hak Sipil',
      roleEn: 'Poet, Memoirist & Civil Rights Advocate',
      reasonId: 'Memancarkan kebijaksanaan pengayom yang mampu mengangkat martabat pendengarnya melalui tutur kata yang hangat, jujur, dan membangkitkan keberanian hidup.',
      reasonEn: 'Radiated mentoring wisdom that uplifted human dignity through resonant voice, candid memoir, and warm encouragement.',
      exampleId: 'Menulis memoar I Know Why the Caged Bird Sings yang menjadi sumber penguatan batin dan jembatan empati lintas generasi.',
      exampleEn: 'Authored I Know Why the Caged Bird Sings, offering enduring healing and empowerment across generations.'
    }
  ],
  ENFP: [
    {
      name: 'Robin Williams',
      wikiSlug: 'Robin_Williams',
      era: '1951–2014',
      roleId: 'Aktor & Komedian Improvisasi',
      roleEn: 'Actor & Improvisational Comedian',
      reasonId: 'Memiliki kecepatan asosiasi imajinasi bagai kilat di atas panggung yang berpadu erat dengan kelembutan empati mendalam saat memerankan sisi manusiawi kehidupan.',
      reasonEn: 'Combined lightning-fast improvisational association on stage with tender emotional depth in dramatic human roles.',
      exampleId: 'Berimprovisasi spontan menghidupkan karakter Genie di Aladdin sekaligus menyentuh hati penonton lewat peran guru di Dead Poets Society dan Good Will Hunting.',
      exampleEn: 'Improvised electric voice work as the Genie in Aladdin while delivering deeply heartfelt mentorship in Dead Poets Society and Good Will Hunting.'
    },
    {
      name: 'Walt Disney',
      wikiSlug: 'Walt_Disney',
      era: '1901–1966',
      roleId: 'Pionir Animasi & Pendiri Disney',
      roleEn: 'Animation Pioneer & Storyteller',
      reasonId: 'Selalu menolak berhenti pada kesuksesan lama dan terus melompat mengeksplorasi medium penceritaan baru demi menghidupkan imajinasi penuh keajaiban bagi keluarga.',
      reasonEn: 'Continuously leaped past safe successes to pioneer new storytelling media that turned boundless imagination into shared wonder.',
      exampleId: 'Mempertaruhkan studionya untuk memproduksi film animasi panjang berwarna pertama Snow White (1937) lalu merancang konsep taman imersif Disneyland.',
      exampleEn: 'Bet his studio on producing the first feature-length cel-animated film Snow White (1937) before inventing experiential theme-park storytelling.'
    },
    {
      name: 'Mark Twain',
      wikiSlug: 'Mark_Twain',
      era: '1835–1910',
      roleId: 'Novelis, Jurnalis & Humoris Amerika',
      roleEn: 'Novelist, Journalist & Humorist',
      reasonId: 'Menjelajahi berbagai profesi dan penjuru dunia dengan rasa ingin tahu petualang, lalu menuangkannya menjadi cerita jenaka yang membela kemanusiaan dari kemunafikan.',
      reasonEn: 'Roamed across careers and continents with adventurous curiosity, weaving warm humor that exposed social hypocrisy.',
      exampleId: 'Menulis kisah petualangan bebas Adventures of Huckleberry Finn yang memadukan humor rakyat dengan kritik tajam terhadap perbudakan.',
      exampleEn: 'Wrote Adventures of Huckleberry Finn, blending vivid vernacular adventure with pointed moral critique.'
    },
    {
      name: 'Oscar Wilde',
      wikiSlug: 'Oscar_Wilde',
      era: '1854–1900',
      roleId: 'Dramawan, Novelis & Esais Irlandia',
      roleEn: 'Playwright, Novelist & Wit',
      reasonId: 'Menghidupkan setiap ruangan dengan kecerdasan bahasa yang berkilau, spontanitas estetis, serta keberanian merayakan keunikan ekspresi individu.',
      reasonEn: 'Lit up every salon with sparkling verbal wit, playful paradox, and bold celebration of individual creative spirit.',
      exampleId: 'Menciptakan komedi sosial tajam The Importance of Being Earnest serta novel filosofis The Picture of Dorian Gray.',
      exampleEn: 'Authored the sparkling comic play The Importance of Being Earnest and the philosophical novel The Picture of Dorian Gray.'
    },
    {
      name: 'Salvador Dalí',
      wikiSlug: 'Salvador_Dalí',
      era: '1904–1989',
      roleId: 'Pelukis & Seniman Surealis Spanyol',
      roleEn: 'Spanish Surrealist Artist',
      reasonId: 'Membebaskan asosiasi mimpi dan imajinasi bawah sadar tanpa batas aturan konvensional, berkolaborasi melintasi lukisan, film, fotografi, hingga desain.',
      reasonEn: 'Unleashed wild dream-logic associations free from conventional restraint, collaborating across painting, cinema, photography, and design.',
      exampleId: 'Melukis jam meleleh ikonik dalam The Persistence of Memory serta berkolaborasi dalam sinema eksperimental dan desain visual populer.',
      exampleEn: 'Painted the iconic melting watches of The Persistence of Memory while experimenting boldly across film and industrial design.'
    },
    {
      name: 'Lin-Manuel Miranda',
      wikiSlug: 'Lin-Manuel_Miranda',
      era: '1980–sekarang',
      roleId: 'Komposer, Penulis Lirik & Aktor Teater',
      roleEn: 'Composer, Lyricist & Playwright',
      reasonId: 'Memancarkan antusiasme kolaboratif yang meluap dalam menggabungkan genre musik yang tak pernah disatukan sebelumnya menjadi cerita panggung yang merangkul semua kalangan.',
      reasonEn: 'Radiates infectious collaborative enthusiasm, fusing unexpected musical traditions into vibrant theatrical storytelling.',
      exampleId: 'Menyatukan musik hip-hop, R&B, dan teater Broadway untuk menghidupkan sejarah secara segar dalam musikal Hamilton.',
      exampleEn: 'Fused hip-hop, R&B, and Broadway show tunes to reimagine history in the landmark musical Hamilton.'
    }
  ],
  ISTJ: [
    {
      name: 'Mohammad Hatta',
      wikiSlug: 'Mohammad_Hatta',
      era: '1902–1980',
      roleId: 'Proklamator & Wakil Presiden RI ke-1',
      roleEn: 'Co-Proclaimer & 1st Vice President of Indonesia',
      reasonId: 'Teladan kedisiplinan waktu, ketelitian arsip ilmu pengetahuan, kesederhanaan hidup, dan integritas prinsip yang tidak pernah luntur oleh jabatan.',
      reasonEn: 'Embodied strict punctuality, scholarly precision, personal frugality, and incorruptible institutional integrity throughout public life.',
      exampleId: 'Merancang fondasi koperasi ekonomi kerakyatan Indonesia dengan tata kelola rapi serta merawat belasan ribu koleksi buku pribadinya secara terklasifikasi.',
      exampleEn: 'Architected Indonesia’s cooperative economic system with disciplined governance while maintaining a meticulously cataloged personal library.'
    },
    {
      name: 'George Washington',
      wikiSlug: 'George_Washington',
      era: '1732–1799',
      roleId: 'Presiden AS ke-1',
      roleEn: '1st President of the United States',
      reasonId: 'Memimpin lewat ketenangan di tengah krisis panjang, penghormatan mutlak terhadap aturan konstitusi, dan rasa tanggung jawab administratif yang kokoh.',
      reasonEn: 'Led through steady endurance in crisis, administrative thoroughness, and deep duty-bound restraint toward constitutional precedent.',
      exampleId: 'Melepaskan jabatan presiden secara sukarela setelah dua periode untuk menetapkan standar transisi kekuasaan demokratis yang tertib.',
      exampleEn: 'Voluntarily stepped down after two presidential terms, establishing the enduring precedent for orderly democratic transfer of power.'
    },
    {
      name: 'Warren Buffett',
      wikiSlug: 'Warren_Buffett',
      era: '1930–sekarang',
      roleId: 'Investor Nilai & CEO Berkshire Hathaway',
      roleEn: 'Value Investor & Berkshire Hathaway CEO',
      reasonId: 'Mengandalkan pemeriksaan laporan keuangan historis yang sangat teliti, kesabaran puluhan tahun, dan disiplin menolak spekulasi tren pasar sesaat.',
      reasonEn: 'Relies on exhaustive reading of historical financial statements, multi-decade patience, and strict refusal to chase speculative fads.',
      exampleId: 'Membaca ratusan halaman laporan tahunan perusahaan setiap hari di kantornya di Omaha sebelum memutuskan investasi jangka panjang.',
      exampleEn: 'Reads hundreds of pages of corporate filings daily in Omaha, compounding value steadily through disciplined fundamentals.'
    },
    {
      name: 'Angela Merkel',
      wikiSlug: 'Angela_Merkel',
      era: '1954–sekarang',
      roleId: 'Kanselir Jerman (2005–2021) & Ilmuwan Kimia Kuantum',
      roleEn: 'Chancellor of Germany (2005–2021) & Scientist',
      reasonId: 'Memerintah selama 16 tahun dengan pendekatan metodis selangkah demi selangkah berbasis fakta ilmiah, kehati-hatian fiskal, dan ketenangan tanpa retorika dramatis.',
      reasonEn: 'Governed across sixteen years through methodical, evidence-first analysis, fiscal prudence, and unflappable composure free of theatrics.',
      exampleId: 'Menavigasi krisis utang Zona Euro dan krisis global melalui perundingan berbasis rincian data teknis yang sabar dan konsisten.',
      exampleEn: 'Steered Europe through sovereign debt and global crises via painstaking, detail-anchored policy negotiation.'
    },
    {
      name: 'Sri Mulyani Indrawati',
      wikiSlug: 'Sri_Mulyani',
      era: '1962–sekarang',
      roleId: 'Ekonom, Menteri Keuangan RI & Mantan Direktur Pelaksana Bank Dunia',
      roleEn: 'Economist, Finance Minister & Former World Bank MD',
      reasonId: 'Menegakkan tata kelola anggaran berbasis data terukur, kehati-hatian makroekonomi, serta reformasi kepatuhan birokrasi secara konsisten.',
      reasonEn: 'Upholds data-anchored fiscal governance, macroeconomic prudence, and systematic institutional compliance reform.',
      exampleId: 'Memimpin reformasi birokrasi perpajakan dan menjaga kredibilitas disiplin fiskal APBN melewati berbagai guncangan ekonomi global.',
      exampleEn: 'Led comprehensive treasury and tax governance reforms while safeguarding fiscal discipline across major global economic shocks.'
    },
    {
      name: 'Jeff Bezos',
      wikiSlug: 'Jeff_Bezos',
      era: '1964–sekarang',
      roleId: 'Pendiri Amazon',
      roleEn: 'Founder of Amazon',
      reasonId: 'Membangun raksasa logistik dunia di atas obsesi terhadap metrik operasional terukur, efisiensi rantai pasok presisi, dan budaya dokumen tertulis terstruktur.',
      reasonEn: 'Built global fulfillment infrastructure on relentless operational metrics, supply-chain precision, and structured written memos.',
      exampleId: 'Menerapkan aturan memo naratif 6 halaman yang penuh data konkret untuk menggantikan presentasi slide dangkal di rapat eksekutif.',
      exampleEn: 'Replaced superficial slide presentations with rigorous six-page data-backed narrative memos in executive decision meetings.'
    }
  ],
  ISFJ: [
    {
      name: 'Mother Teresa',
      wikiSlug: 'Mother_Teresa',
      era: '1910–1997',
      roleId: 'Biarawati & Pekerja Kemanusiaan',
      roleEn: 'Catholic Nun & Humanitarian',
      reasonId: 'Mewujudkan kasih sayang bukan lewat pidato teoretis, melainkan lewat perawatan fisik sehari-hari yang tekun dan sabar bagi orang sakit serta terlantar.',
      reasonEn: 'Expressed compassion not through abstract theory, but through steady, hands-on daily care for the sick and destitute.',
      exampleId: 'Mendirikan Missionaries of Charity di Kalkuta yang merawat langsung ribuan pasien tak mampu dengan sentuhan personal penuh hormat.',
      exampleEn: 'Founded the Missionaries of Charity in Kolkata, providing direct bedside care and dignity to thousands in poverty.'
    },
    {
      name: 'Rosa Parks',
      wikiSlug: 'Rosa_Parks',
      era: '1913–2005',
      roleId: 'Aktivis Hak Sipil Amerika',
      roleEn: 'Civil Rights Activist',
      reasonId: 'Pribadi yang santun, tenang, dan tekun bekerja di balik layar komunitas, namun memiliki keberanian moral yang tak tergoyahkan saat martabat sesamanya diinjak.',
      reasonEn: 'Soft-spoken, dignified, and diligent behind the scenes, yet rock-solid in quiet courage when human dignity was violated.',
      exampleId: 'Menolak menyerahkan kursinya secara tenang di bus Montgomery tahun 1955 yang memicu gerakan boikot hak sipil bersejarah.',
      exampleEn: 'Calmly refused to surrender her segregated Montgomery bus seat in 1955, catalyzing the historic Civil Rights boycott.'
    },
    {
      name: 'Queen Elizabeth II',
      wikiSlug: 'Elizabeth_II',
      era: '1926–2022',
      roleId: 'Ratu Britania Raya (1952–2022)',
      roleEn: 'Queen of the United Kingdom (1952–2022)',
      reasonId: 'Menempatkan sumpah pengabdian publik, kesinambungan tradisi, dan ketenangan stabilitas di atas keinginan pribadi selama tujuh puluh tahun tanpa henti.',
      reasonEn: 'Placed lifelong public duty, institutional continuity, and calm steadiness above personal preference across seven decades.',
      exampleId: 'Menjalankan ratusan agenda pelayanan publik dan pembacaan dokumen kenegaraan setiap tahun secara disiplin hingga usia 96 tahun.',
      exampleEn: 'Maintained daily dispatch-box reviews and hundreds of civic engagements annually with unwavering constancy until age 96.'
    },
    {
      name: 'Florence Nightingale',
      wikiSlug: 'Florence_Nightingale',
      era: '1820–1910',
      roleId: 'Pelopor Keperawatan Modern & Statistik Kesehatan',
      roleEn: 'Founder of Modern Nursing & Medical Statistician',
      reasonId: 'Memadukan empati merawat prajurit terluka di malam hari dengan ketelitian luar biasa dalam menata kebersihan bangsal dan pencatatan data rumah sakit.',
      reasonEn: 'Combined tender nighttime bedside care for wounded soldiers with meticulous ward sanitation and hospital record-keeping.',
      exampleId: 'Menurunkan angka kematian rumah sakit militer secara drastis lewat standar sanitasi ketat dan diagram statistik kesehatan pionir.',
      exampleEn: 'Slashed military hospital mortality rates through strict hygiene protocols and pioneering polar-area medical charts.'
    },
    {
      name: 'Jimmy Carter',
      wikiSlug: 'Jimmy_Carter',
      era: '1924–2024',
      roleId: 'Presiden AS ke-39 & Pekerja Kemanusiaan',
      roleEn: '39th US President & Humanitarian',
      reasonId: 'Rendah hati, setia pada pelayanan masyarakat akar rumput, dan terus turun tangan secara fisik membantu sesama puluhan tahun setelah masa jabatannya usai.',
      reasonEn: 'Humble, devoted to grassroots service, and hands-on in caring for neighbors decades after leaving high office.',
      exampleId: 'Turun langsung memegang palu membangun rumah warga bersama Habitat for Humanity hingga usia 90-an dan memberantas penyakit cacing Guinea.',
      exampleEn: 'Personally built homes alongside Habitat for Humanity volunteers into his nineties and led global Guinea-worm disease eradication.'
    },
    {
      name: 'Fatmawati',
      wikiSlug: 'Fatmawati',
      era: '1923–1980',
      roleId: 'Ibu Negara RI Pertama & Pahlawan Nasional',
      roleEn: 'First Lady of Indonesia & National Hero',
      reasonId: 'Menopang perjuangan kemerdekaan dengan ketelatenan nyata, keteduhan hati, dan pengabdian tulus di saat situasi keamanan penuh tekanan.',
      reasonEn: 'Supported Indonesia’s independence struggle through quiet constancy, practical devotion, and calm composure under pressure.',
      exampleId: 'Menjahit Sang Saka Merah Putih dengan tangan sendiri menggunakan mesin jahit engkol menjelang detik-detik Proklamasi 17 Agustus 1945.',
      exampleEn: 'Hand-sewed the original red-and-white national flag ahead of Indonesia’s August 17, 1945 Proclamation of Independence.'
    }
  ],
  ESTJ: [
    {
      name: 'Henry Ford',
      wikiSlug: 'Henry_Ford',
      era: '1863–1947',
      roleId: 'Industrialis & Pendiri Ford Motor Company',
      roleEn: 'Industrialist & Founder of Ford Motor Company',
      reasonId: 'Terobsesi menata alur kerja pabrik yang terstandar, memangkas waktu terbuang, dan mengubah barang mewah rumit menjadi produk terjangkau lewat sistem yang rapi.',
      reasonEn: 'Obsessed with standardizing factory workflows, eliminating wasted motion, and scaling practical manufacturing reliably.',
      exampleId: 'Memperkenalkan lini perakitan bergerak (moving assembly line) yang memangkas waktu produksi mobil Model T dari 12 jam menjadi 93 menit.',
      exampleEn: 'Pioneered the moving assembly line, cutting Model T chassis assembly time from over twelve hours down to 93 minutes.'
    },
    {
      name: 'Sonia Sotomayor',
      wikiSlug: 'Sonia_Sotomayor',
      era: '1954–sekarang',
      roleId: 'Hakim Agung Amerika Serikat',
      roleEn: 'Associate Justice of the US Supreme Court',
      reasonId: 'Mengandalkan persiapan dokumen fakta yang sangat disiplin, pertanyaan hukum yang lugas tanpa basa-basi, dan rasa tanggung jawab kuat pada keadilan institusional.',
      reasonEn: 'Brings exhaustive factual preparation, direct courtroom questioning, and steadfast commitment to institutional accountability.',
      exampleId: 'Dikenal atas ketajaman membedah rincian prosedur hukum nyata di persidangan Mahkamah Agung serta pembinaan pendidikan kewarganegaraan.',
      exampleEn: 'Renowned for rigorous procedural command during oral arguments and active civic-education mentorship.'
    },
    {
      name: 'Michelle Obama',
      wikiSlug: 'Michelle_Obama',
      era: '1964–sekarang',
      roleId: 'Pengacara, Penulis & Mantan Ibu Negara AS',
      roleEn: 'Attorney, Author & Former First Lady',
      reasonId: 'Terorganisir, lugas berorientasi hasil nyata, dan mampu menerjemahkan kepedulian publik menjadi program nasional dengan target terukur serta tindak lanjut disiplin.',
      reasonEn: 'Organized, candid, and outcome-focused, turning civic priorities into structured national programs with measurable follow-through.',
      exampleId: 'Menggerakkan kampanye kesehatan gizi anak Let’s Move! dan inisiatif akses pendidikan tinggi Reach Higher secara terukur.',
      exampleEn: 'Executed structured national campaigns including Let’s Move! for child nutrition and Reach Higher for educational access.'
    },
    {
      name: 'Ignasius Jonan',
      wikiSlug: 'Ignasius_Jonan',
      era: '1963–sekarang',
      roleId: 'Eksekutif Korporasi, Mantan Dirut KAI & Menteri RI',
      roleEn: 'Corporate Turnaround Executive & Former Indonesian Minister',
      reasonId: 'Pemimpin operasional bertangan dingin yang menegakkan disiplin SOP, ketepatan jadwal, kebersihan fasilitas, dan budaya pelayanan berbasis aturan tegas tanpa kompromi.',
      reasonEn: 'Hands-on operational leader who enforced strict SOP discipline, schedule punctuality, safety standards, and service accountability.',
      exampleId: 'Memimpin transformasi total layanan, sistem tiket, ketepatan waktu, dan ketertiban stasiun PT Kereta Api Indonesia (2009–2014).',
      exampleEn: 'Led the sweeping operational turnaround of Indonesian Railways (KAI), overhauling ticketing, safety, cleanliness, and punctuality.'
    },
    {
      name: 'John D. Rockefeller',
      wikiSlug: 'John_D._Rockefeller',
      era: '1839–1937',
      roleId: 'Industrialis & Filantropis Terstruktur',
      roleEn: 'Industrialist & Institutional Philanthropist',
      reasonId: 'Menata industri yang semula kacau menjadi operasi logistik berstandar mutu seragam, akuntansi biaya super ketat, dan efisiensi distribusi skala besar.',
      reasonEn: 'Brought strict cost accounting, standardized quality control, and disciplined logistics to chaotic early industrial markets.',
      exampleId: 'Membangun jaringan logistik terintegrasi Standard Oil serta menerapkan manajemen berbasis metrik yang sama pada yayasan riset medisnya.',
      exampleEn: 'Built integrated refining logistics and applied equally rigorous institutional management to global medical philanthropy.'
    },
    {
      name: 'Condoleezza Rice',
      wikiSlug: 'Condoleezza_Rice',
      era: '1954–sekarang',
      roleId: 'Akademisi, Diplomat & Mantan Menteri Luar Negeri AS',
      roleEn: 'Political Scientist, Diplomat & Former US Secretary of State',
      reasonId: 'Memadukan kedisiplinan akademik tingkat tinggi, ketegasan pengelolaan administrasi universitas maupun pemerintahan, serta komunikasi kebijakan yang sangat terstruktur.',
      reasonEn: 'Combines rigorous personal discipline, structured executive administration across academia and statecraft, and clear policy command.',
      exampleId: 'Menyeimbangkan anggaran dan tata kelola akademik sebagai Provost Universitas Stanford sebelum memimpin koordinasi Dewan Keamanan Nasional.',
      exampleEn: 'Overhauled budget and academic governance as Stanford Provost before directing National Security Council operations.'
    }
  ],
  ESFJ: [
    {
      name: 'Taylor Swift',
      wikiSlug: 'Taylor_Swift',
      era: '1989–sekarang',
      roleId: 'Musisi, Penulis Lagu & Produser',
      roleEn: 'Singer-Songwriter & Producer',
      reasonId: 'Sangat peka merawat ikatan personal dengan komunitas penggemarnya, mengingat detail-detail kecil, dan mengorkestrasi pengalaman kebersamaan berskala raksasa.',
      reasonEn: 'Deeply attentive to relational loyalty with her community, remembering personal details while orchestrating massive shared experiences.',
      exampleId: 'Membangun tradisi komunitas akrab bersama penggemar dan mengelola produksi konser stadion The Eras Tour yang sangat rapi serta inklusif.',
      exampleEn: 'Cultivated loyal fan traditions and led the meticulously organized, community-centered global Eras Tour production.'
    },
    {
      name: 'Bill Clinton',
      wikiSlug: 'Bill_Clinton',
      era: '1946–sekarang',
      roleId: 'Presiden AS ke-42',
      roleEn: '42nd President of the United States',
      reasonId: 'Memiliki daya ingat sosial luar biasa terhadap nama, cerita keluarga, dan perasaan orang yang ditemuinya, serta piawai membangun koalisi lewat kehangatan tatap muka.',
      reasonEn: 'Renowned for extraordinary personal recall of names and life stories, building broad support through warm face-to-face connection.',
      exampleId: 'Menguasai format dialog warga (town hall) dengan menyimak langsung keluhan keseharian masyarakat secara personal dan empatik.',
      exampleEn: 'Excelled in town-hall dialogues by connecting directly and empathetically with citizens’ everyday concerns.'
    },
    {
      name: 'Jennifer Garner',
      wikiSlug: 'Jennifer_Garner',
      era: '1972–sekarang',
      roleId: 'Aktris, Wirausahawan Pangan Anak & Advokat Pendidikan',
      roleEn: 'Actress, Co-Founder & Early Childhood Advocate',
      reasonId: 'Memancarkan keramahan keibuan yang tulus, aktif merawat tradisi keluarga, dan menggerakkan bantuan pangan serta literasi nyata bagi anak-anak.',
      reasonEn: 'Radiates grounded warmth, celebrates everyday family traditions, and organizes practical nutrition and literacy support for children.',
      exampleId: 'Turut mendirikan inisiatif gizi organik anak Once Upon a Farm dan aktif mengunjungi keluarga prasejahtera bersama Save the Children.',
      exampleEn: 'Co-founded children’s nutrition venture Once Upon a Farm and advocates hands-on with Save the Children.'
    },
    {
      name: 'Hugh Jackman',
      wikiSlug: 'Hugh_Jackman',
      era: '1968–sekarang',
      roleId: 'Aktor Film & Teater Musikal',
      roleEn: 'Film & Musical Theatre Actor',
      reasonId: 'Dikenal luas di industri film karena kebiasaan menghafal nama seluruh kru produksi di lokasi syuting demi memastikan setiap orang merasa dihargai sebagai keluarga.',
      reasonEn: 'Widely respected on film sets for learning every crew member’s name by heart so the entire production feels welcomed and valued.',
      exampleId: 'Menjaga moral ratusan kru lintas departemen dengan sapaan personal harian dan mendirikan usaha kopi berorientasi komunitas Laughing Man.',
      exampleEn: 'Maintains warm set morale through daily personal gestures for entire crews and co-founded community-focused Laughing Man Coffee.'
    },
    {
      name: 'Desmond Tutu',
      wikiSlug: 'Desmond_Tutu',
      era: '1931–2021',
      roleId: 'Uskup Agung & Peraih Nobel Perdamaian Afrika Selatan',
      roleEn: 'Archbishop & Nobel Peace Prize Laureate',
      reasonId: 'Menebarkan kehangatan tawa, pelukan kebersamaan, dan filosofi Ubuntu ("saya ada karena kita ada") untuk memulihkan luka komunitas yang terpecah.',
      reasonEn: 'Spread infectious warmth, laughter, and the communal ethic of Ubuntu ("I am because we are") to heal fractured communities.',
      exampleId: 'Memimpin sidang pemulihan warga pasca-apartheid dengan kehangatan pastoral yang merangkul korban maupun masyarakat luas menuju kerukunan.',
      exampleEn: 'Guided post-apartheid community hearings with pastoral warmth that centered collective healing and human kinship.'
    },
    {
      name: 'Anne Hathaway',
      wikiSlug: 'Anne_Hathaway',
      era: '1982–sekarang',
      roleId: 'Aktris Pemenang Oscar & Duta PBB',
      roleEn: 'Academy Award-Winning Actress & UN Goodwill Ambassador',
      reasonId: 'Ekspresif, santun, penuh apresiasi tulus kepada rekan kerjanya, serta konsisten memperjuangkan kebijakan ramah keluarga dan pengasuhan.',
      reasonEn: 'Expressive, gracious, generous in crediting collaborators, and dedicated to practical family-care advocacy.',
      exampleId: 'Memperjuangkan dukungan cuti pengasuhan keluarga bagi orang tua pekerja sebagai Duta Kebajikan UN Women.',
      exampleEn: 'Advocates internationally for paid parental leave and childcare support as a UN Women Goodwill Ambassador.'
    }
  ],
  ISTP: [
    {
      name: 'Michael Jordan',
      wikiSlug: 'Michael_Jordan',
      era: '1963–sekarang',
      roleId: 'Legenda Bola Basket NBA',
      roleEn: 'NBA Basketball Legend',
      reasonId: 'Memiliki ketenangan sedingin es di detik terakhir pertandingan, penguasaan mekanika gerak tubuh presisi, dan kemampuan membaca celah lawan secara instan.',
      reasonEn: 'Displayed ice-cold composure in final seconds, supreme mastery of physical mechanics, and instant tactical reading on the court.',
      exampleId: 'Mengeksekusi tembakan penentu kemenangan detik akhir kejuaraan NBA 1998 ("The Last Shot") dengan kontrol gerak sempurna di bawah tekanan.',
      exampleEn: 'Executed the decisive 1998 NBA Finals-winning jumper with effortless mechanical control under maximum pressure.'
    },
    {
      name: 'Clint Eastwood',
      wikiSlug: 'Clint_Eastwood',
      era: '1930–sekarang',
      roleId: 'Aktor & Sutradara Film Pemenang Oscar',
      roleEn: 'Actor & Oscar-Winning Film Director',
      reasonId: 'Hemat kata, mandiri, alergi pada keributan produksi yang bertele-tele, dan menyukai penyutradaraan praktis sekali ambil (one-take) yang langsung menangkap esensi.',
      reasonEn: 'Sparing with words, self-reliant, averse to set drama, and famous for lean, no-nonsense first-take directing.',
      exampleId: 'Menyelesaikan syuting film-film peraih Oscar seperti Million Dollar Baby lebih cepat dari jadwal dan di bawah anggaran lewat efisiensi lapangan.',
      exampleEn: 'Regularly wraps Oscar-winning productions like Million Dollar Baby ahead of schedule and under budget through calm set efficiency.'
    },
    {
      name: 'Bruce Lee',
      wikiSlug: 'Bruce_Lee',
      era: '1940–1973',
      roleId: 'Seniman Bela Diri, Filsuf Praktis & Aktor',
      roleEn: 'Martial Artist, Instructor & Actor',
      reasonId: 'Membongkar kekakuan aliran bela diri tradisional yang seremonial dan hanya mempertahankan teknik mekanis yang benar-benar efektif di pertarungan nyata.',
      reasonEn: 'Stripped away rigid, ornamental martial-arts dogma, keeping strictly what proved mechanically effective in real combat.',
      exampleId: 'Merumuskan pendekatan adaptif Jeet Kune Do dengan prinsip "serap apa yang berguna, buang apa yang tidak terpakai".',
      exampleEn: 'Founded Jeet Kune Do around adaptable biomechanics: "Absorb what is useful, reject what is useless."'
    },
    {
      name: 'Amelia Earhart',
      wikiSlug: 'Amelia_Earhart',
      era: '1897–1937',
      roleId: 'Pionir Penerbangan & Penjelajah Udara',
      roleEn: 'Aviation Pioneer',
      reasonId: 'Tenang mengendalikan kokpit pesawat di tengah cuaca ekstrem seorang diri, terampil secara teknis, dan memilih membuktikan kesetaraan lewat aksi nyata di udara.',
      reasonEn: 'Cool-headed alone in turbulent cockpits, mechanically adept, and eager to prove capability through direct action rather than rhetoric.',
      exampleId: 'Menjadi penerbang perempuan pertama yang menerbangkan pesawat seorang diri melintasi Samudra Atlantik tanpa henti pada tahun 1932.',
      exampleEn: 'Became the first woman to fly solo nonstop across the Atlantic Ocean in 1932, troubleshooting mechanical icing mid-flight.'
    },
    {
      name: 'Miyamoto Musashi',
      wikiSlug: 'Miyamoto_Musashi',
      era: '1584–1645',
      roleId: 'Ahli Strategi Pedang & Penulis Jepang',
      roleEn: 'Japanese Swordsman, Strategist & Artist',
      reasonId: 'Pengamat taktis mandiri yang mempelajari ritme jarak, medan fisik, dan ketenangan batin bebas emosi dalam situasi hidup-mati, sekaligus terampil memahat dan melukis tinta.',
      reasonEn: 'Self-reliant tactician attuned to timing, terrain, and emotionless clarity under fire, while also practicing ink painting and craft.',
      exampleId: 'Menulis risalah taktis The Book of Five Rings yang menekankan ekonomi gerak praktis dan pembacaan situasi lapangan nyata.',
      exampleEn: 'Authored The Book of Five Rings, distilling combat strategy down to economy of motion and direct environmental awareness.'
    },
    {
      name: 'Ayrton Senna',
      wikiSlug: 'Ayrton_Senna',
      era: '1960–1994',
      roleId: 'Juara Dunia Formula Satu 3 Kali',
      roleEn: 'Three-Time Formula One World Champion',
      reasonId: 'Memiliki kepekaan mekanis luar biasa terhadap getaran mesin, cengkeraman ban di lintasan basah, serta refleks sepersekian detik pada kecepatan ekstrem.',
      reasonEn: 'Possessed extraordinary mechanical feel for chassis feedback, wet-track grip limits, and split-second car control at extreme speeds.',
      exampleId: 'Memberikan umpan balik telemetri mesin sangat presisi kepada insinyur serta mendominasi lintasan hujan lebat Donington Park 1993.',
      exampleEn: 'Delivered pinpoint mechanical feedback to race engineers and executed his legendary wet-weather opening lap at Donington 1993.'
    }
  ],
  ISFP: [
    {
      name: 'Frida Kahlo',
      wikiSlug: 'Frida_Kahlo',
      era: '1907–1954',
      roleId: 'Pelukis Meksiko',
      roleEn: 'Mexican Painter',
      reasonId: 'Mengolah rasa sakit fisik, identitas akar budaya, dan pengalaman batin paling jujur menjadi karya visual penuh warna simbolik yang menolak kepalsuan.',
      reasonEn: 'Transformed lived physical pain, cultural heritage, and raw inner emotion into uncompromisingly authentic visual art.',
      exampleId: 'Melukis puluhan potret diri ikonik seperti The Two Fridas dengan palet warna flora-fauna tradisional Meksiko yang sangat personal.',
      exampleEn: 'Created deeply personal self-portraits such as The Two Fridas rich in vibrant Mexican folk color and lived truth.'
    },
    {
      name: 'Wolfgang Amadeus Mozart',
      wikiSlug: 'Wolfgang_Amadeus_Mozart',
      era: '1756–1791',
      roleId: 'Komposer Musik Klasik Era Klasik',
      roleEn: 'Classical Era Composer',
      reasonId: 'Mengalirkan keindahan melodi dan harmoni bunyi secara spontan, hidup, dan sangat kaya nuansa emosi manusia tanpa kesan kaku.',
      reasonEn: 'Channeled immediate sensory grace, playful spontaneity, and luminous emotional nuance effortlessly into music.',
      exampleId: 'Menggubah lebih dari 600 karya simfoni, konserto, dan opera seperti The Marriage of Figaro dengan kelincahan melodi yang memukau.',
      exampleEn: 'Composed over 600 works including symphonies, concertos, and operas like The Marriage of Figaro with effortless melodic vitality.'
    },
    {
      name: 'Audrey Hepburn',
      wikiSlug: 'Audrey_Hepburn',
      era: '1929–1993',
      roleId: 'Aktris & Duta Kemanusiaan UNICEF',
      roleEn: 'Actress & UNICEF Goodwill Ambassador',
      reasonId: 'Rendah hati, menjauhi gemerlap pamer Hollywood, memiliki keanggunan estetika alami, dan memilih menunjukkan kasih sayang lewat kehadiran nyata di lapangan kemanusiaan.',
      reasonEn: 'Humble and averse to Hollywood pretension, pairing effortless aesthetic grace with quiet, hands-on humanitarian care.',
      exampleId: 'Mendedikasikan tahun-tahun terakhir hidupnya mengunjungi langsung pos pangan dan kesehatan anak-anak di Ethiopia, Somalia, dan Vietnam.',
      exampleEn: 'Devoted her later years to visiting children’s nutrition and clean-water programs firsthand across Ethiopia, Somalia, and Vietnam.'
    },
    {
      name: 'David Bowie',
      wikiSlug: 'David_Bowie',
      era: '1947–2016',
      roleId: 'Musisi, Penulis Lagu & Seniman Visual',
      roleEn: 'Musician, Songwriter & Visual Artist',
      reasonId: 'Menjadikan musik, busana, dan warna panggung sebagai kanvas hidup yang terus berevolusi mengikuti kejujuran ekspresi artistiknya di setiap fase hidup.',
      reasonEn: 'Treated sound, costume, and stage imagery as an evolving living canvas driven by personal aesthetic exploration rather than commercial formula.',
      exampleId: 'Bereksperimen bebas melintasi era Ziggy Stardust, trilogi elektronik Berlin, hingga karya perpisahan artistik Blackstar.',
      exampleEn: 'Reinvented modern music aesthetics continuously from Ziggy Stardust and the Berlin Trilogy to his final artistic statement Blackstar.'
    },
    {
      name: 'Affandi',
      wikiSlug: 'Affandi',
      era: '1907–1990',
      roleId: 'Maestro Seni Lukis Ekspresionis Indonesia',
      roleEn: 'Indonesian Expressionist Master Painter',
      reasonId: 'Menolak jarak teoretis antara perasaan dan kanvas; ia melukis langsung dari getaran empati sensorik saat menatap objek nyata di hadapannya.',
      reasonEn: 'Rejected theoretical distance between feeling and canvas, painting directly from immediate sensory empathy before live subjects.',
      exampleId: 'Melukis dengan memencet cat langsung dari tube dan menyapukannya menggunakan jari tangan agar luapan rasa tersalur utuh ke kanvas.',
      exampleEn: 'Pioneered squeezing oil paint directly onto canvas and sculpting strokes with his bare hands to preserve raw immediacy.'
    },
    {
      name: 'Auguste Rodin',
      wikiSlug: 'Auguste_Rodin',
      era: '1840–1917',
      roleId: 'Pematung Modern Prancis',
      roleEn: 'French Sculptor',
      reasonId: 'Sangat peka menangkap tekstur otot, gerak cahaya di permukaan perunggu, dan emosi batin manusia lewat sentuhan jari langsung pada tanah liat.',
      reasonEn: 'Attuned to tactile surface texture, shifting light over bronze, and authentic human feeling shaped directly in clay.',
      exampleId: 'Memahat patung The Thinker dengan tekstur permukaan ekspresif yang mendobrak patung akademis halus zamannya.',
      exampleEn: 'Sculpted The Thinker with expressive tactile surfaces that broke away from idealized academic statuary.'
    }
  ],
  ESTP: [
    {
      name: 'Ernest Hemingway',
      wikiSlug: 'Ernest_Hemingway',
      era: '1899–1961',
      roleId: 'Novelis Peraih Nobel & Koresponden Medan Perang',
      roleEn: 'Nobel-Winning Novelist & War Correspondent',
      reasonId: 'Menolak menulis dari balik meja yang aman; ia terjun langsung ke garis depan perang, pelayaran laut, dan petualangan fisik untuk menangkap realitas secara lugas.',
      reasonEn: 'Refused to write from safe sidelines, plunging firsthand into frontlines and open seas to capture life in spare, action-driven prose.',
      exampleId: 'Melahirkan gaya kalimat ringkas tajam ("teori gunung es") dalam The Old Man and the Sea dari pengalaman hidup nyata di laut Kuba.',
      exampleEn: 'Forged his crisp, understated "iceberg theory" prose in The Old Man and the Sea out of lived maritime experience.'
    },
    {
      name: 'Winston Churchill',
      wikiSlug: 'Winston_Churchill',
      era: '1874–1965',
      roleId: 'Perdana Menteri Inggris di Masa Perang Dunia II',
      roleEn: 'Prime Minister of the United Kingdom',
      reasonId: 'Sosok pemimpin medan krisis yang justru paling hidup, berani, cepat mengambil keputusan taktis, dan tajam bernegosiasi ketika bahaya nyata sudah di depan mata.',
      reasonEn: 'A crisis-built leader who came fully alive under fire, pairing bold tactical nerve with vivid, morale-rallying candor.',
      exampleId: 'Memimpin pertahanan Inggris melewati gempuran The Blitz 1940 lewat inspeksi lapangan langsung dan komando darurat yang tak kenal gentar.',
      exampleEn: 'Rallied Britain through the 1940 Blitz via frontline inspections, rapid war-cabinet decisions, and plainspoken resolve.'
    },
    {
      name: 'Theodore Roosevelt',
      wikiSlug: 'Theodore_Roosevelt',
      era: '1858–1919',
      roleId: 'Presiden AS ke-26, Penjelajah Alam & Reformis',
      roleEn: '26th US President, Naturalist & Explorer',
      reasonId: 'Menjalani filosofi "kehidupan penuh aksi" (strenuous life)—berani berkonfrontasi membongkar monopoli bisnis, memimpin ekspedisi hutan liar, dan bernegosiasi lugas.',
      reasonEn: 'Championed the "strenuous life," tackling corporate monopolies head-on, leading rugged expeditions, and negotiating from bold presence.',
      exampleId: 'Menengahi perundingan damai Perang Rusia-Jepang ( meraih Nobel Perdamaian) sekaligus menetapkan jutaan hektare taman nasional konservasi.',
      exampleEn: 'Brokered peace ending the Russo-Japanese War while protecting over 230 million acres of public conservation land.'
    },
    {
      name: 'Susi Pudjiastuti',
      wikiSlug: 'Susi_Pudjiastuti',
      era: '1965–sekarang',
      roleId: 'Wirausahawan Perikanan-Penerbangan & Mantan Menteri Kelautan RI',
      roleEn: 'Entrepreneur & Former Indonesian Maritime Minister',
      reasonId: 'Pragmatis, berani mengambil terobosan bisnis di lapangan dari nol, bicara apa adanya tanpa basa-basi birokrasi, dan bertindak tegas mengeksekusi aturan di laut.',
      reasonEn: 'Fearlessly pragmatic entrepreneur and plainspoken executive who cuts straight past bureaucratic red tape into decisive field action.',
      exampleId: 'Merintis maskapai perintis Susi Air untuk mengangkut hasil laut segar dan menindak tegas pencurian ikan ilegal demi pemulihan stok ikan nelayan.',
      exampleEn: 'Built pioneer airline Susi Air to haul fresh catch from remote coasts and enforced decisive anti-illegal-fishing operations as minister.'
    },
    {
      name: 'Malcolm X',
      wikiSlug: 'Malcolm_X',
      era: '1925–1965',
      roleId: 'Orator & Aktivis Hak Asasi Manusia',
      roleEn: 'Human Rights Activist & Orator',
      reasonId: 'Membaca realitas jalanan secara tajam tanpa diperhalus, berbicara dengan kejujuran lugas berenergi tinggi, dan berani mengadaptasi pandangannya berdasarkan pengalaman nyata.',
      reasonEn: 'Addressed lived street realities without sugarcoating, debated with razor-sharp presence, and adapted boldly when firsthand truth demanded.',
      exampleId: 'Memukau forum debat universitas dan media internasional lewat retorika langsung yang tajam serta ketanggapan menjawab serangan lawan.',
      exampleEn: 'Commanded university debates and global broadcasts through fearless candor and rapid tactical counterarguments.'
    },
    {
      name: 'Jack Nicholson',
      wikiSlug: 'Jack_Nicholson',
      era: '1937–sekarang',
      roleId: 'Aktor Pemenang 3 Piala Oscar',
      roleEn: 'Three-Time Academy Award-Winning Actor',
      reasonId: 'Membawa karisma spontan yang tak terduga, humor tajam, dan keberanian mengambil risiko karakter penuh energi di setiap adegan kamera.',
      reasonEn: 'Brings fearless, high-voltage spontaneity, sardonic wit, and commanding physical presence to every frame.',
      exampleId: 'Menghadirkan penampilan penuh improvisasi tak terlupakan dalam One Flew Over the Cuckoo’s Nest, The Shining, dan A Few Good Men.',
      exampleEn: 'Delivered unforgettable high-intensity performances in One Flew Over the Cuckoo’s Nest, The Shining, and A Few Good Men.'
    }
  ],
  ESFP: [
    {
      name: 'Freddie Mercury',
      wikiSlug: 'Freddie_Mercury',
      era: '1946–1991',
      roleId: 'Vokalis Utama Queen & Penulis Lagu',
      roleEn: 'Lead Vocalist of Queen & Songwriter',
      reasonId: 'Penguasa panggung sejati yang mampu menyihir puluhan ribu penonton stadion agar bernyanyi serempak lewat ekspresi teatrikal, energi vokal, dan koneksi instan.',
      reasonEn: 'A consummate live showman who turned entire stadiums into one singing chorus through theatrical flair and visceral connection.',
      exampleId: 'Menghadirkan penampilan panggung bersejarah selama 21 menit bersama Queen di konser amal Live Aid Wembley tahun 1985.',
      exampleEn: 'Commanded 72,000 fans in unison during Queen’s legendary 21-minute Live Aid performance at Wembley Stadium in 1985.'
    },
    {
      name: 'Marilyn Monroe',
      wikiSlug: 'Marilyn_Monroe',
      era: '1926–1962',
      roleId: 'Aktris, Penyanyi & Ikon Sinema Klasik',
      roleEn: 'Actress & Classic Cinema Icon',
      reasonId: 'Memikat kamera lewat kehangatan ekspresif, ketepatan ritme komedi yang hidup, dan kepekaan emosional yang terasa sangat dekat di hati penonton.',
      reasonEn: 'Captivated cinema audiences through luminous warmth, effortless comedic timing, and vivid emotional immediacy.',
      exampleId: 'Menghidupkan peran komedi ikonik dalam Some Like It Hot (peraih Golden Globe) serta mendirikan rumah produksi filmnya sendiri.',
      exampleEn: 'Won a Golden Globe for her sparkling comedic performance in Some Like It Hot and founded her own film production company.'
    },
    {
      name: 'Jamie Oliver',
      wikiSlug: 'Jamie_Oliver',
      era: '1975–sekarang',
      roleId: 'Chef, Penulis Kuliner & Penggerak Gizi Sekolah',
      roleEn: 'Chef, Restaurateur & Food Campaigner',
      reasonId: 'Membuang kesan kaku dapur mewah dan mengubah kegiatan memasak menjadi perayaan penuh warna, santai, akrab, serta mudah dinikmati bersama keluarga.',
      reasonEn: 'Stripped stiff formality out of fine cooking, turning everyday meals into colorful, sociable, hands-on celebrations.',
      exampleId: 'Mempopulerkan gaya masak segar The Naked Chef serta mengampanyekan perbaikan menu makan siang bergizi bagi murid sekolah.',
      exampleEn: 'Popularized approachable home cooking in The Naked Chef and led hands-on campaigns to improve nutritious school lunches.'
    },
    {
      name: 'Elvis Presley',
      wikiSlug: 'Elvis_Presley',
      era: '1935–1977',
      roleId: 'Musisi & Pelopor Rock and Roll',
      roleEn: 'Musician & Rock and Roll Pioneer',
      reasonId: 'Mengalirkan ritme musik secara fisik dan spontan dari hati, meruntuhkan batas kaku panggung hiburan era 1950-an lewat karisma yang hangat dan meriah.',
      reasonEn: 'Channeled music viscerally through movement, voice, and spontaneous charisma that electrified live audiences.',
      exampleId: 'Memadukan pengaruh gospel, country, dan rhythm & blues dalam pertunjukan langsung ’68 Comeback Special yang penuh energi intim.',
      exampleEn: 'Blended gospel, country, and R&B influences with raw live magnetism in his landmark ’68 Comeback Special.'
    },
    {
      name: 'Pablo Picasso',
      wikiSlug: 'Pablo_Picasso',
      era: '1881–1973',
      roleId: 'Pelukis, Pematung & Pelopor Seni Modern',
      roleEn: 'Painter, Sculptor & Modern Art Pioneer',
      reasonId: 'Berkarya dengan vitalitas fisik tak kenal lelah, merespons pengalaman hidup sensorik dan relasi di sekitarnya secara spontan ke dalam puluhan ribu karya nyata.',
      reasonEn: 'Created with boundless sensory vitality, translating immediate lived passion into tens of thousands of bold paintings, ceramics, and sculptures.',
      exampleId: 'Bereksplorasi secara produktif dari Periode Biru, Kubisme, keramik tangan, hingga mural kemanusiaan monumental Guernica.',
      exampleEn: 'Moved fearlessly across mediums from the Blue Period and Cubism to ceramics and the monumental mural Guernica.'
    },
    {
      name: 'Serena Williams',
      wikiSlug: 'Serena_Williams',
      era: '1981–sekarang',
      roleId: 'Juara Tenis Grand Slam 23 Kali & Pengusaha Mode',
      roleEn: '23-Time Grand Slam Tennis Champion & Designer',
      reasonId: 'Menyatukan ledakan performa atletik di momen krusial dengan ekspresi busana yang berani, gairah kompetitif yang ekspresif, dan kehangatan kepribadian.',
      reasonEn: 'Pairs explosive present-moment athletic power with expressive fashion flair, passionate intensity, and magnetic court presence.',
      exampleId: 'Memenangkan 23 gelar tunggal Grand Slam sembari mengekspresikan kreativitas desain busana olahraga ikonik di panggung dunia.',
      exampleEn: 'Captured 23 Grand Slam singles titles while bringing bold personal style and entrepreneurial design onto global courts.'
    }
  ]
};
