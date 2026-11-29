// src/components/lumi/PanelBantuan.jsx
// PANEL BANTUAN LUMI — pengganti tombol "💡 Butuh petunjuk?".
// Siswa MEMINTA bantuan sendiri, sedikit demi sedikit (tangga bantuan, format "cake" RMT).
// Semua teks berasal dari tutor berbasis aturan (src/logic/tutor.js):
// bekerja offline, tidak memakai AI, dan TIDAK memakai kuota harian.
//
// Props:
//   soal   : objek soal (teks, kunci, petunjuk, a, b, n, ...)
//   tipe   : templat bantuan ('sisiMiring' | 'jumlahKuadrat' | 'kuadrat' | 'pilihan' | 'cerita' | 'umum')
//   status : { dijawab, benar, kode, percobaan } — keadaan jawaban siswa saat ini
//   aktif  : false bila soal sudah selesai (tombol bantuan disembunyikan)
import { useState } from 'react';
import Lumi from '../Lumi.jsx';
import { petunjuk, tingkatBerikut, tingkatAwal, penjelasanKesalahan, refleksi, TINGKAT_MAKS } from '../../logic/tutor.js';

export default function PanelBantuan({ soal, tipe, status = {}, aktif = true }) {
  const [tingkat, setTingkat] = useState(null); // null = belum minta bantuan
  const [riwayat, setRiwayat] = useState([]); // gelembung bantuan yang sudah muncul
  const [dijelaskan, setDijelaskan] = useState(null); // percobaan ke berapa yang sudah dijelaskan

  const salah = status.dijawab && !status.benar;

  function tampilkan(t, awalan) {
    const p = petunjuk(soal, tipe, t);
    setTingkat(p.tingkat);
    setRiwayat((r) => [
      ...r,
      ...(awalan ? [{ id: r.length, judul: 'Kenapa belum tepat?', teks: awalan }] : []),
      { id: r.length + (awalan ? 1 : 0), judul: `Tingkat ${p.tingkat + 1} · ${p.nama}`, teks: p.teks },
    ]);
  }

  // "Kenapa jawabanku salah?" → jelaskan jenis kesalahan, lalu lompat ke tingkat yang sesuai
  function jelaskanKesalahan() {
    const awal = tingkatAwal(status.kode);
    const t = tingkat === null || tingkat < awal ? awal : tingkatBerikut(tingkat);
    setDijelaskan(status.percobaan ?? 0);
    tampilkan(t, penjelasanKesalahan(status.kode));
  }

  const bolehLanjut = tingkat === null || tingkat < TINGKAT_MAKS;
  const bolehJelaskan = salah && dijelaskan !== (status.percobaan ?? 0);

  return (
    <div className="panel-bantuan">
      {riwayat.length > 0 && (
        <div className="panel-bantuan__riwayat" aria-live="polite">
          {riwayat.map((g) => (
            <div key={g.id} className="gelembung-lumi">
              <Lumi ekspresi="berpikir" ukuran={36} className="lumi--diam" />
              <div>
                <p className="gelembung-lumi__judul">{g.judul}</p>
                <p className="gelembung-lumi__teks">{g.teks}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {status.benar && (
        <div className="gelembung-lumi gelembung-lumi--refleksi" role="status">
          <Lumi ekspresi="bangga" ukuran={36} className="lumi--diam" />
          <div>
            <p className="gelembung-lumi__judul">Pertanyaan refleksi</p>
            <p className="gelembung-lumi__teks">{refleksi(riwayat.length)}</p>
          </div>
        </div>
      )}

      {aktif && !status.benar && (
        <div className="panel-bantuan__tombol">
          {tingkat === null ? (
            <button type="button" className="tombol tombol--teks" onClick={() => tampilkan(0)}>
              🤔 Aku bingung mulai dari mana
            </button>
          ) : (
            bolehLanjut && (
              <button type="button" className="tombol tombol--teks" onClick={() => tampilkan(tingkatBerikut(tingkat))}>
                ➡️ Bantu langkah berikutnya
              </button>
            )
          )}
          {bolehJelaskan && (
            <button type="button" className="tombol tombol--teks" onClick={jelaskanKesalahan}>
              ❓ Kenapa jawabanku salah?
            </button>
          )}
        </div>
      )}
    </div>
  );
}
