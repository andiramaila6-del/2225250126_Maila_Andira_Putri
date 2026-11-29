// api/_lib/privasi.js
// MENYAMARKAN DATA PRIBADI sebelum pesan siswa dikirim ke layanan AI pihak ketiga.
// Ini lapisan pengaman tambahan; siswa juga diingatkan di layar untuk tidak menulis data pribadi.
// Yang disamarkan: email, nomor HP, nama yang diperkenalkan ("nama saya …"), nama sekolah, deretan angka panjang (NIS/NISN).

const POLA = [
  // email
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]'],
  // nomor HP Indonesia: 08…, +628…, 628…
  [/(?<!\d)(?:\+62|62|0)8[\d\s-]{7,14}\d/g, '[nomor]'],
  // "nama saya Budi Santoso", "namaku Rina", "nama aku Dimas"
  [/\b([Nn]ama\s*(?:saya|aku|ku)|[Nn]amaku)(?:\s+(?:adalah|itu|yaitu))?\s+[\p{L}'-]+(?:\s+\p{Lu}[\p{L}'-]*){0,3}/gu, '$1 [nama]'],
  // "aku/saya Budi dari kelas …" — hanya bila diikuti kata "dari"
  [/\b(aku|saya)\s+\p{Lu}[\p{L}'-]+(?:\s+\p{Lu}[\p{L}'-]*){0,2}(?=\s+dari\b)/gu, '$1 [nama]'],
  // nama sekolah: "SMPN 3 Serang", "SMP Negeri 1 Cilegon", "MTs Al Falah"
  [/\b(?:SMPN?|SMP\s+Negeri|SMP\s+Swasta|SMPIT|MTsN?|MTs\s+Negeri)\s*\d*(?:\s+\p{Lu}[\p{L}'-]*){0,3}/gu, '[sekolah]'],
  // deretan angka ≥ 8 digit (NIS/NISN/nomor lain); angka matematika di soal jauh lebih pendek
  [/\b\d{8,}\b/g, '[angka]'],
];

/** Mengganti data pribadi dalam teks dengan penanda, mis. "[nama]". */
export function samarkanDataPribadi(teks) {
  let t = String(teks ?? '');
  for (const [pola, ganti] of POLA) t = t.replace(pola, ganti);
  return t;
}

/** Menyamarkan pesan dan seluruh riwayat percakapan. */
export function samarkanPermintaan({ pesan, riwayat = [], ...lainnya }) {
  return {
    ...lainnya,
    pesan: samarkanDataPribadi(pesan),
    riwayat: riwayat.map((r) => ({ peran: r.peran, teks: samarkanDataPribadi(r.teks) })),
  };
}
