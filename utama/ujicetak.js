// Lembar uji cetak bolak-balik: tanda silang di depan, skala milimeter di belakang. Dipakai menu Kartu.
window.UJICETAK=(()=>{
const KN='hadir.geser',nilai=()=>{let g={};try{g=JSON.parse(localStorage.getItem(KN))||{}}catch(e){}const n=v=>Math.max(-10,Math.min(10,Math.round((+v||0)*2)/2));return{x:n(g.x),y:n(g.y)}};
const simpan=(x,y)=>{try{localStorage.setItem(KN,JSON.stringify({x,y}))}catch(e){}return nilai()};
const L=(x1,y1,x2,y2,w=.2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${w}"/>`,T=(x,y,t,s=3.4,b)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle"${b?' font-weight="700"':''}>${t}</text>`;
const titik=[[30,45],[180,45],[105,148.5],[30,252],[180,252]];
// skala: garis tiap 1 mm sampai 10 mm ke empat arah, angka tiap 2 mm (tengah saja)
const skala=(x,y,angka)=>{let o=L(x-11,y,x+11,y)+L(x,y-11,x,y+11);for(let i=-10;i<=10;i++){if(!i)continue;const p=i%5?1:2;o+=L(x+i,y-p,x+i,y+p,.15)+L(x-p,y+i,x+p,y+i,.15);if(angka&&!(i%5))o+=T(x+i,y+5.2,(i>0?'+':'−')+Math.abs(i),2.6)+T(x+15.5,y+i+.9,(i>0?'+':'−')+Math.abs(i),2.6)}return o};
function html(g){
 const hal=(isi,kls)=>`<svg class="${kls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 296.5" width="210mm" height="296.5mm" font-family="Arial,sans-serif">${isi}</svg>`;
 const depan=titik.map(([x,y])=>L(x-14,y,x+14,y,.5)+L(x,y-14,x,y+14,.5)).join('')+T(105,20,'LEMBAR UJI, SISI DEPAN',5,1)+T(105,27,'Cetak bolak-balik, balik di sisi panjang, skala 100%, margin None.')+
  L(55,95,155,95,.4)+L(55,92,55,98,.4)+L(155,92,155,98,.4)+T(105,90,'Garis ini harus tepat 10 cm')+`<rect x="62.2" y="190" width="85.6" height="54" fill="none" stroke="#000" stroke-width=".3"/>`+T(105,215,'Ukuran satu kartu: 8,56 x 5,4 cm')+T(105,221,'Tempelkan kartu ATM di sini untuk mencocokkan');
 const belakang=`<g transform="translate(${g.x} ${g.y})">${titik.map(([x,y],i)=>skala(x,y,i===2)).join('')}</g>`+T(105,20,'LEMBAR UJI, SISI BELAKANG',5,1)+T(105,27,'Lihat sisi ini sambil diterawang ke lampu.')+T(105,182,'Lihat garis tebal dari sisi depan yang tembus di sini.')+T(105,188,'Baca letaknya di angka ini, lalu isikan di HADIR.')+T(105,194,'+ ke kanan dan ke bawah, − ke kiri dan ke atas')+T(105,208,`Geseran yang sedang dipakai: kanan/kiri ${String(g.x).replace('.',',')} mm, atas/bawah ${String(g.y).replace('.',',')} mm`,3);
 return`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Lembar uji cetak HADIR</title><style>@page{size:210mm 297mm;margin:0}body{margin:0}svg{display:block}.d{break-after:page}</style></head><body>${hal(depan,'d')}${hal(belakang,'')}</body></html>`;
}
async function cetak(){
 const l=$('#ctkr');if(l)l.remove();const f=document.createElement('iframe');f.id='ctkr';f.title='Lembar uji cetak';f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';
 await new Promise(ok=>{f.onload=ok;f.srcdoc=html(nilai());document.body.append(f)});f.contentWindow.focus();f.contentWindow.print();
}
// g = hasil bacaan di lembar uji, ditambahkan ke geseran yang sedang dipakai
function buka(ubah){
 const a=nilai(),k=v=>String(v).replace('.',','),d=jendela(`<h2>Depan dan belakang tidak pas?</h2><p>1. Cetak lembar uji dengan printer yang dipakai untuk kartu.</p><p>2. Terawang sisi belakang ke lampu. Baca di angka berapa garis tebal dari sisi depan terlihat di skala tengah.</p><div class="ak" style="justify-content:flex-start"><button type="button" class="b" id="ujc">Cetak lembar uji</button></div><p>3. Isikan angkanya:</p><div class="kb">${f('Kanan (+) atau kiri (−), mm',inp('x','','type="number" min="-10" max="10" step="0.5" placeholder="0"'))}${f('Bawah (+) atau atas (−), mm',inp('y','','type="number" min="-10" max="10" step="0.5" placeholder="0"'))}</div><p class="ab">Geseran sekarang: kanan/kiri ${k(a.x)} mm, atas/bawah ${k(a.y)} mm. Disimpan di perangkat ini dan hanya menggeser sisi belakang susunan bolak-balik.</p><div class="ak">${a.x||a.y?'<button type="button" class="b mr" id="ujn">Kembalikan ke 0</button>':''}<button type="button" class="b" data-tutup>Tutup</button><button class="b u">Simpan</button></div>`);
 $('#ujc',d).onclick=()=>cetak();const jadi=(x,y)=>{const g=simpan(x,y);d.close();ubah(g);pesan(`Sisi belakang digeser: kanan/kiri ${k(g.x)} mm, atas/bawah ${k(g.y)} mm.`)};
 if($('#ujn',d))$('#ujn',d).onclick=()=>jadi(0,0);
 $('form',d).onsubmit=e=>{e.preventDefault();const v=new FormData(e.target);jadi(a.x+(+v.get('x')||0),a.y+(+v.get('y')||0))};
}
return{nilai,html,cetak,buka};
})();
