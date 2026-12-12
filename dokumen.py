"""dokumen.py - Anggota 3 (Docs-web)
Algoritma skor, kategori, feedback (hasil + alasan + saran), dan ringkasan materi.
Harus cocok dengan flowchart/pseudocode di proposal.
"""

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
