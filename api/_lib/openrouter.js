// api/_lib/openrouter.js
// PENGHUBUNG KE OPENROUTER (hanya berjalan di SERVER).
// - API key dibaca HANYA dari env.OPENROUTER_API_KEY, tidak pernah dikirim ke browser
//   dan tidak pernah ditulis ke log atau pesan galat.
// - HANYA model gratis: "openrouter/free" atau ID berakhiran ":free".
// - provider.data_collection = "deny": hanya penyedia yang TIDAK menyimpan/melatih data.
// - Memakai fetch bawaan Node (tanpa package tambahan).
import { buatPromptSistem } from './promptLumi.js';

export const URL_OPENROUTER = 'https://openrouter.ai/api/v1/chat/completions';
export const MODEL_BAWAAN = 'openrouter/free';
export const BATAS_WAKTU_AI_MS = 9000; // < 12 detik batas di perangkat siswa
export const MAKS_MODEL = 3;
export const PANJANG_MAKS_BALASAN = 600;

/** Galat yang aman ditampilkan di log: hanya berisi kode singkat, tanpa key/isi pesan. */
export class GalatOpenRouter extends Error {
  constructor(kode) {
    super(`OpenRouter gagal: ${kode}`);
    this.name = 'GalatOpenRouter';
    this.kode = kode;
  }
}

/** true hanya untuk "openrouter/free" atau "penyedia/nama-model:free". */
export function modelGratis(id) {
  if (typeof id !== 'string') return false;
  const t = id.trim();
  return t === MODEL_BAWAAN || /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._:-]*:free$/i.test(t);
}

/**
 * Daftar model dari env.LUMI_MODELS (dipisah koma). Model yang TIDAK gratis dibuang.
 * Bila kosong / tidak ada yang gratis → ["openrouter/free"].
 */
export function daftarModel(env = {}) {
  const gratis = String(env.LUMI_MODELS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter(modelGratis);
  return gratis.length ? gratis.slice(0, MAKS_MODEL) : [MODEL_BAWAAN];
}

/** Menyusun isi permintaan ke OpenRouter (fungsi murni, mudah diuji). */
export function buatBodyPermintaan({ pesan, riwayat = [], halaman, soal }, models) {
  if (!models.length || !models.every(modelGratis)) throw new GalatOpenRouter('model-tidak-gratis');
  return {
    model: models[0],
    ...(models.length > 1 ? { models } : {}), // cadangan, semuanya tetap gratis
    messages: [
      { role: 'system', content: buatPromptSistem({ halaman, soal }) },
      ...riwayat.map((r) => ({ role: r.peran === 'siswa' ? 'user' : 'assistant', content: r.teks.slice(0, 600) })),
      { role: 'user', content: pesan },
    ],
    max_tokens: 250,
    temperature: 0.4,
    // Privasi: hanya penyedia yang tidak mengumpulkan/menyimpan data untuk pelatihan
    provider: { data_collection: 'deny' },
  };
}

/** Merapikan jawaban AI: buang bagian "berpikir", tanda markdown, dan potong bila terlalu panjang. */
export function bersihkanBalasan(teks) {
  let t = String(teks ?? '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length > PANJANG_MAKS_BALASAN) {
    const potong = t.slice(0, PANJANG_MAKS_BALASAN);
    const akhirKalimat = Math.max(potong.lastIndexOf('. '), potong.lastIndexOf('? '), potong.lastIndexOf('! '));
    t = akhirKalimat > 200 ? potong.slice(0, akhirKalimat + 1) : `${potong.trimEnd()}…`;
  }
  return t;
}

/**
 * Memanggil OpenRouter. Mengembalikan teks balasan yang sudah dirapikan,
 * atau melempar GalatOpenRouter (kode: tanpa-kunci, waktu-habis, jaringan, http-429, kosong, ...).
 */
export async function panggilOpenRouter(permintaan, env = {}, { fetchFn = globalThis.fetch, batasWaktu = BATAS_WAKTU_AI_MS } = {}) {
  const kunci = String(env.OPENROUTER_API_KEY ?? '').trim();
  if (!kunci) throw new GalatOpenRouter('tanpa-kunci');
  if (typeof fetchFn !== 'function') throw new GalatOpenRouter('tanpa-fetch');

  const body = buatBodyPermintaan(permintaan, daftarModel(env));
  const pengendali = new AbortController();
  const pewaktu = setTimeout(() => pengendali.abort(), batasWaktu);

  let respons;
  try {
    respons = await fetchFn(URL_OPENROUTER, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kunci}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://pythapals.vercel.app',
        'X-OpenRouter-Title': 'PythaPals',
      },
      body: JSON.stringify(body),
      signal: pengendali.signal,
    });
  } catch (e) {
    throw new GalatOpenRouter(e?.name === 'AbortError' || pengendali.signal.aborted ? 'waktu-habis' : 'jaringan');
  } finally {
    clearTimeout(pewaktu);
  }

  if (!respons.ok) throw new GalatOpenRouter(`http-${respons.status}`); // 401, 402, 404, 429, 5xx

  let data;
  try {
    data = await respons.json();
  } catch {
    throw new GalatOpenRouter('json-rusak');
  }
  const teks = bersihkanBalasan(data?.choices?.[0]?.message?.content);
  if (!teks) throw new GalatOpenRouter('kosong');
  return teks;
}
