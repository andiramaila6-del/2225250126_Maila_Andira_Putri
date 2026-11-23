// src/data/materi.js
// ISI MATERI PEMBELAJARAN.
// Cakupan disusun berdasarkan INDIKATOR pada instrumen soal milik pemilik proyek
// (Reasoning, Formulating, Employing, Interpreting) — bukan dari bahan ajar dosen.
// Contoh soal sengaja memakai angka yang BERBEDA dari instrumen pretest-posttest.
//
// Setiap bagian = urutan "kartu". Satu kartu tampil per layar (maks. ±50 kata).
// Jenis kartu:
//   tujuan  : apa yang akan dipelajari
//   konsep  : penjelasan singkat + 1 ilustrasi
//   rumus   : rumus yang ditonjolkan
//   contoh  : contoh soal; langkah dibuka satu per satu oleh siswa
//   coba    : 1 soal cek pemahaman + petunjuk + pembahasan
//   ingat   : kesimpulan singkat

export const BAGIAN_MATERI = [
  {
    id: '1',
    judul: 'Mengingat Teorema Pythagoras',
    ringkas: 'Kenali sisi siku-siku dan sisi miring.',
    ikon: '📐',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa menunjukkan sisi siku-siku dan sisi miring pada segitiga siku-siku, lalu menuliskan rumus Pythagoras.' },
      {
        jenis: 'konsep', judul: 'Segitiga siku-siku',
        teks: 'Segitiga siku-siku punya satu sudut 90°. Dua sisi yang membentuk sudut itu disebut sisi siku-siku (a dan b). Sisi di depannya disebut sisi miring (c). Sisi miring selalu yang paling panjang.',
        ilustrasi: { tipe: 'segitiga', a: 3, b: 4, label: ['a', 'b', 'c'] },
      },
      {
        jenis: 'rumus', judul: 'Teorema Pythagoras',
        rumus: 'a² + b² = c²',
        keterangan: 'Kuadrat sisi miring = jumlah kuadrat kedua sisi siku-siku.',
      },
      {
        jenis: 'konsep', judul: 'Lihat dengan persegi',
        teks: 'Buat persegi di setiap sisi. Luas persegi biru (a²) ditambah luas persegi hijau (b²) sama dengan luas persegi oranye (c²).',
        ilustrasi: { tipe: 'persegiSisi', a: 3, b: 4 },
      },
      {
        jenis: 'coba', tipe: 'pilihan',
        teks: 'Segitiga siku-siku punya sisi 5, 12, dan 13. Mana sisi miringnya?',
        opsi: ['5', '12', '13'], kunci: '13',
        petunjuk: 'Sisi miring = sisi terpanjang.',
        pembahasan: '13 adalah sisi terpanjang, jadi 13 adalah sisi miring (c).',
      },
      { jenis: 'ingat', teks: 'Sisi miring (c) = sisi terpanjang, di depan sudut siku-siku. Rumusnya: a² + b² = c².' },
    ],
  },
  {
    id: '2',
    judul: 'Apa itu Tripel Pythagoras?',
    ringkas: 'Tiga bilangan bulat yang "pas" dengan rumus.',
    ikon: '🔢',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa menjelaskan apa itu Tripel Pythagoras dengan kata-katamu sendiri.' },
      {
        jenis: 'konsep', judul: 'Pengertian',
        teks: 'Tripel Pythagoras adalah tiga bilangan bulat positif a, b, c yang memenuhi a² + b² = c², dengan c bilangan terbesar.',
        ilustrasi: { tipe: 'segitiga', a: 3, b: 4, label: ['3', '4', '5'] },
      },
      {
        jenis: 'rumus', judul: 'Syarat tripel',
        rumus: 'a² + b² = c²',
        keterangan: '① a, b, c bilangan bulat positif   ② c bilangan terbesar   ③ persamaan terpenuhi',
      },
      {
        jenis: 'contoh', judul: 'Contoh: 3, 4, 5',
        soal: 'Apakah 3, 4, 5 Tripel Pythagoras?',
        langkah: [
          'Bilangan terbesar 5, jadi c = 5.',
          '3² = 9 dan 4² = 16.',
          '9 + 16 = 25.',
          '5² = 25.',
          '25 = 25, jadi 3, 4, 5 adalah Tripel Pythagoras ✓',
        ],
      },
      {
        jenis: 'coba', tipe: 'pilihan',
        teks: 'Apakah 2,5 ; 6 ; 6,5 termasuk Tripel Pythagoras?',
        opsi: ['Ya', 'Tidak'], kunci: 'Tidak',
        petunjuk: 'Perhatikan syarat ①: bilangannya harus bulat.',
        pembahasan: 'Walaupun 2,5² + 6² = 6,5², bilangan 2,5 dan 6,5 bukan bilangan bulat. Jadi bukan Tripel Pythagoras.',
      },
      { jenis: 'ingat', teks: 'Tripel Pythagoras = tiga bilangan BULAT POSITIF yang memenuhi a² + b² = c².' },
    ],
  },
  {
    id: '3',
    judul: 'Cara Memeriksa Tripel',
    ringkas: 'Empat langkah: urutkan, kuadratkan, jumlahkan, bandingkan.',
    ikon: '🔍',
    indikator: 'Mathematical Reasoning',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa memeriksa apakah tiga bilangan termasuk Tripel Pythagoras dan memberi alasannya.' },
      {
        jenis: 'konsep', judul: '4 langkah pemeriksaan',
        teks: '① Urutkan, bilangan terbesar jadi c.  ② Kuadratkan ketiganya.  ③ Jumlahkan kuadrat dua bilangan kecil.  ④ Bandingkan dengan c². Sama → tripel. Tidak sama → bukan.',
        ilustrasi: { tipe: 'empatLangkah' },
      },
      {
        jenis: 'contoh', judul: 'Contoh: 13, 5, 12',
        soal: 'Apakah 13, 5, 12 Tripel Pythagoras?',
        langkah: [
          '① Urutkan: 5, 12, 13. Jadi c = 13.',
          '② 5² = 25,  12² = 144,  13² = 169.',
          '③ 25 + 144 = 169.',
          '④ 169 = 169 → sama.',
          'Jadi 5, 12, 13 adalah Tripel Pythagoras ✓',
        ],
      },
      {
        jenis: 'contoh', judul: 'Contoh: 4, 5, 6',
        soal: 'Apakah 4, 5, 6 Tripel Pythagoras?',
        langkah: [
          '① Sudah urut. c = 6.',
          '② 4² = 16,  5² = 25,  6² = 36.',
          '③ 16 + 25 = 41.',
          '④ 41 ≠ 36 → tidak sama.',
          'Jadi 4, 5, 6 BUKAN Tripel Pythagoras ✗',
        ],
      },
      {
        jenis: 'coba', tipe: 'pilihan',
        teks: 'Mana yang Tripel Pythagoras: 8, 15, 17 atau 8, 15, 16?',
        opsi: ['8, 15, 17', '8, 15, 16', 'Keduanya', 'Tidak ada'], kunci: '8, 15, 17',
        petunjuk: '8² + 15² = 64 + 225 = ?',
        pembahasan: '64 + 225 = 289. 17² = 289 (sama ✓), sedangkan 16² = 256 (tidak sama ✗).',
      },
      { jenis: 'ingat', teks: 'Urutkan → kuadratkan → jumlahkan → bandingkan. Alasanmu: "karena a² + b² = c²" atau "karena a² + b² ≠ c²".' },
    ],
  },
  {
    id: '4',
    judul: 'Mencari Sisi Miring',
    ringkas: 'Dua sisi siku-siku diketahui, cari c.',
    ikon: '📏',
    indikator: 'Employing Mathematical Concepts, Facts, and Procedures',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa mencari panjang sisi miring jika dua sisi siku-sikunya diketahui.' },
      {
        jenis: 'rumus', judul: 'Rumus sisi miring',
        rumus: 'c = √(a² + b²)',
        keterangan: 'Kuadratkan, jumlahkan, lalu cari akarnya.',
      },
      {
        jenis: 'contoh', judul: 'Contoh: a = 9, b = 40',
        soal: 'Sisi siku-siku 9 cm dan 40 cm. Berapa sisi miringnya?',
        ilustrasi: { tipe: 'segitiga', a: 9, b: 40, label: ['9', '40', 'c = ?'] },
        langkah: [
          'Rumus: c² = a² + b².',
          'c² = 9² + 40² = 81 + 1600.',
          'c² = 1681.',
          'c = √1681 = 41, karena 41 × 41 = 1681.',
          'Sisi miring 41 cm. 9, 40, 41 adalah Tripel Pythagoras ✓',
        ],
      },
      {
        jenis: 'coba', tipe: 'angka',
        teks: 'Sisi siku-siku 12 dan 35. Berapa sisi miringnya?',
        a: 12, b: 35, kunci: 37,
        petunjuk: '12² = 144 dan 35² = 1225.',
        pembahasan: 'c² = 144 + 1225 = 1369, c = √1369 = 37.',
      },
      { jenis: 'ingat', teks: 'Jangan lupa langkah terakhir: c² belum jawaban akhir. Cari akarnya!' },
    ],
  },
  {
    id: '5',
    judul: 'Tripel dalam Soal Cerita',
    ringkas: 'Ubah cerita menjadi model matematika.',
    ikon: '🏞️',
    indikator: 'Formulating Situations Mathematically',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa mengubah soal cerita menjadi model matematika a² + b² = c².' },
      {
        jenis: 'konsep', judul: 'Cari segitiga siku-sikunya',
        teks: 'Dalam soal cerita, cari bentuk siku-siku: dinding dan lantai, sudut lapangan, atau rangka. Sisi yang menghadap sudut siku-siku adalah sisi miring.',
        ilustrasi: { tipe: 'lapangan', p: 15, l: 8 },
      },
      {
        jenis: 'rumus', judul: '5 langkah soal cerita',
        rumus: 'Diketahui → Ditanya → Model → Hitung → Simpulkan',
        keterangan: 'Langkah ini juga dipakai di Latihan Level 3.',
      },
      {
        jenis: 'contoh', judul: 'Contoh: kebun 15 m × 8 m',
        soal: 'Kebun persegi panjang 15 m × 8 m diberi pagar lurus dari satu sudut ke sudut seberangnya. Berapa panjang pagar itu?',
        langkah: [
          'Diketahui: panjang 15 m, lebar 8 m.',
          'Ditanya: panjang pagar diagonal (d).',
          'Model: diagonal = sisi miring → d² = p² + l².',
          'Hitung: d² = 225 + 64 = 289, d = √289 = 17.',
          'Simpulkan: panjang pagar 17 m. 8, 15, 17 adalah Tripel Pythagoras.',
        ],
      },
      {
        jenis: 'coba', tipe: 'pilihan',
        teks: 'Tangga bersandar di dinding. Bagian mana yang menjadi sisi miring?',
        opsi: ['Tinggi dinding', 'Jarak kaki tangga ke dinding', 'Panjang tangga'], kunci: 'Panjang tangga',
        petunjuk: 'Dinding dan lantai membentuk sudut siku-siku. Sisi mana yang di depannya?',
        pembahasan: 'Tangga berhadapan dengan sudut siku-siku antara dinding dan lantai, jadi tangga adalah sisi miring.',
      },
      { jenis: 'ingat', teks: 'Cari sudut siku-sikunya dulu. Sisi di depannya = c. Lalu ikuti 5 langkah.' },
    ],
  },
  {
    id: '6',
    judul: 'Memeriksa & Memperbaiki Kesalahan',
    ringkas: 'Nilai apakah sebuah jawaban masuk akal.',
    ikon: '🕵️',
    indikator: 'Interpreting, Applying, and Evaluating Mathematical Outcomes',
    kartu: [
      { jenis: 'tujuan', teks: 'Kamu bisa memeriksa jawaban orang lain, menemukan kesalahannya, dan memperbaikinya.' },
      {
        jenis: 'konsep', judul: 'Jadi detektif',
        teks: 'Jangan langsung percaya. Hitung ulang kedua ruas. Kalau a² + b² ≠ c², cari c yang benar dengan √(a² + b²).',
        ilustrasi: { tipe: 'cek' },
      },
      {
        jenis: 'contoh', judul: 'Contoh: 12, 16, 21',
        soal: 'Budi bilang 12, 16, 21 adalah Tripel Pythagoras. Benarkah?',
        langkah: [
          'Bilangan terbesar 21 → dugaan c.',
          '12² + 16² = 144 + 256 = 400.',
          '21² = 441.',
          '400 ≠ 441 → pendapat Budi tidak benar.',
          'c seharusnya √400 = 20. Yang benar: 12, 16, 20 ✓',
        ],
      },
      {
        jenis: 'coba', tipe: 'angka',
        teks: 'Sinta menulis 20, 21, 30 sebagai tripel. Bilangan terbesar yang benar seharusnya …',
        a: 20, b: 21, kunci: 29,
        petunjuk: '20² + 21² = 400 + 441.',
        pembahasan: '400 + 441 = 841, √841 = 29. Jadi yang benar 20, 21, 29.',
      },
      { jenis: 'ingat', teks: 'Periksa → bandingkan → perbaiki → simpulkan dengan alasan.' },
    ],
  },
  {
    id: '7',
    judul: 'Rangkuman',
    ringkas: 'Ulang semua inti materi dalam 1 menit.',
    ikon: '⭐',
    kartu: [
      {
        jenis: 'konsep', judul: 'Yang sudah kamu pelajari',
        teks: '• Sisi miring = sisi terpanjang.\n• Tripel = 3 bilangan bulat positif dengan a² + b² = c².\n• Periksa: urutkan, kuadratkan, jumlahkan, bandingkan.\n• Sisi miring: c = √(a² + b²).\n• Soal cerita: Diketahui → Ditanya → Model → Hitung → Simpulkan.',
      },
      {
        jenis: 'konsep', judul: 'Tripel yang sering muncul',
        teks: '3, 4, 5  •  5, 12, 13  •  8, 15, 17  •  20, 21, 29  •  9, 40, 41. Coba periksa sendiri di Lab Tripel!',
      },
      {
        jenis: 'coba', tipe: 'pilihan',
        teks: 'Pernyataan yang BENAR adalah …',
        opsi: ['c boleh bilangan terkecil', 'Tripel boleh pecahan', 'c² = a² + b², dengan c terbesar', 'Cukup a + b = c'],
        kunci: 'c² = a² + b², dengan c terbesar',
        petunjuk: 'Ingat tiga syarat tripel.',
        pembahasan: 'Tripel: bilangan bulat positif, c terbesar, dan a² + b² = c².',
      },
      { jenis: 'ingat', teks: 'Hebat! Lanjutkan ke Latihan atau Zona Bermain untuk menguji pemahamanmu.' },
    ],
  },
];

/** Soal kuis pemanasan bilangan kuadrat (prasyarat, dari temuan wawancara IL03). */
export const KUIS_PEMANASAN = [
  { n: 4, kunci: 16 },
  { n: 6, kunci: 36 },
  { n: 9, kunci: 81 },
  { n: 11, kunci: 121 },
  { n: 13, kunci: 169 },
];
