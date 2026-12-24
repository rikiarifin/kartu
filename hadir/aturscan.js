// Pengatur tampilan scan: isi layar HP digeser, ditarik, dan ditulis langsung seperti di Word.
window.ATURSCAN=(()=>{
const {SW,SH,LX,LT,LB,LABEL,DATA,AWAL,buat,rapi,rapiEl,gambar}=TAMPIL;
const st=document.createElement('style');
st.textContent=`#as{display:flex;flex-direction:column;gap:20px}#as h2{margin:0}#as .kt{background:#fff;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:14px}
#as .pl2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}#as .pl2 button{min-height:84px;text-align:left;border:3px solid var(--g);border-radius:12px;background:#fff;padding:12px 16px;font-size:14px;color:var(--a);cursor:pointer}#as .pl2 button[aria-pressed=true]{border-color:var(--n);background:#EEF3F8}#as .pl2 b{display:block;font-size:17px;color:var(--t)}#as .rk{flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:12px}#as .rk>div{flex:none}#as .rk button[aria-pressed=true],#as .tb button[aria-pressed=true],#as .tb button[aria-pressed=true]:hover{background:var(--n);color:#fff}
#as .kt>div,#as .kt .f,#as .kt .f input{width:100%;max-width:none}#as .tb select{min-height:44px;border:2px solid #5F7590;border-radius:10px;padding:0 8px;font-size:15px;background:#fff;color:var(--t)}
#as .bw{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}#as .bw>*{min-width:0}
#as .rb{position:sticky;top:0;z-index:5;background:#fff;border-radius:14px;padding:12px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;box-shadow:0 2px 10px rgba(18,38,63,.12)}
#as .rb button,#as .tb button{min-height:44px;min-width:44px;padding:0 12px;border:0;border-radius:10px;background:var(--l);color:var(--n);font-weight:700;font-size:15px;cursor:pointer}#as .rb button:hover,#as .tb button:hover{background:#C9D8E8}#as .rb button[aria-pressed=true]{background:var(--n);color:#fff}#as .rb button:disabled{opacity:.4;cursor:default}#as .rb .hp{color:var(--m)}
#as .rb select,#as .rb input[type=number]{min-height:44px;border:2px solid #5F7590;border-radius:10px;padding:0 8px;font-size:15px;background:#fff;color:var(--t)}#as .rb input[type=number]{width:74px}#as .rb label{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600}#as .rb input[type=color]{width:44px;height:44px;padding:3px;border:2px solid #5F7590;border-radius:10px;background:#fff}#as .rb input[type=range]{width:120px;accent-color:var(--n)}#as input[type=checkbox]{width:22px;height:22px;accent-color:var(--n);flex:none}#as .rb i{width:1px;height:28px;background:var(--g)}
#as .tb{display:flex;flex-wrap:wrap;gap:8px}#as .pg2{flex:1 1 420px;background:#C9D5E2;border-radius:14px;padding:20px 8px;display:flex;flex-direction:column;align-items:center;gap:14px}
#lyr{position:relative;border:8px solid #12263F;border-radius:32px;box-sizing:content-box;touch-action:none;user-select:none;-webkit-user-select:none}#lyr .te{cursor:move}#lyr .te:hover{outline:2px dashed #D72638}#lyr [contenteditable]{cursor:text;user-select:text;-webkit-user-select:text;outline:none}
#lyr .pil{position:absolute;outline:2px solid #D72638;pointer-events:none;z-index:9}#lyr .pil b{position:absolute;width:26px;height:26px;margin:-13px;pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center}#lyr .pil b::after{content:"";width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #D72638}
#lyr .gr{position:absolute;background:#D72638;z-index:8;pointer-events:none}
#as .dt{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--g);min-height:50px}#as .dt label{flex:1;display:flex;align-items:center;gap:12px;min-height:44px;font-weight:600}#as .dt button{width:44px;height:44px;border:0;border-radius:8px;background:var(--l);color:var(--n);font-size:18px;cursor:pointer}`;
document.head.append(st);
const NM={foto:'Foto',logo:'Logo sekolah',gambar:'Gambar',pita:'Status hadir',ikon:'Tanda status',kotak:'Kotak',teks:'Tulisan',tombol:'Tombol',hitung:'Hitung mundur',nama:'Nama',kelas:'Kelas',nis:'NIS',nisn:'NISN',jk:'Jenis kelamin',ttl:'Tempat, tanggal lahir'};
const SIS={nisn:'0130000013',nis:'250003',nama:'Budi Santoso',kelas:'VII.1',jk:'Laki-laki',ttl:'Tangerang, 2 Juli 2014',foto:''};
const LAYAR={biasa:[390,760],pendek:[360,600],panjang:[390,860],tablet:[600,800]};
let S,img,P,pilih,riw,maju,catatan,contoh,layar,panjang,umum,mk;
const $=(s,a=document)=>a.querySelector(s),$$=(s,a=document)=>[...a.querySelectorAll(s)],esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const status=()=>umum?{judul:'KARTU PELAJAR',ket:'Identitas siswa sesuai data sekolah',w:'#0F3A6B',t:'#ffffff',ikon:'benar'}:({tepat:{judul:S.tepat||'HADIR TEPAT WAKTU',ket:'Pukul 06.42',w:'#176B3A',t:'#ffffff',ikon:'benar'},telat:{judul:S.telat||'HADIR TERLAMBAT',ket:'Pukul 07.12, lewat 12 menit',w:'#F2C230',t:'#12263F',ikon:'jam'},sudah:{judul:'SUDAH ABSEN',ket:'Tercatat pukul 06.42 (tepat waktu)',w:'#3F4E61',t:'#ffffff',ikon:'jam'},tolak:{judul:'KARTU TIDAK BERLAKU',ket:'Sudah diganti kartu baru. Lapor ke Guru BK',w:'#B3202E',t:'#ffffff',ikon:'salah'}})[contoh];
// simpan keadaan sebelum diubah supaya bisa diurungkan; geseran beruntun dihitung satu
function catat(k){const t=Date.now();if(k&&k===catatan.k&&t-catatan.t<900){catatan.t=t;return}catatan={k,t};riw.push(JSON.stringify(S));if(riw.length>60)riw.shift();maju=[]}
function balik(a,b){if(!a.length)return;b.push(JSON.stringify(S));const n=S.els.indexOf(pilih);S=JSON.parse(a.pop());catatan={};pilih=pilih==='lat'?'lat':S.els[n]||null;susun()}
const ubah=(k,f)=>{catat(k);f();lukis()};
function lukis(){
 const el=$('#lyr');if(!el)return;
 const s=S.sus==='kini'?{...S,...AWAL.kini(umum?S.o:S.p),lat:{...S.lat,g:false,warna:'st'}}:S;
 if(S.sus==='kini'&&!(umum?S.o:S.p).includes('foto'))s.els=s.els.filter(e=>e.j!=='foto');
 if(S.sus==='kini'&&!(umum?S.o:S.p).includes('kelas'))s.els=s.els.filter(e=>e.j!=='kelas');
 mk=gambar(el,s,img,status(),{...SIS,nama:panjang?'Muhammad Fajar Ramadhan Al Farisi':SIS.nama},{edit:true,boleh:umum?S.o:null,umum});
 if(S.sus==='atur'){$$('.te',el).forEach(d=>{const e=S.els[d.dataset.n];d.onpointerdown=v=>pegang(v,e,d);d.ondblclick=()=>tulis(e,d)});bingkai()}
}
function bingkai(){
 $$('.pil,.gr',$('#lyr')).forEach(x=>x.remove());if(!pilih||pilih==='lat')return;
 const p=document.createElement('div');p.className='pil';p.style.cssText=`left:${pilih.x}px;top:${pilih.y}px;width:${pilih.w}px;height:${pilih.h}px`;
 [['0%','0%','nw'],['100%','0%','ne'],['0%','100%','sw'],['100%','100%','se']].forEach(([x,y,a])=>{const b=document.createElement('b');b.style.cssText=`left:${x};top:${y};cursor:${a}-resize;transform:scale(${1/mk.k})`;b.dataset.a=a;b.onpointerdown=v=>tarik(v,a);p.append(b)});mk.tk.append(p);
}
const taruh=(e)=>{const d=$(`#lyr [data-n="${S.els.indexOf(e)}"]`),p=$('#lyr .pil');[d,p].forEach(x=>{if(x)Object.assign(x.style,{left:e.x+'px',top:e.y+'px',width:e.w+'px',height:e.h+'px'})})};
function gerak(v,t,jalan,akhir){v.preventDefault();v.stopPropagation();const x=v.clientX,y=v.clientY;let geser=false;try{t.setPointerCapture(v.pointerId)}catch(e){}
 t.onpointermove=m=>{const a=(m.clientX-x)/mk.k,b=(m.clientY-y)/mk.k;if(!geser&&Math.hypot(a,b)<3)return;if(!geser){geser=true;catat()}jalan(a,b)};
 t.onpointerup=t.onpointercancel=()=>{t.onpointermove=t.onpointerup=t.onpointercancel=null;if(geser)akhir()}}
// garis bantu: menempel ke tengah layar dan ke tepi bagian lain
function tempel(e){
 const X=[SW/2,20,SW-20],Y=[SH/2];S.els.forEach(o=>{if(o!==e){X.push(o.x,o.x+o.w/2,o.x+o.w);Y.push(o.y,o.y+o.h/2,o.y+o.h)}});
 const cari=(a,ps)=>{let b=null;ps.forEach(p=>a.forEach(q=>{const s=q-p;if(Math.abs(s)<4&&(!b||Math.abs(s)<Math.abs(b.s)))b={s,q}}));return b};
 const h=cari(X,[e.x,e.x+e.w/2,e.x+e.w]),k=cari(Y,[e.y,e.y+e.h/2,e.y+e.h]);if(h)e.x+=h.s;if(k)e.y+=k.s;
 $$('.gr',$('#lyr')).forEach(x=>x.remove());const g=(c)=>{const d=document.createElement('div');d.className='gr';d.style.cssText=c;mk.tk.append(d)};if(h)g(`left:${h.q}px;top:0;width:1.5px;height:${SH}px`);if(k)g(`top:${k.q}px;left:0;height:1.5px;width:${SW}px`);
}
const batas=e=>{e.x=Math.round(Math.max(-LX,Math.min(SW+LX-Math.min(e.w,20),e.x)));e.y=Math.round(Math.max(-LT,Math.min(SH+LB-Math.min(e.h,20),e.y)))};
function pegang(v,e,d){
 if(d.isContentEditable||$('[contenteditable]',d))return;if(pilih!==e){pilih=e;bingkai();pita()}
 const x=e.x,y=e.y;gerak(v,d,(a,b)=>{e.x=x+a;e.y=y+b;tempel(e);batas(e);taruh(e)},lukis);
}
function tarik(v,a){
 const e=pilih,o={...e},tetap=['foto','logo','gambar','ikon','hitung'].includes(e.j);
 gerak(v,v.currentTarget,(dx,dy)=>{let w=o.w+(a[1]==='e'?dx:-dx),h=o.h+(a[0]==='s'?dy:-dy);if(tetap){const k=Math.max(w/o.w,h/o.h,24/Math.min(o.w,o.h));w=o.w*k;h=o.h*k}
  w=Math.max(24,Math.min(SW+2*LX,w));h=Math.max(16,Math.min(SH+LT+LB,h));if(tetap){const k=Math.min(w/o.w,h/o.h);w=o.w*k;h=o.h*k}
  e.w=Math.round(w);e.h=Math.round(h);if(a[1]==='w')e.x=Math.round(o.x+o.w-e.w);if(a[0]==='n')e.y=Math.round(o.y+o.h-e.h);taruh(e)},lukis);
}
// klik dua kali: tulis langsung di layar
function tulis(e,d){
 const st2=e.j==='pita'&&!umum&&(contoh==='tepat'||contoh==='telat');if(e.j!=='teks'&&!st2)return;
 const i=d.firstElementChild;if(st2)i.textContent=status().judul;else if(!e.isi)i.textContent='';d.style.fontSize=e.f+'px';i.contentEditable='true';i.focus();const r=document.createRange();r.selectNodeContents(i);const s=getSelection();s.removeAllRanges();s.addRange(r);
 i.onpointerdown=v=>v.stopPropagation();i.onkeydown=v=>{v.stopPropagation();if(v.key==='Enter'||v.key==='Escape'){v.preventDefault();i.blur()}};
 i.onblur=()=>{i.onblur=null;const t=i.textContent.replace(/\s+/g,' ').trim();catat();if(st2)S[contoh]=t.slice(0,28);else e.isi=t.slice(0,160);susun()};
}
const pil=(k,p,v,n)=>`<select data-k="${k}" aria-label="${n}">${p.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join('')}</select>`;
// warna st dan ts mengikuti warna status, jadi diberi pilihan sendiri
const wrn=(k,v,n,ks)=>`<label>${n}<input type="color" data-k="${k}" value="${/^#/.test(v)?v:'#ffffff'}" aria-label="${n}"></label><select data-w="${k}" aria-label="Sumber ${n}"><option value="">Pilih warna</option><option value="st"${v==='st'?' selected':''}>Ikut warna status</option><option value="ts"${v==='ts'?' selected':''}>Kontras status</option>${ks?`<option value="x"${v===''?' selected':''}>Tanpa warna</option>`:''}</select>`;
function pita(){
 const r=$('#rb');if(!r)return;const e=pilih,kn=`<button data-a="urung" ${riw.length?'':'disabled'} title="Urungkan (Ctrl+Z)">Urungkan</button><button data-a="ulang" ${maju.length?'':'disabled'}>Ulangi</button><i></i>`;
 if(!e)r.innerHTML=kn+'<span>Klik bagian mana pun di layar HP. Klik dua kali untuk menulis.</span>';
 else if(e==='lat')r.innerHTML=kn+`<b>Latar</b><button data-a="lat">${S.lat.g&&img.lat?'Ganti gambar':'Pasang gambar'}</button>${S.lat.g&&img.lat?`<label>Besar<input type="range" data-l="z" min="0.5" max="3" step="0.02" value="${S.lat.z}"></label><span>Tarik latarnya untuk menggeser</span><button data-a="latpas">Paskan</button><button class="hp" data-a="lathapus">Hapus gambar</button>`:''}${wrn('latwarna',S.lat.warna,'Warna')}`;
 else r.innerHTML=kn+`<b>${NM[e.j]}</b>${'huruf'in e?pil('huruf',[['b','Biasa'],['m','Montserrat'],['o','Oswald'],['a','Arial'],['s','Times'],['t','Tulis tangan']],e.huruf,'Huruf')+`<button data-a="f-" aria-label="Kecilkan huruf">A&#8722;</button><input type="number" data-k="f" min="8" max="90" value="${Math.round(e.f)}" aria-label="Ukuran huruf"><button data-a="f+" aria-label="Besarkan huruf">A+</button><button data-a="tebal" aria-pressed="${e.tebal}" aria-label="Tebal"><b>B</b></button>`+pil('rata',[['l','Rata kiri'],['c','Rata tengah'],['r','Rata kanan'],...(LABEL[e.j]?[['j','Label kiri, isi kanan']]:[])],e.rata,'Rata')+(LABEL[e.j]?`<label><input type="checkbox" data-k="label"${e.label?' checked':''}>Label</label>`:''):''}${'warna'in e?wrn('warna',e.warna,'Warna'):''}${'latar'in e?wrn('latar',e.latar,e.j==='kotak'?'Isi':'Latar',e.j!=='kotak'):''}${e.j==='foto'?`<label>Bingkai<input type="range" data-k="bt" min="0" max="12" value="${e.bt}"></label>${wrn('bw',e.bw,'Warna')}`:''}${'r'in e?`<label>Sudut<input type="range" data-k="r" min="0" max="99" value="${e.r}"></label>`:''}${'op'in e?`<label>Kepekatan<input type="range" data-k="op" min="5" max="100" value="${e.op}"></label>`:''}<i></i><button data-a="tengah">Tengahkan</button><button data-a="depan">Ke depan</button><button data-a="blk">Ke belakang</button>${e.j==='pita'||e.j==='tombol'?'':'<button data-a="ganda">Gandakan</button><button class="hp" data-a="hapus">Hapus</button>'}`;
 $$('[data-a]',r).forEach(b=>b.onclick=()=>aksi(b.dataset.a));
 const isi=(k,v)=>{if(k==='latwarna')S.lat.warna=v;else pilih[k]=v};
 $$('[data-k]',r).forEach(n=>n.oninput=()=>{const k=n.dataset.k,v=n.type==='checkbox'?n.checked:n.type==='range'||n.type==='number'?+n.value:n.value;if(n.type==='number'&&!(v>=8&&v<=90))return;ubah(k,()=>isi(k,v));const w=$(`[data-w="${k}"]`,r);if(w)w.value='';tombol()});
 $$('[data-w]',r).forEach(n=>n.onchange=()=>{const k=n.dataset.w,v=n.value;ubah('',()=>isi(k,v==='x'?'':v||$(`[data-k="${k}"]`,r).value))});
 $$('[data-l]',r).forEach(n=>n.oninput=()=>ubah('z',()=>S.lat.z=+n.value));
}
const tombol=()=>{const u=$('[data-a=urung]'),l=$('[data-a=ulang]');if(u)u.disabled=!riw.length;if(l)l.disabled=!maju.length};
function aksi(a){
 const e=pilih,i=S.els.indexOf(e);
 if(a==='urung')return balik(riw,maju);if(a==='ulang')return balik(maju,riw);
 if(a==='lat')return ambil('lat');if(a==='latpas')return ubah('',()=>Object.assign(S.lat,{z:1,x:0,y:0})),pita();if(a==='lathapus'){ubah('',()=>S.lat.g=false);return pita()}
 if(!e||e==='lat')return;
 ubah(a[0]==='f'?'f':'',()=>{
  if(a==='f+'||a==='f-')e.f=Math.max(8,Math.min(90,Math.round(e.f)+(a==='f+'?1:-1)));
  else if(a==='tebal')e.tebal=!e.tebal;else if(a==='tengah')e.x=Math.round((SW-e.w)/2);
  else if(a==='depan'){S.els.splice(i,1);S.els.push(e)}else if(a==='blk'){S.els.splice(i,1);S.els.unshift(e)}
  else if(a==='ganda'){pilih={...e,x:e.x+12,y:e.y+12};S.els.push(pilih)}else if(a==='hapus'){S.els.splice(i,1);pilih=null}
 });pita();
}
const baca=f=>new Promise((ok,x)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>x(Error('Berkas tidak terbaca.'));r.readAsDataURL(f)});
async function kecil(u,mak,jpg,batas){
 const im=new Image();await new Promise((ok,x)=>{im.onload=ok;im.onerror=()=>x(Error('Gambar tidak bisa dibaca. Gunakan PNG atau JPG.'));im.src=u});
 let k=Math.min(1,mak/Math.max(im.width,im.height)),m=.9,h='';
 for(let n=0;n<14;n++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));const x=c.getContext('2d');if(jpg){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(im,0,0,c.width,c.height);h=c.toDataURL(jpg?'image/jpeg':'image/webp',m);if(h.length<=batas)return{u:h,a:im.width/im.height};if(jpg&&m>.55)m-=.1;else k*=.8}
 throw Error('Gambar terlalu besar. Pakai gambar yang lebih sederhana.');
}
function ambil(jenis){
 const f=document.createElement('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.id='asf';f.style.display='none';$('#as').append(f);
 f.onchange=async()=>{const b=f.files[0];f.remove();if(!b)return;try{const u=await baca(b);
  if(jenis==='lat'){const r=await kecil(u,1700,true,380000);catat();img.lat=r.u;S.lat={...S.lat,g:true,a:r.a,z:1,x:0,y:0};pilih='lat'}
  else if(jenis==='logo'){const r=await kecil(u,360,false,110000);catat();img.logo=r.u;if(!S.els.some(e=>e.j==='logo')){pilih=buat('logo',150,8,{w:90,h:Math.round(90/r.a)});S.els.push(pilih)}}
  else{const g=['g1','g2','g3','g4','g5','g6'].find(k=>!S.els.some(e=>e.g===k));if(!g)throw Error('Paling banyak 6 gambar tambahan.');const r=await kecil(u,700,false,110000);catat();img[g]=r.u;const w=Math.min(160,160*r.a);pilih=buat('gambar',Math.round((SW-w)/2),60,{w:Math.round(w),h:Math.round(w/r.a),g});S.els.push(pilih)}
  susun()}catch(e){P.pesan(e.message,1)}};f.click();
}
function tambah(j){
 if(j==='gambar'||j==='logo'&&!img.logo)return ambil(j);
 catat();pilih=buat(j,0,0);pilih.x=Math.round((SW-pilih.w)/2);pilih.y=j==='kotak'?240:300;j==='kotak'?S.els.unshift(pilih):S.els.push(pilih);susun();if(j==='teks'){const d=$(`#lyr [data-n="${S.els.length-1}"]`);if(d)tulis(pilih,d)}
}
async function mulai(n){
 if(S.els.length&&!await P.tanya('Ganti susunan?','Letak yang sekarang diganti susunan baru. Masih bisa diurungkan.','Ganti'))return;
 catat();const a=AWAL[n](S.p);S.sus='atur';S.lat={...S.lat,...a.lat,g:!!(a.lat.g&&img.lat),z:1,x:0,y:0};S.els=a.els.filter(e=>!DATA.includes(e.j)||S.p.includes(e.j));pilih=null;susun();if(n==='gambar'&&!img.lat)ambil('lat');
}
function susun(){
 const w=$('#as');if(!w)return;const at=S.sus==='atur',dt=(k,n)=>`<div>${[...S[k],...DATA.filter(i=>!S[k].includes(i))].map((i,x)=>`<div class="dt"><label><input type="checkbox" data-d="${k}" value="${i}"${S[k].includes(i)?' checked':''}>${NM[i]}</label>${n&&S[k].includes(i)&&LABEL[i]?`<button data-n="${k}" value="${i}" aria-label="Naikkan ${NM[i]}">&#8593;</button>`:''}</div>`).join('')}</div>`;
 w.innerHTML=`<div class="kt${at?' rk':''}">${at?'<div class="tb" style="width:auto"><button data-s="kini" aria-pressed="false">Bawaan</button><button data-s="atur" aria-pressed="true">Desain sendiri</button></div>':'<h2>Yang dipakai</h2><div class="pl2"><button data-s="kini" aria-pressed="true"><b>Bawaan</b>Letaknya tetap. Data dan tulisan statusnya bisa diatur.</button><button data-s="atur" aria-pressed="false"><b>Desain sendiri</b>Semua bagian bisa digeser, diubah ukuran dan hurufnya.</button></div>'}${at?'<div class="tb" style="width:auto"><span style="align-self:center;margin-left:8px">Mulai dari:</span><button data-m="gambar">Gambar sekolah</button><button data-m="besar">Foto besar</button><button data-m="ringkas">Ringkas</button><button data-m="kini">Mirip bawaan</button></div>':''}</div>
 ${at?'<div class="rb" id="rb" role="toolbar" aria-label="Alat ubah"></div>':''}
 <div class="bw"><div class="pg2"><div class="tb" style="justify-content:center"><select id="cs" class="as-s" aria-label="Contoh status">${[['tepat','Tepat waktu'],['telat','Terlambat'],['sudah','Sudah absen'],['tolak','Ditolak']].map(([a,b])=>`<option value="${a}"${a===contoh?' selected':''}>${b}</option>`).join('')}</select><select id="ly" class="as-s" aria-label="Bentuk layar">${[['biasa','HP biasa'],['pendek','HP pendek'],['panjang','HP panjang'],['tablet','Tablet']].map(([a,b])=>`<option value="${a}"${a===layar?' selected':''}>${b}</option>`).join('')}</select><button id="pj" aria-pressed="${panjang}">Nama panjang</button><button id="um" aria-pressed="${umum}">HP orang lain</button></div><div id="lyr"></div><div>${at?umum?'Dilihat dari HP orang lain':'Tarik untuk menggeser, tarik sudutnya untuk mengubah ukuran':umum?'Dilihat dari HP orang lain':'Dilihat dari HP petugas'}</div></div>
 <div style="flex:1 1 280px;display:flex;flex-direction:column;gap:20px">${at?`<div class="kt"><h2>Tambah</h2><div class="tb"><button data-t="teks">Tulisan</button><button data-t="gambar">Gambar</button><button data-t="logo">Logo</button><button data-t="kotak">Kotak</button><button data-t="hitung">Hitung mundur</button><button data-t="ikon">Tanda status</button>${['foto','nama',...DATA.slice(1)].filter(j=>!S.els.some(e=>e.j===j)).map(j=>`<button data-t="${j}">${NM[j]}</button>`).join('')}</div><button class="b" id="bl">Atur latar</button></div>`:`<div class="kt"><h2>Data di HP petugas</h2>${dt('p',1)}</div>`}
 <div class="kt"><h2>Di HP orang lain</h2><p>Siapa pun yang memegang kartu bisa melihat ini. Data yang tidak dicentang tidak dikirim sama sekali.</p>${at?`<label class="cek"><input type="checkbox" id="os"${S.orang==='sama'?' checked':''}>Pakai desain ini juga di HP orang lain</label>`:''}${dt('o',!at)}</div>
 <div class="kt"><h2>Tulisan status</h2><label class="f"><span>Datang tepat waktu</span><input data-st="tepat" maxlength="28" placeholder="HADIR TEPAT WAKTU" value="${esc(S.tepat)}"></label><label class="f"><span>Datang terlambat</span><input data-st="telat" maxlength="28" placeholder="HADIR TERLAMBAT" value="${esc(S.telat)}"></label></div></div></div>`;
 const u=LAYAR[layar],lb=Math.min($('.pg2').clientWidth-32,layar==='tablet'?460:350),k=Math.min(lb/u[0],Math.max(470,Math.min(720,innerHeight-250))/u[1]),l=$('#lyr');l.style.width=u[0]*k+'px';l.style.height=u[1]*k+'px';
 l.onpointerdown=v=>{if(S.sus!=='atur'||$('[contenteditable]',l))return;const la=S.lat,x=la.x,y=la.y;if(pilih!=='lat'){pilih='lat';bingkai();pita()}if(la.g&&img.lat)gerak(v,l,(a,b)=>{la.x=Math.round(x+a);la.y=Math.round(y+b);const i=$('.tl img',l);const w2=parseFloat(i.style.width),h2=parseFloat(i.style.height);i.style.left=(SW+2*LX-w2)/2+la.x+'px';i.style.top=Math.min(0,(SH+LT+LB-h2)/2)+la.y+'px'},lukis)};
 lukis();if(at)pita();
 $$('[data-s]',w).forEach(b=>b.onclick=()=>{if(b.dataset.s===S.sus)return;if(b.dataset.s==='atur'&&!S.els.length)return mulai('gambar');catat();S.sus=b.dataset.s;pilih=null;susun()});
 $$('[data-m]',w).forEach(b=>b.onclick=()=>mulai(b.dataset.m));$$('[data-t]',w).forEach(b=>b.onclick=()=>tambah(b.dataset.t));if($('#bl'))$('#bl').onclick=()=>{pilih='lat';bingkai();pita();$('#rb').scrollIntoView({block:'nearest'})};
 $('#cs').onchange=e=>{contoh=e.target.value;umum=false;susun()};$('#ly').onchange=e=>{layar=e.target.value;susun()};$('#pj').onclick=()=>{panjang=!panjang;susun()};$('#um').onclick=()=>{umum=!umum;pilih=null;susun()};
 $$('[data-d]',w).forEach(c=>c.onchange=()=>{catat();const k=c.dataset.d;S[k]=c.checked?[...S[k],c.value]:S[k].filter(i=>i!==c.value);susun()});
 $$('[data-n][value]',w).forEach(b=>b.onclick=()=>{catat();const a=S[b.dataset.n],i=a.indexOf(b.value);if(i>0)[a[i-1],a[i]]=[a[i],a[i-1]];susun()});
 if($('#os'))$('#os').onchange=e=>{catat();S.orang=e.target.checked?'sama':'kini';lukis()};
 $$('[data-st]',w).forEach(i=>{i.oninput=()=>{ubah(i.dataset.st,()=>S[i.dataset.st]=i.value);tombol()}});
}
function ukurUlang(){if(!$('#as')){removeEventListener('resize',ukurUlang);return}if(!$('#lyr [contenteditable]'))lukis()}
function kunci(v){
 if(!$('#as')){removeEventListener('keydown',kunci);return}
 if(/^(INPUT|SELECT|TEXTAREA)$/.test(v.target.tagName)||v.target.isContentEditable||$('dialog[open]')||S.sus!=='atur')return;
 if((v.ctrlKey||v.metaKey)&&/^[zy]$/i.test(v.key)){v.preventDefault();return v.key.toLowerCase()==='y'||v.shiftKey?balik(maju,riw):balik(riw,maju)}
 if(!pilih||pilih==='lat')return;const g=v.shiftKey?10:1,a={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,-g],ArrowDown:[0,g]}[v.key];
 if(a){v.preventDefault();ubah('panah',()=>{pilih.x+=a[0];pilih.y+=a[1];batas(pilih)});tombol()}
 else if((v.key==='Delete'||v.key==='Backspace')&&pilih.j!=='pita'&&pilih.j!=='tombol'){v.preventDefault();aksi('hapus')}
}
return{
 buka(wadah,p){P=p;S=rapi(p.S);if(!p.S)S.o=['foto','kelas','nis','nisn'];img={...p.img};if(!img.logo&&p.logo)img.logo=p.logo;pilih=null;riw=[];maju=[];catatan={};contoh='tepat';layar='biasa';panjang=umum=false;wadah.innerHTML='<div id="as"></div>';susun();removeEventListener('keydown',kunci);addEventListener('keydown',kunci);removeEventListener('resize',ukurUlang);addEventListener('resize',ukurUlang)},
 berubah:()=>riw.length>0,
 hasil(){const s=rapi(S),i={};if(s.lat.g&&img.lat)i.lat=img.lat;if(img.logo&&s.els.some(e=>e.j==='logo'))i.logo=img.logo;s.els.forEach(e=>{if(e.g&&img[e.g])i[e.g]=img[e.g]});return{S:JSON.stringify(s),o:s.o,img:i}},
 beres(){riw=[];maju=[];if($('#rb'))pita()}
};
})();
