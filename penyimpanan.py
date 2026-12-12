"""penyimpanan.py - Anggota 4 (Fitur-simpan)
Log anonim berformat CSV: peserta,waktu,skor,kategori,area_mencurigakan
"""
import csv
from datetime import datetime

FILE_LOG = "hasil.csv"


def catat_log(peserta, skor, kat, area_curiga):
    """Tambah satu baris per peserta (mode 'a' tidak menghapus data lama)."""
    waktu = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open(FILE_LOG, "a", encoding="utf-8", newline="") as f:
        csv.writer(f).writerow([peserta, waktu, skor, kat, ";".join(area_curiga)])


def lihat_log():
    print("\n=== LOG HASIL ===")
    print("peserta,waktu,skor,kategori,area_mencurigakan")
    try:
        with open(FILE_LOG, encoding="utf-8") as f:
            print(f.read() or "Log masih kosong.")
    except FileNotFoundError:
        print("Belum ada log tersimpan.")
