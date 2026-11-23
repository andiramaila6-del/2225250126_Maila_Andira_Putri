// src/pages/ZonaBermain.jsx
// Zona Bermain: pilih permainan & level, mainkan beberapa ronde, kumpulkan bintang.
import { useState } from 'react';
import Halaman from '../components/Halaman.jsx';
import KartuUmpanBalik from '../components/KartuUmpanBalik.jsx';
import BenarSalah from '../components/game/BenarSalah.jsx';
import MisiSisiMiring from '../components/game/MisiSisiMiring.jsx';
import PemburuTripel from '../components/game/PemburuTripel.jsx';
import { INFO_PERMAINAN, LEVEL, tripelUntukLevel } from '../data/levelPermainan.js';
import { buatSoalBenarSalah, buatSoalSisiMiring, buatPapanPemburu } from '../logic/permainan.js';
import { hitungBintang, hitungNilai } from '../logic/skor.js';
import { tambahRiwayat } from '../logic/penyimpanan.js';
import { useProgres } from '../state/ProgresContext.jsx';

// Untuk tiap permainan: komponen tampilannya + fungsi pembuat soal
const MESIN = {
  benarSalah: { Komponen: BenarSalah, buat: (daftar) => buatSoalBenarSalah(daftar) },
  lengkapiTripel: { Komponen: MisiSisiMiring, buat: (daftar) => buatSoalSisiMiring(daftar) },
  pemburuTripel: {
    Komponen: PemburuTripel,
    buat: (daftar, level) => buatPapanPemburu(daftar, level === 'mudah' ? 6 : level === 'sedang' ? 7 : 8),
  },
};

export default function ZonaBermain() {
  const { data } = useProgres();
  const [pilihan, setPilihan] = useState(null); // { game, level }

  if (pilihan) {
    // key memakai nomor sesi agar setiap kali main, permainan dimulai dari awal
    return <SesiPermainan key={pilihan.sesi} game={pilihan.game} level={pilihan.level} onKeluar={() => setPilihan(null)} />;
  }

  return (
    <Halaman judul="🎮 Zona Bermain" subjudul="Kumpulkan bintang! Mulai dari level Mudah dulu, ya.">
      {INFO_PERMAINAN.map((g) => (
        <section key={g.id} className="kartu kartu-permainan">
          <div className="kartu-permainan__kepala">
            <span className="kartu-permainan__ikon" aria-hidden="true">{g.ikon}</span>
            <div>
              <h2>{g.nama}</h2>
              <p className="teks-lembut">{g.deskripsi}</p>
            </div>
          </div>
          <div className="baris-level">
            {LEVEL.map((l) => {
              const bintang = data.bintang[g.id]?.[l.id] ?? 0;
              return (
                <button key={l.id} className="tombol-level" onClick={() => setPilihan({ game: g.id, level: l.id, sesi: Date.now() })}>
                  <span>{l.nama}</span>
                  <span className="bintang" aria-label={`${bintang} dari 3 bintang`}>
                    {'★'.repeat(bintang)}<span className="bintang--kosong">{'★'.repeat(3 - bintang)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </Halaman>
  );
}

function SesiPermainan({ game, level, onKeluar }) {
  const { ubah } = useProgres();
  const info = INFO_PERMAINAN.find((g) => g.id === game);
  const pengaturan = LEVEL.find((l) => l.id === level);
  const { Komponen, buat } = MESIN[game];
  const [daftar] = useState(() => tripelUntukLevel(level));

  const [ronde, setRonde] = useState(1);
  const [benar, setBenar] = useState(0);
  const [jawaban, setJawaban] = useState(null); // null = belum menjawab, true/false = hasil
  const [soal, setSoal] = useState(() => buat(daftar, level));
  const [selesai, setSelesai] = useState(false);

  function jawab(hasil) {
    setJawaban(hasil);
    if (hasil) setBenar((b) => b + 1);
  }

  function lanjut() {
    if (ronde < pengaturan.ronde) {
      setRonde(ronde + 1);
      setSoal(buat(daftar, level));
      setJawaban(null);
      return;
    }
    const bintang = hitungBintang(benar, pengaturan.ronde);
    ubah((d) => {
      const lama = d.bintang[game]?.[level] ?? 0;
      const baru = { ...d, bintang: { ...d.bintang, [game]: { ...d.bintang[game], [level]: Math.max(lama, bintang) } } };
      return tambahRiwayat(baru, {
        jenis: 'bermain',
        judul: `${info.nama} (${pengaturan.nama})`,
        benar,
        total: pengaturan.ronde,
        nilai: hitungNilai(benar, pengaturan.ronde),
      });
    });
    setSelesai(true);
  }

  if (selesai) {
    const bintang = hitungBintang(benar, pengaturan.ronde);
    return (
      <Halaman judul={`${info.ikon} ${info.nama}`}>
        <section className="kartu tengah">
          <p className="bintang bintang--besar" aria-label={`${bintang} bintang`}>
            {'★'.repeat(bintang)}<span className="bintang--kosong">{'★'.repeat(3 - bintang)}</span>
          </p>
          <p>{benar} dari {pengaturan.ronde} benar</p>
        </section>
        <KartuUmpanBalik jenis={bintang >= 2 ? 'benar' : 'salah'} judul={bintang >= 2 ? 'Keren!' : 'Coba lagi, pasti bisa!'}>
          {bintang === 3 ? 'Sempurna! Coba level berikutnya.' : 'Main lagi untuk mendapat bintang lebih banyak.'}
        </KartuUmpanBalik>
        <div className="baris-tombol">
          <button className="tombol tombol--utama" onClick={onKeluar}>Pilih permainan</button>
        </div>
      </Halaman>
    );
  }

  return (
    <Halaman>
      <div className="materi-kepala">
        <button className="tombol tombol--teks" onClick={onKeluar}>← Keluar</button>
        <h1>{info.ikon} {info.nama} · {pengaturan.nama}</h1>
        <p className="teks-lembut">Ronde {ronde} dari {pengaturan.ronde} · Benar {benar}</p>
      </div>
      <section className="kartu" key={ronde}>
        <Komponen soal={soal} jawaban={jawaban} onJawab={jawab} />
      </section>
      {jawaban !== null && (
        <>
          <KartuUmpanBalik jenis={jawaban ? 'benar' : 'salah'} judul={jawaban ? 'Benar!' : 'Belum tepat'}>
            {jawaban ? '+1 poin' : 'Baca penjelasannya di atas, lalu lanjut.'}
          </KartuUmpanBalik>
          <button className="tombol tombol--utama tombol--penuh" onClick={lanjut}>
            {ronde < pengaturan.ronde ? 'Ronde berikutnya →' : 'Lihat hasil →'}
          </button>
        </>
      )}
    </Halaman>
  );
}
