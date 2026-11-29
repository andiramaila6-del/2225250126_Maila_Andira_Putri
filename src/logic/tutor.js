// src/logic/tutor.js
// TUTOR RMT BERBASIS ATURAN — otak Lumi yang bekerja tanpa internet dan tanpa AI.
// Fungsi murni: menerima soal & keadaan bantuan, mengembalikan petunjuk berikutnya.
// Tidak pernah mengembalikan jawaban akhir (diuji di tests/tutor.test.js).

import {
  TEMPLAT,
  NAMA_TINGKAT,
  TINGKAT_MAKS,
  TRIPEL_CONTOH,
  PENJELASAN_KESALAHAN,
  TINGKAT_AWAL,
  REFLEKSI,
} from '../data/bantuanLumi.js';

export { TINGKAT_MAKS };

/** Menentukan templat bantuan yang dipakai untuk sebuah soal. */
export function tentukanTipe(soal, tipeDiminta) {
  if (tipeDiminta && TEMPLAT[tipeDiminta]) return tipeDiminta;
  if (soal && TEMPLAT[soal.tipe]) return soal.tipe;
  if (soal && Number.isFinite(soal.a) && Number.isFinite(soal.b)) return 'sisiMiring';
  return 'umum';
}

/** Mengambil semua bilangan (angka biasa) dari sebuah teks. Pangkat "²" tidak ikut. */
export function angkaDalamTeks(teks) {
  return (String(teks).match(/\d+(?:[.,]\d+)?/g) ?? []).map((t) => Number(t.replace(',', '.')));
}

/** Apakah teks menyebut jawaban akhir? Kunci angka → dicari sebagai bilangan utuh. */
export function bocorkanJawaban(teks, kunci) {
  if (typeof kunci === 'number') return angkaDalamTeks(teks).includes(kunci);
  if (typeof kunci === 'string' && /\d/.test(kunci)) return String(teks).includes(kunci);
  return false; // kunci teks pendek (mis. "Ya") tidak bisa diperiksa secara bermakna
}

/** Semua kunci jawaban sebuah soal (soal angka, pilihan, atau soal cerita). */
export function daftarKunci(soal) {
  if (!soal) return [];
  if (Array.isArray(soal.jawabanAkhir)) return soal.jawabanAkhir.map((k) => k.kunci);
  return soal.kunci !== undefined ? [soal.kunci] : [];
}

/** Memilih contoh serupa yang tidak memuat angka kunci atau angka soal (PENCARIAN LINEAR). */
export function pilihContoh(soal) {
  const dilarang = new Set();
  for (const k of daftarKunci(soal)) {
    if (typeof k === 'number') dilarang.add(k);
    else angkaDalamTeks(k).forEach((n) => dilarang.add(n));
  }
  [soal?.a, soal?.b, soal?.n].filter(Number.isFinite).forEach((n) => dilarang.add(n));

  for (const [p, q, r] of TRIPEL_CONTOH) {
    const angka = [p, q, r, p * p, q * q, r * r];
    if (!angka.some((n) => dilarang.has(n))) return [p, q, r];
  }
  return TRIPEL_CONTOH[TRIPEL_CONTOH.length - 1];
}

/** Contoh untuk pemanasan kuadrat: bilangan lain yang kuadratnya bukan kunci. */
function pilihContohKuadrat(soal) {
  for (const n of [7, 8, 6, 9]) {
    if (n !== soal?.n && n * n !== soal?.kunci) return n;
  }
  return 7;
}

/** Petunjuk pada tingkat tertentu. Mengembalikan { tingkat, nama, teks }. */
export function petunjuk(soal, tipeDiminta, tingkat) {
  const tipe = tentukanTipe(soal, tipeDiminta);
  const t = Math.max(0, Math.min(TINGKAT_MAKS, Number(tingkat) || 0));
  const contoh = tipe === 'kuadrat' ? pilihContohKuadrat(soal) : pilihContoh(soal);
  const teks = TEMPLAT[tipe][t](soal ?? {}, contoh);
  return { tingkat: t, nama: NAMA_TINGKAT[t], teks };
}

/** Tingkat berikutnya: mulai dari 0, naik satu, berhenti di tingkat maksimum. */
export function tingkatBerikut(tingkatSekarang) {
  if (tingkatSekarang === null || tingkatSekarang === undefined) return 0;
  return Math.min(TINGKAT_MAKS, tingkatSekarang + 1);
}

/** Tingkat awal yang sesuai dengan jenis kesalahan siswa. */
export function tingkatAwal(kodeKesalahan) {
  return TINGKAT_AWAL[kodeKesalahan] ?? TINGKAT_AWAL.lainnya;
}

/** Penjelasan "kenapa jawabanku salah" sesuai jenis kesalahan. */
export function penjelasanKesalahan(kodeKesalahan) {
  return PENJELASAN_KESALAHAN[kodeKesalahan] ?? PENJELASAN_KESALAHAN.lainnya;
}

/** Pertanyaan refleksi setelah jawaban benar. */
export function refleksi(indeks = 0) {
  return REFLEKSI[Math.abs(indeks) % REFLEKSI.length];
}
