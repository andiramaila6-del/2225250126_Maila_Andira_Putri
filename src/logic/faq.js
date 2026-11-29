// src/logic/faq.js
// Mencari jawaban FAQ lokal yang paling cocok dengan pertanyaan siswa.
// Algoritma: PENCARIAN LINEAR + SKOR. Setiap entri FAQ diberi skor
// (frasa utuh = 2 poin, kata = 1 poin); entri dengan skor tertinggi dipakai
// bila skornya mencapai ambang. Fungsi murni: tanpa React, tanpa DOM.
import { FAQ_LUMI, KATA_TOPIK } from '../data/faqLumi.js';

/** Huruf kecil, buang tanda baca, rapikan spasi. "Apa itu Kuadrat??" → "apa itu kuadrat" */
export function normalisasi(teks) {
  return String(teks ?? '')
    .toLowerCase()
    .replace(/[²]/g, '2')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Skor kecocokan satu entri FAQ dengan pertanyaan yang sudah dinormalisasi. */
export function skorFaq(entri, teksNormal) {
  const kataSiswa = teksNormal.split(' ');
  let skor = 0;
  for (const f of entri.frasa) if (teksNormal.includes(f)) skor += 2;
  for (const k of entri.kata) if (kataSiswa.some((w) => w.startsWith(k))) skor += 1;
  return skor;
}

/**
 * Mengembalikan { id, judul, jawaban, skor } atau null bila tidak ada yang cukup cocok.
 * ambang 2 dipakai di perangkat (harus cukup yakin), ambang 1 dipakai server mode uji.
 */
export function cariJawabanFaq(pesan, { ambang = 2, daftar = FAQ_LUMI } = {}) {
  const teks = normalisasi(pesan);
  if (!teks) return null;
  let terbaik = null;
  for (const entri of daftar) {
    const skor = skorFaq(entri, teks);
    if (skor > 0 && (!terbaik || skor > terbaik.skor)) terbaik = { id: entri.id, judul: entri.judul, jawaban: entri.jawaban, skor };
  }
  return terbaik && terbaik.skor >= ambang ? terbaik : null;
}

/** Apakah pertanyaan masih seputar pelajaran Pythagoras? */
export function topikRelevan(pesan) {
  const kata = normalisasi(pesan).split(' ');
  return kata.some((w) => KATA_TOPIK.some((k) => w.startsWith(k)));
}
