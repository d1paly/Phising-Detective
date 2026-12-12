# Phishing Detective (CLI) - Mini PBL Sprint 1
Kelompok ROFADEVER - Polibatam RKS - RKS101 Algoritma dan Pemrograman

Jalankan: `python main.py`

## Alur inti
skenario.csv -> `baca_skenario()` -> `minta_jawaban()` -> `hitung_skor()` -> `beri_feedback()` -> `catat_log()` -> hasil.csv

## Pembagian kerja
| Anggota | Peran | Berkas / fungsi |
|---|---|---|
| 1 | Cover-web | `menu.py`: `tampilkan_cover()`, `tampilkan_menu()` |
| 2 | Fitur-pertanyaan | `pertanyaan.py`, `skenario.csv`: `baca_skenario()`, `minta_kode()`, `tanya_ya_tidak()`, `minta_jawaban()`, `kuis()` |
| 3 | Docs-web | `dokumen.py`, README, flowchart: `hitung_skor()`, `kategori()`, `beri_feedback()`, `ringkasan()` |
| 4 | Fitur-simpan | `penyimpanan.py`: `catat_log()`, `lihat_log()`, `hasil.csv` |
| 5 | Integrator/final | `main.py`: `uji_phishing()`, `main()`, uji alur utuh, .zip |

(Isi nama anggota di kolom Anggota.)

## Aturan skor
Tiap jawaban "y" = 1 poin, maksimum 3. 0 = AMAN, 1 = MENCURIGAKAN, 2-3 = PHISHING.
Menambah indikator cukup menambah baris di `skenario.csv` (kolom: id, area, pertanyaan, alasan, saran).

## Log anonim
`hasil.csv`: `peserta,waktu,skor,kategori,area_mencurigakan`. Peserta memakai kode P01, P02, ... tanpa nama/NIM.
Contoh: `grep PHISHING hasil.csv`, `wc -l hasil.csv`.

## Keterbatasan
Penilaian bergantung pada jawaban jujur pengguna; tidak memeriksa tautan atau pesan secara otomatis (berbeda dengan versi web).
