# 🕵️ Phishing Detective

Aplikasi web edukasi untuk membantu pengguna **berhenti sejenak dan mengevaluasi pesan sebelum bertindak**.
Proyek Mini PBL mata kuliah Algoritma dan Pemrograman, Program Studi Rekayasa Keamanan Siber, Politeknik Negeri Batam (Kelas 1-A Malam, Tahun 2026).

- Kelompok: **K04 (ROFADEVER)**
- Tema: **Build Cybersecurity for Humans**
- Dosen pengajar:
  - Ahmad Hamim Thohari, S.S.T., M.T. (Algoritma dan Pemrograman)
  - Aldi Rija Pramada, S.Kom (Dasar Keamanan Siber)
  - Festy Winda Sari, S.Tr.Kom., M.Sc. (Linux Fundamental)

## Latar Belakang

Mahasiswa aktif memakai WhatsApp, Telegram, Email, dan Instagram, serta tergabung di banyak grup kelas, organisasi, dan kepanitiaan. Karena itu mereka sering menerima tautan, formulir, promo, atau pesan mendesak dari nomor yang tidak dikenal, dan sering belum terbiasa memeriksa pengirim serta alamat tautan (URL) sebelum membuka pesan.

Masalah utama yang diangkat:
1. Sulit membedakan pesan phishing dan bukan phishing.
2. Mengklik tautan dari nomor tidak dikenal (misalnya tautan bit.ly dengan kata "sebelum hangus").
3. Menerima pesan hadiah atau promo dari nomor tidak dikenal.

## Tujuan

- Melatih pengguna mengenali indikator phishing pada pesan, URL, dan pengirim simulasi.
- Menampilkan skor risiko edukatif, kategori, alasan setiap indikator, dan rekomendasi tindakan yang aman.
- Mendorong kebiasaan lima langkah aman: **tahan dulu, masukkan ke tool, lihat indikator, verifikasi lewat kanal resmi, abaikan atau blokir jika tetap berisiko.**

> **Catatan keamanan:** skor hanya alat bantu berbasis indikator sederhana. Skor rendah bukan bukti pesan aman, dan skor tinggi bukan bukti pasti phishing. Aplikasi tidak pernah membuka URL, tidak memakai layanan eksternal untuk analisis, dan semua pemrosesan terjadi di browser pengguna. Gunakan hanya pesan dummy, jangan memasukkan kata sandi, OTP, atau data pribadi asli.

## Fitur

Aplikasi terdiri dari lima tab simulasi:

| Tab | Isi |
|---|---|
| 💬 1. Penguji Pesan | Pengguna mengetik atau menempel pesan simulasi, lalu sistem **otomatis** mendeteksi indikator, menandai teks yang mencurigakan, dan menghitung skor. Tersedia empat contoh pesan dan pilihan asal pesan. |
| 🔗 2. Periksa URL | Menilai ciri-ciri tautan dummy: protokol, bentuk alamat, ejaan domain, simbol dan kata pancingan, panjang alamat. Tautan tidak pernah dibuka. |
| 👤 3. Pengirim & Verifikasi | Menilai kepercayaan pengirim dan apakah isi pesan bisa dikonfirmasi lewat kanal resmi. |
| ⚖️ 4. Keputusan | Pengguna memilih tindakan (klik, abaikan, verifikasi, blokir) dan sistem menilai apakah tindakan itu TEPAT, KURANG TEPAT, atau BERISIKO. |
| 📋 Ringkasan & Kuis | Perbandingan keempat simulasi, kuis pemahaman, dan tugas praktikum mahasiswa. |

Di bawah tab ada **Log simulasi (hasil.csv)** yang mencatat setiap pengujian, lengkap dengan statistik, tombol Unduh, Salin, dan Hapus.

## Cara Kerja

Alur algoritma: **deteksi indikator → hitung skor → kategorikan → tampilkan umpan balik**. Setiap indikator yang terdeteksi bernilai 1 poin dan skor dibatasi maksimum 3.

### Indikator pada Penguji Pesan (otomatis, berbasis kata kunci)

| Indikator | Contoh pola yang dicari |
|---|---|
| Bahasa mendesak | sebelum hangus, segera, 1x24 jam, dibekukan |
| Iming-iming hadiah | bonus, gratis, terpilih, pemenang, undian |
| Tautan mencurigakan | shortlink, http, simbol @, domain tidak resmi, "klik tautan berikut" |
| File atau aplikasi asing | .apk, .exe, .zip, unduh aplikasi |
| Meminta data sensitif | OTP, kata sandi, PIN, data lengkap |
| Menyerupai instansi | admin, customer service, bank, petugas |
| Pengirim tidak dikenal | dipilih pada kolom asal pesan |

Simulasi Periksa URL dan Pengirim & Verifikasi memakai pilihan kondisi (masing-masing 5 ciri berisiko), dengan aturan skor yang sama.

### Kategori skor

| Total skor | Kategori | Umpan balik |
|---|---|---|
| 0 | Tidak terdeteksi | Tidak ada indikator yang dipilih. Tetap periksa pengirim dan konteks pesan. |
| 1 | Perlu diperiksa | Ada satu indikator yang perlu diperiksa lebih lanjut. |
| 2-3 | Waspada | Beberapa indikator ditemukan. Jangan langsung mengklik tautan; verifikasi lewat kanal resmi. |

Deteksi berbasis kata kunci sehingga bisa meleset: pesan penipuan dengan kata yang tidak dikenal aturan tetap lolos, dan pesan sah bisa salah ditandai.

### Penyimpanan log (hasil.csv)

Setiap pengujian dicatat dengan format:

```
kode,waktu,simulasi,skor,kategori
P01,2026-12-12 09:30:15,pesan,3,WASPADA
```

Hanya kode pseudonim, waktu, simulasi, skor, dan kategori yang disimpan; isi pesan dan identitas pengguna tidak disimpan. Log disimpan di `localStorage` browser (maksimal 1000 baris) dan dapat diunduh sebagai `hasil.csv`. Data tidak dikirim ke server mana pun.

## Anggota Kelompok

| Nama | NIM | Akun GitHub | Tugas |
|---|---|---|---|
| Tegar Muhammad Rover | 4332611013 | MuhammadRover | Penyimpanan jawaban (`fitur-simpan`) |
| Muhammad Fadhil Hawwas | 4332611018 | d1paly | Halaman pertanyaan responden (`fitur-pertanyaan`) |
| Ahmad Fakhur Risyad | 4332611006 | ahmadfakhur | Tampilan cover (`fitur-cover`) |
| Romulus Girelli | 4332611028 | romulusgireli39-rgb | README dan uji web (`fitur-docs`) |
| Desi Novianti | 4332611003 | desiinovii | Pemilik repo, daftar indikator dan pesan simulasi |

## Teknologi

- HTML5, CSS3, dan JavaScript murni (vanilla), tanpa framework dan tanpa dependensi eksternal
- `localStorage` browser untuk menyimpan log hasil uji
- Font Google (Bricolage Grotesque dan Figtree) untuk tampilan
- Python 3 (`http.server`) hanya untuk menyajikan halaman secara lokal

## Cara Menjalankan

1. Clone repository:
   ```bash
   git clone https://github.com/desiinovii/phishing-detective.git
   cd phishing-detective
   ```
2. Cara tercepat: buka `index.html` langsung di browser (klik dua kali).
3. Atau jalankan lewat server lokal (disarankan, termasuk di VM Linux):
   ```bash
   python3 -m http.server 8000
   ```
   Lalu buka http://127.0.0.1:8000 di browser. Pada VirtualBox, tambahkan port forwarding 8000.

Tidak perlu `pip install`, virtual environment, atau Streamlit.

## Struktur Proyek

Kode dipecah per fitur, satu folder per branch. Setiap folder berisi satu `.js` (isi dan logika) dan satu `.css` (tampilan).

```
phishing-detective/
├── index.html              # Kerangka halaman, memuat semua CSS dan JS
├── PEMBAGIAN.md            # Catatan pembagian kode antaranggota
├── css/
│   ├── dasar.css           # Warna, tombol, kartu, tabel, tab, animasi umum
│   └── gerak.css           # Aturan bagi pengguna yang mematikan animasi (dimuat terakhir)
├── js/
│   ├── dasar.js            # Helper bersama ($, esc, KAT, NOTE, meter, sel, go, toast)
│   └── app.js              # Membuat tab, menyatukan panel, tombol ke atas (dimuat terakhir)
├── fitur-cover/            # Cover: logo, judul, identitas, ilustrasi, lima langkah aman
│   ├── cover.js
│   └── cover.css
├── fitur-pertanyaan/       # Penguji Pesan, Periksa URL, Pengirim & Verifikasi, Keputusan, Kuis
│   ├── pertanyaan.js
│   └── pertanyaan.css
├── fitur-simpan/           # Log hasil uji, localStorage, statistik, Unduh/Salin/Hapus hasil.csv
│   ├── simpan.js
│   └── simpan.css
└── docs-web/               # Pengantar, panel Ringkasan, tugas praktikum, footer
    ├── docs.js
    └── docs.css
```

### Hubungan antarbagian

- `fitur-pertanyaan` memanggil `catat(simulasi, skor, kategori)` milik `fitur-simpan` setiap ada hasil uji. Jangan ubah nama atau parameter fungsi ini tanpa kesepakatan tim.
- Kuis dari `fitur-pertanyaan` dipasang ke `<div id="kuis">` di panel Ringkasan milik `docs-web`.
- Urutan `<script>` di `index.html`: `dasar.js`, `cover.js`, `docs.js`, `simpan.js`, `pertanyaan.js`, lalu `app.js`.

## Alur Kerja Tim (GitHub Desktop)

1. Terima undangan kolaborator di https://github.com/notifications.
2. Pasang [GitHub Desktop](https://desktop.github.com) dan login dengan akun GitHub masing-masing.
3. File > Clone repository > GitHub.com > pilih `desiinovii/phishing-detective`.
4. Current branch > New Branch, beri nama sesuai tugas (lihat tabel anggota).
5. Kerjakan hanya folder milik fitur masing-masing agar tidak terjadi konflik.
6. Commit perubahan, lalu Push origin dan buat Pull Request ke `main`.
7. Setelah fitur utama terintegrasi ke `main`, lakukan pengujian responden/uji web sesuai rencana tim dan perbarui dokumentasi bila ada penyesuaian skema skor atau alur aplikasi.
