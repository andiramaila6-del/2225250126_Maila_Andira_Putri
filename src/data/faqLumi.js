// src/data/faqLumi.js
// FAQ LOKAL LUMI — jawaban siap pakai untuk pertanyaan yang sering muncul.
// Dijawab langsung di perangkat: cepat, bisa offline, dan TIDAK memakai kuota AI.
// DRAF buatan Claude, perlu ditinjau dosen/pemilik proyek.
//
// Gaya jawaban mengikuti RMT: menjelaskan singkat, lalu diakhiri PERTANYAAN agar siswa berpikir.
// Angka contoh sengaja tidak memakai angka instrumen tes (6-8-10, 6-8-11, 9-12-15, 10-24-26, 7-24-25, 7-24-26).
//
// Cara pencocokan (lihat src/logic/faq.js):
//   frasa → bernilai 2 bila muncul utuh di pertanyaan
//   kata  → bernilai 1 bila ada kata di pertanyaan yang diawali kata ini (mis. "kuadrat" cocok dengan "kuadratnya")

export const FAQ_LUMI = [
  {
    id: 'tripel',
    judul: 'Apa itu Tripel Pythagoras?',
    frasa: ['tripel pythagoras', 'apa itu tripel', 'arti tripel', 'pengertian tripel'],
    kata: ['tripel', 'pengertian', 'arti'],
    jawaban:
      'Tripel Pythagoras adalah tiga bilangan asli a, b, c yang memenuhi a² + b² = c², dengan c yang terbesar. Contohnya 5, 12, 13. Menurutmu, kenapa ketiganya harus bilangan bulat?',
  },
  {
    id: 'sisiMiring',
    judul: 'Sisi miring itu yang mana?',
    frasa: ['sisi miring', 'hipotenusa'],
    kata: ['miring', 'hipotenusa', 'terpanjang'],
    jawaban:
      'Sisi miring (c) adalah sisi di depan sudut siku-siku, dan selalu sisi yang paling panjang. Coba lihat segitiga di soalmu: sudut siku-sikunya di mana, dan sisi mana yang berhadapan dengannya?',
  },
  {
    id: 'kuadrat',
    judul: 'Kuadrat itu apa?',
    frasa: ['apa itu kuadrat', 'cara menghitung kuadrat', 'pangkat dua', 'dikuadratkan'],
    kata: ['kuadrat', 'pangkat'],
    jawaban:
      'Kuadrat artinya bilangan dikali dirinya sendiri, seperti menghitung kotak di dalam persegi. Jadi 5² = 5 × 5 = 25, bukan 5 × 2. Kalau begitu, berapa 8²?',
  },
  {
    id: 'akar',
    judul: 'Akar kuadrat itu apa?',
    frasa: ['akar kuadrat', 'cara mencari akar', 'apa itu akar'],
    kata: ['akar'],
    jawaban:
      'Akar kuadrat adalah kebalikan kuadrat. √169 = 13 karena 13 × 13 = 169. Coba tebak: bilangan berapa yang jika dikali dirinya sendiri hasilnya 289?',
  },
  {
    id: 'rumus',
    judul: 'Bagaimana rumus Pythagoras?',
    frasa: ['rumus pythagoras', 'teorema pythagoras', 'dalil pythagoras', 'a2 b2 c2'],
    kata: ['rumus', 'teorema', 'dalil'],
    jawaban:
      'Rumusnya a² + b² = c². a dan b adalah sisi siku-siku, c adalah sisi miring. Artinya, luas persegi di sisi a ditambah luas persegi di sisi b sama dengan luas persegi di sisi c. Sisi mana yang harus selalu jadi c?',
  },
  {
    id: 'cekTripel',
    judul: 'Cara mengecek tripel?',
    frasa: ['cara cek', 'cara mengecek', 'cara memeriksa', 'bagaimana mengetahui', 'termasuk tripel', 'apakah tripel'],
    kata: ['cek', 'mengecek', 'memeriksa', 'periksa', 'membuktikan'],
    jawaban:
      'Pakai 4 langkah: urutkan → kuadratkan → jumlahkan → bandingkan. Kuadrat dua bilangan kecil dijumlahkan, lalu dibandingkan dengan kuadrat bilangan terbesar. Kalau kamu cek 8, 15, 17, langkah pertamamu apa?',
  },
  {
    id: 'sisiSiku',
    judul: 'Kalau yang dicari sisi siku-siku?',
    frasa: ['sisi siku', 'mencari a', 'mencari b', 'sisi tegak', 'sisi alas'],
    kata: ['tegak', 'alas', 'dikurang'],
    jawaban:
      'Kalau sisi miring sudah diketahui, rumusnya dibalik: a² = c² − b². Jadi kuadrat sisi miring DIKURANGI kuadrat sisi yang diketahui, lalu dicari akarnya. Di soalmu, sisi mana yang sudah diketahui?',
  },
  {
    id: 'kehidupan',
    judul: 'Dipakai untuk apa di kehidupan?',
    frasa: ['kehidupan sehari', 'gunanya apa', 'kegunaan', 'manfaat', 'dipakai untuk apa', 'contoh nyata'],
    kata: ['gunanya', 'kegunaan', 'manfaat', 'sehari'],
    jawaban:
      'Tripel Pythagoras dipakai untuk menghitung panjang tangga yang disandarkan ke dinding, diagonal layar, atau jalan pintas di lapangan. Tukang bangunan juga memakainya untuk memastikan sudut tembok benar-benar siku-siku. Benda apa di sekitarmu yang bentuknya segitiga siku-siku?',
  },
  {
    id: 'kelipatan',
    judul: 'Kelipatan tripel itu tripel juga?',
    frasa: ['kelipatan tripel', 'dikalikan'],
    kata: ['kelipatan'],
    jawaban:
      'Ya! Jika setiap bilangan tripel dikali bilangan yang sama, hasilnya tetap tripel. Dari 5, 12, 13, kalau semuanya dikali 3 menjadi berapa, dan apakah hasilnya masih memenuhi a² + b² = c²?',
  },
  {
    id: 'lumi',
    judul: 'Lumi itu siapa?',
    frasa: ['siapa kamu', 'kamu siapa', 'siapa lumi', 'lumi itu'],
    kata: ['lumi'],
    jawaban:
      'Aku Lumi, segitiga siku-siku bercahaya yang menemanimu belajar Tripel Pythagoras. Aku tidak langsung memberi jawaban, tapi membantumu menemukan caranya sendiri. Hari ini kamu mau belajar bagian mana?',
  },
];

// Kata yang menandakan pertanyaan masih berhubungan dengan pelajaran ini.
export const KATA_TOPIK = [
  'pythagoras', 'tripel', 'segitiga', 'siku', 'miring', 'sisi', 'kuadrat', 'pangkat', 'akar',
  'rumus', 'hitung', 'menghitung', 'soal', 'jawab', 'panjang', 'diagonal', 'tangga', 'luas',
  'persegi', 'bilangan', 'angka', 'cara', 'langkah', 'materi', 'latihan', 'contoh', 'kelipatan',
];
