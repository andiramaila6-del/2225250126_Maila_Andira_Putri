// src/logic/diagnosis.js
// Mendiagnosis JENIS KESALAHAN siswa, agar umpan balik bisa menjelaskan "salahnya kenapa"
// (kebutuhan dari wawancara: GL03 & DS01/GL03).
// Cara kerja: pola kesalahan umum dicek SATU PER SATU (pencarian linear).
// Pola pertama yang cocok dengan jawaban siswa dipakai sebagai diagnosis.

import { kuadrat } from './pythagoras.js';

/**
 * Untuk soal "cari sisi miring c bila a dan b diketahui".
 * Mengembalikan { benar, pesan, kode }.
 * kode = nama jenis kesalahan (dipakai Panel Bantuan Lumi untuk memilih tingkat bantuan).
 */
export function diagnosisSisiMiring(a, b, jawaban) {
  const c2 = kuadrat(a) + kuadrat(b);
  const c = Math.sqrt(c2);

  if (jawaban === c) {
    return { benar: true, kode: 'benar', pesan: `Benar! ${a}² + ${b}² = ${c2}, dan √${c2} = ${c}.` };
  }

  const pola = [
    {
      kode: 'tanpaKuadrat',
      nilai: a + b,
      pesan: `Sepertinya kamu menjumlahkan ${a} + ${b} tanpa mengkuadratkan dulu. Kuadratkan setiap sisi, baru dijumlahkan.`,
    },
    {
      kode: 'kuadratKali2',
      nilai: 2 * a + 2 * b,
      pesan: `Ingat: kuadrat artinya dikali dirinya sendiri, bukan dikali 2. Jadi ${a}² = ${a} × ${a} = ${kuadrat(a)}.`,
    },
    {
      kode: 'lupaAkar',
      nilai: c2,
      pesan: `Hampir! ${c2} itu nilai c². Langkah terakhir: cari akarnya, yaitu bilangan yang jika dikuadratkan hasilnya ${c2}.`,
    },
    {
      kode: 'mengurangkan',
      nilai: Math.sqrt(Math.abs(kuadrat(b) - kuadrat(a))),
      pesan: 'Kamu mengurangkan kuadratnya. Untuk mencari sisi miring, kuadrat kedua sisi siku-siku DIJUMLAHKAN.',
    },
  ];

  // Pencarian linear: cek tiap pola secara berurutan
  for (const p of pola) {
    if (Math.abs(jawaban - p.nilai) < 1e-9) return { benar: false, kode: p.kode, pesan: p.pesan };
  }

  if (Math.abs(jawaban - c) <= 1) {
    return { benar: false, kode: 'hampir', pesan: 'Jawabanmu sudah dekat. Cek lagi perhitungan kuadrat dan penjumlahannya.' };
  }
  return { benar: false, kode: 'lainnya', pesan: 'Belum tepat. Yuk lihat pembahasan langkah demi langkah.' };
}

/**
 * Untuk soal "hitung a² + b²" (latihan perhitungan kuadrat).
 */
export function diagnosisJumlahKuadrat(a, b, jawaban) {
  const benar = kuadrat(a) + kuadrat(b);
  if (jawaban === benar) {
    return { benar: true, kode: 'benar', pesan: `Benar! ${kuadrat(a)} + ${kuadrat(b)} = ${benar}.` };
  }
  if (jawaban === 2 * a + 2 * b) {
    return { benar: false, kode: 'kuadratKali2', pesan: `Kuadrat bukan dikali 2. ${a}² = ${a} × ${a} = ${kuadrat(a)}.` };
  }
  if (jawaban === kuadrat(a + b)) {
    return { benar: false, kode: 'kuadratkanJumlah', pesan: `Kamu mengkuadratkan (${a} + ${b}). Seharusnya dikuadratkan masing-masing dulu, lalu dijumlahkan.` };
  }
  return { benar: false, kode: 'lainnya', pesan: 'Belum tepat. Hitung kuadrat masing-masing bilangan, lalu jumlahkan.' };
}
