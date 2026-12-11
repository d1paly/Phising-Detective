// fitur-pertanyaan: penguji pesan otomatis, Periksa URL, Pengirim & Verifikasi,
// Keputusan, dan Kuis. Setiap hasil uji dicatat lewat catat() milik fitur-simpan.

const PANE_PESAN=`<section class="pane on" id="pesan"><h2>1. Penguji Pesan Otomatis</h2><p>Ketik atau tempel pesan simulasi. Sistem langsung mendeteksi indikator, menandai teksnya, dan menghitung skor tanpa perlu menekan tombol.</p>
<div class="note"><b>Penting:</b> Pakai pesan dummy. Jangan menempel pesan asli yang berisi OTP, kata sandi, atau data pribadi. Teks hanya diproses di browser kamu dan tidak dikirim ke mana pun.</div>
<div class="two"><div class="card"><label for="msg">Pesan simulasi</label><textarea id="msg" maxlength="700" placeholder="Contoh: Selamat! Nomor Anda terpilih mendapat bonus pulsa. Klaim sebelum hangus di bit.ly/klaim-bonus"></textarea>
<p class="smp"><b>Coba contoh:</b> <button class="cb" data-s="0">Bonus pulsa</button><button class="cb" data-s="1">Akun dibekukan</button><button class="cb" data-s="2">Beasiswa</button><button class="cb" data-s="3">Info kelas</button></p>
<label for="asal">Asal pesan</label><select id="asal"><option value="0">Kontak tersimpan atau tidak diketahui</option><option value="1">Nomor atau akun baru tidak dikenal</option></select></div>
<div class="card"><h3>Hasil penilaian otomatis</h3><div id="r-pesan"></div><p><button class="btn alt" id="lg">Catat hasil ke log</button></p></div></div>
<div class="card tbl"><h3>Indikator yang dideteksi</h3><table><tr><th>Indikator</th><th>Poin</th><th>Contoh pola yang dicari</th></tr><tr><td>Bahasa mendesak</td><td>1</td><td>sebelum hangus, segera, 1x24 jam, dibekukan</td></tr><tr><td>Iming-iming hadiah</td><td>1</td><td>bonus, gratis, terpilih, pemenang, undian</td></tr><tr><td>Tautan mencurigakan</td><td>1</td><td>shortlink, http, simbol @, domain tidak resmi, “klik tautan berikut”</td></tr><tr><td>File atau aplikasi asing</td><td>1</td><td>.apk, .exe, .zip, unduh aplikasi</td></tr><tr><td>Meminta data sensitif</td><td>1</td><td>OTP, kata sandi, PIN, data lengkap</td></tr><tr><td>Menyerupai instansi</td><td>1</td><td>admin, customer service, bank, petugas</td></tr><tr><td>Pengirim tidak dikenal</td><td>1</td><td>dipilih pada kolom asal pesan</td></tr></table></div>
<div class="note"><b>Aturan simulasi:</b> Setiap indikator yang terdeteksi bernilai 1 poin dan skor dibatasi maksimum 3. Kategori: 0 tidak terdeteksi, 1 perlu diperiksa, 2–3 waspada. Deteksi berbasis kata kunci sehingga bisa meleset: pesan penipuan dengan kata yang tidak dikenal aturan tetap lolos, dan pesan sah bisa salah ditandai.</div>
<p><b>Diskusi:</b> Ubah satu kata pada pesan contoh sampai skornya turun. Apa artinya bagi kekuatan deteksi berbasis kata kunci?</p></section>`;
const DET=[
 {k:'mendesak',n:'Bahasa mendesak atau bertenggat',r:'Bahasa mendesak mendorong kamu bertindak sebelum berpikir.',re:/sebelum\s+(?:hangus|habis|kedaluwarsa)|\bsegera\b|sekarang juga|hari ini juga|kesempatan terakhir|\bburuan\b|\burgent\b|dibekukan|diblokir|\b\d+\s?x\s?\d+\s?jam\b|\bdalam\s+\d+\s?(?:jam|menit)\b|\bhangus\b/gi},
 {k:'hadiah',n:'Iming-iming hadiah atau bonus',r:'Hadiah tak terduga adalah umpan yang paling sering dipakai.',re:/hadiah|bonus|gratis|terpilih|pemenang|undian|giveaway|cashback|selamat[^.!?\n]{0,30}(?:menang|mendapat)|beasiswa[^.!?\n]{0,25}(?:juta|ribu)/gi},
 {k:'file',n:'File atau aplikasi mencurigakan',r:'File atau aplikasi asing dapat berisi malware.',re:/\b[\w-]+\.(?:apk|exe|zip|rar|scr|bat|msi|jar|docm|xlsm|vbs)\b|(?:unduh|download|install|pasang)\s+(?:file|aplikasi|apk)/gi},
 {k:'sensitif',n:'Meminta data rahasia atau sensitif',r:'Pihak resmi tidak meminta OTP, kata sandi, atau data berlebihan lewat pesan.',re:/\botp\b|kode\s+(?:verifikasi|otp|rahasia|keamanan)|kata\s*sandi|password|\bpin\b|\bcvv\b|nomor\s+(?:kartu|rekening)|\bktp\b|data\s+pribadi|(?:isi|mengisi|kirim|kirimkan)\s+data(?:\s+lengkap)?|data\s+lengkap/gi},
 {k:'instansi',n:'Menyerupai instansi atau pihak resmi',r:'Pelaku sering menyamar sebagai instansi untuk membangun kepercayaan.',re:/\badmin\b|customer\s+service|call\s+center|layanan\s+pelanggan|tim\s+(?:resmi|support|keamanan)|\bpetugas\b|\bbank\b|\bojk\b|kominfo|polri|kepolisian|kementerian|bpjs|\bpln\b|telkomsel|atas\s+nama|mengatasnamakan/gi}];
const NAMAI={tautan:'Tautan mencurigakan',pengirim:'Pengirim tidak dikenal'};
const URLRE=/\b(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:ac\.id|go\.id|co\.id|or\.id|com|net|org|id|ly|me|xyz|top|info|biz|link|site|online|example|app|click|cc|tk|ga|cf|ml|io|co)\b(?:\/[^\s]*)?|\b\d{1,3}(?:\.\d{1,3}){3}\b[^\s]*/gi;
const PHR=/klik\s+(?:tautan|link|di\s*sini)|(?:tautan|link)\s+berikut|(?:melalui|lewat|buka)\s+(?:tautan|link)/gi;
function cekUrl(u){const l=u.toLowerCase(),r=[],h=l.replace(/^https?:\/\//,'').split(/[\/?#]/)[0];
 if(/^http:\/\//.test(l))r.push('Tautan memakai http tanpa enkripsi.');
 if(/(^|\.)(bit\.ly|tinyurl\.com|s\.id|cutt\.ly|t\.co|is\.gd|shorturl\.at|rebrand\.ly)$/.test(h))r.push('Shortlink menyembunyikan tujuan asli.');
 if(l.includes('@'))r.push('Simbol @ dapat menyamarkan tujuan tautan.');
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(h))r.push('Tautan berupa alamat IP, bukan nama domain.');
 if(/login|bonus|hadiah|klaim|claim|verifikasi|promo|gratis/.test(l))r.push('Alamat memuat kata pancingan.');
 if(!r.length&&!/\.(ac|go)\.id$/.test(h))r.push('Domain belum bisa dipastikan resmi, verifikasi dulu.');
 return r;}
function analisis(t,asal){
 const hits=[],alasan={};
 const add=(k,why)=>{(alasan[k]=alasan[k]||[]);if(!alasan[k].includes(why))alasan[k].push(why);};
 DET.forEach(d=>{for(const m of t.matchAll(d.re)){hits.push({s:m.index,e:m.index+m[0].length,k:d.k,x:m[0]});add(d.k,d.r);}});
 for(const m of t.matchAll(URLRE)){const r=cekUrl(m[0]);if(r.length){hits.push({s:m.index,e:m.index+m[0].length,k:'tautan',x:m[0]});r.forEach(x=>add('tautan',x));}}
 for(const m of t.matchAll(PHR)){hits.push({s:m.index,e:m.index+m[0].length,k:'tautan',x:m[0]});add('tautan','Pesan mengarahkan kamu membuka tautan.');}
 if(+asal)add('pengirim','Nomor atau akun pengirim tidak dikenal.');
 hits.sort((a,b)=>a.s-b.s||b.e-a.e);
 let pos=0,hl='';
 hits.forEach(h=>{if(h.s<pos)return;hl+=esc(t.slice(pos,h.s))+`<mark class="m m-${h.k}">${esc(t.slice(h.s,h.e))}</mark>`;pos=h.e;});
 hl+=esc(t.slice(pos));
 return{alasan,hl,raw:Object.keys(alasan).length};}
const SMP=[['Halo Kak, selamat nomor Anda terpilih mendapat bonus pulsa/kuota gratis! Klaim sebelum hangus 1x24 jam di bit.ly/klaim-bonus',1],['PERINGATAN: akun Anda akan dibekukan hari ini. Segera verifikasi dan masukkan kata sandi di login-akun.example/verify. Salam, Admin Layanan',1],['Beasiswa Rp50 juta dibuka! Daftar di http://pendaftaran-beasiswa.example/form lalu isi data lengkap dan kirim kode OTP untuk verifikasi.',1],['Jadwal kuis Alpro dimajukan Kamis pukul 19.00. Detail ada di https://lms.polibatam.ac.id seperti biasa.',0]];
let LAST=null;
function nilaiPesan(){
 const t=$('#msg').value.trim(),box=$('#r-pesan');
 if(!t){LAST=null;box.innerHTML='<div class="res">Ketik atau tempel pesan simulasi untuk mulai dinilai.</div>';return;}
 const a=analisis($('#msg').value,$('#asal').value),skor=Math.min(a.raw,3),[kat,w,saran]=KAT(skor);LAST={skor,kat};
 const nm=k=>(DET.find(d=>d.k===k)||{}).n||NAMAI[k];
 box.innerHTML=`<span class="badge" style="background:${w}">${kat}</span> <b>Skor ${skor} dari 3</b>${meter(skor,w)}
 <p><b>Teks yang ditandai:</b></p><div class="hl">${a.hl}</div>
 <p><b>Indikator terdeteksi (${a.raw}):</b></p>${a.raw?'<ul>'+Object.keys(a.alasan).map(k=>`<li><b>${nm(k)}</b><br>${a.alasan[k].join(' ')}</li>`).join('')+'</ul>':'<p>Tidak ada indikator yang cocok dengan aturan.</p>'}
 ${a.raw>3?`<p>Terdeteksi ${a.raw} indikator, tetapi skor dibatasi maksimum 3.</p>`:''}<p><b>Saran:</b> ${saran}</p>${NOTE}`;}

const SIM={
 url:{t:'2. Periksa URL',b:'Uji URL',
  d:'Periksa ciri-ciri sebuah tautan dummy. Alat ini tidak pernah membuka tautan.',
  f:[
  ['Protokol',[['https://',0],['http:// (tanpa enkripsi)',1,'Koneksi tidak terenkripsi, sedangkan situs resmi umumnya memakai https.']]],
  ['Bentuk alamat',[['Nama domain jelas, misalnya polibatam.ac.id',0],['Shortlink, misalnya bit.ly',1,'Shortlink menyembunyikan tujuan asli sebelum dibuka.'],['Berupa angka IP, misalnya 192.0.2.10',1,'Situs resmi jarang memakai alamat IP secara langsung.']]],
  ['Ejaan domain',[['Sama persis dengan domain resmi',0],['Mirip tetapi berbeda, misalnya polibatarn.ac.id',1,'Domain yang meniru ejaan resmi adalah teknik penyamaran yang umum.']]],
  ['Simbol dan kata pancingan',[['Tidak ada',0],['Ada @ atau kata login, bonus, hadiah, klaim',1,'Simbol @ dapat menyamarkan tujuan, dan kata pancingan sering dipakai penipu.']]],
  ['Panjang alamat',[['Pendek dan wajar',0],['Lebih dari 40 karakter',1,'Alamat panjang sering dipakai untuk menyembunyikan domain sebenarnya.']]]],
  g:'<div class="card tbl"><h3>Contoh URL dummy</h3><table><tr><th>URL</th><th>Temuan</th><th>Skor</th></tr><tr><td>https://polibatam.ac.id/jadwal</td><td>Tidak ada</td><td>0</td></tr><tr><td>http://bonus-pulsa.example/login@klaim</td><td>http, simbol @ dan kata pancingan</td><td>2</td></tr><tr><td>http://bit.ly/klaim-bonus</td><td>http, shortlink, kata pancingan</td><td>3</td></tr></table></div>',
  rule:'Setiap ciri berisiko bernilai 1 poin dan skor dibatasi maksimum 3. URL tanpa temuan tetap bisa berbahaya, jadi aturan ini punya keterbatasan.',
  disc:'Kenapa shortlink tetap berisiko walaupun tujuannya terlihat wajar saat dibuka?'},
 kirim:{t:'3. Pengirim & Verifikasi',b:'Uji Pengirim',
  d:'Nilai kepercayaan pengirim dan apakah isi pesan bisa diverifikasi lewat kanal resmi.',
  f:[
  ['Asal pesan',[['Kontak tersimpan',0],['Nomor atau akun baru tidak dikenal',1,'Pengirim asing tidak bisa dipastikan identitasnya.']]],
  ['Klaim identitas',[['Tidak mengaku pihak tertentu',0],['Mengaku dosen, pengurus, atau instansi',1,'Klaim otoritas sering dipakai agar korban menurut.']]],
  ['Kanal pesan',[['Grup atau kanal resmi terverifikasi',0],['Pesan pribadi atau email tidak resmi',1,'Pengumuman resmi biasanya lewat kanal terverifikasi.']]],
  ['Konfirmasi lewat kanal resmi',[['Bisa dikonfirmasi',0],['Tidak bisa atau menolak dikonfirmasi',1,'Pesan yang sah umumnya bisa diverifikasi lewat kanal resmi.']]],
  ['Sumber pesan berantai',[['Jelas dan bisa ditelusuri',0],['Tidak jelas, hanya “teruskan ke semua”',1,'Pesan berantai tanpa sumber mudah dipakai menyebarkan hoaks atau penipuan.']]]],
  g:'<div class="card tbl"><h3>Cara verifikasi yang aman</h3><table><tr><th>Situasi</th><th>Langkah aman</th></tr><tr><td>Mengaku dosen atau pengurus</td><td>Tanyakan langsung lewat kontak yang sudah kamu simpan.</td></tr><tr><td>Info beasiswa atau hadiah</td><td>Cari pengumuman di situs atau akun resmi yang kamu buka sendiri.</td></tr><tr><td>Pesan berantai</td><td>Telusuri sumbernya sebelum meneruskan ke grup.</td></tr></table></div>',
  rule:'Setiap kondisi berisiko bernilai 1 poin dan skor dibatasi maksimum 3. Verifikasi dilakukan lewat kanal yang kamu cari sendiri, bukan lewat tautan di pesan.',
  disc:'Sebagai anggota grup kelas, apa risikonya jika kamu meneruskan pesan yang belum diverifikasi?'}
};
const MX={0:{klik:['BERISIKO','Skor rendah bukan bukti aman. Periksa pengirim dan konteks dulu sebelum mengeklik.'],abaikan:['KURANG TEPAT','Aman, tetapi pesan yang sah bisa terlewat. Cek konteks bila ternyata penting.'],verif:['TEPAT','Memeriksa pengirim dan konteks lewat kanal resmi adalah kebiasaan yang baik.'],blokir:['KURANG TEPAT','Belum ada indikator yang dipilih, jadi pemblokiran belum diperlukan.']},
 1:{klik:['BERISIKO','Masih ada indikator yang belum jelas. Verifikasi dulu sebelum mengeklik.'],abaikan:['KURANG TEPAT','Boleh jika pesan tidak penting, tetapi memverifikasi lebih baik.'],verif:['TEPAT','Satu indikator perlu dicek lebih lanjut, dan verifikasi adalah langkah yang sesuai.'],blokir:['KURANG TEPAT','Blokir hanya jika pengirim tetap mencurigakan setelah diperiksa.']},
 2:{klik:['BERISIKO','Beberapa indikator ditemukan. Mengeklik tautan dapat membuka halaman palsu.'],abaikan:['TEPAT','Mengabaikan pesan berindikator banyak menghindarkanmu dari risiko.'],verif:['TEPAT','Lakukan lewat kanal resmi yang kamu cari sendiri, bukan lewat tautan di pesan.'],blokir:['TEPAT','Memblokir mencegah pesan serupa dan melindungi kamu.']}};
const SC={'TEPAT':'var(--ok)','KURANG TEPAT':'var(--mid)','BERISIKO':'var(--bad)'};
const QZ=[['Kamu menempel sebuah pesan dan sistem otomatis menandai bahasa mendesak, file asing, dan permintaan OTP. Simulasi mana yang dipakai?',0],['Kamu memeriksa protokol, shortlink, dan ejaan domain. Simulasi mana yang dipakai?',1],['Pesan dari nomor baru mengaku dosen dan perlu dikonfirmasi lewat kanal resmi. Simulasi mana yang dipakai?',2],['Setelah melihat skor, kamu memilih mengeklik, mengabaikan, memverifikasi, atau memblokir. Simulasi mana yang dipakai?',3]];
const QO=['Penguji Pesan','Periksa URL','Pengirim & Verifikasi','Keputusan'];

// HTML panel 1-4 (dipasang ke #panes oleh js/app.js)
function htmlFitur(){
 let H=PANE_PESAN;
Object.keys(SIM).forEach((id,i)=>{const s=SIM[id];
 H+=`<section class="pane" id="${id}"><h2>${s.t}</h2><p>${s.d}</p><div class="card"><div class="fg">${s.f.map((f,j)=>sel(id+j,f[0],f[1].map(o=>o[0]))).join('')}</div><button class="btn" data-run="${id}">${s.b}</button> <button class="btn alt" data-rst="${id}">Reset</button><div class="res" id="r-${id}">Atur kondisi, lalu tekan ${s.b}.</div></div>${s.g}<div class="note"><b>Aturan simulasi:</b> ${s.rule}</div><p><b>Diskusi:</b> ${s.disc}</p></section>`;});
H+=`<section class="pane" id="putus"><h2>4. Keputusan Pengguna</h2><p>Setelah melihat hasil analisis, pengguna menentukan tindakan. Uji apakah tindakanmu sesuai dengan kategori risikonya.</p><div class="card"><div class="fg">${sel('pk','Kategori hasil analisis',['Tidak terdeteksi (skor 0)','Perlu diperiksa (skor 1)','Waspada (skor 2–3)'])}${sel('pa','Tindakan yang kamu pilih',['Langsung mengeklik tautan','Mengabaikan pesan','Verifikasi lewat kanal resmi','Memblokir pengirim'])}</div><button class="btn" data-run="putus">Uji Keputusan</button><div class="res" id="r-putus">Pilih kategori dan tindakan, lalu tekan Uji Keputusan.</div></div><div class="card tbl"><h3>Gambaran tindakan yang disarankan</h3><table><tr><th>Kategori</th><th>Tindakan yang disarankan</th></tr><tr><td>Tidak terdeteksi</td><td>Tetap periksa pengirim dan konteks pesan.</td></tr><tr><td>Perlu diperiksa</td><td>Verifikasi lewat kanal resmi.</td></tr><tr><td>Waspada</td><td>Jangan klik. Verifikasi lewat kanal resmi, abaikan, atau blokir.</td></tr></table></div><div class="note"><b>Aturan simulasi:</b> Tindakan dinilai TEPAT, KURANG TEPAT, atau BERISIKO berdasarkan kategori skor. Mengeklik tautan tanpa verifikasi selalu dinilai berisiko.</div><p><b>Diskusi:</b> Mengapa verifikasi lewat kanal resmi tetap disarankan walaupun skornya 0?</p></section>`;
 return H;
}

// Kuis (dipasang ke #kuis di panel Ringkasan milik docs-web)
const KUIS_HTML=`<div class="card"><h3>Kuis pemahaman</h3>${QZ.map((q,i)=>`<div class="q"><p>${i+1}. ${q[0]}</p>${sel('q'+i,'',QO,1)}<div id="f${i}"></div></div>`).join('')}<button class="btn" id="kq">Periksa Jawaban</button><p id="kh">Jawab semua pertanyaan untuk melihat hasil.</p></div>`;

function ujiSim(id){
 const s=SIM[id],alasan=[];
 s.f.forEach((f,j)=>{const o=f[1][+$('#'+id+j).value];if(o[1])alasan.push(o[2]);});
 const raw=alasan.length,skor=Math.min(raw,3),[kat,w,saran]=KAT(skor);
 $('#r-'+id).innerHTML=`<span class="badge" style="background:${w}">${kat}</span> <b>Skor ${skor} dari 3</b>${meter(skor,w)}
 <p><b>Alasan sistem:</b></p><ul>${raw?alasan.map(a=>`<li>${a}</li>`).join(''):'<li>Tidak ada indikator berisiko yang dipilih.</li>'}</ul>
 ${raw>3?`<p>Terdeteksi ${raw} indikator, tetapi skor dibatasi maksimum 3.</p>`:''}
 <p><b>Saran:</b> ${saran}</p>${NOTE}`;
 catat(id,skor,kat);
}
function ujiPutus(){
 const k=+$('#pk').value,a=['klik','abaikan','verif','blokir'][+$('#pa').value],[st,al]=MX[k][a];
 $('#r-putus').innerHTML=`<span class="badge" style="background:${SC[st]}">${st}</span><p><b>Alasan sistem:</b> ${al}</p>${NOTE}`;
 catat('putus',k===2?3:k,k===2?'WASPADA':k===1?'PERLU DIPERIKSA':'TIDAK TERDETEKSI');
}

// Dipanggil oleh js/app.js setelah semua panel terpasang
function initFitur(){
$('#kuis').innerHTML=KUIS_HTML;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.run)b.dataset.run==='putus'?ujiPutus():ujiSim(b.dataset.run);
 if(b.dataset.rst){const id=b.dataset.rst;SIM[id].f.forEach((f,j)=>$('#'+id+j).value=0);$('#r-'+id).innerHTML='Atur kondisi, lalu tekan '+SIM[id].b+'.';}
});
$('#msg').addEventListener('input',nilaiPesan);$('#asal').addEventListener('change',nilaiPesan);
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const x=SMP[+b.dataset.s];$('#msg').value=x[0];$('#asal').value=x[1];nilaiPesan();});
$('#lg').onclick=()=>{if(LAST)catat('pesan',LAST.skor,LAST.kat);};
nilaiPesan();
let lastQ='';
$('#kq').onclick=()=>{
 let ok=0,done=true;
 QZ.forEach((q,i)=>{const v=$('#q'+i).value;if(v===''){done=false;return}
  const b=+v===q[1];if(b)ok++;$('#f'+i).innerHTML=b?'<span class="ok">Benar</span>':`<span class="no">Kurang tepat.</span> Jawaban: ${QO[q[1]]}`;});
 $('#kh').textContent=done?`Skor kuis: ${ok} dari ${QZ.length}`:'Jawab semua pertanyaan untuk melihat hasil.';
 if(done){const sig=QZ.map((q,i)=>$('#q'+i).value).join('');if(sig!==lastQ){lastQ=sig;catat('kuis',ok,`KUIS ${ok} DARI ${QZ.length}`);}else toast('Hasil kuis yang sama sudah tercatat di log');}
};
}
