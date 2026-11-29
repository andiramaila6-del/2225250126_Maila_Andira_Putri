// tests/faq.test.js
// Menguji pencarian FAQ lokal Lumi (src/logic/faq.js) dan isi FAQ.
import { describe, it, expect } from 'vitest';
import { normalisasi, cariJawabanFaq, topikRelevan } from '../src/logic/faq.js';
import { FAQ_LUMI } from '../src/data/faqLumi.js';

const ANGKA_INSTRUMEN = ['6, 8, 10', '6, 8, 11', '9, 12, 15', '10, 24, 26', '7, 24, 25', '7, 24, 26'];

describe('normalisasi', () => {
  it('huruf kecil, tanpa tanda baca, spasi rapi', () => {
    expect(normalisasi('  Apa itu   KUADRAT?? ')).toBe('apa itu kuadrat');
    expect(normalisasi('a² + b² = c²')).toBe('a2 b2 c2');
    expect(normalisasi(null)).toBe('');
  });
});

describe('cariJawabanFaq', () => {
  it('pertanyaan yang jelas langsung terjawab', () => {
    expect(cariJawabanFaq('Apa itu tripel pythagoras?')?.id).toBe('tripel');
    expect(cariJawabanFaq('sisi miring itu yang mana sih')?.id).toBe('sisiMiring');
    expect(cariJawabanFaq('bagaimana rumus pythagoras?')?.id).toBe('rumus');
    expect(cariJawabanFaq('apa itu akar kuadrat')?.id).toBe('akar');
  });

  it('pertanyaan yang lemah tidak dijawab di perangkat (ambang 2), tetapi dijawab server mode uji (ambang 1)', () => {
    expect(cariJawabanFaq('kelipatan')).toBeNull();
    expect(cariJawabanFaq('kelipatan', { ambang: 1 })?.id).toBe('kelipatan');
  });

  it('pertanyaan di luar topik dan pesan kosong → null', () => {
    expect(cariJawabanFaq('resep nasi goreng enak')).toBeNull();
    expect(cariJawabanFaq('')).toBeNull();
  });
});

describe('topikRelevan', () => {
  it('membedakan pertanyaan pelajaran dan di luar topik', () => {
    expect(topikRelevan('gimana cara hitung sisi segitiganya?')).toBe(true);
    expect(topikRelevan('siapa juara sepak bola tahun ini')).toBe(false);
  });
});

describe('isi FAQ', () => {
  it.each(FAQ_LUMI.map((f) => [f.id, f]))('%s: gaya RMT & aman', (_id, f) => {
    expect(f.jawaban.trim().endsWith('?')).toBe(true); // diakhiri pertanyaan pemantik
    for (const angka of ANGKA_INSTRUMEN) expect(f.jawaban).not.toContain(angka);
    expect(f.frasa.length + f.kata.length).toBeGreaterThan(0);
  });

  it('id FAQ unik', () => {
    expect(new Set(FAQ_LUMI.map((f) => f.id)).size).toBe(FAQ_LUMI.length);
  });
});
