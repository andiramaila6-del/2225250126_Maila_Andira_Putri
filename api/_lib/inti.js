// api/_lib/inti.js
// INTI SERVER LUMI. Dipakai bersama oleh:
//   - api/lumi.js                  (Vercel Serverless Function, saat online)
//   - scripts/vite-plugin-lumi.mjs (npm run dev, di localhost)
//   - tests/*.test.js              (pengujian Vitest)
// Fungsi ini tidak tahu apa-apa soal HTTP: menerima body + env, mengembalikan { status, data }.
//
// Alur mode CHAT:
//   1. Validasi (400 / 403 halaman tes)
//   2. Pesan mirip soal pretest/posttest?  → tolak sopan, AI TIDAK dipanggil
//   3. Mode mock                           → jawaban mode uji (tanpa AI)
//   4. Mode AI, pesan di luar topik        → tolak sopan, AI TIDAK dipanggil
//   5. Mode AI                             → samarkan data pribadi → OpenRouter → pengaman kunci
//   6. OpenRouter gagal                    → jawaban mode uji, sumber "cadangan" (kuota siswa tidak berkurang)
// Mode TUTOR selalu memakai tutor RMT berbasis aturan (tidak pernah memakai AI).
import { validasiPermintaan } from './validasi.js';
import { balasChatMock, balasTutor, BALASAN_DI_LUAR_TOPIK, BALASAN_SOAL_TES } from './mock.js';
import { amankanBalasan, cariSoal, miripSoalInstrumen } from './pengaman.js';
import { panggilOpenRouter } from './openrouter.js';
import { samarkanPermintaan } from './privasi.js';
import { topikRelevan } from '../../src/logic/faq.js';

/**
 * Mode server: 'ai' HANYA bila LUMI_MODE=ai DAN OPENROUTER_API_KEY terisi.
 * Selain itu 'mock'. LUMI_MODE juga berfungsi sebagai tombol darurat untuk mematikan AI.
 */
export function tentukanModeServer(env = {}) {
  const modeDiminta = String(env.LUMI_MODE ?? '').trim().toLowerCase();
  const adaKunci = String(env.OPENROUTER_API_KEY ?? '').trim().length > 0;
  return modeDiminta === 'ai' && adaKunci ? 'ai' : 'mock';
}

/**
 * Catatan galat untuk log server: kode singkat + alasan berhenti + nama model gratis.
 * TANPA key dan TANPA isi pesan siswa.
 */
function catatGalatBawaan(kode, info = {}) {
  const rincian = [info.alasan && `alasan=${info.alasan}`, info.model && `model=${info.model}`].filter(Boolean).join(' ');
  console.warn(`[lumi] OpenRouter tidak tersedia (${kode})${rincian ? ` ${rincian}` : ''}; memakai jawaban cadangan.`);
}

/**
 * @param {object} body  isi permintaan dari browser
 * @param {object} env   variabel lingkungan (process.env di Vercel)
 * @param {object} deps  dapat diganti saat pengujian: { fetchFn, catatGalat, batasWaktu }
 */
export async function prosesLumi(body, env = {}, deps = {}) {
  const cek = validasiPermintaan(body);
  if (!cek.ok) return { status: cek.status, data: { galat: cek.galat } };

  const permintaan = cek.nilai;
  const mode = tentukanModeServer(env);

  // Status: apakah chat memakai AI pihak ketiga? (untuk pemberitahuan di layar)
  if (permintaan.mode === 'status') return { status: 200, data: { aiAktif: mode === 'ai' } };

  // Tutor RMT berbasis aturan — tidak berubah, tidak pernah memakai AI
  if (permintaan.mode === 'tutor') {
    const hasil = balasTutor(permintaan);
    const aman = amankanBalasan(hasil.balasan, hasil.soal, hasil.tingkat);
    return { status: 200, data: { balasan: aman.balasan, sumber: 'aturan', tingkat: hasil.tingkat } };
  }

  // ===== mode chat =====
  if (miripSoalInstrumen(permintaan.pesan)) {
    return { status: 200, data: { balasan: BALASAN_SOAL_TES, sumber: 'aturan' } };
  }

  const soal = cariSoal(permintaan.konteks?.idSoal);
  const tingkat = permintaan.konteks?.tingkat ?? 0;

  if (mode === 'mock') {
    const hasil = balasChatMock(permintaan);
    const aman = amankanBalasan(hasil.balasan, soal, tingkat);
    return { status: 200, data: { balasan: aman.balasan, sumber: hasil.sumber } };
  }

  // Mode AI: pertanyaan di luar topik (di awal percakapan) tidak dikirim ke AI
  if (permintaan.riwayat.length === 0 && !topikRelevan(permintaan.pesan)) {
    return { status: 200, data: { balasan: BALASAN_DI_LUAR_TOPIK, sumber: 'aturan' } };
  }

  try {
    const aman = samarkanPermintaan(permintaan); // nama, email, no. HP, sekolah → disamarkan
    const teks = await panggilOpenRouter({ ...aman, soal }, env, { fetchFn: deps.fetchFn, batasWaktu: deps.batasWaktu });
    const hasil = amankanBalasan(teks, soal, tingkat); // jawaban akhir soal yang dikenal → diganti petunjuk
    return { status: 200, data: { balasan: hasil.balasan, sumber: 'ai' } };
  } catch (e) {
    (deps.catatGalat ?? catatGalatBawaan)(e?.kode ?? 'tidak-diketahui', e?.info ?? {});
    const cadangan = balasChatMock(permintaan);
    const aman = amankanBalasan(cadangan.balasan, soal, tingkat);
    return { status: 200, data: { balasan: aman.balasan, sumber: 'cadangan' } };
  }
}
