// tests/halaman.test.js
// Uji "asap" (smoke test): setiap halaman dirender sekali tanpa browser.
// Tujuannya memastikan tidak ada halaman yang langsung error saat dibuka.
import { describe, it, expect } from 'vitest';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProgresProvider } from '../src/state/ProgresContext.jsx';
import TataLetak from '../src/components/layout/TataLetak.jsx';
import Beranda from '../src/pages/Beranda.jsx';
import Pemanasan from '../src/pages/Pemanasan.jsx';
import Materi from '../src/pages/Materi.jsx';
import MateriBagian from '../src/pages/MateriBagian.jsx';
import Eksplorasi from '../src/pages/Eksplorasi.jsx';
import Latihan from '../src/pages/Latihan.jsx';
import Tes from '../src/pages/Tes.jsx';
import ZonaBermain from '../src/pages/ZonaBermain.jsx';
import HasilBelajar from '../src/pages/HasilBelajar.jsx';
import { BAGIAN_MATERI } from '../src/data/materi.js';

function render(alamat) {
  return renderToString(
    h(ProgresProvider, null,
      h(MemoryRouter, { initialEntries: [alamat] },
        h(Routes, null,
          h(Route, { element: h(TataLetak) },
            h(Route, { path: '/', element: h(Beranda) }),
            h(Route, { path: '/pemanasan', element: h(Pemanasan) }),
            h(Route, { path: '/materi', element: h(Materi) }),
            h(Route, { path: '/materi/:id', element: h(MateriBagian) }),
            h(Route, { path: '/eksplorasi', element: h(Eksplorasi) }),
            h(Route, { path: '/latihan', element: h(Latihan) }),
            h(Route, { path: '/tes', element: h(Tes) }),
            h(Route, { path: '/bermain', element: h(ZonaBermain) }),
            h(Route, { path: '/hasil', element: h(HasilBelajar) }),
          ),
        ),
      ),
    ),
  );
}

const ALAMAT = [
  ['/', 'PythaPals'],
  ['/pemanasan', 'Bilangan Kuadrat'],
  ['/materi', 'Materi'],
  ...BAGIAN_MATERI.map((b) => [`/materi/${b.id}`, b.judul.replace('&', '&amp;')]),
  ['/eksplorasi', 'Lab Tripel'],
  ['/latihan', 'Latihan Soal'],
  ['/tes', 'Pretest'],
  ['/bermain', 'Zona Bermain'],
  ['/hasil', 'Hasil Belajar'],
];

describe('semua halaman bisa dibuka', () => {
  it.each(ALAMAT)('%s', (alamat, teksYangDiharapkan) => {
    const html = render(alamat);
    expect(html).toContain(teksYangDiharapkan);
  });
});
