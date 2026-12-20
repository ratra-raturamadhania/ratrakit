// =========================================================================
// MODUL KESEHATAN REPRODUKSI LANJUT & SIKLUS HIDUP - RATRAKIT v2.0
// Full Bank Soal: 40 Soal Pilihan Ganda (TM 9–14, Buku KIA 2024 & SDIDTK)
// =========================================================================

const kesproMateriData = {
  persalinan: {
    title: "TM 9: Persalinan & Faktor 5P",
    ringkasan: "Persalinan cukup bulan terjadi pada usia kehamilan 37–42 minggu. Tanda persalinan sejati meliputi his asli teratur dan makin kuat, penipisan serta pembukaan serviks (0–10 cm), <em>bloody show</em>, dan ketuban pecah.",
    poin: `
      <ul>
        <li><strong>Faktor 5P:</strong> <em>Power</em>, <em>passage</em>, <em>passenger</em>, respons psikologis, dan penolong persalinan.</li>
        <li><strong>Kala I–IV:</strong> Pembukaan (laten &amp; aktif), kelahiran bayi (maks. 2 jam primipara, 1 jam multipara), pengeluaran plasenta (5–30 menit), pemulihan &plusmn;2 jam.</li>
        <li><strong>Tanda bahaya DJJ:</strong> Abnormal bila &lt;120 atau &gt;160 x/menit; observasi pascasalin di fasyankes &ge;24 jam (SPM Permenkes No. 6/2024).</li>
      </ul>
    `
  },
  nifas: {
    title: "TM 10: Masa Nifas & Kunjungan (KF1–KF4)",
    ringkasan: "Masa nifas berlangsung &plusmn;42 hari setelah lahirnya bayi dan plasenta (<em>puerperium dini, intermediate, remote</em>). Involusi uteri mengecil dari setinggi pusat (&plusmn;1.000 g) hingga &plusmn;50 g di 6 minggu disertai perubahan lokhea (rubra, sanguilenta, serosa, alba).",
    poin: `
      <ul>
        <li><strong>Jadwal KF:</strong> KF1 (6–48 jam), KF2 (hari 3–7), KF3 (hari 8–28), KF4 (hari 29–42).</li>
        <li><strong>Psikologis:</strong> <em>Taking in</em> (hari 1–2), <em>taking hold</em> (hari 3–10), <em>letting go</em> (&plusmn;hari ke-10).</li>
        <li><strong>Tanda bahaya:</strong> Perdarahan hebat, demam &gt;2 hari, lokhea berbau, nyeri kepala hebat/pandangan kabur/kejang, mastitis, atau pikiran menyakiti diri/bayi.</li>
      </ul>
    `
  },
  kia2024: {
    title: "TM 11: Buku KIA 2024 & KB Pascasalin",
    ringkasan: "Panduan 1000 HPK hingga anak usia 6 tahun: ANC min. 6x, USG, TTD/MMS, kelas ibu hamil, persalinan di fasyankes, IMD (&ge;1 jam), imunisasi, LiLA, dan pemantauan KMS/Z-score.",
    poin: `
      <ul>
        <li><strong>Kontrasepsi menyusui:</strong> Pilih yang tidak mengganggu ASI (IUD, implan progestin, MAL). Suntik 1 bulan (kombinasi estrogen) tidak disarankan.</li>
        <li><strong>Perawatan bayi:</strong> Tali pusat terbuka/kering; nomor darurat 119 (ambulans), 110 (polisi), 113 (damkar), 117 (bencana).</li>
      </ul>
    `
  },
  sdidtk: {
    title: "TM 12 & SDIDTK: Tumbuh Kembang Anak",
    ringkasan: "Pertumbuhan bersifat kuantitatif (BB, PB/TB, LK, IMT), sedangkan perkembangan bersifat kualitatif (motorik kasar, motorik halus, bahasa, sosial-kemandirian).",
    poin: `
      <ul>
        <li><strong>Kebutuhan 3A:</strong> <em>Asuh</em> (fisik/gizi/kesehatan), <em>Asih</em> (kasih sayang/kelekatan), <em>Asah</em> (stimulasi dini).</li>
        <li><strong>Jadwal skrining SDIDTK:</strong> 6, 9, 18, 24, 36, 48, 60, dan 72 bulan (KPSP, TDD, TDL, refleks merah, KMPE, M-CHAT-R, GPPH).</li>
        <li><strong>Interpretasi KPSP:</strong> 9–10 <em>Ya</em> (sesuai umur), 7–8 (meragukan &rarr; evaluasi ulang 2 minggu), &le;6 (kemungkinan penyimpangan &rarr; rujuk).</li>
      </ul>
    `
  },
  menyusui: {
    title: "TM 13: Menyusui & ASI Eksklusif",
    ringkasan: "ASI eksklusif 6 bulan (termasuk ASIP), IMD dalam 1 jam pertama, dan dilanjutkan hingga &ge;2 tahun bersama MPASI sesuai UU No. 17/2023 &amp; PP No. 28/2024.",
    poin: `
      <ul>
        <li><strong>Pelekatan benar:</strong> Badan bayi lurus menghadap payudara, mulut terbuka lebar, dagu menempel, areola atas lebih tampak.</li>
        <li><strong>Cukup ASI:</strong> Setelah hari ke-5 ditandai &ge;6 popok basah/hari, terdengar suara menelan, dan tren BB naik.</li>
        <li><strong>Susu formula:</strong> Hanya atas indikasi medis atau kondisi tertentu sesuai regulasi.</li>
      </ul>
    `
  },
  lansia: {
    title: "TM 14: Kesehatan Reproduksi Lansia",
    ringkasan: "Lansia (60+ tahun) tetap memiliki hak atas kesehatan reproduksi, intimasi, privasi, dan otonomi dalam pendekatan siklus hidup.",
    poin: `
      <ul>
        <li><strong>Perempuan:</strong> Menopause (12 bulan tanpa haid), GSM (sindrom urogenitalia menopause), penurunan massa tulang, risiko kardiometabolik.</li>
        <li><strong>Laki-laki:</strong> Penurunan testosteron bertahap, disfungsi ereksi (hindari kombinasi <em>PDE5 inhibitor</em> + nitrat), keluhan prostat.</li>
      </ul>
    `
  }
};

// =========================================================================
// BANK SOAL: 40 SOAL PILIHAN GANDA
// =========================================================================
const kesproQuizData = [
  // --- TOPIK 1: PERSALINAN (Soal 1–7) ---
  {
    id: 1,
    topic: "Persalinan",
    question: "Rentang usia kehamilan yang dikategorikan sebagai persalinan cukup bulan (aterm) adalah...",
    options: [
      "32–36 minggu",
      "37–42 minggu",
      "28–34 minggu",
      "42–45 minggu"
    ],
    answer: 1,
    explanation: "Persalinan cukup bulan adalah pengeluaran hasil konsepsi pada usia kehamilan 37–42 minggu."
  },
  {
    id: 2,
    topic: "Persalinan",
    question: "Manakah yang termasuk tanda persalinan sejati (<em>true labor</em>)?",
    options: [
      "Kontraksi tidak teratur dan hilang saat istirahat",
      "Penurunan kepala janin (<em>lightening</em>) tanpa perubahan serviks",
      "His asli yang teratur, makin kuat, disertai penipisan dan pembukaan serviks",
      "Rasa tidak nyaman di perut bawah tanpa <em>bloody show</em>"
    ],
    answer: 2,
    explanation: "Persalinan sejati ditandai kontraksi (his) teratur yang makin kuat serta disertai penipisan dan pembukaan serviks (0–10 cm)."
  },
  {
    id: 3,
    topic: "Persalinan",
    question: "Dalam faktor 5P persalinan, istilah <em>passenger</em> merujuk pada...",
    options: [
      "Kekuatan his dan dorongan mengejan ibu",
      "Jalan lahir berupa panggul dan jaringan lunak",
      "Janin (ukuran, presentasi, posisi, letak) beserta plasenta",
      "Respons psikologis dan pendamping persalinan"
    ],
    answer: 2,
    explanation: "<em>Passenger</em> adalah janin (termasuk plasenta dan selaput ketuban); <em>power</em> adalah tenaga/his, dan <em>passage</em> adalah jalan lahir."
  },
  {
    id: 4,
    topic: "Persalinan",
    question: "Batas waktu maksimal Kala II (pengeluaran bayi) pada ibu primipara dan multipara secara berurutan adalah...",
    options: [
      "1 jam primipara, 2 jam multipara",
      "2 jam primipara, 1 jam multipara",
      "30 menit primipara, 15 menit multipara",
      "4 jam primipara, 2 jam multipara"
    ],
    answer: 1,
    explanation: "Kala II berlangsung maksimal 2 jam pada primipara (kehamilan pertama) dan maksimal 1 jam pada multipara."
  },
  {
    id: 5,
    topic: "Persalinan",
    question: "Lama waktu normal pengeluaran plasenta pada Kala III persalinan adalah...",
    options: [
      "1–3 menit",
      "5–30 menit",
      "45–60 menit",
      "2 jam"
    ],
    answer: 1,
    explanation: "Kala III (pengeluaran plasenta) normalnya berlangsung antara 5 hingga 30 menit setelah bayi lahir."
  },
  {
    id: 6,
    topic: "Persalinan",
    question: "Rentang Denyut Jantung Janin (DJJ) abnormal yang wajib diwaspadai selama pemantauan persalinan adalah...",
    options: [
      "120–160 x/menit",
      "&lt;120 x/menit atau &gt;160 x/menit",
      "110–150 x/menit",
      "130–160 x/menit"
    ],
    answer: 1,
    explanation: "DJJ normal berkisar 120–160 x/menit. Nilai &lt;120 (bradikardia) atau &gt;160 x/menit (takikardia) merupakan tanda bahaya."
  },
  {
    id: 7,
    topic: "Persalinan",
    question: "Berdasarkan SPM Ibu Bersalin (Permenkes No. 6 Tahun 2024), berapa lama minimal observasi pascasalin di fasilitas kesehatan?",
    options: [
      "&ge;2 jam",
      "&ge;6 jam",
      "&ge;12 jam",
      "&ge;24 jam"
    ],
    answer: 3,
    explanation: "Program nasional SPM Ibu Bersalin menetapkan standar observasi minimal &ge;24 jam setelah persalinan."
  },

  // --- TOPIK 2: MASA NIFAS / POSTPARTUM (Soal 8–14) ---
  {
    id: 8,
    topic: "Nifas",
    question: "Masa nifas (postpartum) berlangsung selama kurang lebih...",
    options: [
      "14 hari setelah persalinan",
      "28 hari setelah persalinan",
      "42 hari (6 minggu) setelah lahirnya bayi dan plasenta",
      "90 hari setelah persalinan"
    ],
    answer: 2,
    explanation: "Masa nifas berlangsung &plusmn;42 hari (6 minggu), terbagi menjadi <em>puerperium dini</em>, <em>intermediate</em>, dan <em>remote</em>."
  },
  {
    id: 9,
    topic: "Nifas",
    question: "Urutan perubahan cairan nifas (lokhea) dari hari pertama hingga selesai masa nifas yang benar adalah...",
    options: [
      "Alba &rarr; Serosa &rarr; Sanguilenta &rarr; Rubra",
      "Rubra &rarr; Sanguilenta &rarr; Serosa &rarr; Alba",
      "Sanguilenta &rarr; Rubra &rarr; Alba &rarr; Serosa",
      "Serosa &rarr; Rubra &rarr; Sanguilenta &rarr; Alba"
    ],
    answer: 1,
    explanation: "Urutan lokhea: <strong>rubra</strong> (merah segar) &rarr; <strong>sanguilenta</strong> (merah kecokelatan) &rarr; <strong>serosa</strong> (kuning kecokelatan) &rarr; <strong>alba</strong> (putih)."
  },
  {
    id: 10,
    topic: "Nifas",
    question: "Pada proses laktasi, dua hormon utama yang berperan dalam produksi ASI dan refleks pengeluaran ASI (<em>let-down reflex</em>) secara berurutan adalah...",
    options: [
      "Estrogen dan progesteron",
      "Prolaktin dan oksitosin",
      "Oksitosin dan prolaktin",
      "FSH dan LH"
    ],
    answer: 1,
    explanation: "<strong>Prolaktin</strong> merangsang produksi ASI, sedangkan <strong>oksitosin</strong> memicu refleks keluarnya ASI (<em>let-down reflex</em>)."
  },
  {
    id: 11,
    topic: "Nifas",
    question: "Fase psikologis masa nifas (hari ke-3 s/d ke-10) saat ibu mulai berinisiatif, aktif belajar merawat bayi, dan membutuhkan penguatan adalah...",
    options: [
      "<em>Taking in</em>",
      "<em>Taking hold</em>",
      "<em>Letting go</em>",
      "<em>Puerperium remote</em>"
    ],
    answer: 1,
    explanation: "<em>Taking in</em> (hari 1–2) ibu fokus pada diri sendiri; <strong><em>taking hold</em> (hari 3–10)</strong> ibu aktif belajar merawat bayi; <em>letting go</em> (&plusmn;hari ke-10) menerima peran baru."
  },
  {
    id: 12,
    topic: "Nifas",
    question: "Berdasarkan pedoman jadwal kunjungan nifas, KF2 dilaksanakan pada...",
    options: [
      "6–48 jam postpartum",
      "Hari ke-3 sampai hari ke-7 postpartum",
      "Hari ke-8 sampai hari ke-28 postpartum",
      "Hari ke-29 sampai hari ke-42 postpartum"
    ],
    answer: 1,
    explanation: "Urutan kunjungan nifas: KF1 (6–48 jam), <strong>KF2 (hari 3–7)</strong>, KF3 (hari 8–28), dan KF4 (hari 29–42)."
  },
  {
    id: 13,
    topic: "Nifas",
    question: "Seorang ibu nifas hari ke-5 datang dengan demam 3 hari, lokhea berbau tidak sedap, dan nyeri perut bagian bawah. Kondisi ini termasuk...",
    options: [
      "Adaptasi normal fase <em>taking in</em>",
      "Tanda bahaya nifas yang mengarah pada infeksi dan memerlukan penanganan segera",
      "Efek samping normal involusi uteri",
      "Gejala normal <em>baby blues</em>"
    ],
    answer: 1,
    explanation: "Demam &gt;2 hari disertai lokhea berbau dan nyeri tekan abdomen adalah tanda bahaya nifas (curiga infeksi nifas)."
  },
  {
    id: 14,
    topic: "Nifas",
    question: "Pada involusi uteri normal, berat uterus saat baru lahir setinggi pusat (&plusmn;1.000 g) akan mengecil menjadi sekitar berapa gram pada minggu ke-6?",
    options: [
      "500 gram",
      "250 gram",
      "50 gram",
      "10 gram"
    ],
    answer: 2,
    explanation: "Uterus berinvolusi dari &plusmn;1.000 g sesaat setelah lahir hingga mengecil dan tidak teraba (&plusmn;50 g) pada 6 minggu postpartum."
  },

  // --- TOPIK 3: BUKU KIA 2024 (Soal 15–21) ---
  {
    id: 15,
    topic: "Buku KIA 2024",
    question: "Menurut Buku KIA 2024, minimal berapa kali kunjungan pemeriksaan kehamilan (ANC) yang direkomendasikan selama kehamilan?",
    options: [
      "Minimal 2 kali",
      "Minimal 4 kali",
      "Minimal 6 kali",
      "Minimal 10 kali"
    ],
    answer: 2,
    explanation: "Standar pelayanan kehamilan di Buku KIA 2024 menetapkan ANC minimal 6 kali beserta USG, TTD/MMS, dan kelas ibu hamil."
  },
  {
    id: 16,
    topic: "Buku KIA 2024",
    question: "Berapa lama durasi minimal kontak kulit ke kulit pada Inisiasi Menyusu Dini (IMD) segera setelah bayi lahir?",
    options: [
      "15 menit",
      "30 menit",
      "Minimal 1 jam",
      "3 jam"
    ],
    answer: 2,
    explanation: "IMD dilakukan dengan kontak kulit ke kulit langsung antara ibu dan bayi minimal selama 1 jam."
  },
  {
    id: 17,
    topic: "Buku KIA 2024",
    question: "Jenis kontrasepsi pascasalin yang TIDAK disarankan untuk ibu menyusui karena dapat mengganggu produksi ASI adalah...",
    options: [
      "IUD (AKDR)",
      "Implan progestin",
      "Suntik 1 bulan (kombinasi estrogen)",
      "Metode Amenorea Laktasi (MAL)"
    ],
    answer: 2,
    explanation: "Suntik 1 bulan mengandung estrogen yang dapat menekan produksi ASI sehingga tidak disarankan bagi ibu menyusui."
  },
  {
    id: 18,
    topic: "Buku KIA 2024",
    question: "Cara perawatan tali pusat bayi baru lahir yang tepat sesuai panduan Buku KIA 2024 adalah...",
    options: [
      "Ditutup rapat dengan kain kasa basah setiap hari",
      "Dirawat terbuka dan tetap kering",
      "Diolesi ramuan tradisional agar cepat kering",
      "Direndam alkohol 90% setiap 2 jam"
    ],
    answer: 1,
    explanation: "Tali pusat bayi baru lahir dirawat secara terbuka dan kering tanpa membubuhkan ramuan atau cairan tertentu."
  },
  {
    id: 19,
    topic: "Buku KIA 2024",
    question: "Nomor layanan darurat ambulans/kesehatan di Indonesia yang tercantum dalam Buku KIA 2024 adalah...",
    options: [
      "110",
      "113",
      "117",
      "119"
    ],
    answer: 3,
    explanation: "Nomor darurat: <strong>119</strong> (ambulans/kesehatan), 110 (polisi), 113 (damkar), dan 117 (bencana)."
  },
  {
    id: 20,
    topic: "Buku KIA 2024",
    question: "Pada fase MPASI (mulai usia 6 bulan), jenis zat gizi yang sangat ditekankan dalam Buku KIA 2024 untuk mencegah stunting adalah...",
    options: [
      "Gula tambahan dan penyedap rasa",
      "Protein hewani",
      "Makanan cepat saji",
      "Air tajin dan susu kental manis"
    ],
    answer: 1,
    explanation: "MPASI kaya protein hewani sangat dianjurkan bersama kelanjutan pemberian ASI hingga usia &ge;2 tahun."
  },
  {
    id: 21,
    topic: "Buku KIA 2024",
    question: "Berapa kali minimal kunjungan nifas (KF) yang dianjurkan bagi ibu setelah melahirkan?",
    options: [
      "Minimal 1 kali",
      "Minimal 2 kali",
      "Minimal 3 kali",
      "Minimal 4 kali"
    ],
    answer: 3,
    explanation: "Buku KIA 2024 menganjurkan minimal 4 kali kunjungan nifas (KF1 sampai KF4)."
  },

  // --- TOPIK 4: TUMBUH KEMBANG & SDIDTK (Soal 22–28) ---
  {
    id: 22,
    topic: "Tumbuh Kembang",
    question: "Manakah pernyataan yang tepat untuk membedakan konsep 'tumbuh' dan 'kembang' pada anak?",
    options: [
      "Tumbuh bersifat kualitatif, kembang bersifat kuantitatif",
      "Tumbuh bersifat kuantitatif (BB, PB/TB, LK), kembang bersifat kualitatif (motorik, bahasa, sosial)",
      "Keduanya hanya diukur menggunakan timbangan berat badan",
      "Tumbuh hanya terjadi pada otak, kembang hanya terjadi pada tulang"
    ],
    answer: 1,
    explanation: "<strong>Pertumbuhan</strong> adalah perubahan kuantitatif (ukuran fisik), sedangkan <strong>perkembangan</strong> adalah perubahan kualitatif (fungsi dan keterampilan)."
  },
  {
    id: 23,
    topic: "Tumbuh Kembang",
    question: "Kebutuhan dasar tumbuh kembang anak yang mencakup kasih sayang, rasa aman, dan ikatan emosional yang stabil disebut...",
    options: [
      "Asuh",
      "Asih",
      "Asah",
      "Skrining"
    ],
    answer: 1,
    explanation: "Kebutuhan 3A: <em>Asuh</em> (fisik/gizi/kesehatan), <strong><em>Asih</em> (kasih sayang/rasa aman)</strong>, dan <em>Asah</em> (stimulasi dini)."
  },
  {
    id: 24,
    topic: "Tumbuh Kembang",
    question: "Berikut ini yang termasuk dalam kebutuhan dasar <strong>Asah</strong> adalah...",
    options: [
      "Pemberian imunisasi lengkap dan makanan bergizi",
      "Pelukan hangat dan perhatian emosional dari orang tua",
      "Stimulasi dini melalui bermain, bicara, dan latihan motorik",
      "Pemeriksaan berat badan bulanan di posyandu"
    ],
    answer: 2,
    explanation: "<strong>Asah</strong> adalah stimulasi dini untuk mengoptimalkan kemampuan motorik, bahasa, kognitif, dan kemandirian anak."
  },
  {
    id: 25,
    topic: "SDIDTK",
    question: "Manakah jadwal usia skrining rutin SDIDTK pada anak balita dan prasekolah yang benar?",
    options: [
      "6, 9, 18, 24, 36, 48, 60, 72 bulan",
      "1, 2, 3, 4, 5, 6 bulan saja",
      "12, 24, 36, 48, 84 bulan",
      "Hanya dilakukan saat anak berusia 5 tahun"
    ],
    answer: 0,
    explanation: "Jadwal skrining rutin SDIDTK dilakukan pada usia 6, 9, 18, 24, 36, 48, 60, dan 72 bulan."
  },
  {
    id: 26,
    topic: "SDIDTK",
    question: "Hasil pemeriksaan KPSP pada seorang balita menunjukkan skor 8 jawaban 'Ya'. Interpretasi dan tindak lanjutnya adalah...",
    options: [
      "Perkembangan sesuai umur; lanjutkan stimulasi rutin",
      "Perkembangan meragukan; lakukan stimulasi intensif dan evaluasi ulang 2 minggu kemudian",
      "Kemungkinan penyimpangan; rujuk segera ke fasilitas rujukan",
      "Tidak perlu dipantau kembali hingga masuk sekolah dasar"
    ],
    answer: 1,
    explanation: "Interpretasi KPSP: 9–10 <em>Ya</em> = sesuai umur; <strong>7–8 = meragukan</strong> (evaluasi ulang 2 minggu); &le;6 = kemungkinan penyimpangan (rujuk)."
  },
  {
    id: 27,
    topic: "SDIDTK",
    question: "Seorang anak usia 18 bulan diperiksa dengan KPSP dan hanya memperoleh 6 jawaban 'Ya'. Langkah tindak lanjut yang tepat adalah...",
    options: [
      "Beri pujian kepada ibu karena perkembangan sesuai umur",
      "Tunggu hingga usia 36 bulan baru diperiksa ulang",
      "Terdapat kemungkinan penyimpangan; rujuk ke fasilitas kesehatan rujukan",
      "Hentikan pemberian MPASI dan ganti dengan susu formula"
    ],
    answer: 2,
    explanation: "Skor KPSP &le;6 jawaban 'Ya' menunjukkan kemungkinan ada penyimpangan perkembangan sehingga harus segera dirujuk."
  },
  {
    id: 28,
    topic: "SDIDTK",
    question: "Instrumen deteksi dini dalam SDIDTK yang digunakan untuk skrining risiko autisme pada anak usia 18–30 bulan adalah...",
    options: [
      "GPPH",
      "M-CHAT-R",
      "TDL",
      "KMS"
    ],
    answer: 1,
    explanation: "<strong>M-CHAT-R</strong> digunakan untuk deteksi dini risiko autisme; GPPH untuk gangguan pemusatan perhatian/hiperaktivitas; TDL untuk daya lihat."
  },

  // --- TOPIK 5: MENYUSUI & ASI EKSKLUSIF (Soal 29–34) ---
  {
    id: 29,
    topic: "Menyusui & ASI",
    question: "Rekomendasi lama pemberian ASI eksklusif yang benar adalah...",
    options: [
      "4 bulan pertama tanpa tambahan apa pun",
      "6 bulan pertama (termasuk ASIP), kemudian dilanjutkan hingga &ge;2 tahun bersama MPASI",
      "6 bulan pertama tetapi diselingi air putih setiap hari",
      "12 bulan tanpa makanan pendamping"
    ],
    answer: 1,
    explanation: "ASI eksklusif diberikan selama 6 bulan pertama (termasuk ASI perah/ASIP) dan dilanjutkan hingga &ge;2 tahun bersama MPASI."
  },
  {
    id: 30,
    topic: "Menyusui & ASI",
    question: "Manakah tanda posisi dan pelekatan menyusui yang BENAR?",
    options: [
      "Hanya puting yang masuk ke mulut bayi dan terdengar suara decakan",
      "Badan bayi miring menjauhi ibu dan dagu tidak menempel",
      "Posisi badan lurus menghadap payudara, mulut terbuka lebar, dan areola atas lebih tampak",
      "Bibir bawah bayi terlipat ke dalam"
    ],
    answer: 2,
    explanation: "Pelekatan efektif ditandai tubuh bayi lurus menghadap ibu, mulut terbuka lebar, dagu menempel payudara, dan areola bagian atas lebih banyak terlihat dibanding bawah."
  },
  {
    id: 31,
    topic: "Menyusui & ASI",
    question: "Salah satu indikator objektif bahwa bayi baru lahir (setelah hari ke-5) mendapatkan cukup ASI adalah...",
    options: [
      "Menangis terus setiap 30 menit",
      "Minimal 6 popok basah per hari",
      "Payudara ibu selalu terasa bengkak dan keras sepanjang hari",
      "Bayi tidur terus lebih dari 10 jam tanpa menyusu"
    ],
    answer: 1,
    explanation: "Setelah hari ke-5, kecukupan ASI ditandai &ge;6 popok basah/hari, terdengar suara menelan, dan tren berat badan bayi naik."
  },
  {
    id: 32,
    topic: "Menyusui & ASI",
    question: "Regulasi terbaru yang menjadi landasan perlindungan menyusui dan pembatasan susu formula bayi di Indonesia adalah...",
    options: [
      "UU No. 17 Tahun 2023 &amp; PP No. 28 Tahun 2024",
      "UU No. 1 Tahun 1970",
      "Permenkes No. 6 Tahun 2024 tentang Gizi Remaja",
      "Perpres tentang Jaminan Kecelakaan Kerja"
    ],
    answer: 0,
    explanation: "Dukungan ASI eksklusif dan pembatasan susu formula diatur dalam UU No. 17 Tahun 2023 dan PP No. 28 Tahun 2024."
  },
  {
    id: 33,
    topic: "Menyusui & ASI",
    question: "Berdasarkan regulasi tersebut, pemberian susu formula kepada bayi di bawah usia 6 bulan hanya diperbolehkan jika...",
    options: [
      "Ibu merasa ASI belum deras di hari pertama melahirkan",
      "Atas permintaan keluarga tanpa pemeriksaan tenaga kesehatan",
      "Terdapat indikasi medis atau kondisi tertentu sesuai ketentuan",
      "Bayi sering terbangun pada malam hari"
    ],
    answer: 2,
    explanation: "Susu formula untuk bayi &lt;6 bulan hanya boleh diberikan atas indikasi medis atau kondisi tertentu sesuai ketentuan peraturan."
  },
  {
    id: 34,
    topic: "Menyusui & ASI",
    question: "Mengapa kontrasepsi hormonal kombinasi estrogen perlu dihindari oleh ibu menyusui?",
    options: [
      "Dapat memicu infeksi tali pusat pada bayi",
      "Dapat menurunkan produksi ASI",
      "Menyebabkan bayi tidur berlebihan",
      "Menghambat refleks menelan pada bayi"
    ],
    answer: 1,
    explanation: "Kandungan estrogen pada kontrasepsi kombinasi dapat menekan produksi ASI ibu menyusui."
  },

  // --- TOPIK 6: KESEHATAN REPRODUKSI LANSIA (Soal 35–40) ---
  {
    id: 35,
    topic: "Kesehatan Lansia",
    question: "Batasan usia penduduk yang dikategorikan sebagai lanjut usia (lansia) adalah...",
    options: [
      "45 tahun ke atas",
      "50 tahun ke atas",
      "60 tahun ke atas",
      "70 tahun ke atas"
    ],
    answer: 2,
    explanation: "Dalam pendekatan siklus hidup kesehatan reproduksi, lansia didefinisikan sebagai penduduk usia 60+ tahun."
  },
  {
    id: 36,
    topic: "Kesehatan Lansia",
    question: "Definisi klinis menopause pada perempuan adalah...",
    options: [
      "Siklus haid tidak teratur selama 3 bulan",
      "Tidak mengalami haid selama 12 bulan berturut-turut",
      "Berhentinya haid sementara akibat stres kerja",
      "Usia di atas 40 tahun meskipun masih haid teratur"
    ],
    answer: 1,
    explanation: "Menopause ditegakkan setelah perempuan tidak mengalami menstruasi selama 12 bulan berturut-turut."
  },
  {
    id: 37,
    topic: "Kesehatan Lansia",
    question: "Keluhan kekeringan vagina, iritasi, dan gangguan berkemih akibat penurunan estrogen pada perempuan menopause dikenal sebagai...",
    options: [
      "Sindrom Urogenitalia Menopause (GSM)",
      "Sindrom Nefrotik",
      "Ketoasidosis",
      "Preeklamsia"
    ],
    answer: 0,
    explanation: "GSM (<em>Genitourinary Syndrome of Menopause</em>) mencakup perubahan vagina dan saluran kemih akibat defisiensi estrogen."
  },
  {
    id: 38,
    topic: "Kesehatan Lansia",
    question: "Pada laki-laki lansia, mengapa penggunaan obat disfungsi ereksi golongan <em>PDE5 inhibitor</em> harus diwaspadai?",
    options: [
      "Dapat menyebabkan menopause dini pada pasangan",
      "Kontraindikasi dikombinasikan dengan obat nitrat karena risiko hipotensi berat",
      "Menurunkan massa tulang secara mendadak",
      "Meningkatkan risiko infeksi saluran napas atas"
    ],
    answer: 1,
    explanation: "Kombinasi <em>PDE5 inhibitor</em> dengan obat nitrat (sering dipakai pasien jantung) berbahaya karena dapat memicu penurunan tekanan darah ekstrem."
  },
  {
    id: 39,
    topic: "Kesehatan Lansia",
    question: "Pernyataan manakah yang BENAR terkait hak dan layanan kesehatan reproduksi pada lansia?",
    options: [
      "Lansia tidak lagi memiliki hak atas privasi dan otonomi tubuh",
      "Lansia tidak memiliki risiko tertular Infeksi Menular Seksual (IMS)",
      "Gangguan dasar panggul pada lansia tidak boleh dinormalisasi dan perlu ditangani",
      "Seluruh informasi medis lansia wajib dibuka ke masyarakat umum"
    ],
    answer: 2,
    explanation: "Risiko IMS tetap ada pada lansia, hak privasi/otonomi harus dihormati, dan gangguan dasar panggul tidak boleh dianggap hal wajar."
  },
  {
    id: 40,
    topic: "Kesehatan Lansia",
    question: "Selain keluhan reproduksi, perubahan kesehatan lain yang meningkat risikonya setelah menopause pada perempuan lansia adalah...",
    options: [
      "Penurunan massa tulang dan risiko kardiometabolik",
      "Peningkatan tajam hormon estrogen",
      "Berhentinya seluruh fungsi ginjal secara normal",
      "Meningkatnya risiko kehamilan kembar spontan"
    ],
    answer: 0,
    explanation: "Setelah menopause, penurunan estrogen berkontribusi pada penurunan massa tulang (osteoporosis) serta peningkatan risiko kardiometabolik."
  }
];

// =========================================================================
// STATE MANAGEMENT & ENGINE KUIS (KONSISTEN DENGAN BIOSTAT2.JS)
// =========================================================================
let kesproQuizPool = [];
let kesproCurrentIndex = 0;
let kesproUserAnswers = [];

function switchKesproMode(mode) {
  const materiSec = document.getElementById("kespro-materi-section");
  const kuisSec = document.getElementById("kespro-kuis-section");
  const btnMateri = document.getElementById("btn-kespro-mode-materi");
  const btnKuis = document.getElementById("btn-kespro-mode-kuis");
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

function showKesproMateri(key, btnEl) {
  if (btnEl) {
    document.querySelectorAll("#kespro-topik-pills .pill-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const box = document.getElementById("kespro-materi-display");
  const item = kesproMateriData[key];
  if (!box || !item) return;

  box.innerHTML = `
    <h3 style="margin-top: 0; color: var(--accent-blue);">${item.title}</h3>
    <div class="info-box" style="margin-bottom: 1rem;">${item.ringkasan}</div>
    <div>${item.poin}</div>
  `;
}

function shuffleKespro(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startKesproQuiz() {
  kesproQuizPool = shuffleKespro(kesproQuizData);
  kesproCurrentIndex = 0;
  kesproUserAnswers = new Array(kesproQuizPool.length).fill(null);

  document.getElementById("quiz-start-screen-kespro").classList.add("hidden");
  document.getElementById("quiz-result-card-kespro").classList.add("hidden");
  document.getElementById("quiz-main-container-kespro").classList.remove("hidden");

  const totalEl = document.getElementById("quiz-total-num-kespro");
  if (totalEl) totalEl.textContent = kesproQuizPool.length;

  renderKesproPalette();
  renderKesproQuestion();
}

function renderKesproPalette() {
  const palette = document.getElementById("quiz-number-palette-kespro");
  if (!palette) return;
  palette.innerHTML = "";

  kesproQuizPool.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palette-btn";
    btn.textContent = idx + 1;

    if (idx === kesproCurrentIndex) btn.classList.add("active");
    if (kesproUserAnswers[idx] !== null) btn.classList.add("answered");

    btn.onclick = () => {
      kesproCurrentIndex = idx;
      renderKesproQuestion();
    };
    palette.appendChild(btn);
  });
}

function renderKesproQuestion() {
  renderKesproPalette();

  const item = kesproQuizPool[kesproCurrentIndex];
  const answeredCount = kesproUserAnswers.filter(a => a !== null).length;

  document.getElementById("quiz-topic-tag-kespro").textContent = item.topic;
  document.getElementById("quiz-current-num-kespro").textContent = kesproCurrentIndex + 1;
  document.getElementById("quiz-question-kespro").innerHTML = item.question;

  const progressFill = document.getElementById("quiz-progress-fill-kespro");
  if (progressFill) {
    progressFill.style.width = `${(answeredCount / kesproQuizPool.length) * 100}%`;
  }

  const optionsWrap = document.getElementById("quiz-options-kespro");
  optionsWrap.innerHTML = "";
  const saved = kesproUserAnswers[kesproCurrentIndex];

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
        kesproUserAnswers[kesproCurrentIndex] = idx;
        renderKesproQuestion();
      };
    }
    optionsWrap.appendChild(btn);
  });

  const feedbackBox = document.getElementById("quiz-feedback-kespro");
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

  const prevBtn = document.getElementById("quiz-prev-btn-kespro");
  const nextBtn = document.getElementById("quiz-next-btn-kespro");
  prevBtn.classList.toggle("hidden", kesproCurrentIndex === 0);
  nextBtn.textContent = kesproCurrentIndex === kesproQuizPool.length - 1
    ? "Lihat Hasil & Analisis Topik"
    : "Soal Selanjutnya \u2192";
}

function renderKesproResult() {
  document.getElementById("quiz-main-container-kespro").classList.add("hidden");
  document.getElementById("quiz-result-card-kespro").classList.remove("hidden");

  let correct = 0;
  const stats = {};

  kesproUserAnswers.forEach((ans, idx) => {
    const q = kesproQuizPool[idx];
    if (!stats[q.topic]) stats[q.topic] = { correct: 0, total: 0 };
    stats[q.topic].total++;
    if (ans === q.answer) {
      correct++;
      stats[q.topic].correct++;
    }
  });

  const pct = Math.round((correct / kesproQuizPool.length) * 100);
  document.getElementById("quiz-final-score-val-kespro").textContent = pct;

  let html = `<p style="margin-bottom:0.8rem;">Benar <strong>${correct} dari ${kesproQuizPool.length} soal</strong>.</p>`;
  html += `<div style="text-align:left;max-width:460px;margin:0 auto 1.25rem auto;padding:0.9rem;border-radius:10px;border:1px solid var(--border-color);">`;
  html += `<div style="font-weight:700;margin-bottom:0.5rem;">Evaluasi Penguasaan per Topik:</div>`;
  Object.entries(stats).forEach(([topic, s]) => {
    html += `<div style="display:flex;justify-content:space-between;padding:0.25rem 0;border-bottom:1px dashed var(--border-color);font-size:0.9rem;"><span>${topic}</span><strong>${s.correct}/${s.total}</strong></div>`;
  });
  html += `</div>`;
  document.getElementById("quiz-final-detail-kespro").innerHTML = html;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    showKesproMateri("persalinan");
    bindKesproButtons();
  });
} else {
  showKesproMateri("persalinan");
  bindKesproButtons();
}

function bindKesproButtons() {
  document.getElementById("quiz-prev-btn-kespro")?.addEventListener("click", () => {
    if (kesproCurrentIndex > 0) {
      kesproCurrentIndex--;
      renderKesproQuestion();
    }
  });

  document.getElementById("quiz-next-btn-kespro")?.addEventListener("click", () => {
    if (kesproCurrentIndex < kesproQuizPool.length - 1) {
      kesproCurrentIndex++;
      renderKesproQuestion();
    } else {
      renderKesproResult();
    }
  });

  document.getElementById("quiz-restart-btn-kespro")?.addEventListener("click", () => {
    document.getElementById("quiz-result-card-kespro").classList.add("hidden");
    document.getElementById("quiz-start-screen-kespro").classList.remove("hidden");
  });
}
