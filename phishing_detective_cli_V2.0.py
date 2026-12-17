"""Phishing Detective - versi CLI gabungan (satu berkas)
Mini PBL Algoritma dan Pemrograman - Kelompok ROFADEVER (Polibatam RKS)
Jalankan: python phishing_detective_cli_gabungan.py
Butuh skenario.csv di folder yang sama.
"""
import csv
from datetime import datetime

# ============================================================
# Anggota 1 - Cover-web: tampilan cover dan menu (menu.py)
# ============================================================
def tampilkan_cover():
    print("=" * 44)
    print("   PHISHING DETECTIVE")
    print("   Simulasi penguji pesan, URL, dan pengirim")
    print("   Mini PBL - Kelompok ROFADEVER (Polibatam RKS)")
    print("=" * 44)


def tampilkan_menu():
    print("\n===== MENU UTAMA =====")
    print("1. Uji phishing")
    print("2. Ringkasan materi")
    print("3. Kuis")
    print("4. Lihat log")
    print("0. Keluar")
    return input("Pilih menu: ").strip()

# ============================================================
# Anggota 2 - Fitur-pertanyaan: skenario, masukan, kuis (pertanyaan.py)
# ============================================================
KUIS = [
    ("Pesan bank meminta kamu mengirim kode OTP lewat chat. Itu...",
     {"a": "Aman", "b": "Phishing", "c": "Promo"}, "b"),
    ("Mana URL yang paling mencurigakan?",
     {"a": "https://polibatam.ac.id", "b": "http://polibatam-login.xyz",
      "c": "https://www.google.com"}, "b"),
    ("Tindakan terbaik saat menerima email mencurigakan:",
     {"a": "Klik tautannya", "b": "Balas dengan data", "c": "Laporkan dan hapus"}, "c"),
]


def baca_skenario(nama_berkas):
    """Baca skenario dari CSV. Mengembalikan list dict; [] bila berkas tidak ada."""
    try:
        with open(nama_berkas, encoding="utf-8") as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        print("Berkas skenario tidak ada:", nama_berkas)
        return []


def minta_kode():
    """Minta kode peserta anonim (P01, P02, ...), bukan nama atau NIM."""
    while True:
        k = input("Kode peserta (P01, P02, ...): ").strip().upper()
        if len(k) == 3 and k[0] == "P" and k[1:].isdigit():
            return k
        print("Pakai kode seperti P01, bukan nama.")


def tanya_ya_tidak(teks):
    """Ulangi pertanyaan sampai pengguna menjawab y atau t. True bila 'y'."""
    while True:
        jawab = input(f"{teks} (y/t): ").strip().lower()
        if jawab in ("y", "t"):
            return jawab == "y"
        print("Jawab dengan 'y' atau 't' saja.")


def minta_jawaban(sk):
    """Tanyakan satu skenario, kembalikan True (ada indikator) / False."""
    print(f"\n[{sk['id']}] {sk['area']}")
    return tanya_ya_tidak(sk["pertanyaan"])


def kuis():
    print("\n=== KUIS ===")
    benar = 0
    for i, (soal, pilihan, kunci) in enumerate(KUIS, start=1):
        print(f"\n{i}. {soal}")
        for huruf, teks in pilihan.items():
            print(f"   {huruf}) {teks}")
        jawab = input("Jawaban: ").strip().lower()
        if jawab == kunci:
            benar += 1
            print("Benar!")
        else:
            print(f"Salah. Jawaban: {kunci}) {pilihan[kunci]}")
    print(f"\nNilai kamu: {benar}/{len(KUIS)}")

# ============================================================
# Anggota 3 - Docs-web: skor, kategori, feedback, ringkasan (dokumen.py)
# ============================================================
SKOR_MAKS = 3  # sama dengan versi web: skor dibatasi maksimum 3


def hitung_skor(daftar, jawaban):
    """Tiap jawaban 'y' (True) menambah 1 poin, maksimum SKOR_MAKS.
    jawaban: dict {id_skenario: True/False}."""
    skor = sum(1 for sk in daftar if jawaban[sk["id"]])
    return min(skor, SKOR_MAKS)


def kategori(skor):
    """0 = AMAN, 1 = MENCURIGAKAN, 2-3 = PHISHING."""
    if skor == 0:
        return "AMAN"
    elif skor == 1:
        return "MENCURIGAKAN"
    return "PHISHING"


def beri_feedback(skor, daftar, jawaban):
    """Tampilkan tiga bagian: Hasil, Alasan, Saran."""
    kat = kategori(skor)
    print("\n--- HASIL ---")
    print(f"Skor   : {skor}/{SKOR_MAKS} - {kat}")
    ada = [sk for sk in daftar if jawaban[sk["id"]]]
    if ada:
        for sk in ada:
            print(f"Alasan : {sk['area']} -> {sk['alasan']}")
        for sk in ada:
            print(f"Saran  : {sk['saran']}")
    else:
        print("Alasan : Tidak ada indikator phishing yang ditemukan.")
        print("Saran  : Tetap waspada dan verifikasi bila ragu.")


def ringkasan(daftar):
    print("\n=== RINGKASAN ===")
    print("Phishing adalah penipuan digital untuk mencuri data korban.")
    print("Ciri umum:")
    for sk in daftar:
        print(f"  - {sk['area']}: {sk['alasan']}")
    print("Skor: 0 = aman, 1 = mencurigakan, 2-3 = phishing.")

# ============================================================
# Anggota 4 - Fitur-simpan: log CSV anonim (penyimpanan.py)
# ============================================================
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

# ============================================================
# Anggota 5 - Integrator: alur utuh (main.py)
# ============================================================
BERKAS_SKENARIO = "skenario.csv"


def uji_phishing(daftar):
    if not daftar:
        print("Tidak ada skenario untuk diuji.")
        return
    print("\n=== UJI PHISHING ===")
    peserta = minta_kode()
    jawaban = {sk["id"]: minta_jawaban(sk) for sk in daftar}
    skor = hitung_skor(daftar, jawaban)
    beri_feedback(skor, daftar, jawaban)
    area = [sk["area"] for sk in daftar if jawaban[sk["id"]]]
    catat_log(peserta, skor, kategori(skor), area)
    print(f"Hasil dicatat di {FILE_LOG} (peserta {peserta})")


def main():
    daftar = baca_skenario(BERKAS_SKENARIO)
    tampilkan_cover()
    while True:
        pilih = tampilkan_menu()
        if pilih == "1":
            uji_phishing(daftar)
        elif pilih == "2":
            ringkasan(daftar)
        elif pilih == "3":
            kuis()
        elif pilih == "4":
            lihat_log()
        elif pilih == "0":
            print("Terima kasih!")
            break
        else:
            print("Menu tidak valid.")


if __name__ == "__main__":
    main()
