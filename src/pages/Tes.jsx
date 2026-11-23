// src/pages/Tes.jsx
// PRETEST & POSTTEST memakai instrumen asli milik pemilik proyek (src/data/instrumen.js).
// - Jawaban akhir dicek otomatis.
// - Uraian TIDAK dinilai otomatis. Pada posttest, siswa menilai diri dengan rubrik.
//   Skor itu diberi label "penilaian diri", bukan nilai guru.
// - Kunci & rubrik baru terlihat setelah POSTTEST, agar pretest tidak membocorkan jawaban.
// - Jawaban bisa diunduh sebagai file .txt untuk diserahkan ke guru.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Halaman from '../components/Halaman.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import IsianJawabanAkhir from '../components/IsianJawabanAkhir.jsx';
import { INSTRUMEN, SKOR_MAKS_INSTRUMEN } from '../data/instrumen.js';
import { periksaJawabanAkhir, hitungNilai } from '../logic/skor.js';
import { tambahRiwayat } from '../logic/penyimpanan.js';
import { useProgres } from '../state/ProgresContext.jsx';

const NAMA = { pretest: 'Pretest', posttest: 'Posttest' };
const TOTAL_KOLOM = INSTRUMEN.reduce((t, s) => t + s.jawabanAkhir.length, 0);

export default function Tes() {
  const { data } = useProgres();
  const [jenis, setJenis] = useState(null);
  const [mode, setMode] = useState('kerjakan'); // 'kerjakan' | 'lihat'

  if (jenis) {
    return mode === 'lihat' ? (
      <HasilTes jenis={jenis} onKeluar={() => setJenis(null)} />
    ) : (
      <KerjakanTes jenis={jenis} onSelesai={() => setMode('lihat')} onKeluar={() => setJenis(null)} />
    );
  }

  return (
    <Halaman judul="📝 Pretest & Posttest" subjudul="Mengukur literasi matematika sebelum dan sesudah belajar.">
      <KartuUmpanBalik jenis="info" judul="Cara mengerjakan">
        <ul className="daftar-rapat">
          <li><strong>Pretest</strong> dikerjakan sebelum belajar materi, <strong>posttest</strong> setelahnya.</li>
          <li>Kerjakan sendiri tanpa petunjuk. Tidak apa-apa jika belum bisa, ini untuk melihat perkembanganmu.</li>
          <li>Tulis cara pengerjaan di kotak uraian, lalu isi jawaban akhir.</li>
        </ul>
      </KartuUmpanBalik>

      <div className="daftar-level">
        {['pretest', 'posttest'].map((j) => {
          const catatan = data.tes[j];
          return (
            <div key={j} className="kartu item-level">
              <span className="item-level__judul">{NAMA[j]}</span>
              <span className="teks-lembut">4 soal uraian · ±30 menit</span>
              {catatan && (
                <span className="item-level__nilai">
                  Dikerjakan {new Date(catatan.tanggal).toLocaleDateString('id-ID')} · jawaban akhir benar {catatan.benarAkhir}/{catatan.totalAkhir}
                </span>
              )}
              <div className="baris-tombol">
                <button className="tombol tombol--utama" onClick={() => { setMode('kerjakan'); setJenis(j); }}>
                  {catatan ? 'Kerjakan ulang' : 'Mulai'}
                </button>
                {catatan && (
                  <button className="tombol tombol--garis" onClick={() => { setMode('lihat'); setJenis(j); }}>
                    Lihat hasil
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Halaman>
  );
}

function KerjakanTes({ jenis, onSelesai, onKeluar }) {
  const { ubah } = useProgres();
  const [nomor, setNomor] = useState(0);
  const [uraian, setUraian] = useState({});   // { idSoal: teks }
  const [isian, setIsian] = useState({});     // { idSoal: { idKolom: nilai } }
  const soal = INSTRUMEN[nomor];
  const terakhir = nomor === INSTRUMEN.length - 1;

  function kumpulkan() {
    const kosong = INSTRUMEN.some((s) => s.jawabanAkhir.some((k) => String(isian[s.id]?.[k.id] ?? '').trim() === ''));
    if (kosong && !window.confirm('Masih ada jawaban akhir yang kosong. Tetap kumpulkan?')) return;

    // Periksa semua jawaban akhir
    const status = {};
    let benarAkhir = 0;
    for (const s of INSTRUMEN) {
      status[s.id] = periksaJawabanAkhir(s.jawabanAkhir, isian[s.id] ?? {});
      benarAkhir += Object.values(status[s.id]).filter(Boolean).length;
    }

    const catatan = { tanggal: new Date().toISOString(), uraian, isian, status, benarAkhir, totalAkhir: TOTAL_KOLOM, skorRubrik: null };
    ubah((d) =>
      tambahRiwayat(
        { ...d, tes: { ...d.tes, [jenis]: catatan } },
        { jenis: 'tes', judul: NAMA[jenis], benar: benarAkhir, total: TOTAL_KOLOM, nilai: hitungNilai(benarAkhir, TOTAL_KOLOM) },
      ),
    );
    onSelesai();
  }

  return (
    <Halaman>
      <div className="materi-kepala">
        <button className="tombol tombol--teks" onClick={() => window.confirm('Keluar? Jawaban yang belum dikumpulkan akan hilang.') && onKeluar()}>
          ← Keluar
        </button>
        <h1>{NAMA[jenis]} · Soal {nomor + 1} dari {INSTRUMEN.length}</h1>
        <div className="titik-progres">
          {INSTRUMEN.map((s, i) => <span key={s.id} className={i <= nomor ? 'aktif' : ''} />)}
        </div>
      </div>

      <section className="kartu soal">
        <h2>{soal.judul}</h2>
        {soal.soal.map((p, i) => <p key={i} className="soal__teks">{p}</p>)}

        <label className="kerangka__baris">
          <span>Uraian jawaban (tuliskan cara pengerjaanmu)</span>
          <textarea
            rows={7}
            value={uraian[soal.id] ?? ''}
            onChange={(e) => setUraian({ ...uraian, [soal.id]: e.target.value })}
            placeholder="Diketahui: …&#10;Ditanya: …&#10;Jawab: …&#10;Jadi, …"
          />
        </label>

        <h3>Jawaban akhir</h3>
        <IsianJawabanAkhir
          kolom={soal.jawabanAkhir}
          isian={isian[soal.id] ?? {}}
          onUbah={(id, v) => setIsian({ ...isian, [soal.id]: { ...(isian[soal.id] ?? {}), [id]: v } })}
        />
      </section>

      <div className="navigasi-kartu">
        <button className="tombol tombol--garis" onClick={() => setNomor(nomor - 1)} disabled={nomor === 0}>← Sebelumnya</button>
        {terakhir ? (
          <button className="tombol tombol--utama" onClick={kumpulkan}>Kumpulkan ✓</button>
        ) : (
          <button className="tombol tombol--utama" onClick={() => setNomor(nomor + 1)}>Berikutnya →</button>
        )}
      </div>
    </Halaman>
  );
}

function HasilTes({ jenis, onKeluar }) {
  const { data, ubah } = useProgres();
  const catatan = data.tes[jenis];
  // Centang rubrik penilaian diri: { 'idSoal-tahap': true }
  const [centang, setCentang] = useState(catatan?.centangRubrik ?? {});
  if (!catatan) return null;

  const tampilkanKunci = jenis === 'posttest';
  const skorDiri = INSTRUMEN.reduce(
    (t, s) => t + s.rubrik.reduce((u, r) => u + (centang[`${s.id}-${r.tahap}`] ? r.skor : 0), 0),
    0,
  );

  function simpanPenilaianDiri() {
    ubah((d) => ({ ...d, tes: { ...d.tes, [jenis]: { ...d.tes[jenis], centangRubrik: centang, skorRubrik: skorDiri } } }));
  }

  return (
    <Halaman judul={`Hasil ${NAMA[jenis]}`}>
      <section className="kartu tengah">
        <p className="nilai-besar">{catatan.benarAkhir}/{catatan.totalAkhir}</p>
        <p>jawaban akhir benar (diperiksa otomatis)</p>
        <p className="teks-lembut kecil">Uraianmu belum dinilai otomatis. Unduh jawaban untuk diserahkan ke guru.</p>
        <button className="tombol tombol--garis" onClick={() => unduhJawaban(jenis, catatan, data.namaPanggilan)}>⬇ Unduh jawaban (.txt)</button>
      </section>

      {!tampilkanKunci && (
        <KartuUmpanBalik jenis="info" judul="Pretest tersimpan">
          Kunci jawaban dan rubrik akan terbuka setelah kamu mengerjakan <strong>posttest</strong>. Sekarang, yuk mulai belajar!
          <div className="baris-tombol"><Link to="/pemanasan" className="tombol tombol--utama">Mulai belajar →</Link></div>
        </KartuUmpanBalik>
      )}

      {tampilkanKunci && (
        <>
          <KartuUmpanBalik jenis="petunjuk" judul="Nilai dirimu dengan rubrik">
            Baca uraianmu, lalu centang tahap yang sudah kamu tulis dengan benar.
            Skor ini adalah <strong>penilaian diri</strong>, bukan penilaian guru.
          </KartuUmpanBalik>

          {INSTRUMEN.map((s) => (
            <section key={s.id} className="kartu">
              <h2>Soal {s.id}: {s.judul}</h2>
              <p className="label-indikator">{s.indikator}</p>
              <IsianJawabanAkhir kolom={s.jawabanAkhir} isian={catatan.isian[s.id] ?? {}} onUbah={() => {}} status={catatan.status[s.id]} terkunci />
              <details className="kerangka">
                <summary>Uraianmu</summary>
                <p className="teks-pra">{catatan.uraian[s.id] || '(kosong)'}</p>
              </details>
              <ul className="rubrik">
                {s.rubrik.map((r) => {
                  const kunci = `${s.id}-${r.tahap}`;
                  return (
                    <li key={kunci}>
                      <label>
                        <input type="checkbox" checked={Boolean(centang[kunci])} onChange={(e) => setCentang({ ...centang, [kunci]: e.target.checked })} />
                        <span><strong>Tahap {r.tahap} ({r.skor} poin).</strong> {r.kriteria}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <section className="kartu tengah">
            <p>Skor penilaian diri: <strong>{skorDiri}/{SKOR_MAKS_INSTRUMEN}</strong> → nilai {hitungNilai(skorDiri, SKOR_MAKS_INSTRUMEN)}</p>
            <button className="tombol tombol--utama" onClick={simpanPenilaianDiri}>Simpan penilaian diri</button>
            {catatan.skorRubrik !== null && catatan.skorRubrik !== undefined && <p className="teks-lembut kecil">Tersimpan: {catatan.skorRubrik}/{SKOR_MAKS_INSTRUMEN}</p>}
          </section>
        </>
      )}

      <button className="tombol tombol--teks" onClick={onKeluar}>← Kembali</button>
    </Halaman>
  );
}

/** Membuat file .txt berisi jawaban siswa, lalu mengunduhnya. */
function unduhJawaban(jenis, catatan, nama) {
  const baris = [
    `PythaPals — Jawaban ${NAMA[jenis]}`,
    `Nama panggilan: ${nama || '-'}`,
    `Tanggal: ${new Date(catatan.tanggal).toLocaleString('id-ID')}`,
    `Jawaban akhir benar (otomatis): ${catatan.benarAkhir}/${catatan.totalAkhir}`,
    '',
  ];
  for (const s of INSTRUMEN) {
    baris.push(`=== Soal ${s.id}: ${s.judul} ===`);
    baris.push('Uraian:', catatan.uraian[s.id] || '(kosong)');
    for (const k of s.jawabanAkhir) {
      const nilai = catatan.isian[s.id]?.[k.id] ?? '';
      // Tanda benar/salah per soal hanya untuk posttest (agar pretest tidak membocorkan kunci)
      const tanda = jenis === 'posttest' ? (catatan.status[s.id]?.[k.id] ? ' ✓' : ' ✗') : '';
      baris.push(`${k.label}: ${nilai || '(kosong)'}${tanda}`);
    }
    baris.push('');
  }
  const blob = new Blob([baris.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pythapals-${jenis}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
