// src/data/bantuanLumi.js
// TEMPLAT TANGGA BANTUAN LUMI (tutor RMT berbasis aturan).
// Dasar teori: RMT.md bagian C (format "cake" asesmen dinamis, Kinard & Kozulin 2008, hlm. 60;
// kriteria mediasi hlm. 77–81). Ini konten BANTUAN, bukan perubahan soal/materi.
//
// Tingkat bantuan (dari paling ringan):
//   0 Orientasi        – pertanyaan pemantik: apa yang diketahui & ditanya
//   1 Cara berpikir    – fungsi kognitif (membandingkan, memberi nama sisi)
//   2 Petunjuk         – TEKS PETUNJUK ASLI dari soal (bila ada) atau alat bantu
//   3 Langkah rumpang  – langkah dengan bagian kosong (▢)
//   4 Contoh serupa    – contoh lain dengan angka berbeda
// ATURAN: tidak ada satu tingkat pun yang menyebut jawaban akhir (diuji di tests/tutor.test.js).

export const NAMA_TINGKAT = ['Orientasi', 'Cara berpikir', 'Petunjuk', 'Langkah rumpang', 'Contoh serupa'];
export const TINGKAT_MAKS = NAMA_TINGKAT.length - 1;

// Tripel untuk contoh serupa. Sengaja TIDAK memakai angka instrumen tes
// (6-8-10, 6-8-11, 9-12-15, 10-24-26, 7-24-25, 7-24-26).
export const TRIPEL_CONTOH = [
  [5, 12, 13],
  [8, 15, 17],
  [20, 21, 29],
  [9, 40, 41],
  [12, 35, 37],
];

// Setiap templat: fungsi (soal, contoh) → teks. "contoh" = tripel [p, q, r] yang aman dipakai.
export const TEMPLAT = {
  sisiMiring: [
    () => 'Apa yang diketahui di soal ini, dan apa yang ditanya? Sebutkan dulu dua angka yang diketahui.',
    () => 'Yang dicari itu sisi siku-siku atau sisi miring? Ingat, sisi miring selalu sisi yang paling panjang.',
    (s) => s.petunjuk || `Pakai rumus c² = a² + b². Kuadratkan ${s.a} dan ${s.b} dulu.`,
    (s) => `Isi yang kosong: c² = ${s.a}² + ${s.b}² = ${s.a * s.a} + ${s.b * s.b} = ▢. Lalu c = √▢.`,
    (s, [p, q, r]) =>
      `Contoh lain: sisi siku-siku ${p} dan ${q}. c² = ${p * p} + ${q * q} = ${r * r}, jadi c = √${r * r} = ${r}. Sekarang pakai cara yang sama untuk soalmu.`,
  ],
  jumlahKuadrat: [
    () => 'Soal ini meminta apa: jumlah dua bilangan kuadrat, atau panjang sisi miring? Baca lagi pelan-pelan.',
    (s) => `Kuadrat artinya bilangan dikali dirinya sendiri, seperti luas persegi. Jadi ${s.a}² = ${s.a} × ${s.a}.`,
    (s) => s.petunjuk || `Hitung ${s.a}² dan ${s.b}² masing-masing, lalu jumlahkan.`,
    (s) => `Isi yang kosong: ${s.a}² = ${s.a * s.a}, ${s.b}² = ▢. Lalu ${s.a * s.a} + ▢ = ?`,
    (s, [p, q, r]) => `Contoh lain: ${p}² + ${q}² = ${p * p} + ${q * q} = ${r * r}. Pakai cara yang sama untuk soalmu.`,
  ],
  kuadrat: [
    () => 'Kuadrat itu artinya apa? Coba ingat: n² = n × …?',
    (s) => `Bayangkan persegi dengan sisi ${s.n} kotak. Ada berapa kotak di dalamnya?`,
    (s) => s.petunjuk || `Hitung ${s.n} × ${s.n}.`,
    (s) => `Isi yang kosong: ${s.n}² = ${s.n} × ${s.n} = ▢.`,
    (s, contohN) => `Contoh lain: ${contohN}² = ${contohN} × ${contohN} = ${contohN * contohN}. Sekarang coba untuk ${s.n}.`,
  ],
  pilihan: [
    () => 'Apa sebenarnya yang ditanyakan soal ini? Baca kalimatnya sekali lagi.',
    () => 'Bandingkan pilihan satu per satu. Pilihan mana yang jelas tidak cocok?',
    (s) => s.petunjuk || 'Ingat kembali kartu materi yang membahas hal ini.',
    () => 'Kalau pilihannya berupa tiga bilangan, uji dengan 4 langkah: urutkan → kuadratkan → jumlahkan → bandingkan.',
    (s, [p, q, r]) =>
      `Contoh: ${p}, ${q}, ${r} → ${p * p} + ${q * q} = ${r * r} = ${r}², jadi ketiganya tripel. Pakai cara yang sama untuk pilihanmu.`,
  ],
  cerita: [
    () => 'Diketahui: angka apa saja yang ada di soal? Tulis dulu lengkap dengan satuannya.',
    () => 'Ditanya: apa yang harus dicari? Bagian mana yang berhadapan dengan sudut siku-siku?',
    (s) => s.petunjuk || 'Model: tulis rumusnya dulu, misalnya c² = a² + b², lalu tentukan mana a, b, dan c.',
    () => 'Hitung: kuadratkan tiap angka, jumlahkan, lalu cari akarnya. Setelah itu tulis kesimpulan dengan kalimat.',
    () => 'Contoh serupa ada di Materi bagian 5 (kebun berbentuk persegi panjang). Bandingkan langkahnya dengan soalmu.',
  ],
  umum: [
    () => 'Apa yang diketahui dan apa yang ditanya di soal ini?',
    () => 'Bagian mana yang paling membingungkan? Coba pecah soalnya menjadi langkah kecil.',
    (s) => s.petunjuk || 'Ingat kembali rumus a² + b² = c², dengan c sisi terpanjang.',
    () => 'Kerjakan satu langkah dulu, lalu periksa hasilnya sebelum lanjut.',
    () => 'Coba buka lagi contoh soal di materi, lalu bandingkan dengan soal ini.',
  ],
};

// "Kenapa jawabanku salah?" — penjelasan per jenis kesalahan (kriteria mediation of meaning).
export const PENJELASAN_KESALAHAN = {
  tanpaKuadrat:
    'Sepertinya angkanya langsung dijumlahkan. Di rumus Pythagoras, yang dijumlahkan adalah luas persegi di tiap sisi, jadi tiap sisi dikuadratkan dulu.',
  kuadratKali2: 'Kuadrat itu seperti luas persegi: sisi × sisi, bukan sisi × 2.',
  kuadratTambah: 'n² artinya n × n, bukan n + n.',
  lupaAkar: 'Kamu sudah sampai c². Yang ditanya adalah c, jadi masih ada satu langkah lagi.',
  mengurangkan: 'Untuk mencari sisi miring, kuadrat dua sisi lainnya dijumlahkan, bukan dikurangkan.',
  kuadratkanJumlah: 'Tiap bilangan dikuadratkan sendiri-sendiri dulu, baru hasilnya dijumlahkan.',
  hampir: 'Arah caramu sudah benar. Cek lagi perhitungan kuadrat dan penjumlahannya.',
  lainnya: 'Ayo kita telusuri bersama dari awal, langkah demi langkah.',
};

// Tingkat bantuan pertama yang paling sesuai untuk tiap jenis kesalahan (format "cake").
export const TINGKAT_AWAL = {
  tanpaKuadrat: 1,
  kuadratKali2: 2,
  kuadratTambah: 2,
  lupaAkar: 3,
  mengurangkan: 1,
  kuadratkanJumlah: 2,
  hampir: 3,
  lainnya: 0,
};

// Pertanyaan refleksi setelah jawaban benar (aspek refleksi Learning Activity & transcendence).
export const REFLEKSI = [
  'Hebat! Apa buktinya jawabanmu benar? Coba jelaskan dengan kalimatmu sendiri.',
  'Bagus! Langkah mana yang paling sulit tadi, dan bagaimana kamu mengatasinya?',
  'Tepat! Di mana lagi kamu bisa memakai cara ini dalam kehidupan sehari-hari?',
];
