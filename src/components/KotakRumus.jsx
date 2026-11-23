// src/components/KotakRumus.jsx
// Menampilkan rumus dengan huruf besar. Huruf a, b, c diberi warna sisi masing-masing.

export default function KotakRumus({ rumus, keterangan }) {
  // Pecah teks rumus per karakter; beri warna khusus untuk huruf a, b, c
  const bagian = [...rumus].map((ch, i) => {
    if (ch === 'a') return <span key={i} className="warna-a">a</span>;
    if (ch === 'b') return <span key={i} className="warna-b">b</span>;
    if (ch === 'c') return <span key={i} className="warna-c">c</span>;
    return ch;
  });
  // Hanya rumus pendek yang diwarnai (kalimat panjang ditampilkan biasa)
  const isi = rumus.length <= 20 ? bagian : rumus;

  return (
    <div className="kotak-rumus">
      <div className={`kotak-rumus__isi ${rumus.length > 20 ? 'kotak-rumus__isi--kecil' : ''}`}>{isi}</div>
      {keterangan && <p className="kotak-rumus__ket">{keterangan}</p>}
    </div>
  );
}
