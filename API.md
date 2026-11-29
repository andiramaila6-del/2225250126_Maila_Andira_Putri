# API — PythaPals

Versi 0.2 · Selaras dengan ARCHITECTURE.md v0.2 · Diperbarui 29 Nov 2026

> **Pembaruan 29 Nov 2026:** PythaPals kini punya **satu** fungsi server kecil, `POST /api/lumi`, untuk chat Lumi (§0).
> Progres siswa tetap di `localStorage`; **tetap tanpa database dan tanpa Supabase**.
> Bagian §1 di bawah adalah keputusan awal v1 dan tetap berlaku untuk semua fitur selain chat Lumi.

## 0. Server Lumi — `POST /api/lumi` (mode mock / mode AI)

**Tempat berjalan:** Vercel Serverless Function `api/lumi.js` (domain yang sama dengan aplikasi, jadi tanpa CORS).
Di laptop, `npm run dev` menjalankan kode yang sama lewat plugin `scripts/vite-plugin-lumi.mjs`. Vercel CLI tidak diperlukan.

**Mode server** (`tentukanModeServer`, `api/_lib/inti.js`):
- `ai` **hanya jika** `LUMI_MODE=ai` **dan** `OPENROUTER_API_KEY` terisi.
- Selain itu `mock` (tanpa AI). Mengubah `LUMI_MODE` menjadi `mock` mematikan AI tanpa mengubah kode. Di Vercel perlu redeploy setelah env diubah.

**Mode AI (OpenRouter)** hanya dipakai untuk **chat bebas**. Tutor RMT (mode `tutor`) **selalu** berbasis aturan.
- **Model:** bawaannya `openrouter/free`. `LUMI_MODELS` (opsional, maks. 3) hanya menerima `openrouter/free` atau ID berakhiran `:free`; model lain dibuang oleh kode. Model berbayar tidak pernah dipakai.
- **Privasi permintaan:** `provider: { data_collection: "deny" }`, artinya hanya penyedia yang tidak menyimpan atau melatih model dengan data. Nama, email, no. HP, nama sekolah, dan angka panjang (NIS/NISN) disamarkan dulu (`api/_lib/privasi.js`). PythaPals tidak menyimpan percakapan di mana pun.
- **Batas OpenRouter (tanpa top-up):** 20 permintaan/menit dan 50/hari untuk **seluruh** akun; jika terlampaui → 429.
- **Tidak dikirim ke AI:** pertanyaan di luar topik (di awal percakapan) dan pertanyaan yang memuat ≥ 2 angka dari satu soal pretest/posttest (`miripSoalInstrumen`, membaca `instrumen.js` tanpa mengubahnya). Keduanya dijawab sopan oleh aturan (sumber `aturan`).
- **Jika OpenRouter gagal** (429, 401, 402, 404, 5xx, jaringan, jawaban kosong/terpotong, atau **waktu habis 10 detik**: batas ini mencakup seluruh proses sampai isi jawaban selesai dibaca) → jawaban mode uji dengan sumber `cadangan`. Log hanya mencatat kode galat, tanpa key dan tanpa isi pesan.

### Permintaan
```json
{
  "mode": "chat",
  "pesan": "cara cari sisi miring?",
  "halaman": "/materi",
  "konteks": { "idSoal": "2.2", "tingkat": 1, "kodeKesalahan": "lupaAkar" },
  "riwayat": [{ "peran": "siswa", "teks": "..." }]
}
```
| Kolom | Aturan |
|---|---|
| `mode` | `"chat"`, `"tutor"`, atau `"status"` (menanyakan apakah AI aktif → `{ "aiAktif": true/false }`, untuk pemberitahuan privasi) |
| `pesan` | wajib untuk chat, 1–300 karakter |
| `halaman` | wajib, diawali `/` |
| `konteks` | opsional; `idSoal` wajib untuk tutor. Isinya id soal latihan (`"2.3"`) atau kartu coba materi (`"materi:<bagian>:<urutanKartu>"`). `tingkat` bernilai 0–4 |
| `riwayat` | opsional, maks. 6 pesan, `peran`: `siswa` atau `lumi` |

### Respons
| Status | Isi | Kapan |
|---|---|---|
| 200 | `{ "balasan": "...", "sumber": "mock" / "aturan" / "ai" / "cadangan" }` (+ `tingkat` untuk tutor) | berhasil |
| 400 | `{ "galat": "..." }` | input tidak valid |
| 403 | `{ "galat": "..." }` | `halaman` diawali `/tes`: Lumi tidak membantu pretest/posttest |
| 405 | `{ "galat": "..." }` | metode selain POST |
| 500 | `{ "galat": "..." }` | gangguan server (detail tidak ditampilkan) |

Semua respons memakai header `Cache-Control: no-store`. Service worker PWA tidak melayani `/api/*` dari cache.

### Pengaman
- **Tidak membocorkan jawaban:** balasan diperiksa terhadap kunci soal (`api/_lib/pengaman.js`). Jika balasan menyebut kunci, balasan diganti dengan petunjuk dari tutor berbasis aturan.
- **API key** hanya dibaca dari `process.env.OPENROUTER_API_KEY` di server. Tempatnya hanya di Environment Variables Vercel dan di `.env.local` di laptop (diabaikan Git). Variabel ini **tidak boleh** memakai awalan `VITE_`. Uji otomatis memastikan nilai key tidak pernah muncul di respons.

### Alur di perangkat siswa (`src/services/lumiApi.js`)
1. **FAQ lokal**: jika cocok, dijawab langsung (sumber `faq`). Tidak memakai kuota dan bisa offline.
2. **Kuota lunak**: 5 pertanyaan AI per perangkat per hari (`localStorage` kunci `pythapals:lumi-kuota`).
3. **Offline** (HP tidak tersambung): pesan offline, sumber `offline`.
4. **Kirim ke `/api/lumi`** dengan batas tunggu **15 detik**, mencakup sampai isi jawaban selesai dibaca. Server sendiri selesai paling lama sekitar 11 detik, jadi server selalu memberi hasil lebih dulu. Setelah **6 detik** menunggu, chat menampilkan "Lumi masih berpikir, tunggu sebentar ya...".
5. **Gagal**, dibedakan menurut penyebabnya:

| Keadaan | Sumber | Label |
|---|---|---|
| HP offline / koneksi putus | `offline` | 📴 Lumi offline |
| HP berhenti menunggu (> 15 detik), server galat (5xx), atau jawaban server rusak/kosong | `sibuk` | ⏳ Lumi sedang sibuk |
| Server menjawab, tetapi AI gagal/lambat sehingga dipakai jawaban mode uji | `cadangan` | 🧭 Lumi (tanpa AI) |

Kuota hanya berkurang jika `sumber === "ai"`. FAQ, mode mock, jawaban `aturan`, `cadangan`, `offline`, `sibuk`, dan tutor berbasis aturan tidak mengurangi kuota. Jawaban AI yang tiba setelah HP berhenti menunggu juga tidak dihitung.

Saat chat dibuka, aplikasi memanggil `mode: "status"`. Pemberitahuan "pertanyaan bebas dapat diproses oleh layanan AI pihak ketiga (OpenRouter)" tampil **kecuali** server memastikan AI tidak aktif.


## 1. Keputusan untuk Versi 1: **Tidak Ada Backend**

PythaPals v1 **tidak memakai API, FastAPI, maupun Supabase.**

| Kebutuhan | Dipenuhi oleh |
|---|---|
| Menghitung & memeriksa tripel | Fungsi JavaScript di `src/logic/pythagoras.js` |
| Menyimpan skor & riwayat | `localStorage` di perangkat siswa |
| Materi & soal | File data di `src/data/` |

**Alasan:**
1. Seluruh perhitungan cukup ringan untuk browser.
2. Tidak perlu akun siswa untuk tugas ini.
3. Lebih sedikit hal yang bisa gagal saat presentasi (tidak bergantung internet/server).
4. Tidak ada API key atau kredensial yang harus dijaga.

**Konsekuensi:** progres hanya tersimpan di satu perangkat/browser; guru tidak bisa melihat hasil siswa dari jarak jauh.

## 2. Rancangan Opsional (versi berikutnya, **belum dibuat**)

Hanya dikerjakan bila Anda/dosen memerlukan rekap hasil seluruh siswa.

### 2.1 Supabase (disarankan bila butuh database)

Supabase adalah layanan database PostgreSQL siap pakai. Frontend bisa langsung menyimpan data ke Supabase **tanpa** FastAPI.

Tabel yang diusulkan:

```sql
create table hasil_latihan (
  id            uuid primary key default gen_random_uuid(),
  kode_siswa    text not null,          -- kode anonim, mis. "S01", bukan nama asli
  kelas         text,
  level         smallint not null,      -- 1, 2, atau 3
  benar         smallint not null,
  total         smallint not null,
  nilai         numeric(5,2) not null,
  jenis_skor    text not null,          -- 'otomatis' atau 'penilaian_diri'
  dibuat_pada   timestamptz default now()
);
```

Konfigurasi yang dibutuhkan:
- Proyek Supabase baru → ambil **Project URL** dan **anon public key**.
- Simpan di file `.env.local` (tidak ikut diunggah ke GitHub):
  ```
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...
  ```
- Aktifkan **Row Level Security**: siswa hanya boleh `insert`; hanya guru (login) yang boleh `select`.

### 2.2 FastAPI (hanya bila ada pemrosesan yang tidak bisa di browser)

Saat ini tidak ada kebutuhan seperti itu. Bila kelak dibutuhkan, endpoint yang masuk akal:

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/tripel/cek?a=6&b=8&c=10` | Memeriksa tripel (sama dengan logika frontend) |
| `GET` | `/api/tripel/daftar?batas=100` | Daftar tripel hingga batas tertentu |
| `POST` | `/api/hasil` | Menyimpan hasil latihan |
| `GET` | `/api/rekap?kelas=VIII-A` | Rekap nilai per kelas (khusus guru) |

Contoh respons `GET /api/tripel/cek?a=6&b=8&c=10`:

```json
{ "urut": [6, 8, 10], "adalah_tripel": true, "jumlah_kuadrat": 100, "kuadrat_c": 100 }
```

## 3. Privasi

Bila database dipakai: gunakan kode siswa anonim, jangan simpan nama lengkap, NIS, atau foto. Minta persetujuan guru/sekolah sebelum mengumpulkan data siswa.
