# API — PythaPals

Versi 0.1 · Selaras dengan ARCHITECTURE.md v0.1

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
