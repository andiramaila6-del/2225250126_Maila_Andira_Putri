// src/components/Ilustrasi.jsx
// Memilih ilustrasi SVG berdasarkan "tipe" yang ditulis di data materi.
// Prinsip desain: SATU ilustrasi per konsep, tidak berlebihan (temuan wawancara DS01/EL02).
import SegitigaSiku from './SegitigaSiku.jsx';

export default function Ilustrasi({ data }) {
  switch (data.tipe) {
    case 'segitiga':
      return <SegitigaSiku a={data.a} b={data.b} label={data.label} tinggiMaks={200} />;
    case 'persegiSisi':
      return <SegitigaSiku a={data.a} b={data.b} tampilkanPersegi tinggiMaks={240} />;
    case 'lapangan':
      return <Lapangan p={data.p} l={data.l} />;
    case 'empatLangkah':
      return <EmpatLangkah />;
    case 'cek':
      return <Detektif />;
    default:
      return null;
  }
}

/** Persegi panjang dengan garis diagonal: diagonal = sisi miring. */
function Lapangan({ p, l }) {
  return (
    <svg viewBox="0 0 240 150" style={{ width: '100%', maxHeight: 190 }} role="img" aria-label={`Lapangan ${p} kali ${l} meter dengan diagonal`}>
      <rect x="30" y="20" width="180" height="96" rx="6" fill="var(--mint-muda)" stroke="var(--sisi-b)" strokeWidth="3" />
      <line x1="30" y1="116" x2="210" y2="20" stroke="var(--sisi-c)" strokeWidth="5" strokeLinecap="round" strokeDasharray="10 7" />
      <polyline points="30,104 42,104 42,116" fill="none" stroke="var(--teks-lembut)" strokeWidth="2" />
      <text x="120" y="138" textAnchor="middle" fontWeight="800" fill="var(--sisi-b-tua)">{p} m</text>
      <text x="16" y="72" textAnchor="middle" fontWeight="800" fill="var(--sisi-a-tua)">{l} m</text>
      <text x="132" y="58" textAnchor="middle" fontWeight="800" fill="var(--sisi-c-tua)">d = ?</text>
    </svg>
  );
}

/** Empat ikon langkah pemeriksaan tripel. */
function EmpatLangkah() {
  const langkah = [
    { ikon: '↕', teks: 'Urutkan' },
    { ikon: 'x²', teks: 'Kuadratkan' },
    { ikon: '+', teks: 'Jumlahkan' },
    { ikon: '=?', teks: 'Bandingkan' },
  ];
  return (
    <div className="empat-langkah">
      {langkah.map((l, i) => (
        <div key={l.teks} className="empat-langkah__item">
          <span className="empat-langkah__ikon">{l.ikon}</span>
          <span className="empat-langkah__teks">{i + 1}. {l.teks}</span>
        </div>
      ))}
    </div>
  );
}

/** Kaca pembesar di atas persamaan yang salah. */
function Detektif() {
  return (
    <svg viewBox="0 0 240 120" style={{ width: '100%', maxHeight: 160 }} role="img" aria-label="Kaca pembesar memeriksa persamaan">
      <rect x="20" y="34" width="150" height="52" rx="12" fill="var(--kuning-muda)" />
      <text x="95" y="67" textAnchor="middle" fontWeight="800" fontSize="18" fill="var(--teks)">a² + b² ≟ c²</text>
      <circle cx="176" cy="54" r="30" fill="rgba(255,255,255,0.5)" stroke="var(--lavender-tua)" strokeWidth="6" />
      <line x1="198" y1="76" x2="224" y2="104" stroke="var(--lavender-tua)" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}
