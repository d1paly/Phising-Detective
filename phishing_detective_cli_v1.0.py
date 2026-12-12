"""Phishing Detective - versi CLI
Mini PBL Algoritma dan Pemrograman - Kelompok ROFADEVER (Polibatam RKS)
Jalankan: python phishing_detective_cli.py
"""
from datetime import datetime

FILE_LOG = "log_phishing.txt"

# Parameter uji: setiap jawaban "ya" menambah 1 poin (maksimal 3)
PARAMETER = [
    {
        "nama": "Tautan / URL",
        "tanya": "Apakah tautan tidak memakai HTTPS, berupa alamat IP, "
                 "memakai pemendek link, atau domainnya mirip situs resmi?",
        "alasan": "Tautan mencurigakan, kemungkinan mengarah ke situs palsu.",
    },
    {
        "nama": "Pengirim",
        "tanya": "Apakah alamat pengirim tidak sesuai dengan domain resmi "
                 "instansi yang diklaim?",
        "alasan": "Pengirim tidak resmi, kemungkinan menyamar (spoofing).",
    },
    {
        "nama": "Isi Pesan",
        "tanya": "Apakah pesan membuat panik/terburu-buru atau meminta "
                 "data sensitif (password, OTP, PIN)?",
        "alasan": "Pesan memakai tekanan psikologis (social engineering).",
    },
]

KUIS = [
    ("Pesan bank meminta kamu mengirim kode OTP lewat chat. Itu...",
     {"a": "Aman", "b": "Phishing", "c": "Promo"}, "b"),
    ("Mana URL yang paling mencurigakan?",
     {"a": "https://polibatam.ac.id", "b": "http://polibatam-login.xyz",
      "c": "https://www.google.com"}, "b"),
    ("Tindakan terbaik saat menerima email mencurigakan:",
     {"a": "Klik tautannya", "b": "Balas dengan data", "c": "Laporkan dan hapus"}, "c"),
]


def tanya_ya_tidak(teks):
    """Ulangi pertanyaan sampai user menjawab y atau t."""
    while True:
        jawab = input(f"{teks} (y/t): ").strip().lower()
        if jawab in ("y", "t"):
            return jawab == "y"
        print("Jawab dengan 'y' atau 't' saja.")


def simpan_log(skor, status, alasan):
    """Tambahkan hasil uji ke file log (mode 'a' = append)."""
    waktu = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open(FILE_LOG, "a", encoding="utf-8") as f:
        f.write(f"[{waktu}] Skor {skor}/3 - {status}\n")
        for a in alasan:
            f.write(f"    - {a}\n")


def uji_phishing():
    skor = 0
    alasan = []
    print("\n=== UJI PHISHING ===")
    for p in PARAMETER:
        print(f"\nParameter: {p['nama']}")
        if tanya_ya_tidak(p["tanya"]):
            skor += 1
            alasan.append(p["alasan"])

    # Skor 0 = aman, 1 = mencurigakan, 2-3 = phishing
    if skor == 0:
        status = "AMAN"
    elif skor == 1:
        status = "MENCURIGAKAN"
    else:
        status = "PHISHING"

    print("\n--- HASIL ---")
    print(f"Skor   : {skor}/3")
    print(f"Status : {status}")
    if alasan:
        print("Alasan :")
        for a in alasan:
            print(f"  - {a}")
    else:
        print("Alasan : Tidak ada indikator phishing yang ditemukan.")

    if input("\nSimpan hasil ke log? (y/t): ").strip().lower() == "y":
        simpan_log(skor, status, alasan)
        print(f"Tersimpan di {FILE_LOG}")


def ringkasan():
    print("\n=== RINGKASAN ===")
    print("Phishing adalah penipuan digital untuk mencuri data korban.")
    print("Ciri umum:")
    for p in PARAMETER:
        print(f"  - {p['nama']}: {p['alasan']}")
    print("Skor: 0 = aman, 1 = mencurigakan, 2-3 = phishing.")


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


def lihat_log():
    print("\n=== LOG HASIL ===")
    try:
        with open(FILE_LOG, encoding="utf-8") as f:
            print(f.read() or "Log masih kosong.")
    except FileNotFoundError:
        print("Belum ada log tersimpan.")


def main():
    menu = {"1": uji_phishing, "2": ringkasan, "3": kuis, "4": lihat_log}
    while True:
        print("\n===== PHISHING DETECTIVE (CLI) =====")
        print("1. Uji phishing")
        print("2. Ringkasan materi")
        print("3. Kuis")
        print("4. Lihat log")
        print("0. Keluar")
        pilih = input("Pilih menu: ").strip()
        if pilih == "0":
            print("Terima kasih!")
            break
        elif pilih in menu:
            menu[pilih]()
        else:
            print("Menu tidak valid.")


if __name__ == "__main__":
    main()
