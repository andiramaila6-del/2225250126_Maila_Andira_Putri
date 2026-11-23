// src/components/game/BenarSalah.jsx
// Permainan 1: tebak apakah tiga bilangan ini Tripel Pythagoras.
import { cekTripel } from '../../logic/pythagoras.js';

export default function BenarSalah({ soal, jawaban, onJawab }) {
  const h = cekTripel(...soal.angka);
  const sudah = jawaban !== null;

  return (
    <div className="game">
      <p className="game__tanya">Apakah ini Tripel Pythagoras?</p>
      <div className="game__angka">
        {soal.angka.map((n, i) => <span key={i} className="kartu-angka">{n}</span>)}
      </div>
      <div className="baris-tombol baris-tombol--tengah">
        <button className="tombol tombol--benar tombol--besar" disabled={sudah} onClick={() => onJawab(soal.jawaban === true)}>✓ Tripel</button>
        <button className="tombol tombol--salah tombol--besar" disabled={sudah} onClick={() => onJawab(soal.jawaban === false)}>✗ Bukan</button>
      </div>
      {sudah && (
        <p className="game__penjelasan">
          {h.urut[0]}² + {h.urut[1]}² = {h.jumlah}, dan {h.urut[2]}² = {h.kuadrat[2]} → {h.adalahTripel ? 'sama, jadi TRIPEL ✓' : 'tidak sama, jadi BUKAN tripel ✗'}
        </p>
      )}
    </div>
  );
}
