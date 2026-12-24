// Menggambar layar hasil scan yang diatur sekolah. Dipakai halaman scan, halaman kartu umum, dan pengaturnya.
window.TAMPIL=(()=>{
const SW=390,SH=700,LX=30,LT=30,LB=114,ASAL=(document.currentScript||{}).src||''; // kanvas 390 x 700; layar yang lebih tinggi memperlihatkan lebihan 30 di atas dan 114 di bawah
const HF={b:'Inter,"Segoe UI",Roboto,Arial,sans-serif',o:'KOswald,"Arial Narrow",sans-serif',m:'KMont,Arial,sans-serif',a:'Arial,Helvetica,sans-serif',s:'"Times New Roman",Times,serif',t:'"Comic Sans MS","Segoe Print","Bradley Hand",cursive'};
const LABEL={nis:'NIS',nisn:'NISN',jk:'Jenis kelamin',ttl:'TTL'},DATA=['foto','kelas','nis','nisn','jk','ttl'];
const T0={f:18,huruf:'b',tebal:true,rata:'c',warna:'#12263f',latar:'',r:8};
const DASAR={foto:{w:120,h:160,r:14,bt:4,bw:'st'},logo:{w:90,h:90},gambar:{w:120,h:120,r:0,g:'g1'},pita:{...T0,w:390,h:84,f:31,warna:'ts',latar:'st',r:0},ikon:{w:140,h:140,warna:'ts'},kotak:{w:350,h:200,r:18,latar:'#ffffff',op:93},teks:{...T0,w:300,h:36,isi:''},tombol:{...T0,w:350,h:54,warna:'#ffffff',latar:'#0f3a6b',r:14},hitung:{w:110,h:110,warna:'#0f3a6b'},nama:{...T0,w:350,h:40,f:25},kelas:{...T0,w:140,h:38,f:20,warna:'#ffffff',latar:'#0f3a6b',r:10}};
const BARIS={...T0,w:314,h:34,f:16,rata:'j',label:true,r:0};
const dasar=j=>DASAR[j]||(LABEL[j]?BARIS:null),buat=(j,x,y,lain)=>({j,x,y,...dasar(j),...lain});
const angka=(v,a,b,x)=>{v=parseFloat(v);return Number.isFinite(v)?Math.max(a,Math.min(b,v)):x},warna=(v,x)=>/^#[0-9a-f]{6}$/i.test(v)||v==='st'||v==='ts'||v===''?v:x;
function rapiEl(e){
 const d=e&&dasar(e.j);if(!d)return null;
 const n={j:e.j,x:angka(e.x,-LX,SW+LX-10,20),y:angka(e.y,-LT,SH+LB-10,20)};
 for(const k in d)n[k]=k==='w'?angka(e.w,10,SW+2*LX,d.w):k==='h'?angka(e.h,8,SH+LT+LB,d.h):k==='f'?angka(e.f,8,90,d.f):k==='r'?angka(e.r,0,99,d.r):k==='bt'?angka(e.bt,0,14,d.bt):k==='op'?angka(e.op,5,100,d.op):k==='huruf'?(HF[e.huruf]?e.huruf:d.huruf):k==='rata'?(['l','c','r','j'].includes(e.rata)?e.rata:d.rata):k==='tebal'||k==='label'?!!e[k]:k==='isi'?String(e.isi||'').slice(0,160):k==='g'?(/^g[1-6]$/.test(e.g)?e.g:'g1'):warna(e[k],d[k]);
 return n;
}
function rapi(S){
 S=S||{};const l=S.lat||{},daftar=(v,x)=>Array.isArray(v)?[...new Set(v)].filter(i=>DATA.includes(i)):x,teks=v=>String(v||'').slice(0,28);
 const r={sus:S.sus==='atur'?'atur':'kini',orang:S.orang==='sama'?'sama':'kini',p:daftar(S.p,DATA),o:daftar(S.o,DATA),tepat:teks(S.tepat),telat:teks(S.telat),lat:{g:!!l.g,a:angka(l.a,.2,4,.53),z:angka(l.z,.4,4,1),x:angka(l.x,-900,900,0),y:angka(l.y,-900,900,0),warna:warna(l.warna,'#0f3a6b')||'#0f3a6b'},els:(Array.isArray(S.els)?S.els:[]).slice(0,45).map(rapiEl).filter(Boolean)};
 if(r.sus==='atur'){if(!r.els.some(e=>e.j==='pita'))r.els.push(buat('pita',0,100));if(!r.els.some(e=>e.j==='tombol'))r.els.push(buat('tombol',20,630))}
 return r;
}
const baris=(p,x,y,s,l)=>p.filter(j=>LABEL[j]).map((j,i)=>buat(j,x,y+i*s,l));
// susunan awal yang kemudian bebas diubah
const AWAL={
 kini:p=>({lat:{warna:'st'},els:[buat('pita',10,44,{w:370,h:92,f:36,latar:''}),buat('kotak',20,146,{h:464,op:100,r:20}),buat('foto',141,166,{w:108,h:144,r:12,bt:3,bw:'#0f3a6b'}),buat('nama',36,316,{w:318}),buat('kelas',125,360),buat('hitung',140,440),...baris(p,42,410,46,{w:306,f:17}),buat('tombol',20,628,{latar:'#ffffff',warna:'#12263f'})]}),
 besar:p=>({lat:{warna:'#ffffff'},els:[buat('foto',-30,-30,{w:450,h:388,r:0,bt:0}),buat('pita',-30,358,{w:450,h:82}),buat('nama',20,448,{f:27}),buat('kelas',125,490,{h:34}),buat('hitung',300,250,{w:80,h:80,warna:'#ffffff'}),...baris(p,24,530,24,{w:342,h:24,f:15}),buat('tombol',20,636,{h:52})]}),
 ringkas:()=>({lat:{warna:'st'},els:[buat('ikon',125,90),buat('pita',10,240,{w:370,h:110,f:40,latar:''}),buat('kotak',20,370,{h:164,op:100}),buat('foto',36,388,{w:96,h:128,r:12,bt:0}),buat('nama',146,392,{w:210,h:62,rata:'l'}),buat('kelas',146,466,{w:130}),buat('tombol',20,620,{latar:'#ffffff',warna:'#12263f'})]}),
 gambar:p=>({lat:{warna:'#ffffff',g:true},els:[buat('pita',-30,96,{w:450,h:80}),buat('kotak',20,188,{h:424}),buat('foto',135,198,{w:120,h:160}),buat('nama',36,362,{w:318}),buat('kelas',125,404),buat('hitung',290,210,{w:70,h:70}),...baris(p,38,450,38,{h:36}),buat('tombol',20,626)]})
};
let adaHuruf=false;
// setelah huruf termuat, layar digambar ulang (lewat resize) supaya ukuran tulisannya pas
function huruf(){if(adaHuruf)return;adaHuruf=true;setTimeout(()=>{const u=()=>dispatchEvent(new Event('resize'));l.onload=()=>Promise.all(['500 20px KOswald','600 20px KMont'].map(x=>document.fonts.load(x))).then(u,u)});const l=document.createElement('link');l.rel='stylesheet';l.href=new URL('huruf.css',ASAL||location.href).href;document.head.append(l)}
const gaya=document.createElement('style');
gaya.textContent='.tmp{overflow:hidden}.tmp .tk{position:absolute;transform-origin:0 0;text-align:left}.tmp .te{position:absolute;box-sizing:border-box;margin:0;padding:0;border:0;overflow:hidden}.tmp .tx{display:flex;flex-direction:column;justify-content:center;line-height:1.18;overflow-wrap:anywhere;min-height:0!important;max-width:none!important}.tmp .tx.lt{padding:0 12px}.tmp .tx>div{width:100%}.tmp .ti{width:100%;height:100%;display:block;object-fit:cover;object-position:top;pointer-events:none}.tmp .ut{object-fit:contain;object-position:center}.tmp .jj{display:flex;justify-content:space-between;align-items:center;gap:10px}.tmp .jj b{font-weight:inherit;text-align:right}.tmp .jj span{opacity:.78;flex:none}.tmp .tkt{display:block;font-size:.54em;line-height:1.3;font-weight:700}';
document.head.append(gaya);
const SILUET="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 120'%3E%3Crect width='90' height='120' fill='%23E3E9F0'/%3E%3Cpath d='M45 26a19 21 0 1 1 0 42 19 21 0 1 1 0-42zM8 120c0-30 14-44 37-44s37 14 37 44z' fill='%238FA1B5'/%3E%3C/svg%3E";
const buatEl=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},gbr=(u,c)=>{const i=buatEl('img','ti '+(c||''));i.alt='';i.draggable=false;i.referrerPolicy='no-referrer';i.src=u;return i};
// st: {judul, ket, w, t, ikon}; o: data siswa; opt: edit, boleh (daftar data yang boleh tampil), umum, angka (hitung mundur), tutup
function gambar(akar,S,img,st,o,opt={}){
 const W=akar.clientWidth,H=akar.clientHeight,k=Math.min(W/SW,H/SH),w=v=>v==='st'?st.w:v==='ts'?st.t:v,l=S.lat;
 if(S.els.some(e=>e.huruf==='o'||e.huruf==='m'))huruf();
 akar.classList.add('tmp');akar.replaceChildren();akar.style.background=w(l.warna);
 const tk=buatEl('div','tk');tk.style.cssText=`left:${(W-SW*k)/2}px;top:${Math.min(LT*k,(H-SH*k)/2)}px;width:${SW}px;height:${SH}px;transform:scale(${k})`;if(W>SW*k+2)tk.style.clipPath='inset(-300px 0)';akar.append(tk); // tablet: samping kanvas dirapikan
 if(l.g&&img.lat){const b=buatEl('div'),i=gbr(img.lat),TG=SH+LT+LB,lb=Math.max(SW,TG*l.a)*l.z,tg=lb/l.a;b.className='tl';b.style.cssText=`position:absolute;left:${-LX}px;top:${-LT}px;width:${SW+2*LX}px;height:${TG}px;overflow:hidden`;i.style.cssText=`position:absolute;max-width:none;width:${lb}px;height:${tg}px;left:${(SW+2*LX-lb)/2+l.x}px;top:${Math.min(0,(TG-tg)/2)+l.y}px`;b.append(i);tk.append(b)}
 const ukur=[];
 S.els.forEach((e,n)=>{
  const j=e.j,data=DATA.includes(j);
  if(data&&opt.boleh&&!opt.boleh.includes(j)||opt.umum&&(j==='tombol'||j==='hitung')||data&&!o.nisn&&!opt.edit)return;
  if(j==='gambar'&&!img[e.g]||j==='logo'&&!img.logo&&!opt.edit||j==='kelas'&&!o.kelas)return;
  const d=buatEl(j==='tombol'&&!opt.edit?'button':'div','te');d.dataset.n=n;
  d.style.cssText=`left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px`+('r'in e?`;border-radius:${e.r>=99?'50%':e.r+'px'}`:'');
  if('latar'in e&&e.latar)d.style.backgroundColor=w(e.latar);
  if(j==='foto'){d.style.border=`${e.bt}px solid ${w(e.bw)||'transparent'}`;const i=gbr(o.foto||SILUET);i.alt='Foto siswa';i.onerror=()=>{i.onerror=null;i.src=SILUET};d.append(i)}
  else if(j==='logo')d.append(gbr(img.logo||SILUET,'ut'));
  else if(j==='gambar')d.append(gbr(img[e.g],'ut'));
  else if(j==='kotak')d.style.opacity=e.op/100;
  else if(j==='ikon'){d.style.color=w(e.warna);d.innerHTML='<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(({benar:'M4 12l6 6L20 6',jam:'M12 7v6l4 2M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18',salah:'M6 6l12 12M18 6L6 18'})[st.ikon]||'M4 12l6 6L20 6')+'"/></svg>'}
  else if(j==='hitung'){if(opt.angka){opt.angka.style.cssText=`font-size:${e.h*.95}px;color:${w(e.warna)}`;d.append(opt.angka)}else{d.style.cssText+=`;color:${w(e.warna)};opacity:.35;font:800 ${e.h*.95}px/${e.h}px Arial;text-align:center`;d.textContent='9'}d.style.overflow='visible'}
  else{
   d.classList.add('tx');if(e.latar)d.classList.add('lt');const i=buatEl('div');d.append(i);
   d.style.fontFamily=HF[e.huruf];d.style.fontWeight=e.tebal?800:500;d.style.color=w(e.warna);d.style.textAlign={l:'left',c:'center',r:'right',j:'left'}[e.rata];d.style.fontSize=e.f+'px';
   if(j==='pita'){i.append(st.judul);const t=buatEl('span','tkt');t.textContent=st.ket||'';i.append(t);d.id=opt.edit?'':'pJudulA'}
   else if(LABEL[j]){const v=o[j]||'Belum diisi';if(e.label&&e.rata==='j'){i.className='jj';const a=buatEl('span'),b=buatEl('b');a.textContent=LABEL[j];b.textContent=v;i.append(a,b)}else i.textContent=(e.label?LABEL[j]+': ':'')+v}
   else i.textContent=j==='nama'?(o.nisn?o.nama||'Siswa':'Kartu tidak dikenali'):j==='kelas'?'Kelas '+String(o.kelas).replace(/^kelas\s*/i,''):j==='tombol'?'Scan selanjutnya':e.isi||(opt.edit?'Tulis di sini':'');
   if(j==='tombol'&&!opt.edit){d.type='button';d.onclick=opt.tutup}
   ukur.push([d,i,e]);
  }
  tk.append(d);
 });
 // tulisan yang tidak muat di kotaknya dikecilkan
 ukur.forEach(([d,i,e])=>{let f=e.f,n=0;while((i.offsetHeight>e.h+1||i.scrollWidth>i.clientWidth+1)&&f>7&&n++<40)d.style.fontSize=(f*=.95)+'px'});
 return{tk,k};
}
return{SW,SH,LX,LT,LB,HF,LABEL,DATA,AWAL,buat,rapi,rapiEl,gambar,huruf};
})();
