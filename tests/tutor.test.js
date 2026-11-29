// tests/tutor.test.js
// Menguji tutor RMT berbasis aturan (src/logic/tutor.js) dan kode diagnosis.
// Uji TERPENTING: tidak ada satu pun petunjuk, di tingkat mana pun, yang menyebut jawaban akhir.
import { describe, it, expect } from 'vitest';
import {
  petunjuk,
  tingkatBerikut,
  tingkatAwal,
  penjelasanKesalahan,
  refleksi,
  tentukanTipe,
  bocorkanJawaban,
  daftarKunci,
  pilihContoh,
  TINGKAT_MAKS,
} from '../src/logic/tutor.js';
import { TRIPEL_CONTOH, TINGKAT_AWAL, PENJELASAN_KESALAHAN } from '../src/data/bantuanLumi.js';
import { LEVEL_LATIHAN } from '../src/data/soalLatihan.js';
import { BAGIAN_MATERI, KUIS_PEMANASAN } from '../src/data/materi.js';
import { diagnosisSisiMiring, diagnosisJumlahKuadrat } from '../src/logic/diagnosis.js';

const SEMUA_TINGKAT = Array.from({ length: TINGKAT_MAKS + 1 }, (_, i) => i);
const SOAL_LATIHAN = LEVEL_LATIHAN.flatMap((l) => l.soal);
const SOAL_MATERI = BAGIAN_MATERI.flatMap((b) => b.kartu.filter((k) => k.jenis === 'coba'));
// Soal pemanasan dibentuk sama seperti di Pemanasan.jsx
const SOAL_PEMANASAN = KUIS_PEMANASAN.map(({ n, kunci }) => ({ n, kunci, teks: `Berapa ${n}²?`, petunjuk: `Hitung ${n} × ${n}.` }));
const ANGKA_INSTRUMEN = [[6, 8, 10], [6, 8, 11], [9, 12, 15], [10, 24, 26], [7, 24, 25], [7, 24, 26]];

describe('urutan tangga bantuan', () => {
  it('mulai dari 0, naik satu per satu, berhenti di tingkat maksimum', () => {
    expect(tingkatBerikut(null)).toBe(0);
    expect(tingkatBerikut(0)).toBe(1);
    expect(tingkatBerikut(3)).toBe(4);
    expect(tingkatBerikut(TINGKAT_MAKS)).toBe(TINGKAT_MAKS);
  });

  it('tingkat di luar batas dirapikan', () => {
    const s = SOAL_LATIHAN.find((x) => x.id === '2.2');
    expect(petunjuk(s, null, -3).tingkat).toBe(0);
    expect(petunjuk(s, null, 99).tingkat).toBe(TINGKAT_MAKS);
  });

  it('teks petunjuk ASLI soal tetap dipakai di tingkat ke-3 (indeks 2)', () => {
    for (const s of [...SOAL_LATIHAN, ...SOAL_MATERI]) {
      if (s.petunjuk) expect(petunjuk(s, s.tipe === 'cerita' ? 'cerita' : null, 2).teks).toBe(s.petunjuk);
    }
  });

  it('memilih templat yang sesuai', () => {
    expect(tentukanTipe({ tipe: 'jumlahKuadrat', a: 5, b: 12 })).toBe('jumlahKuadrat');
    expect(tentukanTipe({ tipe: 'angka', a: 12, b: 35 })).toBe('sisiMiring');
    expect(tentukanTipe({ tipe: 'pilihan' })).toBe('pilihan');
    expect(tentukanTipe({ n: 4 }, 'kuadrat')).toBe('kuadrat');
    expect(tentukanTipe(null)).toBe('umum');
  });
});

describe('petunjuk TIDAK PERNAH membocorkan jawaban akhir', () => {
  const kasus = [
    ...SOAL_LATIHAN.map((s) => [`latihan ${s.id}`, s, s.tipe === 'cerita' ? 'cerita' : null]),
    ...SOAL_MATERI.map((s, i) => [`materi coba #${i + 1}`, s, null]),
    ...SOAL_PEMANASAN.map((s) => [`pemanasan ${s.n}²`, s, 'kuadrat']),
  ];

  it.each(kasus)('%s', (_nama, soal, tipe) => {
    for (const t of SEMUA_TINGKAT) {
      const { teks } = petunjuk(soal, tipe, t);
      expect(teks.length).toBeGreaterThan(0);
      for (const k of daftarKunci(soal)) {
        expect(bocorkanJawaban(teks, k), `tingkat ${t}: "${teks}" memuat kunci ${k}`).toBe(false);
      }
    }
  });
});

describe('pemeriksa kebocoran', () => {
  it('angka dicocokkan sebagai bilangan utuh', () => {
    expect(bocorkanJawaban('jadi c = 17', 17)).toBe(true);
    expect(bocorkanJawaban('hitung 170 dan 117', 17)).toBe(false);
    expect(bocorkanJawaban('c² = 289', 17)).toBe(false);
    expect(bocorkanJawaban('jawabannya 8, 15, 17', '8, 15, 17')).toBe(true);
    expect(bocorkanJawaban('Ya, benar', 'Ya')).toBe(false);
  });
});

describe('contoh serupa', () => {
  it('semua tripel contoh benar-benar tripel dan bukan angka instrumen', () => {
    for (const [a, b, c] of TRIPEL_CONTOH) {
      expect(a * a + b * b).toBe(c * c);
      expect(ANGKA_INSTRUMEN.some((x) => x.join() === [a, b, c].join())).toBe(false);
    }
  });

  it('tidak memakai angka soal atau kuncinya', () => {
    expect(pilihContoh({ a: 8, b: 15, kunci: 17 })).not.toEqual([8, 15, 17]);
    expect(pilihContoh({ a: 3, b: 4, kunci: 5 })).not.toEqual([5, 12, 13]);
  });
});

describe('jenis kesalahan', () => {
  it('setiap kode punya penjelasan dan tingkat awal', () => {
    for (const kode of Object.keys(TINGKAT_AWAL)) {
      expect(PENJELASAN_KESALAHAN[kode]).toBeTruthy();
      expect(tingkatAwal(kode)).toBeGreaterThanOrEqual(0);
    }
    expect(tingkatAwal('tidakDikenal')).toBe(0);
    expect(penjelasanKesalahan(undefined)).toBe(PENJELASAN_KESALAHAN.lainnya);
    expect(refleksi(5)).toBeTruthy();
  });

  it('diagnosisSisiMiring memberi kode tanpa mengubah benar/salah', () => {
    expect(diagnosisSisiMiring(8, 15, 17)).toMatchObject({ benar: true, kode: 'benar' });
    expect(diagnosisSisiMiring(8, 15, 23).kode).toBe('tanpaKuadrat');
    expect(diagnosisSisiMiring(8, 15, 46).kode).toBe('kuadratKali2');
    expect(diagnosisSisiMiring(8, 15, 289).kode).toBe('lupaAkar');
    expect(diagnosisSisiMiring(5, 12, Math.sqrt(119)).kode).toBe('mengurangkan');
    expect(diagnosisSisiMiring(8, 15, 18).kode).toBe('hampir');
    expect(diagnosisSisiMiring(8, 15, 50)).toMatchObject({ benar: false, kode: 'lainnya' });
  });

  it('diagnosisJumlahKuadrat memberi kode', () => {
    expect(diagnosisJumlahKuadrat(5, 12, 169).kode).toBe('benar');
    expect(diagnosisJumlahKuadrat(5, 12, 34).kode).toBe('kuadratKali2');
    expect(diagnosisJumlahKuadrat(5, 12, 289).kode).toBe('kuadratkanJumlah');
    expect(diagnosisJumlahKuadrat(5, 12, 1).kode).toBe('lainnya');
  });
});
