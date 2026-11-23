// src/components/game/PemburuTripel.jsx
// Permainan 3: pilih tiga kartu angka yang membentuk Tripel Pythagoras.
import { useState } from 'react';
import { cekTripel } from '../../logic/pythagoras.js';

export default function PemburuTripel({ soal, jawaban, onJawab }) {
  const [dipilih, setDipilih] = useState([]); // indeks kartu yang dipilih
  const sudah = jawaban !== null;

  function tekan(i) {
    if (sudah) return;
    setDipilih((d) => (d.includes(i) ? d.filter((x) => x !== i) : d.length < 3 ? [...d, i] : d));
  }

  function periksa() {
    const angka = dipilih.map((i) => soal.papan[i]);
    onJawab(cekTripel(...angka).adalahTripel);
  }

  const angkaDipilih = dipilih.map((i) => soal.papan[i]);
  const cek = angkaDipilih.length === 3 ? cekTripel(...angkaDipilih) : null;

  return (
    <div className="game">
      <p className="game__tanya">Pilih 3 kartu yang membentuk Tripel Pythagoras</p>
      <div className="papan">
        {soal.papan.map((n, i) => {
          const bagianTripel = sudah && soal.tripel.includes(n);
          return (
            <button
              key={i}
              className={`kartu-angka kartu-angka--tombol ${dipilih.includes(i) ? 'kartu-angka--dipilih' : ''} ${bagianTripel ? 'kartu-angka--benar' : ''}`}
              onClick={() => tekan(i)}
              aria-pressed={dipilih.includes(i)}
              disabled={sudah}
            >
              {n}
            </button>
          );
        })}
      </div>
      {!sudah && (
        <button className="tombol tombol--utama" disabled={dipilih.length !== 3} onClick={periksa}>
          Periksa ({dipilih.length}/3)
        </button>
      )}
      {sudah && cek && (
        <p className="game__penjelasan">
          Pilihanmu: {cek.urut.join(', ')} → {cek.urut[0]}² + {cek.urut[1]}² = {cek.jumlah}, {cek.urut[2]}² = {cek.kuadrat[2]}.
          {!jawaban && ` Tripel yang benar: ${soal.tripel.join(', ')}.`}
        </p>
      )}
    </div>
  );
}
