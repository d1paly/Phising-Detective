// simpan-web: mencatat hasil pengujian ke log dan mengunduhnya sebagai hasil.csv
// Data hanya disimpan di memori browser selama halaman terbuka. Tidak dikirim ke mana pun.

$('#simpan').innerHTML = `
  <h3>Log simulasi (hasil.csv)</h3>
  <p>Setiap pengujian dicatat seperti file log di Linux: hanya kode pseudonim, simulasi, skor, dan kategori. Pilihan dan identitas tidak disimpan.</p>
  <pre id="log">kode,simulasi,skor,kategori</pre>
  <button class="btn alt" id="dl">Unduh hasil.csv</button>
  <pre>$ chmod 600 hasil.csv && ls -l hasil.csv
$ grep WASPADA hasil.csv | wc -l
$ sha256sum phishing_detective.py</pre>`;

let rows = ['kode,simulasi,skor,kategori'], n = 0;

// Dipanggil oleh fitur-pertanyaan setiap kali ada hasil uji
function catat(sim, skor, kat) {
  n++;
  rows.push(`P${String(n).padStart(2, '0')},${sim},${skor},${kat.replace(/ /g, '_')}`);
  $('#log').textContent = rows.join('\n');
}

$('#dl').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([rows.join('\n') + '\n'], {type: 'text/csv'}));
  a.download = 'hasil.csv';
  a.click();
};
