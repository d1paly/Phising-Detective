// cover-web: isi cover dan lima langkah aman

$('#cover').innerHTML = `
 <div class="wrap grid">
  <div class="hero">
   <div class="chips"><span>Dasar Keamanan Siber</span><span>Algoritma &amp; Pemrograman</span><span>Linux Fundamental</span></div>
   <h1>Phishing <span>Tester</span></h1>
   <p class="lead">Tempel pesan simulasi, dan penguji otomatis langsung menandai tanda bahaya serta menilai risikonya.</p>
   <div class="cta"><a class="btn" href="#menu" onclick="go('pesan')">Mulai menguji</a><a class="btn ghost" href="#menu" onclick="go('ring')">Lihat ringkasan</a></div>
   <div class="idcard"><b>Mini PBL · Build Cybersecurity for Humans</b><span>Kelompok ROFADEVER · Kelas 1-A Malam · Politeknik Negeri Batam</span><span>Dosen: Ahmad Hamim Thohari, S.S.T., M.T.</span><span>Tegar Muhammad Rover, Muhammad Fadhil Hawwas, Ahmad Fakhur Risyad, Romulus Girelli, Desi Novianti</span></div>
  </div>
  <div class="stage" aria-label="Contoh pesan phishing simulasi yang dianalisis">
   <svg class="hook" viewBox="0 0 60 70" fill="none" stroke="#4fc8e8" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M30 0V38C30 62 8 62 10 40M10 40l-5 7M10 40l7 5"/></svg>
   <div class="phone">
    <div class="screen">
     <div class="from">Nomor baru · tidak tersimpan</div>
     <div class="bubble"><mark class="h">Bonus pulsa!</mark> Selamat, nomor Anda terpilih. <mark class="u">Klaim sebelum hangus</mark> melalui <mark class="l">bit.ly/klaim-bonus</mark></div>
     <div class="sc"><div><span class="pill">WASPADA</span><b>Skor 3 dari 3</b></div><div class="mt"><i></i><i></i><i></i></div></div>
    </div>
   </div>
   <span class="fc f1">Hadiah gratis +1</span><span class="fc f2">Mendesak +1</span><span class="fc f3">URL pendek +1</span>
  </div>
 </div>
 <svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C240 70 480 0 720 30S1200 60 1440 20V60H0Z" fill="#f2f6fb"/></svg>`;

$('#steps').innerHTML = `<div class="wrap"><h2>Lima langkah aman sebelum bertindak</h2>
<ol class="st"><li><b>Tahan dulu</b><span>Jangan langsung mengeklik tautan.</span></li><li><b>Masukkan ke tool</b><span>Periksa pesan atau URL simulasi.</span></li><li><b>Lihat indikator</b><span>Baca skor dan alasannya.</span></li><li><b>Verifikasi</b><span>Konfirmasi lewat kanal resmi.</span></li><li><b>Abaikan atau blokir</b><span>Jika pesan tetap berisiko.</span></li></ol></div>`;
