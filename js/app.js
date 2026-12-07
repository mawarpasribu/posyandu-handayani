const ROLE={admin:'Admin',kader:'Kader Posyandu',kepling:'Kepala Lingkungan',ortu:'Orang Tua'};
const IMUN=['Hepatitis B','BCG','Polio','DPT-HB-Hib','Campak'];
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const NOW=new Date(),YM=NOW.getFullYear()+'-'+String(NOW.getMonth()+1).padStart(2,'0'),TD=YM+'-'+String(NOW.getDate()).padStart(2,'0');
const TB={L:{t:[[0,49.9],[6,67.6],[12,75.7],[18,82.3],[24,87.8],[36,96.1],[48,103.3],[60,110]],b:[[0,3.3],[6,7.9],[12,9.6],[18,10.9],[24,12.2],[36,14.3],[48,16.3],[60,18.3]]},
P:{t:[[0,49.1],[6,65.7],[12,74],[18,80.7],[24,86.4],[36,95.1],[48,102.7],[60,109.4]],b:[[0,3.2],[6,7.3],[12,8.9],[18,10.2],[24,11.5],[36,13.9],[48,16.1],[60,18.2]]}};
function seed(){const u=(id,nama,un,role)=>({id,nama,un,pw:un+'123',role});
return{ibuHamil:12,
users:[u('u1','Admin Posyandu','admin','admin'),u('u2','Kader Handayani','kader','kader'),u('u3','Kepling Rengas Pulau','kepling','kepling'),u('u4','Siti Aminah','siti','ortu'),u('u5','Rina Marlina','rina','ortu'),u('u6','Budi Hartono','budi','ortu'),u('u7','Sari Wulandari','sari','ortu'),u('u8','Lestari Ningsih','lestari','ortu')],
balita:[
{id:'b1',nama:'Aisyah Putri',jk:'P',lahir:'2025-08-10',ortu:'u4',imun:['Hepatitis B','BCG','Polio','DPT-HB-Hib'],rw:[['2026-07',8.4,72],['2026-08',8.7,73],['2026-09',9,74],['2026-10',9.2,75]]},
{id:'b2',nama:'Rizky Pratama',jk:'L',lahir:'2025-01-15',ortu:'u5',imun:IMUN.slice(),rw:[['2026-06',9.3,80],['2026-07',9.5,81],['2026-08',9.7,82],['2026-09',9.9,83],['2026-10',10.1,84]]},
{id:'b3',nama:'Nayla Zahra',jk:'P',lahir:'2026-01-20',ortu:'u5',imun:['Hepatitis B','BCG'],rw:[['2026-08',5.8,66],['2026-09',5.9,67],['2026-10',6,68]]},
{id:'b4',nama:'Fahri Alamsyah',jk:'L',lahir:'2025-04-05',ortu:'u6',imun:['Hepatitis B','BCG','Polio'],rw:[['2026-08',10.6,74],['2026-09',10.8,75],['2026-10',11,76]]},
{id:'b5',nama:'Kenzie Saputra',jk:'L',lahir:'2025-05-12',ortu:'u7',imun:IMUN.slice(),rw:[['2026-06',9,74.5],['2026-07',9.2,75.5],['2026-08',9.4,76],['2026-09',9.6,77],['2026-10',9.8,77.5]]},
{id:'b6',nama:'Dewi Lestari',jk:'P',lahir:'2025-10-02',ortu:'u8',imun:['Hepatitis B','BCG','Polio','DPT-HB-Hib'],rw:[['2026-07',8.1,70],['2026-08',8.25,70.5],['2026-09',8.4,71],['2026-10',8.6,72]]}],
jadwal:[{id:'j1',tgl:'2026-11-28',judul:'Posyandu bulanan',tempat:'Rengas Pulau, Medan',jam:'09.00'},{id:'j2',tgl:'2026-12-19',judul:'Posyandu bulanan',tempat:'Rengas Pulau, Medan',jam:'09.00'},{id:'j3',tgl:'2027-01-16',judul:'Posyandu bulanan',tempat:'Rengas Pulau, Medan',jam:'09.00'}]}}
let DB;try{DB=JSON.parse(localStorage.getItem('posy-v1'))}catch(e){}if(!DB)DB=seed();
function norm(){DB.balita.forEach(b=>b.rw.forEach(r=>{if(r[0].length===7)r[0]+='-15'})); // data lama (per bulan) diubah jadi tanggal
DB.balita.forEach(b=>{b.rw.forEach(r=>{if(r[3]===undefined)r[3]=''});const used=new Set(b.rw.map(r=>r[3]).filter(Boolean)),mo=new Set(b.rw.filter(r=>r[3]).map(r=>r[0].slice(0,7)));
IMUN.filter(i=>b.imun.includes(i)&&!used.has(i)).forEach(i=>{const r=b.rw.slice().sort((x,y)=>x[0]<y[0]?-1:1).find(x=>!x[3]&&!mo.has(x[0].slice(0,7)));if(r){r[3]=i;mo.add(r[0].slice(0,7))}})}); // vaksin lama dihubungkan ke catatan agar tampil di kolom Imunisasi
}
norm();
const save=()=>{try{localStorage.setItem('posy-v1',JSON.stringify(DB))}catch(e){}};save();
let U=null,P='',Q='',LM='',CH='bb',SEL='',CT=null,FN=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const fd=d=>{const[y,m,t]=d.split('-');return +t+' '+BLN[m-1]+' '+y};
const fm=m=>BLN[+m.slice(5)-1]+' '+m.slice(0,4);
const isA=()=>U.role==='admin',canW=()=>U.role==='admin'||U.role==='kader';
const kids=()=>DB.balita.filter(b=>U.role!=='ortu'||b.ortu===U.id); // orang tua hanya melihat anaknya sendiri
const umur=l=>(NOW.getFullYear()-+l.slice(0,4))*12+NOW.getMonth()+1-+l.slice(5,7);
const last=b=>b.rw.slice().sort((a,c)=>a[0]<c[0]?-1:1).pop();
const itp=(t,m)=>{for(let i=1;i<t.length;i++)if(m<=t[i][0]){const[a,x]=t[i-1],[b,y]=t[i];return x+(y-x)*(m-a)/(b-a)}return t[t.length-1][1]};
function gz(b,r=last(b)){if(!r)return'Belum diukur';const m=umur(b.lahir),R=TB[b.jk],z=(r[2]-itp(R.t,m))/(2+m*.035);
return z<-2?'Stunting':r[1]>1.3*itp(R.b,m)?'Obesitas':r[1]<.78*itp(R.b,m)?'Gizi Kurang':'Gizi Baik'}
const chip=s=>`<span class="chip c-${s==='Gizi Baik'?'ok':s==='Gizi Kurang'?'wn':s==='Stunting'?'bd':s==='Obesitas'?'ob':'wn'}">${s}</span>`;
const months=()=>[...new Set(DB.balita.flatMap(b=>b.rw.map(r=>r[0].slice(0,7))))].sort();
const sd=d=>{const[y,m,t]=d.split('-');return +t+' '+BLN[m-1]};
const inM=(b,m)=>b.rw.filter(x=>x[0].slice(0,7)===m).sort((a,c)=>a[0]<c[0]?-1:1).pop();
const allM=()=>{const s=[...months(),YM].sort()[0].split('-').map(Number),e=NOW.getFullYear()+2,o=[];for(let y=s[0];y<=e;y++)for(let m=y===s[0]?s[1]:1;m<=12;m++)o.push(y+'-'+String(m).padStart(2,'0'));return o};
const nxt=()=>DB.jadwal.slice().sort((a,b)=>a.tgl<b.tgl?-1:1).filter(j=>j.tgl>=NOW.toISOString().slice(0,10));
function toast(t){const e=$('#toast');e.textContent=t;e.className='s';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2400)}
function line(v,l,u=''){if(!v.length)return'<p class="empty">Belum ada data.</p>';const W=320,H=150,p=28,mx=Math.max(...v),mn=Math.min(...v),r=mx-mn||1,x=i=>p+i*(W-2*p)/Math.max(v.length-1,1),y=a=>H-26-(a-mn)/r*(H-62);
return`<svg viewBox="0 0 ${W} ${H}" class="ch" role="img" aria-label="Grafik"><polyline fill="none" stroke="var(--pr)" stroke-width="2.5" stroke-linejoin="round" points="${v.map((a,i)=>x(i)+','+y(a)).join(' ')}"/>${v.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a)}" r="3.5" fill="var(--pr)"/><text x="${x(i)}" y="${y(a)-9}" text-anchor="middle">${a}${u}</text><text x="${x(i)}" y="${H-6}" text-anchor="middle">${l[i]}</text>`).join('')}</svg>`}
const stat=(n,l,c='')=>`<div class="stat ${c}"><b>${n}</b><span>${l}</span></div>`;
const jlist=(a,act)=>a.length?a.map(j=>{const[y,m,t]=j.tgl.split('-');return`<div class="jd"><div class="dt"><b>${+t}</b>${BLN[m-1]}</div><div><b>${esc(j.judul)}</b><br><small>${esc(j.tempat)}, pukul ${esc(j.jam)}</small></div>${act?`<div>${canW()?`<button class="btn sm ghost" onclick="fJadwal('${j.id}')">Edit</button> `:''}${isA()?`<button class="btn sm del" onclick="del('jadwal','${j.id}')">Hapus</button>`:''}</div>`:''}</div>`}).join(''):'<p class="empty">Belum ada jadwal kegiatan.</p>';

/* ===== modal ===== */
function form(t,f,v,ok){FN=ok;$('#m').innerHTML=`<div class="mb" onclick="if(event.target===this)closeM()"><form class="md" onsubmit="return sub(event)"><h2>${t}</h2>${f.map(x=>`<label class="${x.g||''}">${x.l}${x.t==='select'?`<select name="${x.k}">${x.o.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return`<option value="${esc(a)}" ${a==v[x.k]?'selected':''}>${esc(b)}</option>`}).join('')}</select>`:`<input name="${x.k}" type="${x.t||'text'}" value="${esc(v[x.k])}" ${x.s?`step="${x.s}"`:''} ${x.x||''} ${x.r===false?'':'required'} ${x.dl?`list="${x.dl}" autocomplete="off"`:''}>${x.dl?`<datalist id="${x.dl}">${x.o.map(o=>`<option value="${esc(o)}">`).join('')}</datalist>`:''}`}</label>`).join('')}<div class="row"><button type="button" class="btn ghost" onclick="closeM()">Batal</button><button class="btn">Simpan</button></div></form></div>`}
function sub(e){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(FN(d)!==false)closeM();return false}
const closeM=()=>$('#m').innerHTML='';
function ask(t,ok){FN=ok;$('#m').innerHTML=`<div class="mb"><div class="md"><h2>Konfirmasi</h2><p>${t}</p><div class="row"><button class="btn ghost" onclick="closeM()">Batal</button><button class="btn del" onclick="closeM();FN()">Ya, hapus</button></div></div></div>`}

/* ===== CRUD ===== */
const ortuOpts=()=>DB.users.filter(u=>u.role==='ortu').map(u=>[u.id,u.nama]);
function fBalita(id){if(!canW())return;const b=id&&DB.balita.find(x=>x.id===id),ot=DB.users.filter(u=>u.role==='ortu'); if(!ot.length)return toast('Belum ada akun orang tua. Tambahkan dulu di menu Akun.');
form(b?'Edit data balita':'Tambah balita',[{k:'nama',l:'Nama balita'},{k:'jk',l:'Jenis kelamin',t:'select',o:[['L','Laki-laki'],['P','Perempuan']]},{k:'lahir',l:'Tanggal lahir',t:'date'},{k:'ortu',l:'Orang tua',t:'select',o:[['','Pilih orang tua...'],...ot.map(u=>[u.id,u.nama])]}],b?{...b}:{jk:'L',ortu:''},d=>{
if(!ot.some(u=>u.id===d.ortu))return toast('Pilih orang tua dari daftar')||false;
b?Object.assign(b,d):DB.balita.push({id:uid('b'),...d,imun:[],rw:[]});save();toast(b?'Data balita diperbarui':'Balita ditambahkan');render()})}
function fJadwal(id){if(!canW())return;const j=id&&DB.jadwal.find(x=>x.id===id);
form(j?'Edit jadwal':'Tambah jadwal',[{k:'tgl',l:'Tanggal',t:'date'},{k:'judul',l:'Nama kegiatan'},{k:'tempat',l:'Tempat'},{k:'jam',l:'Jam'}],j||{judul:'Posyandu bulanan',tempat:'Rengas Pulau, Medan',jam:'09.00'},d=>{j?Object.assign(j,d):DB.jadwal.push({id:uid('j'),...d});save();toast(j?'Jadwal diperbarui':'Jadwal ditambahkan');render()})}
function fAkun(id){if(!canW())return;const a=id&&DB.users.find(x=>x.id===id);
if(a&&!isA()&&a.role!=='ortu')return;
form(a?'Edit akun':'Tambah akun',[{k:'nama',l:'Nama lengkap'},{k:'un',l:'Nama pengguna'},{k:'pw',l:'Kata sandi'},{k:'role',l:'Peran',t:'select',o:isA()?Object.entries(ROLE):[['ortu','Orang Tua']]},
{k:'anak',l:a?'Tambah anak (opsional)':'Nama anak',r:false,g:'ga'},{k:'ajk',l:'Jenis kelamin anak',t:'select',o:[['L','Laki-laki'],['P','Perempuan']],g:'ga'},{k:'alahir',l:'Tanggal lahir anak',t:'date',r:false,g:'ga',x:'min="2020-01-01" max="'+TD+'"'}],a||{role:'ortu'},d=>{
const{anak,ajk,alahir,...u}=d;
if(DB.users.some(x=>x.un===u.un&&x.id!==(a&&a.id)))return toast('Nama pengguna sudah dipakai')||false;
const k=u.role==='ortu'&&anak.trim();if(!a&&u.role==='ortu'&&!k)return toast('Isi nama anak')||false;if(k&&!alahir)return toast('Isi tanggal lahir anak')||false;
let oid;if(a){Object.assign(a,u);oid=a.id}else{oid=uid('u');DB.users.push({id:oid,...u})}
if(k)DB.balita.push({id:uid('b'),nama:anak.trim(),jk:ajk,lahir:alahir,ortu:oid,imun:[],rw:[]});
save();toast((a?'Akun diperbarui':'Akun ditambahkan')+(k?' dan data anak ditambahkan':''));render()});
const sel=document.querySelector('#m select[name=role]'),tg=()=>document.querySelectorAll('#m .ga').forEach(e=>e.style.display=sel.value==='ortu'?'':'none');sel.onchange=tg;tg()}
function resetData(){if(!isA())return;ask('Semua data (balita, catatan, jadwal, akun) akan diganti dengan data contoh terbaru. Lanjutkan?',()=>{DB=seed();norm();CT=null;SEL='';save();toast('Data contoh dipulihkan');render()})}
function editHamil(){form('Ubah jumlah ibu hamil',[{k:'n',l:'Jumlah sasaran ibu hamil',t:'number'}],{n:DB.ibuHamil},d=>{DB.ibuHamil=+d.n;save();render()})}
function del(k,id,r){if(!isA())return;ask('Data yang dihapus tidak bisa dikembalikan.',()=>{
if(k==='balita')DB.balita=DB.balita.filter(x=>x.id!==id);
if(k==='jadwal')DB.jadwal=DB.jadwal.filter(x=>x.id!==id);
if(k==='user'){if(id===U.id)return toast('Akun yang sedang dipakai tidak bisa dihapus');if(DB.balita.some(b=>b.ortu===id))return toast('Akun masih terhubung ke data balita');DB.users=DB.users.filter(x=>x.id!==id)}
if(k==='rw'){const b=DB.balita.find(x=>x.id===id),o=b.rw.find(x=>x[0]===r);if(o&&o[3])b.imun=b.imun.filter(i=>i!==o[3]);b.rw=b.rw.filter(x=>x[0]!==r)}
save();toast('Data dihapus');render()})}

/* ===== halaman ===== */
const PG={
dash(){const k=DB.balita,s=k.map(b=>gz(b)),c=n=>s.filter(x=>x===n).length,mm=months(),tr=mm.map(m=>k.filter(b=>b.rw.some(r=>r[0].slice(0,7)===m)).length);
const bar=(n,v,col)=>`<div class="bar"><span>${n}</span><i><u style="width:${k.length?v/k.length*100:0}%;background:${col}"></u></i><b>${v}</b></div>`;
return`<h1>Dashboard</h1><p class="sub">Ringkasan data Posyandu Handayani</p><div class="stats">${stat(k.length,'Total balita')}${stat(DB.ibuHamil,'Sasaran ibu hamil'+(canW()?' <button class="lnk" onclick="editHamil()">ubah</button>':''))}${stat(c('Gizi Baik'),'Gizi baik','ok')}${stat(c('Gizi Kurang')+c('Stunting')+c('Obesitas'),'Perlu perhatian','bad')}</div>
<div class="grid2"><div class="card"><h3>Status gizi balita</h3>${bar('Gizi baik',c('Gizi Baik'),'var(--ok)')}${bar('Gizi kurang',c('Gizi Kurang'),'var(--wn)')}${bar('Stunting',c('Stunting'),'var(--bd)')}${bar('Obesitas',c('Obesitas'),'#8a5cd6')}</div><div class="card"><h3>Tren kehadiran (anak)</h3>${line(tr,mm.map(m=>BLN[+m.slice(5)-1]))}</div></div>
<div class="card" style="margin-top:16px"><h3>Jadwal kegiatan terdekat</h3>${jlist(nxt().slice(0,2))}</div>`},
balita(){return`<h1>Data balita</h1><p class="sub">${canW()?'Daftar, ubah, dan cari data balita.':''}</p><div class="bar-t"><input type="search" placeholder="Cari nama balita" value="${esc(Q)}" oninput="Q=this.value;$('#tb').innerHTML=PG.rows()" aria-label="Cari"> ${canW()?'<button class="btn" onclick="fBalita()">Tambah balita</button>':''}</div><div class="card tw"><table><thead><tr><th>Nama</th><th>Usia</th><th>JK</th><th>Orang tua</th><th>Status gizi</th><th>Aksi</th></tr></thead><tbody id="tb">${PG.rows()}</tbody></table></div>`},
rows(){const a=kids().filter(b=>b.nama.toLowerCase().includes(Q.toLowerCase()));return a.length?a.map(b=>{const o=DB.users.find(u=>u.id===b.ortu);return`<tr><td><b>${esc(b.nama)}</b></td><td>${umur(b.lahir)} bln</td><td>${b.jk}</td><td>${esc(o?o.nama:'-')}</td><td>${chip(gz(b))}</td><td>${canW()?`<button class="btn sm ghost" onclick="fBalita('${b.id}')">Edit</button> `:''}${isA()?`<button class="btn sm del" onclick="del('balita','${b.id}')">Hapus</button>`:''}</td></tr>`}).join(''):'<tr><td colspan="6" class="empty">Balita tidak ditemukan.</td></tr>'},
catat(){const a=DB.balita;if(!SEL)SEL=a[0]&&a[0].id;const b=a.find(x=>x.id===SEL),ed=CT&&CT.orig,d=CT?CT.d:TD,mo=d.slice(0,7),r=b&&b.rw.find(x=>x[0]===d)||[0,'','',''],
w=ed&&CT.w!==undefined?CT.w:r[1],t=ed&&CT.t!==undefined?CT.t:r[2],im=ed&&CT.im!==undefined?CT.im:(r[3]||''),
bm=b&&b.rw.find(x=>x[0].slice(0,7)===mo&&x[0]!==d&&x[0]!==ed&&x[3]),pv=b?(b.rw.find(x=>x[0]===(ed||d))||[])[3]:'';
const rad=b?`<label class="${bm?'off':''}"><input type="radio" name="im" value="" ${!im||bm?'checked':''} ${bm?'disabled':''}> <span>Tidak ada</span></label>`+IMUN.map(i=>{const dn=b.imun.includes(i)&&i!==pv;return`<label class="${bm||dn?'off':''}"><input type="radio" name="im" value="${i}" ${i===im&&!bm&&!dn?'checked':''} ${bm||dn?'disabled':''}> <span>${i}${dn?' (sudah diberikan)':''}</span></label>`}).join(''):'';
const recs=a.flatMap(b=>b.rw.map(r=>({b,r}))).sort((x,y)=>x.r[0]<y.r[0]?1:-1).slice(0,8);
return`<h1>Pencatatan kegiatan</h1><p class="sub">Input penimbangan, pengukuran, dan imunisasi. Status gizi dihitung otomatis.</p>
${ed?`<div class="edit-b"><span>Mengedit catatan <b>${esc(b.nama)}</b> tanggal ${fd(ed)}</span><button class="btn sm ghost" onclick="CT=null;render()">Batal</button></div>`:''}
<div class="card"><div class="fr"><label>Balita<select id="cb" ${ed?'disabled':''} onchange="SEL=this.value;chDate()">${a.map(x=>`<option value="${x.id}" ${x.id===SEL?'selected':''}>${esc(x.nama)}</option>`).join('')}</select></label><label>Tanggal<input type="date" id="cd" value="${d}" min="2020-01-01" max="2100-12-31" onchange="chDate()"></label><label>Berat badan (kg)<input type="number" step="0.1" id="cw" value="${w}"></label><label>Tinggi badan (cm)<input type="number" step="0.1" id="ct" value="${t}"></label></div>
<h3>Imunisasi (pilih satu saja per bulan)</h3><div class="chk">${rad}</div>${bm?`<p class="note">Bulan ini sudah ada imunisasi: ${esc(bm[3])} (${fd(bm[0])}). Hanya boleh satu imunisasi per bulan.</p>`:''}<button class="btn" onclick="saveCatat()">${ed?'Simpan perubahan':'Simpan data'}</button></div>
<div class="card tw"><h3>Catatan terbaru</h3><table><thead><tr><th>Tanggal</th><th>Nama</th><th>BB</th><th>TB</th><th>Status</th><th>Imunisasi</th><th>Aksi</th></tr></thead><tbody>${recs.map(({b,r})=>`<tr><td>${fd(r[0])}</td><td>${esc(b.nama)}</td><td>${r[1]} kg</td><td>${r[2]} cm</td><td>${chip(gz(b,r))}</td><td>${r[3]?esc(r[3]):'-'}</td><td><button class="btn sm ghost" onclick="fRec('${b.id}','${r[0]}')">Edit</button> ${isA()?`<button class="btn sm del" onclick="del('rw','${b.id}','${r[0]}')">Hapus</button>`:''}</td></tr>`).join('')}</tbody></table></div>`},
jadwal(){return`<h1>Jadwal kegiatan</h1><p class="sub">Jadwal Posyandu Handayani.</p>${canW()?'<div class="bar-t"><span></span><button class="btn" onclick="fJadwal()">Tambah jadwal</button></div>':''}<div class="card">${jlist(DB.jadwal.slice().sort((a,b)=>a.tgl<b.tgl?-1:1),true)}</div>`},
laporan(){const mm=months();if(!LM)LM=mm[mm.length-1]||YM;const rw=DB.balita.map(b=>({b,r:inM(b,LM)})),h=rw.filter(x=>x.r);
return`<h1>Laporan bulanan</h1><p class="sub">Rekap kegiatan satu bulan untuk Puskesmas.</p><div class="bar-t"><select onchange="LM=this.value;render()" aria-label="Bulan">${allM().map(m=>`<option value="${m}" ${m===LM?'selected':''}>${fm(m)}</option>`).join('')}</select><button class="btn" onclick="exp()">Ekspor ke Excel</button></div>
<div class="stats" style="grid-template-columns:repeat(3,1fr)">${stat(DB.balita.length,'Total balita')}${stat(h.length,'Hadir','ok')}${stat(h.filter(x=>gz(x.b,x.r)!=='Gizi Baik').length,'Perlu perhatian','bad')}</div>
<div class="card tw"><table><thead><tr><th>No</th><th>Nama balita</th><th>Usia</th><th>Tanggal</th><th>BB (kg)</th><th>TB (cm)</th><th>Status gizi</th><th>Imunisasi bulan ini</th><th>Kelengkapan</th></tr></thead><tbody>${rw.map(({b,r},i)=>`<tr><td>${i+1}</td><td>${esc(b.nama)}</td><td>${umur(b.lahir)} bln</td><td>${r?fd(r[0]):'-'}</td><td>${r?r[1]:'-'}</td><td>${r?r[2]:'-'}</td><td>${r?chip(gz(b,r)):'<span class="chip c-wn">Tidak hadir</span>'}</td><td>${r&&r[3]?esc(r[3]):'-'}</td><td>${b.imun.length===IMUN.length?'Lengkap':'Belum lengkap'}</td></tr>`).join('')}</tbody></table></div>`},
akun(){const a=DB.users.filter(u=>isA()||u.role==='ortu');return`<h1>Akun pengguna</h1><p class="sub">${isA()?'Kelola semua akun dan peran.':'Kelola akun orang tua.'}</p><div class="bar-t"><span>${isA()?'<button class="btn sm ghost" onclick="resetData()">Reset ke data contoh</button>':''}</span><button class="btn" onclick="fAkun()">Tambah akun</button></div><div class="card tw"><table><thead><tr><th>Nama</th><th>Pengguna</th><th>Peran</th><th>Anak terdaftar</th><th>Aksi</th></tr></thead><tbody>${a.map(u=>`<tr><td><b>${esc(u.nama)}</b></td><td>${esc(u.un)}</td><td>${ROLE[u.role]}</td><td>${u.role==='ortu'?DB.balita.filter(b=>b.ortu===u.id).map(b=>esc(b.nama)).join(', ')||'-':'-'}</td><td><button class="btn sm ghost" onclick="fAkun('${u.id}')">Edit</button> ${isA()?`<button class="btn sm del" onclick="del('user','${u.id}')">Hapus</button>`:''}</td></tr>`).join('')}</tbody></table></div>`},
home(){const k=kids(),j=nxt()[0];return`<div class="hero"><h1>Halo, ${esc(U.nama.split(' ')[0])}</h1><p>Posyandu Handayani</p></div><div class="card"><h3>Anak Anda</h3>${k.length?k.map(b=>{const r=last(b);return`<div class="kid"><div><b>${esc(b.nama)}</b><br><small class="sub">Usia ${umur(b.lahir)} bulan${r?' | Terakhir ditimbang '+r[1]+' kg':''}</small></div>${chip(gz(b))}</div>`}).join(''):'<p class="empty">Belum ada anak yang terhubung ke akun ini. Hubungi kader.</p>'}</div><div class="card"><h3>Jadwal terdekat</h3>${j?jlist([j]):jlist([])}</div><button class="btn" onclick="go('riwayat')">Lihat riwayat tumbuh kembang</button>`},
riwayat(){const k=kids();if(!k.length)return'<h1>Riwayat anak</h1><p class="empty">Belum ada anak yang terhubung ke akun ini.</p>';if(!k.some(b=>b.id===SEL))SEL=k[0].id;const b=k.find(x=>x.id===SEL),rw=b.rw.slice().sort((x,y)=>x[0]<y[0]?-1:1),lb=rw.map(r=>sd(r[0]));
return`<h1>Riwayat ${esc(b.nama)}</h1><p class="sub">Usia ${umur(b.lahir)} bulan ${chip(gz(b))}</p>${k.length>1?`<div class="seg">${k.map(x=>`<button class="${x.id===SEL?'on':''}" onclick="SEL='${x.id}';render()">${esc(x.nama.split(' ')[0])}</button>`).join('')}</div><br>`:''}
<div class="seg">${[['bb','Berat'],['tb','Tinggi'],['im','Imunisasi']].map(([a,n])=>`<button class="${CH===a?'on':''}" onclick="CH='${a}';render()">${n}</button>`).join('')}</div>
<div class="card">${CH==='im'?IMUN.map(i=>`<div class="li"><span>${i}</span>${b.imun.includes(i)?'<span class="chip c-ok">Sudah'+((b.rw.find(x=>x[3]===i)||[])[0]?' | '+fd(b.rw.find(x=>x[3]===i)[0]):'')+'</span>':'<span class="chip c-wn">Belum</span>'}</div>`).join(''):`<h3>Grafik ${CH==='bb'?'berat badan (kg)':'tinggi badan (cm)'}</h3>${line(rw.map(r=>CH==='bb'?r[1]:r[2]),lb)}`}</div>
${CH!=='im'?`<div class="card"><h3>Penimbangan terakhir</h3>${rw.slice().reverse().map(r=>`<div class="li"><span>${fd(r[0])}${r[3]?' | '+esc(r[3]):''}</span><b>${r[1]} kg | ${r[2]} cm</b></div>`).join('')||'<p class="empty">Belum ada data.</p>'}</div>`:''}`}};
const NAV0=[['dash','Dashboard'],['balita','Balita'],['catat','Pencatatan'],['jadwal','Jadwal'],['laporan','Laporan'],['akun','Akun']];
const NAV={admin:NAV0,kader:NAV0,kepling:[['dash','Dashboard'],['laporan','Laporan'],['jadwal','Jadwal']],ortu:[['home','Beranda'],['riwayat','Riwayat Anak'],['jadwal','Jadwal']]};
const go=p=>{if(NAV[U.role].some(n=>n[0]===p)){P=p;Q='';render();scrollTo(0,0)}};
function chDate(){const o=CT&&CT.orig;CT={d:$('#cd').value||TD,orig:o};if(o)Object.assign(CT,{w:$('#cw').value,t:$('#ct').value,im:(document.querySelector('input[name=im]:checked')||{}).value||''});render()}
function imRad(b,ed,d,im){const bm=b.rw.find(x=>x[0].slice(0,7)===d.slice(0,7)&&x[0]!==d&&x[0]!==ed&&x[3]),pv=(b.rw.find(x=>x[0]===ed)||[])[3]||'';
return{h:`<label class="${bm?'off':''}"><input type="radio" name="im" value="" ${!im||bm?'checked':''} ${bm?'disabled':''}> <span>Tidak ada</span></label>`+IMUN.map(i=>{const dn=b.imun.includes(i)&&i!==pv;return`<label class="${bm||dn?'off':''}"><input type="radio" name="im" value="${i}" ${i===im&&!bm&&!dn?'checked':''} ${bm||dn?'disabled':''}> <span>${i}${dn?' (sudah diberikan)':''}</span></label>`}).join(''),
n:bm?`<p class="note">Bulan ini sudah ada imunisasi: ${esc(bm[3])} (${fd(bm[0])}). Hanya boleh satu imunisasi per bulan.</p>`:''}}
function commit(b,d,w,t,im,ed){if(!b||!d||!w||!t){toast('Lengkapi tanggal, berat, dan tinggi badan');return false}
if(ed&&ed!==d&&b.rw.some(x=>x[0]===d)){toast('Sudah ada catatan pada tanggal itu. Pilih tanggal lain');return false}
const pv=(b.rw.find(x=>x[0]===(ed||d))||[])[3]||'';
if(im){const o=b.rw.find(x=>x[0].slice(0,7)===d.slice(0,7)&&x[0]!==d&&x[0]!==ed&&x[3]);if(o){toast('Bulan ini sudah ada imunisasi ('+o[3]+'). Hanya boleh satu per bulan');return false}if(b.imun.includes(im)&&im!==pv){toast(im+' sudah pernah diberikan');return false}}
b.rw=b.rw.filter(x=>x[0]!==d&&x[0]!==ed);b.rw.push([d,w,t,im]);
if(pv&&pv!==im)b.imun=b.imun.filter(i=>i!==pv);if(im&&!b.imun.includes(im))b.imun.push(im);
save();toast('Data tersimpan. Status gizi: '+gz(b,[d,w,t]));return true}
function saveCatat(){if(!canW())return;const b=DB.balita.find(x=>x.id===$('#cb').value),d=$('#cd').value,w=+$('#cw').value,t=+$('#ct').value,im=(document.querySelector('input[name=im]:checked')||{}).value||'';
if(commit(b,d,w,t,im,null)){CT=null;SEL=b.id;render()}}
/* ===== edit catatan (pop up) ===== */
function fRec(id,d0){if(!canW())return;const b=DB.balita.find(x=>x.id===id),r=b&&b.rw.find(x=>x[0]===d0);if(!r)return;const o=imRad(b,d0,d0,r[3]||'');
$('#m').innerHTML=`<div class="mb" onclick="if(event.target===this)closeM()"><form class="md" onsubmit="return subRec(event,'${b.id}','${d0}')"><h2>Edit catatan</h2><p class="sub" style="margin:-6px 0 14px">Ubah data penimbangan lalu klik Simpan perubahan.</p>
<label>Balita<input value="${esc(b.nama)}" disabled></label>
<label>Tanggal<input type="date" name="d" value="${d0}" min="2020-01-01" max="2100-12-31" required onchange="recIm('${b.id}','${d0}')"></label>
<label>Berat badan (kg)<input type="number" step="0.1" name="w" value="${r[1]}" required></label>
<label>Tinggi badan (cm)<input type="number" step="0.1" name="t" value="${r[2]}" required></label>
<h3 style="margin:4px 0 8px">Imunisasi (pilih satu saja per bulan)</h3><div class="chk" id="rim">${o.h}</div><div id="rnote">${o.n}</div>
<div class="row"><button type="button" class="btn ghost" onclick="closeM()">Batal</button><button class="btn">Simpan perubahan</button></div></form></div>`}
function recIm(id,ed){const b=DB.balita.find(x=>x.id===id),f=$('#m form'),cur=(f.querySelector('input[name=im]:checked')||{}).value||'',o=imRad(b,ed,f.elements.d.value||ed,cur);$('#rim').innerHTML=o.h;$('#rnote').innerHTML=o.n}
function subRec(e,id,ed){e.preventDefault();const f=e.target.elements,b=DB.balita.find(x=>x.id===id),im=(e.target.querySelector('input[name=im]:checked')||{}).value||'';
if(commit(b,f.d.value,+f.w.value,+f.t.value,im,ed)){closeM();render()}return false}
function exp(){const mm=LM,rows=[['No','Nama balita','Usia (bln)','Tanggal','BB (kg)','TB (cm)','Status gizi','Imunisasi bulan ini','Kelengkapan imunisasi']];
DB.balita.forEach((b,i)=>{const r=inM(b,mm);rows.push([i+1,b.nama,umur(b.lahir),r?r[0]:'',r?r[1]:'',r?r[2]:'',r?gz(b,r):'Tidak hadir',r&&r[3]?r[3]:'',b.imun.length===IMUN.length?'Lengkap':'Belum lengkap'])});
try{const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(';')).join('\n')],{type:'text/csv'})),a=document.createElement('a');a.href=u;a.download='laporan-posyandu-'+mm+'.csv';a.click();toast('Laporan diunduh')}catch(e){toast('Unduhan tidak tersedia di tampilan ini')}}

/* ===== shell ===== */
function render(){if(!U){$('#root').innerHTML=`<div id="login"><form class="lg" onsubmit="return doLogin(event)"><div class="logo">P</div><h2 style="text-align:center;margin-bottom:4px">Posyandu Handayani</h2><p class="sub" style="text-align:center">Selamat datang, silakan masuk</p><label>Nama pengguna<input id="un" autocomplete="username" required></label><label>Kata sandi<input id="pw" type="password" autocomplete="current-password" required></label><p class="err" id="err"></p><button class="btn" style="width:100%">Masuk</button></form></div>`;return}
$('#root').innerHTML=`<div class="app"><nav class="side"><div class="brand"><div class="logo">P</div>Posyandu Handayani</div>${NAV[U.role].map(([k,n])=>`<button class="${P===k?'on':''}" onclick="go('${k}')">${n}</button>`).join('')}</nav><main><div class="top"><span><b>${esc(U.nama)}</b> | ${ROLE[U.role]}</span><button class="btn sm ghost" onclick="U=null;P='';render()">Keluar</button></div>${PG[P]()}</main></div>`}
function doLogin(e){e.preventDefault();const u=DB.users.find(x=>x.un===$('#un').value.trim()&&x.pw===$('#pw').value);if(!u){$('#err').textContent='Nama pengguna atau kata sandi salah.';return false}U=u;SEL='';P=NAV[u.role][0][0];render();return false}
render();
