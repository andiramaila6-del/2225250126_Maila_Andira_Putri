// src/components/Lumi.jsx
// Maskot PythaPals: LUMI — segitiga siku-siku bercahaya.
// Konsep: "Lumi" dari kata luminous (bercahaya). Tubuhnya segitiga siku-siku lavender
// dengan gradasi ke biru muda, di puncaknya ada bintang kecil kuning (cahaya ide),
// pipi peach, dan tanda sudut siku-siku berwarna mint di pojok tubuhnya.
//
// Ekspresi (prop "ekspresi"):
//   menyapa  → menyambut siswa (melambai)
//   berpikir → memberi petunjuk (mata melirik ke atas, bintang lebih terang)
//   semangat → memberi semangat saat jawaban belum tepat (tangan mengepal ke atas)
//   bangga   → apresiasi saat jawaban benar (mata tersenyum, kilau di sekitar)

import { useId } from 'react';
import './Lumi.css';

export default function Lumi({ ekspresi = 'menyapa', ukuran = 140, melayang = false, className = '' }) {
  // useId: id unik agar gradasi SVG tidak bentrok bila Lumi tampil lebih dari sekali
  const id = useId().replace(/:/g, '');

  return (
    <svg
      className={`lumi ${melayang ? 'lumi--melayang' : ''} ${className}`}
      width={ukuran}
      height={ukuran}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Lumi, maskot PythaPals, sedang ${ekspresi}`}
    >
      <defs>
        <linearGradient id={`tubuh-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CDBEFF" />
          <stop offset="100%" stopColor="#A9CBFF" />
        </linearGradient>
        <radialGradient id={`cahaya-${id}`}>
          <stop offset="0%" stopColor="#FFF3B0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFF3B0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Bayangan lembut */}
      <ellipse cx="108" cy="186" rx="62" ry="7" fill="#6E56CF" opacity="0.12" />

      {/* Kaki */}
      <ellipse cx="82" cy="176" rx="13" ry="8" fill="#9C88EE" />
      <ellipse cx="136" cy="176" rx="13" ry="8" fill="#9C88EE" />

      {/* Lengan (berbeda per ekspresi) */}
      <Lengan ekspresi={ekspresi} />

      {/* Tubuh segitiga siku-siku; stroke tebal + linejoin round = sudut membulat */}
      <path
        d="M52 46 L52 166 L168 166 Z"
        fill={`url(#tubuh-${id})`}
        stroke={`url(#tubuh-${id})`}
        strokeWidth="18"
        strokeLinejoin="round"
      />
      {/* Kilap di sisi tegak */}
      <path d="M44 70 L44 120" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.55" />

      {/* Tanda sudut siku-siku (mint) */}
      <path d="M52 146 L72 146 L72 166" fill="none" stroke="#5CC9A0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pipi */}
      <ellipse cx="72" cy="134" rx="8" ry="5" fill="#FFB59A" opacity="0.8" />
      <ellipse cx="118" cy="134" rx="8" ry="5" fill="#FFB59A" opacity="0.8" />

      <Wajah ekspresi={ekspresi} />

      {/* Bintang cahaya di puncak */}
      <circle cx="52" cy="22" r={ekspresi === 'berpikir' ? 22 : 16} fill={`url(#cahaya-${id})`} />
      <path
        className="lumi__bintang"
        d="M52 9 L55.5 18.5 L65 22 L55.5 25.5 L52 35 L48.5 25.5 L39 22 L48.5 18.5 Z"
        fill="#FFD66B"
        stroke="#F4B93E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {ekspresi === 'bangga' && <Kilau />}
    </svg>
  );
}

function Wajah({ ekspresi }) {
  const warna = '#3B2F6B';
  if (ekspresi === 'bangga') {
    // Mata tersenyum ^ ^ dan mulut lebar
    return (
      <g stroke={warna} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M76 120 Q82 112 88 120" />
        <path d="M100 120 Q106 112 112 120" />
        <path d="M84 132 Q94 146 104 132 Z" fill="#FF8FA3" />
      </g>
    );
  }
  // Posisi pupil: melirik ke atas saat berpikir
  const dy = ekspresi === 'berpikir' ? -3 : 0;
  const dx = ekspresi === 'berpikir' ? 2 : 0;
  return (
    <g>
      <ellipse cx="82" cy="119" rx="7" ry="8.5" fill={warna} />
      <ellipse cx="106" cy="119" rx="7" ry="8.5" fill={warna} />
      <circle cx={84 + dx} cy={116 + dy} r="2.6" fill="#fff" />
      <circle cx={108 + dx} cy={116 + dy} r="2.6" fill="#fff" />
      {ekspresi === 'semangat' && (
        // Alis bersemangat
        <g stroke={warna} strokeWidth="3" strokeLinecap="round">
          <path d="M75 106 L87 108" />
          <path d="M101 108 L113 106" />
        </g>
      )}
      {ekspresi === 'berpikir' ? (
        // Mulut miring kecil: ekspresi sedang menimbang, bukan sedih
        <path d="M88 137 L100 134" stroke={warna} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M86 133 Q94 142 102 133" stroke={warna} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      )}
    </g>
  );
}

function Lengan({ ekspresi }) {
  const gaya = { stroke: '#9C88EE', strokeWidth: 9, strokeLinecap: 'round', fill: 'none' };
  // Lengan kiri (dari sisi tegak)
  const kiri =
    ekspresi === 'bangga' ? <path d="M44 120 Q28 104 26 88" {...gaya} /> : <path d="M44 128 Q30 136 28 148" {...gaya} />;
  // Lengan kanan (dari sisi miring)
  let kanan;
  if (ekspresi === 'menyapa') {
    kanan = <path className="lumi__lambai" d="M118 108 Q134 92 138 72" {...gaya} />;
  } else if (ekspresi === 'semangat' || ekspresi === 'bangga') {
    kanan = (
      <g>
        <path d="M118 108 Q132 90 134 74" {...gaya} />
        <circle cx="134" cy="70" r="7" fill="#9C88EE" />
      </g>
    );
  } else {
    // berpikir: tangan menunjuk ke bintang
    kanan = <path d="M118 108 Q140 104 146 88" {...gaya} />;
  }
  return (
    <g>
      {kiri}
      {kanan}
    </g>
  );
}

function Kilau() {
  const bintang = (x, y, s) =>
    `M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`;
  return (
    <g className="lumi__kilau" fill="#FFD66B">
      <path d={bintang(160, 60, 8)} />
      <path d={bintang(22, 66, 6)} />
      <path d={bintang(176, 120, 5)} />
    </g>
  );
}
