"""pertanyaan.py - Anggota 2 (Fitur-pertanyaan)
Membaca skenario dari berkas, meminta masukan pengguna (dijaga), dan kuis.
"""
import csv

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
