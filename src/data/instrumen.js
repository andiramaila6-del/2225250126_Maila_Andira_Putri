// src/data/instrumen.js
// INSTRUMEN PRETEST & POSTTEST.
// Teks soal, tahapan, dan skor DISALIN APA ADANYA dari dokumen
// "Tabel Soal dan Kisi-kisi Jawaban Mathematical Literacy" (Maila Andira Putri, 2225250126).
// JANGAN mengubah teks soal tanpa persetujuan pemilik instrumen.
//
// Tambahan aplikasi (bukan bagian soal asli): "jawabanAkhir" — isian singkat agar
// jawaban akhir bisa dicek otomatis. Uraian lengkap tetap dinilai dengan rubrik.

export const INSTRUMEN = [
  {
    id: 1,
    indikator: 'Mathematical Reasoning',
    deskripsiIndikator:
      'Siswa mampu mengidentifikasi hubungan matematis, membandingkan alternatif, memberikan alasan, dan menentukan keputusan yang dapat dipertanggungjawabkan.',
    judul: 'Memilih Rangka Penyangga yang Tepat',
    soal: [
      'Seorang siswa akan membuat rangka penyangga berbentuk segitiga siku-siku untuk papan informasi sekolah. Terdapat dua pilihan rangka dengan ukuran sebagai berikut:',
      '• Rangka A memiliki panjang sisi 6 cm, 8 cm, dan 10 cm.',
      '• Rangka B memiliki panjang sisi 6 cm, 8 cm, dan 11 cm.',
      'Siswa tersebut ingin memilih rangka yang memenuhi konsep Tripel Pythagoras. Rangka manakah yang sebaiknya dipilih? Bandingkan kedua rangka tersebut dan jelaskan alasan matematis Anda.',
    ],
    jawabanAkhir: [
      { id: 'pilihan', tipe: 'pilihan', label: 'Rangka yang dipilih', opsi: ['Rangka A', 'Rangka B'], kunci: 'Rangka A' },
    ],
    rubrik: [
      { tahap: 1, skor: 1, kriteria: 'Mengidentifikasi informasi yang diketahui, yaitu rangka A memiliki sisi 6 cm, 8 cm, dan 10 cm, sedangkan rangka B memiliki sisi 6 cm, 8 cm, dan 11 cm.' },
      { tahap: 2, skor: 2, kriteria: 'Menguji kedua rangka menggunakan persamaan Tripel Pythagoras. Rangka A: 6² + 8² = 10²; 36 + 64 = 100; 100 = 100. Rangka B: 6² + 8² = 11²; 36 + 64 = 121; 100 ≠ 121.' },
      { tahap: 3, skor: 1, kriteria: 'Membandingkan hasil perhitungan. Rangka A memenuhi persamaan Tripel Pythagoras, sedangkan rangka B tidak memenuhi persamaan tersebut.' },
      { tahap: 4, skor: 1, kriteria: 'Menentukan bahwa rangka A merupakan pilihan yang tepat.' },
      { tahap: 5, skor: 1, kriteria: 'Memberikan alasan bahwa rangka A memiliki tiga bilangan bulat positif yang memenuhi persamaan a² + b² = c² yaitu, 6, 8, dan 10.' },
    ],
  },
  {
    id: 2,
    indikator: 'Formulating Situations Mathematically',
    deskripsiIndikator:
      'Siswa mampu mengidentifikasi informasi relevan, menentukan besaran, dan menerjemahkan situasi nyata menjadi model matematika.',
    judul: 'Menentukan Panjang Jalur Diagonal Lapangan',
    soal: [
      'Sebuah lapangan sekolah berbentuk persegi panjang memiliki panjang 12 meter dan lebar 9 meter. Sekolah akan membuat jalur diagonal yang menghubungkan dua sudut lapangan yang berseberangan.',
      'Berdasarkan situasi tersebut, buatlah model matematika menggunakan konsep Tripel Pythagoras untuk menentukan panjang jalur diagonal yang harus dibuat. Tuliskan informasi yang diketahui, model matematika, dan hasil perhitungannya.',
    ],
    jawabanAkhir: [{ id: 'diagonal', tipe: 'angka', label: 'Panjang jalur diagonal', satuan: 'meter', kunci: 15 }],
    rubrik: [
      { tahap: 1, skor: 1, kriteria: 'Mengidentifikasi informasi yang diketahui: panjang lapangan = 12 meter, lebar lapangan = 9 meter. Ditanya: panjang diagonal lapangan.' },
      { tahap: 2, skor: 1, kriteria: 'Menentukan besaran yang digunakan, yaitu panjang, lebar, dan diagonal lapangan. Diagonal merupakan sisi miring segitiga siku-siku.' },
      { tahap: 3, skor: 1, kriteria: 'Membentuk model matematika menggunakan persamaan d² = p² + l².' },
      { tahap: 4, skor: 1, kriteria: 'Memasukkan nilai yang diketahui: d² = 12² + 9²; d² = 144 + 81.' },
      { tahap: 5, skor: 1, kriteria: 'Menghitung panjang diagonal: d² = 225; d = √225 = 15.' },
      { tahap: 6, skor: 1, kriteria: 'Menyimpulkan bahwa panjang jalur diagonal lapangan adalah 15 meter. Dengan demikian, diperoleh kelompok bilangan 9, 12, dan 15 yang merupakan Tripel Pythagoras.' },
    ],
  },
  {
    id: 3,
    indikator: 'Employing Mathematical Concepts, Facts, and Procedures',
    deskripsiIndikator:
      'Siswa mampu memilih serta menggunakan konsep, operasi, prosedur, dan strategi matematika untuk memperoleh solusi.',
    judul: 'Menentukan Bilangan Tripel Pythagoras',
    soal: [
      'Seorang tukang kayu membuat siku-siku penyangga atap rumah berbentuk segitiga siku-siku dengan panjang kedua sisi penyikunya masing-masing 10 dm dan 24 dm. Tentukan panjang kayu sisi miring penyangga tersebut menggunakan Teorema Pythagoras, kemudian tunjukkan apakah ukuran ketiga sisi kayu penyangga tersebut termasuk kelompok bilangan Tripel Pythagoras!',
    ],
    jawabanAkhir: [
      { id: 'sisiMiring', tipe: 'angka', label: 'Panjang sisi miring', satuan: 'dm', kunci: 26 },
      { id: 'tripel', tipe: 'pilihan', label: 'Apakah termasuk Tripel Pythagoras?', opsi: ['Ya', 'Tidak'], kunci: 'Ya' },
    ],
    rubrik: [
      { tahap: 1, skor: 1, kriteria: 'Mengidentifikasi informasi kontekstual dari ukuran kayu penyangga atap: sisi penyiku pertama a = 10 dm, sisi penyiku kedua b = 24 dm.' },
      { tahap: 2, skor: 2, kriteria: 'Memilih dan menerapkan rumus Teorema Pythagoras c² = a² + b² → c² = 10² + 24² = 100 + 576 = 676.' },
      { tahap: 3, skor: 2, kriteria: 'Menghitung panjang sisi miring c = √676 = 26 dm dan menguji syarat Tripel Pythagoras (10² + 24² = 26² → 676 = 676).' },
      { tahap: 4, skor: 1, kriteria: 'Menyimpulkan bahwa panjang kayu sisi miring adalah 26 dm dan ketiga ukuran sisi (10, 24, 26) termasuk Tripel Pythagoras.' },
    ],
  },
  {
    id: 4,
    indikator: 'Interpreting, Applying, and Evaluating Mathematical Outcomes',
    deskripsiIndikator:
      'Siswa mampu menafsirkan hasil matematika dalam konteks, menilai kewajaran hasil, dan mengambil keputusan berdasarkan hasil perhitungan.',
    judul: 'Memeriksa Kesalahan dalam Menentukan Tripel Pythagoras',
    soal: [
      'Seorang siswa diberikan tiga bilangan, yaitu 7, 24, dan 26. Siswa tersebut menyatakan bahwa ketiga bilangan tersebut merupakan Tripel Pythagoras karena menurut perhitungannya:',
      '7² + 24² = 26²',
      'Apakah kesimpulan siswa tersebut benar? Periksa kembali perhitungannya, tentukan bilangan yang seharusnya menjadi sisi miring, dan jelaskan kesimpulan yang tepat berdasarkan konsep Tripel Pythagoras.',
    ],
    jawabanAkhir: [
      { id: 'benar', tipe: 'pilihan', label: 'Apakah kesimpulan siswa tersebut benar?', opsi: ['Benar', 'Tidak benar'], kunci: 'Tidak benar' },
      { id: 'sisiMiring', tipe: 'angka', label: 'Sisi miring yang seharusnya', satuan: '', kunci: 25 },
    ],
    rubrik: [
      { tahap: 1, skor: 1, kriteria: 'Mengidentifikasi informasi yang diketahui, yaitu tiga bilangan 7, 24, dan 26. Bilangan terbesar adalah 26 sehingga dijadikan dugaan sisi miring.' },
      { tahap: 2, skor: 1, kriteria: 'Menghitung jumlah kuadrat kedua bilangan terkecil: 7² + 24² = 49 + 576 = 625.' },
      { tahap: 3, skor: 1, kriteria: 'Menghitung kuadrat bilangan terbesar: 26² = 676.' },
      { tahap: 4, skor: 1, kriteria: 'Membandingkan kedua hasil perhitungan: 625 ≠ 676. Jadi, bilangan 7, 24, dan 26 tidak memenuhi persamaan Tripel Pythagoras.' },
      { tahap: 5, skor: 1, kriteria: 'Menentukan sisi miring yang seharusnya: c = √625 = 25. Dengan demikian, bilangan 26 seharusnya diganti menjadi 25.' },
      { tahap: 6, skor: 1, kriteria: 'Menyimpulkan bahwa ketiga bilangan yang benar adalah 7, 24, dan 25. Ketiganya merupakan Tripel Pythagoras karena 7² + 24² = 25²; 49 + 576 = 625. Jadi, kesimpulan siswa sebelumnya tidak benar karena terdapat kesalahan dalam menentukan sisi miring.' },
    ],
  },
];

/** Skor maksimum rubrik seluruh instrumen (6 × 4 = 24). */
export const SKOR_MAKS_INSTRUMEN = INSTRUMEN.reduce(
  (total, s) => total + s.rubrik.reduce((t, r) => t + r.skor, 0),
  0,
);
