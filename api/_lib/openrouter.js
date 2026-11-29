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
// Batas waktu TOTAL di server (kirim → terima → baca isi). Harus jauh lebih kecil dari
// batas tunggu di HP (15 detik, src/services/lumiApi.js) agar server selalu menjawab lebih dulu.
export const BATAS_WAKTU_AI_MS = 10000;
export const MAKS_MODEL = 3;
export const PANJANG_MAKS_BALASAN = 600;
export const PANJANG_MIN_BALASAN = 20; // lebih pendek dari ini dianggap tidak bermakna
// Batas token keluaran. Menurut dokumentasi OpenRouter, token "berpikir" (reasoning)
// ikut menghabiskan batas ini; bila habis → finish_reason "length" dan content kosong.
export const MAKS_TOKEN = 800;

/**
 * Galat yang aman ditampilkan di log: hanya kode singkat + info teknis
 * (alasan berhenti & nama model gratis yang dipakai). TANPA key dan TANPA isi pesan siswa.
 */
export class GalatOpenRouter extends Error {
  constructor(kode, info = {}) {
    super(`OpenRouter gagal: ${kode}`);
    this.name = 'GalatOpenRouter';
    this.kode = kode;
    this.info = info;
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
    max_tokens: MAKS_TOKEN,
    temperature: 0.4,
    // Reasoning: berpikir seperlunya (effort "low" ≈ 20% batas token) dan isi pikirannya
    // tidak dikirim balik (exclude). Tidak memakai "none" karena sebagian model menolaknya.
    reasoning: { effort: 'low', exclude: true },
    // Privasi: hanya penyedia yang tidak mengumpulkan/menyimpan data untuk pelatihan
    provider: { data_collection: 'deny' },
  };
}

/** Isi jawaban bisa berupa teks atau daftar potongan { type: 'text', text }. */
export function ambilTeks(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) return content.map((c) => (typeof c === 'string' ? c : c?.text ?? '')).join(' ');
  return '';
}

/**
 * Memotong teks sampai KALIMAT LENGKAP terakhir (diakhiri . ? atau !), maksimal `batas` karakter.
 * Bila tidak ada kalimat lengkap sama sekali → '' (supaya tidak tampil kalimat menggantung).
 * Algoritma: cari posisi tanda akhir kalimat yang paling belakang (pencarian linear dari belakang).
 */
export function potongKeKalimatLengkap(teks, batas = PANJANG_MAKS_BALASAN) {
  const t = String(teks ?? '').trim().slice(0, batas);
  for (let i = t.length - 1; i >= 0; i--) {
    const tandaAkhir = t[i] === '.' || t[i] === '?' || t[i] === '!';
    const sesudahnya = t[i + 1];
    // titik di tengah angka (mis. 2.5) bukan akhir kalimat
    if (tandaAkhir && (sesudahnya === undefined || sesudahnya === ' ' || sesudahnya === ')' || sesudahnya === '"')) {
      return t.slice(0, i + 1).trim();
    }
  }
  return '';
}

/**
 * Merapikan jawaban AI: buang bagian "berpikir", tanda markdown, spasi berlebih,
 * lalu pastikan berakhir di kalimat lengkap dan tidak lebih dari 600 karakter.
 * terpotong = true bila OpenRouter melaporkan finish_reason "length".
 */
export function bersihkanBalasan(teks, { terpotong = false } = {}) {
  const t = String(teks ?? '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<think>[\s\S]*$/gi, '') // bagian berpikir yang tidak sempat ditutup
    .replace(/\*\*|__|`/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  // Jawaban utuh yang pendek dibiarkan; jawaban terpotong/terlalu panjang dipotong ke kalimat lengkap
  if (!terpotong && t.length <= PANJANG_MAKS_BALASAN) return t;
  return potongKeKalimatLengkap(t);
}

/**
 * Memanggil OpenRouter. Mengembalikan teks balasan yang sudah dirapikan,
 * atau melempar GalatOpenRouter (kode: tanpa-kunci, waktu-habis, jaringan, http-429, kosong, ...).
 *
 * BATAS WAKTU mencakup SELURUH proses: mengirim permintaan → menerima kepala jawaban
 * → membaca isi JSON sampai selesai. (Perbaikan bug: dulu pewaktu dimatikan begitu
 * kepala jawaban tiba, sehingga membaca isi jawaban bisa menunggu tanpa batas.)
 * Caranya: Promise.race antara proses permintaan dan "alarm" batas waktu.
 */
export async function panggilOpenRouter(permintaan, env = {}, { fetchFn = globalThis.fetch, batasWaktu = BATAS_WAKTU_AI_MS } = {}) {
  const kunci = String(env.OPENROUTER_API_KEY ?? '').trim();
  if (!kunci) throw new GalatOpenRouter('tanpa-kunci');
  if (typeof fetchFn !== 'function') throw new GalatOpenRouter('tanpa-fetch');

  const body = buatBodyPermintaan(permintaan, daftarModel(env));
  const pengendali = new AbortController();
  let pewaktu;
  const alarm = new Promise((_selesai, gagal) => {
    pewaktu = setTimeout(() => {
      pengendali.abort(); // hentikan koneksi ke OpenRouter
      gagal(new GalatOpenRouter('waktu-habis'));
    }, batasWaktu);
  });

  async function prosesPermintaan() {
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
    }

    if (!respons.ok) throw new GalatOpenRouter(`http-${respons.status}`); // 401, 402, 404, 429, 5xx

    let data;
    try {
      data = await respons.json(); // masih di dalam batas waktu
    } catch {
      throw new GalatOpenRouter(pengendali.signal.aborted ? 'waktu-habis' : 'json-rusak');
    }
    const pilihan = data?.choices?.[0];
    const alasan = pilihan?.finish_reason ?? null; // "stop", "length", "content_filter", "error", ...
    const info = { alasan, model: typeof data?.model === 'string' ? data.model.slice(0, 80) : null };
    if (alasan === 'content_filter' || alasan === 'error') throw new GalatOpenRouter(alasan, info);

    const terpotong = alasan === 'length';
    const teks = bersihkanBalasan(ambilTeks(pilihan?.message?.content), { terpotong });
    // Kosong, atau terlalu pendek untuk bermakna → cadangan (lebih baik daripada kalimat menggantung)
    if (teks.length < PANJANG_MIN_BALASAN) throw new GalatOpenRouter(terpotong ? 'terpotong' : 'kosong', info);
    return teks;
  }

  try {
    return await Promise.race([prosesPermintaan(), alarm]);
  } finally {
    clearTimeout(pewaktu);
  }
}
