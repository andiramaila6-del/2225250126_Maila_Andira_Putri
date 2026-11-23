// src/components/Halaman.jsx
// Pembungkus setiap halaman: judul + animasi masuk yang halus.
import { motion } from 'framer-motion';

export default function Halaman({ judul, subjudul, children }) {
  return (
    <motion.main
      className="halaman"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {judul && (
        <header className="halaman__kepala">
          <h1>{judul}</h1>
          {subjudul && <p className="teks-lembut">{subjudul}</p>}
        </header>
      )}
      {children}
    </motion.main>
  );
}
