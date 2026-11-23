// tests/permainan.test.js
// Uji pembuat soal permainan: setiap soal acak harus benar secara matematika.
import { describe, it, expect } from 'vitest';
import { buatSoalBenarSalah, buatSoalSisiMiring, buatPapanPemburu } from '../src/logic/permainan.js';
import { tripelUntukLevel, LEVEL } from '../src/data/levelPermainan.js';
import { cekTripel } from '../src/logic/pythagoras.js';
import { dataAwal } from '../src/logic/penyimpanan.js';
import { totalBintang, hitungLencana } from '../src/logic/skor.js';

describe.each(LEVEL.map((l) => l.id))('level %s', (level) => {
  const daftar = tripelUntukLevel(level);

  it('punya tripel yang valid', () => {
    expect(daftar.length).toBeGreaterThan(0);
    for (const t of daftar) expect(cekTripel(...t).adalahTripel).toBe(true);
  });

  it('Benar atau Salah: kunci jawaban sesuai perhitungan (200 soal acak)', () => {
    for (let i = 0; i < 200; i++) {
      const s = buatSoalBenarSalah(daftar);
      expect(s.jawaban).toBe(cekTripel(...s.angka).adalahTripel);
    }
  });

  it('Misi Sisi Miring: 4 opsi berbeda, kunci ada di opsi (200 soal acak)', () => {
    for (let i = 0; i < 200; i++) {
      const s = buatSoalSisiMiring(daftar);
      expect(new Set(s.opsi).size).toBe(s.opsi.length);
      expect(s.opsi).toContain(s.kunci);
      expect(s.a * s.a + s.b * s.b).toBe(s.kunci * s.kunci);
    }
  });

  it('Pemburu Tripel: tepat satu kombinasi tripel di papan (100 papan acak)', () => {
    for (let i = 0; i < 100; i++) {
      const { papan, tripel } = buatPapanPemburu(daftar, 6);
      expect(new Set(papan).size).toBe(6);
      let jumlahTripel = 0;
      for (let x = 0; x < 6; x++)
        for (let y = x + 1; y < 6; y++)
          for (let z = y + 1; z < 6; z++) if (cekTripel(papan[x], papan[y], papan[z]).adalahTripel) jumlahTripel++;
      expect(jumlahTripel).toBe(1);
      expect(cekTripel(...tripel).adalahTripel).toBe(true);
    }
  });
});

describe('progres & lencana', () => {
  it('data awal: 0 bintang, tidak ada lencana', () => {
    const d = dataAwal();
    expect(totalBintang(d)).toBe(0);
    expect(hitungLencana(d, { jumlahMateri: 7 }).every((l) => !l.diraih)).toBe(true);
  });
  it('menjumlah bintang bersarang', () => {
    const d = dataAwal();
    d.bintang.benarSalah.mudah = 3;
    d.bintang.pemburuTripel.sulit = 2;
    expect(totalBintang(d)).toBe(5);
  });
});
