// src/components/lumi/ChatLumi.jsx
// Jendela chat "Tanya Lumi". Isi percakapan hanya disimpan selama jendela terbuka
// (tidak disimpan ke perangkat, tidak dikirim ke mana pun selain /api/lumi).
import { useEffect, useRef, useState } from 'react';
import Lumi from '../Lumi.jsx';
import { FAQ_LUMI } from '../../data/faqLumi.js';
import {
  tanyaLumi,
  cekStatusLumi,
  pesanMenunggu,
  LABEL_SUMBER,
  PANJANG_MAKS_PESAN,
  JEDA_MASIH_BERPIKIR_MS,
} from '../../services/lumiApi.js';
import { bacaKuota, sisaKuota, tanggalHariIni } from '../../logic/kuotaLumi.js';

const SAPAAN =
  'Halo, aku Lumi! Tanyakan apa saja tentang Tripel Pythagoras. Aku tidak langsung memberi jawaban, tapi membantumu menemukan caranya. 😊';

// Pertanyaan cepat: dijawab dari FAQ lokal, tidak memakai kuota
const SARAN = FAQ_LUMI.slice(0, 4);

function sisaAwal() {
  try {
    return sisaKuota(bacaKuota(globalThis.localStorage), tanggalHariIni());
  } catch {
    return sisaKuota(null, tanggalHariIni());
  }
}

export default function ChatLumi({ halaman, onTutup }) {
  const [pesan, setPesan] = useState([{ id: 0, peran: 'lumi', teks: SAPAAN }]);
  const [isian, setIsian] = useState('');
  const [menunggu, setMenunggu] = useState(false);
  const [sisa, setSisa] = useState(sisaAwal);
  const [aiAktif, setAiAktif] = useState(null); // null = belum diketahui
  const [lamaMenunggu, setLamaMenunggu] = useState(0); // milidetik; untuk pesan "masih berpikir"
  const pewaktuBerpikir = useRef(null);
  const kotakIsian = useRef(null);
  const ujungPesan = useRef(null);

  useEffect(() => {
    kotakIsian.current?.focus();
  }, []);

  // Bersihkan pewaktu "masih berpikir" bila jendela chat ditutup saat menunggu
  useEffect(() => () => clearTimeout(pewaktuBerpikir.current), []);

  // Tanyakan ke server apakah chat memakai AI pihak ketiga (untuk pemberitahuan privasi)
  useEffect(() => {
    let aktif = true;
    cekStatusLumi(halaman).then((status) => aktif && setAiAktif(status));
    return () => {
      aktif = false;
    };
  }, [halaman]);

  useEffect(() => {
    ujungPesan.current?.scrollIntoView?.({ block: 'end' });
  }, [pesan]);

  function tambah(...baru) {
    setPesan((p) => [...p, ...baru.map((b, i) => ({ id: p.length + i, ...b }))]);
  }

  // Pertanyaan cepat: langsung dari FAQ lokal
  function pilihSaran(entri) {
    tambah({ peran: 'siswa', teks: entri.judul }, { peran: 'lumi', teks: entri.jawaban, sumber: 'faq' });
  }

  async function kirim(e) {
    e.preventDefault();
    const teks = isian.trim();
    if (!teks || menunggu) return;
    // Riwayat singkat (maks. 6) agar Lumi tahu konteks percakapan
    const riwayat = pesan.slice(1).slice(-6).map((p) => ({ peran: p.peran, teks: p.teks }));
    tambah({ peran: 'siswa', teks });
    setIsian('');
    setMenunggu(true);
    setLamaMenunggu(0);
    // Setelah ±6 detik, ganti penanda menjadi "Lumi masih berpikir, tunggu sebentar ya..."
    pewaktuBerpikir.current = setTimeout(() => setLamaMenunggu(JEDA_MASIH_BERPIKIR_MS), JEDA_MASIH_BERPIKIR_MS);
    const hasil = await tanyaLumi({ pesan: teks, halaman, riwayat });
    clearTimeout(pewaktuBerpikir.current);
    tambah({ peran: 'lumi', teks: hasil.balasan, sumber: hasil.sumber });
    setSisa(hasil.sisa);
    setMenunggu(false);
    setLamaMenunggu(0);
  }

  return (
    <div
      className="chat-lumi"
      role="dialog"
      aria-modal="false"
      aria-label="Tanya Lumi"
      onKeyDown={(e) => e.key === 'Escape' && onTutup()}
    >
      <div className="chat-lumi__kepala">
        <Lumi ekspresi="menyapa" ukuran={36} className="lumi--diam" />
        <strong>Tanya Lumi</strong>
        <button type="button" className="chat-lumi__tutup" onClick={onTutup} aria-label="Tutup chat">
          ✕
        </button>
      </div>

      <div className="chat-lumi__isi" aria-live="polite">
        {pesan.map((p) => (
          <div key={p.id} className={`chat-gelembung chat-gelembung--${p.peran}`}>
            <p>{p.teks}</p>
            {p.sumber && <span className="chat-gelembung__sumber">{LABEL_SUMBER[p.sumber] ?? p.sumber}</span>}
          </div>
        ))}
        {menunggu && <div className="chat-gelembung chat-gelembung--lumi chat-gelembung--menunggu">{pesanMenunggu(lamaMenunggu)}</div>}
        <div ref={ujungPesan} />
      </div>

      <div className="chat-lumi__saran" aria-label="Pertanyaan cepat">
        {SARAN.map((s) => (
          <button key={s.id} type="button" className="chip" onClick={() => pilihSaran(s)}>
            {s.judul}
          </button>
        ))}
      </div>

      <form className="chat-lumi__form" onSubmit={kirim}>
        <input
          ref={kotakIsian}
          className="isian__kotak"
          type="text"
          value={isian}
          maxLength={PANJANG_MAKS_PESAN}
          onChange={(e) => setIsian(e.target.value)}
          placeholder="Tulis pertanyaanmu…"
          aria-label="Pertanyaan untuk Lumi"
        />
        <button className="tombol tombol--utama" type="submit" disabled={menunggu || !isian.trim()}>
          Kirim
        </button>
      </form>
      {/* Pemberitahuan tampil kecuali server memastikan AI tidak aktif */}
      {aiAktif !== false && (
        <p className="chat-lumi__catatan chat-lumi__catatan--ai">
          ⚠️ Pertanyaan bebas dapat diproses oleh layanan AI pihak ketiga (OpenRouter). Percakapan tidak disimpan oleh PythaPals.
        </p>
      )}
      <p className="chat-lumi__catatan">
        Pertanyaan bebas tersisa hari ini: <strong>{sisa}</strong>. Pertanyaan cepat tidak mengurangi kuota.
        Jangan menulis nama lengkap atau data pribadi.
      </p>
    </div>
  );
}
