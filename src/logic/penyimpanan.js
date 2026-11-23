// src/logic/penyimpanan.js
// Menyimpan & membaca progres belajar di perangkat siswa (localStorage).
// Semua akses dibungkus try/catch: jika browser memblokir penyimpanan
// (mis. mode penyamaran), aplikasi tetap berjalan, hanya progres tidak tersimpan.

const KUNCI = 'pythapals:v1';
const MAKS_RIWAYAT = 50;

/** Bentuk data progres saat siswa baru pertama kali membuka aplikasi. */
export function dataAwal() {
  return {
    namaPanggilan: '',
    pemanasanSelesai: false,
    pemanasanSkor: 0,           // skor terbaik kuis pemanasan (0–5)
    materiSelesai: [],          // daftar id bagian materi yang sudah selesai
    jumlahEksplorasi: 0,        // berapa kali memeriksa bilangan di Lab Tripel
    latihan: {},                // { '1': { dikerjakan, benar, salah, nilaiTerbaik } }
    riwayat: [],                // [{ tanggal, jenis, judul, benar, total, nilai }]
    // Bintang terbaik (0–3) per permainan per level
    bintang: {
      benarSalah: { mudah: 0, sedang: 0, sulit: 0 },
      lengkapiTripel: { mudah: 0, sedang: 0, sulit: 0 },
      pemburuTripel: { mudah: 0, sedang: 0, sulit: 0 },
    },
    tes: { pretest: null, posttest: null },
  };
}

export function muatData() {
  try {
    const teks = localStorage.getItem(KUNCI);
    if (!teks) return dataAwal();
    // Gabungkan dengan dataAwal agar kolom baru tetap ada bila versi aplikasi berubah
    const tersimpan = JSON.parse(teks);
    const awal = dataAwal();
    const bintang = {};
    for (const game of Object.keys(awal.bintang)) {
      bintang[game] = { ...awal.bintang[game], ...(tersimpan.bintang?.[game] ?? {}) };
    }
    return { ...awal, ...tersimpan, bintang, tes: { ...awal.tes, ...tersimpan.tes } };
  } catch {
    return dataAwal();
  }
}

export function simpanData(data) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function hapusData() {
  try {
    localStorage.removeItem(KUNCI);
  } catch {
    /* abaikan */
  }
  return dataAwal();
}

/** Menambah satu baris riwayat (yang terbaru di depan, maksimal 50). */
export function tambahRiwayat(data, entri) {
  const baru = { tanggal: new Date().toISOString(), ...entri };
  return { ...data, riwayat: [baru, ...data.riwayat].slice(0, MAKS_RIWAYAT) };
}
