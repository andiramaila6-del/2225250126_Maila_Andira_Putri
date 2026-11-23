// src/pages/Beranda.jsx
// Halaman utama: sapaan Lumi, tombol Mulai Belajar, dan menu fitur.
import { Link, useNavigate } from 'react-router-dom';
import Halaman from '../components/Halaman.jsx';
import Lumi from '../components/Lumi.jsx';
import { useProgres } from '../state/ProgresContext.jsx';
import { BAGIAN_MATERI } from '../data/materi.js';
import { hitungLencana } from '../logic/skor.js';

const FITUR = [
  { ke: '/pemanasan', ikon: '🔥', judul: 'Pemanasan', teks: 'Bilangan kuadrat', warna: 'kuning' },
  { ke: '/materi', ikon: '📘', judul: 'Materi', teks: 'Belajar bertahap', warna: 'biru' },
  { ke: '/eksplorasi', ikon: '🔬', judul: 'Lab Tripel', teks: 'Coba angkamu sendiri', warna: 'mint' },
  { ke: '/latihan', ikon: '✏️', judul: 'Latihan', teks: 'Mudah → sulit', warna: 'lavender' },
  { ke: '/bermain', ikon: '🎮', judul: 'Zona Bermain', teks: '3 permainan seru', warna: 'peach' },
  { ke: '/tes', ikon: '📝', judul: 'Pretest & Posttest', teks: 'Ukur kemampuanmu', warna: 'biru' },
];

export default function Beranda() {
  const { data, ubah } = useProgres();
  const navigasi = useNavigate();
  const nama = data.namaPanggilan;
  const jumlahLencana = hitungLencana(data, { jumlahMateri: BAGIAN_MATERI.length }).filter((l) => l.diraih).length;
  const persenMateri = Math.round((data.materiSelesai.length / BAGIAN_MATERI.length) * 100);

  // Tombol Mulai Belajar: arahkan ke langkah berikutnya yang paling masuk akal
  function mulai() {
    if (!data.pemanasanSelesai) return navigasi('/pemanasan');
    const berikut = BAGIAN_MATERI.find((b) => !data.materiSelesai.includes(b.id));
    navigasi(berikut ? `/materi/${berikut.id}` : '/latihan');
  }

  return (
    <Halaman>
      <section className="pahlawan">
        <div className="pahlawan__dekor" aria-hidden="true">
          <span>△</span><span>²</span><span>★</span><span>□</span><span>√</span>
        </div>
        <Lumi ekspresi="menyapa" ukuran={150} melayang />
        <div className="pahlawan__teks">
          <p className="pahlawan__sapa">Hai{nama ? `, ${nama}` : ''}! Aku Lumi 👋</p>
          <h1 className="pahlawan__judul">
            Pytha<span>Pals</span>
          </h1>
          <p className="pahlawan__tagline">Petualangan Seru Mengenal Tripel Pythagoras!</p>
          <p className="teks-lembut">Belajar pelan-pelan, langkah demi langkah. Kamu yang atur temponya.</p>
          <button className="tombol tombol--utama tombol--besar" onClick={mulai}>
            {data.materiSelesai.length || data.pemanasanSelesai ? 'Lanjut Belajar →' : 'Mulai Belajar →'}
          </button>
        </div>
      </section>

      {!nama && (
        <form
          className="kartu kartu--tipis nama-panggilan"
          onSubmit={(e) => {
            e.preventDefault();
            const isi = new FormData(e.currentTarget).get('nama')?.toString().trim().slice(0, 20);
            if (isi) ubah((d) => ({ ...d, namaPanggilan: isi }));
          }}
        >
          <label htmlFor="nama">Lumi boleh tahu nama panggilanmu? <span className="teks-lembut">(opsional, hanya disimpan di HP ini)</span></label>
          <div className="isian">
            <input id="nama" name="nama" className="isian__kotak" maxLength={20} placeholder="mis. Raka" />
            <button className="tombol tombol--garis" type="submit">Simpan</button>
          </div>
        </form>
      )}

      <section className="progres-ringkas kartu kartu--tipis" aria-label="Ringkasan progres">
        <div>
          <strong>{persenMateri}%</strong>
          <span className="teks-lembut">materi</span>
        </div>
        <div>
          <strong>{data.riwayat.length}</strong>
          <span className="teks-lembut">sesi latihan</span>
        </div>
        <div>
          <strong>{jumlahLencana}</strong>
          <span className="teks-lembut">lencana</span>
        </div>
        <Link to="/hasil" className="tombol tombol--teks">Lihat →</Link>
      </section>

      <section className="grid-fitur" aria-label="Menu fitur">
        {FITUR.map((f) => (
          <Link key={f.ke} to={f.ke} className={`kartu-fitur kartu-fitur--${f.warna}`}>
            <span className="kartu-fitur__ikon" aria-hidden="true">{f.ikon}</span>
            <span className="kartu-fitur__judul">{f.judul}</span>
            <span className="kartu-fitur__teks">{f.teks}</span>
          </Link>
        ))}
      </section>
    </Halaman>
  );
}
