// src/pages/Latihan.jsx
// Latihan soal 3 level, terbuka berurutan (mudah → sulit; temuan wawancara DS03).
// Skor dihitung dari jawaban PERTAMA setiap soal. Setelah itu siswa boleh memperbaiki
// jawabannya untuk belajar, tetapi skor tidak berubah.
import { useState } from 'react';
import Halaman from '../components/Halaman.jsx';
import SoalPilihan from '../components/SoalPilihan.jsx';
import SoalAngka from '../components/SoalAngka.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import LangkahDemiLangkah from '../components/LangkahDemiLangkah.jsx';
import IsianJawabanAkhir from '../components/IsianJawabanAkhir.jsx';
import PanelBantuan from '../components/lumi/PanelBantuan.jsx';
import { LEVEL_LATIHAN, KERANGKA_CERITA } from '../data/soalLatihan.js';
import { diagnosisSisiMiring, diagnosisJumlahKuadrat } from '../logic/diagnosis.js';
import { hitungNilai, pesanMotivasi, periksaJawabanAkhir } from '../logic/skor.js';
import { tambahRiwayat } from '../logic/penyimpanan.js';
import { useProgres } from '../state/ProgresContext.jsx';

export default function Latihan() {
  const { data } = useProgres();
  const [levelId, setLevelId] = useState(null);

  if (levelId) {
    return <SesiLatihan key={levelId} level={LEVEL_LATIHAN.find((l) => l.id === levelId)} onKeluar={() => setLevelId(null)} />;
  }

  return (
    <Halaman judul="✏️ Latihan Soal" subjudul="Mulai dari Level 1. Level berikutnya terbuka setelah level sebelumnya dikerjakan.">
      <div className="daftar-level">
        {LEVEL_LATIHAN.map((l, i) => {
          const sebelumnya = LEVEL_LATIHAN[i - 1];
          const terkunci = sebelumnya && !data.latihan[sebelumnya.id];
          const catatan = data.latihan[l.id];
          return (
            <button key={l.id} className="kartu item-level" disabled={terkunci} onClick={() => setLevelId(l.id)}>
              <span className="item-level__judul">{terkunci ? '🔒 ' : ''}{l.judul}</span>
              <span className="teks-lembut">{terkunci ? `Selesaikan ${sebelumnya.judul.split('·')[0].trim()} dulu.` : l.deskripsi}</span>
              {catatan && <span className="item-level__nilai">Nilai terbaik: {catatan.nilaiTerbaik}</span>}
            </button>
          );
        })}
      </div>
      <p className="teks-lembut kecil">Catatan: soal latihan ini masih <strong>draf</strong> dan perlu ditinjau dosen.</p>
    </Halaman>
  );
}

function SesiLatihan({ level, onKeluar }) {
  const { ubah } = useProgres();
  const [nomor, setNomor] = useState(0);
  const [hasilSoal, setHasilSoal] = useState({}); // { idSoal: true/false } dari jawaban pertama
  const [selesai, setSelesai] = useState(false);

  const soal = level.soal[nomor];
  const sudahDijawab = soal && hasilSoal[soal.id] !== undefined;
  const jumlahBenar = Object.values(hasilSoal).filter(Boolean).length;

  function catat(benar) {
    setHasilSoal((h) => (h[soal.id] !== undefined ? h : { ...h, [soal.id]: benar }));
  }

  function lanjut() {
    if (nomor + 1 < level.soal.length) {
      setNomor(nomor + 1);
      return;
    }
    // Level selesai → simpan hasil
    const total = level.soal.length;
    const nilai = hitungNilai(jumlahBenar, total);
    ubah((d) => {
      const lama = d.latihan[level.id];
      const baru = {
        ...d,
        latihan: {
          ...d.latihan,
          [level.id]: {
            dikerjakan: (lama?.dikerjakan ?? 0) + total,
            benar: (lama?.benar ?? 0) + jumlahBenar,
            salah: (lama?.salah ?? 0) + (total - jumlahBenar),
            nilaiTerbaik: Math.max(lama?.nilaiTerbaik ?? 0, nilai),
          },
        },
      };
      return tambahRiwayat(baru, { jenis: 'latihan', judul: level.judul, benar: jumlahBenar, total, nilai });
    });
    setSelesai(true);
  }

  if (selesai) {
    const nilai = hitungNilai(jumlahBenar, level.soal.length);
    return (
      <Halaman judul={level.judul}>
        <section className="kartu tengah">
          <p className="nilai-besar">{nilai}</p>
          <p>{jumlahBenar} dari {level.soal.length} soal benar pada percobaan pertama.</p>
        </section>
        <KartuUmpanBalik jenis={nilai >= 70 ? 'benar' : 'salah'} judul={nilai >= 70 ? 'Hebat!' : 'Ayo semangat!'}>
          {pesanMotivasi(nilai)}
        </KartuUmpanBalik>
        <div className="baris-tombol">
          <button className="tombol tombol--utama" onClick={onKeluar}>Pilih level lain</button>
          <button className="tombol tombol--garis" onClick={() => { setNomor(0); setHasilSoal({}); setSelesai(false); }}>↺ Ulangi level ini</button>
        </div>
      </Halaman>
    );
  }

  return (
    <Halaman>
      <div className="materi-kepala">
        <button className="tombol tombol--teks" onClick={onKeluar}>← Pilih level</button>
        <h1>{level.judul}</h1>
        <div className="titik-progres" aria-label={`Soal ${nomor + 1} dari ${level.soal.length}`}>
          {level.soal.map((s, i) => (
            <span key={s.id} className={hasilSoal[s.id] === true ? 'benar' : hasilSoal[s.id] === false ? 'salah' : i === nomor ? 'aktif' : ''} />
          ))}
        </div>
      </div>

      <section className="kartu">
        <p className="teks-lembut">Soal {nomor + 1} dari {level.soal.length}</p>
        <SoalSesuaiTipe key={soal.id} soal={soal} onJawab={catat} />
      </section>

      <div className="navigasi-kartu">
        <span />
        <button className="tombol tombol--utama" onClick={lanjut} disabled={!sudahDijawab}>
          {nomor + 1 < level.soal.length ? 'Soal berikutnya →' : 'Lihat hasil →'}
        </button>
      </div>
    </Halaman>
  );
}

/** Memilih tampilan soal berdasarkan tipenya. */
function SoalSesuaiTipe({ soal, onJawab }) {
  if (soal.tipe === 'pilihan') return <SoalPilihan soal={soal} onJawab={onJawab} />;

  if (soal.tipe === 'jumlahKuadrat') {
    const { a, b } = soal;
    const pembahasan = [`${a}² = ${a} × ${a} = ${a * a}`, `${b}² = ${b} × ${b} = ${b * b}`, `${a * a} + ${b * b} = ${a * a + b * b}`];
    return <SoalAngka soal={{ ...soal, pembahasan }} diagnosa={(j) => diagnosisJumlahKuadrat(a, b, j)} onJawab={onJawab} />;
  }

  if (soal.tipe === 'sisiMiring') {
    const { a, b, kunci } = soal;
    const pembahasan = [
      'Rumus: c² = a² + b²',
      `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}`,
      `c = √${a * a + b * b} = ${kunci}, karena ${kunci} × ${kunci} = ${kunci * kunci}`,
    ];
    return <SoalAngka soal={{ ...soal, pembahasan }} diagnosa={(j) => diagnosisSisiMiring(a, b, j)} onJawab={onJawab} />;
  }

  if (soal.tipe === 'cerita') return <SoalCerita soal={soal} onJawab={onJawab} />;
  return null;
}

/** Soal cerita dengan kerangka Diketahui → Ditanya → Model → Hitung → Simpulkan. */
function SoalCerita({ soal, onJawab }) {
  const [catatan, setCatatan] = useState({});
  const [isian, setIsian] = useState({});
  const [status, setStatus] = useState(null);

  function periksa() {
    const hasil = periksaJawabanAkhir(soal.jawabanAkhir, isian);
    setStatus(hasil);
    onJawab(Object.values(hasil).every(Boolean));
  }

  const lengkap = soal.jawabanAkhir.every((k) => String(isian[k.id] ?? '').trim() !== '');

  return (
    <div className="soal">
      <p className="label-indikator">Literasi: {soal.indikator}</p>
      <p className="soal__teks">{soal.teks}</p>

      <details className="kerangka">
        <summary>🧭 Pakai kerangka 5 langkah (coret-coretan, tidak dinilai)</summary>
        {KERANGKA_CERITA.map((k) => (
          <label key={k.id} className="kerangka__baris">
            <span>{k.label}</span>
            <textarea rows={2} placeholder={k.contoh} value={catatan[k.id] ?? ''} onChange={(e) => setCatatan({ ...catatan, [k.id]: e.target.value })} />
          </label>
        ))}
      </details>

      <h3>Jawaban akhir</h3>
      <IsianJawabanAkhir kolom={soal.jawabanAkhir} isian={isian} onUbah={(id, v) => setIsian({ ...isian, [id]: v })} status={status} terkunci={Boolean(status)} />

      {!status && (
        <button className="tombol tombol--utama" onClick={periksa} disabled={!lengkap}>
          Periksa jawaban
        </button>
      )}

      {/* Tangga bantuan Lumi mengikuti kerangka Diketahui → Ditanya → Model → Hitung → Simpulkan */}
      <PanelBantuan soal={soal} tipe="cerita" aktif={!status} status={{ dijawab: Boolean(status), benar: Boolean(status) && Object.values(status).every(Boolean) }} />

      {status && (
        <>
          <KartuUmpanBalik jenis={Object.values(status).every(Boolean) ? 'benar' : 'salah'}>
            {Object.values(status).every(Boolean)
              ? 'Jawaban akhirmu tepat. Bandingkan juga langkahmu dengan pembahasan.'
              : 'Ada jawaban akhir yang belum tepat (tanda ✗). Ikuti pembahasan untuk melihat letak kesalahannya.'}
          </KartuUmpanBalik>
          <LangkahDemiLangkah langkah={soal.pembahasan} judul="Pembahasan:" />
        </>
      )}
    </div>
  );
}
