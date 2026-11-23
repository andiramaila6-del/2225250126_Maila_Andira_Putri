// src/pages/Materi.jsx
// Daftar bagian materi, berurutan dari pemanasan sampai rangkuman.
import { Link } from 'react-router-dom';
import Halaman from '../components/Halaman.jsx';
import { BAGIAN_MATERI } from '../data/materi.js';
import { useProgres } from '../state/ProgresContext.jsx';

export default function Materi() {
  const { data } = useProgres();

  return (
    <Halaman judul="📘 Materi" subjudul="Kerjakan berurutan dari atas. Setiap bagian hanya beberapa kartu pendek.">
      <ol className="daftar-materi">
        <li>
          <Link to="/pemanasan" className="item-materi">
            <span className="item-materi__ikon">🔥</span>
            <span className="item-materi__isi">
              <strong>0. Pemanasan: Bilangan Kuadrat</strong>
              <span className="teks-lembut">Kuadrat & akar kuadrat, bekal sebelum mulai.</span>
            </span>
            {data.pemanasanSelesai && <span className="lencana-kecil" aria-label="selesai">✓</span>}
          </Link>
        </li>
        {BAGIAN_MATERI.map((b) => {
          const selesai = data.materiSelesai.includes(b.id);
          return (
            <li key={b.id}>
              <Link to={`/materi/${b.id}`} className="item-materi">
                <span className="item-materi__ikon">{b.ikon}</span>
                <span className="item-materi__isi">
                  <strong>{b.id}. {b.judul}</strong>
                  <span className="teks-lembut">{b.ringkas}</span>
                </span>
                {selesai && <span className="lencana-kecil" aria-label="selesai">✓</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </Halaman>
  );
}
