// src/components/SoalAngka.jsx
// Satu soal isian angka. Jawaban diperiksa oleh fungsi "diagnosa" yang
// mengembalikan { benar, pesan, kode } — pesan menjelaskan JENIS kesalahan siswa.
// Bantuan diberikan oleh Panel Bantuan Lumi (tangga petunjuk; teks petunjuk asli = tingkat 3).
import { useState } from 'react';
import KartuUmpanBalik from './KartuUmpanBalik.jsx';
import Pembahasan from './Pembahasan.jsx';
import PanelBantuan from './lumi/PanelBantuan.jsx';

export default function SoalAngka({ soal, diagnosa, onJawab, bolehUlang = true, tipeBantuan }) {
  const [isian, setIsian] = useState('');
  const [hasil, setHasil] = useState(null); // { benar, pesan, kode }
  const [percobaan, setPercobaan] = useState(0); // berapa kali jawaban diperiksa
  const [sudahDinilai, setSudahDinilai] = useState(false);
  const [lihatPembahasan, setLihatPembahasan] = useState(false);

  function periksa(e) {
    e.preventDefault();
    const angka = Number(isian.replace(',', '.'));
    if (isian.trim() === '' || Number.isNaN(angka)) {
      setHasil({ benar: false, pesan: 'Tulis jawabanmu dalam bentuk angka, ya.', kosong: true });
      return;
    }
    const h = diagnosa(angka);
    setHasil(h);
    setPercobaan((p) => p + 1);
    if (!sudahDinilai) {
      setSudahDinilai(true);
      onJawab?.(h.benar);
    }
  }

  const selesai = hasil && !hasil.kosong && (hasil.benar || !bolehUlang);

  return (
    <div className="soal">
      <p className="soal__teks">{soal.teks}</p>

      <form className="isian" onSubmit={periksa}>
        <input
          className="isian__kotak"
          type="text"
          inputMode="decimal"
          value={isian}
          onChange={(e) => {
            setIsian(e.target.value);
            if (hasil && !hasil.benar) setHasil(null);
          }}
          placeholder="Jawabanmu"
          aria-label="Jawaban"
          disabled={Boolean(selesai)}
        />
        {soal.satuan && <span className="isian__satuan">{soal.satuan}</span>}
        <button className="tombol tombol--utama" type="submit" disabled={Boolean(selesai)}>
          Periksa
        </button>
      </form>

      {hasil && (
        <KartuUmpanBalik jenis={hasil.benar ? 'benar' : hasil.kosong ? 'petunjuk' : 'salah'} judul={hasil.kosong ? '' : undefined}>
          <p>{hasil.pesan}</p>
          {!hasil.benar && !hasil.kosong && bolehUlang && <p className="teks-lembut">Perbaiki jawabanmu di kotak di atas, lalu periksa lagi.</p>}
          {!hasil.benar && !hasil.kosong && !bolehUlang && <p>Jawaban yang tepat: <strong>{soal.kunci}</strong></p>}
        </KartuUmpanBalik>
      )}

      <PanelBantuan
        soal={soal}
        tipe={tipeBantuan}
        aktif={!selesai}
        status={{ dijawab: Boolean(hasil && !hasil.kosong), benar: Boolean(hasil?.benar), kode: hasil?.kode, percobaan }}
      />

      {hasil && !hasil.kosong && soal.pembahasan && (
        lihatPembahasan ? (
          <Pembahasan isi={soal.pembahasan} />
        ) : (
          <button className="tombol tombol--teks" onClick={() => setLihatPembahasan(true)}>
            📖 Lihat pembahasan
          </button>
        )
      )}
    </div>
  );
}
