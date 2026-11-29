// src/logic/kuotaLumi.js
// BATAS LUNAK pertanyaan AI: 5 per perangkat per hari.
// "Lunak" karena disimpan di perangkat siswa (localStorage), jadi bukan pengaman mutlak,
// tetapi cukup untuk menjaga kuota gratis OpenRouter bersama.
// FAQ lokal & tutor berbasis aturan TIDAK menghitung kuota.
export const BATAS_HARIAN = 5;
export const KUNCI_KUOTA = 'pythapals:lumi-kuota';

/** Tanggal lokal dalam bentuk "2026-11-29". Kuota otomatis baru setiap ganti hari. */
export function tanggalHariIni(sekarang = new Date()) {
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
  const tanggal = String(sekarang.getDate()).padStart(2, '0');
  return `${sekarang.getFullYear()}-${bulan}-${tanggal}`;
}

/** Data kuota yang rusak atau dari hari lain → mulai dari nol lagi. */
export function normalisasiKuota(kuota, hariIni) {
  const valid = kuota && kuota.tanggal === hariIni && Number.isInteger(kuota.terpakai) && kuota.terpakai >= 0;
  return valid ? { tanggal: hariIni, terpakai: kuota.terpakai } : { tanggal: hariIni, terpakai: 0 };
}

export function sisaKuota(kuota, hariIni) {
  return Math.max(0, BATAS_HARIAN - normalisasiKuota(kuota, hariIni).terpakai);
}

export function tambahPemakaian(kuota, hariIni) {
  const k = normalisasiKuota(kuota, hariIni);
  return { tanggal: hariIni, terpakai: k.terpakai + 1 };
}

/** Membaca kuota dari penyimpanan. Gagal (mode privat, diblokir) → null. */
export function bacaKuota(penyimpanan) {
  try {
    const teks = penyimpanan?.getItem(KUNCI_KUOTA);
    return teks ? JSON.parse(teks) : null;
  } catch {
    return null;
  }
}

export function simpanKuota(kuota, penyimpanan) {
  try {
    penyimpanan?.setItem(KUNCI_KUOTA, JSON.stringify(kuota));
    return true;
  } catch {
    return false;
  }
}
