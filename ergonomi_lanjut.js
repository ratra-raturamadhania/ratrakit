// =========================================================================
// MODUL ERGONOMI & LINGKUNGAN KERJA LANJUT - RATRAKIT v2.0
// Full Bank Soal: 40 Soal Pilihan Ganda (TM 9–13: Fisik, Kimia, Biologi, Ergonomi)
// =========================================================================

const ergonomiLanjutMateriData = {
  manusia_sarpras: {
    title: "TM 9: Faktor Manusia & Sarana Prasarana (HI)",
    ringkasan: "Higiene industri adalah ilmu dan seni mengidentifikasi, mengevaluasi, serta mengendalikan faktor lingkungan kerja agar pekerja sehat dan aman.",
    poin: `
      <ul>
        <li><strong>Faktor manusia:</strong> Perilaku/kepatuhan APD, pengetahuan &amp; pelatihan, serta motivasi/budaya kerja.</li>
        <li><strong>Sarana &amp; prasarana:</strong> Sanitasi/cuci tangan/P3K, ventilasi &amp; pencahayaan, mesin terawat, serta APD layak.</li>
        <li><strong>Prinsip utama:</strong> Sarpras tanpa kesadaran manusia tidak efektif; pekerja sadar tanpa fasilitas tetap berisiko.</li>
      </ul>
    `
  },
  fisik: {
    title: "TM 10: Faktor Lingkungan Fisik & Hierarki Kontrol",
    ringkasan: "Mencakup temperatur, sirkulasi udara, kelembaban, cahaya, getaran, kebisingan, ketinggian, gravitasi, dan warna.",
    poin: `
      <ul>
        <li><strong>Temperatur:</strong> Optimum &plusmn;24&deg;C (produktivitas puncak 24–27&deg;C); 30&deg;C menurunkan mental/daya tangkap; 10&deg;C kekakuan ekstrem.</li>
        <li><strong>Keseimbangan panas:</strong> $M + R + C - E = 0$; semakin panas &amp; lembap, beban jantung dan kelelahan meningkat.</li>
        <li><strong>Hierarki pengendalian:</strong> Eliminasi &rarr; Substitusi &rarr; Engineering (isolasi, <em>guarding</em>, ventilasi) &rarr; Administratif &rarr; APD.</li>
      </ul>
    `
  },
  kimia: {
    title: "TM 11: Faktor Lingkungan Kimia & Permenaker 5/2018",
    ringkasan: "Mengatur bahan kimia padat, cair, gas, uap, atau aerosol beserta NAB (TWA 8 jam, STEL 15 menit maks. 4x/hari, Ceiling), GHS, dan MSDS/LDKB.",
    poin: `
      <ul>
        <li><strong>Jalur masuk:</strong> Inhalasi (paling dominan/berbahaya), absorpsi kulit, ingesti, injeksi.</li>
        <li><strong>Rekayasa teknis:</strong> LEV (<em>hood</em>, <em>duct</em>, <em>air cleaner</em>, <em>fan</em>) dan <em>enclosure</em>.</li>
        <li><strong>Tanggap darurat &amp; surveilans:</strong> <em>Eyewash/shower</em> maks. 10 detik (bilas &ge;15 menit), spirometri &amp; <em>biological monitoring</em>.</li>
      </ul>
    `
  },
  biologi: {
    title: "TM 12: Lingkungan Kerja Biologi",
    ringkasan: "Bahaya biologi terbagi menjadi infeksi dan non-infeksi (organisme <em>viable</em>, racun biogenik, alergi biogenik) dari mikroorganisme, arthropoda, tumbuhan, dan hewan.",
    poin: `
      <ul>
        <li><strong>Contoh agen:</strong> Bakteri (antraks, TBC, tetanus), virus (hepatitis, HIV, influenza), parasit/jamur (malaria, ankilostomiasis).</li>
        <li><strong>Konteks risiko:</strong> AC/pendingin tanpa perawatan (<em>humidifier fever</em>, <em>Legionnaire's disease</em>), pertanian, peternakan, lab, dan kelautan (DKAK).</li>
      </ul>
    `
  },
  ergonomi: {
    title: "TM 13: Ergonomi & Antropometri",
    ringkasan: "<em>Ergon</em> (kerja) + <em>nomos</em> (aturan): menyerasikan fasilitas dan sistem kerja dengan kapasitas fisik serta mental manusia.",
    poin: `
      <ul>
        <li><strong>Prinsip fisikal:</strong> Jangkauan sesuai, postur netral, kurangi tenaga berlebih/repetisi, pencahayaan &amp; suhu tepat, tahan getaran.</li>
        <li><strong>Prinsip kognitif:</strong> Standarisasi, <em>stereotype</em>, redundansi, pola jelas, umpan balik cepat.</li>
        <li><strong>Antropometri:</strong> Data posisi berdiri, duduk, kepala, tangan, dan kaki untuk desain stasiun kerja.</li>
      </ul>
    `
  }
};

// =========================================================================
// BANK SOAL: 40 SOAL PILIHAN GANDA
// =========================================================================
const ergonomiLanjutQuizData = [
  // --- TOPIK 1: MANUSIA & SARPRAS HI (1–7) ---
  {
    id: 1,
    topic: "Manusia & Sarpras HI",
    question: "Tujuan utama higiene industri di tempat kerja adalah...",
    options: [
      "Meningkatkan jam lembur tanpa biaya tambahan",
      "Mengidentifikasi, mengevaluasi, dan mengendalikan faktor lingkungan kerja untuk melindungi kesehatan pekerja",
      "Mengganti seluruh pemeriksaan kesehatan dengan APD saja",
      "Menghapuskan peran manajemen dalam K3"
    ],
    answer: 1,
    explanation: "Higiene industri berfokus pada identifikasi, evaluasi, dan pengendalian faktor lingkungan kerja agar tercipta tempat kerja yang sehat."
  },
  {
    id: 2,
    topic: "Manusia & Sarpras HI",
    question: "Pernyataan yang paling tepat mengenai hubungan faktor manusia dan sarana prasarana dalam higiene industri adalah...",
    options: [
      "Sarana prasarana canggih sudah cukup tanpa kepatuhan pekerja",
      "Pekerja yang sadar bahaya tidak memerlukan fasilitas sanitasi maupun APD",
      "Keduanya harus saling mendukung; fasilitas tanpa kesadaran tidak efektif dan pekerja sadar tanpa fasilitas tetap berisiko",
      "Faktor manusia hanya berlaku di sektor perkantoran"
    ],
    answer: 2,
    explanation: "Kombinasi kesadaran/perilaku pekerja dan ketersediaan/kelayakan sarana prasarana menentukan efektivitas higiene industri."
  },
  {
    id: 3,
    topic: "Manusia & Sarpras HI",
    question: "Komponen berikut yang termasuk ke dalam <strong>faktor manusia</strong> dalam higiene industri adalah...",
    options: [
      "Ketersediaan ruang P3K dan klinik kerja",
      "Perawatan berkala sistem ventilasi",
      "Kepatuhan penggunaan APD, pelatihan K3, dan budaya keselamatan",
      "Kualitas air cuci tangan"
    ],
    answer: 2,
    explanation: "Faktor manusia mencakup perilaku/kepatuhan APD, pengetahuan &amp; pelatihan, serta motivasi dan budaya kerja."
  },
  {
    id: 4,
    topic: "Manusia & Sarpras HI",
    question: "Contoh sarana dan prasarana higiene industri yang berkaitan langsung dengan pencegahan kelelahan visual dan kecelakaan adalah...",
    options: [
      "Rotasi shift malam tanpa istirahat",
      "Ventilasi yang memadai dan pencahayaan yang sesuai standar",
      "Pengurangan jumlah kotak P3K",
      "Penghapusan jadwal pemeliharaan mesin"
    ],
    answer: 1,
    explanation: "Ventilasi memadai menjaga sirkulasi udara, sedangkan pencahayaan tepat mengurangi ketegangan mata dan risiko kecelakaan."
  },
  {
    id: 5,
    topic: "Manusia & Sarpras HI",
    question: "Dalam diskusi studi kasus higiene industri, manakah sektor yang termasuk contoh industri berisiko tinggi akibat faktor manusia dan sarpras?",
    options: [
      "Pembatik, industri tahu, dan penambang emas skala kecil",
      "Perpustakaan digital tanpa mesin",
      "Studio desain grafis rumahan",
      "Toko buku daring murni"
    ],
    answer: 0,
    explanation: "Pembatik, penderes, rambut palsu, industri tahu, dan penambang emas skala kecil merupakan contoh studi kasus HI pada materi."
  },
  {
    id: 6,
    topic: "Manusia & Sarpras HI",
    question: "Aspek pemeliharaan peralatan dalam sarana prasarana higiene industri bertujuan untuk...",
    options: [
      "Mempercepat keausan komponen",
      "Menjaga peralatan tetap aman, sesuai standar, dan berfungsi optimal",
      "Menghindari kewajiban pelatihan pekerja",
      "Menggantikan fungsi surveilans medis"
    ],
    answer: 1,
    explanation: "Pemeliharaan rutin mencegah penurunan performa dan mendeteksi kerusakan lebih dini."
  },
  {
    id: 7,
    topic: "Manusia & Sarpras HI",
    question: "Kepatuhan terhadap prosedur kerja aman paling tepat diklasifikasikan sebagai...",
    options: [
      "Faktor manusia dalam higiene industri",
      "Bahaya radiasi pengion",
      "Standar kalibrasi vibrasi meter",
      "Limbah domestik non-organik"
    ],
    answer: 0,
    explanation: "Kepatuhan terhadap prosedur dan penggunaan APD merupakan bagian dari perilaku pekerja (faktor manusia)."
  },

  // --- TOPIK 2: LINGKUNGAN FISIK & KONTROL (8–16) ---
  {
    id: 8,
    topic: "Lingkungan Fisik",
    question: "Menurut studi temperatur kerja (Sutalaksana, 1979), kondisi temperatur kerja optimum berada di sekitar...",
    options: [
      "10&deg;C",
      "24&deg;C",
      "35&deg;C",
      "49&deg;C"
    ],
    answer: 1,
    explanation: "Temperatur 24&deg;C merupakan kondisi kerja optimum, dan produktivitas puncak berada pada rentang 24–27&deg;C."
  },
  {
    id: 9,
    topic: "Lingkungan Fisik",
    question: "Pada suhu lingkungan sekitar 30&deg;C, dampak yang mulai muncul pada pekerja adalah...",
    options: [
      "Tidak ada perubahan fisiologis sama sekali",
      "Aktivitas mental dan daya tangkap mulai menurun, mudah salah, dan timbul kelelahan fisik",
      "Hipotermia berat dalam hitungan detik",
      "Peningkatan ketajaman visual maksimal"
    ],
    answer: 1,
    explanation: "Pada 30&deg;C aktivitas mental dan daya tangkap menurun sehingga risiko kesalahan kerja dan kelelahan meningkat."
  },
  {
    id: 10,
    topic: "Lingkungan Fisik",
    question: "Persamaan keseimbangan pertukaran panas tubuh pada materi kelembaban adalah...",
    options: [
      "$M + R + C - E = 0$",
      "$M - R - C + E = 1$",
      "$M \\times R = C + E$",
      "$E - M = R + C$"
    ],
    answer: 0,
    explanation: "Keseimbangan panas dirumuskan sebagai $M + R + C - E = 0$ (metabolisme, radiasi, konveksi, evaporasi)."
  },
  {
    id: 11,
    topic: "Lingkungan Fisik",
    question: "Mengapa lingkungan kerja yang panas sekaligus sangat lembap membuat pekerja cepat lelah?",
    options: [
      "Penguapan keringat terhambat sehingga kebutuhan oksigen, denyut jantung, dan konsumsi energi meningkat",
      "Kadar oksigen ruangan otomatis menghilang",
      "Suhu inti tubuh turun drastis di bawah 30&deg;C",
      "Refleks berkedip berhenti"
    ],
    answer: 0,
    explanation: "Kelembaban tinggi menghambat pendinginan evaporatif sehingga metabolisme dan kerja jantung meningkat."
  },
  {
    id: 12,
    topic: "Lingkungan Fisik",
    question: "Alat yang digunakan untuk mengukur getaran mekanis di tempat kerja adalah...",
    options: [
      "Lux meter",
      "Vibrasi meter",
      "Spirometer",
      "Higrometer"
    ],
    answer: 1,
    explanation: "Getaran mekanis dari mesin atau alat ber motor diukur menggunakan vibrasi meter."
  },
  {
    id: 13,
    topic: "Lingkungan Fisik",
    question: "Tiga aspek kualitas bunyi yang menentukan tingkat gangguan kebisingan terhadap manusia adalah...",
    options: [
      "Warna, pantulan, dan jarak",
      "Lama bunyi, intensitas bunyi, dan frekuensi bunyi",
      "Kelembaban, tekanan, dan gravitasi",
      "Densitas, viskositas, dan suhu"
    ],
    answer: 1,
    explanation: "Gangguan kebisingan ditentukan oleh durasi (lama), intensitas (dB), dan frekuensi bunyi."
  },
  {
    id: 14,
    topic: "Lingkungan Fisik",
    question: "Urutan hierarki pengendalian bahaya yang benar dari paling hulu ke paling hilir adalah...",
    options: [
      "APD &rarr; Administratif &rarr; Engineering &rarr; Substitusi &rarr; Eliminasi",
      "Eliminasi &rarr; Substitusi &rarr; Engineering &rarr; Administratif &rarr; APD",
      "Substitusi &rarr; Eliminasi &rarr; APD &rarr; Engineering &rarr; Administratif",
      "Engineering &rarr; Eliminasi &rarr; Administratif &rarr; Substitusi &rarr; APD"
    ],
    answer: 1,
    explanation: "Hierarki pengendalian: Eliminasi, Substitusi, Pengendalian Engineering, Administratif, lalu PPE/APD."
  },
  {
    id: 15,
    topic: "Lingkungan Fisik",
    question: "Contoh penerapan <strong>substitusi</strong> pada pengendalian bahaya fisik/kimia adalah...",
    options: [
      "Membagikan earplug kepada operator",
      "Menggunakan minyak daripada merkuri pada barometer atau penyapuan basah pada debu timbal",
      "Membuat jadwal rotasi shift",
      "Menempelkan rambu peringatan"
    ],
    answer: 1,
    explanation: "Substitusi mengganti bahan/metode berbahaya dengan alternatif yang lebih aman (mis. penyapuan basah dibanding kering)."
  },
  {
    id: 16,
    topic: "Lingkungan Fisik",
    question: "Tiga alternatif utama dalam pengendalian <em>engineering</em> pada materi adalah...",
    options: [
      "Rotasi, pelatihan, dan MCU",
      "Isolasi, guarding, dan ventilasi",
      "Eliminasi, substitusi, dan APD",
      "Audit, denda, dan sanksi"
    ],
    answer: 1,
    explanation: "Pengendalian engineering meliputi isolasi (pembatas), guarding (mengurangi kontak/jarak), dan ventilasi."
  },

  // --- TOPIK 3: LINGKUNGAN KIMIA (17–24) ---
  {
    id: 17,
    topic: "Lingkungan Kimia",
    question: "Dasar hukum utama K3 lingkungan kerja terkait standar higiene industri dan pengukuran NAB di Indonesia adalah...",
    options: [
      "Permenaker No. 5 Tahun 2018",
      "PP No. 28 Tahun 2024",
      "UU No. 1 Tahun 1970 saja",
      "Permenkes No. 2 Tahun 2023"
    ],
    answer: 0,
    explanation: "Permenaker No. 5 Tahun 2018 mengatur K3 Lingkungan Kerja termasuk pengukuran Nilai Ambang Batas (NAB)."
  },
  {
    id: 18,
    topic: "Lingkungan Kimia",
    question: "Jalur masuk bahan kimia ke tubuh yang paling dominan dan berbahaya pada paparan kerja adalah...",
    options: [
      "Inhalasi",
      "Ingesti",
      "Injeksi",
      "Difusi osmotik kuku"
    ],
    answer: 0,
    explanation: "Inhalasi merupakan jalur paparan utama (disebut paling berbahaya ~90% pada slide) karena langsung menuju paru dan sirkulasi."
  },
  {
    id: 19,
    topic: "Lingkungan Kimia",
    question: "Kategori NAB untuk paparan singkat maksimal 15 menit yang tidak boleh terjadi lebih dari 4 kali sehari adalah...",
    options: [
      "TWA (8 jam)",
      "STEL / KPSD",
      "Ceiling (C)",
      "LD50"
    ],
    answer: 1,
    explanation: "STEL/KPSD berlaku untuk paparan singkat maks. 15 menit dengan frekuensi dibatasi (tidak lebih 4x sehari)."
  },
  {
    id: 20,
    topic: "Lingkungan Kimia",
    question: "Kadar bahan kimia yang tidak boleh terlampaui seketika (meski sesaat) disebut...",
    options: [
      "TWA",
      "STEL",
      "Ceiling (C)",
      "Rata-rata mingguan"
    ],
    answer: 2,
    explanation: "Nilai <em>Ceiling</em> (C) adalah kadar tertinggi yang tidak boleh dilampaui seketika."
  },
  {
    id: 21,
    topic: "Lingkungan Kimia",
    question: "Partikel sangat halus hasil kondensasi gas logam pada pengelasan bersuhu tinggi disebut...",
    options: [
      "Mist",
      "Fume",
      "Gas",
      "Granul"
    ],
    answer: 1,
    explanation: "<em>Fume</em> adalah partikel padat sangat halus hasil kondensasi uap/gas logam bersuhu tinggi."
  },
  {
    id: 22,
    topic: "Lingkungan Kimia",
    question: "Komponen utama sistem <em>Local Exhaust Ventilation</em> (LEV) yang menangkap uap/debu di sumbernya adalah...",
    options: [
      "Hood",
      "Earplug",
      "Spirometer",
      "Thermohygrometer"
    ],
    answer: 0,
    explanation: "LEV terdiri dari <em>hood</em> (penangkap di sumber), <em>duct</em> (saluran), <em>air cleaner</em>, dan <em>fan</em>."
  },
  {
    id: 23,
    topic: "Lingkungan Kimia",
    question: "Standar waktu tempuh maksimal fasilitas <em>emergency eyewash &amp; shower</em> dan prinsip pembilasan daruratnya adalah...",
    options: [
      "Maksimal 2 menit; bilas 30 detik",
      "Maksimal 10 detik dari area berisiko; bilas air mengalir minimal 15 menit",
      "Maksimal 5 menit; bilas dengan alkohol",
      "Tidak ada batas waktu selama ada APD"
    ],
    answer: 1,
    explanation: "Fasilitas darurat wajib terjangkau maks. 10 detik dan pembilasan dilakukan minimal 15 menit dengan air mengalir."
  },
  {
    id: 24,
    topic: "Lingkungan Kimia",
    question: "Pemeriksaan kesehatan khusus untuk memantau kapasitas paru pekerja terpapar debu dan uap logam adalah...",
    options: [
      "Audiometri nada murni",
      "Spirometri",
      "Tes buta warna Ishihara",
      "Elektrokardiografi istirahat"
    ],
    answer: 1,
    explanation: "Spirometri digunakan untuk memantau fungsi/kapasitas paru, dilengkapi <em>biological monitoring</em> (darah/urine)."
  },

  // --- TOPIK 4: LINGKUNGAN BIOLOGI (25–32) ---
  {
    id: 25,
    topic: "Lingkungan Biologi",
    question: "Bahaya biologi di tempat kerja secara garis besar terbagi menjadi dua kelompok, yaitu...",
    options: [
      "Fisik dan mekanik",
      "Infeksi dan non-infeksi",
      "Organik dan radioaktif",
      "Akut dan traumatik"
    ],
    answer: 1,
    explanation: "Bahaya biologi dibagi menjadi bahaya infeksi dan non-infeksi (organisme <em>viable</em>, racun biogenik, alergi biogenik)."
  },
  {
    id: 26,
    topic: "Lingkungan Biologi",
    question: "Contoh racun biogenik yang tercantum pada materi lingkungan kerja biologi adalah...",
    options: [
      "Endotoksin dan aflatoksin",
      "Benzena dan toluena",
      "Asam sulfat dan NaOH",
      "Karbon monoksida"
    ],
    answer: 0,
    explanation: "Racun biogenik meliputi endotoksin, aflatoksin, serta produk toksik bakterial/jamur."
  },
  {
    id: 27,
    topic: "Lingkungan Biologi",
    question: "Pekerja perkantoran dengan sistem pendingin ruangan yang tidak dirawat berisiko mengalami...",
    options: [
      "Silikosis akibat asbes",
      "<em>Humidifier fever</em> dan <em>Legionnaire's disease</em>",
      "Keracunan timbal akut",
      "Vibrasi white finger"
    ],
    answer: 1,
    explanation: "Air pada sistem pendingin yang tidak dibersihkan dapat memicu <em>humidifier fever</em> dan <em>Legionnaire's disease</em>."
  },
  {
    id: 28,
    topic: "Lingkungan Biologi",
    question: "Contoh penyakit akibat kerja pada sektor pertanian yang berkaitan dengan tanah dan mikroorganisme adalah...",
    options: [
      "Tetanus, leptospirosis, dan infeksi cacing",
      "Katarak inframerah",
      "Barotrauma selam",
      "Dermatitis radiasi"
    ],
    answer: 0,
    explanation: "Lingkungan tanah/pertanian berisiko menularkan tetanus, leptospirosis, cacing, serta mikotoksin."
  },
  {
    id: 29,
    topic: "Lingkungan Biologi",
    question: "Karakteristik dasar virus pada materi biologi kerja adalah...",
    options: [
      "Berukuran 16–300 nanometer dan membutuhkan sel inang untuk bereplikasi",
      "Selalu berbentuk batang berspora di tanah",
      "Termasuk protozoa bersel banyak",
      "Dapat bereplikasi bebas di air suling"
    ],
    answer: 0,
    explanation: "Virus berukuran sangat kecil (16–300 nm) dan wajib menginfeksi sel inang untuk bereplikasi."
  },
  {
    id: 30,
    topic: "Lingkungan Biologi",
    question: "Contoh penyakit akibat pajanan debu organik tumbuhan/serat pada materi adalah...",
    options: [
      "Byssinosis dan alergi/asma saluran napas",
      "Hepatitis A",
      "Anthrax kulit",
      "Rabies"
    ],
    answer: 0,
    explanation: "Debu organik (seperti kapas/kayu) dapat memicu alergi, asma, dan byssinosis."
  },
  {
    id: 31,
    topic: "Lingkungan Biologi",
    question: "Frekuensi minimal pembersihan debu pada sistem pendingin yang dianjurkan pada materi pencegahan bahaya biologi adalah...",
    options: [
      "Minimal satu kali setiap bulan",
      "Lima tahun sekali",
      "Hanya saat rusak total",
      "Dua kali seumur hidup"
    ],
    answer: 0,
    explanation: "Membersihkan debu pada sistem pendingin minimal sebulan sekali membantu menekan pertumbuhan mikroorganisme."
  },
  {
    id: 32,
    topic: "Lingkungan Biologi",
    question: "Pada studi kasus nelayan dan dermatosis kontak akibat kerja (DKAK), variabel yang memperkuat pengaruh faktor biologi adalah...",
    options: [
      "Masa kerja dan penggunaan APD",
      "Ketinggian gedung kantor",
      "Tekanan barometrik udara",
      "Warna seragam kerja"
    ],
    answer: 0,
    explanation: "Dalam abstrak studi kasus, masa kerja dan penggunaan APD berperan sebagai moderator terhadap kejadian DKAK."
  },

  // --- TOPIK 5: ERGONOMI & ANTROPOMETRI (33–40) ---
  {
    id: 33,
    topic: "Ergonomi",
    question: "Secara etimologis, istilah ergonomi berasal dari bahasa Yunani <em>ergon</em> dan <em>nomos</em> yang berarti...",
    options: [
      "Mesin dan kecepatan",
      "Kerja dan aturan/hukum",
      "Tubuh dan energi",
      "Ruang dan waktu"
    ],
    answer: 1,
    explanation: "<em>Ergon</em> berarti kerja dan <em>nomos</em> berarti aturan atau hukum sistem kerja."
  },
  {
    id: 34,
    topic: "Ergonomi",
    question: "Di Skandinavia dan Amerika Serikat, istilah yang setara dengan ergonomi pada materi berturut-turut adalah...",
    options: [
      "Bioteknologi (Skandinavia) dan Human Engineering / Human Factors Engineering (Amerika)",
      "Kinesiologi dan Toksikologi",
      "Higiene dan Sanitasi",
      "Antropologi dan Sosiologi"
    ],
    answer: 0,
    explanation: "Materi menyebutkan istilah Bioteknologi di Skandinavia dan Human Engineering / Human Factors Engineering di Amerika."
  },
  {
    id: 35,
    topic: "Ergonomi",
    question: "Manakah yang termasuk ke dalam <strong>prinsip kognitif</strong> ergonomi?",
    options: [
      "Tinggi meja sesuai siku",
      "Standarisasi, redundansi visual, pola jelas, dan umpan balik cepat",
      "Mengganti kursi kayu dengan besi",
      "Menambah beban angkat manual"
    ],
    answer: 1,
    explanation: "Prinsip kognitif mencakup standarisasi, <em>stereotype</em>, redundansi, pola, serta umpan balik cepat."
  },
  {
    id: 36,
    topic: "Ergonomi",
    question: "Tujuan utama pengaturan pencahayaan pada stasiun kerja komputer/VDU adalah...",
    options: [
      "Menghasilkan silau langsung ke mata operator",
      "Menghindari cahaya terang langsung/pantulan, menyeimbangkan kecerahan, dan mencukupi tugas non-layar",
      "Mematikan seluruh lampu ruangan",
      "Meningkatkan pantulan layar agar kontras"
    ],
    answer: 1,
    explanation: "Pencahayaan ergonomis menyeimbangkan kecerahan layar dan lingkungan serta mencegah silau/pantulan."
  },
  {
    id: 37,
    topic: "Ergonomi",
    question: "Disiplin ilmu yang menjadi fondasi ergonomi pada diagram materi antara lain...",
    options: [
      "Anatomi, fisiologi, psikologi, engineering, desain, dan manajemen",
      "Geologi, astronomi, dan botani",
      "Hukum perdata dan akuntansi",
      "Meteorologi dan oseanografi"
    ],
    answer: 0,
    explanation: "Ergonomi bersifat multidisiplin: anatomi, fisiologi, psikologi, engineering, desain, dan manajemen."
  },
  {
    id: 38,
    topic: "Ergonomi",
    question: "Kelompok pengukuran yang termasuk dalam <strong>antropometri posisi duduk</strong> adalah...",
    options: [
      "Tinggi lutut, lipat lutut-pantat, tinggi duduk, dan panjang lengan bawah",
      "Jarak vertek ke dagu saja",
      "Lebar tumit dan lingkar kaki",
      "Rentang depa berdiri penuh"
    ],
    answer: 0,
    explanation: "Antropometri duduk meliputi tinggi lutut, jarak pantat-lipat lutut, tinggi duduk, dan dimensi lengan bawah."
  },
  {
    id: 39,
    topic: "Ergonomi",
    question: "Intervensi sederhana untuk mengurangi risiko akibat duduk terlalu lama di stasiun kerja adalah...",
    options: [
      "Peregangan, istirahat periodik, dan kebiasaan kerja yang baik",
      "Menahan buang air hingga pulang",
      "Menurunkan tinggi monitor di bawah lutut",
      "Menghilangkan sandaran punggung"
    ],
    answer: 0,
    explanation: "Peregangan dan istirahat berkala membantu mengurangi kelelahan muskuloskeletal akibat postur statis."
  },
  {
    id: 40,
    topic: "Ergonomi",
    question: "Informasi yang perlu dikumpulkan sebelum mendesain tata letak stasiun kerja ergonomis meliputi...",
    options: [
      "Jumlah pekerja, struktur/unit kerja, aktivitas tiap unit &amp; pekerja, serta peralatan yang digunakan",
      "Hanya warna cat dinding kantor",
      "Harga saham perusahaan",
      "Jumlah cabang di luar negeri saja"
    ],
    answer: 0,
    explanation: "Desain layout stasiun kerja membutuhkan data jumlah pekerja, struktur organisasi, aktivitas, dan peralatan."
  }
];

// =========================================================================
// STATE MANAGEMENT & ENGINE KUIS (KONSISTEN DENGAN KESPRO.JS)
// =========================================================================
let ergonomiLanjutQuizPool = [];
let ergonomiLanjutCurrentIndex = 0;
let ergonomiLanjutUserAnswers = [];

function switchErgonomiLanjutMode(mode) {
  const materiSec = document.getElementById("el-materi-section");
  const kuisSec = document.getElementById("el-kuis-section");
  const btnMateri = document.getElementById("btn-el-mode-materi");
  const btnKuis = document.getElementById("btn-el-mode-kuis");
  if (!materiSec || !kuisSec || !btnMateri || !btnKuis) return;

  if (mode === "materi") {
    materiSec.classList.remove("hidden");
    kuisSec.classList.add("hidden");
    btnMateri.classList.add("active");
    btnKuis.classList.remove("active");
  } else {
    materiSec.classList.add("hidden");
    kuisSec.classList.remove("hidden");
    btnMateri.classList.remove("active");
    btnKuis.classList.add("active");
  }
}

function showErgonomiLanjutMateri(key, btnEl) {
  if (btnEl) {
    document.querySelectorAll("#el-topik-pills .pill-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const box = document.getElementById("el-materi-display");
  const item = ergonomiLanjutMateriData[key];
  if (!box || !item) return;

  box.innerHTML = `
    <h3 style="margin-top: 0; color: var(--accent-blue);">${item.title}</h3>
    <div class="info-box" style="margin-bottom: 1rem;">${item.ringkasan}</div>
    <div>${item.poin}</div>
  `;
}

function shuffleErgonomiLanjut(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startErgonomiLanjutQuiz() {
  ergonomiLanjutQuizPool = shuffleErgonomiLanjut(ergonomiLanjutQuizData);
  ergonomiLanjutCurrentIndex = 0;
  ergonomiLanjutUserAnswers = new Array(ergonomiLanjutQuizPool.length).fill(null);

  document.getElementById("quiz-start-screen-el").classList.add("hidden");
  document.getElementById("quiz-result-card-el").classList.add("hidden");
  document.getElementById("quiz-main-container-el").classList.remove("hidden");

  const totalEl = document.getElementById("quiz-total-num-el");
  if (totalEl) totalEl.textContent = ergonomiLanjutQuizPool.length;

  renderErgonomiLanjutPalette();
  renderErgonomiLanjutQuestion();
}

function renderErgonomiLanjutPalette() {
  const palette = document.getElementById("quiz-number-palette-el");
  if (!palette) return;
  palette.innerHTML = "";

  ergonomiLanjutQuizPool.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palette-btn";
    btn.textContent = idx + 1;

    if (idx === ergonomiLanjutCurrentIndex) btn.classList.add("active");
    if (ergonomiLanjutUserAnswers[idx] !== null) btn.classList.add("answered");

    btn.onclick = () => {
      ergonomiLanjutCurrentIndex = idx;
      renderErgonomiLanjutQuestion();
    };
    palette.appendChild(btn);
  });
}

function renderErgonomiLanjutQuestion() {
  renderErgonomiLanjutPalette();

  const item = ergonomiLanjutQuizPool[ergonomiLanjutCurrentIndex];
  const answeredCount = ergonomiLanjutUserAnswers.filter(a => a !== null).length;

  document.getElementById("quiz-topic-tag-el").textContent = item.topic;
  document.getElementById("quiz-current-num-el").textContent = ergonomiLanjutCurrentIndex + 1;
  document.getElementById("quiz-question-el").innerHTML = item.question;

  const progressFill = document.getElementById("quiz-progress-fill-el");
  if (progressFill) {
    progressFill.style.width = `${(answeredCount / ergonomiLanjutQuizPool.length) * 100}%`;
  }

  const optionsWrap = document.getElementById("quiz-options-el");
  optionsWrap.innerHTML = "";
  const saved = ergonomiLanjutUserAnswers[ergonomiLanjutCurrentIndex];

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt-btn";
    btn.innerHTML = `<span style="font-weight:700;color:var(--text-muted);">${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span>`;

    if (saved !== null) {
      btn.disabled = true;
      if (idx === item.answer) btn.classList.add("is-correct");
      if (saved === idx && idx !== item.answer) btn.classList.add("is-wrong");
    } else {
      btn.onclick = () => {
        ergonomiLanjutUserAnswers[ergonomiLanjutCurrentIndex] = idx;
        renderErgonomiLanjutQuestion();
      };
    }
    optionsWrap.appendChild(btn);
  });

  const feedbackBox = document.getElementById("quiz-feedback-el");
  if (saved !== null) {
    const ok = saved === item.answer;
    feedbackBox.className = "info-box";
    feedbackBox.style.cssText = ok
      ? "background-color: var(--success-bg); border-left: 4px solid var(--secondary-color);"
      : "background-color: var(--danger-bg); border-left: 4px solid var(--danger-color);";
    feedbackBox.innerHTML = `<strong>${ok ? "Jawaban Benar!" : "Kurang Tepat."}</strong> ${item.explanation}`;
    feedbackBox.classList.remove("hidden");
  } else {
    feedbackBox.className = "info-box hidden";
    feedbackBox.innerHTML = "";
  }

  const prevBtn = document.getElementById("quiz-prev-btn-el");
  const nextBtn = document.getElementById("quiz-next-btn-el");
  prevBtn.classList.toggle("hidden", ergonomiLanjutCurrentIndex === 0);
  nextBtn.textContent = ergonomiLanjutCurrentIndex === ergonomiLanjutQuizPool.length - 1
    ? "Lihat Hasil & Analisis Topik"
    : "Soal Selanjutnya \u2192";
}

function renderErgonomiLanjutResult() {
  document.getElementById("quiz-main-container-el").classList.add("hidden");
  document.getElementById("quiz-result-card-el").classList.remove("hidden");

  let correct = 0;
  const stats = {};

  ergonomiLanjutUserAnswers.forEach((ans, idx) => {
    const q = ergonomiLanjutQuizPool[idx];
    if (!stats[q.topic]) stats[q.topic] = { correct: 0, total: 0 };
    stats[q.topic].total++;
    if (ans === q.answer) {
      correct++;
      stats[q.topic].correct++;
    }
  });

  const pct = Math.round((correct / ergonomiLanjutQuizPool.length) * 100);
  document.getElementById("quiz-final-score-val-el").textContent = pct;

  let html = `<p style="margin-bottom:0.8rem;">Benar <strong>${correct} dari ${ergonomiLanjutQuizPool.length} soal</strong>.</p>`;
  html += `<div style="text-align:left;max-width:460px;margin:0 auto 1.25rem auto;padding:0.9rem;border-radius:10px;border:1px solid var(--border-color);">`;
  html += `<div style="font-weight:700;margin-bottom:0.5rem;">Evaluasi Penguasaan per Topik:</div>`;
  Object.entries(stats).forEach(([topic, s]) => {
    html += `<div style="display:flex;justify-content:space-between;padding:0.25rem 0;border-bottom:1px dashed var(--border-color);font-size:0.9rem;"><span>${topic}</span><strong>${s.correct}/${s.total}</strong></div>`;
  });
  html += `</div>`;
  document.getElementById("quiz-final-detail-el").innerHTML = html;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    showErgonomiLanjutMateri("manusia_sarpras");
    bindErgonomiLanjutButtons();
  });
} else {
  showErgonomiLanjutMateri("manusia_sarpras");
  bindErgonomiLanjutButtons();
}

function bindErgonomiLanjutButtons() {
  document.getElementById("quiz-prev-btn-el")?.addEventListener("click", () => {
    if (ergonomiLanjutCurrentIndex > 0) {
      ergonomiLanjutCurrentIndex--;
      renderErgonomiLanjutQuestion();
    }
  });

  document.getElementById("quiz-next-btn-el")?.addEventListener("click", () => {
    if (ergonomiLanjutCurrentIndex < ergonomiLanjutQuizPool.length - 1) {
      ergonomiLanjutCurrentIndex++;
      renderErgonomiLanjutQuestion();
    } else {
      renderErgonomiLanjutResult();
    }
  });

  document.getElementById("quiz-restart-btn-el")?.addEventListener("click", () => {
    document.getElementById("quiz-result-card-el").classList.add("hidden");
    document.getElementById("quiz-start-screen-el").classList.remove("hidden");
  });
}
