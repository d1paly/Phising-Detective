"""penyimpanan.py - Anggota 4 (Fitur-simpan)
Log anonim berformat CSV (satu baris per responden):
peserta,total,kategori,area_terlemah
"""
import csv
import os
import re
from datetime import datetime

FOLDER = os.path.dirname(os.path.abspath(__file__))
FILE_LOG = os.path.join(FOLDER, "hasil.csv")
HEADER = ["peserta", "total", "kategori", "area_terlemah"]


def _baca_baris():
    """Baca isi hasil.csv sebagai list dict. [] bila berkas belum ada atau kosong."""
    try:
        with open(FILE_LOG, encoding="utf-8", newline="") as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        return []


def siapkan_log():
    """Pastikan hasil.csv ada, memiliki baris header, dan berizin 600.
    Bila berkas lama memakai format lain, berkas itu dicadangkan
    sebagai hasil_lama_<waktu>.csv lalu dibuat berkas baru."""
    if os.path.exists(FILE_LOG) and os.path.getsize(FILE_LOG) > 0:
        with open(FILE_LOG, encoding="utf-8", newline="") as f:
            baris_pertama = next(csv.reader(f), [])
        if baris_pertama == HEADER:
            os.chmod(FILE_LOG, 0o600)
            return
        cadangan = os.path.join(FOLDER, datetime.now().strftime("hasil_lama_%Y%m%d_%H%M%S.csv"))
        os.rename(FILE_LOG, cadangan)
        os.chmod(cadangan, 0o600)
        print(f"Format hasil.csv lama dicadangkan ke {os.path.basename(cadangan)}")
    fd = os.open(FILE_LOG, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8", newline="") as f:
        csv.writer(f).writerow(HEADER)
    os.chmod(FILE_LOG, 0o600)


def kode_terpakai():
    """Himpunan kode peserta yang sudah ada di hasil.csv."""
    return {b["peserta"] for b in _baca_baris() if b.get("peserta")}


def kode_berikutnya():
    """Kode peserta berikutnya: P01 bila log kosong, lalu P02, P03, ..."""
    angka = [int(k[1:]) for k in kode_terpakai() if re.fullmatch(r"P\d{2,3}", k)]
    return f"P{max(angka, default=0) + 1:02d}"


def catat_log(peserta, total, kat, area_terlemah):
    """Tambah satu baris per peserta (mode append tidak menghapus data lama).
    Format sesuai panduan: peserta,total,kategori,area_terlemah."""
    siapkan_log()
    baris = [peserta, total, kat, area_terlemah]
    fd = os.open(FILE_LOG, os.O_WRONLY | os.O_APPEND | os.O_CREAT, 0o600)
    with os.fdopen(fd, "a", encoding="utf-8", newline="") as f:
        csv.writer(f).writerow(baris)
    os.chmod(FILE_LOG, 0o600)


def lihat_log():
    print("\n=== LOG HASIL ===")
    data = _baca_baris()
    print(",".join(HEADER))
    if not data:
        print("Log masih kosong.")
        return
    for b in data:
        print(",".join(str(b.get(k, "")) for k in HEADER))
    print(f"\nJumlah responden: {len(data)}")
