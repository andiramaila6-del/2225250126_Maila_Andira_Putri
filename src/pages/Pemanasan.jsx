// src/pages/Pemanasan.jsx
// Pemanasan bilangan kuadrat & akar kuadrat — prasyarat Tripel Pythagoras.
// Dibuat karena siswa yang diwawancarai mengaku masih sering keliru saat mengkuadratkan (IL03).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Halaman from '../components/Halaman.jsx';
import KotakRumus from '../components/KotakRumus.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import SoalAngka from '../components/SoalAngka.jsx';
import { KUIS_PEMANASAN } from '../data/materi.js';
import { useProgres } from '../state/ProgresContext.jsx';

export default function Pemanasan() {
  const { data, ubah } = useProgres();
  const [n, setN] = useState(4);
  const [nomor, setNomor] = useState(0);
  const [benar, setBenar] = useState(0);
  const [tahap, setTahap] = useState('belajar'); // 'belajar' | 'kuis' | 'selesai'

  // Diagnosis khusus kuadrat: kesalahan paling umum adalah n × 2. "kode" dipakai Panel Bantuan Lumi.
  const diagnosaKuadrat = (soalN) => (jawab) => {
    if (jawab === soalN * soalN) return { benar: true, kode: 'benar', pesan: `Benar! ${soalN}² = ${soalN} × ${soalN} = ${soalN * soalN}.` };
    if (jawab === soalN * 2) return { benar: false, kode: 'kuadratKali2', pesan: `Itu ${soalN} × 2. Kuadrat artinya ${soalN} × ${soalN}.` };
    if (jawab === soalN + soalN) return { benar: false, kode: 'kuadratTambah', pesan: `Itu ${soalN} + ${soalN}. Kuadrat artinya dikali dirinya sendiri.` };
    return { benar: false, kode: 'lainnya', pesan: `Belum tepat. Coba hitung ${soalN} × ${soalN} pelan-pelan.` };
  };

  function soalBerikut() {
    if (nomor + 1 < KUIS_PEMANASAN.length) {
      setNomor(nomor + 1);
    } else {
      setTahap('selesai');
      // Simpan skor terbaik; lencana "Jago Kuadrat" butuh minimal 4 benar
      ubah((d) => ({ ...d, pemanasanSelesai: true, pemanasanSkor: Math.max(d.pemanasanSkor ?? 0, benar) }));
    }
  }

  return (
    <Halaman judul="🔥 Pemanasan: Bilangan Kuadrat" subjudul="Sebelum belajar tripel, pastikan kuadratmu sudah lancar.">
      {tahap === 'belajar' && (
        <>
          <section className="kartu">
            <h2>Apa itu kuadrat?</h2>
            <p>Kuadrat suatu bilangan = bilangan itu <strong>dikali dirinya sendiri</strong>. Bayangkan persegi berisi kotak-kotak kecil.</p>
            <KotakRumus rumus={`${n}² = ${n} × ${n} = ${n * n}`} />

            <div className="grid-kuadrat" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-label={`Persegi ${n} kali ${n} berisi ${n * n} kotak`}>
              {Array.from({ length: n * n }, (_, i) => (
                <span key={i} className="grid-kuadrat__kotak" />
              ))}
            </div>

            <label className="geser">
              <span>Geser untuk mengubah bilangan: <strong>{n}</strong></span>
              <input type="range" min="1" max="12" value={n} onChange={(e) => setN(Number(e.target.value))} />
            </label>
          </section>

          <KartuUmpanBalik jenis="petunjuk" judul="Hati-hati!">
            {n}² itu <strong>{n * n}</strong>, bukan {n} × 2 = {n * 2}.
          </KartuUmpanBalik>

          <section className="kartu">
            <h2>Akar kuadrat (√)</h2>
            <p>Akar kuadrat adalah <strong>kebalikan</strong> dari kuadrat.</p>
            <KotakRumus rumus={`√${n * n} = ${n}`} keterangan={`karena ${n} × ${n} = ${n * n}`} />
          </section>

          <button className="tombol tombol--utama tombol--besar" onClick={() => setTahap('kuis')}>
            Siap! Coba 5 soal cepat →
          </button>
        </>
      )}

      {tahap === 'kuis' && (
        <section className="kartu">
          <p className="teks-lembut">Soal {nomor + 1} dari {KUIS_PEMANASAN.length}</p>
          <SoalAngka
            key={nomor}
            tipeBantuan="kuadrat"
            soal={{
              n: KUIS_PEMANASAN[nomor].n,
              teks: `Berapa ${KUIS_PEMANASAN[nomor].n}²?`,
              kunci: KUIS_PEMANASAN[nomor].kunci,
              petunjuk: `Hitung ${KUIS_PEMANASAN[nomor].n} × ${KUIS_PEMANASAN[nomor].n}.`,
            }}
            diagnosa={diagnosaKuadrat(KUIS_PEMANASAN[nomor].n)}
            onJawab={(b) => b && setBenar((x) => x + 1)}
          />
          <button className="tombol tombol--garis" onClick={soalBerikut}>
            {nomor + 1 < KUIS_PEMANASAN.length ? 'Soal berikutnya →' : 'Selesai'}
          </button>
        </section>
      )}

      {tahap === 'selesai' && (
        <>
          <KartuUmpanBalik jenis={benar >= 4 ? 'benar' : 'salah'} judul={`${benar} dari ${KUIS_PEMANASAN.length} benar pada percobaan pertama`}>
            {benar >= 4
              ? 'Kuadratmu sudah lancar. Kamu dapat lencana 🔥 Jago Kuadrat!'
              : 'Pemanasan selesai. Ulangi sekali lagi agar makin lancar, ya.'}
          </KartuUmpanBalik>
          <div className="baris-tombol">
            <Link to="/materi/1" className="tombol tombol--utama">Lanjut ke Materi →</Link>
            <button className="tombol tombol--garis" onClick={() => { setTahap('belajar'); setNomor(0); setBenar(0); }}>
              ↺ Ulangi pemanasan
            </button>
          </div>
        </>
      )}
      {data.pemanasanSelesai && tahap === 'belajar' && <p className="teks-lembut tengah">✓ Kamu sudah pernah menyelesaikan pemanasan.</p>}
    </Halaman>
  );
}
