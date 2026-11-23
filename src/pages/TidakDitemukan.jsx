// src/pages/TidakDitemukan.jsx — tampil jika alamat halaman tidak dikenal.
import { Link } from 'react-router-dom';
import Halaman from '../components/Halaman.jsx';
import Lumi from '../components/Lumi.jsx';

export default function TidakDitemukan() {
  return (
    <Halaman>
      <div className="tengah">
        <Lumi ekspresi="berpikir" ukuran={130} className="tengah-blok" />
        <h1>Halaman tidak ditemukan</h1>
        <p className="teks-lembut">Lumi juga bingung halaman ini di mana.</p>
        <Link to="/" className="tombol tombol--utama">Kembali ke Beranda</Link>
      </div>
    </Halaman>
  );
}
