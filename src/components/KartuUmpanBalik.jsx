// src/components/KartuUmpanBalik.jsx
// Kotak umpan balik bersama Lumi.
//   jenis = 'benar'    → hijau mint, Lumi bangga
//   jenis = 'salah'    → merah lembut, Lumi memberi semangat (tidak pernah marah)
//   jenis = 'petunjuk' → kuning, Lumi berpikir
import { motion } from 'framer-motion';
import Lumi from './Lumi.jsx';

const PENGATURAN = {
  benar: { ekspresi: 'bangga', ikon: '✓', judul: 'Benar!' },
  salah: { ekspresi: 'semangat', ikon: '✗', judul: 'Belum tepat, yuk cek lagi' },
  petunjuk: { ekspresi: 'berpikir', ikon: '💡', judul: 'Petunjuk dari Lumi' },
  info: { ekspresi: 'menyapa', ikon: 'ℹ', judul: '' },
};

export default function KartuUmpanBalik({ jenis = 'info', judul, children }) {
  const p = PENGATURAN[jenis];
  // Animasi: "pop" kecil saat benar, goyang kecil saat salah
  const animasi =
    jenis === 'benar' ? { scale: [0.96, 1.03, 1] } : jenis === 'salah' ? { x: [0, -6, 6, -4, 0] } : { opacity: [0, 1] };

  return (
    <motion.div className={`umpan-balik umpan-balik--${jenis}`} animate={animasi} transition={{ duration: 0.35 }} role="status">
      <Lumi ekspresi={p.ekspresi} ukuran={64} />
      <div className="umpan-balik__isi">
        {(judul ?? p.judul) && (
          <p className="umpan-balik__judul">
            <span aria-hidden="true">{p.ikon}</span> {judul ?? p.judul}
          </p>
        )}
        <div>{children}</div>
      </div>
    </motion.div>
  );
}
