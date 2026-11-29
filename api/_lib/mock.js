// api/_lib/mock.js
// MODE MOCK (mode uji): server menjawab TANPA AI dan TANPA API key.
// Dipakai di Tahap 3 untuk menguji alur chat dari ujung ke ujung.
import { cariJawabanFaq, topikRelevan } from '../../src/logic/faq.js';
import { petunjuk } from '../../src/logic/tutor.js';
import { cariSoal } from './pengaman.js';

const BALASAN_SOKRATIK = [
  'Pertanyaan bagus! Coba kita mulai dari yang kamu tahu: apa yang diketahui dan apa yang ditanya?',
  'Ayo pecah jadi langkah kecil. Sisi mana yang menjadi sisi miring (c)? Ingat, c selalu yang terpanjang.',
  'Coba tuliskan rumusnya dulu: a² + b² = c². Angka mana yang masuk ke a, b, dan c?',
];

export const BALASAN_SOAL_TES =
  'Sepertinya angka di pertanyaanmu mirip soal pretest/posttest. Soal tes dikerjakan sendiri, ya! Untuk berlatih, coba soal di halaman Latihan. Bagian mana dari konsep Pythagoras yang ingin kamu pahami?';

export const BALASAN_DI_LUAR_TOPIK =
  'Hmm, Lumi hanya bisa membantu soal Tripel Pythagoras dan segitiga siku-siku. Ada bagian dari materi yang ingin kamu tanyakan?';

/** Chat mode uji: FAQ (ambang longgar) → balasan Sokratik → arahkan kembali ke topik. */
export function balasChatMock({ pesan, riwayat = [] }) {
  const faq = cariJawabanFaq(pesan, { ambang: 1 });
  if (faq) return { balasan: faq.jawaban, sumber: 'mock' };
  if (topikRelevan(pesan)) {
    return { balasan: BALASAN_SOKRATIK[riwayat.length % BALASAN_SOKRATIK.length], sumber: 'mock' };
  }
  return { balasan: BALASAN_DI_LUAR_TOPIK, sumber: 'mock' };
}

/** Tutor: petunjuk bertingkat dari tutor berbasis aturan untuk soal tertentu. */
export function balasTutor({ konteks }) {
  const soal = cariSoal(konteks?.idSoal);
  const p = petunjuk(soal, null, konteks?.tingkat ?? 0);
  return { balasan: p.teks, sumber: 'aturan', tingkat: p.tingkat, soal };
}
