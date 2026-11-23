// src/data/soalLatihan.js
// BANK SOAL LATIHAN — DRAF buatan Claude, perlu ditinjau dosen/pemilik proyek.
// Soal sengaja TIDAK memakai angka/konteks instrumen pretest-posttest,
// agar latihan tidak "membocorkan" jawaban tes.
// Semua kunci sudah diperiksa ulang (lihat juga ASSESSMENT.md).

export const LEVEL_LATIHAN = [
  {
    id: '1',
    judul: 'Level 1 · Pemahaman Konsep',
    deskripsi: 'Pilihan ganda tentang sisi miring, kuadrat, dan ciri tripel.',
    soal: [
      {
        id: '1.1', tipe: 'pilihan',
        teks: 'Pada segitiga siku-siku, sisi miring adalah …',
        opsi: ['Sisi terpendek', 'Sisi di depan sudut siku-siku', 'Sisi alas', 'Sisi tegak'],
        kunci: 'Sisi di depan sudut siku-siku',
        petunjuk: 'Sisi miring selalu sisi yang paling panjang.',
        pembahasan: 'Sisi miring berhadapan dengan sudut siku-siku (90°) dan merupakan sisi terpanjang.',
      },
      {
        id: '1.2', tipe: 'pilihan',
        teks: 'Nilai 7² adalah …',
        opsi: ['14', '49', '9', '77'],
        kunci: '49',
        petunjuk: 'Kuadrat artinya dikali dirinya sendiri.',
        pembahasan: '7² = 7 × 7 = 49. Bukan 7 × 2 = 14.',
      },
      {
        id: '1.3', tipe: 'pilihan',
        teks: 'Kelompok bilangan yang merupakan Tripel Pythagoras adalah …',
        opsi: ['3, 4, 6', '5, 12, 13', '6, 7, 8', '2, 3, 4'],
        kunci: '5, 12, 13',
        petunjuk: 'Cek: apakah kuadrat dua bilangan kecil jika dijumlah sama dengan kuadrat bilangan terbesar?',
        pembahasan: '5² + 12² = 25 + 144 = 169, dan 13² = 169. Sama, jadi 5, 12, 13 adalah tripel.',
      },
      {
        id: '1.4', tipe: 'pilihan',
        teks: 'Kelompok bilangan yang BUKAN Tripel Pythagoras adalah …',
        opsi: ['3, 4, 5', '8, 15, 17', '20, 21, 29', '6, 9, 12'],
        kunci: '6, 9, 12',
        petunjuk: 'Periksa satu per satu. Mulai dari pilihan yang angkanya paling kecil.',
        pembahasan: '6² + 9² = 36 + 81 = 117, sedangkan 12² = 144. 117 ≠ 144, jadi bukan tripel.',
      },
      {
        id: '1.5', tipe: 'pilihan',
        teks: 'Pada tripel 8, 15, 17, bilangan yang berperan sebagai c (sisi miring) adalah …',
        opsi: ['8', '15', '17', '23'],
        kunci: '17',
        petunjuk: 'c selalu bilangan yang paling besar.',
        pembahasan: 'Sisi miring adalah sisi terpanjang, jadi c = 17.',
      },
      {
        id: '1.6', tipe: 'pilihan',
        teks: 'Langkah PERTAMA untuk memeriksa apakah 12, 5, 13 merupakan Tripel Pythagoras adalah …',
        opsi: ['Menjumlahkan 12 + 5 + 13', 'Menentukan bilangan terbesar sebagai c', 'Mengalikan 12 × 5', 'Membagi 13 dengan 5'],
        kunci: 'Menentukan bilangan terbesar sebagai c',
        petunjuk: 'Ingat 4 langkah: urutkan → kuadratkan → jumlahkan → bandingkan.',
        pembahasan: 'Urutkan dulu: 5, 12, 13. Bilangan terbesar (13) menjadi c, baru dihitung.',
      },
    ],
  },
  {
    id: '2',
    judul: 'Level 2 · Perhitungan',
    deskripsi: 'Isian angka. Kalau salah, Lumi memberi tahu letak kesalahannya.',
    soal: [
      { id: '2.1', tipe: 'jumlahKuadrat', a: 5, b: 12, teks: 'Hitunglah 5² + 12².', kunci: 169, petunjuk: 'Hitung 5² dan 12² dulu, lalu jumlahkan.' },
      { id: '2.2', tipe: 'sisiMiring', a: 8, b: 15, teks: 'Dua sisi siku-siku sebuah segitiga adalah 8 dan 15. Berapa panjang sisi miringnya?', kunci: 17, petunjuk: 'c² = 8² + 15². Lalu cari akarnya.' },
      { id: '2.3', tipe: 'sisiMiring', a: 9, b: 40, teks: 'Jika a = 9 dan b = 40, tentukan c agar ketiganya Tripel Pythagoras.', kunci: 41, petunjuk: '9² = 81, 40² = 1600.' },
      { id: '2.4', tipe: 'sisiMiring', a: 3, b: 4, satuan: 'm', teks: 'Ujung atas tangga menyentuh dinding pada ketinggian 4 m. Kaki tangga berjarak 3 m dari dinding. Berapa meter panjang tangga?', kunci: 5, petunjuk: 'Tangga adalah sisi miring. Dinding dan lantai membentuk sudut siku-siku.' },
      { id: '2.5', tipe: 'sisiMiring', a: 20, b: 21, teks: 'Sisi siku-siku 20 dan 21. Berapa sisi miringnya?', kunci: 29, petunjuk: '20² = 400, 21² = 441.' },
      { id: '2.6', tipe: 'sisiMiring', a: 16, b: 30, satuan: 'cm', teks: 'Layar tablet berukuran 16 cm × 30 cm. Berapa panjang diagonal layarnya?', kunci: 34, petunjuk: 'Diagonal persegi panjang adalah sisi miring segitiga siku-siku.' },
    ],
  },
  {
    id: '3',
    judul: 'Level 3 · Soal Cerita',
    deskripsi: 'Soal kontekstual dengan langkah Diketahui → Ditanya → Model → Hitung → Simpulkan.',
    soal: [
      {
        id: '3.1', tipe: 'cerita', indikator: 'Mathematical Reasoning',
        teks: 'Dimas ingin membuat bingkai layang-layang berbentuk segitiga siku-siku. Pilihan P berukuran 5 cm, 12 cm, 13 cm. Pilihan Q berukuran 5 cm, 12 cm, 14 cm. Pilihan mana yang memenuhi Tripel Pythagoras?',
        jawabanAkhir: [{ id: 'pilihan', tipe: 'pilihan', label: 'Pilihan yang tepat', opsi: ['P', 'Q'], kunci: 'P' }],
        pembahasan: [
          'Diketahui: P = 5, 12, 13 dan Q = 5, 12, 14.',
          'Ditanya: pilihan mana yang memenuhi a² + b² = c²?',
          'P: 5² + 12² = 25 + 144 = 169, dan 13² = 169 → sama ✓',
          'Q: 5² + 12² = 169, dan 14² = 196 → 169 ≠ 196 ✗',
          'Simpulan: pilih P, karena 5, 12, 13 memenuhi a² + b² = c².',
        ],
      },
      {
        id: '3.2', tipe: 'cerita', indikator: 'Formulating Situations Mathematically',
        teks: 'Sebuah taman berbentuk persegi panjang berukuran 24 m × 7 m. Akan dibuat jalan setapak lurus dari satu sudut ke sudut seberangnya. Berapa panjang jalan setapak itu?',
        jawabanAkhir: [{ id: 'panjang', tipe: 'angka', label: 'Panjang jalan setapak', satuan: 'm', kunci: 25 }],
        pembahasan: [
          'Diketahui: panjang = 24 m, lebar = 7 m.',
          'Ditanya: panjang jalan diagonal (d).',
          'Model: diagonal adalah sisi miring → d² = p² + l².',
          'Hitung: d² = 24² + 7² = 576 + 49 = 625, jadi d = √625 = 25.',
          'Simpulan: panjang jalan setapak 25 m. 7, 24, 25 adalah Tripel Pythagoras.',
        ],
      },
      {
        id: '3.3', tipe: 'cerita', indikator: 'Employing Mathematical Concepts, Facts, and Procedures',
        teks: 'Penyangga rak dinding berbentuk segitiga siku-siku dengan sisi siku-siku 15 cm dan 20 cm. Tentukan panjang sisi miringnya, lalu tentukan apakah ketiga ukuran itu Tripel Pythagoras.',
        jawabanAkhir: [
          { id: 'sisiMiring', tipe: 'angka', label: 'Panjang sisi miring', satuan: 'cm', kunci: 25 },
          { id: 'tripel', tipe: 'pilihan', label: 'Tripel Pythagoras?', opsi: ['Ya', 'Tidak'], kunci: 'Ya' },
        ],
        pembahasan: [
          'Diketahui: a = 15 cm, b = 20 cm.',
          'Ditanya: sisi miring c, dan apakah tripel.',
          'Model: c² = a² + b².',
          'Hitung: c² = 225 + 400 = 625, c = √625 = 25.',
          'Simpulan: sisi miring 25 cm; 15, 20, 25 bilangan bulat yang memenuhi a² + b² = c², jadi tripel.',
        ],
      },
      {
        id: '3.4', tipe: 'cerita', indikator: 'Interpreting, Applying, and Evaluating Mathematical Outcomes',
        teks: 'Rani berkata bahwa 8, 15, dan 18 adalah Tripel Pythagoras. Periksa pendapat Rani. Jika salah, berapa seharusnya bilangan terbesarnya?',
        jawabanAkhir: [
          { id: 'benar', tipe: 'pilihan', label: 'Pendapat Rani', opsi: ['Benar', 'Tidak benar'], kunci: 'Tidak benar' },
          { id: 'c', tipe: 'angka', label: 'Bilangan terbesar yang seharusnya', satuan: '', kunci: 17 },
        ],
        pembahasan: [
          'Diketahui: 8, 15, 18. Bilangan terbesar 18 → dugaan sisi miring.',
          'Hitung: 8² + 15² = 64 + 225 = 289, sedangkan 18² = 324.',
          'Bandingkan: 289 ≠ 324, jadi bukan tripel.',
          'Seharusnya: c = √289 = 17.',
          'Simpulan: pendapat Rani tidak benar. Yang benar 8, 15, 17.',
        ],
      },
    ],
  },
];

/** Kerangka langkah soal cerita (membantu kesulitan EL01/EL05). */
export const KERANGKA_CERITA = [
  { id: 'diketahui', label: 'Diketahui', contoh: 'Tulis angka-angka yang ada di soal.' },
  { id: 'ditanya', label: 'Ditanya', contoh: 'Apa yang harus dicari?' },
  { id: 'model', label: 'Model', contoh: 'Rumus apa yang dipakai? Mis. c² = a² + b²' },
  { id: 'hitung', label: 'Hitung', contoh: 'Masukkan angkanya dan hitung.' },
  { id: 'simpulkan', label: 'Simpulkan', contoh: 'Jawab pertanyaan soal dengan kalimat.' },
];
