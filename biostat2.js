// =========================================================================
// MODUL BIOSTATISTIK INFERENSIAL (TM 8 - TM 13) - RATRAKIT v2.0
// Materi & Bank Soal Latsol PPT (TM 8 s/d TM 13)
// =========================================================================

const biostat2MateriData = {
  tm8: {
    title: "TM 8: Uji Pendugaan Parameter Z (Estimasi)",
    kapan: "Memperkirakan nilai parameter populasi (rata-rata \\(\\mu\\) atau proporsi \\(P\\)) menggunakan data statistik sampel melalui Estimasi Titik atau Estimasi Selang (Confidence Interval / CI 90%, 95%, 99%).",
    rumus: `
      <p><strong>1. CI Rata-rata (\\(\\sigma\\) populasi diketahui):</strong></p>
      $$\\bar{x} - Z_{\\frac{\\alpha}{2}} \\cdot SE \\le \\mu \\le \\bar{x} + Z_{\\frac{\\alpha}{2}} \\cdot SE, \\quad SE = \\frac{\\sigma}{\\sqrt{n}}$$
      <p><strong>2. CI Rata-rata (\\(\\sigma\\) populasi tidak diketahui):</strong></p>
      $$\\bar{x} - t \\cdot SE \\le \\mu \\le \\bar{x} + t \\cdot SE, \\quad SE = \\frac{s}{\\sqrt{n}}, \\quad df = n - 1$$
      <p><strong>3. CI Proporsi (Variabel Kategorik):</strong></p>
      $$p - Z_{\\frac{\\alpha}{2}}\\sqrt{\\frac{p(1-p)}{n}} \\le P \\le p + Z_{\\frac{\\alpha}{2}}\\sqrt{\\frac{p(1-p)}{n}}$$
    `,
    tabel: "<strong>Nilai Z Kritis:</strong> CI 90% = <strong>1,645</strong> (atau 1,64) | CI 95% = <strong>1,96</strong> | CI 99% = <strong>2,576</strong> (atau 2,58).<br><strong>Cara mempersempit rentang interval:</strong> Memperkecil CI (misal 95% &rarr; 90%), memperbesar jumlah sampel (\\(n\\)), dan menerapkan kriteria inklusi."
  },
  tm9: {
    title: "TM 9: Konsep Dasar Uji Hipotesis",
    kapan: "Menguji pernyataan sementara (hipotesis) mengenai parameter populasi. <strong>Kesalahan Tipe I (\\(\\alpha\\)):</strong> menolak \\(H_0\\) yang benar. <strong>Kesalahan Tipe II (\\(\\beta\\)):</strong> gagal menolak \\(H_0\\) yang salah.",
    rumus: `
      <ul>
        <li><strong>Two-Tailed (2 Arah):</strong> \\(H_0: \\mu = \\mu_0\\) vs \\(H_a: \\mu \\neq \\mu_0\\)</li>
        <li><strong>One-Tailed (1 Arah):</strong> \\(H_0: \\mu = \\mu_0\\) vs \\(H_a: \\mu > \\mu_0\\) atau \\(H_a: \\mu < \\mu_0\\)</li>
      </ul>
      <p><strong>1. Uji Beda Mean 1 Sampel (\\(\\sigma\\) diketahui &rarr; Uji Z):</strong> $$Z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}}$$</p>
      <p><strong>2. Uji Beda Mean 1 Sampel (\\(\\sigma\\) tidak diketahui &rarr; Uji t):</strong> $$t = \\frac{\\bar{x} - \\mu}{s / \\sqrt{n}}, \\quad df = n - 1$$</p>
      <p><strong>3. Uji Beda Proporsi 1 Sampel:</strong> $$Z = \\frac{p - P}{\\sqrt{(P \\cdot Q)/n}}, \\quad Q = 1 - P$$</p>
    `,
    tabel: "<strong>Keputusan Uji:</strong> \\(H_0\\) ditolak jika <strong>nilai hitung &ge; nilai tabel</strong> atau <strong>p-value &le; \\(\\alpha\\)</strong>. Jika nilai hitung &lt; nilai tabel, maka \\(H_0\\) gagal ditolak."
  },
  tm10: {
    title: "TM 10: Uji t Dependen & Uji t Independen",
    kapan: "<strong>Uji t Dependen (Paired):</strong> Membandingkan mean 2 kelompok berpasangan (misal <em>pre-test</em> vs <em>post-test</em> subjek yang sama). Jika tidak normal &rarr; <strong>Uji Wilcoxon</strong>.<br><strong>Uji t Independen:</strong> Membandingkan mean 2 kelompok bebas (misal pasien jantung vs kanker). Jika tidak normal &rarr; <strong>Uji Mann-Whitney</strong>.",
    rumus: `
      <p><strong>1. Uji t Dependen (Berpasangan):</strong></p>
      $$t = \\frac{\\bar{d}}{SD_d / \\sqrt{n}}, \\quad df = n - 1$$
      <p><strong>2. Uji Homogenitas Varian (Uji F sebelum t Independen):</strong></p>
      $$F = \\frac{S_{\\text{besar}}^2}{S_{\\text{kecil}}^2}, \\quad df_1 = n_{\\text{besar}} - 1, \\quad df_2 = n_{\\text{kecil}} - 1$$
      <p><strong>3. Uji t Independen (Varian Sama / \\(F_{\\text{hit}} < F_{\\text{tab}}\\)):</strong></p>
      $$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{S_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}, \\quad S_p = \\sqrt{\\frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1 + n_2 - 2}}, \\quad df = n_1 + n_2 - 2$$
      <p><strong>4. Uji t Independen (Varian Berbeda / \\(F_{\\text{hit}} \\ge F_{\\text{tab}}\\)):</strong></p>
      $$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$$
    `,
    tabel: "<strong>Cara Baca Tabel t:</strong> Tentukan apakah 1 sisi (<em>one-tail</em>) atau 2 sisi (<em>two-tail</em>), cari baris \\(df\\) di kolom kiri, lalu cocokkan dengan kolom \\(\\alpha\\)."
  },
  tm11: {
    title: "TM 11: ANOVA One-Way & Uji Kruskal-Wallis",
    kapan: "Menguji perbedaan rata-rata pada <strong>lebih dari dua kelompok independen (\\(k \\ge 3\\))</strong>.<br>&bull; <strong>ANOVA One-Way:</strong> Data numerik, distribusi normal, varian homogen.<br>&bull; <strong>Kruskal-Wallis:</strong> Alternatif non-parametrik jika data tidak normal atau berskala minimal ordinal.",
    rumus: `
      <p><strong>1. ANOVA One-Way:</strong></p>
      $$F = \\frac{SB^2}{SW^2}$$
      $$SB^2 = \\frac{\\sum n_i(\\bar{x}_i - \\bar{x})^2}{k - 1}, \\quad SW^2 = \\frac{\\sum (n_i - 1)S_i^2}{N - k}$$
      <p><strong>2. Uji Kruskal-Wallis (Berbasis Peringkat/Rank):</strong></p>
      $$H = \\frac{12}{N(N+1)} \\sum \\frac{R_j^2}{n_j} - 3(N+1)$$
      <p><em>Jika ada angka kembar (ties), gunakan Faktor Koreksi:</em> \\(FK = 1 - \\frac{\\sum (t_j^3 - t_j)}{N^3 - N}\\), lalu \\(H_{\\text{koreksi}} = \\frac{H}{FK}\\).</p>
    `,
    tabel: "<strong>ANOVA (Tabel F):</strong> \\(df_1 \\text{ (numerator)} = k - 1\\), \\(df_2 \\text{ (denominator)} = N - k\\).<br><strong>Kruskal-Wallis:</strong> Jika \\(k \\le 3\\) dan \\(n_j \\le 5\\) gunakan <strong>Tabel H</strong> (tolak \\(H_0\\) jika \\(p \\le \\alpha\\)). Jika \\(k > 3\\) atau \\(n_j > 5\\) gunakan <strong>Tabel Kai Kuadrat</strong> dengan \\(df = k - 1\\)."
  },
  tm12: {
    title: "TM 12: Uji Korelasi Pearson & Regresi Linier Sederhana",
    kapan: "Menganalisis hubungan antara <strong>dua variabel numerik (\\(X\\) dan \\(Y\\))</strong>.<br>&bull; <strong>Korelasi (\\(r\\)):</strong> Mengukur derajat/keeratan dan arah hubungan (\\(-1\\) s/d \\(+1\\)).<br>&bull; <strong>Regresi Linier:</strong> Mengetahui bentuk persamaan garis lurus untuk memprediksi \\(Y\\) berdasarkan \\(X\\).",
    rumus: `
      <p><strong>1. Koefisien Korelasi Pearson (\\(r\\)):</strong></p>
      $$r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{\\{n\\sum X^2 - (\\sum X)^2\\}\\{n\\sum Y^2 - (\\sum Y)^2\\}}}$$
      <p><strong>2. Persamaan Regresi Linier Sederhana:</strong></p>
      $$Y = a + bX$$
      $$b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}, \\quad a = \\frac{\\sum Y}{n} - b\\left(\\frac{\\sum X}{n}\\right)$$
      <p><strong>3. Uji Signifikansi Hubungan/Regresi (Uji t):</strong></p>
      $$t_{\\text{hit}} = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}, \\quad df = n - 2$$
    `,
    tabel: "<strong>Kekuatan Hubungan (Colton):</strong><br>&bull; \\(0,00 - 0,25\\): Tidak ada / lemah<br>&bull; \\(0,26 - 0,50\\): Sedang<br>&bull; \\(0,51 - 0,75\\): Kuat<br>&bull; \\(0,76 - 1,00\\): Sangat kuat / sempurna"
  },
  tm13: {
    title: "TM 13: Uji Kai Kuadrat (Chi-Square / \\(\\chi^2\\))",
    kapan: "Menguji hubungan (<em>Test of Independensi</em>), kesesuaian distribusi (<em>Goodness of Fit</em>), atau homogenitas pada <strong>data kategorik (frekuensi)</strong>.",
    rumus: `
      $$\\chi^2 = \\sum \\frac{(O - E)^2}{E}$$
      <p><strong>Frekuensi Harapan (\\(E\\)):</strong> $$E = \\frac{\\text{Total Baris} \\times \\text{Total Kolom}}{N}$$</p>
      <p><strong>Derajat Bebas (\\(df\\)):</strong> $$df = (b - 1)(k - 1)$$</p>
    `,
    tabel: "<strong>Syarat Mutlak Uji Kai Kuadrat:</strong><br>1. Tidak boleh ada sel dengan nilai harapan \\(E < 1\\).<br>2. Sel dengan nilai harapan \\(E < 5\\) tidak boleh melebihi <strong>20% dari total sel</strong>.<br>3. Jika dilanggar (misal pada tabel \\(2\\times 2\\) atau setelah penggabungan sel masih ada \\(E < 5\\)), gunakan <strong>Uji Fisher Exact</strong>."
  }
};

// Bank Soal Latsol & Studi Kasus dari PPT TM 8 - TM 13 (20 Soal)
const biostat2QuizData = [
  // --- TM 8: PENDUGAAN PARAMETER Z (Soal 1-4) ---
  {
    id: 1,
    topic: "TM 8 - Estimasi Interval",
    question: "[Latsol PPT TM 8] Rata-rata berat badan 25 sampel penelitian 'Penyakit Jantung Koroner' adalah 64 kg dengan varian sampel sebesar 16 kg². Dugalah berat badan populasi tersebut dengan pendugaan interval pada 90% confidence interval! (Diketahui df = 24, t tabel 90% = 1,711)",
    options: [
      "62,63 kg <= mu <= 65,37 kg",
      "61,26 kg <= mu <= 66,74 kg",
      "63,20 kg <= mu <= 64,80 kg",
      "60,58 kg <= mu <= 67,42 kg"
    ],
    answer: 0,
    explanation: "Karena varian populasi tidak diketahui dan n = 25, gunakan distribusi t dengan df = 24 (t = 1,711). Simpangan baku sampel s = akar(16) = 4 kg. SE = s / akar(n) = 4 / akar(25) = 0,8 kg. Interval = 64 +/- (1,711 x 0,8) = 64 +/- 1,3688 -> 62,63 kg <= mu <= 65,37 kg."
  },
  {
    id: 2,
    topic: "TM 8 - Estimasi Interval Z",
    question: "[Latsol PPT TM 8] Melanjutkan kasus 25 sampel dengan rata-rata berat badan 64 kg, jika ternyata diketahui varian POPULASI sebesar 9 kg², berapakah pendugaan interval berat badan populasi pada 95% confidence interval (Z = 1,96)?",
    options: [
      "61,65 kg <= mu <= 66,35 kg",
      "62,82 kg <= mu <= 65,18 kg",
      "63,40 kg <= mu <= 64,60 kg",
      "62,20 kg <= mu <= 65,80 kg"
    ],
    answer: 1,
    explanation: "Karena varian populasi diketahui (sigma^2 = 9, maka sigma = 3 kg), gunakan distribusi Z (95% -> Z = 1,96). SE = 3 / akar(25) = 0,6 kg. Interval = 64 +/- (1,96 x 0,6) = 64 +/- 1,176 -> 62,82 kg <= mu <= 65,18 kg."
  },
  {
    id: 3,
    topic: "TM 8 - Estimasi Proporsi",
    question: "[Latsol PPT TM 8] Sampel 100 mahasiswa gizi, 45 orang diterima kerja di Rumah Sakit. Berapa estimasi proporsi mahasiswa gizi yang diterima kerja di Rumah Sakit dengan confidence interval 99% (Z = 2,58)?",
    options: [
      "0,352 <= P <= 0,548",
      "0,322 <= P <= 0,578",
      "0,400 <= P <= 0,500",
      "0,385 <= P <= 0,515"
    ],
    answer: 1,
    explanation: "Proporsi sampel p = 45/100 = 0,45. SE = akar[(0,45 x 0,55)/100] = akar(0,002475) = 0,04975. Dengan CI 99% (Z = 2,58), margin = 2,58 x 0,04975 = 0,1284. Jadi 0,45 - 0,1284 <= P <= 0,45 + 0,1284 -> 0,3216 <= P <= 0,5784 (atau 32,2% s/d 57,8%)."
  },
  {
    id: 4,
    topic: "TM 8 - Konsep CI",
    question: "Manakah tindakan berikut yang dapat MEMPERSEMPIT rentang confidence interval pada pendugaan parameter populasi?",
    options: [
      "Memperbesar tingkat kepercayaan dari 90% menjadi 99%",
      "Memperkecil ukuran sampel penelitian",
      "Memperbesar jumlah sampel dan memperkecil tingkat kepercayaan (misal 95% ke 90%)",
      "Menghapus kriteria inklusi agar sampel sangat heterogen"
    ],
    answer: 2,
    explanation: "Rentang interval akan semakin sempit (presisi meningkat) jika jumlah sampel (n) diperbesar (SE mengecil), tingkat kepercayaan diperkecil (Z mengecil), dan diterapkan kriteria inklusi."
  },

  // --- TM 9: UJI HIPOTESIS (Soal 5-7) ---
  {
    id: 5,
    topic: "TM 9 - Uji Z 1 Sampel",
    question: "[Latsol 1 PPT TM 9] Rata-rata kolesterol populasi dewasa adalah 190 mg/dL (sigma = 30 mg/dL). Dari sampel acak 36 pasien hipertensi diperoleh rata-rata kolesterol 205 mg/dL. Dengan alpha = 0,05 (uji 1 arah kanan, Z tabel = 1,645), apa keputusan dan kesimpulannya?",
    options: [
      "Z hitung = 3,00 > 1,645 -> Ho ditolak (rata-rata kolesterol pasien hipertensi lebih tinggi)",
      "Z hitung = 0,50 < 1,645 -> Ho gagal ditolak (tidak lebih tinggi)",
      "Z hitung = 3,00 > 1,96 -> Ho gagal ditolak",
      "Z hitung = 2,00 > 1,645 -> Ho diterima"
    ],
    answer: 0,
    explanation: "Hipotesis Ha: mu > 190 (one-tail kanan, Z tabel = 1,645). Z hitung = (205 - 190) / (30 / akar(36)) = 15 / 5 = 3,00. Karena Z hitung (3,00) > Z tabel (1,645), maka Ho ditolak: rata-rata kadar kolesterol pasien hipertensi terbukti lebih tinggi."
  },
  {
    id: 6,
    topic: "TM 9 - Uji t 1 Sampel",
    question: "[Latsol 2 PPT TM 9] Standar jam kerja medis adalah 40 jam/minggu. Sampel 25 tenaga kesehatan di RS X memiliki rata-rata jam kerja 43,5 jam/minggu dengan standar deviasi sampel (s) = 6,0 jam/minggu. Dengan alpha = 0,05 (2 arah, df = 24, t tabel = 2,064), bagaimana hasilnya?",
    options: [
      "t hitung = 1,46 < 2,064 -> Ho gagal ditolak",
      "t hitung = 2,92 > 2,064 -> Ho ditolak (rata-rata jam kerja berbeda dari standar 40 jam)",
      "t hitung = 3,50 > 2,064 -> Ho diterima",
      "t hitung = 0,58 < 2,064 -> Ho ditolak"
    ],
    answer: 1,
    explanation: "Karena sigma populasi tidak diketahui dan n = 25, gunakan Uji t (two-tail, df = 24, t tabel = 2,064). t hitung = (43,5 - 40) / (6,0 / akar(25)) = 3,5 / 1,2 = 2,92. Karena t hitung (2,92) > t tabel (2,064), maka Ho ditolak."
  },
  {
    id: 7,
    topic: "TM 9 - Uji Proporsi",
    question: "[Latsol 3 PPT TM 9] Target nasional imunisasi dasar lengkap adalah 85% (P = 0,85). Dari sampel 100 bayi di Desa X, ditemukan 75 bayi (p = 0,75) yang diimunisasi lengkap. Pada alpha = 0,05 (2 arah, Z tabel = 1,96), berapakah nilai Z hitung dan keputusannya?",
    options: [
      "|Z hitung| = 2,80 > 1,96 -> Ho ditolak (cakupan Desa X berbeda dengan target nasional)",
      "|Z hitung| = 1,00 < 1,96 -> Ho gagal ditolak",
      "|Z hitung| = 0,28 < 1,96 -> Ho gagal ditolak",
      "|Z hitung| = 3,57 > 1,96 -> Ho diterima"
    ],
    answer: 0,
    explanation: "SE proporsi = akar[(0,85 x 0,15) / 100] = akar(0,001275) = 0,0357. Z hitung = (0,75 - 0,85) / 0,0357 = -0,10 / 0,0357 = -2,80. Karena |Z hitung| = 2,80 > Z tabel (1,96), Ho ditolak: cakupan imunisasi di Desa X berbeda signifikan dengan target 85%."
  },

  // --- TM 10: UJI T DEPENDEN & INDEPENDEN (Soal 8-11) ---
  {
    id: 8,
    topic: "TM 10 - Uji t Dependen",
    question: "[Studi Kasus PPT TM 10] Sebanyak 6 subjek diukur berat badannya sebelum dan sesudah program diet. Diperoleh rata-rata selisih (d) = 10,33 kg dan standar deviasi selisih (SD_d) = 12,98 kg. Dengan alpha = 0,05 (2 arah, df = 5, t tabel = 2,571), apa kesimpulannya?",
    options: [
      "t hitung = 1,95 < 2,571 -> Ho diterima (tidak ada perbedaan berat badan sebelum dan sesudah diet)",
      "t hitung = 3,12 > 2,571 -> Ho ditolak (ada perbedaan berat badan)",
      "t hitung = 0,79 < 2,571 -> Ho ditolak",
      "t hitung = 2,60 > 2,571 -> Ho diterima"
    ],
    answer: 0,
    explanation: "t hitung = d / (SD_d / akar(n)) = 10,33 / (12,98 / akar(6)) = 10,33 / 5,299 = 1,95. Dengan df = 6 - 1 = 5 dan uji two-tail (alpha 0,05), t tabel = 2,571. Karena t hitung (1,95) < t tabel (2,571), Ho diterima."
  },
  {
    id: 9,
    topic: "TM 10 - Uji t Dependen",
    question: "[Studi Kasus 2 PPT TM 10] Sebanyak 10 ibu hamil diberi tablet Fe. Rata-rata selisih peningkatan Hb (d) = 1,86 g/dL dengan SD_d = 0,60 g/dL. Peneliti menguji apakah Hb sesudah LEBIH TINGGI dari sebelum (one-tail, alpha = 5%, df = 9, t tabel = 1,833). Hasilnya adalah...",
    options: [
      "t hitung = 3,10 > 1,833 -> Ho diterima",
      "t hitung = 9,80 > 1,833 -> Ho ditolak (kadar Hb sesudah Fe lebih tinggi daripada sebelum)",
      "t hitung = 1,50 < 1,833 -> Ho gagal ditolak",
      "t hitung = 6,20 > 2,262 -> Ho gagal ditolak"
    ],
    answer: 1,
    explanation: "t hitung = 1,86 / (0,60 / akar(10)) = 1,86 / 0,1897 = 9,80. Karena uji satu arah (lebih tinggi) dengan df = 9 dan alpha = 0,05, t tabel = 1,833. Nilai t hitung (9,80) > t tabel (1,833) sehingga Ho ditolak."
  },
  {
    id: 10,
    topic: "TM 10 - Uji t Independen",
    question: "[Latsol PPT TM 10] Penelitian terhadap 15 pasien jantung (rata-rata TD = 150 mmHg, SD = 18 mmHg) dan 9 pasien kanker (rata-rata TD = 120 mmHg, SD = 50 mmHg). Langkah PERTAMA sebelum menghitung uji t independen adalah melakukan Uji Homogenitas Varian (Uji F). Berapakah nilai F hitung-nya?",
    options: [
      "F = 50 / 18 = 2,78",
      "F = 50^2 / 18^2 = 2500 / 324 = 7,72",
      "F = 18^2 / 50^2 = 0,13",
      "F = 150 / 120 = 1,25"
    ],
    answer: 1,
    explanation: "Pada uji homogenitas varian (Uji F), varian yang lebih besar dijadikan pembilang dan varian lebih kecil sebagai penyebut: F = S_besar^2 / S_kecil^2 = 50^2 / 18^2 = 2500 / 324 = 7,72 (dengan df1 = 9-1 = 8 dan df2 = 15-1 = 14)."
  },
  {
    id: 11,
    topic: "TM 10 - Non-Parametrik",
    question: "Jika pada Uji t Independen maupun Uji t Dependen syarat distribusi normal tidak terpenuhi, uji non-parametrik pengganti masing-masing adalah...",
    options: [
      "Mann-Whitney (untuk t independen) dan Wilcoxon (untuk t dependen)",
      "Wilcoxon (untuk t independen) dan Mann-Whitney (untuk t dependen)",
      "Kruskal-Wallis dan Kai Kuadrat",
      "ANOVA One-Way dan Korelasi Spearman"
    ],
    answer: 0,
    explanation: "Sesuai slide TM 10: jika data tidak berdistribusi normal, Uji t Dependen diganti dengan Uji Wilcoxon, sedangkan Uji t Independen diganti dengan Uji Mann-Whitney."
  },

  // --- TM 11: ANOVA ONE-WAY & KRUSKAL-WALLIS (Soal 12-14) ---
  {
    id: 12,
    topic: "TM 11 - ANOVA One-Way",
    question: "[Studi Kasus 1 PPT TM 11] Perbandingan 4 jenis obat sakit kepala pada total 20 responden (masing-masing 5 orang per kelompok) menghasilkan varians antar kelompok (SB^2) = 46,71 dan varians dalam kelompok (SW^2) = 2,02. Berapakah nilai F hitung dan derajat bebasnya (df1, df2)?",
    options: [
      "F = 23,12 dengan df1 = 3 dan df2 = 16",
      "F = 0,043 dengan df1 = 4 dan df2 = 20",
      "F = 23,12 dengan df1 = 4 dan df2 = 16",
      "F = 44,69 dengan df1 = 3 dan df2 = 19"
    ],
    answer: 0,
    explanation: "F hitung = SB^2 / SW^2 = 46,71 / 2,02 = 23,12. Derajat bebas pembilang df1 = k - 1 = 4 - 1 = 3, dan penyebut df2 = N - k = 20 - 4 = 16. Karena F hitung (23,12) > F tabel (3,24), Ho ditolak."
  },
  {
    id: 13,
    topic: "TM 11 - ANOVA One-Way",
    question: "[Studi Kasus 2 PPT TM 11] Penelitian melibatkan 23 ibu melahirkan yang dibagi dalam 3 kelompok sosial ekonomi: rendah (n=8), sedang (n=7), dan tinggi (n=8). Jika dilakukan ANOVA One-Way pada alpha = 0,05, berapakah derajat bebas pembilang (df1) dan penyebut (df2) untuk melihat Tabel F?",
    options: [
      "df1 = 3, df2 = 23",
      "df1 = 2, df2 = 20",
      "df1 = 2, df2 = 22",
      "df1 = 3, df2 = 20"
    ],
    answer: 1,
    explanation: "Banyak kelompok k = 3, total observasi N = 8 + 7 + 8 = 23. Maka df1 = k - 1 = 3 - 1 = 2, dan df2 = N - k = 23 - 3 = 20."
  },
  {
    id: 14,
    topic: "TM 11 - Uji Kruskal-Wallis",
    question: "[Latsol PPT TM 11] Seorang peneliti ingin membandingkan efektivitas 4 jenis metode diet (Diet A, B, C, D) masing-masing 5 sampel (total N = 20) dalam menurunkan berat badan, namun data TIDAK berdistribusi normal (alpha = 0,05). Tabel statistik apa yang digunakan untuk membandingkan nilai H hitung?",
    options: [
      "Tabel t dengan df = 19",
      "Tabel Kai Kuadrat (Chi-Square) dengan df = k - 1 = 3 (nilai tabel = 7,815)",
      "Tabel F dengan df1 = 3 dan df2 = 16",
      "Tabel Z standar"
    ],
    answer: 1,
    explanation: "Sesuai aturan keputusan Uji Kruskal-Wallis: jika k <= 3 dan nj <= 5 gunakan Tabel H, namun jika k > 3 (pada soal ini ada 4 jenis diet, k = 4) atau nj > 5, gunakan pendekatan Tabel Kai Kuadrat dengan df = k - 1 = 4 - 1 = 3."
  },

  // --- TM 12: KORELASI & REGRESI SEDERHANA (Soal 15-17) ---
  {
    id: 15,
    topic: "TM 12 - Korelasi Pearson",
    question: "[Studi Kasus PPT TM 12] Survei pada 5 pasien antara usia (X) dan lama hari rawat (Y) menghasilkan koefisien korelasi Pearson r = 0,97. Dengan alpha = 0,05 dan df = 3 (r tabel = 0,878), bagaimana interpretasi kekuatannya menurut Colton dan keputusannya?",
    options: [
      "Hubungan sedang, Ho gagal ditolak",
      "Hubungan sangat kuat dan positif (r = 0,97 > 0,878), Ho ditolak (ada hubungan signifikan)",
      "Hubungan kuat dan negatif, Ho ditolak",
      "Tidak ada hubungan karena sampel hanya 5 pasien"
    ],
    answer: 1,
    explanation: "Menurut klasifikasi Colton, nilai r = 0,97 berada pada rentang 0,76 - 1,00 (hubungan sangat kuat/sempurna) dan bertanda positif (makin tua usia, makin lama hari rawat). Karena r hitung (0,97) > r tabel (0,878), Ho ditolak."
  },
  {
    id: 16,
    topic: "TM 12 - Regresi Sederhana",
    question: "[Studi Kasus PPT TM 12] Model persamaan regresi antara jumlah kunjungan pasien (X) dengan pemakaian obat tetrasiklin (Y) di Puskesmas adalah: Y = 96,96 + 1,19X. Apa makna angka koefisien slope b = 1,19 pada persamaan tersebut?",
    options: [
      "Jika tidak ada kunjungan (X = 0), pemakaian tetrasiklin sebanyak 1,19 buah",
      "Setiap bertambah 1 kunjungan pasien, jumlah pemakaian tetrasiklin akan bertambah sebesar 1,19 buah",
      "Korelasi antara kunjungan dan obat adalah 1,19%",
      "Pemakaian obat menurunkan kunjungan sebesar 1,19 kali"
    ],
    answer: 1,
    explanation: "Konstanta a = 96,96 adalah intersep (nilai Y saat X = 0), sedangkan koefisien b = 1,19 adalah slope yang menunjukkan perubahan nilai Y setiap kenaikan 1 unit X."
  },
  {
    id: 17,
    topic: "TM 12 - Koefisien Determinasi",
    question: "Jika dari analisis regresi sederhana diperoleh koefisien korelasi r = 0,90, berapakah nilai Koefisien Determinasi (R^2) dan apa artinya?",
    options: [
      "R^2 = 0,81 (81% variasi variabel Y dapat dijelaskan oleh variabel X)",
      "R^2 = 0,45 (45% variabel X dipengaruhi oleh variabel Y)",
      "R^2 = 0,90 (90% data bebas dari kesalahan error)",
      "R^2 = 1,80 (hubungan linier sempurna)"
    ],
    answer: 0,
    explanation: "Koefisien determinasi R^2 = r^2 = (0,90)^2 = 0,81 atau 81%. Artinya sebesar 81% variasi pada variabel dependen (Y) mampu dijelaskan oleh variabel independen (X), sedangkan 19% dijelaskan faktor lain."
  },

  // --- TM 13: UJI KAI KUADRAT (Soal 18-20) ---
  {
    id: 18,
    topic: "TM 13 - Uji Kai Kuadrat",
    question: "[Studi Kasus 1 PPT TM 13] Pada uji hubungan antara tingkat pendidikan (3 kategori) dengan pemilihan kelas rawat inap (4 kategori: I, II, III, VIP) pada 200 responden, diperoleh X^2 hitung = 30,11. Berapakah derajat bebas (df) dan nilai X^2 tabel pada alpha = 0,05?",
    options: [
      "df = 12, X^2 tabel = 21,03",
      "df = 6, X^2 tabel = 12,59 -> Ho ditolak (ada hubungan signifikan)",
      "df = 7, X^2 tabel = 14,07 -> Ho gagal ditolak",
      "df = 2, X^2 tabel = 5,99 -> Ho ditolak"
    ],
    answer: 1,
    explanation: "Rumus derajat bebas Kai Kuadrat adalah df = (b - 1)(k - 1) = (3 - 1)(4 - 1) = 2 x 3 = 6. Pada df = 6 dan alpha = 0,05, nilai X^2 tabel = 12,59. Karena X^2 hitung (30,11) > 12,59, maka Ho ditolak."
  },
  {
    id: 19,
    topic: "TM 13 - Uji Homogenitas",
    question: "[Studi Kasus 2 PPT TM 13] Sebanyak 100 pria (30 setuju, 70 tidak setuju) dan 100 wanita (45 setuju, 55 tidak setuju) ditanya pendapatnya tentang kesetaraan gender. Nilai X^2 hitung = 4,8. Dengan alpha = 0,05 (df = 1, X^2 tabel = 3,84), kesimpulannya adalah...",
    options: [
      "X^2 hitung (4,8) > X^2 tabel (3,84) -> Ho ditolak (ada perbedaan sikap antara pria dan wanita)",
      "X^2 hitung (4,8) < X^2 tabel (5,99) -> Ho diterima",
      "Tidak memenuhi syarat karena nilai E < 5",
      "Harus menggunakan uji t dependen"
    ],
    answer: 0,
    explanation: "Tabel 2x2 memiliki df = (2-1)(2-1) = 1 dengan X^2 tabel (alpha 0,05) = 3,84. Karena X^2 hitung (4,8) > 3,84, Ho ditolak: terdapat perbedaan proporsi sikap antara pria dan wanita."
  },
  {
    id: 20,
    topic: "TM 13 - Syarat Uji Kai Kuadrat",
    question: "[Studi Kasus 3 PPT TM 13] Pada tabel 3x4 hubungan pendidikan dengan kejadian anemia (N = 60), ditemukan ada 8 sel yang nilai harapannya (E) < 5. Setelah sel digabung menjadi tabel 2x2, ternyata nilai E terkecil masih 3,6 (kurang dari 5). Langkah analisis yang tepat adalah...",
    options: [
      "Tetap memaksakan Uji Kai Kuadrat biasa",
      "Menggunakan Uji Fisher Exact sebagai alternatif tabel 2x2 yang tidak memenuhi syarat E >= 5",
      "Mengubah data kategorik menjadi Uji ANOVA One-Way",
      "Menghapus baris yang memiliki nilai E < 5"
    ],
    answer: 1,
    explanation: "Syarat Kai Kuadrat tidak membolehkan >20% sel memiliki E < 5. Jika penggabungan kategori menghasilkan tabel 2x2 namun masih terdapat nilai harapan E < 5, maka penyelesaian yang sah adalah menggunakan Uji Fisher Exact."
  }
];

// =========================================================================
// STATE MANAGEMENT & RENDERER (Menyatu dengan gaya Ratrakit v2.0)
// =========================================================================
let b2QuizData = [];
let b2CurrentIndex = 0;
let b2UserAnswers = [];

function renderMathJaxB2(targetEl) {
  if (window.MathJax && typeof MathJax.typesetPromise === "function") {
    MathJax.typesetPromise(targetEl ? [targetEl] : undefined).catch(err => console.warn(err));
  }
}

// Switch Tab Sub-Mode: Ringkasan Materi vs Latihan Soal CBT
function switchBiostat2Mode(mode) {
  const materiSection = document.getElementById("b2-materi-section");
  const kuisSection = document.getElementById("b2-kuis-section");
  const btnMateri = document.getElementById("btn-b2-mode-materi");
  const btnKuis = document.getElementById("btn-b2-mode-kuis");

  if (mode === "materi") {
    materiSection.classList.remove("hidden");
    kuisSection.classList.add("hidden");
    btnMateri.classList.add("active");
    btnKuis.classList.remove("active");
  } else {
    materiSection.classList.add("hidden");
    kuisSection.classList.remove("hidden");
    btnMateri.classList.remove("active");
    btnKuis.classList.add("active");
  }
}

// Render Materi & Rumus per Pertemuan (TM 8 - TM 13)
function showBiostat2Materi(tmKey, btnEl) {
  if (btnEl) {
    document.querySelectorAll("#b2-tm-pills .pill-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const contentBox = document.getElementById("b2-materi-display");
  const item = biostat2MateriData[tmKey];
  if (!contentBox || !item) return;

  contentBox.innerHTML = `
    <h3 style="margin-top: 0; color: var(--primary-color, #4f46e5);">${item.title}</h3>
    <div class="info-box" style="margin-bottom: 1rem;">
      <strong>Konsep & Kapan Digunakan:</strong><br>${item.kapan}
    </div>
    <div style="margin-bottom: 1rem; overflow-x: auto;">
      <strong>Rumus Utama:</strong>
      ${item.rumus}
    </div>
    <div class="result-box">
      <strong>Cara Baca Tabel & Pengambilan Keputusan:</strong><br>${item.tabel}
    </div>
  `;
  renderMathJaxB2(contentBox);
}

// Inisialisasi & Start Kuis CBT
function startBiostat2Quiz() {
  b2QuizData = typeof shuffleArray === "function"
    ? shuffleArray(biostat2QuizData)
    : [...biostat2QuizData].sort(() => Math.random() - 0.5);

  b2CurrentIndex = 0;
  b2UserAnswers = new Array(b2QuizData.length).fill(null);

  document.getElementById("quiz-start-screen-biostat2").classList.add("hidden");
  document.getElementById("quiz-result-card-biostat2").classList.add("hidden");
  document.getElementById("quiz-main-container-biostat2").classList.remove("hidden");

  const totalNumEl = document.getElementById("quiz-total-num-biostat2");
  if (totalNumEl) totalNumEl.textContent = b2QuizData.length;

  renderBiostat2Palette();
  renderBiostat2Question();
}

function renderBiostat2Palette() {
  const palette = document.getElementById("quiz-number-palette-biostat2");
  if (!palette) return;
  palette.innerHTML = "";

  b2QuizData.forEach((_, idx) => {
    const pBtn = document.createElement("button");
    pBtn.type = "button";
    pBtn.textContent = idx + 1;
    pBtn.style.cssText = "width: 32px; height: 32px; padding: 0; font-size: 0.8rem; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;";

    if (idx === b2CurrentIndex) {
      pBtn.style.border = "2px solid var(--accent-blue, #4f46e5)";
      pBtn.style.fontWeight = "bold";
    }

    if (b2UserAnswers[idx] !== null) {
      const isCorrect = b2UserAnswers[idx] === b2QuizData[idx].answer;
      pBtn.style.backgroundColor = isCorrect ? "#10b981" : "#ef4444";
      pBtn.style.color = "#ffffff";
      pBtn.style.border = "none";
    } else {
      pBtn.style.backgroundColor = "#ffffff";
      pBtn.style.color = "var(--text-color)";
      pBtn.style.border = "1px solid var(--border-color)";
    }

    pBtn.onclick = () => {
      b2CurrentIndex = idx;
      renderBiostat2Question();
    };
    palette.appendChild(pBtn);
  });
}

function renderBiostat2Question() {
  renderBiostat2Palette();

  const item = b2QuizData[b2CurrentIndex];
  const cardEl = document.getElementById("quiz-card-biostat2");
  const currentNumEl = document.getElementById("quiz-current-num-biostat2");
  const topicTag = document.getElementById("quiz-topic-tag-biostat2");
  const questionText = document.getElementById("quiz-question-biostat2");
  const progressFill = document.getElementById("quiz-progress-fill-biostat2");
  const prevBtn = document.getElementById("quiz-prev-btn-biostat2");
  const nextBtn = document.getElementById("quiz-next-btn-biostat2");
  const optionsGrid = document.getElementById("quiz-options-biostat2");
  const feedbackBox = document.getElementById("quiz-feedback-biostat2");

  if (currentNumEl) currentNumEl.textContent = b2CurrentIndex + 1;
  if (topicTag) topicTag.textContent = item.topic;
  if (questionText) questionText.innerHTML = item.question;

  const answeredCount = b2UserAnswers.filter(a => a !== null).length;
  const pct = (answeredCount / b2QuizData.length) * 100;
  if (progressFill) progressFill.style.width = `${pct}%`;

  if (prevBtn) {
    prevBtn.classList.toggle("hidden", b2CurrentIndex === 0);
    prevBtn.onclick = () => {
      if (b2CurrentIndex > 0) {
        b2CurrentIndex--;
        renderBiostat2Question();
      }
    };
  }

  if (nextBtn) {
    nextBtn.textContent = (b2CurrentIndex === b2QuizData.length - 1) ? "Lihat Hasil Akhir 🎉" : "Soal Selanjutnya \u2192";
    nextBtn.onclick = () => {
      if (b2CurrentIndex < b2QuizData.length - 1) {
        b2CurrentIndex++;
        renderBiostat2Question();
      } else {
        renderBiostat2Result();
      }
    };
  }

  if (optionsGrid) {
    optionsGrid.innerHTML = "";
    item.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.innerHTML = `<span style="font-weight: 700; color: var(--text-muted);">${String.fromCharCode(65 + idx)}.</span> <span>${optText}</span>`;

      if (b2UserAnswers[b2CurrentIndex] !== null) {
        btn.disabled = true;
        if (idx === item.answer) btn.classList.add("is-correct");
        if (b2UserAnswers[b2CurrentIndex] === idx && idx !== item.answer) btn.classList.add("is-wrong");
      } else {
        btn.onclick = () => {
          b2UserAnswers[b2CurrentIndex] = idx;
          renderBiostat2Question();
        };
      }
      optionsGrid.appendChild(btn);
    });
  }

  if (feedbackBox) {
    if (b2UserAnswers[b2CurrentIndex] !== null) {
      const isCorrect = b2UserAnswers[b2CurrentIndex] === item.answer;
      feedbackBox.className = "info-box";
      feedbackBox.style.cssText = isCorrect
        ? "background-color: var(--success-bg); border-left: 4px solid var(--secondary-color); color: #065f46;"
        : "background-color: var(--danger-bg); border-left: 4px solid var(--danger-color); color: #991b1b;";
      feedbackBox.innerHTML = `<strong>${isCorrect ? "Jawaban Benar!" : "Kurang Tepat."}</strong><br>${item.explanation}`;
      feedbackBox.classList.remove("hidden");
    } else {
      feedbackBox.className = "info-box hidden";
      feedbackBox.innerHTML = "";
    }
  }

  renderMathJaxB2(cardEl);
}

function renderBiostat2Result() {
  const mainContainer = document.getElementById("quiz-main-container-biostat2");
  const resultCard = document.getElementById("quiz-result-card-biostat2");
  const finalScoreVal = document.getElementById("quiz-final-score-val-biostat2");
  const finalDetailEl = document.getElementById("quiz-final-detail-biostat2");
  const restartBtn = document.getElementById("quiz-restart-btn-biostat2");

  if (mainContainer) mainContainer.classList.add("hidden");
  if (resultCard) resultCard.classList.remove("hidden");

  let correctCount = 0;
  b2UserAnswers.forEach((ans, idx) => {
    if (ans === b2QuizData[idx].answer) correctCount++;
  });

  const percentage = Math.round((correctCount / b2QuizData.length) * 100);
  if (finalScoreVal) finalScoreVal.textContent = percentage;
  if (finalDetailEl) {
    finalDetailEl.innerHTML = `Kamu berhasil menjawab <strong>${correctCount} dari ${b2QuizData.length} soal</strong> dengan benar.`;
  }

  if (restartBtn) {
    restartBtn.onclick = () => {
      if (resultCard) resultCard.classList.add("hidden");
      const startScreen = document.getElementById("quiz-start-screen-biostat2");
      if (startScreen) startScreen.classList.remove("hidden");
    };
  }
}

// Render otomatis TM 8 saat halaman dimuat
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => showBiostat2Materi("tm8"));
} else {
  showBiostat2Materi("tm8");
}
