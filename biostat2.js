// =========================================================================
// MODUL BIOSTATISTIK INFERENSIAL (TM 8 - TM 13) - RATRAKIT v2.0 (EDUKATIF)
// Dilengkapi: Asisten Penentu Uji, Alur Belajar 4 Tahap, Tabel Kritis, & 20 Soal
// =========================================================================

const biostat2MateriData = {
  tm8: {
    title: "TM 8: Pendugaan Parameter (Estimasi Titik & Selang)",
    intuisi: "Dalam penelitian kesehatan masyarakat, kita jarang mengukur seluruh populasi (misal seluruh pasien PJK di Indonesia). Kita mengambil <strong>sampel</strong>, lalu memakai statistik sampel tersebut untuk memperkirakan nilai sebenarnya di populasi melalui rentang kepercayaan (<em>Confidence Interval / CI</em>).",
    syarat: `
      <ul>
        <li><strong>Estimasi Rata-rata (Variabel Numerik):</strong> Gunakan <strong>Distribusi Z</strong> jika simpangan baku populasi (\\(\\sigma\\)) diketahui. Gunakan <strong>Distribusi t</strong> (\\(df = n - 1\\)) jika \\(\\sigma\\) populasi tidak diketahui dan diganti simpangan baku sampel (\\(s\\)).</li>
        <li><strong>Estimasi Proporsi (Variabel Kategorik):</strong> Gunakan <strong>Distribusi Z</strong> dengan syarat ukuran sampel cukup besar (\\(n \\cdot p \\ge 5\\) dan \\(n(1-p) \\ge 5\\)).</li>
      </ul>
    `,
    rumus: `
      <p><strong>1. CI Rata-rata (\\(\\sigma\\) populasi diketahui &rarr; Z):</strong></p>
      $$\\bar{x} - Z_{\\frac{\\alpha}{2}} \\cdot \\frac{\\sigma}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + Z_{\\frac{\\alpha}{2}} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$
      <p><strong>2. CI Rata-rata (\\(\\sigma\\) populasi tidak diketahui &rarr; t):</strong></p>
      $$\\bar{x} - t_{\\frac{\\alpha}{2};\\,df} \\cdot \\frac{s}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + t_{\\frac{\\alpha}{2};\\,df} \\cdot \\frac{s}{\\sqrt{n}}, \\quad df = n - 1$$
      <p><strong>3. CI Proporsi Populasi:</strong></p>
      $$p - Z_{\\frac{\\alpha}{2}}\\sqrt{\\frac{p(1-p)}{n}} \\le P \\le p + Z_{\\frac{\\alpha}{2}}\\sqrt{\\frac{p(1-p)}{n}}$$
    `,
    contoh: "<strong>Contoh Kasus (Latsol PPT):</strong> Rata-rata berat badan 25 sampel PJK adalah 64 kg dengan varian populasi \\(\\sigma^2 = 9\\) (\\(\\sigma = 3\\) kg). Pada CI 95% (\\(Z = 1,96\\)):<br>1. Hitung Standard Error: \\(SE = \\frac{3}{\\sqrt{25}} = 0,6\\) kg.<br>2. Hitung Margin of Error: \\(1,96 \\times 0,6 = 1,176\\) kg.<br>3. Rentang estimasi: \\(64 - 1,176 \\le \\mu \\le 64 + 1,176 \\Rightarrow \\mathbf{62,82\\text{ kg} \\le \\mu \\le 65,18\\text{ kg}}\\).<br><em>Artinya: Kita 95% yakin rata-rata berat badan populasi PJK berada di antara 62,82 kg hingga 65,18 kg.</em>",
    tabel: "<strong>Nilai Kritis Z Populer:</strong> CI 90% = <strong>1,645</strong> | CI 95% = <strong>1,96</strong> | CI 99% = <strong>2,576</strong> (atau 2,58).<br><strong>Kunci Presisi:</strong> Rentang interval makin sempit (akurat) jika sampel (\\(n\\)) diperbesar, tingkat kepercayaan diperkecil, dan kriteria inklusi diperketat."
  },
  tm9: {
    title: "TM 9: Konsep Dasar Uji Hipotesis (1 Sampel)",
    intuisi: "Menguji apakah nilai rata-rata atau proporsi dari satu kelompok sampel berbeda secara bermakna dibandingkan <strong>nilai standar / target nasional / populasi acuan</strong> (misal: apakah kadar kolesterol pasien hipertensi lebih tinggi dari batas normal 190 mg/dL?).",
    syarat: `
      <ul>
        <li><strong>Hipotesis Nol (\\(H_0\\)):</strong> Selalu menyatakan <em>tidak ada perbedaan</em> (\\(\\mu = \\mu_0\\) atau \\(P = P_0\\)).</li>
        <li><strong>Hipotesis Alternatif (\\(H_a\\)):</strong> Gunakan <strong>2 arah (Two-Tailed: \\(\\neq\\))</strong> jika kata kuncinya <em>"berbeda / tidak sama"</em>. Gunakan <strong>1 arah (One-Tailed: \\(>\\) atau \\(<\\))</strong> jika kata kuncinya spesifik seperti <em>"lebih tinggi / meningkat / lebih rendah"</em>.</li>
        <li><strong>Kesalahan Tipe I (\\(\\alpha\\)):</strong> Menolak \\(H_0\\) padahal \\(H_0\\) benar. <strong>Kesalahan Tipe II (\\(\\beta\\)):</strong> Gagal menolak \\(H_0\\) padahal \\(H_0\\) salah.</li>
      </ul>
    `,
    rumus: `
      <p><strong>1. Uji Beda Mean 1 Sampel (\\(\\sigma\\) diketahui &rarr; Uji Z):</strong> $$Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$$</p>
      <p><strong>2. Uji Beda Mean 1 Sampel (\\(\\sigma\\) tidak diketahui &rarr; Uji t):</strong> $$t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}, \\quad df = n - 1$$</p>
      <p><strong>3. Uji Beda Proporsi 1 Sampel:</strong> $$Z = \\frac{p - P_0}{\\sqrt{(P_0 \\cdot Q_0)/n}}, \\quad Q_0 = 1 - P_0$$</p>
    `,
    contoh: "<strong>Contoh Kasus (Latsol PPT):</strong> Target imunisasi nasional \\(P_0 = 0,85\\). Dari 100 bayi di Desa X, 75 bayi diimunisasi lengkap (\\(p = 0,75\\)). Uji 2 arah dengan \\(\\alpha = 0,05\\) (\\(Z_{\\text{tabel}} = 1,96\\)):<br>1. \\(SE = \\sqrt{\\frac{0,85 \\times 0,15}{100}} = 0,0357\\).<br>2. \\(Z_{\\text{hitung}} = \\frac{0,75 - 0,85}{0,0357} = -2,80\\).<br>3. Karena \\(|Z_{\\text{hitung}}| = 2,80 > 1,96\\), maka <strong>\\(H_0\\) ditolak</strong>: cakupan Desa X berbeda signifikan dengan target 85%.",
    tabel: "<strong>Aturan Keputusan Universal:</strong><br>&bull; Jika <strong>Nilai Hitung &ge; Nilai Tabel</strong> (atau <strong>p-value &le; \\(\\alpha\\)</strong>) &rarr; <strong>Tolak \\(H_0\\)</strong> (Ada perbedaan/hubungan signifikan).<br>&bull; Jika <strong>Nilai Hitung &lt; Nilai Tabel</strong> (atau <strong>p-value &gt; \\(\\alpha\\)</strong>) &rarr; <strong>Gagal Tolak \\(H_0\\)</strong> (Tidak signifikan)."
  },
  tm10: {
    title: "TM 10: Uji t Dependen (Berpasangan) & Uji t Independen",
    intuisi: "Membandingkan rata-rata numerik antara <strong>2 kelompok</strong>. Bedakan hubungan datanya:<br>&bull; <strong>Dependen (Paired):</strong> Subjeknya sama diukur 2 kali (<em>Pre-test vs Post-test</em>) atau pasangan berjodoh.<br>&bull; <strong>Independen (Unpaired):</strong> Dua kelompok subjek yang benar-benar terpisah (misal: kelompok intervensi vs kontrol).",
    syarat: `
      <ul>
        <li><strong>Syarat Normalitas:</strong> Data harus berdistribusi normal. Jika tidak normal, ganti <strong>Uji t Dependen &rarr; Uji Wilcoxon</strong>, dan <strong>Uji t Independen &rarr; Uji Mann-Whitney</strong>.</li>
        <li><strong>Syarat Homogenitas (Khusus t Independen):</strong> Lakukan <strong>Uji F</strong> terlebih dahulu untuk mengecek apakah varian kedua kelompok sama (<em>Equal Variance</em>) atau berbeda (<em>Unequal Variance</em>).</li>
      </ul>
    `,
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
    contoh: "<strong>Contoh Kasus (Latsol PPT):</strong> 10 ibu hamil diberi tablet Fe, rata-rata kenaikan Hb \\(\\bar{d} = 1,86\\) g/dL dengan \\(SD_d = 0,60\\). Uji 1 arah (\\(H_a:\\) Hb sesudah lebih tinggi, \\(\\alpha = 0,05\\), \\(df = 9\\), \\(t_{\\text{tabel}} = 1,833\\)):<br>\\(t_{\\text{hitung}} = \\frac{1,86}{0,60 / \\sqrt{10}} = \\frac{1,86}{0,1897} = \\mathbf{9,80}\\). Karena \\(9,80 > 1,833\\), <strong>\\(H_0\\) ditolak</strong> (pemberian Fe terbukti menaikkan Hb secara signifikan).",
    tabel: "<strong>Cara Membaca Tabel t:</strong> Tentukan apakah hipotesis 1 sisi (<em>One-Tail</em>) atau 2 sisi (<em>Two-Tail</em>), cari baris \\(df\\) di kolom paling kiri, lalu tarik garis lurus ke kolom \\(\\alpha\\) yang diminta."
  },
  tm11: {
    title: "TM 11: ANOVA One-Way & Uji Kruskal-Wallis",
    intuisi: "Bagaimana jika kita ingin membandingkan rata-rata pada <strong>3 kelompok atau lebih (\\(k \\ge 3\\))</strong>, misalnya efektivitas 4 merek obat sakit kepala? Jika kita memakai Uji t berkali-kali, tingkat kesalahan (\\(\\alpha\\)) akan membengkak. Solusinya adalah <strong>ANOVA One-Way</strong> (parametrik) atau <strong>Kruskal-Wallis</strong> (non-parametrik).",
    syarat: `
      <ul>
        <li><strong>ANOVA One-Way:</strong> Variabel dependen numerik, sampel independen, data berdistribusi normal, dan varian antar kelompok homogen.</li>
        <li><strong>Uji Kruskal-Wallis:</strong> Digunakan jika data numerik <strong>tidak berdistribusi normal</strong>, varian tidak homogen, atau skala data minimal <strong>ordinal</strong> (bekerja berdasarkan peringkat/<em>rank</em>).</li>
      </ul>
    `,
    rumus: `
      <p><strong>1. ANOVA One-Way (Rasio Varians Antar vs Dalam Kelompok):</strong></p>
      $$F = \\frac{SB^2}{SW^2}, \\quad SB^2 = \\frac{\\sum n_i(\\bar{x}_i - \\bar{x})^2}{k - 1}, \\quad SW^2 = \\frac{\\sum (n_i - 1)S_i^2}{N - k}$$
      <p><strong>2. Uji Kruskal-Wallis:</strong></p>
      $$H = \\frac{12}{N(N+1)} \\sum \\frac{R_j^2}{n_j} - 3(N+1)$$
      <p><em>Faktor Koreksi jika ada angka kembar (ties):</em> \\(FK = 1 - \\frac{\\sum (t_j^3 - t_j)}{N^3 - N}\\), lalu \\(H_{\\text{koreksi}} = \\frac{H}{FK}\\).</p>
    `,
    contoh: "<strong>Contoh Kasus (Studi Kasus PPT):</strong> Perbandingan 4 obat sakit kepala (\\(k = 4\\)) pada total 20 responden (\\(N = 20\\)) menghasilkan \\(SB^2 = 46,71\\) dan \\(SW^2 = 2,02\\).<br>\\(F_{\\text{hitung}} = \\frac{46,71}{2,02} = \\mathbf{23,12}\\). Dengan \\(df_1 = k - 1 = 3\\) dan \\(df_2 = N - k = 16\\), diperoleh \\(F_{\\text{tabel}} = 3,24\\). Karena \\(23,12 > 3,24\\), <strong>\\(H_0\\) ditolak</strong> (minimal ada 1 pasang obat yang berbeda efeknya).",
    tabel: "<strong>Cara Baca Tabel:</strong><br>&bull; <strong>ANOVA (Tabel F):</strong> \\(df_1 \\text{ (kolom/pembilang)} = k - 1\\), \\(df_2 \\text{ (baris/penyebut)} = N - k\\).<br>&bull; <strong>Kruskal-Wallis:</strong> Jika \\(k \\le 3\\) dan \\(n_j \\le 5\\) pakai <strong>Tabel H</strong> (tolak \\(H_0\\) bila \\(p \\le \\alpha\\)). Jika \\(k > 3\\) atau \\(n_j > 5\\) pakai <strong>Tabel Kai Kuadrat</strong> dengan \\(df = k - 1\\)."
  },
  tm12: {
    title: "TM 12: Korelasi Pearson & Regresi Linier Sederhana",
    intuisi: "Menganalisis hubungan antara <strong>dua variabel numerik</strong> (\\(X\\) dan \\(Y\\)):<br>&bull; <strong>Korelasi (\\(r\\)):</strong> Mengukur seberapa erat dan ke mana arah hubungannya (positif/searah atau negatif/berlawanan arah).<br>&bull; <strong>Regresi Linier (\\(Y = a + bX\\)):</strong> Membuat persamaan garis prediksi untuk memperkirakan nilai \\(Y\\) jika nilai \\(X\\) diketahui.",
    syarat: `
      <ul>
        <li>Kedua variabel (\\(X\\) dan \\(Y\\)) berskala numerik (interval/rasio) dan berdistribusi normal (jika tidak normal, gunakan <strong>Korelasi Spearman</strong>).</li>
        <li><strong>Koefisien Determinasi (\\(R^2 = r^2\\)):</strong> Menunjukkan berapa persen variasi variabel \\(Y\\) yang mampu dijelaskan oleh variabel \\(X\\).</li>
      </ul>
    `,
    rumus: `
      <p><strong>1. Koefisien Korelasi Pearson (\\(r\\), rentang \\(-1\\) s/d \\(+1\\)):</strong></p>
      $$r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{\\{n\\sum X^2 - (\\sum X)^2\\}\\{n\\sum Y^2 - (\\sum Y)^2\\}}}$$
      <p><strong>2. Persamaan Regresi Linier Sederhana:</strong></p>
      $$Y = a + bX, \\quad b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}, \\quad a = \\bar{Y} - b\\bar{X}$$
      <p><strong>3. Uji Signifikansi Hubungan (Uji t):</strong> $$t_{\\text{hitung}} = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}, \\quad df = n - 2$$</p>
    `,
    contoh: "<strong>Contoh Kasus (Studi Kasus PPT):</strong> Persamaan regresi jumlah kunjungan pasien (\\(X\\)) terhadap pemakaian obat tetrasiklin (\\(Y\\)) adalah \\(Y = 96,96 + 1,19X\\).<br>&bull; <strong>Intersep (\\(a = 96,96\\)):</strong> Jika tidak ada kunjungan pasien (\\(X = 0\\)), pemakaian dasar tetrasiklin adalah 96,96 buah.<br>&bull; <strong>Slope (\\(b = 1,19\\)):</strong> Setiap bertambah 1 kunjungan pasien, pemakaian tetrasiklin meningkat sebesar 1,19 buah.",
    tabel: "<strong>Interpretasi Kekuatan Hubungan (Colton):</strong><br>&bull; \\(0,00 - 0,25\\): Tidak ada hubungan / lemah<br>&bull; \\(0,26 - 0,50\\): Hubungan sedang<br>&bull; \\(0,51 - 0,75\\): Hubungan kuat<br>&bull; \\(0,76 - 1,00\\): Hubungan sangat kuat / sempurna"
  },
  tm13: {
    title: "TM 13: Uji Kai Kuadrat (Chi-Square / \\(\\chi^2\\))",
    intuisi: "Menguji apakah ada hubungan atau perbedaan proporsi antara <strong>dua variabel kategorik</strong> yang disusun dalam tabel silang (kontingensi), misalnya hubungan tingkat pendidikan (Rendah/Sedang/Tinggi) dengan kejadian anemia (Ya/Tidak).",
    syarat: `
      <ul>
        <li>Data berbentuk <strong>frekuensi (cacah)</strong> pada variabel kategorik (nominal/ordinal).</li>
        <li><strong>Syarat Mutlak Frekuensi Harapan (\\(E\\)):</strong><br>
        1. Tidak boleh ada satu pun sel yang memiliki nilai harapan \\(E < 1\\).<br>
        2. Sel dengan nilai harapan \\(E < 5\\) tidak boleh lebih dari <strong>20% dari total seluruh sel</strong>.</li>
        <li><strong>Solusi jika Syarat Dilanggar:</strong> Gabungkan kategori yang berdekatan (misal tabel \\(3\\times 4\\) digabung jadi \\(2\\times 2\\)). Jika pada tabel \\(2\\times 2\\) masih ada sel dengan \\(E < 5\\), wajib gunakan <strong>Uji Fisher Exact</strong>.</li>
      </ul>
    `,
    rumus: `
      <p><strong>1. Statistik Uji Kai Kuadrat:</strong></p>
      $$\\chi^2 = \\sum \\frac{(O - E)^2}{E}$$
      <p><strong>2. Frekuensi Harapan (\\(E\\)) & Derajat Bebas (\\(df\\)):</strong></p>
      $$E = \\frac{\\text{Total Baris} \\times \\text{Total Kolom}}{N}, \\quad df = (b - 1)(k - 1)$$
    `,
    contoh: "<strong>Contoh Kasus (Studi Kasus PPT):</strong> Uji hubungan tingkat pendidikan (3 baris) dengan kelas rawat inap (4 kolom) pada 200 responden menghasilkan \\(\\chi^2_{\\text{hitung}} = 30,11\\).<br>1. Hitung derajat bebas: \\(df = (3 - 1)(4 - 1) = 2 \\times 3 = \\mathbf{6}\\).<br>2. Lihat Tabel \\(\\chi^2\\) pada \\(df = 6, \\alpha = 0,05\\) &rarr; \\(\\chi^2_{\\text{tabel}} = 12,59\\).<br>3. Karena \\(30,11 > 12,59\\), <strong>\\(H_0\\) ditolak</strong>: tingkat pendidikan berhubungan signifikan dengan pilihan kelas rawat inap.",
    tabel: "<strong>Nilai Kritis Tabel Kai Kuadrat (\\(\\alpha = 0,05\\)):</strong><br>\\(df=1 \\rightarrow \\mathbf{3,841}\\) | \\(df=2 \\rightarrow \\mathbf{5,991}\\) | \\(df=3 \\rightarrow \\mathbf{7,815}\\) | \\(df=4 \\rightarrow \\mathbf{9,488}\\) | \\(df=6 \\rightarrow \\mathbf{12,592}\\)"
  }
};

// Bank Soal Latsol & Studi Kasus dari PPT TM 8 - TM 13 (20 Soal dengan Notasi LaTeX Rapi)
const biostat2QuizData = [
  // --- TM 8: PENDUGAAN PARAMETER Z (Soal 1-4) ---
  {
    id: 1,
    topic: "TM 8 - Estimasi Interval",
    question: "[Latsol PPT TM 8] Rata-rata berat badan 25 sampel penelitian <em>Penyakit Jantung Koroner</em> adalah 64 kg dengan varian sampel \\(s^2 = 16\\text{ kg}^2\\). Dugalah berat badan populasi pada 90% <em>confidence interval</em>! (Diketahui \\(df = 24\\), \\(t_{\\text{tabel}} = 1,711\\))",
    options: [
      "\\(62,63\\text{ kg} \\le \\mu \\le 65,37\\text{ kg}\\)",
      "\\(61,26\\text{ kg} \\le \\mu \\le 66,74\\text{ kg}\\)",
      "\\(63,20\\text{ kg} \\le \\mu \\le 64,80\\text{ kg}\\)",
      "\\(60,58\\text{ kg} \\le \\mu \\le 67,42\\text{ kg}\\)"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. Karena varian populasi tidak diketahui (hanya varian sampel \\(s^2 = 16 \\Rightarrow s = 4\\) kg), gunakan distribusi <strong>t</strong> (\\(df = 24, t = 1,711\\)).<br>2. Hitung \\(SE = \\frac{s}{\\sqrt{n}} = \\frac{4}{\\sqrt{25}} = 0,8\\) kg.<br>3. Interval = \\(64 \\pm (1,711 \\times 0,8) = 64 \\pm 1,3688 \\Rightarrow \\mathbf{62,63\\text{ kg} \\le \\mu \\le 65,37\\text{ kg}}\\)."
  },
  {
    id: 2,
    topic: "TM 8 - Estimasi Interval Z",
    question: "[Latsol PPT TM 8] Melanjutkan kasus 25 sampel dengan rata-rata berat badan 64 kg, jika diketahui varian <strong>POPULASI</strong> sebesar \\(\\sigma^2 = 9\\text{ kg}^2\\), berapakah pendugaan interval berat badan populasi pada 95% <em>confidence interval</em> (\\(Z = 1,96\\))?",
    options: [
      "\\(61,65\\text{ kg} \\le \\mu \\le 66,35\\text{ kg}\\)",
      "\\(62,82\\text{ kg} \\le \\mu \\le 65,18\\text{ kg}\\)",
      "\\(63,40\\text{ kg} \\le \\mu \\le 64,60\\text{ kg}\\)",
      "\\(62,20\\text{ kg} \\le \\mu \\le 65,80\\text{ kg}\\)"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. Karena varian populasi diketahui (\\(\\sigma^2 = 9 \\Rightarrow \\sigma = 3\\) kg), gunakan distribusi <strong>Z</strong> (95% &rarr; \\(Z = 1,96\\)).<br>2. Hitung \\(SE = \\frac{3}{\\sqrt{25}} = 0,6\\) kg.<br>3. Interval = \\(64 \\pm (1,96 \\times 0,6) = 64 \\pm 1,176 \\Rightarrow \\mathbf{62,82\\text{ kg} \\le \\mu \\le 65,18\\text{ kg}}\\)."
  },
  {
    id: 3,
    topic: "TM 8 - Estimasi Proporsi",
    question: "[Latsol PPT TM 8] Dari sampel 100 mahasiswa gizi, sebanyak 45 orang diterima kerja di Rumah Sakit. Berapa estimasi proporsi mahasiswa gizi yang diterima kerja di RS pada <em>confidence interval</em> 99% (\\(Z = 2,58\\))?",
    options: [
      "\\(0,352 \\le P \\le 0,548\\)",
      "\\(0,322 \\le P \\le 0,578\\)",
      "\\(0,400 \\le P \\le 0,500\\)",
      "\\(0,385 \\le P \\le 0,515\\)"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. Proporsi sampel \\(p = \\frac{45}{100} = 0,45\\).<br>2. \\(SE = \\sqrt{\\frac{0,45 \\times 0,55}{100}} = \\sqrt{0,002475} = 0,04975\\).<br>3. Margin = \\(2,58 \\times 0,04975 = 0,1284\\), sehingga \\(0,45 \\pm 0,1284 \\Rightarrow \\mathbf{0,322 \\le P \\le 0,578}\\) (atau 32,2% s/d 57,8%)."
  },
  {
    id: 4,
    topic: "TM 8 - Konsep Presisi CI",
    question: "Manakah kombinasi tindakan berikut yang dapat <strong>MEMPERSEMPIT</strong> rentang <em>confidence interval</em> (meningkatkan presisi estimasi)?",
    options: [
      "Memperbesar tingkat kepercayaan dari 90% menjadi 99%",
      "Memperkecil ukuran sampel penelitian",
      "Memperbesar jumlah sampel (\\(n\\)) dan memperkecil tingkat kepercayaan (misal 95% ke 90%)",
      "Menghapus kriteria inklusi agar sampel sangat heterogen"
    ],
    answer: 2,
    explanation: "<strong>Konsep Kunci:</strong> Lebar interval ditentukan oleh \\(Z \\times \\frac{\\sigma}{\\sqrt{n}}\\). Jika \\(n\\) diperbesar (penyebut membesar) dan tingkat kepercayaan diperkecil (nilai \\(Z\\) mengecil), maka margin error mengecil sehingga rentang estimasi makin sempit dan presisi."
  },

  // --- TM 9: UJI HIPOTESIS (Soal 5-7) ---
  {
    id: 5,
    topic: "TM 9 - Uji Z 1 Sampel",
    question: "[Latsol 1 PPT TM 9] Rata-rata kolesterol populasi dewasa adalah \\(\\mu_0 = 190\\text{ mg/dL}\\) (\\(\\sigma = 30\\text{ mg/dL}\\)). Sampel acak 36 pasien hipertensi memiliki rata-rata \\(\\bar{x} = 205\\text{ mg/dL}\\). Dengan \\(\\alpha = 0,05\\) (uji 1 arah kanan, \\(Z_{\\text{tabel}} = 1,645\\)), apa keputusannya?",
    options: [
      "\\(Z_{\\text{hitung}} = 3,00 > 1,645 \\rightarrow H_0\\) ditolak (kolesterol pasien hipertensi lebih tinggi)",
      "\\(Z_{\\text{hitung}} = 0,50 < 1,645 \\rightarrow H_0\\) gagal ditolak (tidak lebih tinggi)",
      "\\(Z_{\\text{hitung}} = 3,00 > 1,96 \\rightarrow H_0\\) gagal ditolak",
      "\\(Z_{\\text{hitung}} = 2,00 > 1,645 \\rightarrow H_0\\) diterima"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. Hipotesis \\(H_a: \\mu > 190\\) (<em>one-tail</em> kanan, \\(Z_{\\text{tabel}} = 1,645\\)).<br>2. \\(Z_{\\text{hitung}} = \\frac{205 - 190}{30 / \\sqrt{36}} = \\frac{15}{5} = \\mathbf{3,00}\\).<br>3. Karena \\(Z_{\\text{hitung}} (3,00) > Z_{\\text{tabel}} (1,645)\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 6,
    topic: "TM 9 - Uji t 1 Sampel",
    question: "[Latsol 2 PPT TM 9] Standar jam kerja medis adalah 40 jam/minggu. Sampel 25 tenaga kesehatan di RS X memiliki rata-rata 43,5 jam/minggu dengan \\(s = 6,0\\) jam/minggu. Dengan \\(\\alpha = 0,05\\) (2 arah, \\(df = 24\\), \\(t_{\\text{tabel}} = 2,064\\)), bagaimana hasilnya?",
    options: [
      "\\(t_{\\text{hitung}} = 1,46 < 2,064 \\rightarrow H_0\\) gagal ditolak",
      "\\(t_{\\text{hitung}} = 2,92 > 2,064 \\rightarrow H_0\\) ditolak (jam kerja berbeda dari standar 40 jam)",
      "\\(t_{\\text{hitung}} = 3,50 > 2,064 \\rightarrow H_0\\) diterima",
      "\\(t_{\\text{hitung}} = 0,58 < 2,064 \\rightarrow H_0\\) ditolak"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. Karena \\(\\sigma\\) populasi tidak diketahui, gunakan Uji t (<em>two-tail</em>, \\(df = 24, t_{\\text{tabel}} = 2,064\\)).<br>2. \\(t_{\\text{hitung}} = \\frac{43,5 - 40}{6,0 / \\sqrt{25}} = \\frac{3,5}{1,2} = \\mathbf{2,92}\\).<br>3. Karena \\(2,92 > 2,064\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 7,
    topic: "TM 9 - Uji Proporsi 1 Sampel",
    question: "[Latsol 3 PPT TM 9] Target nasional imunisasi dasar lengkap adalah 85% (\\(P_0 = 0,85\\)). Dari sampel 100 bayi di Desa X, ditemukan 75 bayi (\\(p = 0,75\\)) yang diimunisasi lengkap. Pada \\(\\alpha = 0,05\\) (2 arah, \\(Z_{\\text{tabel}} = 1,96\\)), bagaimana keputusannya?",
    options: [
      "\\(|Z_{\\text{hitung}}| = 2,80 > 1,96 \\rightarrow H_0\\) ditolak (cakupan Desa X berbeda dengan target nasional)",
      "\\(|Z_{\\text{hitung}}| = 1,00 < 1,96 \\rightarrow H_0\\) gagal ditolak",
      "\\(|Z_{\\text{hitung}}| = 0,28 < 1,96 \\rightarrow H_0\\) gagal ditolak",
      "\\(|Z_{\\text{hitung}}| = 3,57 > 1,96 \\rightarrow H_0\\) diterima"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. \\(SE = \\sqrt{\\frac{0,85 \\times 0,15}{100}} = 0,0357\\).<br>2. \\(Z_{\\text{hitung}} = \\frac{0,75 - 0,85}{0,0357} = -2,80\\).<br>3. Karena \\(|Z_{\\text{hitung}}| = 2,80 > Z_{\\text{tabel}} (1,96)\\), <strong>\\(H_0\\) ditolak</strong>."
  },

  // --- TM 10: UJI T DEPENDEN & INDEPENDEN (Soal 8-11) ---
  {
    id: 8,
    topic: "TM 10 - Uji t Dependen",
    question: "[Studi Kasus PPT TM 10] Sebanyak 6 subjek diukur berat badannya sebelum dan sesudah diet. Diperoleh rata-rata selisih \\(\\bar{d} = 10,33\\) kg dan \\(SD_d = 12,98\\) kg. Dengan \\(\\alpha = 0,05\\) (2 arah, \\(df = 5\\), \\(t_{\\text{tabel}} = 2,571\\)), apa kesimpulannya?",
    options: [
      "\\(t_{\\text{hitung}} = 1,95 < 2,571 \\rightarrow H_0\\) diterima (tidak ada perbedaan berat badan)",
      "\\(t_{\\text{hitung}} = 3,12 > 2,571 \\rightarrow H_0\\) ditolak (ada perbedaan berat badan)",
      "\\(t_{\\text{hitung}} = 0,79 < 2,571 \\rightarrow H_0\\) ditolak",
      "\\(t_{\\text{hitung}} = 2,60 > 2,571 \\rightarrow H_0\\) diterima"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. \\(t_{\\text{hitung}} = \\frac{10,33}{12,98 / \\sqrt{6}} = \\frac{10,33}{5,299} = \\mathbf{1,95}\\).<br>2. Dengan \\(df = 6 - 1 = 5\\), \\(t_{\\text{tabel}} = 2,571\\). Karena \\(1,95 < 2,571\\), <strong>\\(H_0\\) diterima</strong>."
  },
  {
    id: 9,
    topic: "TM 10 - Uji t Dependen",
    question: "[Studi Kasus 2 PPT TM 10] Sebanyak 10 ibu hamil diberi tablet Fe. Rata-rata peningkatan Hb \\(\\bar{d} = 1,86\\text{ g/dL}\\) dengan \\(SD_d = 0,60\\text{ g/dL}\\). Peneliti menguji apakah Hb sesudah <strong>lebih tinggi</strong> dari sebelum (<em>one-tail</em>, \\(\\alpha = 5\\%\\), \\(df = 9\\), \\(t_{\\text{tabel}} = 1,833\\)). Hasilnya adalah...",
    options: [
      "\\(t_{\\text{hitung}} = 3,10 > 1,833 \\rightarrow H_0\\) diterima",
      "\\(t_{\\text{hitung}} = 9,80 > 1,833 \\rightarrow H_0\\) ditolak (kadar Hb sesudah Fe lebih tinggi)",
      "\\(t_{\\text{hitung}} = 1,50 < 1,833 \\rightarrow H_0\\) gagal ditolak",
      "\\(t_{\\text{hitung}} = 6,20 > 2,262 \\rightarrow H_0\\) gagal ditolak"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. \\(t_{\\text{hitung}} = \\frac{1,86}{0,60 / \\sqrt{10}} = \\frac{1,86}{0,1897} = \\mathbf{9,80}\\).<br>2. Karena uji 1 arah (\\(t_{\\text{tabel}} = 1,833\\)) dan \\(9,80 > 1,833\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 10,
    topic: "TM 10 - Uji Homogenitas Varian",
    question: "[Latsol PPT TM 10] Penelitian pada 15 pasien jantung (\\(SD = 18\\text{ mmHg}\\)) dan 9 pasien kanker (\\(SD = 50\\text{ mmHg}\\)). Langkah pertama sebelum menghitung Uji t Independen adalah melakukan Uji Homogenitas Varian (Uji F). Berapakah nilai \\(F_{\\text{hitung}}\\)?",
    options: [
      "\\(F = 50 / 18 = 2,78\\)",
      "\\(F = 50^2 / 18^2 = 2500 / 324 = 7,72\\)",
      "\\(F = 18^2 / 50^2 = 0,13\\)",
      "\\(F = 150 / 120 = 1,25\\)"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>Pada Uji F homogenitas, <strong>varian terbesar</strong> diletakkan sebagai pembilang: \\(F = \\frac{S_{\\text{besar}}^2}{S_{\\text{kecil}}^2} = \\frac{50^2}{18^2} = \\frac{2500}{324} = \\mathbf{7,72}\\) (dengan \\(df_1 = 8, df_2 = 14\\))."
  },
  {
    id: 11,
    topic: "TM 10 - Uji Non-Parametrik",
    question: "Jika pada Uji t Independen maupun Uji t Dependen syarat distribusi normal tidak terpenuhi, uji non-parametrik pengganti masing-masing secara berurutan adalah...",
    options: [
      "Uji Mann-Whitney (untuk t independen) dan Uji Wilcoxon (untuk t dependen)",
      "Uji Wilcoxon (untuk t independen) dan Uji Mann-Whitney (untuk t dependen)",
      "Uji Kruskal-Wallis dan Uji Kai Kuadrat",
      "ANOVA One-Way dan Korelasi Spearman"
    ],
    answer: 0,
    explanation: "<strong>Padanan Non-Parametrik:</strong><br>&bull; 2 kelompok <strong>independen</strong> tidak normal &rarr; <strong>Uji Mann-Whitney</strong>.<br>&bull; 2 kelompok <strong>dependen (berpasangan)</strong> tidak normal &rarr; <strong>Uji Wilcoxon</strong>."
  },

  // --- TM 11: ANOVA ONE-WAY & KRUSKAL-WALLIS (Soal 12-14) ---
  {
    id: 12,
    topic: "TM 11 - ANOVA One-Way",
    question: "[Studi Kasus 1 PPT TM 11] Perbandingan 4 jenis obat sakit kepala pada total 20 responden (5 orang per kelompok) menghasilkan \\(SB^2 = 46,71\\) dan \\(SW^2 = 2,02\\). Berapakah nilai \\(F_{\\text{hitung}}\\) dan derajat bebasnya (\\(df_1, df_2\\))?",
    options: [
      "\\(F = 23,12\\) dengan \\(df_1 = 3\\) dan \\(df_2 = 16\\)",
      "\\(F = 0,043\\) dengan \\(df_1 = 4\\) dan \\(df_2 = 20\\)",
      "\\(F = 23,12\\) dengan \\(df_1 = 4\\) dan \\(df_2 = 16\\)",
      "\\(F = 44,69\\) dengan \\(df_1 = 3\\) dan \\(df_2 = 19\\)"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. \\(F = \\frac{SB^2}{SW^2} = \\frac{46,71}{2,02} = \\mathbf{23,12}\\).<br>2. \\(df_1 = k - 1 = 4 - 1 = \\mathbf{3}\\), dan \\(df_2 = N - k = 20 - 4 = \\mathbf{16}\\)."
  },
  {
    id: 13,
    topic: "TM 11 - Derajat Bebas ANOVA",
    question: "[Studi Kasus 2 PPT TM 11] Penelitian melibatkan 23 ibu melahirkan yang dibagi dalam 3 kelompok sosial ekonomi: rendah (\\(n=8\\)), sedang (\\(n=7\\)), dan tinggi (\\(n=8\\)). Berapakah \\(df_1\\) dan \\(df_2\\) untuk melihat Tabel F?",
    options: [
      "\\(df_1 = 3, df_2 = 23\\)",
      "\\(df_1 = 2, df_2 = 20\\)",
      "\\(df_1 = 2, df_2 = 22\\)",
      "\\(df_1 = 3, df_2 = 20\\)"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>Banyak kelompok \\(k = 3\\), total sampel \\(N = 8 + 7 + 8 = 23\\). Maka \\(df_1 = 3 - 1 = \\mathbf{2}\\) dan \\(df_2 = 23 - 3 = \\mathbf{20}\\)."
  },
  {
    id: 14,
    topic: "TM 11 - Uji Kruskal-Wallis",
    question: "[Latsol PPT TM 11] Peneliti membandingkan efektivitas 4 jenis metode diet (masing-masing 5 sampel, total \\(N = 20\\)) dalam menurunkan berat badan, namun data <strong>tidak berdistribusi normal</strong> (\\(\\alpha = 0,05\\)). Tabel statistik apa yang dipakai untuk membandingkan nilai \\(H_{\\text{hitung}}\\)?",
    options: [
      "Tabel t dengan \\(df = 19\\)",
      "Tabel Kai Kuadrat (\\(\\chi^2\\)) dengan \\(df = k - 1 = 3\\) (nilai tabel = 7,815)",
      "Tabel F dengan \\(df_1 = 3\\) dan \\(df_2 = 16\\)",
      "Tabel Z standar"
    ],
    answer: 1,
    explanation: "<strong>Aturan Uji Kruskal-Wallis:</strong> Jika \\(k \\le 3\\) dan \\(n_j \\le 5\\) gunakan Tabel H. Namun jika \\(k > 3\\) (di sini \\(k = 4\\)) atau \\(n_j > 5\\), gunakan pendekatan <strong>Tabel Kai Kuadrat</strong> dengan \\(df = k - 1 = 4 - 1 = 3\\)."
  },

  // --- TM 12: KORELASI & REGRESI SEDERHANA (Soal 15-17) ---
  {
    id: 15,
    topic: "TM 12 - Korelasi Pearson",
    question: "[Studi Kasus PPT TM 12] Survei pada 5 pasien antara usia (\\(X\\)) dan lama hari rawat (\\(Y\\)) menghasilkan \\(r = 0,97\\). Dengan \\(\\alpha = 0,05\\) dan \\(df = 3\\) (\\(r_{\\text{tabel}} = 0,878\\)), bagaimana interpretasinya menurut Colton?",
    options: [
      "Hubungan sedang, \\(H_0\\) gagal ditolak",
      "Hubungan sangat kuat dan positif (\\(r = 0,97 > 0,878\\)), \\(H_0\\) ditolak (ada hubungan signifikan)",
      "Hubungan kuat dan negatif, \\(H_0\\) ditolak",
      "Tidak ada hubungan karena sampel hanya 5 pasien"
    ],
    answer: 1,
    explanation: "<strong>Interpretasi Colton:</strong> Nilai \\(r = 0,97\\) berada di rentang \\(0,76 - 1,00\\) (hubungan <strong>sangat kuat</strong>) dan bertanda positif. Karena \\(r_{\\text{hitung}} (0,97) > r_{\\text{tabel}} (0,878)\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 16,
    topic: "TM 12 - Regresi Sederhana",
    question: "[Studi Kasus PPT TM 12] Persamaan regresi antara jumlah kunjungan pasien (\\(X\\)) dengan pemakaian obat tetrasiklin (\\(Y\\)) di Puskesmas adalah: \\(Y = 96,96 + 1,19X\\). Apa makna koefisien slope \\(b = 1,19\\)?",
    options: [
      "Jika tidak ada kunjungan (\\(X = 0\\)), pemakaian tetrasiklin sebanyak 1,19 buah",
      "Setiap bertambah 1 kunjungan pasien, pemakaian tetrasiklin akan bertambah sebesar 1,19 buah",
      "Korelasi antara kunjungan dan obat adalah 1,19%",
      "Pemakaian obat menurunkan kunjungan sebesar 1,19 kali"
    ],
    answer: 1,
    explanation: "<strong>Makna Koefisien Regresi:</strong> Konstanta \\(a = 96,96\\) adalah nilai awal \\(Y\\) saat \\(X = 0\\), sedangkan koefisien kemiringan (<em>slope</em>) \\(b = 1,19\\) adalah besar penambahan \\(Y\\) setiap kenaikan 1 satuan \\(X\\)."
  },
  {
    id: 17,
    topic: "TM 12 - Koefisien Determinasi",
    question: "Jika dari analisis regresi sederhana diperoleh koefisien korelasi \\(r = 0,90\\), berapakah nilai Koefisien Determinasi (\\(R^2\\)) dan apa artinya?",
    options: [
      "\\(R^2 = 0,81\\) (81% variasi variabel \\(Y\\) dapat dijelaskan oleh variabel \\(X\\))",
      "\\(R^2 = 0,45\\) (45% variabel \\(X\\) dipengaruhi oleh variabel \\(Y\\))",
      "\\(R^2 = 0,90\\) (90% data bebas dari kesalahan error)",
      "\\(R^2 = 1,80\\) (hubungan linier sempurna)"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong> \\(R^2 = r^2 = (0,90)^2 = \\mathbf{0,81}\\) (81%). Artinya 81% variasi variabel dependen \\(Y\\) dijelaskan oleh variabel independen \\(X\\), sedangkan 19% sisanya oleh faktor lain."
  },

  // --- TM 13: UJI KAI KUADRAT (Soal 18-20) ---
  {
    id: 18,
    topic: "TM 13 - Uji Kai Kuadrat",
    question: "[Studi Kasus 1 PPT TM 13] Uji hubungan antara tingkat pendidikan (3 kategori) dengan kelas rawat inap (4 kategori) pada 200 responden menghasilkan \\(\\chi^2_{\\text{hitung}} = 30,11\\). Berapakah \\(df\\) dan nilai \\(\\chi^2_{\\text{tabel}}\\) (\\(\\alpha = 0,05\\))?",
    options: [
      "\\(df = 12, \\chi^2_{\\text{tabel}} = 21,03\\)",
      "\\(df = 6, \\chi^2_{\\text{tabel}} = 12,59 \\rightarrow H_0\\) ditolak (ada hubungan signifikan)",
      "\\(df = 7, \\chi^2_{\\text{tabel}} = 14,07 \\rightarrow H_0\\) gagal ditolak",
      "\\(df = 2, \\chi^2_{\\text{tabel}} = 5,99 \\rightarrow H_0\\) ditolak"
    ],
    answer: 1,
    explanation: "<strong>Langkah Penyelesaian:</strong><br>1. \\(df = (b - 1)(k - 1) = (3 - 1)(4 - 1) = 2 \\times 3 = \\mathbf{6}\\).<br>2. Pada \\(df = 6\\) dan \\(\\alpha = 0,05\\), \\(\\chi^2_{\\text{tabel}} = 12,59\\). Karena \\(30,11 > 12,59\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 19,
    topic: "TM 13 - Uji Homogenitas Kai Kuadrat",
    question: "[Studi Kasus 2 PPT TM 13] Sebanyak 100 pria (30 setuju, 70 tidak setuju) dan 100 wanita (45 setuju, 55 tidak setuju) ditanya tentang kesetaraan gender. Nilai \\(\\chi^2_{\\text{hitung}} = 4,8\\). Dengan \\(\\alpha = 0,05\\) (\\(df = 1, \\chi^2_{\\text{tabel}} = 3,84\\)), kesimpulannya adalah...",
    options: [
      "\\(\\chi^2_{\\text{hitung}} (4,8) > 3,84 \\rightarrow H_0\\) ditolak (ada perbedaan sikap pria dan wanita)",
      "\\(\\chi^2_{\\text{hitung}} (4,8) < 5,99 \\rightarrow H_0\\) diterima",
      "Tidak memenuhi syarat karena nilai \\(E < 5\\)",
      "Harus menggunakan Uji t Dependen"
    ],
    answer: 0,
    explanation: "<strong>Langkah Penyelesaian:</strong> Tabel \\(2\\times 2\\) memiliki \\(df = (2-1)(2-1) = 1\\) dengan \\(\\chi^2_{\\text{tabel}} = 3,84\\). Karena \\(4,8 > 3,84\\), <strong>\\(H_0\\) ditolak</strong>."
  },
  {
    id: 20,
    topic: "TM 13 - Syarat Uji Kai Kuadrat",
    question: "[Studi Kasus 3 PPT TM 13] Pada tabel \\(3\\times 4\\) hubungan pendidikan dengan anemia (\\(N = 60\\)), terdapat 8 sel dengan nilai harapan \\(E < 5\\). Setelah kategori digabung menjadi tabel \\(2\\times 2\\), nilai \\(E\\) terkecil masih 3,6. Tindakan yang tepat adalah...",
    options: [
      "Tetap memaksakan Uji Kai Kuadrat biasa",
      "Menggunakan Uji Fisher Exact sebagai alternatif tabel \\(2\\times 2\\) yang memiliki sel \\(E < 5\\)",
      "Mengubah data kategorik menjadi ANOVA One-Way",
      "Menghapus baris yang memiliki nilai \\(E < 5\\)"
    ],
    answer: 1,
    explanation: "<strong>Aturan Kai Kuadrat:</strong> Tidak boleh ada sel \\(E < 1\\) dan maksimal 20% sel \\(E < 5\\). Jika setelah penggabungan kategori menjadi tabel \\(2\\times 2\\) masih ada sel \\(E < 5\\), wajib beralih ke <strong>Uji Fisher Exact</strong>."
  }
];

// =========================================================================
// STATE MANAGEMENT & RENDERER EDUKATIF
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

// Asisten Interaktif Penentu Jenis Uji Statistik
function updateDecisionHelper() {
  const varType = document.getElementById("b2-dec-var")?.value;
  const groupCount = document.getElementById("b2-dec-group")?.value;
  const normalCond = document.getElementById("b2-dec-normal")?.value;
  const outEl = document.getElementById("b2-dec-result");
  if (!outEl || !varType) return;

  let rekom = "";
  let alasan = "";

  if (varType === "cat_cat") {
    rekom = "Uji Kai Kuadrat (Chi-Square) [TM 13]";
    alasan = "Kedua variabel berbentuk kategorik (frekuensi). Pastikan tidak ada sel dengan harapan \\(E < 1\\) dan maksimal 20% sel \\(E < 5\\). Jika pada tabel \\(2\\times 2\\) masih ada \\(E < 5\\), gunakan <strong>Uji Fisher Exact</strong>.";
  } else if (varType === "num_num") {
    rekom = "Korelasi Pearson & Regresi Linier Sederhana [TM 12]";
    alasan = "Kedua variabel berbentuk numerik. Gunakan Korelasi (\\(r\\)) untuk mengukur keeratan hubungan dan Regresi (\\(Y = a + bX\\)) untuk memprediksi nilai \\(Y\\). Jika tidak normal, gunakan <strong>Korelasi Spearman</strong>.";
  } else if (varType === "cat_num") {
    if (groupCount === "1") {
      rekom = "Uji Beda Mean 1 Sampel (Uji Z atau Uji t) [TM 9]";
      alasan = "Membandingkan 1 kelompok sampel dengan nilai standar populasi. Pakai <strong>Uji Z</strong> jika \\(\\sigma\\) populasi diketahui, atau <strong>Uji t</strong> jika hanya \\(s\\) sampel yang diketahui.";
    } else if (groupCount === "2_paired") {
      rekom = normalCond === "yes" ? "Uji t Dependen (Paired t-Test) [TM 10]" : "Uji Wilcoxon (Non-Parametrik) [TM 10]";
      alasan = normalCond === "yes"
        ? "Membandingkan 2 pengukuran berpasangan (misal <em>pre-test vs post-test</em> subjek yang sama) dengan selisih data berdistribusi normal."
        : "Karena syarat distribusi normal pada data berpasangan tidak terpenuhi, gunakan padanan non-parametriknya yaitu <strong>Uji Wilcoxon</strong>.";
    } else if (groupCount === "2_indep") {
      rekom = normalCond === "yes" ? "Uji t Independen (diawali Uji F Varian) [TM 10]" : "Uji Mann-Whitney (Non-Parametrik) [TM 10]";
      alasan = normalCond === "yes"
        ? "Membandingkan 2 kelompok subjek yang terpisah dan berdistribusi normal. Lakukan <strong>Uji F</strong> dulu untuk menentukan rumus varian sama atau berbeda."
        : "Karena data 2 kelompok independen tidak berdistribusi normal, gunakan padanan non-parametriknya yaitu <strong>Uji Mann-Whitney</strong>.";
    } else if (groupCount === "3plus") {
      rekom = normalCond === "yes" ? "Uji ANOVA One-Way (Uji F) [TM 11]" : "Uji Kruskal-Wallis (Non-Parametrik) [TM 11]";
      alasan = normalCond === "yes"
        ? "Membandingkan rata-rata 3 kelompok atau lebih secara serentak tanpa menaikkan risiko kesalahan Tipe I (\\(\\alpha\\))."
        : "Karena data pada 3 kelompok atau lebih tidak berdistribusi normal, gunakan <strong>Uji Kruskal-Wallis</strong> berbasis peringkat.";
    }
  }

  outEl.innerHTML = `<strong>Rekomendasi Uji: ${rekom}</strong><br><span style="font-size: 0.92rem;">${alasan}</span>`;
  renderMathJaxB2(outEl);
}

// Render Materi & Rumus dengan Alur Belajar 4 Tahap (TM 8 - TM 13)
function showBiostat2Materi(tmKey, btnEl) {
  const materiSection = document.getElementById("b2-materi-section");
  // Sisipkan Asisten Penentu Uji di bagian atas materi jika belum ada
  if (materiSection && !document.getElementById("b2-decision-box")) {
    const helperDiv = document.createElement("div");
    helperDiv.id = "b2-decision-box";
    helperDiv.className = "info-box";
    helperDiv.style.cssText = "margin-bottom: 1.25rem; border-left: 4px solid var(--primary-color, #4f46e5);";
    helperDiv.innerHTML = `
      <div style="font-weight: 700; margin-bottom: 0.5rem;">Asisten Penentu Uji Statistik (Pilih Kasus Kamu):</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 0.6rem; margin-bottom: 0.75rem;">
        <div>
          <label style="font-size: 0.8rem; font-weight: 600; display: block; margin-bottom: 0.2rem;">1. Jenis Variabel:</label>
          <select id="b2-dec-var" class="styled-select" onchange="updateDecisionHelper()" style="width: 100%; padding: 0.45rem;">
            <option value="cat_num">Kategorik vs Numerik (Beda Mean)</option>
            <option value="num_num">Numerik vs Numerik (Hubungan/Prediksi)</option>
            <option value="cat_cat">Kategorik vs Kategorik (Tabel Silang)</option>
          </select>
        </div>
        <div>
          <label style="font-size: 0.8rem; font-weight: 600; display: block; margin-bottom: 0.2rem;">2. Jumlah & Sifat Kelompok:</label>
          <select id="b2-dec-group" class="styled-select" onchange="updateDecisionHelper()" style="width: 100%; padding: 0.45rem;">
            <option value="1">1 Kelompok vs Standar Populasi</option>
            <option value="2_paired">2 Kelompok Berpasangan (Pre-Post)</option>
            <option value="2_indep">2 Kelompok Bebas (Independen)</option>
            <option value="3plus">3 Kelompok atau Lebih (k &ge; 3)</option>
          </select>
        </div>
        <div>
          <label style="font-size: 0.8rem; font-weight: 600; display: block; margin-bottom: 0.2rem;">3. Distribusi Data:</label>
          <select id="b2-dec-normal" class="styled-select" onchange="updateDecisionHelper()" style="width: 100%; padding: 0.45rem;">
            <option value="yes">Normal (Parametrik)</option>
            <option value="no">Tidak Normal (Non-Parametrik)</option>
          </select>
        </div>
      </div>
      <div id="b2-dec-result" style="padding: 0.65rem; border-radius: 8px; background: rgba(79, 70, 229, 0.08);"></div>
    `;
    materiSection.insertBefore(helperDiv, materiSection.firstChild);
    updateDecisionHelper();
  }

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
      <strong>Tahap 1 &mdash; Tujuan & Intuisi Penelitian:</strong><br>${item.intuisi}
    </div>

    <div style="margin-bottom: 1rem;">
      <strong>Tahap 2 &mdash; Syarat Mutlak (Asumsi) & Alternatif Uji:</strong>
      ${item.syarat}
    </div>

    <div style="margin-bottom: 1rem; overflow-x: auto; padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 8px;">
      <strong>Tahap 3 &mdash; Rumus Utama:</strong>
      ${item.rumus}
    </div>

    <div class="info-box" style="margin-bottom: 1rem; background-color: rgba(16, 185, 129, 0.08); border-left: 4px solid #10b981;">
      <strong>Tahap 4 &mdash; Contoh Hitungan Langkah-demi-Langkah:</strong><br>${item.contoh}
    </div>

    <div class="result-box">
      <strong>Panduan Membaca Tabel & Keputusan Uji:</strong><br>${item.tabel}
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
    nextBtn.textContent = (b2CurrentIndex === b2QuizData.length - 1) ? "Lihat Hasil & Analisis Topik" : "Soal Selanjutnya \u2192";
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
  const topicStats = {};

  b2UserAnswers.forEach((ans, idx) => {
    const q = b2QuizData[idx];
    const tmPrefix = q.topic.split(" - ")[0]; // Misal: "TM 8", "TM 9", dst.
    if (!topicStats[tmPrefix]) topicStats[tmPrefix] = { correct: 0, total: 0 };
    topicStats[tmPrefix].total++;

    if (ans === q.answer) {
      correctCount++;
      topicStats[tmPrefix].correct++;
    }
  });

  const percentage = Math.round((correctCount / b2QuizData.length) * 100);
  if (finalScoreVal) finalScoreVal.textContent = percentage;

  // Buat ringkasan penguasaan per pertemuan (TM 8 - TM 13)
  const tmOrder = ["TM 8", "TM 9", "TM 10", "TM 11", "TM 12", "TM 13"];
  let breakdownHTML = `<p style="margin-bottom: 0.8rem;">Kamu berhasil menjawab <strong>${correctCount} dari ${b2QuizData.length} soal</strong> dengan benar.</p>`;
  breakdownHTML += `<div style="text-align: left; max-width: 460px; margin: 0 auto 1.25rem auto; padding: 0.9rem; border-radius: 10px; border: 1px solid var(--border-color);">`;
  breakdownHTML += `<div style="font-weight: 700; margin-bottom: 0.5rem;">Evaluasi Penguasaan per Pertemuan:</div>`;

  tmOrder.forEach(tm => {
    if (topicStats[tm]) {
      const s = topicStats[tm];
      const statusBadge = s.correct === s.total
        ? `<span style="color: #059669; font-weight: 700;">Sangat Baik (${s.correct}/${s.total})</span>`
        : s.correct > 0
          ? `<span style="color: #d97706; font-weight: 700;">Cukup (${s.correct}/${s.total})</span>`
          : `<span style="color: #dc2626; font-weight: 700;">Perlu Ulang Materi (${s.correct}/${s.total})</span>`;
      breakdownHTML += `<div style="display: flex; justify-content: space-between; padding: 0.25rem 0; border-bottom: 1px dashed var(--border-color); font-size: 0.9rem;"><span>${tm}</span>${statusBadge}</div>`;
    }
  });
  breakdownHTML += `</div>`;

  if (finalDetailEl) {
    finalDetailEl.innerHTML = breakdownHTML;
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
