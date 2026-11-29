// api/_lib/pengaman.js
// PENGAMAN JAWABAN: memastikan balasan Lumi tidak pernah menyebut jawaban akhir soal.
// Kunci jawaban hanya dibaca di server; tidak pernah dikirim ke siswa lewat chat.
import { LEVEL_LATIHAN } from '../../src/data/soalLatihan.js';
import { BAGIAN_MATERI } from '../../src/data/materi.js';
import { INSTRUMEN } from '../../src/data/instrumen.js'; // HANYA DIBACA, tidak diubah
import { petunjuk, daftarKunci, bocorkanJawaban, angkaDalamTeks } from '../../src/logic/tutor.js';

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

// ===== Pengaman soal pretest/posttest =====
// Untuk tiap soal instrumen: kumpulkan angka di teks soal, angka kunci jawabannya, dan kuadratnya.
// Angka 0–2 diabaikan karena terlalu umum.
const ANGKA_INSTRUMEN = INSTRUMEN.map((butir) => {
  const angka = new Set();
  const teks = [...(butir.soal ?? []), ...(butir.jawabanAkhir ?? []).map((k) => String(k.kunci))].join(' ');
  for (const n of angkaDalamTeks(teks)) {
    if (Number.isInteger(n) && n > 2) {
      angka.add(n);
      angka.add(n * n);
    }
  }
  return angka;
});

/**
 * true bila pesan memuat ≥ 2 angka berbeda yang sama-sama berasal dari SATU soal instrumen
 * (mis. "6, 8, 10" atau "12 meter dan 9 meter"). Pesan seperti ini tidak dikirim ke AI.
 * Algoritma: pencarian linear pada setiap soal instrumen.
 */
export function miripSoalInstrumen(pesan) {
  const angkaPesan = [...new Set(angkaDalamTeks(pesan).filter((n) => Number.isInteger(n) && n > 2))];
  if (angkaPesan.length < 2) return false;
  return ANGKA_INSTRUMEN.some((angka) => angkaPesan.filter((n) => angka.has(n)).length >= 2);
}
