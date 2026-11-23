// src/pages/MateriBagian.jsx
// Menampilkan SATU bagian materi sebagai deretan kartu. Hanya satu kartu per layar
// agar informasi tidak menumpuk (mengurangi extraneous cognitive load).
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Halaman from '../components/Halaman.jsx';
import Lumi from '../components/Lumi.jsx';
import KotakRumus from '../components/KotakRumus.jsx';
import Ilustrasi from '../components/Ilustrasi.jsx';
import LangkahDemiLangkah from '../components/LangkahDemiLangkah.jsx';
import SoalPilihan from '../components/SoalPilihan.jsx';
import SoalAngka from '../components/SoalAngka.jsx';
import { BAGIAN_MATERI } from '../data/materi.js';
import { diagnosisSisiMiring } from '../logic/diagnosis.js';
import { useProgres } from '../state/ProgresContext.jsx';

const JUDUL_JENIS = {
  tujuan: '🎯 Tujuan',
  konsep: '💡 Konsep',
  rumus: '📐 Rumus',
  contoh: '📝 Contoh Soal',
  coba: '✋ Coba Kamu',
  ingat: '⭐ Ingat Ya!',
};

export default function MateriBagian() {
  const { id } = useParams();
  const navigasi = useNavigate();
  const { ubah } = useProgres();
  const [indeks, setIndeks] = useState(0);

  // Kembali ke kartu pertama setiap kali pindah ke bagian lain
  useEffect(() => setIndeks(0), [id]);

  const posisi = BAGIAN_MATERI.findIndex((b) => b.id === id);
  const bagian = BAGIAN_MATERI[posisi];
  if (!bagian) {
    return (
      <Halaman judul="Bagian tidak ditemukan">
        <Link to="/materi" className="tombol tombol--utama">← Kembali ke daftar materi</Link>
      </Halaman>
    );
  }

  const kartu = bagian.kartu[Math.min(indeks, bagian.kartu.length - 1)];
  const terakhir = indeks === bagian.kartu.length - 1;
  const berikutnya = BAGIAN_MATERI[posisi + 1];

  function selesai() {
    ubah((d) => (d.materiSelesai.includes(bagian.id) ? d : { ...d, materiSelesai: [...d.materiSelesai, bagian.id] }));
    setIndeks(0);
    navigasi(berikutnya ? `/materi/${berikutnya.id}` : '/latihan');
  }

  return (
    <Halaman>
      <div className="materi-kepala">
        <Link to="/materi" className="tombol tombol--teks">← Daftar materi</Link>
        <h1>{bagian.ikon} {bagian.judul}</h1>
        {bagian.indikator && <p className="label-indikator">Literasi: {bagian.indikator}</p>}
        {/* Titik kemajuan: ● sudah dilihat, ○ belum */}
        <div className="titik-progres" aria-label={`Kartu ${indeks + 1} dari ${bagian.kartu.length}`}>
          {bagian.kartu.map((_, i) => (
            <span key={i} className={i <= indeks ? 'aktif' : ''} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={`${bagian.id}-${indeks}`}
          className={`kartu kartu-materi kartu-materi--${kartu.jenis}`}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <p className="kartu-materi__jenis">{JUDUL_JENIS[kartu.jenis]}</p>
          <IsiKartu kartu={kartu} />
        </motion.section>
      </AnimatePresence>

      <div className="navigasi-kartu">
        <button className="tombol tombol--garis" onClick={() => setIndeks(indeks - 1)} disabled={indeks === 0}>
          ← Kembali
        </button>
        {terakhir ? (
          <button className="tombol tombol--utama" onClick={selesai}>
            Selesai {berikutnya ? '→ Bagian berikutnya' : '→ Latihan'}
          </button>
        ) : (
          <button className="tombol tombol--utama" onClick={() => setIndeks(indeks + 1)}>
            Lanjut →
          </button>
        )}
      </div>
    </Halaman>
  );
}

/** Isi kartu sesuai jenisnya. */
function IsiKartu({ kartu }) {
  switch (kartu.jenis) {
    case 'tujuan':
      return (
        <div className="kartu-materi__tujuan">
          <Lumi ekspresi="menyapa" ukuran={90} />
          <p className="teks-besar">{kartu.teks}</p>
        </div>
      );
    case 'konsep':
      return (
        <>
          <h2>{kartu.judul}</h2>
          <p className="teks-pra">{kartu.teks}</p>
          {kartu.ilustrasi && <div className="ilustrasi"><Ilustrasi data={kartu.ilustrasi} /></div>}
        </>
      );
    case 'rumus':
      return (
        <>
          <h2>{kartu.judul}</h2>
          <KotakRumus rumus={kartu.rumus} keterangan={kartu.keterangan} />
        </>
      );
    case 'contoh':
      return (
        <>
          <h2>{kartu.judul}</h2>
          <p className="soal__teks">{kartu.soal}</p>
          {kartu.ilustrasi && <div className="ilustrasi"><Ilustrasi data={kartu.ilustrasi} /></div>}
          <LangkahDemiLangkah langkah={kartu.langkah} />
        </>
      );
    case 'coba':
      return kartu.tipe === 'angka' ? (
        <SoalAngka soal={kartu} diagnosa={(j) => diagnosisSisiMiring(kartu.a, kartu.b, j)} />
      ) : (
        <SoalPilihan soal={kartu} bolehUlang />
      );
    case 'ingat':
      return (
        <div className="kartu-materi__tujuan">
          <Lumi ekspresi="bangga" ukuran={90} />
          <p className="teks-besar">{kartu.teks}</p>
        </div>
      );
    default:
      return null;
  }
}
