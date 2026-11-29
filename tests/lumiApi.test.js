// tests/lumiApi.test.js
// Menguji kuota harian (src/logic/kuotaLumi.js) dan alur chat (src/services/lumiApi.js).
// fetch & localStorage diganti tiruan, jadi tidak ada internet yang dipakai.
import { describe, it, expect, vi } from 'vitest';
import {
  BATAS_HARIAN,
  KUNCI_KUOTA,
  tanggalHariIni,
  normalisasiKuota,
  sisaKuota,
  tambahPemakaian,
  bacaKuota,
  simpanKuota,
} from '../src/logic/kuotaLumi.js';
import { tanyaLumi, PESAN_KUOTA_HABIS } from '../src/services/lumiApi.js';
import { bolehTanyaLumi, halamanTes } from '../src/logic/aksesLumi.js';

const HARI = '2026-11-29';

function penyimpananTiruan(awal = {}) {
  const isi = { ...awal };
  return { getItem: (k) => isi[k] ?? null, setItem: (k, v) => { isi[k] = v; }, isi };
}

function fetchTiruan(data, ok = true) {
  return vi.fn(async () => ({ ok, status: ok ? 200 : 500, json: async () => data }));
}

const PESAN_BEBAS = 'aku masih bingung dengan soal tangga tadi';

describe('kuota harian', () => {
  it('tanggal lokal berformat YYYY-MM-DD', () => {
    expect(tanggalHariIni(new Date(2026, 10, 9))).toBe('2026-11-09');
  });

  it('batas 5, berkurang satu per pemakaian, kembali penuh di hari baru', () => {
    expect(BATAS_HARIAN).toBe(5);
    let k = null;
    expect(sisaKuota(k, HARI)).toBe(5);
    k = tambahPemakaian(k, HARI);
    k = tambahPemakaian(k, HARI);
    expect(sisaKuota(k, HARI)).toBe(3);
    expect(sisaKuota(k, '2026-11-30')).toBe(5);
  });

  it('data rusak dianggap nol', () => {
    expect(normalisasiKuota({ tanggal: HARI, terpakai: -2 }, HARI).terpakai).toBe(0);
    expect(normalisasiKuota('kacau', HARI).terpakai).toBe(0);
  });

  it('localStorage yang error tidak membuat aplikasi rusak', () => {
    const rusak = { getItem: () => { throw new Error('diblokir'); }, setItem: () => { throw new Error('penuh'); } };
    expect(bacaKuota(rusak)).toBeNull();
    expect(simpanKuota({ tanggal: HARI, terpakai: 1 }, rusak)).toBe(false);
    expect(bacaKuota(penyimpananTiruan({ [KUNCI_KUOTA]: '{bukan json' }))).toBeNull();
  });
});

describe('tanyaLumi', () => {
  it('FAQ dijawab di perangkat TANPA memanggil server dan tanpa kuota', async () => {
    const fetchFn = fetchTiruan({ balasan: 'x', sumber: 'ai' });
    const penyimpanan = penyimpananTiruan();
    const h = await tanyaLumi({ pesan: 'Apa itu tripel pythagoras?', halaman: '/materi' }, { fetchFn, penyimpanan, hariIni: HARI });
    expect(h.sumber).toBe('faq');
    expect(fetchFn).not.toHaveBeenCalled();
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });

  it('kuota habis → server tidak dipanggil', async () => {
    const fetchFn = fetchTiruan({ balasan: 'x', sumber: 'ai' });
    const penyimpanan = penyimpananTiruan({ [KUNCI_KUOTA]: JSON.stringify({ tanggal: HARI, terpakai: 5 }) });
    const h = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/latihan' }, { fetchFn, penyimpanan, hariIni: HARI });
    expect(h).toMatchObject({ sumber: 'kuota', sisa: 0, balasan: PESAN_KUOTA_HABIS });
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('offline → jawaban cadangan tanpa memanggil server', async () => {
    const fetchFn = fetchTiruan({ balasan: 'x', sumber: 'mock' });
    const h = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn, penyimpanan: penyimpananTiruan(), hariIni: HARI, online: false });
    expect(h.sumber).toBe('offline');
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('jaringan putus → offline; server galat → sibuk', async () => {
    const gagal = vi.fn(async () => { throw new Error('jaringan putus'); });
    const h1 = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn: gagal, penyimpanan: penyimpananTiruan(), hariIni: HARI });
    expect(h1.sumber).toBe('offline');
    const h2 = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn: fetchTiruan({}, false), penyimpanan: penyimpananTiruan(), hariIni: HARI });
    expect(h2.sumber).toBe('sibuk'); // server menjawab 500: internet siswa baik, server yang bermasalah
  });

  it('server terlalu lama → dibatalkan, pesan sibuk', async () => {
    const lambat = vi.fn((_url, { signal }) => new Promise((_ok, gagal) => signal.addEventListener('abort', () => gagal(new Error('batal')))));
    const h = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn: lambat, penyimpanan: penyimpananTiruan(), hariIni: HARI, batasWaktu: 10 });
    expect(h.sumber).toBe('sibuk');
  });

  it('jawaban mode mock TIDAK mengurangi kuota', async () => {
    const penyimpanan = penyimpananTiruan();
    const h = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn: fetchTiruan({ balasan: 'Coba ingat rumusnya?', sumber: 'mock' }), penyimpanan, hariIni: HARI });
    expect(h).toMatchObject({ sumber: 'mock', sisa: 5 });
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });

  it('hanya jawaban AI yang mengurangi kuota', async () => {
    const penyimpanan = penyimpananTiruan();
    const h = await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/materi' }, { fetchFn: fetchTiruan({ balasan: 'Sisi mana yang terpanjang?', sumber: 'ai' }), penyimpanan, hariIni: HARI });
    expect(h).toMatchObject({ sumber: 'ai', sisa: 4 });
    expect(JSON.parse(penyimpanan.isi[KUNCI_KUOTA])).toEqual({ tanggal: HARI, terpakai: 1 });
  });

  it('mengirim pesan, halaman, dan riwayat maks. 6 ke /api/lumi', async () => {
    const fetchFn = fetchTiruan({ balasan: 'ok?', sumber: 'mock' });
    const riwayat = Array.from({ length: 9 }, (_, i) => ({ peran: 'siswa', teks: `p${i}` }));
    await tanyaLumi({ pesan: PESAN_BEBAS, halaman: '/latihan', riwayat }, { fetchFn, penyimpanan: penyimpananTiruan(), hariIni: HARI });
    const [url, opsi] = fetchFn.mock.calls[0];
    expect(url).toBe('/api/lumi');
    const body = JSON.parse(opsi.body);
    expect(body).toMatchObject({ mode: 'chat', halaman: '/latihan', pesan: PESAN_BEBAS });
    expect(body.riwayat).toHaveLength(6);
  });
});

describe('akses Tanya Lumi', () => {
  it('hanya Materi, Latihan, Eksplorasi', () => {
    for (const p of ['/materi', '/materi/3', '/latihan', '/eksplorasi']) expect(bolehTanyaLumi(p)).toBe(true);
    for (const p of ['/', '/tes', '/bermain', '/hasil', '/pemanasan', '/materiku']) expect(bolehTanyaLumi(p)).toBe(false);
    expect(halamanTes('/tes')).toBe(true);
    expect(halamanTes('/latihan')).toBe(false);
  });
});
