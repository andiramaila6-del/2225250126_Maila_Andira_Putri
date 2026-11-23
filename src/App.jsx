// src/App.jsx
// Daftar halaman (rute) aplikasi.
// HashRouter dipakai agar aplikasi bisa di-hosting di mana saja (termasuk GitHub Pages)
// tanpa pengaturan server tambahan. Alamat halaman berbentuk .../#/materi
import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ProgresProvider } from './state/ProgresContext.jsx';
import TataLetak from './components/layout/TataLetak.jsx';
import Beranda from './pages/Beranda.jsx';

// Halaman lain dimuat saat dibutuhkan saja (lazy) → tampilan awal lebih cepat di HP
const Pemanasan = lazy(() => import('./pages/Pemanasan.jsx'));
const Materi = lazy(() => import('./pages/Materi.jsx'));
const MateriBagian = lazy(() => import('./pages/MateriBagian.jsx'));
const Eksplorasi = lazy(() => import('./pages/Eksplorasi.jsx'));
const Latihan = lazy(() => import('./pages/Latihan.jsx'));
const Tes = lazy(() => import('./pages/Tes.jsx'));
const ZonaBermain = lazy(() => import('./pages/ZonaBermain.jsx'));
const HasilBelajar = lazy(() => import('./pages/HasilBelajar.jsx'));
const TidakDitemukan = lazy(() => import('./pages/TidakDitemukan.jsx'));

export default function App() {
  return (
    // reducedMotion="user": animasi otomatis dimatikan jika perangkat meminta "kurangi gerakan"
    <MotionConfig reducedMotion="user">
      <ProgresProvider>
        <HashRouter>
          <Suspense fallback={<p className="memuat">Memuat…</p>}>
            <Routes>
              <Route element={<TataLetak />}>
                <Route path="/" element={<Beranda />} />
                <Route path="/pemanasan" element={<Pemanasan />} />
                <Route path="/materi" element={<Materi />} />
                <Route path="/materi/:id" element={<MateriBagian />} />
                <Route path="/eksplorasi" element={<Eksplorasi />} />
                <Route path="/latihan" element={<Latihan />} />
                <Route path="/tes" element={<Tes />} />
                <Route path="/bermain" element={<ZonaBermain />} />
                <Route path="/hasil" element={<HasilBelajar />} />
                <Route path="*" element={<TidakDitemukan />} />
              </Route>
            </Routes>
          </Suspense>
        </HashRouter>
      </ProgresProvider>
    </MotionConfig>
  );
}
