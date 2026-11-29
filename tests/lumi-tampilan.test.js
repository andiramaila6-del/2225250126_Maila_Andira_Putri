// tests/lumi-tampilan.test.js
// Uji "asap" tampilan Lumi: Panel Bantuan menggantikan tombol petunjuk lama,
// dan tombol "Tanya Lumi" hanya muncul di halaman yang diizinkan.
import { describe, it, expect } from 'vitest';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProgresProvider } from '../src/state/ProgresContext.jsx';
import TataLetak from '../src/components/layout/TataLetak.jsx';
import SoalAngka from '../src/components/SoalAngka.jsx';
import SoalPilihan from '../src/components/SoalPilihan.jsx';
import { LEVEL_LATIHAN } from '../src/data/soalLatihan.js';
import { diagnosisSisiMiring } from '../src/logic/diagnosis.js';

const soalAngka = LEVEL_LATIHAN[1].soal.find((s) => s.id === '2.2');
const soalPilihan = LEVEL_LATIHAN[0].soal[0];

describe('Panel Bantuan Lumi', () => {
  it('SoalAngka: tombol bantuan Lumi tampil, tombol lama tidak', () => {
    const html = renderToString(h(SoalAngka, { soal: soalAngka, diagnosa: (j) => diagnosisSisiMiring(8, 15, j) }));
    expect(html).toContain('Aku bingung mulai dari mana');
    expect(html).not.toContain('Butuh petunjuk?');
  });

  it('SoalPilihan: tombol bantuan Lumi tampil, tombol lama tidak', () => {
    const html = renderToString(h(SoalPilihan, { soal: soalPilihan }));
    expect(html).toContain('Aku bingung mulai dari mana');
    expect(html).not.toContain('Butuh petunjuk?');
  });
});

function renderDengan(alamat) {
  return renderToString(
    h(ProgresProvider, null,
      h(MemoryRouter, { initialEntries: [alamat] },
        h(Routes, null,
          h(Route, { element: h(TataLetak) },
            h(Route, { path: '*', element: h('p', null, 'isi') }),
          ),
        ),
      ),
    ),
  );
}

describe('tombol Tanya Lumi', () => {
  it.each(['/materi', '/materi/2', '/latihan', '/eksplorasi'])('muncul di %s', (alamat) => {
    expect(renderDengan(alamat)).toContain('tombol-tanya-lumi');
  });

  it.each(['/', '/tes', '/bermain', '/hasil', '/pemanasan'])('TIDAK muncul di %s', (alamat) => {
    expect(renderDengan(alamat)).not.toContain('tombol-tanya-lumi');
  });
});
