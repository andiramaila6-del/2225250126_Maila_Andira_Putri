// src/pages/HasilBelajar.jsx
// Ringkasan progres: jumlah soal, benar/salah, nilai per level, pretest vs posttest,
// lencana, bintang, riwayat, dan pesan motivasi.
import Halaman from '../components/Halaman.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import { useProgres } from '../state/ProgresContext.jsx';
import { LEVEL_LATIHAN } from '../data/soalLatihan.js';
import { BAGIAN_MATERI } from '../data/materi.js';
import { SKOR_MAKS_INSTRUMEN } from '../data/instrumen.js';
import { hitungLencana, hitungNilai, pesanMotivasi, totalBintang } from '../logic/skor.js';

const LABEL_JENIS = { latihan: '✏️', bermain: '🎮', tes: '📝' };

export default function HasilBelajar() {
  const { data, reset } = useProgres();

  // Jumlahkan seluruh catatan latihan (perulangan atas semua level)
  let dikerjakan = 0;
  let benar = 0;
  for (const l of Object.values(data.latihan)) {
    dikerjakan += l.dikerjakan;
    benar += l.benar;
  }
  const salah = dikerjakan - benar;
  const nilaiRata = hitungNilai(benar, dikerjakan);
  const lencana = hitungLencana(data, { jumlahMateri: BAGIAN_MATERI.length });
  const { pretest, posttest } = data.tes;

  function hapus() {
    if (window.confirm('Hapus semua progres di perangkat ini? Tindakan ini tidak bisa dibatalkan.')) reset();
  }

  return (
    <Halaman judul="🏆 Hasil Belajar" subjudul={data.namaPanggilan ? `Progres ${data.namaPanggilan}` : 'Progres belajarmu di perangkat ini'}>
      <section className="statistik">
        <div className="kartu stat"><strong>{dikerjakan}</strong><span>soal dikerjakan</span></div>
        <div className="kartu stat stat--benar"><strong>{benar}</strong><span>benar</span></div>
        <div className="kartu stat stat--salah"><strong>{salah}</strong><span>salah</span></div>
        <div className="kartu stat"><strong>{dikerjakan ? nilaiRata : '–'}</strong><span>nilai latihan</span></div>
      </section>

      {dikerjakan > 0 ? (
        <KartuUmpanBalik jenis={nilaiRata >= 70 ? 'benar' : 'petunjuk'} judul="Pesan dari Lumi">
          {pesanMotivasi(nilaiRata)}
        </KartuUmpanBalik>
      ) : (
        <KartuUmpanBalik jenis="info" judul="Belum ada latihan">Kerjakan latihan dulu, nanti hasilnya muncul di sini.</KartuUmpanBalik>
      )}

      <section className="kartu">
        <h2>Nilai per level latihan</h2>
        <ul className="daftar-baris">
          {LEVEL_LATIHAN.map((l) => {
            const c = data.latihan[l.id];
            return (
              <li key={l.id}>
                <span>{l.judul}</span>
                <span>{c ? <>terbaik <strong>{c.nilaiTerbaik}</strong> · {c.benar}/{c.dikerjakan} benar</> : <span className="teks-lembut">belum</span>}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="kartu">
        <h2>Pretest vs Posttest</h2>
        <ul className="daftar-baris">
          {[['Pretest', pretest], ['Posttest', posttest]].map(([nama, t]) => (
            <li key={nama}>
              <span>{nama}</span>
              <span>
                {t ? (
                  <>
                    jawaban akhir <strong>{t.benarAkhir}/{t.totalAkhir}</strong>
                    {t.skorRubrik != null && <> · penilaian diri {t.skorRubrik}/{SKOR_MAKS_INSTRUMEN}</>}
                  </>
                ) : (
                  <span className="teks-lembut">belum</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        {pretest && posttest && (
          <p className="tengah">
            {posttest.benarAkhir > pretest.benarAkhir
              ? `📈 Naik ${posttest.benarAkhir - pretest.benarAkhir} jawaban benar. Kerja bagus!`
              : posttest.benarAkhir === pretest.benarAkhir
                ? 'Hasilnya sama. Coba ulangi materi yang masih sulit.'
                : 'Hasil posttest lebih rendah. Tidak apa-apa, yuk ulangi materinya.'}
          </p>
        )}
      </section>

      <section className="kartu">
        <h2>Lencana ({lencana.filter((l) => l.diraih).length}/{lencana.length})</h2>
        <div className="grid-lencana">
          {lencana.map((l) => (
            <div key={l.id} className={`lencana ${l.diraih ? 'lencana--diraih' : ''}`} title={l.syarat}>
              <span className="lencana__ikon" aria-hidden="true">{l.diraih ? l.ikon : '🔒'}</span>
              <strong>{l.nama}</strong>
              <span className="teks-lembut kecil">{l.syarat}</span>
            </div>
          ))}
        </div>
        <p className="teks-lembut">Bintang Zona Bermain: <strong>{totalBintang(data)}</strong> / 27 ★</p>
      </section>

      <section className="kartu">
        <h2>Riwayat</h2>
        {data.riwayat.length === 0 ? (
          <p className="teks-lembut">Belum ada riwayat.</p>
        ) : (
          <ul className="daftar-baris">
            {data.riwayat.slice(0, 15).map((r, i) => (
              <li key={i}>
                <span>{LABEL_JENIS[r.jenis]} {r.judul}<br /><small className="teks-lembut">{new Date(r.tanggal).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</small></span>
                <span><strong>{r.benar}/{r.total}</strong></span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <button className="tombol tombol--teks tombol--bahaya" onClick={hapus}>🗑 Hapus semua progres</button>
    </Halaman>
  );
}
