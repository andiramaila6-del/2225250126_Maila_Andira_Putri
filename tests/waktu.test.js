// tests/waktu.test.js
// Menguji BATAS WAKTU Lumi (server & HP), pesan status (offline / sibuk / cadangan),
// pesan "masih berpikir", dan memastikan kuota siswa tidak berkurang saat AI gagal.
// Semua tanpa internet: fetch diganti tiruan, batas waktu diperkecil (milidetik).
import { describe, it, expect, vi } from 'vitest';
import { prosesLumi } from '../api/_lib/inti.js';
import { panggilOpenRouter, BATAS_WAKTU_AI_MS } from '../api/_lib/openrouter.js';
import {
  tanyaLumi,
  pesanMenunggu,
  LABEL_SUMBER,
  BATAS_WAKTU_MS,
  JEDA_MASIH_BERPIKIR_MS,
  PESAN_SIBUK,
} from '../src/services/lumiApi.js';
import { KUNCI_KUOTA } from '../src/logic/kuotaLumi.js';

const ENV_AI = { LUMI_MODE: 'ai', OPENROUTER_API_KEY: 'sk-or-v1-KUNCI-PALSU-UNTUK-UJI-WAKTU' };
const HARI = '2026-11-30';
const PESAN = 'bagaimana cara mencari sisi miring?'; // untuk server (prosesLumi)
// Untuk HP (tanyaLumi): pertanyaan yang TIDAK terjawab FAQ lokal, agar benar-benar dikirim ke server
const PESAN_HP = 'aku masih bingung dengan soal tangga tadi';
const chat = { mode: 'chat', pesan: PESAN, halaman: '/materi' };
const JAWABAN_AI = { model: 'contoh/model:free', choices: [{ finish_reason: 'stop', message: { content: 'Coba kuadratkan dulu kedua sisinya. Berapa hasilnya?' } }] };

const tunda = (ms) => new Promise((r) => setTimeout(r, ms));
const tidakPernahSelesai = () => new Promise(() => {});

function penyimpananTiruan(awal = {}) {
  const isi = { ...awal };
  return { getItem: (k) => isi[k] ?? null, setItem: (k, v) => { isi[k] = v; }, isi };
}

describe('anggaran waktu server & HP sinkron', () => {
  it('server 10 detik, HP 15 detik: server selalu selesai lebih dulu (selisih ≥ 3 detik untuk jaringan)', () => {
    expect(BATAS_WAKTU_AI_MS).toBe(10000);
    expect(BATAS_WAKTU_MS).toBe(15000);
    expect(BATAS_WAKTU_MS - BATAS_WAKTU_AI_MS).toBeGreaterThanOrEqual(3000);
  });
});

describe('BUG timeout server: batas waktu harus mencakup membaca isi JSON', () => {
  it('kepala jawaban cepat tetapi isi JSON tidak pernah datang → waktu-habis dalam batas', async () => {
    // Inilah bug lama: fetch selesai (header tiba), lalu respons.json() menunggu tanpa batas
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: tidakPernahSelesai }));
    const mulai = Date.now();
    await expect(panggilOpenRouter({ pesan: PESAN, halaman: '/materi' }, ENV_AI, { fetchFn, batasWaktu: 40 })).rejects.toMatchObject({ kode: 'waktu-habis' });
    expect(Date.now() - mulai).toBeLessThan(1000);
  });

  it('isi JSON datang SETELAH batas → tetap cadangan (hasil terlambat dibuang)', async () => {
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: async () => { await tunda(150); return JAWABAN_AI; } }));
    const catatGalat = vi.fn();
    const h = await prosesLumi(chat, ENV_AI, { fetchFn, batasWaktu: 40, catatGalat });
    expect(h.data.sumber).toBe('cadangan');
    expect(catatGalat.mock.calls[0][0]).toBe('waktu-habis');
  });

  it('kepala jawaban sendiri lambat → waktu-habis, koneksi ke OpenRouter dibatalkan', async () => {
    let dibatalkan = false;
    const fetchFn = vi.fn((_u, { signal }) => new Promise((_ok, gagal) => signal.addEventListener('abort', () => { dibatalkan = true; gagal(Object.assign(new Error('x'), { name: 'AbortError' })); })));
    const h = await prosesLumi(chat, ENV_AI, { fetchFn, batasWaktu: 30, catatGalat: () => {} });
    expect(h.data.sumber).toBe('cadangan');
    expect(dibatalkan).toBe(true);
  });

  it('jawaban lambat tetapi masih di dalam batas → tetap dijawab AI', async () => {
    const fetchFn = vi.fn(async () => { await tunda(20); return { ok: true, status: 200, json: async () => { await tunda(20); return JAWABAN_AI; } }; });
    const h = await prosesLumi(chat, ENV_AI, { fetchFn, batasWaktu: 500 });
    expect(h.data).toEqual({ balasan: 'Coba kuadratkan dulu kedua sisinya. Berapa hasilnya?', sumber: 'ai' });
  });
});

describe('HP: batas waktu juga mencakup isi jawaban', () => {
  it('server mengirim kepala tetapi isi tidak pernah datang → sibuk dalam batas', async () => {
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: tidakPernahSelesai }));
    const mulai = Date.now();
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { fetchFn, penyimpanan: penyimpananTiruan(), hariIni: HARI, batasWaktu: 40 });
    expect(h).toMatchObject({ sumber: 'sibuk', balasan: PESAN_SIBUK, sisa: 5 });
    expect(Date.now() - mulai).toBeLessThan(1000);
  });

  it('ujung ke ujung: OpenRouter macet → server menjawab cadangan SEBELUM HP berhenti menunggu', async () => {
    const fetchOpenRouter = vi.fn(async () => ({ ok: true, status: 200, json: tidakPernahSelesai }));
    // fetch HP diarahkan ke server sungguhan (prosesLumi) dengan batas server 40 ms
    const fetchHp = vi.fn(async (_url, { body }) => {
      const { status, data } = await prosesLumi(JSON.parse(body), ENV_AI, { fetchFn: fetchOpenRouter, batasWaktu: 40, catatGalat: () => {} });
      return { ok: status === 200, status, json: async () => data };
    });
    const penyimpanan = penyimpananTiruan();
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { fetchFn: fetchHp, penyimpanan, hariIni: HARI, batasWaktu: 400 });
    expect(h.sumber).toBe('cadangan'); // bukan "offline" atau "sibuk"
    expect(h.sisa).toBe(5);
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });
});

describe('pesan status dibedakan sesuai penyebab', () => {
  const kasus = [
    ['HP offline', { online: false, fetchFn: vi.fn() }, 'offline'],
    ['koneksi putus (fetch gagal)', { fetchFn: vi.fn(async () => { throw new TypeError('Failed to fetch'); }) }, 'offline'],
    ['server galat 500', { fetchFn: vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) })) }, 'sibuk'],
    ['server galat 502', { fetchFn: vi.fn(async () => ({ ok: false, status: 502, json: async () => ({}) })) }, 'sibuk'],
    ['JSON rusak dari server', { fetchFn: vi.fn(async () => ({ ok: true, status: 200, json: async () => { throw new Error('x'); } })) }, 'sibuk'],
    ['balasan kosong dari server', { fetchFn: vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ balasan: ' ', sumber: 'ai' }) })) }, 'sibuk'],
    ['HP berhenti menunggu', { fetchFn: vi.fn((_u, { signal }) => new Promise((_ok, gagal) => signal.addEventListener('abort', () => gagal(new Error('batal'))))), batasWaktu: 20 }, 'sibuk'],
    ['server memakai cadangan', { fetchFn: vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ balasan: 'Coba ingat rumusnya?', sumber: 'cadangan' }) })) }, 'cadangan'],
  ];

  it.each(kasus)('%s → %s, kuota tidak berkurang', async (_nama, deps, sumber) => {
    const penyimpanan = penyimpananTiruan();
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { penyimpanan, hariIni: HARI, ...deps });
    expect(h.sumber).toBe(sumber);
    expect(h.sisa).toBe(5);
    expect(h.balasan.length).toBeGreaterThan(0);
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });

  it('label offline, sibuk, dan cadangan berbeda', () => {
    const label = [LABEL_SUMBER.offline, LABEL_SUMBER.sibuk, LABEL_SUMBER.cadangan];
    expect(new Set(label).size).toBe(3);
    expect(LABEL_SUMBER.sibuk).toContain('sibuk');
    expect(LABEL_SUMBER.offline).toContain('offline');
  });

  it('pesan sibuk tidak menyuruh mengecek internet (internet siswa baik-baik saja)', () => {
    expect(PESAN_SIBUK).toContain('sibuk');
    expect(PESAN_SIBUK).not.toMatch(/tidak bisa terhubung|internet/i);
  });
});

describe('kuota', () => {
  it.each(['mock', 'aturan', 'cadangan', 'faq'])('jawaban server bersumber %s → kuota tetap', async (sumber) => {
    const penyimpanan = penyimpananTiruan();
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ balasan: 'Coba ingat rumusnya?', sumber }) }));
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { fetchFn, penyimpanan, hariIni: HARI });
    expect(h.sisa).toBe(5);
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });

  it('hanya jawaban AI yang berhasil mengurangi kuota (satu kali)', async () => {
    const penyimpanan = penyimpananTiruan();
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ balasan: 'Sisi mana yang terpanjang?', sumber: 'ai' }) }));
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { fetchFn, penyimpanan, hariIni: HARI });
    expect(h.sisa).toBe(4);
    expect(JSON.parse(penyimpanan.isi[KUNCI_KUOTA])).toEqual({ tanggal: HARI, terpakai: 1 });
  });

  it('jawaban AI yang tiba setelah HP berhenti menunggu TIDAK mengurangi kuota', async () => {
    const penyimpanan = penyimpananTiruan();
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: async () => { await tunda(100); return { balasan: 'Terlambat?', sumber: 'ai' }; } }));
    const h = await tanyaLumi({ pesan: PESAN_HP, halaman: '/materi' }, { fetchFn, penyimpanan, hariIni: HARI, batasWaktu: 20 });
    expect(h.sumber).toBe('sibuk');
    await tunda(150); // tunggu sampai jawaban terlambat benar-benar tiba
    expect(penyimpanan.isi[KUNCI_KUOTA]).toBeUndefined();
  });
});

describe('pesan "masih berpikir"', () => {
  it('muncul setelah ±6 detik menunggu', () => {
    expect(JEDA_MASIH_BERPIKIR_MS).toBe(6000);
    expect(pesanMenunggu(0)).toBe('Lumi sedang berpikir…');
    expect(pesanMenunggu(5999)).toBe('Lumi sedang berpikir…');
    expect(pesanMenunggu(6000)).toBe('Lumi masih berpikir, tunggu sebentar ya...');
  });

  it('jeda "masih berpikir" lebih pendek dari batas tunggu HP', () => {
    expect(JEDA_MASIH_BERPIKIR_MS).toBeLessThan(BATAS_WAKTU_AI_MS);
  });
});
