// tests/pythagoras.test.js
// Uji otomatis untuk logika matematika. Jalankan dengan: npm test
import { describe, it, expect } from 'vitest';
import { kuadrat, urutkanTiga, validasiInput, akarBulat, cekTripel, cariSisiMiring, fpb, daftarTripel } from '../src/logic/pythagoras.js';
import { diagnosisSisiMiring, diagnosisJumlahKuadrat } from '../src/logic/diagnosis.js';
import { acakUrutan } from '../src/logic/acak.js';
import { hitungNilai, hitungBintang } from '../src/logic/skor.js';

describe('kuadrat & urutkan', () => {
  it('kuadrat dikali dirinya sendiri', () => {
    expect(kuadrat(7)).toBe(49);
    expect(kuadrat(12)).toBe(144);
  });
  it('mengurutkan tiga bilangan', () => {
    expect(urutkanTiga(10, 6, 8)).toEqual([6, 8, 10]);
  });
  it('akarBulat', () => {
    expect(akarBulat(225)).toBe(15);
    expect(akarBulat(200)).toBeNull();
  });
});

describe('cekTripel', () => {
  const tripel = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [10, 24, 26]];
  it.each(tripel)('%i, %i, %i adalah tripel', (a, b, c) => {
    expect(cekTripel(a, b, c).adalahTripel).toBe(true);
  });

  it('urutan acak tetap dikenali (10, 6, 8)', () => {
    const h = cekTripel(10, 6, 8);
    expect(h.adalahTripel).toBe(true);
    expect(h.urut).toEqual([6, 8, 10]);
    expect(h.langkah).toHaveLength(4);
  });

  const bukan = [[6, 8, 11], [7, 24, 26], [6, 9, 12], [2, 3, 4]];
  it.each(bukan)('%i, %i, %i bukan tripel', (a, b, c) => {
    expect(cekTripel(a, b, c).adalahTripel).toBe(false);
  });

  it('memberi c yang seharusnya (7, 24, 26 → 25)', () => {
    expect(cekTripel(7, 24, 26).cSeharusnya).toBe(25);
    expect(cekTripel(6, 8, 11).cSeharusnya).toBe(10);
    expect(cekTripel(2, 3, 4).cSeharusnya).toBeNull();
  });
});

describe('validasiInput', () => {
  it.each(['0', '-3', '2.5', '2,5', '', 'abc', '   '])('menolak "%s"', (t) => {
    expect(validasiInput(t).valid).toBe(false);
  });
  it('menerima bilangan bulat positif', () => {
    expect(validasiInput(' 12 ')).toEqual({ valid: true, nilai: 12, pesan: '' });
  });
});

describe('cariSisiMiring, fpb, daftarTripel', () => {
  it('sisi miring dari 12 dan 9 adalah 15', () => {
    expect(cariSisiMiring(12, 9)).toEqual({ c2: 225, c: 15, bulat: true });
  });
  it('sisi miring dari 10 dan 24 adalah 26', () => {
    expect(cariSisiMiring(10, 24).c).toBe(26);
  });
  it('FPB dengan algoritma Euclid', () => {
    expect(fpb(6, 8)).toBe(2);
    expect(fpb(13, 5)).toBe(1);
  });
  it('daftar tripel sampai 20', () => {
    expect(daftarTripel(20)).toEqual([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20]]);
  });
});

describe('diagnosis kesalahan', () => {
  it('jawaban benar', () => {
    expect(diagnosisSisiMiring(6, 8, 10).benar).toBe(true);
  });
  it('lupa mengkuadratkan (6 + 8 = 14)', () => {
    expect(diagnosisSisiMiring(6, 8, 14).pesan).toMatch(/tanpa mengkuadratkan/);
  });
  it('kuadrat dikira dikali 2 (12 + 16 = 28)', () => {
    expect(diagnosisSisiMiring(6, 8, 28).pesan).toMatch(/bukan dikali 2/);
  });
  it('lupa mengakarkan (100)', () => {
    expect(diagnosisSisiMiring(6, 8, 100).pesan).toMatch(/nilai c²/);
  });
  it('jumlah kuadrat: mengkuadratkan (a+b)', () => {
    expect(diagnosisJumlahKuadrat(5, 12, 289).pesan).toMatch(/mengkuadratkan/);
    expect(diagnosisJumlahKuadrat(5, 12, 169).benar).toBe(true);
  });
});

describe('acak & skor', () => {
  it('Fisher–Yates tidak menghilangkan atau menambah elemen', () => {
    const asli = [1, 2, 3, 4, 5, 6];
    const hasil = acakUrutan(asli);
    expect([...hasil].sort()).toEqual(asli);
    expect(asli).toEqual([1, 2, 3, 4, 5, 6]); // array asli tidak berubah
  });
  it('nilai dan bintang', () => {
    expect(hitungNilai(3, 4)).toBe(75);
    expect(hitungNilai(0, 0)).toBe(0);
    expect(hitungBintang(9, 10)).toBe(3);
    expect(hitungBintang(4, 10)).toBe(0);
  });
});
