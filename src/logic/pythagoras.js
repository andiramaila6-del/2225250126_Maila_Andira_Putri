// src/logic/pythagoras.js
// Kumpulan FUNGSI MURNI untuk Tripel Pythagoras.
// "Murni" artinya: hanya menerima input lalu mengembalikan hasil,
// tanpa mengubah tampilan atau menyimpan data. Mudah diuji (lihat tests/).

/** Kuadrat suatu bilangan: n² = n × n (bukan n × 2!) */
export function kuadrat(n) {
  return n * n;
}

/** Mengurutkan tiga bilangan dari kecil ke besar. Bilangan terbesar menjadi c. */
export function urutkanTiga(x, y, z) {
  // slice() tidak dipakai karena kita membuat array baru; sort butuh fungsi pembanding angka
  return [x, y, z].sort((p, q) => p - q);
}

/**
 * Memeriksa satu isian. Tripel Pythagoras hanya untuk BILANGAN BULAT POSITIF.
 * Mengembalikan { valid, nilai, pesan }.
 */
export function validasiInput(teks) {
  const t = String(teks ?? '').trim().replace(',', '.');
  if (t === '') return { valid: false, nilai: null, pesan: 'Kotak ini masih kosong.' };
  const n = Number(t);
  if (Number.isNaN(n)) return { valid: false, nilai: null, pesan: 'Isi dengan angka, ya.' };
  if (n <= 0) return { valid: false, nilai: n, pesan: 'Panjang sisi harus lebih dari 0.' };
  if (!Number.isInteger(n)) {
    return { valid: false, nilai: n, pesan: 'Tripel Pythagoras memakai bilangan bulat (tanpa koma).' };
  }
  if (n > 10000) return { valid: false, nilai: n, pesan: 'Coba angka yang lebih kecil (maks. 10.000).' };
  return { valid: true, nilai: n, pesan: '' };
}

/** Mengecek apakah n bilangan kuadrat sempurna (akarnya bulat). */
export function akarBulat(n) {
  if (n < 0) return null;
  const r = Math.round(Math.sqrt(n));
  return r * r === n ? r : null;
}

/**
 * ALGORITMA UTAMA: memeriksa apakah tiga bilangan membentuk Tripel Pythagoras.
 * Langkah: (1) urutkan, (2) kuadratkan, (3) jumlahkan dua yang kecil, (4) bandingkan.
 */
export function cekTripel(x, y, z) {
  const [a, b, c] = urutkanTiga(x, y, z);
  const a2 = kuadrat(a);
  const b2 = kuadrat(b);
  const c2 = kuadrat(c);
  const jumlah = a2 + b2;
  const adalahTripel = jumlah === c2;

  // Jika bukan tripel, cari c yang seharusnya (jika a² + b² punya akar bulat)
  const cSeharusnya = akarBulat(jumlah);

  const langkah = [
    { judul: 'Urutkan', isi: `${a}, ${b}, ${c}. Bilangan terbesar (${c}) dijadikan c.` },
    { judul: 'Kuadratkan', isi: `${a}² = ${a2},  ${b}² = ${b2},  ${c}² = ${c2}` },
    { judul: 'Jumlahkan dua yang kecil', isi: `${a2} + ${b2} = ${jumlah}` },
    {
      judul: 'Bandingkan',
      isi: adalahTripel ? `${jumlah} = ${c2}  ✓ sama` : `${jumlah} ≠ ${c2}  ✗ tidak sama`,
    },
  ];

  return { urut: [a, b, c], kuadrat: [a2, b2, c2], jumlah, adalahTripel, cSeharusnya, langkah };
}

/**
 * Mencari sisi miring c dari dua sisi siku-siku a dan b.
 * c = √(a² + b²). Disebut tripel bila c bilangan bulat.
 */
export function cariSisiMiring(a, b) {
  const c2 = kuadrat(a) + kuadrat(b);
  const c = Math.sqrt(c2);
  return { c2, c, bulat: Number.isInteger(c) };
}

/** FPB dengan ALGORITMA EUCLID: ganti (a, b) dengan (b, a mod b) sampai b = 0. */
export function fpb(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const sisa = x % y;
    x = y;
    y = sisa;
  }
  return x;
}

/** Daftar semua tripel (a < b < c ≤ batas) dengan PERULANGAN BERSARANG. */
export function daftarTripel(batas) {
  const hasil = [];
  for (let a = 1; a <= batas; a++) {
    for (let b = a + 1; b <= batas; b++) {
      const c = akarBulat(kuadrat(a) + kuadrat(b));
      if (c !== null && c <= batas) hasil.push([a, b, c]);
    }
  }
  return hasil;
}
