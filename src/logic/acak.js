// src/logic/acak.js
// Fungsi pengacakan untuk permainan.

/**
 * ALGORITMA FISHER–YATES: mengacak urutan isi array secara adil.
 * Mulai dari elemen terakhir, tukar dengan elemen acak di depannya (termasuk dirinya).
 * Mengembalikan array BARU (array asli tidak diubah).
 */
export function acakUrutan(array, acak = Math.random) {
  const hasil = [...array];
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]]; // tukar posisi
  }
  return hasil;
}

/** Bilangan bulat acak dari min sampai max (termasuk keduanya). */
export function angkaAcak(min, max, acak = Math.random) {
  return Math.floor(acak() * (max - min + 1)) + min;
}

/** Ambil satu elemen acak dari array. */
export function pilihAcak(array, acak = Math.random) {
  return array[Math.floor(acak() * array.length)];
}
