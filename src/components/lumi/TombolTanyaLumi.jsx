// src/components/lumi/TombolTanyaLumi.jsx
// Tombol melayang "Tanya Lumi". HANYA tampil di Materi, Latihan, dan Eksplorasi
// (lihat src/logic/aksesLumi.js). Di halaman tes tombol ini tidak pernah muncul.
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Lumi from '../Lumi.jsx';
import ChatLumi from './ChatLumi.jsx';
import { bolehTanyaLumi } from '../../logic/aksesLumi.js';

export default function TombolTanyaLumi() {
  const { pathname } = useLocation();
  const [terbuka, setTerbuka] = useState(false);

  if (!bolehTanyaLumi(pathname)) return null;

  return (
    <>
      {terbuka && <ChatLumi halaman={pathname} onTutup={() => setTerbuka(false)} />}
      {!terbuka && (
        <button type="button" className="tombol-tanya-lumi" onClick={() => setTerbuka(true)} aria-label="Tanya Lumi">
          <Lumi ekspresi="menyapa" ukuran={34} className="lumi--diam" />
          <span>Tanya Lumi</span>
        </button>
      )}
    </>
  );
}
