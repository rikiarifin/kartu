// Template kartu selain bawaan pabrik. Bawaan pabrik tetap digambar kartu.html dan tidak disentuh berkas ini.
(()=>{
const st=document.createElement('style');
st.textContent=`.tp{font-family:KMont,Arial,sans-serif;font-weight:600;color:#12263F;text-align:left}
.tp .lt{inset:calc(-1*var(--a));overflow:hidden}.tp [data-e]{line-height:1.3}.tp [data-e]>span{display:inline-block}.tp .bl>span{display:block}.tp .tg{text-align:center}.tp .tg>span{max-width:100%}
.tp .nw>span{white-space:nowrap}.tp .gd b{font-weight:600}.tp .gd{display:grid!important;gap:.6mm 1mm}.tp .gd i{font-style:normal;color:#42556B}.tp .sl{display:block;position:relative}
#tp{display:none}body.template .app{display:none}body.template #tp{display:flex}`;
document.head.append(st);
const ui=document.createElement('style');
ui.textContent=`#tp{flex-direction:column;gap:22px;padding:4px;font:600 15px/1.45 KMont,Arial,sans-serif;color:#12263F}
#tp h2{font:500 23px/1.2 KOswald,Arial,sans-serif;color:var(--n)}#tp p,#tp .kc{color:#42556B}
#tp button{width:auto;margin:0;font:600 16px KMont,Arial,sans-serif;min-height:48px;padding:0 20px;border:2px solid var(--n);border-radius:12px;background:#fff;color:var(--n);cursor:pointer}
#tp button:hover{background:#F3F7FB}#tp button.u{background:var(--n);color:#fff}#tp button.u:hover{filter:brightness(.82)}#tp button:disabled{opacity:.55;cursor:default}
#tp :focus-visible{outline:3px solid #F2C230;outline-offset:2px}
#tp label{font-size:14px;font-weight:600;color:#12263F;margin:0;display:flex;flex-direction:column;gap:6px}
#tp input:not([type=checkbox]):not([type=radio]):not([type=range]),#tp select{min-height:48px;border:2px solid #5F7590;border-radius:10px;padding:0 12px;font:600 16px KMont,Arial,sans-serif;color:#12263F;width:100%}
#tp input[type=file]{padding:9px 10px!important;font-size:14px!important}#tp input[type=color]{padding:4px!important;height:44px}#tp input[type=range]{width:100%;height:32px;padding:0;border:0;accent-color:var(--n)}
#tp label.ck{flex-direction:row;align-items:center;gap:12px;min-height:48px;cursor:pointer}#tp .ck input{width:22px;height:22px;flex:none;margin:0;accent-color:var(--n)}
#tp .br{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:flex-end}#tp .br .ki{margin-right:auto}
#tp .kl2{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}#tp .kt2{background:#fff;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:14px;box-sizing:border-box}
#tp .gl{flex:999 1 480px;min-width:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:18px}
#tp .gl>button{padding:12px;border:3px solid #fff;display:flex;flex-direction:column;align-items:stretch;gap:10px;text-align:left;font-size:14px;color:#42556B}#tp .gl>button[aria-pressed=true]{border-color:var(--n)}#tp .gl>button.ung{border:3px dashed #5F7590;background:none;justify-content:center;min-height:300px;gap:12px}
#tp .gl>button>span>b:not(.x),#tp .ung>b{font:500 20px/1.2 KOswald,Arial,sans-serif;color:var(--n);display:block}#tp .als{background:#DCE6F1;border-radius:10px;padding:14px;display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:center}
#tp .hj{color:#125A30!important}#tp .pk{background:#DDEFE3;color:#125A30;border-radius:12px;padding:13px 16px}#tp .sr2{background:#FBE3E5;color:#8E1B26;border-radius:12px;padding:13px 16px}#tp .in{background:#E6EDF6;border-radius:12px;padding:13px 16px}
#tp figure{margin:0;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center}#tp .mk{position:relative;overflow:hidden;background:#fff;box-shadow:0 2px 12px rgba(18,38,63,.28);flex:none}#tp .mk>.sk{position:absolute;left:0;top:0;transform-origin:0 0}
#tp .dd{display:grid;grid-template-columns:1fr 1fr;gap:12px}#tp .sg2{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#DCE6F1;border-radius:12px;padding:4px}#tp .sg2 button{border:0;background:none;min-height:44px}#tp .sg2 button[aria-pressed=true]{background:var(--n);color:#fff}
#tp .el{display:flex;align-items:center;gap:10px;border-bottom:1px solid #D5DEE8;padding:3px 0}#tp .el input{width:22px;height:22px;flex:none;accent-color:var(--n)}#tp .el button{flex:1;border:0;min-height:44px;text-align:left;padding:0 10px;font-size:15px;color:#12263F;border-radius:8px}#tp .el button[aria-pressed=true]{background:#DCE6F1}
#tp details{border-bottom:1px solid #D5DEE8}#tp summary{margin:0;padding:12px 0;font-weight:600;color:var(--n)}#tp details .el:last-child{border:0}#tp .pn{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#tp .pn button{padding:0;font-size:20px}
#tp .kv{flex:2 1 340px;min-width:0;background:#C9D5E2;border-radius:14px;padding:26px 10px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box}
#tp .mk .hd{position:absolute;min-height:0;padding:0;border:0;border-radius:0;background:none!important;cursor:move;touch-action:none;outline:2px dashed rgba(66,85,107,.6);outline-offset:1px}#tp .mk .hd[aria-pressed=true]{outline:2px solid #D72638}
#tp .hd .sd{display:none;position:absolute;right:-13px;bottom:-13px;width:26px;height:26px;cursor:nwse-resize;touch-action:none;align-items:center;justify-content:center}#tp .hd[aria-pressed=true] .sd{display:flex}#tp .hd .sd::after{content:"";width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #D72638}
#tp .tgh{position:absolute;left:50%;top:0;bottom:0;border-left:2px dashed #D72638;display:none}#tp ul{padding-left:20px;display:flex;flex-direction:column;gap:8px}`;
document.head.append(ui);

// ===== data template =====
const TKS=['t1','t2','t3','t4','t5'],NAMA={foto:'Foto',nama:'Nama',qr:'QR absensi',nomor:'NIS / NISN',data:'Data siswa',ttd:'Tanda tangan',nis:'NIS',nisn:'NISN',ttl:'Tempat, tanggal lahir',jk:'Jenis kelamin',agama:'Agama',alamat:'Alamat',terbit:'Tempat, tanggal terbit',jabatan:'Tulisan Kepala Sekolah',gbttd:'Gambar tanda tangan',kepsek:'Nama kepala sekolah',nip:'NIP kepala sekolah',t1:'Tulisan 1',t2:'Tulisan 2',t3:'Tulisan 3',t4:'Tulisan 4',t5:'Tulisan 5'},IDS=Object.keys(NAMA);
const GRUP=[['Utama',['foto','nama','qr']],['Data sekaligus',['nomor','data','ttd']],['Data satu per satu',['nis','nisn','ttl','jk','agama','alamat']],['Tanda tangan satu per satu',['terbit','jabatan','gbttd','kepsek','nip']],['Tulisan tambahan',TKS]],PISAH={nomor:GRUP[2][1].slice(0,2),data:GRUP[2][1].slice(2),ttd:GRUP[3][1]};
const LB={nis:'NIS: ',nisn:'NISN: ',ttl:'TTL: ',jk:'Jenis kelamin: ',agama:'Agama: ',alamat:'Alamat: ',nip:'NIP. '},RATA={l:'left',c:'center',r:'right'},tgi=(i,e)=>i==='foto'?(e.btk==='l'?1:e.rs):i==='gbttd'?.5:1;
let T={pakai:'pabrik',sendiri:null,latD:'',latB:''};
const bt=(v,a,b,x)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):x};
// letak awal isi yang bisa ditambahkan: x, y, lebar untuk kartu tegak lalu kartu mendatar
const TBH={nis:[2.5,51,24,27,19.6,26,'c'],nisn:[27.5,51,24,54,19.6,26,'c'],ttl:[5,20,44,27,25,29,'l'],jk:[5,23.6,44,27,28.4,29,'l'],agama:[5,27.2,44,27,31.8,29,'l'],alamat:[5,30.8,44,27,35.2,29,'l'],terbit:[11,50,32,50,26,32,'c'],jabatan:[11,53,32,50,29,32,'c'],gbttd:[19,56.4,16,58,32,16],kepsek:[11,65,32,50,40.6,32,'c'],nip:[11,68.2,32,50,43.8,32,'c'],t1:[5,5,44,27,4,54,'c'],t2:[5,9,44,27,8,54,'c'],t3:[5,72,44,27,41,54,'c'],t4:[5,75.6,44,27,45,54,'c'],t5:[5,79.2,44,27,49,54,'c']};
function letakAwal(w,h){
 const A=letakDasar(w,h),L=w>h,sx=w/(L?85.6:54),sy=h/(L?54:85.6),k=Math.min(sx,sy);
 for(const s of ['d','b']){const o=A[s];Object.assign(o.foto,{btk:'k',rs:4/3,sudut:1.6,tbl:.5,bw:'#ffffff',lt:'i',lw:'#d71920'});
  for(const i of ['nama','nomor','data','ttd'])Object.assign(o[i],{huruf:i==='nama'?'o':'m',tebal:false,rata:i==='data'?'l':'c'});
  for(const i in TBH){const t=TBH[i],b=L?3:0;o[i]={on:0,x:t[b]*sx,y:t[b+1]*sy,w:i==='gbttd'?t[b+2]*k:t[b+2]*sx,...(t[6]?{f:2.4*k,warna:'#12263F',huruf:'m',tebal:false,rata:t[6],label:!!LB[i],...(TKS.includes(i)?{isi:''}:{})}:{})}}}
 return A;
}
function letakDasar(w,h){
 const L=w>h,sx=w/(L?85.6:54),sy=h/(L?54:85.6),k=Math.min(sx,sy),e=(on,x,y,lw,f,warna)=>({on,x:x*sx,y:y*sy,w:lw,...(f?{f:f*k,warna}:{})}),W=v=>v*sx,G=v=>v*k;
 return L?{d:{foto:e(1,4,13,G(20)),nama:e(1,27,13,W(55),4.6,'#0F3A6B'),nomor:e(1,27,19.6,W(55),2.5,'#12263F'),qr:e(1,58,26,G(24)),data:e(0,27,27,W(29),2.2,'#12263F'),ttd:e(0,50,28,W(32),2.2,'#12263F')},
  b:{foto:e(0,4,13,G(20)),nama:e(0,4,13,W(50),4.6,'#0F3A6B'),nomor:e(0,4,20,W(50),2.5,'#12263F'),qr:e(0,58,26,G(24)),data:e(1,5,15,W(44),2.4,'#12263F'),ttd:e(1,50,27,W(32),2.2,'#12263F')}}
 :{d:{foto:e(1,16.5,15,G(21)),nama:e(1,2.5,44.8,W(49),4.4,'#0F3A6B'),nomor:e(1,2.5,51,W(49),2.4,'#12263F'),qr:e(1,16,55.6,G(22)),data:e(0,5,45,W(44),2.4,'#12263F'),ttd:e(0,11,58,W(32),2.2,'#12263F')},
  b:{foto:e(0,16.5,15,G(21)),nama:e(0,2.5,44.8,W(49),4.4,'#0F3A6B'),nomor:e(0,2.5,51,W(49),2.4,'#12263F'),qr:e(0,16,55.6,G(22)),data:e(1,5,19,W(44),2.5,'#12263F'),ttd:e(1,11,52,W(32),2.3,'#12263F')}};
}
// isian dari server dirapikan dulu: hanya angka dan kode warna yang boleh masuk ke gaya kartu
function rapiT(o){
 o=o||{};
 const w=bt(o&&o.w,40,140,54),h=bt(o&&o.h,40,160,85.6),r={nama:String(o&&o.nama||'Desain sekolah').slice(0,40),w,h},A=letakAwal(w,h);
 for(const s of ['d','b']){r[s]={};for(const id of IDS){const a=A[s][id],e=(o&&o[s]||{})[id]||a,n=r[s][id]={on:!!e.on,x:bt(e.x,0,w,a.x),y:bt(e.y,0,h,a.y),w:bt(e.w,8,w,a.w)};const wr=(v,x)=>/^#[0-9a-f]{6}$/i.test(v)?v:x,pl=(v,p,x)=>p.includes(v)?v:x;
  if(a.f){n.f=bt(e.f,1.4,12,a.f);n.warna=wr(e.warna,a.warna);n.huruf=pl(e.huruf,['o','m','a','s'],a.huruf);n.rata=pl(e.rata,['l','c','r'],a.rata);n.tebal=!!e.tebal;if(LB[id])n.label=e.label!==false;if('isi' in a)n.isi=String(e.isi||'').slice(0,120)}
  if(id==='foto')Object.assign(n,{btk:pl(e.btk,['k','l'],'k'),rs:bt(e.rs,1,1.6,4/3),sudut:bt(e.sudut,0,12,1.6),tbl:bt(e.tbl,0,4,.5),bw:wr(e.bw,a.bw),lt:pl(e.lt,['i','w','t'],'i'),lw:wr(e.lw,a.lw)})}}
 return r;
}
const lat=v=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(v||'')?v:'';
function pasang(o){o=o||{};let s=null;try{s=o.sendiri?rapiT(typeof o.sendiri==='string'?JSON.parse(o.sendiri):o.sendiri):null}catch(e){}
 T={pakai:['foto','datar','putih'].includes(o.pakai)||o.pakai==='sendiri'&&s?o.pakai:'pabrik',sendiri:s,latD:lat(o.latD),latB:lat(o.latB)}}

// ===== isi kartu =====
const mm=v=>(+v).toFixed(2)+'mm',isianSekolah=()=>{const d={};['pemda','sekolah','alamatSek','kota','singkat','terbit','kepsek','nip','judulDepan','judulBelakang'].forEach(k=>d[k]=$(k).value);d.kepsek=rapiKepsek(d.kepsek);d.terbit=rapiTempatTgl(d.terbit);return d};
const OSW='KOswald,Arial Narrow,sans-serif',BAYANG="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 48'%3E%3Cpath d='M18 10a8 9 0 1 1 0 18 8 9 0 1 1 0-18zM3 48c0-12 5-17 15-17s15 5 15 17z' fill='%237F93A9'/%3E%3C/svg%3E";
const HR={o:OSW,m:'KMont,Arial,sans-serif',a:'Arial,sans-serif',s:"'Times New Roman',serif"},gy=e=>e.huruf?`text-align:${RATA[e.rata]};font-family:${HR[e.huruf]};font-weight:${e.huruf==='m'?600:e.huruf==='o'?(e.tebal?700:500):e.tebal?700:400};`:'';
let CN=false; // sedang mengatur letak: isi yang masih kosong diberi tulisan contoh
const NL={nama:s=>s.nama,nomor:s=>nomor(s),nis:s=>s.nis,nisn:s=>s.nisn,ttl:s=>s.ttl,jk:s=>s.jk,agama:s=>s.agama,alamat:s=>s.alamat,terbit:(s,d)=>d.terbit||(CN?'Tempat, tanggal terbit':''),jabatan:()=>'Kepala Sekolah',kepsek:(s,d)=>d.kepsek||'..............................',nip:(s,d)=>d.nip||'....................'};
// satu isi kartu pada desain sekolah
function satu(i,e,s,d,bawah){
 const kt=`left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};`;
 if(i==='foto'){const l=e.lt==='t'?'transparent':e.lt==='w'?e.lw:s.foto&&!$('polos').checked?$('warna').value:'#DCE6F1';return `<div data-e="foto" style="${kt}height:${mm(e.w*tgi(i,e))};border:${e.tbl}mm solid ${e.bw};border-radius:${e.btk==='l'?'50%':e.sudut+'mm'};box-sizing:border-box;overflow:hidden;background:${l}"><img class="photo" src="${s.foto?U(s.foto):BAYANG}" style="left:0;top:0;width:100%;height:100%"></div>`}
 if(i==='gbttd')return barcode||CN?`<div data-e="gbttd" style="${kt}height:${mm(e.w/2)}">${barcode?`<img class="fit" src="${U(barcode)}" style="left:0;top:0;width:100%;height:100%">`:'<span style="font:600 1.7mm KMont;color:#42556B">Gambar tanda tangan</span>'}</div>`:'';
 const v=NL[i]?NL[i](s,d):e.isi||(CN?'Tulis di sini':''),b=!NL[i]||i==='alamat';if(!v)return '';
 return `<div data-e="${i}" ${b?`class="bl" data-tinggi="${Math.max(4,bawah-e.y).toFixed(2)}"`:`class="nw" data-pas="${i==='nama'?i:1}"`} style="${kt}font-size:${mm(e.f)};color:${e.warna};${gy(e)}"><span>${esc((e.label?LB[i]:'')+v)}</span></div>`;
}
const I={
 foto:(e,s,b='.5mm solid #fff',r=1.6)=>`<div data-e="foto" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};height:${mm(e.w*4/3)};border:${b};border-radius:${r}mm;box-sizing:border-box;overflow:hidden;background:${s.foto&&!$('polos').checked?$('warna').value:'#DCE6F1'}">${s.foto?`<img class="photo" src="${U(s.foto)}" style="left:0;top:0;width:100%;height:100%">`:`<img src="${BAYANG}" style="left:0;top:0;width:100%;height:100%">`}</div>`,
 nama:(e,s,rata='center')=>`<div data-e="nama" data-pas="nama" class="nw" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};text-align:${rata};font:500 ${mm(e.f)}/1.2 ${OSW};color:${e.warna}"><span>${esc(s.nama)}</span></div>`,
 nomor:(e,s,rata='center')=>`<div data-e="nomor" data-pas="1" class="nw" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};text-align:${rata};font-size:${mm(e.f)};color:${e.warna}"><span>${esc(nomor(s))}</span></div>`,
 qr:(e,s,d)=>`<div data-e="qr" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};height:${mm(e.w)};background:#fff">${idSiswa(s)?qrSvg(isiQr(s,d)):''}</div>`,
 data:(e,s,maks,kol)=>`<div data-e="data" class="bl" data-tinggi="${maks.toFixed(2)}" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};font-size:${mm(e.f)};color:${e.warna};${gy(e)}">${(b=>kol?`<span class="gd" style="grid-template-columns:${kol} 1fr">${b.map(([a,v])=>`<i>${a}</i><b>${esc(v)}</b>`).join('')}</span>`:b.map(([a,v])=>`<span>${a}: ${esc(v)}</span>`).join(''))([...(kol?[['NIS / NISN',nomor(s)]]:[]),['TTL',s.ttl],['Jenis kelamin',s.jk],['Agama',s.agama],['Alamat',s.alamat]].filter(x=>x[1]))}</div>`,
 ttd:(e,s,d)=>`<div data-e="ttd" class="tg bl" style="left:${mm(e.x)};top:${mm(e.y)};width:${mm(e.w)};font-size:${mm(e.f)};color:${e.warna};${gy(e)}">${d.terbit?`<div class="nw sb" data-pas="1"><span>${esc(d.terbit)}</span></div>`:''}<span>Kepala Sekolah</span><span class="sl" style="height:${mm(e.f*3.2)}">${barcode?`<img class="fit" src="${U(barcode)}" style="left:0;top:${mm(-e.f)};width:100%;height:${mm(e.f*5)}">`:''}</span><div class="nw sb" data-pas="1"><span>${esc(d.kepsek)||'..............................'}</span></div><div class="nw sb" data-pas="1"><span>NIP. ${esc(d.nip)||'....................'}</span></div></div>`
};
st.textContent+='.tp .sb{position:relative!important;width:100%}';
const teksKiri=(isi,x,y,maks,uk,gaya)=>kop(isi,x,y,maks,uk,'transform:translateY(-50%);'+gaya),lg=(x,y,w,h)=>{const l=logoPas.sek,u=l&&l.sumber===(logo.sek||BAWAAN.sek)?l.url:logo.sek||BAWAAN.sek;return `<img class="fit" src="${U(u)}" style="${box(x,y,w,h)}">`};
const pita=(at,t,w)=>`<div class="pita" style="top:${mm(at)};height:${mm(t)};background:${w}"></div>`,pa=(t,w)=>`<div class="pita pa" style="height:calc(${t}mm + var(--a));background:${w}"></div>`,pb=(t,w)=>`<div class="pita pb" style="height:calc(${t}mm + var(--b));background:${w}"></div>`;
const O=w=>`font-family:${OSW};font-weight:500;color:${w};letter-spacing:.03em;`,tatib=(x,y,w,f)=>`<div class="bl" style="left:${x}mm;top:${y}mm;width:${w}mm;font-size:${f}mm;line-height:1.5">${['Bawa kartu ini setiap hari sekolah.','Scan QR saat datang di sekolah.','Kartu tidak boleh dipinjamkan.','Kalau hilang, segera lapor ke sekolah.'].map((t,i)=>`<span>${i+1}. ${t}</span>`).join('')}</div>`;
const G='#12263F',JADI={
 foto:{nama:'Foto besar',ket:'Foto, nama, dan QR di satu muka. Cocok digantung di leher.',w:54,h:85.6,
  d:(s,d)=>pa(40,NAVY)+pita(38.8,1.2,KUNING)+lg(4,3,7.4,7.4)+teksKiri(d.sekolah,13,5.4,38,3.4,O('#fff'))+teksKiri(d.judulBelakang,13,9,38,2.4,O(KUNING))+I.foto({x:14.2,y:13,w:25.6},s,'1mm solid #fff',2.5)+I.nama({x:3,y:48.2,w:48,f:4.4,warna:NAVY},s)+I.nomor({x:3,y:54.2,w:48,f:2.4,warna:G},s)+I.qr({x:15.2,y:58,w:23.6},s,d)+kop('Berlaku selama menjadi siswa',27,83.2,48,1.7,'color:#42556B;'),
  b:(s,d)=>pa(12,NAVY)+pita(12,1.2,KUNING)+kop(d.judulBelakang,27,6.2,46,4,O('#fff'))+I.data({x:4,y:17,w:46,f:2.15,warna:G},s,24,'17mm')+tatib(4,43,46,2.15)+I.ttd({x:14,y:60,w:36,f:2,warna:G},s,d)+pb(2.6,NAVY)},
 datar:{nama:'Mendatar',ket:'Seperti kartu ATM. Identitas dan QR di sisi depan.',w:85.6,h:54,
  d:(s,d)=>`<div style="left:calc(-1*var(--l));top:calc(-1*var(--a));bottom:calc(-1*var(--b));width:calc(26mm + var(--l));background:${NAVY}"></div><div style="left:26mm;top:calc(-1*var(--a));bottom:calc(-1*var(--b));width:1.1mm;background:${KUNING}"></div>`+I.foto({x:5,y:3.5,w:16},s,'.7mm solid #fff',1.6)+I.qr({x:2.6,y:27.4,w:20.8},s,d)+kop('Scan absensi',13,50.8,22,1.8,'color:#fff;')+lg(30,3.4,8,8)+teksKiri(d.sekolah,40,5.6,43,3.5,O(NAVY))+teksKiri(d.judulBelakang,40,9.6,43,2.3,O('#42556B'))+I.nama({x:30,y:15,w:53,f:4.8,warna:NAVY},s,'left')+I.data({x:30,y:23,w:53,f:2.2,warna:G},s,27,'17mm'),
  b:(s,d)=>pa(9,NAVY)+pita(9,1,KUNING)+kop('TATA TERTIB KARTU',42.8,4.6,78,3.5,O('#fff'))+tatib(5,14.5,44,2.15)+I.ttd({x:47,y:28,w:35,f:2,warna:G},s,d)+pb(2.6,NAVY)},
 putih:{nama:'Hemat tinta',ket:'Latar putih, sedikit warna. Paling murah dicetak.',w:54,h:85.6,
  d:(s,d)=>pa(1.6,NAVY)+lg(22.8,4.6,8.4,8.4)+kop(d.sekolah,27,16.2,48,3.4,O(NAVY))+kop(d.judulDepan,27,20.4,46,2.4,O('#42556B'))+`<div style="${box(10,24,34,34)};border:.5mm solid ${NAVY};border-radius:2mm;box-sizing:border-box"></div>`+I.qr({x:11,y:25,w:32},s,d)+I.nama({x:3,y:61,w:48,f:4.6,warna:NAVY},s)+I.nomor({x:3,y:67.4,w:48,f:2.5,warna:G},s)+kop('Berlaku selama menjadi siswa',27,79.6,48,1.8,'color:#42556B;'),
  b:(s,d)=>pa(1.6,NAVY)+kop(d.judulBelakang,27,6.4,46,3.7,O(NAVY))+I.foto({x:18.4,y:10.4,w:17.2},s,`.4mm solid ${NAVY}`,1.4)+I.nama({x:3,y:34.6,w:48,f:3.9,warna:NAVY},s)+I.data({x:4,y:41.4,w:46,f:2.1,warna:G},s,21,'17mm')+I.ttd({x:9,y:64,w:36,f:2,warna:G},s,d)}
};
const ukuran=j=>j==='sendiri'?T.sendiri:JADI[j];
function kartu(j,sisi,s,d,X=T){
 const u=j==='sendiri'?X.sendiri:JADI[j],bungkus=isi=>`<div class="card tp" style="width:${mm(u.w)};height:${mm(u.h)}">${isi}</div>`;s=rapiSiswa(s);
 if(j!=='sendiri')return bungkus(u[sisi](s,d));
 const g=sisi==='d'?X.latD:X.latB,L=u[sisi];
 return bungkus((g?`<div class="lt"><img src="${U(g)}" style="left:calc(var(--a) - 3mm);top:calc(var(--a) - 3mm);width:${mm(u.w+6)};height:${mm(u.h+6)}"></div>`:'')+IDS.filter(i=>L[i].on).map(i=>i==='data'?I.data(L.data,s,Math.max(5,(L.ttd.on&&L.ttd.y>L.data.y?L.ttd.y:u.h-2)-L.data.y)):i==='qr'||i==='ttd'?I[i](L[i],s,d):satu(i,L[i],s,d,u.h-2)).join(''));
}
// kecilkan tulisan yang tidak muat; diukur semua dulu baru diubah
function pas(akar){
 [...akar.querySelectorAll('.tp [data-maks]')].map(e=>[e,e.dataset.maks*96/25.4,e.offsetWidth]).forEach(([e,m,w])=>{if(w>m)e.style.fontSize=parseFloat(e.style.fontSize)*m/w+'mm'});
 const px=e=>parseFloat(getComputedStyle(e).fontSize);
 [...akar.querySelectorAll('.tp [data-pas]')].map(e=>[e,e.clientWidth,e.firstElementChild.offsetWidth,px(e)]).forEach(([e,m,w,f])=>{if(!(w>m))return;let k=m/w*.99;
  if(e.dataset.pas==='nama'&&k<.6){e.classList.remove('nw');k=.62}e.style.fontSize=f*k*25.4/96+'mm'});
 akar.querySelectorAll('.tp [data-tinggi]').forEach(e=>{const m=e.dataset.tinggi*96/25.4;let f=px(e),n=0;while(e.offsetHeight>m&&f>4.2&&n++<30)e.style.fontSize=(f*=.96)*25.4/96+'mm'});
}

// ===== susunan lembar cetak =====
function tata(w,h,mode,mudah){
 const cw=mode==='pasang'?2*w+8:w,M=mudah?8:5,g=mudah?8:4.25;let r=null;
 for(const [pw,ph] of mode==='bolak'?[[210,297]]:[[210,297],[297,210]]){const kol=Math.max(0,Math.floor((pw-2*M+g)/(cw+g)+1e-6)),brs=Math.max(0,Math.floor((ph-.5-2*M+g)/(h+g)+1e-6));if(!r||kol*brs>r.per)r={pw,ph,kol,brs,per:kol*brs}}
 if(!r.per)return null;
 return{...r,cw,gy:g,gx:r.kol>1?Math.max(g,Math.min(mudah?12:g,(r.pw-2*M-r.kol*cw)/(r.kol-1))):g};
}
window.tplRender=()=>{
 if(T.pakai==='pabrik')return false;
 const d=isianSekolah(),u=ukuran(T.pakai),mode=$('mode').value==='kolom'?'pasang':$('mode').value,bolak=mode==='bolak',mudah=bolak||$('jarak').value==='mudah',L=tata(u.w,u.h,mode,mudah);
 $('jarak').disabled=bolak;
 if(!L){$('preview').innerHTML='';$('info').textContent='Kartu sebesar ini tidak muat dengan susunan itu. Pilih susunan lain.';render.lebar=794;skala();if(window.ukur)ukur();return true}
 render.lebar=L.pw===210?794:1123;
 let data=$('cakup').value==='satu'?[siswa[aktif]]:siswa;
 const X0=(L.pw-L.kol*L.cw-(L.kol-1)*L.gx)/2,Hk=L.ph-.5,Y0=(Hk-L.brs*u.h-(L.brs-1)*L.gy)/2,garis=(()=>{
  if(!mudah||$('garis').value!=='tanda')return '';const o=[],A=4,C=5.2,ty=Y0-C-A,tx=X0-C-A,b=(x,y,w,h)=>o.push(`<i class="gp" style="left:${mm(x)};top:${mm(y)};width:${mm(w)};height:${mm(h)}"></i>`);
  for(let k=0;k<L.kol;k++){const x=X0+k*(L.cw+L.gx);if(ty>1)(mode==='pasang'?[0,u.w,u.w+8,L.cw]:[0,u.w]).forEach(v=>{b(x+v-.1,A,.2,ty);b(x+v-.1,Hk-A-ty,.2,ty)})}
  for(let r=0;r<L.brs;r++){const y=Y0+r*(u.h+L.gy);if(tx>1)[0,u.h].forEach(v=>{b(A,y+v-.1,tx,.2);b(L.pw-A-tx,y+v-.1,tx,.2)})}
  return o.join('')})();
 const sel=(s,x)=>`<div class="cell">${s?x==='p'?`<div class="row" style="gap:8mm">${kartu(T.pakai,'d',s,d)}${kartu(T.pakai,'b',s,d)}</div>`:kartu(T.pakai,x,s,d):''}</div>`,
  lembar=(isi,ket)=>`<div class="sheet s-${mode}${mudah?' longgar':''} m-${$('garis').value}" style="gap:${mm(L.gy)} ${mm(L.gx)};width:${L.pw}mm;height:${L.ph-.5}mm;grid-template-columns:repeat(${L.kol},${mm(L.cw)});grid-template-rows:repeat(${L.brs},${mm(u.h)})">${isi}${garis}${ket?`<b class="kl" style="top:.8mm">${ket}</b>`:''}</div>`;
 let h='';
 for(let i=0;i<data.length;i+=L.per){const g=data.slice(i,i+L.per),no=i/L.per+1;h+=lembar(g.map(s=>sel(s,mode==='pasang'?'p':mode==='belakang'?'b':'d')).join(''),bolak?`Lembar ${no} DEPAN`:'');
  if(bolak){let q='';for(let r=0;r<g.length;r+=L.kol){const x=g.slice(r,r+L.kol);while(x.length<L.kol)x.push(null);q+=x.reverse().map(s=>sel(s,'b')).join('')}h+=lembar(q,`Lembar ${no} BELAKANG`)}}
 $('halaman').textContent=`@page{size:${L.pw}mm ${L.ph}mm;margin:0}`;
 $('preview').innerHTML=h;$('preview').style.zoom=1;pas($('preview'));
 $('info').textContent=`${data.length} kartu = ${Math.ceil(data.length/L.per)*(bolak?2:1)} lembar A4 (${L.per} ${mode==='pasang'?'siswa':'kartu'} per lembar).`+(bolak?' Kalau printer bolak-balik: pilih balik di sisi panjang (long edge). Kalau ditempel: tempel dulu satu lembar penuh, baru dipotong.':'');
 skala();if(window.ukur)ukur();return true;
};

// ===== halaman pilih, unggah, atur, periksa =====
const akar=document.createElement('div');akar.id='tp';document.body.append(akar);
const CONTOH={nisn:'0120000010',nis:'242510',nama:'Siswa Contoh',ttl:'Tangerang, 1 Januari 2014',agama:'Islam',jk:'Laki-laki',alamat:'Kp. Contoh RT 01/02 Desa Contoh, Kec. Sepatan Timur',foto:''};
const q=(s,a=akar)=>a.querySelector(s),qq=(s,a=akar)=>[...a.querySelectorAll(s)],UK=(w,h)=>`${String(+(w/10).toFixed(2)).replace('.',',')} × ${String(+(h/10).toFixed(2)).replace('.',',')} cm`;
let P=null,K=null; // P: pembantu dari HADIR, K: rancangan yang sedang dibuat
function muat(j,sisi,s,lebar,tinggi,X){ // satu kartu dalam ukuran layar
 const p=j==='pabrik',w=p?(sisi==='d'?54:85.6):(X?X.sendiri:ukuran(j)).w,h=p?(sisi==='d'?85.6:54):(X?X.sendiri:ukuran(j)).h,k=Math.min(lebar/w,tinggi/h)*25.4/96,d=isianSekolah();
 return `<div class="mk" style="width:${(w*k*96/25.4).toFixed(1)}px;height:${(h*k*96/25.4).toFixed(1)}px"><div class="sk" style="transform:scale(${k.toFixed(4)})">${p?(sisi==='d'?depan(s,d):belakang(s,d)):kartu(j,sisi,s,d,X)}</div></div>`;
}
function rapikan(){pas(akar);if(q('.card.front')){const a=T.pakai;T.pakai='pabrik';render();T.pakai=a}ukur()}
const kerja=async(b,f)=>{b.disabled=true;try{await f()}catch(e){P.pesan(e.message,1)}finally{if(b.isConnected)b.disabled=false}};
function halPilih(lihat=T.pakai){
 const daftar=[['pabrik','Bawaan pabrik','Depan tegak dengan QR besar, belakang mendatar berisi identitas.'],...Object.entries(JADI).map(([k,v])=>[k,v.nama,v.ket]),...(T.sendiri?[['sendiri',T.sendiri.nama,'Desain yang diunggah sekolah ini.']]:[])],l=daftar.find(x=>x[0]===lihat),u=lihat==='pabrik'?null:ukuran(lihat),leb=u?(u.w>u.h?250:140):130;
 akar.innerHTML=`<p>Nama, foto, NISN, dan QR diisi otomatis dari data siswa. Template mana pun yang dipilih, scan absensinya sama.</p><div class="kl2"><div class="gl">${daftar.map(([k,n,t])=>`<button data-j="${k}" aria-pressed="${k===lihat}"><span class="als" style="height:226px;box-sizing:border-box">${muat(k,'d',CONTOH,164,196)}</span><span><b>${esc(n)}</b>${esc(t)}</span><span class="${k===T.pakai?'hj':''}">${k===T.pakai?'Sedang dipakai':'Klik untuk melihat'}</span></button>`).join('')}
 <button class="ung" id="ug"><b>Unggah desain sendiri</b><span>Sekolah sudah punya desain, misalnya dari Canva? Unggah gambarnya, lalu atur letak nama, foto, dan QR.</span></button></div>
 <div class="kt2" style="flex:1 1 300px"><h2>${esc(l[1])}</h2><div class="kc">${u?`${u.w>u.h?'Mendatar':'Tegak'}, ${UK(u.w,u.h)}`:'Tegak dan mendatar, 5,4 × 8,56\u00a0cm'}</div><div class="als"><figure>${muat(lihat,'d',CONTOH,leb,240)}<figcaption>Depan</figcaption></figure><figure>${muat(lihat,'b',CONTOH,u?leb:206,240)}<figcaption>Belakang</figcaption></figure></div>
 <div class="in">${lihat==='pabrik'?'Bawaan pabrik terkunci. Tidak bisa diubah atau dihapus, jadi selalu ada tempat kembali.':'Hanya untuk kartu yang dicetak berikutnya. Kartu lama tetap berlaku.'}</div>
 ${lihat===T.pakai?'<div class="pk" role="status">Sedang dipakai</div>':'<button class="u" id="pk">Pakai template ini</button>'}${lihat==='sendiri'?'<button id="ub">Ubah desain ini</button>':''}${T.pakai!=='pabrik'&&lihat!=='pabrik'?'<button id="kb">Kembali ke bawaan pabrik</button>':''}</div></div>`;
 rapikan();
 qq('[data-j]').forEach(b=>b.onclick=()=>{halPilih(b.dataset.j);q(`[data-j="${b.dataset.j}"]`).focus({preventScroll:true})});
 const pakai=(b,j)=>kerja(b,async()=>{await P.simpan({pakai:j});T.pakai=j;P.pesan(j==='pabrik'?'Kembali memakai bawaan pabrik.':'Template dipakai untuk kartu berikutnya.');halPilih(j)});
 if(q('#pk'))q('#pk').onclick=e=>pakai(e.target,lihat);if(q('#kb'))q('#kb').onclick=e=>pakai(e.target,'pabrik');
 q('#ug').onclick=async()=>{if(T.sendiri&&!await P.tanya('Buat desain baru?',`Desain "${T.sendiri.nama}" diganti setelah desain baru disimpan. Untuk mengubahnya saja, pilih desain itu lalu tekan Ubah desain ini.`,'Buat baru'))return;K={sendiri:rapiT(null),latD:'',latB:'',asal:{}};halUnggah()};
 if(q('#ub'))q('#ub').onclick=()=>{K={sendiri:rapiT(JSON.parse(JSON.stringify(T.sendiri))),latD:T.latD,latB:T.latB,asal:{},ubah:true};halAtur('d')};
}
// gambar dipaskan ke ukuran kartu ditambah lebihan 3 mm di tiap sisi
async function pasGambar(url,w,h){
 const im=new Image();await new Promise((ok,x)=>{im.onload=ok;im.onerror=()=>x(Error('Gambar tidak bisa dibaca. Gunakan PNG atau JPG.'));im.src=url});
 const W=Math.round((w+6)/25.4*300),H=Math.round((h+6)/25.4*300),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),k=Math.max(W/im.width,H/im.height),a=im.width*k,b=im.height*k;
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';x.drawImage(im,(W-a)/2,(H-b)/2,a,b);
 let m=.9,u=c.toDataURL('image/jpeg',m);while(u.length>380000&&m>.3)u=c.toDataURL('image/jpeg',m-=.07);
 if(u.length>400000)throw Error('Gambar terlalu rumit untuk disimpan. Pakai gambar yang lebih sederhana.');
 return{u,buram:k>1.7,beda:Math.abs(im.width/im.height/(W/H)-1)>.03};
}
const url=f=>new Promise((ok,x)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=x;r.readAsDataURL(f)});
function halUnggah(){
 const s=K.sendiri,std=!K.bebas&&s.w===54&&s.h===85.6,mdt=!K.bebas&&s.w===85.6&&s.h===54,pil=std?'t':mdt?'m':'s',L=tata(s.w,s.h,'bolak',true),sisi=(k,n)=>`<div class="kt2" style="flex:1 1 230px"><h2>Sisi ${n}</h2><div class="als">${K['lat'+k]?muat('sendiri',k.toLowerCase(),CONTOH,210,300,{...K,sendiri:kosong(s)}):`<div class="kc" style="padding:60px 10px;text-align:center">Belum ada gambar${k==='B'?'.<br>Boleh dikosongkan.':''}</div>`}</div>${K['ket'+k]?`<div class="${K['ket'+k][1]?'hj':'sr2'}">${K['ket'+k][0]}</div>`:''}<label>${K['lat'+k]?'Ganti gambar':'Pilih gambar'}<input type="file" accept="image/png,image/jpeg,image/webp" data-g="${k}"></label></div>`;
 akar.innerHTML=`<div class="br"><h2 class="ki">Langkah 1 dari 3: unggah gambar latar</h2><button id="bl">Batal</button><button class="u" id="lj" ${K.latD?'':'disabled'}>Lanjut atur letak</button></div><p>Yang diunggah hanya gambar latarnya. Nama, foto, NISN, dan QR ditempatkan di atasnya dan berganti otomatis untuk tiap siswa.</p><div class="kl2"><div style="flex:1 1 300px;display:flex;flex-direction:column;gap:18px"><div class="kt2"><h2>Ukuran kartu</h2>
 ${[['t','Tegak, 5,4 × 8,56 cm'],['m','Mendatar, 8,56 × 5,4 cm'],['s','Isi sendiri, sesuai bagian dalam wadah kartu']].map(([v,t])=>`<label class="ck"><input type="radio" name="uk" value="${v}" ${v===pil?'checked':''}><span>${t}</span></label>`).join('')}
 ${pil==='s'?`<div class="dd"><label>Lebar (cm)<input id="lw" type="number" step="0.1" min="4" max="14" value="${+(s.w/10).toFixed(2)}"></label><label>Tinggi (cm)<input id="lh" type="number" step="0.1" min="4" max="16" value="${+(s.h/10).toFixed(2)}"></label></div>`:''}
 <div role="status">${L?`${L.per} kartu muat di satu lembar A4 bolak-balik`:'Terlalu besar untuk satu lembar A4'}</div></div>
 <div><h2 style="margin-bottom:10px">Sebelum mengunggah</h2><ul><li>Buat gambarnya berukuran ${UK(s.w+6,s.h+6)}. Lebihan 3 mm di tiap sisi untuk toleransi potong.</li><li>Kosongkan tempat untuk nama, foto, dan QR.</li><li>Beri warna terang di tempat tulisan supaya mudah dibaca.</li></ul></div></div>${sisi('D','depan')}${sisi('B','belakang')}</div>`;
 rapikan();
 q('#bl').onclick=()=>halPilih();q('#lj').onclick=()=>halAtur('d');
 const ubah=async(w,h)=>{const n=rapiT({w,h});K.sendiri={...n,nama:s.nama};for(const k of ['D','B'])if(K['lat'+k]){const r=await pasGambar(K.asal[k]||K['lat'+k],n.w,n.h);K['lat'+k]=r.u;K['ket'+k]=nilai(r)}halUnggah()};
 qq('[name=uk]').forEach(r=>r.onchange=()=>{K.bebas=r.value==='s';ubah(...(r.value==='m'?[85.6,54]:r.value==='t'?[54,85.6]:[s.w,s.h]))});
 ['#lw','#lh'].forEach(x=>{if(q(x))q(x).onchange=()=>ubah(q('#lw').value.replace(',','.')*10,q('#lh').value.replace(',','.')*10)});
 const nilai=r=>r.buram?['Gambarnya kecil, hasil cetak bisa buram. Pakai gambar yang lebih besar.',0]:r.beda?['Bentuknya beda dengan ukuran kartu, jadi tepinya terpotong sedikit.',0]:['Ukuran pas dan cukup tajam',1];
 qq('[data-g]').forEach(i=>i.onchange=()=>i.files[0]&&kerja(i,async()=>{const k=i.dataset.g,u=await url(i.files[0]),r=await pasGambar(u,K.sendiri.w,K.sendiri.h);K.asal[k]=u;K['lat'+k]=r.u;K['ket'+k]=nilai(r);halUnggah()}));
}
const kosong=s=>{const n=JSON.parse(JSON.stringify(s));for(const k of ['d','b'])for(const i of IDS)n[k][i].on=false;return n};
// kotak tiap isi kartu dalam mm, diukur dari kartu yang sudah digambar
function kotak(mk,k){const r=mk.getBoundingClientRect(),o={},u=b=>({x:(b.left-r.left)/k,y:(b.top-r.top)/k,w:b.width/k,h:b.height/k});qq('.tp>[data-e]',mk).forEach(e=>{const i=e.dataset.e;o[i]=u(e.getBoundingClientRect());if(!['foto','qr','gbttd'].includes(i)){const g=document.createRange();g.selectNodeContents(e);o[i].t=u(g.getBoundingClientRect())}});return o}
function periksa(s,kt){
 const p=[],ada=['d','b'].filter(k=>s[k].qr.on);
 if(!ada.length)p.push('QR belum dipasang. Tanpa QR, kartu tidak bisa discan.');
 for(const k of ['d','b']){const o=kt[k];if(!o)continue;const n=k==='d'?'':' di sisi belakang',Q=o.qr;
  if(Q){if(Q.w<19.9)p.push('QR terlalu kecil. Buat paling sedikit 2 cm supaya mudah discan.');for(const i in o)if(i!=='qr'){const e=o[i].t||o[i];if(e.x<Q.x+Q.w-.2&&e.x+e.w>Q.x+.2&&e.y<Q.y+Q.h-.2&&e.y+e.h>Q.y+.2)p.push(`QR bertumpuk dengan ${NAMA[i]}${n}. Geser salah satunya.`)}}
  const tk=Object.keys(o).filter(i=>o[i].t||i==='foto'&&s[k].foto.btk==='k');tk.forEach((i,x)=>tk.slice(x+1).forEach(j=>{const a=o[i].t||o[i],b=o[j].t||o[j];if(a.x<b.x+b.w-.3&&a.x+a.w>b.x+.3&&a.y<b.y+b.h-.8&&a.y+a.h>b.y+.8)p.push(`${NAMA[i]} bertumpuk dengan ${NAMA[j]}${n}.`)}));
  for(const i in o){const e=o[i].t||o[i];if(e.x<1.9||e.y<1.9||e.x+e.w>s.w-1.9||e.y+e.h>s.h-1.9)p.push(`${NAMA[i]}${n} terlalu dekat tepi, bisa terpotong.`)}}
 return p;
}
function halAtur(sisi,pilih){
 const s=K.sendiri,L=s[sisi];pilih=pilih||(sisi==='d'?'nama':'data');let panjang=K.panjang||'0';
 akar.innerHTML=`<div class="br"><h2 class="ki">Langkah 2 dari 3: geser sampai pas</h2><button id="ur">Urungkan</button><button id="bl">Batal</button><button id="ug">Ganti gambar</button><button class="u" id="lj">Lanjut periksa</button></div><div class="kl2"><div class="kt2" style="flex:1 1 230px"><div class="sg2" role="group" aria-label="Sisi kartu"><button data-s="d" aria-pressed="${sisi==='d'}">Depan</button><button data-s="b" aria-pressed="${sisi==='b'}">Belakang</button></div><h2>Isi yang ditampilkan</h2><div>${GRUP.map(([g,a],n)=>`<details ${n<2||a.some(i=>L[i].on)?'open':''}><summary>${g}</summary>${a.map(i=>`<div class="el"><input type="checkbox" data-on="${i}" aria-label="Tampilkan ${NAMA[i]}" ${L[i].on?'checked':''}><button data-p="${i}">${esc(L[i].isi||NAMA[i])}</button></div>`).join('')}</details>`).join('')}</div><label>Coba dengan nama<select id="pj"><option value="0">Nama pendek</option><option value="1">Nama panjang</option></select></label></div>
 <div class="kv"><div id="kv"></div><div>Tarik isi kartu dengan mouse atau jari</div></div><div style="flex:1 1 260px;display:flex;flex-direction:column;gap:18px"><div class="kt2" id="at"></div><div class="kt2"><h2>Pemeriksaan</h2><div id="pr" aria-live="polite" style="display:flex;flex-direction:column;gap:10px"></div><button id="aw">Kembalikan letak awal</button></div></div></div>`;
 q('#pj').value=panjang;
 // keadaan sebelum diubah disimpan supaya bisa diurungkan; geseran penggeser yang beruntun dihitung satu
 K.riw=K.riw||[];const tmb=()=>q('#ur').disabled=!K.riw.length,catat=c=>{const t=Date.now();if(c&&c===K.kc&&t-K.tc<900){K.tc=t;return}K.kc=c;K.tc=t;const j=JSON.stringify(s);if(K.riw[K.riw.length-1]!==j)K.riw.push(j);if(K.riw.length>50)K.riw.shift();tmb()};tmb();
 q('#ur').onclick=()=>{K.sendiri=JSON.parse(K.riw.pop());K.kc='';halAtur(sisi,pilih)};
 const lebar=Math.min(s.w>s.h?460:330,q('.kv').clientWidth-24),k=Math.min(lebar/s.w,540/s.h);let kt={};
 const gambar=()=>{CN=true;q('#kv').innerHTML=muat('sendiri',sisi,{...CONTOH,nama:q('#pj').value==='1'?'Muhammad Fajar Ramadhan Al Farisi':'Budi Santoso'},s.w*k,s.h*k,K);CN=false;const mk=q('.mk');pas(mk);mk.insertAdjacentHTML('beforeend','<div class="tgh"></div>');kt=kotak(mk,k);
  Object.entries(kt).forEach(([i,b])=>{const h=document.createElement('button');h.className='hd';h.setAttribute('aria-label','Geser '+NAMA[i]);h.setAttribute('aria-pressed',i===pilih);h.dataset.h=i;mk.append(h);letak(h,b);
   // tarik sudut untuk mengubah ukuran; tulisan ikut membesar
   const sd=document.createElement('span');sd.className='sd';h.append(sd);sd.onpointerdown=e=>{e.preventDefault();e.stopPropagation();sd.setPointerCapture(e.pointerId);const x=e.clientX,g=L[i],w0=g.w,f0=g.f,c=q(`.mk [data-e="${i}"]`);catat();
    sd.onpointermove=m=>{g.w=Math.round(bt(w0+(m.clientX-x)/k,8,Math.max(8,s.w-g.x),w0)*10)/10;if(f0){g.f=Math.round(bt(f0*g.w/w0,1.4,12,f0)*100)/100;c.style.fontSize=mm(g.f)}else c.style.height=mm(g.w*tgi(i,g));c.style.width=mm(g.w);h.style.width=g.w*k+'px';h.style.height=c.getBoundingClientRect().height+'px'};
    sd.onpointerup=sd.onpointercancel=()=>{sd.onpointermove=null;gambar();panel();q(`[data-h="${i}"]`)?.focus({preventScroll:true})}};
   h.onpointerdown=e=>{e.preventDefault();h.setPointerCapture(e.pointerId);h.focus({preventScroll:true});pilihIni(i);const x=e.clientX,y=e.clientY,ax=L[i].x,ay=L[i].y;catat();
    h.onpointermove=m=>{let nx=ax+(m.clientX-x)/k,ny=ay+(m.clientY-y)/k;const t=Math.abs(nx+L[i].w/2-s.w/2)<.9;if(t)nx=s.w/2-L[i].w/2;q('.tgh').style.display=t?'block':'none';geser(i,nx,ny,h);nilai()};
    h.onpointerup=h.onpointercancel=()=>{h.onpointermove=null;gambar();panel();q(`[data-h="${i}"]`)?.focus({preventScroll:true})}};
   h.onkeydown=e=>{const a={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key];if(a){e.preventDefault();catat('panah');geser(i,L[i].x+a[0],L[i].y+a[1],h);nilai()}}});nilai()};
 const letak=(h,b)=>{h.style.cssText=`left:${b.x*k}px;top:${b.y*k}px;width:${b.w*k}px;height:${b.h*k}px`};
 const geser=(i,x,y,h)=>{const e=L[i],b=kt[i];e.x=Math.round(bt(x,0,Math.max(0,s.w-e.w),0)*100)/100;e.y=Math.round(bt(y,0,Math.max(0,s.h-(b?b.h:3)),0)*100)/100;if(!b)return;b.x=e.x;b.y=e.y;const c=q(`.mk [data-e="${i}"]`);c.style.left=mm(e.x);c.style.top=mm(e.y);letak(h||q(`[data-h="${i}"]`),b)};
 const nilai=()=>{const p=periksa({...s,[sisi==='d'?'b':'d']:s[sisi==='d'?'b':'d']},{[sisi]:kt});q('#pr').innerHTML=p.length?p.map(t=>`<div class="sr2">${t}</div>`).join(''):`<div class="pk">${L.qr.on?'QR cukup besar dan tidak tertutup':'Sisi ini sudah baik'}</div>`;ukur()};
 const pilihIni=i=>{pilih=i;qq('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===i));qq('.hd').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===i));panel()};
 const pan=(k,p,v)=>`<select data-k="${k}">${p.map(([a,b])=>`<option value="${a}" ${String(a)===String(v)?'selected':''}>${b}</option>`).join('')}</select>`,gsr=(n,k,a,b,c,v)=>`<label>${n}<input data-k="${k}" type="range" min="${a}" max="${b}" step="${c}" value="${v}"></label>`,wrn=(n,k,v)=>`<label>${n}<input data-k="${k}" type="color" value="${v}"></label>`,cek=(n,k,v)=>`<label class="ck"><input data-k="${k}" type="checkbox" ${v?'checked':''}><span>${n}</span></label>`;
 const panel=()=>{const e=L[pilih],f='f' in e,foto=pilih==='foto',tk='isi' in e;
  q('#at').innerHTML=`<h2>${NAMA[pilih]}</h2>${!e.on?'<p>Belum ditampilkan di sisi ini. Centang dulu di daftar isi.</p>':`${tk?`<label>Isi tulisan<input data-k="isi" maxlength="120" placeholder="Tulis di sini" value="${esc(e.isi)}"></label>`:''}${f?gsr('Besar tulisan','f',1.4,10,.1,e.f)+gsr('Lebar kotak','w',8,s.w,.5,e.w):gsr('Lebar','w',foto?10:12,Math.min(s.w,s.h/tgi(pilih,e),foto?99:50).toFixed(1),.5,e.w)}
  <div class="pn"><button data-d="-.5,0" aria-label="Geser ke kiri">&#8592;</button><button data-d=".5,0" aria-label="Geser ke kanan">&#8594;</button><button data-d="0,-.5" aria-label="Geser ke atas">&#8593;</button><button data-d="0,.5" aria-label="Geser ke bawah">&#8595;</button></div><button id="tg">Taruh di tengah kartu</button>
  ${f?`<div class="dd"><label>Huruf${pan('huruf',[['o','Ramping'],['m','Tebal bulat'],['a','Arial'],['s','Times']],e.huruf)}</label><label>Rata${pan('rata',[['l','Kiri'],['c','Tengah'],['r','Kanan']],e.rata)}</label></div>${e.huruf==='m'?'':cek('Tulisan tebal','tebal',e.tebal)}${LB[pilih]?cek(`Tampilkan "${LB[pilih].trim()}"`,'label',e.label):''}${wrn('Warna tulisan','warna',e.warna)}`:''}
  ${foto?`<div class="dd"><label>Bentuk${pan('btk',[['k','Persegi'],['l','Lingkaran']],e.btk)}</label>${e.btk==='k'?`<label>Ukuran foto${pan('rs',[[4/3,'3 × 4'],[1.5,'4 × 6'],[1,'1 × 1']],e.rs)}</label>`:''}</div>${e.btk==='k'?gsr('Bulat sudut','sudut',0,8,.2,e.sudut):''}${gsr('Tebal bingkai (paling kiri: tanpa bingkai)','tbl',0,3,.1,e.tbl)}${e.tbl?wrn('Warna bingkai','bw',e.bw):''}<label>Latar foto${pan('lt',[['i','Ikut warna di pengaturan kartu'],['w','Warna sendiri'],['t','Transparan, desain terlihat']],e.lt)}</label>${e.lt==='w'?wrn('Warna latar foto','lw',e.lw):''}<div class="kc">Latar terlihat kalau latar foto siswa sudah dihapus.</div>`:''}
  ${PISAH[pilih]?'<button id="ps">Pisahkan satu per satu</button>':''}`}`;
  if(!e.on)return ukur();
  qq('[data-k]').forEach(n=>n.oninput=()=>{const k=n.dataset.k,v=n.type==='checkbox'?n.checked:n.type==='range'||k==='rs'?+n.value:n.value,l0=e.w,t0=e.tbl;catat(pilih+k);e[k]=v;
   if(k==='w')e.x=bt(e.x+(l0-v)/2,0,Math.max(0,s.w-v),0);if(!f)e.y=bt(e.y,0,Math.max(0,s.h-e.w*tgi(pilih,e)),0);if(k==='isi')q(`[data-p="${pilih}"]`).textContent=v||NAMA[pilih];
   gambar();if(n.tagName==='SELECT'||k==='tbl'&&!t0!==!v)panel(),q(`[data-k="${k}"]`).focus({preventScroll:true})});
  qq('[data-d]').forEach(b=>b.onclick=()=>{const [x,y]=b.dataset.d.split(',').map(Number);catat('panah');geser(pilih,e.x+x,e.y+y);nilai()});q('#tg').onclick=()=>{catat();geser(pilih,(s.w-e.w)/2,e.y);nilai()};
  if(q('#ps'))q('#ps').onclick=()=>{catat();let y=e.y;const a=PISAH[pilih];e.on=false;a.forEach((i,n)=>{const t=L[i];if(i==='gbttd'){t.w=bt(e.f*6.4,8,s.w,16);Object.assign(t,{on:true,x:bt(e.x+(e.w-t.w)/2,0,s.w,0),y});y+=t.w/2;return}
    if(i==='terbit'&&!isianSekolah().terbit)return;Object.assign(t,{on:true,x:e.x,y,w:e.w,f:e.f,warna:e.warna,huruf:e.huruf,tebal:e.tebal,rata:e.rata});if(pilih==='nomor'){t.w=(e.w-1)/2;t.x=e.x+n*(t.w+1)}else y+=e.f*1.35});halAtur(sisi,a.find(i=>L[i].on))};ukur()};
 gambar();pilihIni(pilih);
 qq('[data-s]').forEach(b=>b.onclick=()=>halAtur(b.dataset.s));qq('[data-p]').forEach(b=>b.onclick=()=>pilihIni(b.dataset.p));
 qq('[data-on]').forEach(c=>c.onchange=()=>{catat();L[c.dataset.on].on=c.checked;gambar();pilihIni(c.dataset.on)});
 q('#pj').onchange=e=>{K.panjang=e.target.value;gambar()};q('#aw').onclick=()=>{catat();const A=letakAwal(s.w,s.h)[sisi];s[sisi]=rapiT({w:s.w,h:s.h,[sisi]:A})[sisi];halAtur(sisi,pilih)};
 q('#bl').onclick=()=>halPilih();q('#ug').onclick=halUnggah;q('#lj').onclick=e=>kerja(e.target,halPeriksa);
}
async function halPeriksa(){
 const s=K.sendiri,c=await P.contoh(),d=c.length?c:[{...CONTOH,ket:'Contoh'}];if(!akar.isConnected)return;
 akar.innerHTML=`<div class="br"><h2 class="ki">Langkah 3 dari 3: periksa hasilnya</h2><button id="bl">Batal</button><button id="lg">Atur letak lagi</button></div>${c.length?'<p>HADIR memilih siswa yang paling mudah bermasalah: nama terpanjang, nama terpendek, dan yang belum ada fotonya.</p>':''}<div class="kl2"><div style="flex:999 1 460px;display:flex;flex-wrap:wrap;gap:24px">${d.map((x,i)=>`<figure data-k="d">${muat('sendiri','d',x,s.w>s.h?300:220,350,K)}<figcaption>${esc(x.ket)}</figcaption></figure>`).join('')}<figure data-k="b">${muat('sendiri','b',d[0],s.w>s.h?300:220,350,K)}<figcaption>Sisi belakang</figcaption></figure></div><div class="kt2" style="flex:1 1 290px"><h2>Hasil pemeriksaan</h2><div id="hs" style="display:flex;flex-direction:column;gap:10px"></div><label>Nama template<input id="nt" maxlength="40" value="${esc(s.nama)}"></label><button class="u" id="sm">Simpan dan pakai</button><p>Kartu yang sudah dicetak tetap berlaku. Kalau kurang cocok, kembali ke bawaan pabrik kapan saja.</p></div></div>`;
 rapikan();
 const p=new Set();qq('figure[data-k]').forEach(f=>{const mk=q('.mk',f);periksa(s,{[f.dataset.k]:kotak(mk,mk.offsetWidth/s.w)}).forEach(x=>p.add(x))});
 const fatal=[...p].some(x=>/^QR/.test(x));q('#hs').innerHTML=(p.size?[...p].map(x=>`<div class="sr2">${x}</div>`).join(''):'<div class="pk">QR cukup besar dan tidak tertutup. Semua isi kartu muat.</div>')+(d.some(x=>!x.foto)&&c.length?'<div class="in">Ada siswa yang belum punya foto. Kartunya bisa dicetak belakangan.</div>':'');
 q('#sm').disabled=fatal;ukur();
 q('#bl').onclick=()=>halPilih();q('#lg').onclick=()=>halAtur('d');
 q('#sm').onclick=e=>kerja(e.target,async()=>{s.nama=q('#nt').value.trim().slice(0,40)||'Desain sekolah';const o={pakai:'sendiri',sendiri:JSON.stringify(s),latD:K.latD,latB:K.latB};await P.simpan(o);pasang(o);P.pesan('Template disimpan dan dipakai untuk kartu berikutnya.');halPilih('sendiri')});
}
Object.assign(window.HADIR,{
 pasangTemplate(o){pasang(o);return T.pakai},
 template(p){P=p;document.body.classList.remove('sekolah');document.body.classList.add('template');document.documentElement.style.setProperty('--n',NAVY);halPilih()},
 tutupTemplate(){document.body.classList.remove('template');akar.innerHTML=''}
});
new ResizeObserver(()=>ukur()).observe(akar);
})();
