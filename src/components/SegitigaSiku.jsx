// src/components/SegitigaSiku.jsx
// Gambar segitiga siku-siku (SVG) yang menyesuaikan panjang sisi a dan b.
// Opsional: persegi pada setiap sisi untuk memperlihatkan a² + b² = c².
// Warna konsisten: a = biru, b = mint, c (sisi miring) = peach.
//
// Sistem koordinat: sudut siku-siku di titik (0, 0),
// sisi a tegak ke atas, sisi b mendatar ke kanan.

export default function SegitigaSiku({ a, b, label, tampilkanPersegi = false, tinggiMaks = 260 }) {
  const A = [0, 0];      // sudut siku-siku
  const B = [0, -a];     // ujung sisi tegak
  const C = [b, 0];      // ujung sisi alas
  const c = Math.sqrt(a * a + b * b);

  const titik = [A, B, C];
  // Persegi: sisi a ke kiri, sisi b ke bawah, sisi c keluar (arah tegak lurus menjauhi sudut siku)
  const persegiA = [A, B, [-a, -a], [-a, 0]];
  const persegiB = [A, C, [b, b], [0, b]];
  const normal = [a, -b]; // vektor tegak lurus sisi miring, panjangnya = c
  const persegiC = [B, C, [C[0] + normal[0], C[1] + normal[1]], [B[0] + normal[0], B[1] + normal[1]]];
  if (tampilkanPersegi) titik.push(...persegiA, ...persegiB, ...persegiC);

  // Hitung kotak pembatas (bounding box) agar gambar selalu muat
  const xs = titik.map((t) => t[0]);
  const ys = titik.map((t) => t[1]);
  const lebarAsli = Math.max(...xs) - Math.min(...xs);
  const tinggiAsli = Math.max(...ys) - Math.min(...ys);
  const pad = Math.max(lebarAsli, tinggiAsli) * 0.14;
  const viewBox = [Math.min(...xs) - pad, Math.min(...ys) - pad, lebarAsli + 2 * pad, tinggiAsli + 2 * pad];
  const satuan = Math.max(lebarAsli, tinggiAsli) / 100; // ukuran relatif untuk teks & garis

  const poligon = (pts) => pts.map((p) => p.join(',')).join(' ');
  const [labelA, labelB, labelC] = label ?? [String(a), String(b), Number.isInteger(c) ? String(c) : c.toFixed(2)];

  const teks = (x, y, isi, warna) => (
    <text x={x} y={y} fontSize={satuan * 7.5} fontWeight="800" fill={warna} textAnchor="middle" dominantBaseline="middle">
      {isi}
    </text>
  );

  return (
    <svg
      viewBox={viewBox.join(' ')}
      style={{ width: '100%', maxHeight: tinggiMaks }}
      role="img"
      aria-label={`Segitiga siku-siku dengan sisi ${labelA}, ${labelB}, dan sisi miring ${labelC}`}
    >
      {tampilkanPersegi && (
        <g strokeWidth={satuan * 0.8} strokeLinejoin="round">
          <polygon points={poligon(persegiA)} fill="var(--sisi-a-muda)" stroke="var(--sisi-a)" />
          <polygon points={poligon(persegiB)} fill="var(--sisi-b-muda)" stroke="var(--sisi-b)" />
          <polygon points={poligon(persegiC)} fill="var(--sisi-c-muda)" stroke="var(--sisi-c)" />
          {teks(-a / 2, -a / 2, `${labelA}²`, 'var(--sisi-a-tua)')}
          {teks(b / 2, b / 2, `${labelB}²`, 'var(--sisi-b-tua)')}
          {teks(b / 2 + normal[0] / 2, -a / 2 + normal[1] / 2, `${labelC}²`, 'var(--sisi-c-tua)')}
        </g>
      )}

      <polygon points={poligon([A, B, C])} fill="var(--permukaan)" stroke="none" />
      <g strokeWidth={satuan * 2.2} strokeLinecap="round">
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="var(--sisi-a)" />
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="var(--sisi-b)" />
        <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke="var(--sisi-c)" />
      </g>
      {/* Tanda sudut siku-siku */}
      <polyline
        points={poligon([[0, -satuan * 8], [satuan * 8, -satuan * 8], [satuan * 8, 0]])}
        fill="none"
        stroke="var(--teks-lembut)"
        strokeWidth={satuan * 0.9}
      />

      {!tampilkanPersegi && (
        <>
          {teks(-satuan * 9, -a / 2, labelA, 'var(--sisi-a-tua)')}
          {teks(b / 2, satuan * 9, labelB, 'var(--sisi-b-tua)')}
          {teks(b / 2 + satuan * 8, -a / 2 - satuan * 8, labelC, 'var(--sisi-c-tua)')}
        </>
      )}
    </svg>
  );
}
