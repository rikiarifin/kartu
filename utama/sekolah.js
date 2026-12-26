// Daftar sekolah pemakai HADIR. Sekolah pertama dipakai bila alamatnya tidak memuat ?s=kode
window.SKL=(()=>{
 const D={
  smpn3septim:{nama:'SMP Negeri 3 Sepatan Timur',api:'https://script.google.com/macros/s/AKfycbzHIf1peqRAMlKpdjsBsYDO7jU90L5f-c2iuLUpwQ_SZ9cienruW_7E3a37JjPAnZJF/exec',kartu:'https://rikiarifin.github.io/hadir/'}
 };
 const s=new URLSearchParams(location.search).get('s')||'',a=Object.keys(D)[0];
 if(!s||s===a)return D[a];
 return Object.prototype.hasOwnProperty.call(D,s)?{...D[s],lain:s+'.',kartu:D[a].kartu+'?s='+s}:{};
})();
