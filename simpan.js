// fitur-simpan: mencatat hasil uji ke log, menyimpannya di localStorage browser,
// menampilkan statistik, serta unduh, salin, dan hapus hasil.csv

$('#logcard').innerHTML = `
  <h3>Log simulasi (hasil.csv)</h3>
  <p>Setiap pengujian dicatat seperti file log di Linux: hanya kode pseudonim, waktu, simulasi, skor, dan kategori. Pilihan dan identitas tidak disimpan.</p>
  <p class="status" id="lstat"></p>
  <div class="stats" id="stats"></div>
  <pre id="log">kode,waktu,simulasi,skor,kategori</pre>
  <div class="logbar"><button class="btn" id="dl">Unduh hasil.csv</button><button class="btn alt" id="cp">Salin log</button><button class="btn danger" id="clr">Hapus log</button></div>
  <pre>$ chmod 600 hasil.csv && ls -l hasil.csv
$ grep WASPADA hasil.csv | wc -l
$ sha256sum phishing_detective.py</pre>`;

const LK='rofadever_phishing_log_v1',HEAD='kode,waktu,simulasi,skor,kategori';
let LOG=[],canStore=true;
function muat(){try{const s=localStorage.getItem(LK);const a=s?JSON.parse(s):[];LOG=Array.isArray(a)?a.filter(r=>r&&typeof r.k==='string'&&typeof r.w==='string'&&typeof r.s==='string'&&typeof r.c==='string'&&typeof r.n==='number'):[];}catch(e){LOG=[];}}
try{localStorage.setItem(LK+'_t','1');localStorage.removeItem(LK+'_t');}catch(e){canStore=false}
if(canStore)muat();
function simpan(){if(!canStore)return;try{localStorage.setItem(LK,JSON.stringify(LOG));}catch(e){canStore=false}}
const pad=x=>String(x).padStart(2,'0');
function stamp(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;}
const csv=()=>[HEAD].concat(LOG.map(r=>[r.k,r.w,r.s,r.n,r.c].join(','))).join('\n');
const KATS=[['TIDAK_TERDETEKSI','Tidak terdeteksi'],['PERLU_DIPERIKSA','Perlu diperiksa'],['WASPADA','Waspada']];
function renderLog(changed){
 const pre=$('#log');pre.textContent=csv();pre.scrollTop=pre.scrollHeight;
 $('#stats').innerHTML=`<span data-k="all">Total pengujian<b>${LOG.length}</b></span>`+KATS.map(k=>`<span data-k="${k[0]}">${k[1]}<b>${LOG.filter(r=>r.c===k[0]).length}</b></span>`).join('');
 $('#lstat').textContent=canStore?'Log tersimpan otomatis di browser ini (localStorage) dan tetap ada setelah halaman ditutup. Data tidak dikirim ke server mana pun.':'Browser ini memblokir penyimpanan, jadi log hanya bertahan selama halaman terbuka. Unduh hasil.csv sebelum menutup halaman.';
 if(changed){pre.classList.remove('flash');void pre.offsetWidth;pre.classList.add('flash');
  document.querySelectorAll('#stats span').forEach(s=>{if(s.dataset.k==='all'||s.dataset.k===changed)s.classList.add('bump')});}
}
function catat(sim,skor,kat){
 const u=LOG.reduce((m,r)=>Math.max(m,r.u||0),0)+1,c=kat.replace(/ /g,'_');
 LOG.push({u,k:'P'+String(u).padStart(2,'0'),w:stamp(),s:sim,n:skor,c});
 if(LOG.length>1000)LOG.shift();
 simpan();renderLog(c);
 toast(canStore?'Hasil dicatat dan tersimpan di browser':'Dicatat, tetapi belum tersimpan permanen');
}
window.addEventListener('storage',e=>{if(e.key===LK){muat();renderLog();}});

$('#dl').onclick=()=>{if(!LOG.length){toast('Log masih kosong, lakukan pengujian dulu');return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv()+'\n'],{type:'text/csv'}));a.download='hasil.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('hasil.csv diunduh');};
$('#cp').onclick=async()=>{if(!LOG.length){toast('Log masih kosong');return}
 try{await navigator.clipboard.writeText(csv());toast('Log disalin ke clipboard');}catch(e){toast('Gagal menyalin, gunakan Unduh hasil.csv');}};
let cf;$('#clr').onclick=()=>{const b=$('#clr');
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Yakin? Klik lagi untuk menghapus';clearTimeout(cf);cf=setTimeout(()=>{delete b.dataset.sure;b.textContent='Hapus log'},3500);return}
 clearTimeout(cf);delete b.dataset.sure;b.textContent='Hapus log';LOG=[];simpan();renderLog();toast('Log dihapus');};
renderLog();
