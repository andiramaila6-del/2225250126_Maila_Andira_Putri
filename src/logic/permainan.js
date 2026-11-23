// src/logic/permainan.js
// Pembuat soal acak untuk Zona Bermain. Fungsi murni (bisa diuji).

import { cekTripel } from './pythagoras.js';
import { acakUrutan, pilihAcak, angkaAcak } from './acak.js';

/**
 * Soal "Benar atau Salah": setengah peluang tripel asli,
 * setengah lagi "tripel palsu" (c digeser ±1 atau ±2).
 */
export function buatSoalBenarSalah(daftar, acak = Math.random) {
  const [a, b, c] = pilihAcak(daftar, acak);
  if (acak() < 0.5) {
    return { angka: acakUrutan([a, b, c], acak), jawaban: true };
  }
  const geser = pilihAcak([-2, -1, 1, 2], acak);
  const cPalsu = Math.max(b + 1, c + geser);
  const angka = [a, b, cPalsu];
  return { angka: acakUrutan(angka, acak), jawaban: cekTripel(...angka).adalahTripel };
}

/**
 * Soal "Misi Sisi Miring": tampilkan a dan b, pilih c dari 4 opsi.
 * Opsi pengecoh berasal dari kesalahan umum siswa (a + b, c ± 1, dsb.).
 */
export function buatSoalSisiMiring(daftar, acak = Math.random) {
  const [a, b, c] = pilihAcak(daftar, acak);
  const pengecoh = new Set([a + b, c + 1, c - 1, c + 2, a * a + b * b].filter((n) => n > b && n !== c));
  const opsi = acakUrutan([c, ...acakUrutan([...pengecoh], acak).slice(0, 3)], acak);
  return { a, b, kunci: c, opsi };
}

/** Apakah dalam sekumpulan angka ada tripel lain selain `tripelBenar`? */
function adaTripelLain(angka, tripelBenar) {
  const kunciBenar = [...tripelBenar].sort((x, y) => x - y).join(',');
  for (let i = 0; i < angka.length; i++) {
    for (let j = i + 1; j < angka.length; j++) {
      for (let k = j + 1; k < angka.length; k++) {
        const h = cekTripel(angka[i], angka[j], angka[k]);
        if (h.adalahTripel && h.urut.join(',') !== kunciBenar) return true;
      }
    }
  }
  return false;
}

/**
 * Soal "Pemburu Tripel": papan berisi `ukuran` kartu angka berbeda,
 * tepat SATU kombinasi tiga kartu yang membentuk tripel.
 */
export function buatPapanPemburu(daftar, ukuran = 6, acak = Math.random) {
  for (let percobaan = 0; percobaan < 200; percobaan++) {
    const tripel = pilihAcak(daftar, acak);
    const maks = tripel[2] + 5;
    const angka = new Set(tripel);
    while (angka.size < ukuran) angka.add(angkaAcak(2, maks, acak));
    const papan = [...angka];
    if (!adaTripelLain(papan, tripel)) {
      return { papan: acakUrutan(papan, acak), tripel: [...tripel].sort((x, y) => x - y) };
    }
  }
  // Cadangan (hampir tidak pernah terjadi)
  return { papan: [3, 4, 5, 7, 9, 11], tripel: [3, 4, 5] };
}
