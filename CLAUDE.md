# CLAUDE.md — Panduan untuk Claude Code

## Konteks Proyek
PythaPals: aplikasi web pembelajaran (PWA) Tripel Pythagoras untuk siswa SMP kelas VIII. Tugas mata kuliah Algoritma Pemrograman, S1 Pendidikan Matematika Untirta. Pemilik proyek adalah **pemula** dalam pemrograman dan harus bisa menjelaskan kode kepada dosen.

Dokumen acuan (baca sebelum mengubah sesuatu):
- **PRD.md** — kebutuhan & fitur (sumber kebenaran ruang lingkup)
- **ARCHITECTURE.md** — struktur folder, algoritma, penyimpanan
- **DESIGN.md** — warna, tipografi, pola kartu, animasi
- **ASSESSMENT.md** — bank soal & rubrik
- **TASK.md** — progres; perbarui setelah menyelesaikan tugas

## Aturan Kerja
1. Komunikasi dalam **Bahasa Indonesia sederhana**. Jelaskan apa yang dibuat dan mengapa.
2. Kerjakan **bertahap** sesuai TASK.md. Jangan lanjut ke tahap berikutnya sebelum pemilik proyek memeriksa dan menyetujui.
3. Tanyakan dulu sebelum keputusan penting (menambah pustaka, mengubah struktur folder, menambah backend/database).
4. Jangan menghapus atau menimpa file tanpa penjelasan dan persetujuan.
5. **Jangan mengarang** hasil wawancara, data siswa, isi bahan ajar dosen, atau hasil pengujian.
6. Soal/instrumen buatan Claude ditandai **DRAF** sampai ditinjau dosen.
7. Tidak ada API key atau kredensial di kode. Gunakan `.env.local` (di-gitignore) bila kelak diperlukan.

## Aturan Kode
- React + Vite, **JavaScript** (bukan TypeScript), komponen fungsi + hooks.
- CSS biasa dengan variabel dari `src/styles/tokens.css`; gaya umum di `global.css`. Tidak memakai Tailwind kecuali disetujui.
- Progres dibaca/diubah lewat `useProgres()` dari `src/state/ProgresContext.jsx`.
- Nama file komponen PascalCase (`SegitigaSiku.jsx`); nama fungsi/variabel camelCase dalam Bahasa Indonesia (`cekTripel`, `jumlahBenar`).
- Logika matematika hanya di `src/logic/` sebagai **fungsi murni** (tanpa React, tanpa DOM), dan wajib diuji di `tests/`.
- Isi materi & soal hanya di `src/data/`, bukan ditulis langsung di komponen.
- Komentar singkat berbahasa Indonesia pada bagian yang tidak jelas dengan sendirinya, terutama algoritma (agar mudah dipresentasikan).
- Berikan kode **lengkap** dan sebutkan lokasi file.
- Semua akses `localStorage` dibungkus `try/catch`.
- Animasi harus menghormati `prefers-reduced-motion`.

## Aturan Konten Pembelajaran
- Maks. ±50 kata per kartu materi; satu ilustrasi per konsep.
- Contoh soal ditampilkan langkah demi langkah, dibuka oleh siswa sendiri.
- Warna sisi konsisten: a = biru, b = mint, c (sisi miring) = peach.
- Umpan balik salah harus menyebut **jenis kesalahan** (lihat ARCHITECTURE.md §6), dengan nada menyemangati.
- Soal diurutkan dari mudah ke sulit.
- Selalu periksa ulang setiap angka pada soal & kunci jawaban.

## Perintah
```bash
npm run dev       # server pengembangan
npm run build     # build produksi ke dist/
npm run preview   # mencoba hasil build (termasuk PWA)
npm test          # menjalankan uji Vitest (wajib lolos sebelum menyerahkan perubahan)
npm run ikon      # membuat ulang ikon PWA dari gambar Lumi
```

## Status Dokumen Sumber
- Ada: wawancara siswa S01 (1 siswa), instrumen soal & kisi-kisi literasi matematika (milik pemilik proyek).
- **Tidak ada bahan ajar dosen.** Cakupan materi mengikuti indikator instrumen. Jangan mengatasnamakan materi dari dosen.
- `src/data/instrumen.js` berisi teks instrumen ASLI — **jangan diubah tanpa persetujuan**.
- Angka pada contoh/latihan/permainan harus berbeda dari instrumen (hindari 6-8-10, 6-8-11, 9-12-15, 10-24-26, 7-24-25, 7-24-26) agar pretest–posttest tidak bocor.

## Landasan Teori & Data (dicatat 29 Nov 2026)
- **RMT** (Kinard & Kozulin, 2008) → landasan **model pembelajaran**. Lihat RMT.md.
- **Cognitive Load** → landasan **pengukuran beban kognitif**. Lihat BEBAN_KOGNITIF.md (belum diperbarui; tunggu instruksi).
- **Wawancara S01** → data **kebutuhan siswa** (PRD.md §3).
- **Kuesioner Harian Cognitive Load** (dokumen dosen, 10 butir, skala 1–9) → instrumen yang **kemungkinan** dipakai dalam uji coba. **Belum dikonfirmasi wajib** oleh dosen — jangan diklaim wajib, jangan diubah isinya, jangan dibuat fiturnya sebelum ada konfirmasi.
- Dokumen sumber asli disimpan di `docs/sumber/` (lihat README di sana).

## Maskot
**Lumi** — segitiga siku-siku bercahaya (lihat DESIGN.md §2). Pakai komponen `<Lumi ekspresi="menyapa|berpikir|semangat|bangga" />`.

## Lumi Hibrida (dicatat 29 Nov 2026)
- Status: Tahap 2 (tutor aturan), 3 (server mock), dan 4 (OpenRouter, kode) selesai. AI aktif hanya jika `LUMI_MODE=ai` + key. **Hanya** model `openrouter/free` / `…:free`; `provider.data_collection: "deny"`; data pribadi disamarkan (`api/_lib/privasi.js`); percakapan tidak disimpan di mana pun.
- Tutor (mode `tutor`) tidak pernah memakai AI. Chat yang mirip soal pretest (`miripSoalInstrumen`) atau di luar topik tidak dikirim ke AI. Jika AI gagal → sumber `cadangan` (tanpa kuota).
- Tutor: `src/logic/tutor.js` + `src/data/bantuanLumi.js`; UI `src/components/lumi/PanelBantuan.jsx`. Petunjuk **tidak boleh** menyebut jawaban akhir (dijaga `tests/tutor.test.js`).
- "Tanya Lumi" hanya di Materi, Latihan, Eksplorasi (`src/logic/aksesLumi.js`); server menolak halaman `/tes` (403).
- Kuota lunak 5 permintaan AI/perangkat/hari; FAQ, mock, dan tutor aturan tidak memakai kuota.
- API key hanya di Vercel Environment Variables & `.env.local`. Tanpa awalan `VITE_`. Jangan pernah di kode/GitHub.
- Kode server di `api/`; bagian bersama di `api/_lib/` (bukan rute publik). Uji lokal lewat `scripts/vite-plugin-lumi.mjs`.
