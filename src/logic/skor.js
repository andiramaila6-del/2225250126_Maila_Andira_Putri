// src/logic/skor.js
// Perhitungan nilai, bintang, pesan motivasi, dan lencana pencapaian.

/** Nilai 0–100 dari jumlah benar dan total soal (dibulatkan). */
export function hitungNilai(benar, total) {
  if (!total) return 0;
  return Math.round((benar / total) * 100);
}

/**
 * Memeriksa isian "jawaban akhir" (soal cerita & instrumen tes).
 * kolom: [{ id, tipe: 'angka'|'pilihan', kunci }], isian: { id: teks }
 * Mengembalikan { id: true/false }.
 */
export function periksaJawabanAkhir(kolom, isian) {
  const hasil = {};
  for (const k of kolom) {
    const jawab = String(isian[k.id] ?? '').trim();
    hasil[k.id] = k.tipe === 'angka' ? jawab !== '' && Number(jawab.replace(',', '.')) === k.kunci : jawab === k.kunci;
  }
  return hasil;
}

/** Bintang permainan (0–3) dari persentase benar. */
export function hitungBintang(benar, total) {
  const persen = total ? benar / total : 0;
  if (persen >= 0.9) return 3;
  if (persen >= 0.7) return 2;
  if (persen >= 0.5) return 1;
  return 0;
}

/** Pesan motivasi berdasarkan nilai (percabangan bertingkat). */
export function pesanMotivasi(nilai) {
  if (nilai >= 90) return 'Luar biasa! Kamu sudah menguasai materi ini. 🌟';
  if (nilai >= 70) return 'Bagus sekali! Sedikit lagi menuju sempurna.';
  if (nilai >= 50) return 'Kamu sudah di jalur yang tepat. Coba ulangi bagian yang masih salah, ya.';
  return 'Tidak apa-apa, semua butuh proses. Yuk buka lagi materinya pelan-pelan bersama Lumi.';
}

/** Daftar lencana. Setiap lencana punya syarat berupa fungsi dari data progres. */
export const DAFTAR_LENCANA = [
  { id: 'pemanasan', ikon: '🔥', nama: 'Jago Kuadrat', syarat: 'Jawab benar minimal 4 dari 5 soal pemanasan', cek: (d) => d.pemanasanSkor >= 4 },
  { id: 'langkah1', ikon: '👣', nama: 'Langkah Pertama', syarat: 'Selesaikan 1 bagian materi', cek: (d) => d.materiSelesai.length >= 1 },
  { id: 'tuntas', ikon: '📘', nama: 'Tuntas Materi', syarat: 'Selesaikan semua bagian materi', cek: (d, info) => d.materiSelesai.length >= info.jumlahMateri },
  { id: 'penjelajah', ikon: '🔬', nama: 'Penjelajah Tripel', syarat: 'Periksa 5 kelompok bilangan di Lab Tripel', cek: (d) => d.jumlahEksplorasi >= 5 },
  { id: 'sempurna', ikon: '💯', nama: 'Latihan Sempurna', syarat: 'Dapat nilai 100 di salah satu level latihan', cek: (d) => Object.values(d.latihan).some((l) => l.nilaiTerbaik === 100) },
  { id: 'pemain', ikon: '🎮', nama: 'Pemain Andal', syarat: 'Kumpulkan 6 bintang di Zona Bermain', cek: (d) => totalBintang(d) >= 6 },
  { id: 'pretest', ikon: '📝', nama: 'Siap Belajar', syarat: 'Kerjakan pretest', cek: (d) => Boolean(d.tes.pretest) },
  { id: 'posttest', ikon: '🏆', nama: 'Petualang Tuntas', syarat: 'Kerjakan posttest', cek: (d) => Boolean(d.tes.posttest) },
];

/** Jumlah semua bintang terbaik dari setiap permainan dan level (maks. 3 × 3 × 3 = 27). */
export function totalBintang(data) {
  let jumlah = 0;
  for (const perLevel of Object.values(data.bintang)) {
    for (const b of Object.values(perLevel)) jumlah += b;
  }
  return jumlah;
}

/** Mengembalikan daftar lencana beserta status diraih/belum. */
export function hitungLencana(data, info) {
  return DAFTAR_LENCANA.map((l) => ({ ...l, diraih: Boolean(l.cek(data, info)) }));
}
