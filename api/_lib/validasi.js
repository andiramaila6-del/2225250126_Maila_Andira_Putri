// api/_lib/validasi.js
// Memeriksa isi permintaan ke /api/lumi SEBELUM diproses.
// Permintaan yang aneh/berbahaya ditolak lebih awal (prinsip "jangan percaya input").
import { halamanTes } from '../../src/logic/aksesLumi.js';
import { TINGKAT_MAKS } from '../../src/logic/tutor.js';

export const PANJANG_MAKS_PESAN = 300;
export const RIWAYAT_MAKS = 6;
const MODE_SAH = ['chat', 'tutor', 'status']; // status = menanyakan apakah mode AI aktif
const PERAN_SAH = ['siswa', 'lumi'];

function gagal(status, galat) {
  return { ok: false, status, galat };
}

/**
 * Mengembalikan { ok: true, nilai } bila sah,
 * atau { ok: false, status, galat } bila ditolak (400 input salah, 403 halaman tes).
 */
export function validasiPermintaan(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return gagal(400, 'Isi permintaan harus berupa objek JSON.');

  const { mode, pesan, halaman, konteks, riwayat } = body;

  if (!MODE_SAH.includes(mode)) return gagal(400, 'Mode harus "chat", "tutor", atau "status".');
  if (typeof halaman !== 'string' || !halaman.startsWith('/')) return gagal(400, 'Halaman tidak valid.');
  // Pretest/posttest harus dikerjakan mandiri → Lumi menolak membantu
  if (halamanTes(halaman)) return gagal(403, 'Lumi tidak membantu saat pretest/posttest. Semangat mengerjakan sendiri!');

  const teks = typeof pesan === 'string' ? pesan.trim() : '';
  if (mode === 'chat' && (teks.length < 1 || teks.length > PANJANG_MAKS_PESAN)) {
    return gagal(400, `Pesan harus 1–${PANJANG_MAKS_PESAN} karakter.`);
  }
  if (mode === 'tutor' && teks.length > PANJANG_MAKS_PESAN) return gagal(400, 'Pesan terlalu panjang.');

  let riwayatBersih = [];
  if (riwayat !== undefined) {
    if (!Array.isArray(riwayat) || riwayat.length > RIWAYAT_MAKS) return gagal(400, `Riwayat maksimal ${RIWAYAT_MAKS} pesan.`);
    for (const r of riwayat) {
      if (!r || !PERAN_SAH.includes(r.peran) || typeof r.teks !== 'string' || r.teks.length > 1000) {
        return gagal(400, 'Format riwayat tidak valid.');
      }
    }
    riwayatBersih = riwayat.map((r) => ({ peran: r.peran, teks: r.teks }));
  }

  let konteksBersih = null;
  if (konteks !== undefined && konteks !== null) {
    if (typeof konteks !== 'object' || Array.isArray(konteks)) return gagal(400, 'Konteks tidak valid.');
    const { idSoal, tingkat, kodeKesalahan } = konteks;
    if (idSoal !== undefined && (typeof idSoal !== 'string' || idSoal.length > 40)) return gagal(400, 'idSoal tidak valid.');
    if (tingkat !== undefined && !(Number.isInteger(tingkat) && tingkat >= 0 && tingkat <= TINGKAT_MAKS)) {
      return gagal(400, `Tingkat harus 0–${TINGKAT_MAKS}.`);
    }
    if (kodeKesalahan !== undefined && (typeof kodeKesalahan !== 'string' || kodeKesalahan.length > 40)) {
      return gagal(400, 'kodeKesalahan tidak valid.');
    }
    konteksBersih = { idSoal, tingkat, kodeKesalahan };
  }
  if (mode === 'tutor' && !konteksBersih?.idSoal) return gagal(400, 'Mode tutor membutuhkan konteks.idSoal.');

  return { ok: true, nilai: { mode, pesan: teks, halaman, konteks: konteksBersih, riwayat: riwayatBersih } };
}
