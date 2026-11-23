// src/pages/Eksplorasi.jsx
// LAB TRIPEL: siswa memasukkan tiga bilangan sendiri, lalu sistem memeriksa
// apakah ketiganya Tripel Pythagoras dan menampilkan prosesnya langkah demi langkah.
import { useState } from 'react';
import Halaman from '../components/Halaman.jsx';
import SegitigaSiku from '../components/SegitigaSiku.jsx';
import LangkahDemiLangkah from '../components/LangkahDemiLangkah.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import { cekTripel, validasiInput } from '../logic/pythagoras.js';
import { useProgres } from '../state/ProgresContext.jsx';

const CONTOH = [
  [3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29], [9, 40, 41], [4, 5, 6],
];

export default function Eksplorasi() {
  const { ubah } = useProgres();
  const [isian, setIsian] = useState(['', '', '']);
  const [galat, setGalat] = useState(['', '', '']);
  const [hasil, setHasil] = useState(null);
  const [persegi, setPersegi] = useState(false);
  const [kunciHasil, setKunciHasil] = useState(0); // untuk mengulang animasi langkah

  function periksa(nilaiIsian = isian) {
    // 1) Validasi setiap kotak
    const cek = nilaiIsian.map(validasiInput);
    setGalat(cek.map((c) => c.pesan));
    if (cek.some((c) => !c.valid)) {
      setHasil(null);
      return;
    }
    // 2) Jalankan algoritma pemeriksaan tripel
    setHasil(cekTripel(...cek.map((c) => c.nilai)));
    setKunciHasil((k) => k + 1);
    ubah((d) => ({ ...d, jumlahEksplorasi: d.jumlahEksplorasi + 1 }));
  }

  function pakaiContoh(angka) {
    const baru = angka.map(String);
    setIsian(baru);
    periksa(baru);
  }

  const [a, b, c] = hasil?.urut ?? [3, 4, 5];
  const sisiMiringAsli = Math.sqrt(a * a + b * b);

  return (
    <Halaman judul="🔬 Lab Tripel" subjudul="Masukkan tiga bilangan bulat positif, urutannya bebas.">
      <form
        className="kartu lab-form"
        onSubmit={(e) => {
          e.preventDefault();
          periksa();
        }}
      >
        <div className="lab-isian">
          {['Bilangan 1', 'Bilangan 2', 'Bilangan 3'].map((label, i) => (
            <label key={label} className="lab-isian__kotak">
              <span>{label}</span>
              <input
                className="isian__kotak"
                inputMode="numeric"
                value={isian[i]}
                onChange={(e) => {
                  const baru = [...isian];
                  baru[i] = e.target.value;
                  setIsian(baru);
                }}
                aria-invalid={Boolean(galat[i])}
              />
              {galat[i] && <small className="galat">{galat[i]}</small>}
            </label>
          ))}
        </div>
        <button className="tombol tombol--utama tombol--penuh" type="submit">Periksa</button>

        <p className="teks-lembut kecil">Atau coba contoh:</p>
        <div className="chip-baris">
          {CONTOH.map((t) => (
            <button type="button" key={t.join()} className="chip" onClick={() => pakaiContoh(t)}>
              {t.join(', ')}
            </button>
          ))}
        </div>
      </form>

      {hasil && (
        <>
          <section className="kartu" key={kunciHasil}>
            <h2>Proses pemeriksaan</h2>
            <LangkahDemiLangkah langkah={hasil.langkah} />
          </section>

          <KartuUmpanBalik jenis={hasil.adalahTripel ? 'benar' : 'salah'} judul={hasil.adalahTripel ? 'Tripel Pythagoras!' : 'Bukan Tripel Pythagoras'}>
            {hasil.adalahTripel ? (
              <p>{a}² + {b}² = {c}², dan ketiganya bilangan bulat positif.</p>
            ) : (
              <>
                <p>{a}² + {b}² = {hasil.jumlah}, sedangkan {c}² = {hasil.kuadrat[2]}.</p>
                {hasil.cSeharusnya !== null ? (
                  <p>Agar menjadi tripel, bilangan terbesar seharusnya <strong>{hasil.cSeharusnya}</strong> ({a}, {b}, {hasil.cSeharusnya}).</p>
                ) : (
                  <p>√{hasil.jumlah} ≈ {sisiMiringAsli.toFixed(2)} bukan bilangan bulat, jadi {a} dan {b} tidak punya pasangan c yang bulat.</p>
                )}
              </>
            )}
          </KartuUmpanBalik>

          <section className="kartu">
            <div className="baris-antara">
              <h2>Gambar segitiganya</h2>
              <label className="saklar">
                <input type="checkbox" checked={persegi} onChange={(e) => setPersegi(e.target.checked)} />
                <span>Tampilkan persegi</span>
              </label>
            </div>
            <SegitigaSiku a={a} b={b} tampilkanPersegi={persegi} />
            <p className="teks-lembut kecil tengah">
              Sisi siku-siku {a} dan {b}. Sisi miringnya {Number.isInteger(sisiMiringAsli) ? sisiMiringAsli : `≈ ${sisiMiringAsli.toFixed(2)}`}
              {!hasil.adalahTripel && `, bukan ${c}`}.
            </p>
            {persegi && (
              <p className="tengah">
                <span className="warna-a">{a * a}</span> + <span className="warna-b">{b * b}</span> = <span className="warna-c">{a * a + b * b}</span>
              </p>
            )}
          </section>
        </>
      )}
    </Halaman>
  );
}
