// ==========================================
// MODUL GIZI KESMAS LANJUT (40 SOAL + MATERI)
// ==========================================

const GIZI_LANJUT_MATERI = {
    mikro: {
        title: "Gizi Mikro (TM 9)",
        points: [
            "Vitamin larut lemak (A, D, E, K) & larut air (B kompleks, C); mineral makro & trace elements (<100 mg/hari: Fe, yodium, zinc, selenium).",
            "Prevalensi anemia kesmas: ≤4,9% normal; 5,0–19,9% ringan; 20,0–39,9% sedang; ≥40,0% berat.",
            "Aturan TTD: ibu hamil minimal 90 tablet; WUS/remaja 12–13 tablet/bulan.",
            "Enhancer Fe: Vitamin C, vitamin A/folat, protein. Inhibitor Fe: fitat, oksalat, tanin.",
            "KVA klinis: xerophthalmia (bintik Bitot, xerosis kornea, ulkus, keratomalasia); subklinis: serum retinol <20 µg/dL."
        ]
    },
    kurang_makro: {
        title: "Kekurangan Gizi Makro (TM 11)",
        points: [
            "Indeks: BB/U (underweight), BB/PB atau BB/TB (wasting), PB/U atau TB/U (stunting), LiLA <23,5 cm (risiko KEK).",
            "1.000 HPK = 270 hari kehamilan + 730 hari (0–2 tahun); gangguan memicu metabolic programming / thrifty adaptation.",
            "Stranas P3S (2025–2029): intervensi spesifik (TTD, PMT, ASI eksklusif, MP-ASI, imunisasi) & sensitif (sanitasi, air bersih, bansos).",
            "MBG kelompok 3B (Perpres No. 115/2025): menyasar ibu hamil, ibu menyusui, dan balita."
        ]
    },
    lebih_makro: {
        title: "Kelebihan Gizi Makro (TM 12)",
        points: [
            "TEF: protein tertinggi (20–30%), karbohidrat (5–10%), lemak (0–3%).",
            "IMT Pedoman Gizi Seimbang: normal 18,5–25,0; obesitas sentral lingkar perut ≥90 cm (pria) dan ≥80 cm (wanita).",
            "Aktivitas aerobik: 150–300 menit/minggu (sedang) atau 75–150 menit (berat) + latihan otot ≥2x/minggu."
        ]
    },
    infeksi: {
        title: "Gizi & Penyakit Infeksi (TM 15)",
        points: [
            "Siklus dua arah: malnutrisi menurunkan imunitas; infeksi memicu anoreksia (IL-1β, IL-6, TNF-α) & malabsorpsi (atrofi vili/leaky gut).",
            "Demam menaikkan BMR sekitar 10–13% per 1°C.",
            "Pencegahan: primer (imunisasi, PHBS), sekunder (skrining/tata laksana), tersier (rehabilitasi gizi & cegah relaps)."
        ]
    },
    degeneratif: {
        title: "Penyakit Degeneratif & SEM (TM 13–14)",
        points: [
            "DM Tipe 2: Diet 3J, DSMES, dukungan keluarga & kader.",
            "PJK: pola Mediterania, Posbindu PTM, PRB.",
            "Stroke & Hipertensi: pola DASH (batasi natrium, naikkan kalium), kontrol rutin.",
            "Dislipidemia & MASLD: CKG, pemantauan lipid/hati (steatosis ≥5%), penurunan BB bertahap.",
            "Osteoporosis: kalsium 1.000–1.200 mg, vitamin D, protein memadai, latihan beban."
        ]
    }
};

const GIZI_LANJUT_BANK = [
    // ==================== GIZI MIKRO (1–8) ====================
    {
        topic: "Gizi Mikro",
        q: "Ambang batas prevalensi anemia pada populasi yang dikategorikan sebagai masalah kesehatan masyarakat berat adalah...",
        options: ["≤ 4,9%", "5,0–19,9%", "20,0–39,9%", "≥ 40,0%"],
        answer: 3,
        explanation: "Prevalensi anemia ≥40,0% termasuk kategori berat; ≤4,9% normal, 5,0–19,9% ringan, dan 20,0–39,9% sedang."
    },
    {
        topic: "Gizi Mikro",
        q: "Aturan minimal konsumsi Tablet Tambah Darah (TTD) bagi ibu hamil selama kehamilan adalah...",
        options: ["30 tablet", "60 tablet", "90 tablet", "120 tablet"],
        answer: 2,
        explanation: "Ibu hamil dianjurkan minimal 90 tablet TTD; WUS/remaja 12–13 tablet/bulan."
    },
    {
        topic: "Gizi Mikro",
        q: "Senyawa yang bertindak sebagai inhibitor penyerapan zat besi non-heme antara lain...",
        options: ["Vitamin C dan folat", "Fitat, oksalat, dan tanin", "Asam askorbat dan protein hewani", "Retinol dan beta-karoten"],
        answer: 1,
        explanation: "Fitat, oksalat, dan tanin menghambat absorpsi Fe; vitamin C, vitamin A/folat, dan protein adalah enhancer."
    },
    {
        topic: "Gizi Mikro",
        q: "Manifestasi klinis Kekurangan Vitamin A (KVA) pada mata yang disebut xerophthalmia mencakup...",
        options: ["Katarak senilis", "Bintik Bitot dan keratomalasia", "Glaukoma akut", "Ablasio retina"],
        answer: 1,
        explanation: "Spektrum klinis KVA meliputi xerosis konjungtiva, bintik Bitot, xerosis kornea, ulkus, dan keratomalasia."
    },
    {
        topic: "Gizi Mikro",
        q: "Kebutuhan yodium harian pada orang dewasa umumnya berada di kisaran...",
        options: ["50 mcg", "150 mcg", "500 mcg", "1.000 mcg"],
        answer: 1,
        explanation: "Dewasa sekitar 150 mcg/hari; meningkat pada kehamilan (220–250 mcg) dan menyusui (250–290 mcg)."
    },
    {
        topic: "Gizi Mikro",
        q: "Kelompok vitamin berikut yang tergolong larut lemak adalah...",
        options: ["B1, B2, B6, C", "A, D, E, K", "C, Folat, B12, Niasin", "B3, B5, Biotin, K"],
        answer: 1,
        explanation: "Vitamin larut lemak adalah A, D, E, dan K; vitamin B kompleks dan C larut air."
    },
    {
        topic: "Gizi Mikro",
        q: "Batas kadar serum retinol yang umumnya menandakan defisiensi vitamin A subklinis adalah...",
        options: ["< 20 µg/dL", "< 50 µg/dL", "< 80 µg/dL", "< 100 µg/dL"],
        answer: 0,
        explanation: "Serum retinol <20 µg/dL digunakan sebagai indikator biokimia KVA subklinis."
    },
    {
        topic: "Gizi Mikro",
        q: "Contoh strategi fortifikasi pangan berbasis populasi untuk pencegahan GAKY adalah...",
        options: ["Suplementasi zinc 10 hari", "Garam beryodium sesuai SNI", "Pemberian kapsul biru saja", "Diet bebas natrium"],
        answer: 1,
        explanation: "Fortifikasi garam beryodium berstandar SNI merupakan intervensi jangka panjang pencegahan GAKY."
    },

    // ==================== KEKURANGAN GIZI MAKRO (9–16) ====================
    {
        topic: "Kekurangan Makro",
        q: "Ambang batas LiLA untuk mendeteksi risiko KEK pada WUS/ibu hamil adalah...",
        options: ["< 21,0 cm", "< 23,5 cm", "< 25,0 cm", "< 27,0 cm"],
        answer: 1,
        explanation: "LiLA < 23,5 cm menandakan risiko Kurang Energi Kronik (KEK)."
    },
    {
        topic: "Kekurangan Makro",
        q: "Periode 1.000 Hari Pertama Kehidupan (HPK) terdiri dari...",
        options: [
            "180 hari hamil + 540 hari anak",
            "270 hari kehamilan + 730 hari (0–2 tahun)",
            "300 hari hamil + 700 hari (0–3 tahun)",
            "270 hari kehamilan + 365 hari (0–1 tahun)"
        ],
        answer: 1,
        explanation: "1.000 HPK mencakup 270 hari kehamilan dan 730 hari pertama kehidupan (0–2 tahun)."
    },
    {
        topic: "Kekurangan Makro",
        q: "Istilah wasting pada pemantauan pertumbuhan balita mengacu pada indeks antropometri...",
        options: ["BB/U", "PB/U atau TB/U", "BB/PB atau BB/TB", "LiLA/U"],
        answer: 2,
        explanation: "Wasting dinilai dari BB/PB atau BB/TB; stunting dari PB/U atau TB/U; underweight dari BB/U."
    },
    {
        topic: "Kekurangan Makro",
        q: "Fenomena metabolic programming / thrifty adaptation akibat kekurangan gizi di 1.000 HPK dapat meningkatkan risiko...",
        options: [
            "Penurunan kadar kolesterol total selamanya",
            "Obesitas dan PTM saat dewasa",
            "Kekebalan permanen terhadap infeksi",
            "Peningkatan kepadatan tulang"
        ],
        answer: 1,
        explanation: "Adaptasi hemat energi pada awal kehidupan meningkatkan kerentanan terhadap obesitas dan PTM saat dewasa."
    },
    {
        topic: "Kekurangan Makro",
        q: "Dalam Stranas P3S (2025–2029), program sanitasi, air bersih, dan bansos/PKH termasuk kategori...",
        options: ["Intervensi spesifik", "Intervensi sensitif", "Tata laksana klinis akut", "Surveilans laboratorium"],
        answer: 1,
        explanation: "Intervensi sensitif menyasar determinan tidak langsung seperti sanitasi, air bersih, dan perlindungan sosial."
    },
    {
        topic: "Kekurangan Makro",
        q: "Indeks antropometri yang paling menggambarkan status gizi kronis (pendek/stunting) pada anak adalah...",
        options: ["BB/U", "PB/U atau TB/U", "BB/TB", "IMT/U"],
        answer: 1,
        explanation: "PB/U atau TB/U digunakan untuk mendeteksi stunting (gangguan pertumbuhan linear jangka panjang)."
    },
    {
        topic: "Kekurangan Makro",
        q: "Intervensi spesifik percepatan penurunan stunting yang dilakukan di sektor kesehatan antara lain...",
        options: [
            "Pembangunan jalan tol antarprovinsi",
            "TTD, PMT, ASI eksklusif, MP-ASI, dan imunisasi",
            "Subsidi bahan bakar industri",
            "Pajak barang mewah"
        ],
        answer: 1,
        explanation: "Intervensi spesifik menyasar langsung penyebab masalah gizi pada 1.000 HPK."
    },
    {
        topic: "Kekurangan Makro",
        q: "Pada kerangka MBG untuk kelompok 3B (Perpres No. 115/2025), sasaran yang dimaksud adalah...",
        options: [
            "Bumil, busui, dan balita",
            "Bumil, lansia, dan pekerja pabrik",
            "Bayi, remaja, dan atlet",
            "Balita, pelajar SMA, dan mahasiswa"
        ],
        answer: 0,
        explanation: "Kelompok 3B merujuk pada ibu hamil, ibu menyusui, dan balita."
    },

    // ==================== KELEBIHAN GIZI MAKRO (17–24) ====================
    {
        topic: "Kelebihan Makro",
        q: "Komponen zat gizi makro dengan Thermic Effect of Food (TEF) tertinggi adalah...",
        options: ["Karbohidrat (5–10%)", "Lemak (0–3%)", "Protein (20–30%)", "Serat larut air"],
        answer: 2,
        explanation: "Protein memiliki TEF tertinggi (20–30%), disusul karbohidrat (5–10%) dan lemak (0–3%)."
    },
    {
        topic: "Kelebihan Makro",
        q: "Berdasarkan Pedoman Gizi Seimbang, rentang IMT normal untuk dewasa adalah...",
        options: ["17,0–22,9", "18,5–25,0", "20,0–27,0", "22,0–29,9"],
        answer: 1,
        explanation: "IMT normal berada pada rentang 18,5–25,0."
    },
    {
        topic: "Kelebihan Makro",
        q: "Ambang batas lingkar perut yang menandakan obesitas sentral di Indonesia adalah...",
        options: [
            "≥ 80 cm (pria) dan ≥ 70 cm (wanita)",
            "≥ 90 cm (pria) dan ≥ 80 cm (wanita)",
            "≥ 100 cm (pria) dan ≥ 88 cm (wanita)",
            "≥ 85 cm (pria) dan ≥ 85 cm (wanita)"
        ],
        answer: 1,
        explanation: "Obesitas sentral ditandai lingkar perut ≥90 cm pada pria dan ≥80 cm pada wanita."
    },
    {
        topic: "Kelebihan Makro",
        q: "Anjuran aktivitas fisik aerobik intensitas sedang untuk pencegahan/pengelolaan kelebihan berat badan adalah...",
        options: ["30–60 menit/minggu", "150–300 menit/minggu", "400–500 menit/minggu", "Peregangan 10 menit/hari"],
        answer: 1,
        explanation: "Anjuran aerobik intensitas sedang adalah 150–300 menit/minggu (atau 75–150 menit berat) + latihan otot ≥2x/minggu."
    },
    {
        topic: "Kelebihan Makro",
        q: "Dampak kelebihan gizi makro pada sistem reproduksi perempuan yang sering dibahas antara lain...",
        options: ["PCOS dan gangguan ovulasi", "Hipoplasia tiroid bawaan", "Defisiensi faktor koagulasi VIII", "Osteomalasia kongenital"],
        answer: 0,
        explanation: "Resistensi insulin dan kelebihan adipositas berkaitan dengan PCOS serta gangguan ovulasi."
    },
    {
        topic: "Kelebihan Makro",
        q: "Kondisi dasar terjadinya kenaikan berat badan jangka panjang akibat kelebihan energi adalah...",
        options: ["Negative energy balance", "Positive energy balance", "Zero nitrogen balance", "Hipoglikemia reaktif"],
        answer: 1,
        explanation: "Kelebihan asupan energi dibanding pengeluaran jangka panjang menghasilkan positive energy balance."
    },
    {
        topic: "Kelebihan Makro",
        q: "Frekuensi minimal latihan penguatan otot yang dianjurkan per minggu adalah...",
        options: ["1 kali", "≥ 2 kali", "Setiap 2 minggu", "Tidak dianjurkan jika IMT > 25"],
        answer: 1,
        explanation: "Latihan penguatan otot dianjurkan minimal 2 kali per minggu."
    },
    {
        topic: "Kelebihan Makro",
        q: "Contoh intervensi kelebihan gizi makro di tingkat negara/kebijakan publik adalah...",
        options: [
            "Self-monitoring buku harian makan",
            "Pelabelan gizi, keterjangkauan pangan sehat, dan RTH/jalur pejalan kaki",
            "Konseling individu di rumah",
            "Pengukuran LiLA kader"
        ],
        answer: 1,
        explanation: "Intervensi struktural membentuk lingkungan pangan dan ruang gerak yang mendukung perilaku sehat."
    },

    // ==================== GIZI & PENYAKIT INFEKSI (25–32) ====================
    {
        topic: "Infeksi",
        q: "Kenaikan BMR akibat demam pada infeksi diperkirakan sekitar...",
        options: ["1–2% per 1°C", "10–13% per 1°C", "25–30% per 1°C", "Tidak mengalami perubahan"],
        answer: 1,
        explanation: "Demam meningkatkan BMR sekitar 10–13% per kenaikan 1°C."
    },
    {
        topic: "Infeksi",
        q: "Sitokin proinflamasi seperti IL-1β, IL-6, dan TNF-α saat infeksi berperan memicu...",
        options: ["Hiperfagia ekstrem", "Anoreksia / penurunan nafsu makan", "Peningkatan absorpsi zat besi usus", "Penurunan katabolisme protein"],
        answer: 1,
        explanation: "Sitokin proinflamasi menekan nafsu makan (anoreksia) dan mempercepat katabolisme."
    },
    {
        topic: "Infeksi",
        q: "Mengapa karbohidrat dan lemak tetap penting dalam manajemen gizi penyakit infeksi?",
        options: [
            "Menggantikan fungsi antibodi",
            "Sumber energi agar protein tubuh tidak dipecah berlebih (protein-sparing)",
            "Menghentikan replikasi virus secara langsung",
            "Menurunkan suhu tubuh tanpa antipiretik"
        ],
        answer: 1,
        explanation: "Ketersediaan energi non-protein membantu efek protein-sparing sehingga massa otot/protein fungsional terjaga."
    },
    {
        topic: "Infeksi",
        q: "Contoh upaya pencegahan tersier pada gizi & penyakit infeksi adalah...",
        options: [
            "Imunisasi dasar lengkap",
            "Edukasi cuci tangan pakai sabun",
            "Rehabilitasi gizi untuk mencegah komplikasi dan kekambuhan",
            "Penyediaan air bersih desa"
        ],
        answer: 2,
        explanation: "Pencegahan tersier berfokus pada rehabilitasi gizi, pemulihan, dan pencegahan komplikasi/kekambuhan."
    },
    {
        topic: "Infeksi",
        q: "Perubahan mukosa usus akibat malnutrisi & infeksi berulang (leaky gut & atrofi vili) terutama berdampak pada...",
        options: [
            "Penurunan filtrasi glomerulus",
            "Malabsorpsi zat gizi dan translokasi patogen",
            "Peningkatan kapasitas paru",
            "Hipertrofi kelenjar ludah"
        ],
        answer: 1,
        explanation: "Kerusakan sawar dan vili usus menyebabkan malabsorpsi serta meningkatkan risiko translokasi patogen."
    },
    {
        topic: "Infeksi",
        q: "Perubahan hormon nafsu makan yang sering menyertai anoreksia akibat infeksi adalah...",
        options: [
            "Ghrelin naik dan leptin turun",
            "Ghrelin turun dan leptin naik",
            "Insulin turun drastis tanpa glukagon",
            "Kortisol nol"
        ],
        answer: 1,
        explanation: "Penurunan ghrelin dan peningkatan leptin/sitokin memperkuat sinyal kenyang dan menurunkan nafsu makan."
    },
    {
        topic: "Infeksi",
        q: "Mikronutrien yang berperan penting dalam integritas epitel dan fungsi imun saat infeksi antara lain...",
        options: ["Vitamin A, C, D, zinc, dan selenium", "Natrium klorida saja", "Kalsium karbonat murni", "Vitamin K saja"],
        answer: 0,
        explanation: "Vitamin A, C, D, E, B6, zinc, Fe, dan selenium mendukung pertahanan imun bawaan maupun adaptif."
    },
    {
        topic: "Infeksi",
        q: "Contoh pencegahan sekunder pada gizi & penyakit infeksi adalah...",
        options: [
            "Skrining status gizi dan deteksi dini serta tata laksana infeksi",
            "Imunisasi campak-rubela",
            "Pembangunan IPAL komunal",
            "Fisioterapi pasca-stroke"
        ],
        answer: 0,
        explanation: "Pencegahan sekunder berfokus pada skrining, deteksi dini, dan penanganan tepat waktu."
    },

    // ==================== DEGENERATIF & SEM (33–40) ====================
    {
        topic: "Degeneratif",
        q: "Prinsip pengaturan makan yang umum dipakai pada pengendalian DM Tipe 2 adalah...",
        options: ["Diet 3J (Jumlah, Jenis, Jadwal)", "Diet tinggi natrium dan lemak jenuh", "Puasa air tanpa karbohidrat", "Pembatasan cairan <500 mL/hari"],
        answer: 0,
        explanation: "Diet 3J (Jumlah, Jenis, Jadwal) dipadukan dengan DSMES dan dukungan keluarga/layanan."
    },
    {
        topic: "Degeneratif",
        q: "Pola makan yang paling ditekankan untuk menurunkan tekanan darah dan risiko stroke adalah...",
        options: ["DASH", "Karnivora tinggi garam", "Rendah serat tinggi gula", "Tinggi lemak trans"],
        answer: 0,
        explanation: "DASH menekankan pembatasan natrium dan peningkatan kalium, serat, buah, serta sayur."
    },
    {
        topic: "Degeneratif",
        q: "Pada kelompok Penyakit Jantung Koroner (PJK), pendekatan berbasis komunitas & layanan primer yang relevan adalah...",
        options: [
            "Pola Mediterania, Posbindu PTM, dan Program Rujuk Balik (PRB)",
            "Suplementasi besi dosis tinggi rutin tanpa indikasi",
            "Menghindari seluruh aktivitas fisik",
            "Penghentian obat antihipertensi mandiri"
        ],
        answer: 0,
        explanation: "Pola makan kardioprotektif (seperti Mediterania) dipadukan dengan Posbindu PTM dan PRB."
    },
    {
        topic: "Degeneratif",
        q: "Pada dislipidemia dan MASLD, intervensi gaya hidup inti meliputi...",
        options: [
            "Pemantauan profil lipid/hati serta penurunan BB bertahap",
            "Peningkatan minuman berpemanis",
            "Menghindari pemeriksaan ulang kolesterol",
            "Diet nol lemak esensial"
        ],
        answer: 0,
        explanation: "Penurunan berat badan bertahap dan pemantauan klinis/CKG menjadi pilar utama."
    },
    {
        topic: "Degeneratif",
        q: "Kombinasi nutrisi utama untuk mendukung kepadatan mineral tulang (BMD) pada osteoporosis adalah...",
        options: [
            "Kalsium (1.000–1.200 mg), Vitamin D, dan protein memadai",
            "Natrium tinggi, kafein berlebih, dan fosfor murni",
            "Vitamin C saja tanpa mineral",
            "Gula sederhana dan lemak jenuh"
        ],
        answer: 0,
        explanation: "Kalsium, vitamin D, dan protein adekuat dikombinasikan dengan latihan beban serta skrining risiko."
    },
    {
        topic: "Degeneratif",
        q: "Ambang batas penumpukan lemak hati pada steatosis hepatik (MASL) umumnya didefinisikan sebagai...",
        options: ["≥ 1%", "≥ 5% hepatosit", "≥ 25% hepatosit", "≥ 50% hepatosit"],
        answer: 1,
        explanation: "Steatosis hati umumnya ditandai akumulasi lemak ≥5% hepatosit."
    },
    {
        topic: "Degeneratif",
        q: "Contoh intervensi level kebijakan/lingkungan pada pengendalian PTM (seperti GGL) adalah...",
        options: [
            "Pelabelan gizi, pembatasan gula/garam/lemak, dan GERMAS",
            "Pemberian obat antibiotik profilaksis massal",
            "Penghapusan Posyandu Lansia",
            "Anjuran konsumsi minuman manis kemasan"
        ],
        answer: 0,
        explanation: "Regulasi GGL, pelabelan, dan gerakan masyarakat memperkuat pencegahan PTM lintas sektor."
    },
    {
        topic: "Degeneratif",
        q: "Osteoporosis sekunder pada dasarnya disebabkan oleh...",
        options: [
            "Penuaan alami dan menopause saja",
            "Penyakit penyerta atau obat tertentu (misalnya glukokortikoid jangka panjang)",
            "Kelebihan kalsium makanan",
            "Aktivitas jalan kaki rutin"
        ],
        answer: 1,
        explanation: "Osteoporosis sekunder terkait kondisi medis atau terapi obat seperti glukokortikoid, sedangkan primer terkait usia/menopause."
    }
];

let giziLanjutDeck = [];
let giziLanjutCurrentIdx = 0;
let giziLanjutAnswers = [];
let giziLanjutActiveTopic = "ALL";

function switchGiziLanjutMode(mode) {
    const materiSec = document.getElementById("gizi-materi-section");
    const kuisSec = document.getElementById("gizi-kuis-section");
    const btnMateri = document.getElementById("btn-gizi-mode-materi");
    const btnKuis = document.getElementById("btn-gizi-mode-kuis");

    if (materiSec) materiSec.classList.toggle("hidden", mode !== "materi");
    if (kuisSec) kuisSec.classList.toggle("hidden", mode !== "kuis");
    if (btnMateri) btnMateri.classList.toggle("active", mode === "materi");
    if (btnKuis) btnKuis.classList.toggle("active", mode === "kuis");

    if (mode === "materi") showGiziLanjutMateri("mikro");
}

function showGiziLanjutMateri(key, btnEl) {
    const data = GIZI_LANJUT_MATERI[key] || GIZI_LANJUT_MATERI.mikro;
    const display = document.getElementById("gizi-materi-display");
    if (!display) return;

    if (btnEl) {
        document.querySelectorAll("#gizi-topik-pills .pill-btn").forEach(b => b.classList.remove("active"));
        btnEl.classList.add("active");
    }

    display.innerHTML = `
        <h3>${data.title}</h3>
        <ul>${data.points.map(p => `<li>${p}</li>`).join("")}</ul>
    `;
}

function startGiziLanjutQuiz() {
    const topicSelect = document.getElementById("giziTopicFilter");
    giziLanjutActiveTopic = topicSelect ? topicSelect.value : "ALL";

    const filtered = giziLanjutActiveTopic === "ALL"
        ? [...GIZI_LANJUT_BANK]
        : GIZI_LANJUT_BANK.filter(item => item.topic === giziLanjutActiveTopic);

    giziLanjutDeck = filtered.sort(() => Math.random() - 0.5);
    giziLanjutCurrentIdx = 0;
    giziLanjutAnswers = new Array(giziLanjutDeck.length).fill(null);

    document.getElementById("quiz-start-screen-gizi").classList.add("hidden");
    document.getElementById("quiz-result-card-gizi").classList.add("hidden");
    document.getElementById("quiz-main-container-gizi").classList.remove("hidden");

    renderGiziLanjutPalette();
    renderGiziLanjutQuestion();
}

function renderGiziLanjutPalette() {
    const palette = document.getElementById("quiz-number-palette-gizi");
    if (!palette) return;
    palette.innerHTML = "";

    giziLanjutDeck.forEach((item, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "palette-btn";
        btn.textContent = i + 1;

        if (i === giziLanjutCurrentIdx) btn.classList.add("active");
        if (giziLanjutAnswers[i] !== null) {
            btn.classList.add(giziLanjutAnswers[i] === item.answer ? "correct" : "wrong");
        }

        btn.onclick = () => {
            giziLanjutCurrentIdx = i;
            renderGiziLanjutPalette();
            renderGiziLanjutQuestion();
        };
        palette.appendChild(btn);
    });
}

function renderGiziLanjutQuestion() {
    const item = giziLanjutDeck[giziLanjutCurrentIdx];
    if (!item) return;

    const total = giziLanjutDeck.length;
    const answeredCount = giziLanjutAnswers.filter(a => a !== null).length;
    const pct = total ? Math.round((answeredCount / total) * 100) : 0;

    document.getElementById("quiz-progress-fill-gizi").style.width = `${pct}%`;
    document.getElementById("quiz-topic-tag-gizi").textContent = item.topic;
    document.getElementById("quiz-current-num-gizi").textContent = giziLanjutCurrentIdx + 1;
    document.getElementById("quiz-total-num-gizi").textContent = total;
    document.getElementById("quiz-question-gizi").textContent = item.q;

    const optBox = document.getElementById("quiz-options-gizi");
    const feedback = document.getElementById("quiz-feedback-gizi");
    optBox.innerHTML = "";

    const chosen = giziLanjutAnswers[giziLanjutCurrentIdx];
    item.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = `${String.fromCharCode(65 + idx)}. ${optText}`;

        if (chosen !== null) {
            btn.disabled = true;
            if (idx === item.answer) btn.classList.add("correct");
            else if (idx === chosen) btn.classList.add("wrong");
        }

        btn.onclick = () => {
            giziLanjutAnswers[giziLanjutCurrentIdx] = idx;
            renderGiziLanjutPalette();
            renderGiziLanjutQuestion();
        };
        optBox.appendChild(btn);
    });

    if (chosen !== null) {
        const isCorrect = chosen === item.answer;
        feedback.classList.remove("hidden");
        feedback.innerHTML = `<strong>${isCorrect ? "Benar!" : "Kurang tepat."}</strong> ${item.explanation}`;
    } else {
        feedback.classList.add("hidden");
        feedback.innerHTML = "";
    }

    const prevBtn = document.getElementById("quiz-prev-btn-gizi");
    const nextBtn = document.getElementById("quiz-next-btn-gizi");

    prevBtn.classList.toggle("hidden", giziLanjutCurrentIdx === 0);
    prevBtn.onclick = () => {
        if (giziLanjutCurrentIdx > 0) {
            giziLanjutCurrentIdx--;
            renderGiziLanjutPalette();
            renderGiziLanjutQuestion();
        }
    };

    nextBtn.textContent = giziLanjutCurrentIdx === total - 1 ? "Lihat Hasil" : "Soal Selanjutnya →";
    nextBtn.onclick = () => {
        if (giziLanjutCurrentIdx < total - 1) {
            giziLanjutCurrentIdx++;
            renderGiziLanjutPalette();
            renderGiziLanjutQuestion();
        } else {
            finishGiziLanjutQuiz();
        }
    };
}

function finishGiziLanjutQuiz() {
    let correct = 0;
    const topicStats = {};

    giziLanjutDeck.forEach((item, i) => {
        if (!topicStats[item.topic]) topicStats[item.topic] = { ok: 0, total: 0 };
        topicStats[item.topic].total++;
        if (giziLanjutAnswers[i] === item.answer) {
            correct++;
            topicStats[item.topic].ok++;
        }
    });

    const total = giziLanjutDeck.length;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const breakdown = Object.entries(topicStats)
        .map(([t, s]) => `${t}: ${s.ok}/${s.total}`)
        .join(" • ");

    document.getElementById("quiz-main-container-gizi").classList.add("hidden");
    document.getElementById("quiz-result-card-gizi").classList.remove("hidden");
    document.getElementById("quiz-final-score-val-gizi").textContent = score;
    document.getElementById("quiz-final-detail-gizi").textContent =
        `Benar ${correct} dari ${total} soal (${breakdown}).`;

    const restartBtn = document.getElementById("quiz-restart-btn-gizi");
    restartBtn.onclick = () => startGiziLanjutQuiz();
}
