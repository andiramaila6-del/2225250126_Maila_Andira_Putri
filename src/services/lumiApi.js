// src/services/lumiApi.js
// Penghubung antara chat Lumi (tampilan) dan server /api/lumi.
// API key TIDAK PERNAH ada di sini — frontend hanya memanggil server milik PythaPals sendiri.
//
// Alur tanyaLumi (berurutan, berhenti di langkah pertama yang berhasil):
//   1. FAQ lokal cocok?          → jawab langsung (sumber 'faq', tanpa kuota, bisa offline)
//   2. Kuota harian habis?       → beri tahu siswa, arahkan ke FAQ & tombol bantuan soal
//   3. Perangkat offline?        → pesan offline (sumber 'offline')
//   4. Kirim ke /api/lumi        → batas tunggu 15 detik (server sendiri selesai ≤ ±11 detik)
//   5. Koneksi gagal?            → pesan offline (sumber 'offline')
//      Waktu habis / galat server → pesan sibuk (sumber 'sibuk')
// Server sendiri bisa menjawab 'cadangan' bila AI gagal/lambat (label "Lumi (tanpa AI)").
// Kuota HANYA berkurang bila server menjawab dengan sumber 'ai'. Offline, sibuk, cadangan,
// mock, aturan, FAQ, dan kuota habis TIDAK mengurangi kuota.
import { cariJawabanFaq, topikRelevan } from '../logic/faq.js';
import { bacaKuota, simpanKuota, normalisasiKuota, sisaKuota, tambahPemakaian, tanggalHariIni } from '../logic/kuotaLumi.js';

export const ALAMAT_API = '/api/lumi';
// Batas tunggu di HP. Harus lebih besar dari batas server (10 detik, api/_lib/openrouter.js)
// ditambah jeda jaringan, agar server selalu memberi hasil (AI atau cadangan) lebih dulu.
export const BATAS_WAKTU_MS = 15000;
// Setelah selama ini, tampilkan "Lumi masih berpikir, tunggu sebentar ya..."
export const JEDA_MASIH_BERPIKIR_MS = 6000;
export const PANJANG_MAKS_PESAN = 300;

export const LABEL_SUMBER = {
  faq: '📚 FAQ Lumi',
  mock: '🧪 Lumi mode uji',
  aturan: '🧭 Petunjuk Lumi',
  ai: '✨ Lumi AI',
  offline: '📴 Lumi offline',
  sibuk: '⏳ Lumi sedang sibuk',
  cadangan: '🧭 Lumi (tanpa AI)',
  kuota: '⏳ Kuota hari ini habis',
};

export function jawabanCadangan(pesan) {
  return topikRelevan(pesan)
    ? 'Lumi sedang tidak bisa terhubung. Sambil menunggu, coba tombol "🤔 Aku bingung mulai dari mana" di bawah soal, atau tanyakan hal seperti "apa itu sisi miring?".'
    : 'Lumi sedang tidak bisa terhubung. Yuk kembali ke Tripel Pythagoras dulu. Bagian mana yang ingin kamu pahami?';
}

/** Dipakai bila server terlalu lama atau sedang galat (internet siswa baik-baik saja). */
export const PESAN_SIBUK =
  'Lumi sedang sibuk melayani banyak pertanyaan. Tunggu sebentar lalu coba lagi, ya. Sambil menunggu, kamu bisa memakai tombol bantuan Lumi di bawah soal.';

/** Teks penanda saat menunggu jawaban, sesuai lama menunggu (milidetik). */
export function pesanMenunggu(lamaMs) {
  return lamaMs >= JEDA_MASIH_BERPIKIR_MS ? 'Lumi masih berpikir, tunggu sebentar ya...' : 'Lumi sedang berpikir…';
}

export const PESAN_KUOTA_HABIS =
  'Pertanyaan bebas untuk hari ini sudah habis (5 per hari). Kamu masih bisa memakai pertanyaan cepat di bawah, atau tombol bantuan Lumi di setiap soal. Besok kuotanya penuh lagi!';

function penyimpananAman() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Menanyakan ke server apakah chat memakai AI pihak ketiga (untuk pemberitahuan privasi).
 * Mengembalikan true / false, atau null bila tidak diketahui (offline, galat, waktu habis).
 * Tidak memakai kuota.
 */
export async function cekStatusLumi(halaman, { fetchFn = globalThis.fetch, batasWaktu = 5000 } = {}) {
  if (typeof fetchFn !== 'function') return null;
  const pengendali = new AbortController();
  const pewaktu = setTimeout(() => pengendali.abort(), batasWaktu);
  try {
    const respons = await fetchFn(ALAMAT_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'status', halaman }),
      signal: pengendali.signal,
    });
    if (!respons.ok) return null;
    const data = await respons.json();
    return typeof data?.aiAktif === 'boolean' ? data.aiAktif : null;
  } catch {
    return null;
  } finally {
    clearTimeout(pewaktu);
  }
}

/**
 * @param {{ pesan: string, halaman: string, riwayat?: {peran:'siswa'|'lumi', teks:string}[] }} permintaan
 * @param {object} [deps] dapat diganti saat pengujian: fetchFn, penyimpanan, hariIni, online, batasWaktu
 * @returns {Promise<{ balasan: string, sumber: string, sisa: number }>}
 */
export async function tanyaLumi({ pesan, halaman, riwayat = [] }, deps = {}) {
  const {
    fetchFn = globalThis.fetch,
    penyimpanan = penyimpananAman(),
    hariIni = tanggalHariIni(),
    online = globalThis.navigator?.onLine ?? true,
    batasWaktu = BATAS_WAKTU_MS,
  } = deps;

  const teks = String(pesan ?? '').trim().slice(0, PANJANG_MAKS_PESAN);
  const kuota = normalisasiKuota(bacaKuota(penyimpanan), hariIni);
  const sisa = sisaKuota(kuota, hariIni);

  // 1. FAQ lokal
  const faq = cariJawabanFaq(teks, { ambang: 2 });
  if (faq) return { balasan: faq.jawaban, sumber: 'faq', sisa };

  // 2. Kuota
  if (sisa <= 0) return { balasan: PESAN_KUOTA_HABIS, sumber: 'kuota', sisa: 0 };

  // 3. Offline
  if (!online || typeof fetchFn !== 'function') return { balasan: jawabanCadangan(teks), sumber: 'offline', sisa };

  // 4. Server, dengan batas waktu (mencakup sampai isi jawaban selesai dibaca)
  const pengendali = new AbortController();
  let pewaktu;
  const alarm = new Promise((_selesai, gagal) => {
    pewaktu = setTimeout(() => {
      pengendali.abort();
      gagal(Object.assign(new Error('waktu habis'), { jenis: 'sibuk' }));
    }, batasWaktu);
  });

  async function kirimKeServer() {
    let respons;
    try {
      respons = await fetchFn(ALAMAT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'chat', pesan: teks, halaman, riwayat: riwayat.slice(-6) }),
        signal: pengendali.signal,
      });
    } catch {
      // Gagal sebelum ada jawaban: dibatalkan karena lama → sibuk; selain itu koneksi putus → offline
      throw Object.assign(new Error('koneksi'), { jenis: pengendali.signal.aborted ? 'sibuk' : 'offline' });
    }
    // Server menjawab tetapi galat (mis. 500) → internet siswa baik, server yang bermasalah
    if (!respons.ok) throw Object.assign(new Error(`Status ${respons.status}`), { jenis: 'sibuk' });
    let data;
    try {
      data = await respons.json();
    } catch {
      throw Object.assign(new Error('JSON rusak'), { jenis: 'sibuk' });
    }
    if (typeof data?.balasan !== 'string' || !data.balasan.trim()) {
      throw Object.assign(new Error('Balasan kosong'), { jenis: 'sibuk' });
    }
    return data;
  }

  try {
    const data = await Promise.race([kirimKeServer(), alarm]);
    let sisaBaru = sisa;
    if (data.sumber === 'ai') {
      // satu-satunya tempat kuota berkurang
      simpanKuota(tambahPemakaian(kuota, hariIni), penyimpanan);
      sisaBaru = sisa - 1;
    }
    return { balasan: data.balasan, sumber: data.sumber ?? 'mock', sisa: sisaBaru };
  } catch (e) {
    // 5. Gagal: bedakan offline dan sibuk. Kuota TIDAK berkurang.
    return e?.jenis === 'offline'
      ? { balasan: jawabanCadangan(teks), sumber: 'offline', sisa }
      : { balasan: PESAN_SIBUK, sumber: 'sibuk', sisa };
  } finally {
    clearTimeout(pewaktu);
  }
}
