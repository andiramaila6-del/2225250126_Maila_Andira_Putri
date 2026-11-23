// src/data/levelPermainan.js
// Pengaturan tingkat kesulitan permainan (mudah → sedang → sulit).
// Kumpulan tripel dibuat otomatis dengan daftarTripel(batas).

import { daftarTripel } from '../logic/pythagoras.js';

export const LEVEL = [
  { id: 'mudah', nama: 'Mudah', batas: 30, ronde: 6 },
  { id: 'sedang', nama: 'Sedang', batas: 60, ronde: 8 },
  { id: 'sulit', nama: 'Sulit', batas: 100, ronde: 10 },
];

/** Tripel untuk tiap level. Level sulit hanya memakai tripel yang sisi miringnya > 30. */
export function tripelUntukLevel(levelId) {
  const level = LEVEL.find((l) => l.id === levelId) ?? LEVEL[0];
  const semua = daftarTripel(level.batas);
  if (levelId === 'sulit') return semua.filter(([, , c]) => c > 30);
  if (levelId === 'sedang') return semua.filter(([, , c]) => c > 10);
  return semua;
}

export const INFO_PERMAINAN = [
  {
    id: 'benarSalah',
    nama: 'Benar atau Salah?',
    ikon: '✅',
    deskripsi: 'Tebak cepat: apakah tiga bilangan ini Tripel Pythagoras?',
    tujuan: 'Melatih mengenali tripel.',
  },
  {
    id: 'lengkapiTripel',
    nama: 'Misi Sisi Miring',
    ikon: '🎯',
    deskripsi: 'Dua sisi siku-siku diketahui. Pilih sisi miring yang tepat!',
    tujuan: 'Melatih mencari sisi miring.',
  },
  {
    id: 'pemburuTripel',
    nama: 'Pemburu Tripel',
    ikon: '🧩',
    deskripsi: 'Pilih tiga kartu angka yang membentuk Tripel Pythagoras.',
    tujuan: 'Melatih memeriksa tripel dari sekumpulan bilangan.',
  },
];
