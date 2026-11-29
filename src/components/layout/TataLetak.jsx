// src/components/layout/TataLetak.jsx
// Kerangka yang sama untuk semua halaman: header di atas, navigasi bawah (HP)
// atau navigasi di header (laptop). Posisi navigasi SELALU sama (konsistensi).
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Lumi from '../Lumi.jsx';
import TombolTanyaLumi from '../lumi/TombolTanyaLumi.jsx';

export const MENU = [
  { ke: '/', label: 'Beranda', ikon: '🏠' },
  { ke: '/materi', label: 'Materi', ikon: '📘' },
  { ke: '/eksplorasi', label: 'Lab', ikon: '🔬' },
  { ke: '/latihan', label: 'Latihan', ikon: '✏️' },
  { ke: '/bermain', label: 'Bermain', ikon: '🎮' },
];

export default function TataLetak() {
  const lokasi = useLocation();

  // Setiap pindah halaman, gulir kembali ke atas
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lokasi.pathname]);

  return (
    <div className="aplikasi">
      <header className="kepala">
        <Link to="/" className="logo" aria-label="PythaPals, ke Beranda">
          <Lumi ekspresi="menyapa" ukuran={38} className="lumi--diam" />
          <span className="logo__teks">
            Pytha<span>Pals</span>
          </span>
        </Link>

        <nav className="nav-atas" aria-label="Menu utama">
          {MENU.map((m) => (
            <NavLink key={m.ke} to={m.ke} end={m.ke === '/'} className="nav-atas__tautan">
              {m.label}
            </NavLink>
          ))}
        </nav>

        <div className="kepala__kanan">
          <NavLink to="/tes" className="kepala__ikon" aria-label="Pretest dan Posttest" title="Pretest & Posttest">📝</NavLink>
          <NavLink to="/hasil" className="kepala__ikon" aria-label="Hasil Belajar" title="Hasil Belajar">🏆</NavLink>
        </div>
      </header>

      {/* Isi halaman yang aktif tampil di sini */}
      <Outlet />

      {/* Tombol "Tanya Lumi" — hanya muncul di Materi, Latihan, dan Eksplorasi */}
      <TombolTanyaLumi />

      <nav className="nav-bawah" aria-label="Menu utama">
        {MENU.map((m) => (
          <NavLink key={m.ke} to={m.ke} end={m.ke === '/'} className="nav-bawah__tautan">
            <span className="nav-bawah__ikon" aria-hidden="true">{m.ikon}</span>
            <span>{m.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
