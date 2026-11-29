# RMT.md — Rigorous Mathematical Thinking dalam PythaPals

Versi 0.1 (draf, menunggu persetujuan) · 29 November 2026

## Sumber

> Kinard, J. T., & Kozulin, A. (2008). *Rigorous Mathematical Thinking: Conceptual Formation in the Mathematics Classroom*. New York: Cambridge University Press. ISBN 978-0-521-87685-8 (hardback), 978-0-521-70026-9 (paperback).

- Berkas yang dibaca: PDF buku milik pemilik proyek, disimpan di `docs/sumber/` (tidak diunggah ke GitHub karena berhak cipta).
- **Nomor halaman = nomor halaman cetak buku**, bukan nomor halaman file PDF (halaman 1 buku = halaman ke-9 PDF).
- Isi buku ditulis sebagai **ringkasan/parafrase dengan bahasa sendiri** (Bahasa Indonesia), tanpa kutipan kalimat panjang. Nomor halaman dicantumkan agar bisa dicek ke buku aslinya. Istilah teknis dari buku tetap ditulis dalam bahasa Inggris dan dicetak miring.

### Cara membaca dokumen ini

| Penanda | Artinya |
|---|---|
| 📖 **Referensi** | Isi berasal dari buku. Halaman dicantumkan. |
| 💡 **Usulan** | Penafsiran atau rancangan untuk PythaPals. **Bukan** isi buku. |
| ⚠️ **Batas** | Hal yang **tidak** dibahas oleh buku |

⚠️ **Batas umum:**
- Buku ini **tidak membahas Teorema Pythagoras atau Tripel Pythagoras.** Contoh di buku antara lain pecahan, fungsi, pembulatan, dan gerak benda jatuh.
- Buku ini **tidak membahas chatbot atau AI.** Mediator dalam buku adalah **guru (manusia)**. Komputer hanya disebut sekilas dalam konteks *dynamic assessment* (hlm. 61).

Jadi, semua penerapan pada Tripel Pythagoras dan Lumi dalam dokumen ini adalah **usulan**.

---

## Bagian A — Isi Teori (📖 Referensi)

### A1. Masalah yang ingin dijawab RMT

📖 Buku dibuka dengan soal jebakan: di sebuah kapal ada sejumlah domba dan kambing, lalu ditanyakan umur kaptennya. Soal ini tidak bisa dijawab dari angka yang ada. Lebih dari 60% siswa mencoba menjawabnya dengan menggabungkan angka-angka di soal. Menurut penulis, kesulitan utama siswa bukan pada pengetahuan matematika, tetapi pada **fungsi kognitif umum**: siswa tidak mengorientasikan diri pada data, tidak membandingkan, dan tidak merumuskan masalah (hlm. 1).

📖 Menurut penulis, siswa sering gagal dalam matematika bukan karena kurang pengetahuan matematika tertentu. Penyebabnya adalah belum berkembangnya fungsi kognitif prasyarat, yaitu menganalisis, merencanakan, dan merefleksi (hlm. 7).

### A2. Dua landasan teori

📖 RMT dibangun di atas dua teori (hlm. 2, 8):
1. **Teori alat psikologis (*psychological tools*) dari Vygotsky.** Alat simbolik budaya, misalnya tanda, simbol, rumus, tabel, dan diagram, diinternalisasi siswa menjadi alat berpikir di dalam dirinya (hlm. 6, 54).
2. **Pengalaman belajar termediasi (*Mediated Learning Experience*, MLE) dari Feuerstein.** Seorang mediator "menempatkan diri" di antara stimulus dan anak. Ia memilih, menonjolkan, mengulang, dan menafsirkan stimulus itu (hlm. 51, 74).

📖 Ada tiga bentuk mediasi: melalui **manusia lain**, melalui **alat simbolik**, dan melalui **aktivitas belajar yang dirancang khusus** (hlm. 6, 50–51).

### A3. Fungsi kognitif

📖 Fungsi kognitif adalah tindakan berpikir tertentu yang dilakukan siswa dengan sengaja, sadar, dan terarah (hlm. 9).

📖 Setiap fungsi kognitif punya tiga komponen (hlm. 33, 84–85):
- **Konseptual**: apa makna tindakan itu.
- **Aksi**: bagaimana tindakan itu dilakukan.
- **Motivasional**: kesadaran akan manfaat tindakan itu.

Contohnya *comparing*. Langkahnya: (1) pilih dulu dimensi pembanding, (2) uraikan tiap objek menurut dimensi itu, (3) baru cari persamaan dan perbedaannya (hlm. 84; contoh lengkap di hlm. 130–131).

📖 Fungsi kognitif dibagi menjadi tiga level (Tabel 4.1, hlm. 86–88). Fungsi yang paling relevan untuk Tripel Pythagoras (*pemilihan ini adalah usulan; daftar dan definisinya dari buku*):

| Level | Fungsi (nama asli) | Definisi ringkas (parafrase) |
|---|---|---|
| 1 – Berpikir kualitatif umum | *Labeling-visualizing* | Memberi nama berdasarkan ciri penting sambil membayangkan bentuknya |
| | *Comparing* | Mencari persamaan dan perbedaan |
| | *Searching systematically …* | Mencari informasi lengkap secara terencana |
| | *Encoding-decoding* | Memasukkan makna ke dalam simbol / mengambil makna dari simbol |
| 2 – Berpikir kuantitatif dan presisi | *Conserving constancy* | Mengenali apa yang tetap ketika hal lain berubah |
| | *Analyzing-integrating* | Memecah keseluruhan menjadi bagian / menyusun bagian menjadi keseluruhan |
| | *Being precise* | Berusaha fokus dan tepat |
| 3 – Berpikir relasional-logis matematis | *Activating prior mathematically related knowledge* | Memanggil pengetahuan matematika sebelumnya |
| | *Providing and articulating mathematical logical evidence* | Memberi bukti yang masuk akal secara matematis |
| | *Defining the problem* | Melihat di balik permukaan untuk tahu persis apa yang harus dikerjakan |
| | *Inferential-hypothetical thinking* | Membuat dugaan, lalu mencari bukti untuk mendukung atau menolaknya |
| | *Mathematical inductive-deductive thinking* | Dari contoh-contoh ke aturan umum, dan dari aturan umum ke kasus khusus |
| | *Elaborating mathematical activity through cognitive categories* | Merefleksikan dan mengungkapkan prinsip matematis secara lisan atau tertulis |

📖 Fungsi yang ditulis dengan tanda hubung, misalnya *analyzing-integrating*, adalah pasangan yang saling melengkapi. Contohnya, menjumlah dan mengurangi bukan dua peristiwa yang terpisah (hlm. 89–90, 132–134).

📖 Feuerstein memetakan fungsi kognitif yang lemah pada tiga fase tindakan mental (hlm. 81–82):
- **Input**: kurang eksplorasi, sehingga informasi penting tidak tertangkap.
- **Elaborasi**: tidak terbiasa menguji dugaan, sehingga kembali memakai strategi lama yang salah.
- **Output**: jawaban yang benar disampaikan secara "egosentris" sehingga tidak dikenali orang lain.

### A4. Alat psikologis khusus matematika

📖 Ada empat kategori alat (hlm. 28):
1. Tanda dan simbol
2. Pengorganisasi grafis/simbolik, seperti sistem bilangan, garis bilangan, tabel, dan bidang koordinat x-y
3. Rumus dan persamaan
4. Bahasa matematika

📖 Setiap alat punya **hubungan struktur–fungsi**: struktur alat menentukan kegunaannya (hlm. 11, 108). Masalah dalam pengajaran adalah alat-alat ini dianggap sebagai *isi* pelajaran, bukan *alat berpikir* (hlm. 3, 108).

📖 Penulis lebih memilih istilah *symbolic tools* (alat simbolik) daripada "representasi". Istilah ini menonjolkan peran aktif simbol dalam membentuk penalaran matematika siswa (hlm. 109).

📖 Contoh-contoh alat:
- **Garis bilangan** harus diajarkan sebagai alat untuk analisis, perencanaan, dan refleksi, bukan representasi pasif (hlm. 58). Siswa yang sudah menginternalisasinya dapat "melihat" garis bilangan di kepala tanpa gambar (vinyet pembulatan, hlm. 165–166).
- **Tabel** punya dua fungsi: mengelompokkan data menurut kategori yang lebih umum, dan memisahkan yang diketahui dari yang belum diketahui (hlm. 98).
- **Tanda sama dengan (=)** menuntut kesetaraan kuantitas dan konsep di kedua ruas (hlm. 31–32).
- Akar kuadrat (√) tercantum sebagai simbol hubungan kuantitatif (Tabel 5.2, hlm. 111).
- Skema **bagian–keseluruhan "∧"** membantu siswa melihat struktur yang sama di balik soal-soal yang tampak berbeda (hlm. 69–70).

📖 **Bahasa matematika** punya dua fungsi: sebagai alat untuk mengungkapkan pikiran dan sebagai media untuk membentuk pikiran. Karena itu siswa didorong mengungkapkan proses berpikirnya secara lisan dan tertulis (hlm. 32, 116–118).

### A5. Kriteria Mediated Learning Experience

📖 Tiga kriteria universal (hlm. 8, 77–81):

| Kriteria | Isi (parafrase) | Halaman |
|---|---|---|
| ***Intentionality / reciprocity*** | Mediator sengaja menarik dan menjaga perhatian siswa, menyesuaikan tugas agar terjangkau, dan siswa sadar bahwa interaksi itu disengaja | 77–78 |
| ***Transcendence*** | Melampaui situasi "di sini dan sekarang"; menghubungkan dengan kategori atau sistem yang lebih luas; transfer tidak terjadi spontan dan perlu diajarkan | 78–80 |
| ***Mediation of meaning*** | Menjelaskan *mengapa* sebuah langkah dilakukan, bukan sekadar "karena ada di kurikulum" | 80–81 |

📖 Kriteria tambahan ***mediation of the feeling of competence*** adalah menonjolkan bagian yang sudah benar dan menjelaskan mengapa benar, sehingga siswa yakin: kalau tugas ini berhasil, tugas berikutnya pun pasti bisa (hlm. 81).

### A6. Aktivitas belajar (*Learning Activity*) dan refleksi

📖 Inti *Learning Activity* (LA) terdiri atas tiga unsur: menganalisis tugas, merencanakan tindakan, dan merefleksi (hlm. 8; lihat juga hlm. 65).

📖 Aktivitas belajar matematika meliputi lima hal: orientasi pada materi, mengubah materi menjadi masalah, merencanakan penyelesaian, merefleksikan strategi, dan menilai diri (hlm. 25).

📖 Konsep "ilmiah" (*scientific concepts*) bersifat teoretis, generatif, dan sistemik (hlm. 25, 27).

📖 Ada tiga aspek refleksi (Zuckerman, dikutip hlm. 8, 65–66):
1. Mengenali tujuan, cara, dan sarana dari tindakan.
2. Memahami sudut pandang orang lain.
3. Menilai diri dengan kriteria yang jelas.

📖 Tingkat penalaran menurut Atahanov: pra-analitis/empiris → analitis → perencanaan → reflektif (hlm. 70–72).

### A7. Tiga fase proses RMT

📖 (hlm. 122–123). Penulis menegaskan urutannya tidak kaku dan linear (hlm. 124).

| Fase | Langkah |
|---|---|
| **I. Pengembangan kognitif** | (1) siswa dimediasi untuk mengapropriasi model dalam tugas kognitif sebagai alat psikologis umum; (2) siswa memakai alat itu untuk membangun proses kognitif tingkat tinggi |
| **II. Isi sebagai proses** | (1) membangun konsep dasar dari pengalaman dan bahasa sehari-hari; (2) menemukan dan merumuskan pola serta hubungan matematis; (3) mengapropriasi alat psikologis khusus matematika |
| **III. Latihan konstruksi konsep** | memakai setiap alat untuk mengatur fungsi kognitif dalam membangun pemahaman konsep |

### A8. Rigor

📖 *Mental rigor* diartikan sebagai kualitas berpikir yang tampak saat siswa terlibat secara kritis dengan materi karena dorongan yang kuat dan gigih untuk mengetahui serta memahami secara mendalam (hlm. 4; diulang di hlm. 32–33).

📖 Ciri berpikir rigor: fokus yang tajam; definisi yang jelas dan lengkap; ciri-ciri penting yang terurai; presisi dan akurasi; pemahaman yang dalam (hlm. 4, 34).

📖 Keterlibatan yang rigor **berawal dari perjuangan** akibat adanya ketidaksesuaian antara siswa dan tugas. Mediator membangun rasa percaya sehingga siswa **tidak takut gagal** (hlm. 33).

📖 Yang perlu ditekankan adalah **usaha**, bukan "bakat" (anggapan siswa bahwa dirinya memang "tidak bisa matematika", hlm. 43–44). Penekanan pada *what*, *how*, dan *why*, bukan hanya pada jawaban yang benar (hlm. 44).

### A9. Asesmen dinamis dan ZPD

📖 Zona perkembangan proksimal (ZPD) mengarahkan perhatian pada fungsi yang **sedang tumbuh**, bukan hanya yang sudah matang (hlm. 7, 58–59).

📖 Asesmen dinamis punya dua format (hlm. 60):
- ***Sandwich***: pretest → intervensi → posttest.
- ***Cake***: soal diberikan satu per satu. Kalau siswa salah, langsung diberi intervensi pada strategi yang dibutuhkan, berupa petunjuk baku (*standardized prompts*) atau mediasi individual.

📖 Banyaknya "lapisan kue" (*cake*), yaitu banyaknya petunjuk dan mediasi yang dibutuhkan, berbeda-beda untuk setiap siswa (hlm. 60).

📖 Di bidang matematika sudah ada asesmen dinamis berbasis komputer, misalnya untuk deret bilangan, perkalian bersusun, dan penalaran proporsional (hlm. 61).

📖 Asesmen RMT bersifat formatif, sumatif, dan evaluatif. Bentuk yang sesuai antara lain rubrik, jurnal, dan meminta siswa menuliskan penjelasan cara menyelesaikan soal (hlm. 166–167, 194–195).

---

## Bagian B — Penerapan pada Tripel Pythagoras (💡 Usulan)

### B1. Analisis struktur "ide besar" (mengikuti cara di hlm. 125)

Ide besarnya adalah **tiga bilangan bulat positif disebut Tripel Pythagoras jika kuadrat bilangan terbesar sama dengan jumlah kuadrat dua bilangan lainnya.** Hal ini berkaitan dengan segitiga siku-siku.

| Urutan | Unsur konsep | Fungsi kognitif utama (Tabel 4.1) | Alat psikologis (hlm. 28) |
|---|---|---|---|
| 1 | Kuadrat = luas persegi (n × n) | *encoding-decoding* (simbol ²), *analyzing-integrating* | simbol ², grid persegi |
| 2 | Akar kuadrat sebagai kebalikan kuadrat | *encoding-decoding* (√), *conserving constancy* | simbol √, tanda = |
| 3 | Sisi siku-siku vs sisi miring | *labeling-visualizing*, *comparing* | gambar segitiga berlabel a, b, c |
| 4 | Hubungan a² + b² = c² | *analyzing-integrating* (luas dua persegi ↔ satu persegi) | persegi pada sisi, persamaan |
| 5 | Syarat tripel (bulat, positif, c terbesar) | *defining the problem*, *being precise* | bahasa matematika |
| 6 | Memeriksa tiga bilangan | *searching systematically*, *comparing*, *providing logical evidence* | **tabel** a, a², b, b², a²+b², c² |
| 7 | Mencari sisi miring | *inferential-hypothetical thinking* | persamaan, √ |
| 8 | Soal cerita (diagonal, tangga, rangka) | *defining the problem*, *transcendence* | sketsa, kerangka Diketahui–Ditanya |
| 9 | Memeriksa dan memperbaiki kesalahan | *providing logical evidence*, *elaborating … cognitive categories* | bahasa matematika |

### B2. Kesulitan siswa S01 dibaca dengan kacamata RMT

*(Penafsiran ini usulan. Kutipan siswa diambil dari dokumen wawancara pemilik proyek.)*

| Temuan wawancara | Tafsiran RMT (usulan) | Rujukan teori |
|---|---|---|
| EL01/EL05: siswa bingung menentukan langkah dan rumus pada soal cerita | Mirip soal kapten kapal: siswa langsung mencari operasi, bukan mendefinisikan masalah | hlm. 1; *defining the problem* (hlm. 87) |
| IL03: siswa masih sering keliru saat mengkuadratkan | Kelemahan *encoding-decoding* pada simbol ², bukan sekadar lupa hafalan | hlm. 29, 86 |
| IL01: bingung menentukan apakah angka membentuk tripel | Belum memiliki prosedur pemeriksaan yang sistematis (*searching systematically*, *comparing*) | hlm. 84, 86 |
| GL03 dan DS01/GL03: tidak tahu letak kesalahan | Belum ada refleksi dan penilaian diri dengan kriteria | hlm. 65–66 |
| EL03/EL04: penjelasan terlalu cepat | Mediasi belum memenuhi *intentionality* (belum disesuaikan dengan siswa) | hlm. 77–78 |

---

## Bagian C — Lumi sebagai Asisten Belajar (💡 Usulan)

⚠️ Buku menempatkan **guru** sebagai mediator. Lumi **tidak menggantikan** guru. Lumi adalah perancah (*scaffold*) yang meniru sebagian kriteria MLE untuk belajar mandiri. Pendekatan berbasis komputer punya dasar di asesmen dinamis berbasis komputer (hlm. 61), tetapi efektivitas Lumi **belum teruji**.

### C1. Lima peran Lumi

| Peran Lumi | Contoh pada Tripel Pythagoras | Dasar RMT |
|---|---|---|
| **1. Pertanyaan pemantik** (orientasi) | "Ada tiga bilangan. Mana yang paling besar? Beri nama a, b, c dulu, ya." / "Apa yang ditanya soal ini?" | Orientasi dan perumusan masalah dalam LA (hlm. 25); fase input (hlm. 81–82) |
| **2. Mediasi** | *Intentionality:* "Kita cek apakah tiga bilangan ini bisa jadi sisi segitiga siku-siku." *Meaning:* "Kita kuadratkan karena yang dibandingkan adalah luas persegi di tiap sisi." *Transcendence:* "Di mana lagi kamu melihat sudut siku-siku?" *Kompetensi:* "Langkah urutkanmu sudah tepat. Sekarang langkah berikutnya." | Kriteria MLE (hlm. 77–81) |
| **3. Penggunaan alat psikologis** | Lumi menawarkan alat, bukan jawaban: tabel pemeriksaan (a, a², b, b², a²+b², c²), segitiga berlabel, persegi pada sisi, simbol √ | Kategori alat (hlm. 28); fungsi tabel (hlm. 98); alat ≠ isi (hlm. 108–109) |
| **4. Pembentukan konsep** | Siswa membandingkan 3-4-5, 5-12-13, dan 4-5-6, lalu diminta merumuskan sendiri "kapan tiga bilangan disebut tripel?" | Fase II, menemukan dan merumuskan pola (hlm. 123); berpikir induktif-deduktif (hlm. 88) |
| **5. Latihan penerapan** | Soal kontekstual dengan kerangka 5 langkah. Setelah benar, Lumi bertanya: "Apa buktinya?" dan "Langkah mana yang paling sulit tadi?" | Fase III (hlm. 123); *providing logical evidence* (hlm. 87, 129); refleksi dan penilaian diri (hlm. 65–66) |

### C2. Tangga bantuan Lumi (format "cake", hlm. 60)

Bantuan diberikan satu tingkat demi satu tingkat, sesuai kebutuhan siswa. Jawaban akhir **tidak pernah** disebutkan oleh Lumi.

| Tingkat | Fokus | Contoh (soal: a = 9, b = 40, c = ?) | Fungsi kognitif sasaran |
|---|---|---|---|
| 0 | Orientasi | "Apa yang diketahui dan apa yang ditanya?" | *defining the problem* |
| 1 | Fungsi kognitif | "Sisi yang dicari itu sisi siku-siku atau sisi miring? Bagaimana kamu tahu?" | *comparing*, *labeling* |
| 2 | Alat psikologis | "Coba pakai tabel ini: isi 9² dan 40² dulu." | *encoding-decoding*, *searching systematically* |
| 3 | Langkah rumpang | "c² = 81 + 1600 = ▢. Jadi c = √▢." | *analyzing-integrating* |
| 4 | Contoh serupa | Pembahasan lengkap 8, 15 → 17, lalu kembali ke soal semula | *transcendence* |
| Setelah benar | Refleksi | "Apa bukti bahwa 41 benar?" | *providing logical evidence* |

**Diagnosis kesalahan** (sudah ada di `diagnosis.js`) dipakai untuk memilih tingkat awal bantuan:

| Kesalahan | Fungsi yang lemah (usulan) | Tingkat awal |
|---|---|---|
| Menjawab a + b | Belum mendefinisikan masalah; langsung menggabungkan angka (pola "Captain", hlm. 1) | 0–1 |
| Menjawab 2a + 2b | *Decoding* simbol ² | 2 |
| Menjawab c² (belum diakarkan) | *Being precise* / kelengkapan; simbol √ | 3 |
| Memilih sisi miring yang salah | *Comparing*, *labeling* | 1 |

Jumlah bantuan yang dipakai siswa dicatat sebagai indikator **potensi belajar**, bukan hukuman (hlm. 60, 194–195).

### C3. Pembagian kerja dalam sistem hibrida

| Komponen | Tugas | Alasan |
|---|---|---|
| **Berbasis aturan** (inti) | Tangga bantuan, diagnosis, pilihan alat, refleksi | Dapat diuji, tidak membocorkan jawaban, bisa offline, menjadi bahan presentasi algoritma |
| **AI** (lapisan tambahan, "Tanya Lumi") | Menjawab pertanyaan bebas siswa, dengan aturan: selalu bertanya balik dulu (orientasi), memakai kriteria MLE, dan menawarkan alat | Menjangkau pertanyaan yang tidak terduga |
| **Pengaman** (di server) | Memeriksa kebocoran jawaban, menolak topik di luar materi, dan kembali ke aturan kalau AI gagal | AI tidak selalu konsisten |
| **Mode tes** | Lumi dimatikan pada pretest dan posttest | Sejalan dengan format *sandwich*: pretest → intervensi → posttest (hlm. 60) |

---

## Bagian D — Pemetaan Teori ke Fitur PythaPals yang Sudah Ada

Status: ✅ sudah sejalan · 🟡 sebagian · ❌ belum ada

| Fitur (file) | Konsep RMT | Status | Catatan pengembangan (usulan) |
|---|---|---|---|
| Pemanasan kuadrat (`Pemanasan.jsx`) | *Encoding-decoding* ², grid sebagai alat | ✅ | Tambahkan pertanyaan "kenapa n² bukan n × 2?" (*meaning*) |
| Kartu materi bertahap (`MateriBagian.jsx`) | Fase I–III, orientasi lewat kartu Tujuan | 🟡 | Kartu Konsep masih "memberi tahu". Bisa diubah menjadi menemukan pola dari contoh (Fase II) |
| Contoh soal langkah demi langkah (`LangkahDemiLangkah.jsx`) | Mediasi bertahap | 🟡 | Belum ada pertanyaan "mengapa" di setiap langkah |
| Lab Tripel (`Eksplorasi.jsx`) | Eksplorasi, *comparing*, alat segitiga dan persegi | 🟡 | Belum ada pemantik dan refleksi. Tabel pemeriksaan belum tersedia |
| Kotak rumus dan warna a/b/c (`KotakRumus.jsx`) | Simbol sebagai alat | ✅ | — |
| Diagnosis kesalahan (`diagnosis.js`) | Mendeteksi fungsi kognitif yang lemah | 🟡 | Mengembalikan kode jenis kesalahan untuk memilih tingkat bantuan |
| Petunjuk tunggal (`soalLatihan.js`, `materi.js`) | Mediasi | ❌ | Diganti tangga bantuan C2 |
| Kerangka soal cerita (`Latihan.jsx`) | *Defining the problem*, bahasa matematika | ✅ | Bisa dimediasi Lumi per langkah |
| Pretest dan posttest (`Tes.jsx`) | Asesmen dinamis format *sandwich* | ✅ | — |
| Rubrik penilaian diri (`Tes.jsx`) | Refleksi dan penilaian diri dengan kriteria (hlm. 66) | ✅ | — |
| Zona Bermain (`game/*`) | Latihan penerapan | 🟡 | Belum ada refleksi setelah bermain |
| Hasil Belajar (`HasilBelajar.jsx`) | Asesmen formatif | 🟡 | Tambahkan jumlah bantuan per soal sebagai indikator potensi belajar |
| Ekspresi Lumi (`Lumi.jsx`) | *Feeling of competence* | 🟡 | Ekspresi sudah ada, tetapi dialog belum |

---

## Bagian E — Hal yang Perlu Dikonfirmasi

1. Daftar fungsi kognitif pada B1 adalah **pilihan saya** dari Tabel 4.1. Perlu ditinjau apakah sesuai dengan fokus Anda.
2. Buku menyebut program *Instrumental Enrichment* (IE) dari Feuerstein sebagai bagian Fase I (hlm. 9–10, 90–95). PythaPals **tidak memakai materi IE** karena materi itu berlisensi. Penggantinya adalah tugas kognitif buatan sendiri.
3. Peran Lumi sebagai mediator buatan perlu dijelaskan sebagai **adaptasi**, bukan penerapan langsung buku.
