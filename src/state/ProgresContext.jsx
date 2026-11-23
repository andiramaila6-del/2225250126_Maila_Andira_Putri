// src/state/ProgresContext.jsx
// "Context" React: tempat menyimpan progres belajar agar bisa dipakai di semua halaman
// tanpa harus mengoper data dari satu komponen ke komponen lain.
//
// Cara pakai di halaman mana pun:
//   const { data, ubah } = useProgres();
//   ubah((lama) => ({ ...lama, jumlahEksplorasi: lama.jumlahEksplorasi + 1 }));

import { createContext, useCallback, useContext, useState } from 'react';
import { muatData, simpanData, hapusData } from '../logic/penyimpanan.js';

const ProgresContext = createContext(null);

export function ProgresProvider({ children }) {
  // Data dimuat sekali dari localStorage saat aplikasi dibuka
  const [data, setData] = useState(muatData);

  // ubah(fn): hitung data baru dari data lama, lalu langsung simpan ke perangkat
  const ubah = useCallback((fn) => {
    setData((lama) => {
      const baru = fn(lama);
      simpanData(baru);
      return baru;
    });
  }, []);

  const reset = useCallback(() => setData(hapusData()), []);

  return <ProgresContext.Provider value={{ data, ubah, reset }}>{children}</ProgresContext.Provider>;
}

export function useProgres() {
  const nilai = useContext(ProgresContext);
  if (!nilai) throw new Error('useProgres harus dipakai di dalam <ProgresProvider>');
  return nilai;
}
