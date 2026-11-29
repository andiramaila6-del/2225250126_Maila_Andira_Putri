// api/_lib/pengaman.js
// PENGAMAN JAWABAN: memastikan balasan Lumi tidak pernah menyebut jawaban akhir soal.
// Kunci jawaban hanya dibaca di server; tidak pernah dikirim ke siswa lewat chat.
import { LEVEL_LATIHAN } from '../../src/data/soalLatihan.js';
import { BAGIAN_MATERI } from '../../src/data/materi.js';
import { petunjuk, daftarKunci, bocorkanJawaban } from '../../src/logic/tutor.js';

/**
 * Mencari soal berdasarkan id (PENCARIAN LINEAR).
 *   "2.3"          → soal latihan
 *   "materi:4:2"   → kartu "coba" di Materi bagian 4, kartu urutan ke-2 (mulai 0)
 */
export function cariSoal(idSoal) {
  if (typeof idSoal !== 'string') return null;
  if (idSoal.startsWith('materi:')) {
    const [, idBagian, indeks] = idSoal.split(':');
    const kartu = BAGIAN_MATERI.find((b) => b.id === idBagian)?.kartu?.[Number(indeks)];
    return kartu?.jenis === 'coba' ? kartu : null;
  }
  for (const level of LEVEL_LATIHAN) {
    for (const soal of level.soal) if (soal.id === idSoal) return soal;
  }
  return null;
}

/** Apakah teks menyebut salah satu kunci jawaban soal? */
export function teksBocor(teks, soal) {
  return daftarKunci(soal).some((k) => bocorkanJawaban(teks, k));
}

/**
 * Bila balasan menyebut jawaban akhir, ganti dengan petunjuk aman dari tutor berbasis aturan.
 * Mengembalikan { balasan, diganti }.
 */
export function amankanBalasan(teks, soal, tingkat = 0) {
  const bersih = String(teks ?? '').slice(0, 800);
  if (!soal || !teksBocor(bersih, soal)) return { balasan: bersih, diganti: false };
  return { balasan: petunjuk(soal, null, tingkat).teks, diganti: true };
}
