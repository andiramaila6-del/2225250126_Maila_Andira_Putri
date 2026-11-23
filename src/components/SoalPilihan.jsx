// src/components/SoalPilihan.jsx
// Satu soal pilihan ganda + petunjuk + umpan balik + pembahasan.
// onJawab(benar) dipanggil SEKALI, saat siswa pertama kali menjawab (untuk skor).
import { useState } from 'react';
import KartuUmpanBalik from './KartuUmpanBalik.jsx';
import Pembahasan from './Pembahasan.jsx';

export default function SoalPilihan({ soal, onJawab, bolehUlang = false }) {
  const [pilihan, setPilihan] = useState(null);
  const [lihatPetunjuk, setLihatPetunjuk] = useState(false);
  const [sudahDinilai, setSudahDinilai] = useState(false);

  const sudahMenjawab = pilihan !== null;
  const benar = pilihan === soal.kunci;

  function pilih(opsi) {
    if (sudahMenjawab) return;
    setPilihan(opsi);
    if (!sudahDinilai) {
      setSudahDinilai(true);
      onJawab?.(opsi === soal.kunci);
    }
  }

  return (
    <div className="soal">
      <p className="soal__teks">{soal.teks}</p>

      <div className="opsi" role="group" aria-label="Pilihan jawaban">
        {soal.opsi.map((opsi) => {
          let status = '';
          if (sudahMenjawab && opsi === soal.kunci) status = 'opsi__tombol--benar';
          else if (sudahMenjawab && opsi === pilihan) status = 'opsi__tombol--salah';
          return (
            <button key={opsi} className={`opsi__tombol ${status}`} onClick={() => pilih(opsi)} disabled={sudahMenjawab}>
              {opsi}
            </button>
          );
        })}
      </div>

      {!sudahMenjawab && soal.petunjuk && !lihatPetunjuk && (
        <button className="tombol tombol--teks" onClick={() => setLihatPetunjuk(true)}>
          💡 Butuh petunjuk?
        </button>
      )}
      {!sudahMenjawab && lihatPetunjuk && <KartuUmpanBalik jenis="petunjuk">{soal.petunjuk}</KartuUmpanBalik>}

      {sudahMenjawab && (
        <KartuUmpanBalik jenis={benar ? 'benar' : 'salah'}>
          {!benar && <p>Jawaban yang tepat: <strong>{soal.kunci}</strong>.</p>}
          {soal.pembahasan && <Pembahasan isi={soal.pembahasan} />}
        </KartuUmpanBalik>
      )}

      {sudahMenjawab && !benar && bolehUlang && (
        <button className="tombol tombol--garis" onClick={() => setPilihan(null)}>
          ↺ Coba lagi
        </button>
      )}
    </div>
  );
}
