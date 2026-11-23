// src/components/game/MisiSisiMiring.jsx
// Permainan 2: dua sisi siku-siku diketahui, pilih sisi miring yang tepat.
// Pilihan pengecoh dibuat dari kesalahan umum (mis. a + b atau a² + b²).
import { useState } from 'react';
import SegitigaSiku from '../SegitigaSiku.jsx';

export default function MisiSisiMiring({ soal, jawaban, onJawab }) {
  const [dipilih, setDipilih] = useState(null);
  const sudah = jawaban !== null;
  const { a, b, kunci } = soal;

  return (
    <div className="game">
      <p className="game__tanya">Berapa panjang sisi miringnya?</p>
      <div className="game__gambar">
        <SegitigaSiku a={a} b={b} label={[String(a), String(b), '?']} tinggiMaks={170} />
      </div>
      <div className="opsi opsi--grid">
        {soal.opsi.map((o) => {
          let kelas = '';
          if (sudah && o === kunci) kelas = 'opsi__tombol--benar';
          else if (sudah && o === dipilih) kelas = 'opsi__tombol--salah';
          return (
            <button key={o} className={`opsi__tombol ${kelas}`} disabled={sudah} onClick={() => { setDipilih(o); onJawab(o === kunci); }}>
              {o}
            </button>
          );
        })}
      </div>
      {sudah && (
        <p className="game__penjelasan">
          c² = {a}² + {b}² = {a * a} + {b * b} = {a * a + b * b}, jadi c = √{a * a + b * b} = {kunci}.
          {dipilih === a + b && ' (Ingat: jangan langsung menjumlahkan sisinya!)'}
          {dipilih === a * a + b * b && ' (Itu masih c². Jangan lupa diakarkan!)'}
        </p>
      )}
    </div>
  );
}
