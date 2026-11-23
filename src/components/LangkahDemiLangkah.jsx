// src/components/LangkahDemiLangkah.jsx
// Menampilkan langkah penyelesaian SATU PER SATU.
// Siswa sendiri yang menekan "Langkah berikutnya" → siswa memegang tempo belajarnya
// (menjawab temuan wawancara EL03/EL04: penjelasan terlalu cepat).
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function LangkahDemiLangkah({ langkah, judul }) {
  const [terbuka, setTerbuka] = useState(1); // jumlah langkah yang sudah ditampilkan
  const selesai = terbuka >= langkah.length;

  return (
    <div className="langkah">
      {judul && <p className="langkah__judul">{judul}</p>}
      <ol className="langkah__daftar">
        {langkah.slice(0, terbuka).map((isi, i) => {
          const teks = typeof isi === 'string' ? isi : `${isi.judul}: ${isi.isi}`;
          return (
            <motion.li
              key={i}
              className={`langkah__item ${i === terbuka - 1 ? 'langkah__item--baru' : ''}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="langkah__nomor">{i + 1}</span>
              <span>{teks}</span>
            </motion.li>
          );
        })}
      </ol>
      <div className="baris-tombol">
        {!selesai ? (
          <button className="tombol tombol--utama" onClick={() => setTerbuka((n) => n + 1)}>
            Langkah berikutnya ({terbuka}/{langkah.length})
          </button>
        ) : (
          <button className="tombol tombol--garis" onClick={() => setTerbuka(1)}>
            ↺ Ulangi dari awal
          </button>
        )}
      </div>
    </div>
  );
}
