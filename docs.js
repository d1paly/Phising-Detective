// docs-web: pengantar, petunjuk, panel Ringkasan, tugas praktikum, footer

$('#intro').innerHTML = `
  <h2>Simulasi Phishing Tester</h2>
  <p>Dasar Keamanan Siber · Algoritma dan Pemrograman · Linux Fundamental. Pelajari dan uji empat cara memeriksa pesan mencurigakan: penguji pesan otomatis, URL, pengirim, dan keputusan pengguna.</p>
  <div class="note"><b>Petunjuk:</b> Pada tab 1, cukup ketik atau tempel pesan simulasi dan penilaian muncul otomatis. Pada tab lain, ubah parameter simulasi lalu tekan tombol uji. Perhatikan alasan sistem memberi skor. Setiap indikator berisiko bernilai 1 poin dan skor dibatasi maksimum 3. Semua data adalah simulasi dummy. Hasil hanya indikator edukasi, bukan kepastian bahwa pesan pasti phishing, dan bukan sistem keamanan produksi. Jangan memasukkan password, OTP, atau data pribadi asli.</div>`;

// Panel "Ringkasan & Kuis". Kuisnya diisi oleh fitur-pertanyaan ke #kuis.
const PANE_RING = `<section class="pane" id="ring"><h2>Ringkasan & Kuis</h2><p>Perhatikan dasar pengambilan keputusan dari setiap simulasi.</p>
<div class="card tbl"><h3>Ringkasan perbandingan</h3><table><tr><th>Simulasi</th><th>Dasar keputusan</th><th>Pertanyaan kunci</th></tr><tr><td><b>Penguji Pesan</b></td><td>Deteksi otomatis indikator pada teks pesan</td><td>Tanda bahaya apa yang muncul pada pesan?</td></tr><tr><td><b>Periksa URL</b></td><td>Ciri-ciri tautan</td><td>Apakah bentuk tautan menyembunyikan tujuan?</td></tr><tr><td><b>Pengirim & Verifikasi</b></td><td>Kepercayaan dan konfirmasi</td><td>Apakah pengirim bisa diverifikasi lewat kanal resmi?</td></tr><tr><td><b>Keputusan</b></td><td>Kategori skor dan tindakan</td><td>Apakah tindakanku sesuai dengan tingkat risikonya?</td></tr></table><p>Skor selalu 0 sampai 3: 0 tidak terdeteksi, 1 perlu diperiksa, 2–3 waspada.</p></div>
<div id="kuis"></div>
<div class="card"><h3>Tugas praktikum mahasiswa</h3><ol><li>Uji minimal dua kondisi pada setiap simulasi.</li><li>Catat kategori yang muncul dan skornya.</li><li>Jelaskan alasan skor yang diberikan sistem.</li><li>Bandingkan kelebihan dan keterbatasan keempat simulasi, termasuk akibat skor yang dibatasi maksimum 3.</li></ol></div></section>`;

$('#footer').textContent = 'Media pembelajaran Mini PBL · Phishing Tester · Kelompok ROFADEVER · Politeknik Negeri Batam 2026';
