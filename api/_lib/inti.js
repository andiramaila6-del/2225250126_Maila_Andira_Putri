// api/_lib/inti.js
// INTI SERVER LUMI. Dipakai bersama oleh:
//   - api/lumi.js                  (Vercel Serverless Function, saat online)
//   - scripts/vite-plugin-lumi.mjs (npm run dev, di localhost)
//   - tests/api-lumi.test.js       (pengujian Vitest)
// Fungsi ini tidak tahu apa-apa soal HTTP: menerima body + env, mengembalikan { status, data }.
import { validasiPermintaan } from './validasi.js';
import { balasChatMock, balasTutor } from './mock.js';
import { amankanBalasan, cariSoal } from './pengaman.js';

/**
 * Mode server. Tahap 3: SELALU 'mock', walaupun OPENROUTER_API_KEY terisi.
 * Mode 'ai' baru diaktifkan setelah integrasi OpenRouter disetujui (Tahap 4).
 */
export function tentukanModeServer(_env = {}) {
  return 'mock';
}

export async function prosesLumi(body, env = {}) {
  const cek = validasiPermintaan(body);
  if (!cek.ok) return { status: cek.status, data: { galat: cek.galat } };

  const permintaan = cek.nilai;
  const mode = tentukanModeServer(env); // saat ini selalu 'mock'

  if (permintaan.mode === 'tutor') {
    const hasil = balasTutor(permintaan);
    const aman = amankanBalasan(hasil.balasan, hasil.soal, hasil.tingkat);
    return { status: 200, data: { balasan: aman.balasan, sumber: 'aturan', tingkat: hasil.tingkat } };
  }

  // mode === 'chat'. Tahap 3 hanya mock; cabang 'ai' (OpenRouter) ditambahkan di Tahap 4 bila disetujui.
  const hasil = balasChatMock(permintaan);
  const soal = cariSoal(permintaan.konteks?.idSoal);
  const aman = amankanBalasan(hasil.balasan, soal, permintaan.konteks?.tingkat ?? 0);
  return { status: 200, data: { balasan: aman.balasan, sumber: hasil.sumber } };
}
