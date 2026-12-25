{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const SZIN=['#c2261b','#1f5fbf','#a8480a','#7a2e8f','#0b6e6e','#a61e5b','#3f51a3','#7b5a00','#5a3fb0','#8a3b2a','#14698c','#6d4c57'];
const TIP={E:'előadás',G:'gyakorlat',L:'labor',P:'projektóra'};
const KULCS='sze-orarend-v1', MAX=13;
let A, db=30, mult=[], valt=[], valtI=0, szuro='mind', magv=1, idozito;

/* ---------- állapot ---------- */
let idk=0;
function orak(kod){
  const t=TARGY[kod],r=[],uj=(ty,h)=>r.push({id:'b'+(++idk),kod,t:ty,h,d:null,s:null,n:'',lock:false,kell:ty!=='E'||EA_KELL.has(kod),ops:[]});
  if(t.e>3){uj('E',2);uj('E',t.e-2)}else if(t.e)uj('E',t.e);
  if(t.g>3){uj('G',2);uj('G',t.g-2)}else if(t.g)uj('G',t.g);
  if(t.l)uj('L',t.l); if(t.p)uj('P',t.p); return r;
}
function sablonAllapot(){
  return{targyak:[...SABLON.targyak],blokk:SABLON.targyak.flatMap(orak),kesz:[...SABLON.kesz],
    kiv:{napok:[...SABLON.napok],tol:0,ig:MAX,cel:'nap',bejar:false,atfed:false,ebed:true,foglalt:[]}};
}
/* Kívülről (link, fájl, tároló) jövő adat: csak ismert kódot és értelmes számot enged át */
function tisztit(x){
  const u=sablonAllapot(); if(!x||typeof x!=='object')return u;
  const sz=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d, k=x.kiv||{};
  u.targyak=[...new Set((x.targyak||[]).filter(c=>Object.hasOwn(TARGY,c)))];
  u.kesz=[...new Set((x.kesz||[]).filter(c=>Object.hasOwn(TARGY,c)))];
  u.blokk=(x.blokk||[]).filter(b=>b&&u.targyak.includes(b.kod)&&TIP[b.t]).slice(0,120).map(b=>{
    const h=sz(b.h,1,6,2),d=sz(b.d,0,4,null),s=sz(b.s,0,MAX-h,null);
    return{id:'b'+(++idk),kod:b.kod,t:b.t,h,d:s===null?null:d,s:d===null?null:s,n:String(b.n||'').slice(0,12),lock:!!b.lock&&d!==null&&s!==null,kell:!!b.kell,
      ops:(b.ops||[]).filter(o=>o&&sz(o.d,0,4,null)!==null&&sz(o.s,0,MAX-h,null)!==null).slice(0,40).map(o=>({d:o.d,s:o.s,n:String(o.n||'').slice(0,12)}))};});
  for(const c of u.targyak)if(!u.blokk.some(b=>b.kod===c))u.blokk.push(...orak(c));
  u.kiv={napok:[0,1,2,3,4].map(i=>'bnx'.includes((k.napok||[])[i]||'?')?k.napok[i]:'b'),tol:sz(k.tol,0,MAX-1,0),ig:sz(k.ig,1,MAX,MAX),cel:k.cel==='rovid'?'rovid':'nap',
    bejar:!!k.bejar,atfed:!!k.atfed,ebed:!!k.ebed,foglalt:(k.foglalt||[]).filter(f=>/^[0-4]-(\d|1[0-2])$/.test(f))};
  return u;
}
const b64={be:s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
  ki:s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))};
const tomor=()=>JSON.stringify({...A,blokk:A.blokk.map(({id,...b})=>b)});
function ment(){try{localStorage.setItem(KULCS,tomor())}catch{}}
function lepes(){mult.push(tomor());if(mult.length>60)mult.shift()}
function modosit(f,{ujravalt=true}={}){lepes();f();if(ujravalt)valt=[];ment();rajzol()}
function szol(s){($('ablak').open?$('ablak'):document.body).append($('uzenet'));$('uzenet').textContent=s;$('uzenet').classList.add('lat');clearTimeout(idozito);idozito=setTimeout(()=>$('uzenet').classList.remove('lat'),2600)}

/* ---------- előfeltétel ---------- */
function eloJo(t){
  if(!t.elo)return true; const k=new Set(A.kesz);
  return t.elo.split(' VAGY ').some(r=>r.split(' ÉS ').every(c=>k.has(c.trim())));
}
const eloSzov=t=>t.elo.replace(/[A-Z]{4,5}_[A-ZÁÉ]{4}\d{3}/g,c=>TARGY[c]?.nev||c).replace(/ ÉS /g,' és ').replace(/ VAGY /g,' vagy ');
const szin=kod=>SZIN[Math.max(0,A.targyak.indexOf(kod))%SZIN.length];

/* ---------- összerakás ---------- */
function rak(){
  if(!A.blokk.length){szol('Előbb válassz tárgyat');return}
  lepes(); valt=MO.rakd(A.blokk,A.kiv,{mag:magv++}); valtI=0; alkalmaz(0); ment(); rajzol();
}
function alkalmaz(i){valtI=i;valt[i].hely.forEach(([d,s,n],j)=>{const b=A.blokk[j];b.d=d;b.s=s;b.n=n||(b.lock?b.n:'')})}

/* ---------- rajzolás ---------- */
function oraHtml(b){
  const t=TARGY[b.kod],m=MO.muszaj(b,A.kiv),ido=b.d==null?'':`${ORAK[b.s][0]}–${ORAK[b.s+b.h-1][1]}`;
  const utk=b.d!=null&&A.blokk.some(x=>x!==b&&MO.atfedes(b,x)&&!MO.szabadE(b,x,A.kiv));
  return`<button type="button" class="ora${b.h===1?' egy':''}${m?'':' opc'}${utk?' utk':''}${b.lock?' lock':''}" data-id="${b.id}" style="--c:${szin(b.kod)}" aria-label="${esc(t.nev)}, ${TIP[b.t]}${b.d==null?'':', '+NAPOK[b.d]+' '+ido}${b.lock?', rögzítve':''}${utk?', ütközik':''}"><span class="nev">${esc(t.nev)}</span><span class="rov">${esc(t.rov)}</span><small>${{E:'ea.',G:'gyak.',L:'labor',P:'projekt'}[b.t]}${b.n?' '+esc(b.n):''}</small></button>`;
}
function rajzolRacs(){
  const k=A.kiv,st=MO.stat(A.blokk,k); let h='<div class="fej"></div>';
  NAPOK.forEach((n,d)=>{const v=A.blokk.some(b=>b.d===d);h+=`<div class="fej" style="grid-column:${d+2};grid-row:1"><span class="hosszu">${n}</span><span class="rovid">${['H','K','Sze','Cs','P'][d]}</span><small class="hosszu">${st.nap[d]?'bejárós':v?'nem kell bejönni':'szabad'}</small></div>`});
  for(let s=0;s<MAX;s++){
    h+=`<div class="ido" style="grid-column:1;grid-row:${s+2}">${ORAK[s][0]}</div>`;
    for(let d=0;d<5;d++){const f=k.foglalt.includes(d+'-'+s);
      h+=`<button type="button" class="cella${f?' fogl':''}${k.napok[d]==='x'||s<k.tol||s>=k.ig?' tilt':''}" data-c="${d}-${s}" style="grid-column:${d+2};grid-row:${s+2}" tabindex="-1" aria-label="${NAPOK[d]} ${ORAK[s][0]}${f?', foglalt':''}"></button>`}
  }
  $('racs').innerHTML=h;
  /* egymásra eső órák egymás mellé kerülnek */
  for(const b of A.blokk.filter(b=>b.d!=null).sort((a,b)=>a.s-b.s||b.h-a.h)){
    const w=document.createElement('template');w.innerHTML=oraHtml(b);const e=w.content.firstChild;
    e.style.gridColumn=b.d+2;e.style.gridRow=`${b.s+2}/span ${b.h}`;
    const cs=A.blokk.filter(x=>x.d===b.d&&(x===b||MO.atfedes(b,x)));
    if(cs.length>1){const i=cs.indexOf(b),p=100/cs.length;e.style.width=`calc(${p}% - 3px)`;e.style.marginLeft=`calc(${p*i}% + 1px)`}
    $('racs').append(e);
  }
  const nincs=A.blokk.filter(b=>b.d==null);$('talca').hidden=!nincs.length;
  $('talca').innerHTML='<p>Még nincs helyük, húzd be őket, vagy nyomd meg a „Rakd össze" gombot:</p>'+nincs.map(oraHtml).join('');
  const T=A.targyak.map(c=>TARGY[c]),kr=T.reduce((a,t)=>a+t.kr,0),v=T.filter(t=>t.sz==='V'),mg=v.filter(t=>t.meg).length;
  $('stat').innerHTML=[[kr,'kredit'],[st.napok,'bejárós nap'],[st.ora,'kötelező óra'],[st.lyuk,'lyukasóra'],[v.length-mg+(mg?'+'+mg:''),mg?'vizsga + megajánlható':'vizsga']].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')+(st.utk?`<div class="baj"><b>${st.utk}</b>ütközés</div>`:'')+(st.serul?`<div class="baj"><b>${st.serul}</b>rossz helyen</div>`:'');
  $('valt').innerHTML=valt.length?valt.map((x,i)=>{const y=A.blokk.map((b,j)=>({...b,d:x.hely[j][0],s:x.hely[j][1]})),q=MO.stat(y,k);return`<button type="button" data-v="${i}" aria-pressed="${i===valtI}">${i+1}. változat: ${q.nap.map((n,d)=>n?['H','K','Sze','Cs','P'][d]:'').filter(Boolean).join(', ')||'nincs bejárás'}</button>`}).join('')+'<button type="button" data-v="uj">Újabbak</button>':'';
  const f=[];
  const el=T.filter(t=>!eloJo(t)); if(el.length)f.push(`<b>Hiányzó előfeltétel:</b> ${el.map(t=>esc(t.nev)).join(', ')}.`);
  const nt=T.filter(t=>!t.tavasz); if(nt.length)f.push(`<b>Tavasszal nem indul:</b> ${nt.map(t=>esc(t.nev)).join(', ')}.`);
  const no=T.filter(t=>!A.blokk.some(b=>b.kod===t.kod)); if(no.length)f.push(`Nincs heti órája: ${no.map(t=>esc(t.nev)).join(', ')}.`);
  const terv=A.blokk.filter(b=>!b.ops.length&&!b.lock).length; if(terv)f.push(`${terv} óra időpontja még csak terv. Ha kijön a hivatalos órarend, koppints az órára, és írd be a csoportokat.`);
  $('figy').innerHTML=f.join(' ');
}
function rajzolKiv(){
  const k=A.kiv;
  $('napok').innerHTML=NAPOK.map((n,d)=>`<div class="napsor"><span>${n}</span><div role="group" aria-label="${n}">${[['b','Bármi'],['n','Nem kötelező'],['x','Szabad']].map(([v,s])=>`<button type="button" data-nap="${d}" data-m="${v}" aria-pressed="${k.napok[d]===v}">${s}</button>`).join('')}</div></div>`).join('');
  $('tol').innerHTML=ORAK.map((o,i)=>`<option value="${i}">${o[0]}</option>`).join('');$('tol').value=k.tol;
  $('ig').innerHTML=ORAK.map((o,i)=>`<option value="${i+1}">${o[1]}</option>`).join('');$('ig').value=k.ig;
  $('celnap').checked=k.cel==='nap';$('celrovid').checked=k.cel!=='nap';for(const i of['bejar','atfed','ebed'])$(i).checked=k[i];
}
function rajzolLista(){
  const q=$('keres').value.trim().toLocaleLowerCase('hu'),tav=$('csaktav').checked,fel=$('csakfel').checked;
  $('szurok').innerHTML=[['mind','Mind'],['val',`Választottak (${A.targyak.length})`],...Object.entries(CSOPORT)].map(([v,n])=>`<button type="button" data-sz="${v}" aria-pressed="${szuro===v}">${n}</button>`).join('');
  const l=Object.values(TARGY).filter(t=>(szuro==='mind'||(szuro==='val'?A.targyak.includes(t.kod):t.cs===szuro))&&(!q||(t.nev+' '+t.kod+' '+t.rov).toLocaleLowerCase('hu').includes(q))&&(!tav||t.tavasz)&&(!fel||eloJo(t)));
  /* elöl, ami most felvehető; hátul, ami már megvan */
  const rang=t=>A.targyak.includes(t.kod)?0:A.kesz.includes(t.kod)?3:t.tavasz&&eloJo(t)?1:2;l.sort((a,b)=>rang(a)-rang(b));
  const SZ={V:'vizsga',F:'évközi jegy',B:'beszámoló',A:'aláírás'};
  $('targyak').innerHTML=l.slice(0,db).map(t=>{const be=A.targyak.includes(t.kod),kesz=A.kesz.includes(t.kod),o=[t.e&&t.e+' ea.',t.g&&t.g+' gyak.',t.l&&t.l+' labor',t.p&&t.p+' projekt'].filter(Boolean).join(' + ')||'nincs heti óra';
    return`<div class="t${be?' be':''}"><strong>${esc(t.nev)}</strong><button type="button" data-t="${t.kod}" aria-label="${esc(t.nev)} ${be?'kivétele':'hozzáadása'}">${be?'Kiveszem':'Felveszem'}</button><p>${t.kr} kredit, ${o}, ${SZ[t.sz]}${t.meg?` (megajánlott: ${esc(t.meg)})`:''}${t.f?`, ${t.f}. félév`:''}${t.tavasz?'':', most nem indul'}</p><p>${!eloJo(t)?`<span class="elo">Kell hozzá: ${esc(eloSzov(t))}</span> `:''}<button type="button" class="kesz" data-k="${t.kod}" aria-label="${esc(t.nev)}: ${kesz?'mégsem teljesítettem':'már teljesítettem'}">${kesz?'Teljesítve, visszavonom':'Már teljesítettem'}</button></p></div>`}).join('')||'<p class="ures">Nincs ilyen tárgy. Próbálj rövidebb szót, vagy vedd ki a szűrőket.</p>';
  if(l.length>db)$('targyak').insertAdjacentHTML('beforeend',`<button type="button" class="tobbi" data-tobb="1">Még ${l.length-db} tárgy</button>`);
}
function rajzol(){rajzolKiv();rajzolRacs();const y=$('targyak').scrollTop;rajzolLista();$('targyak').scrollTop=y;$('vissza').disabled=!mult.length}

/* ---------- húzás ---------- */
let H=null;
const cellaAt=(x,y)=>{const e=document.elementsFromPoint(x,y).find(e=>e.classList?.contains('cella'));return e&&e.dataset.c.split('-').map(Number)};
document.addEventListener('pointerdown',e=>{
  const o=e.target.closest('.ora'); if(!o||e.button)return;
  const b=A.blokk.find(b=>b.id===o.dataset.id),r=o.getBoundingClientRect();
  H={b,o,x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,r,megy:false,id:e.pointerId};
});
document.addEventListener('pointermove',e=>{
  if(!H||e.pointerId!==H.id)return;
  if(!H.megy){
    if(Math.hypot(e.clientX-H.x,e.clientY-H.y)<6)return;
    H.megy=true;H.sz=H.o.cloneNode(true);H.sz.removeAttribute('data-id');H.sz.classList.add('szellem');Object.assign(H.sz.style,{width:H.r.width+'px',height:H.r.height+'px',margin:0});document.body.append(H.sz);H.o.classList.add('huz');
    for(const o of H.b.ops)for(let i=0;i<H.b.h;i++)$('racs').querySelector(`[data-c="${o.d}-${o.s+i}"]`)?.classList.add('op');
  }
  H.sz.style.left=e.clientX-H.dx+'px';H.sz.style.top=e.clientY-H.dy+'px';
  document.querySelectorAll('.cel').forEach(c=>c.classList.remove('cel'));
  const c=cellaAt(e.clientX,e.clientY-H.dy+12)||cellaAt(e.clientX,e.clientY);H.c=null;
  if(c){const s=Math.min(c[1],MAX-H.b.h);H.c=[c[0],s];for(let i=0;i<H.b.h;i++)$('racs').querySelector(`[data-c="${c[0]}-${s+i}"]`)?.classList.add('cel')}
});
function huzVege(e,dob){
  if(!H||e.pointerId!==H.id)return; const h=H;H=null; h.sz?.remove();
  if(!h.megy){return}
  huzott=true;setTimeout(()=>huzott=false,60);
  if(dob&&h.c){
    const[d,s]=h.c;if(h.b.d===d&&h.b.s===s){rajzol();return}
    const o=h.b.ops.find(o=>o.d===d&&o.s===s);
    if(h.b.ops.length&&!o)szol('Ebben az időpontban nincs csoport, de tervnek odatettem');
    modosit(()=>{h.b.d=d;h.b.s=s;h.b.n=o?o.n:'';h.b.lock=true});
  }else rajzol();
}
let huzott=false;
document.addEventListener('pointerup',e=>huzVege(e,true));document.addEventListener('pointercancel',e=>huzVege(e,false));

/* ---------- óra ablaka ---------- */
const NAPRE=[['hétfő','hetfo','h'],['kedd','k'],['szerda','sze'],['csütörtök','csutortok','cs'],['péntek','pentek','p']];
function csoportSor(sor,h){
  const l=sor.toLocaleLowerCase('hu'),i=l.match(/(\d{1,2})[:.](\d{2})/);if(!i)return null;
  const szavak=l.slice(0,i.index).split(/[^a-záéíóöőúüű0-9_\-/]+/).filter(Boolean);
  let d=-1,hol=-1;szavak.forEach((w,j)=>NAPRE.forEach((n,k)=>{if(n.includes(w)){d=k;hol=j}}));if(d<0)return null;
  const p=+i[1]*60+ +i[2],s=ORAK.findIndex(o=>{const[a,b]=o[0].split(':');return Math.abs(+a*60+ +b-p)<=12});
  if(s<0||s+h>MAX)return null;
  return{d,s,n:(szavak.filter((_,j)=>j!==hol)[0]||'').slice(0,12)};
}
function oraAblak(b){
  const t=TARGY[b.kod],nap=v=>'<option value="">nincs</option>'+NAPOK.map((n,i)=>`<option value="${i}"${v===i?' selected':''}>${n}</option>`).join('');
  $('ablakbelso').innerHTML=`<h2 id="ablakcim">${esc(t.nev)}</h2><p>${TIP[b.t][0].toUpperCase()+TIP[b.t].slice(1)}, ${b.kod}, ${t.kr} kredit${t.meg?`. Megajánlott jegy: ${esc(t.meg)}`:''}</p>
  <div class="harom"><label for="o_d">Nap<select id="o_d">${nap(b.d)}</select></label><label for="o_s">Kezdés<select id="o_s">${ORAK.map((o,i)=>`<option value="${i}"${b.s===i?' selected':''}>${o[0]}</option>`).join('')}</select></label><label for="o_h">Tanórák<select id="o_h">${[1,2,3,4,5,6].map(i=>`<option${b.h===i?' selected':''}>${i}</option>`).join('')}</select></label></div>
  <label class="pipa"><input type="checkbox" id="o_l"${b.lock?' checked':''}> Rögzítem ide, a rendező ne mozgassa</label>
  <label class="pipa"><input type="checkbox" id="o_k"${b.kell?' checked':''}> Kötelező bemenni</label>${b.t==='E'&&EA_KELL.has(b.kod)?'<p class="sugo">A tematika szerint az előadáson való részvétel az aláírás feltétele.</p>':''}
  <div><h3>Valódi csoportok</h3><p class="sugo">Soronként egy: csoport, nap, kezdés. Ha itt van valami, a rendező csak ezekből választ.</p><textarea id="o_c" aria-label="Valódi csoportok" placeholder="22 hétfő 10:20&#10;23 szerda 14:00">${b.ops.map(o=>`${esc(o.n)} ${NAPOK[o.d].toLowerCase()} ${ORAK[o.s][0]}`).join('\n')}</textarea></div>
  <div class="sor"><button type="button" class="fo" id="o_ok">Mentem</button><button type="button" id="o_ket"${b.h<2?' disabled':''}>Kettévágom</button><button type="button" id="o_ki">Tárgy kivétele</button><button value="x">Mégse</button></div>`;
  $('ablak').showModal();
  $('o_ok').onclick=()=>{
    const h=+$('o_h').value,sorok=$('o_c').value.split('\n').filter(x=>x.trim()),ops=sorok.map(x=>csoportSor(x,h)),rossz=ops.findIndex(x=>!x);
    if(rossz>=0){szol(`Nem értem ezt a sort: „${sorok[rossz].slice(0,30)}". Így írd: 22 hétfő 10:20`);return}
    $('ablak').close();modosit(()=>{const d=$('o_d').value;b.h=h;b.d=d===''?null:+d;b.s=d===''?null:Math.min(+$('o_s').value,MAX-h);b.lock=$('o_l').checked&&b.d!=null;b.kell=$('o_k').checked;b.ops=ops;b.n=ops.find(o=>o.d===b.d&&o.s===b.s)?.n||''});
  };
  $('o_ket').onclick=()=>{$('ablak').close();modosit(()=>{const a=Math.ceil(b.h/2),m=b.h-a,uj={...b,id:'b'+(++idk),h:m,s:b.s==null?null:b.s+a,ops:[],n:''};b.h=a;b.ops=[];b.n='';A.blokk.splice(A.blokk.indexOf(b)+1,0,uj)})};
  $('o_ki').onclick=()=>{$('ablak').close();kiBe(b.kod)};
}
function kiBe(kod){
  const t=TARGY[kod];
  modosit(()=>{if(A.targyak.includes(kod)){A.targyak=A.targyak.filter(c=>c!==kod);A.blokk=A.blokk.filter(b=>b.kod!==kod)}else{A.targyak.push(kod);A.blokk.push(...orak(kod))}});
  szol(A.targyak.includes(kod)?`${t.nev} felvéve a tervbe`:`${t.nev} kivéve`);
}

/* ---------- export ---------- */
function ics(){
  const[e,h,n]=FELEV.eleje.split('-').map(Number),z=x=>String(x).padStart(2,'0'),f=(d,o)=>{const x=new Date(e,h-1,n+d),[a,b]=o.split(':');return`${x.getFullYear()}${z(x.getMonth()+1)}${z(x.getDate())}T${z(a)}${b}00`};
  const ev=s=>s.replace(/([,;\\])/g,'\\$1'),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SZE orarendtervezo//HU','CALSCALE:GREGORIAN','BEGIN:VTIMEZONE','TZID:Europe/Budapest','BEGIN:STANDARD','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','END:STANDARD','BEGIN:DAYLIGHT','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','END:DAYLIGHT','END:VTIMEZONE'];
  A.blokk.filter(b=>b.d!=null).forEach((b,i)=>L.push('BEGIN:VEVENT',`UID:${b.kod}-${b.t}-${i}@orarend-tervezo`,'DTSTAMP:20261225T200000Z',`DTSTART;TZID=Europe/Budapest:${f(b.d,ORAK[b.s][0])}`,`DTEND;TZID=Europe/Budapest:${f(b.d,ORAK[b.s+b.h-1][1])}`,`RRULE:FREQ=WEEKLY;UNTIL=${FELEV.vege.replace(/-/g,'')}T215959Z`,`SUMMARY:${ev(TARGY[b.kod].nev)} (${TIP[b.t]})`,`DESCRIPTION:${b.kod}${b.n?'\\, csoport: '+ev(b.n):''}${b.ops.length?'':'\\, tervezett időpont'}`,'END:VEVENT'));
  /* 75 bájtnál hosszabb sorok tördelése az RFC 5545 szerint */
  const te=new TextEncoder();return[...L,'END:VCALENDAR'].map(s=>{let r='',sor='';for(const c of s){if(te.encode(sor+c).length>73){r+=sor+'\r\n ';sor=''}sor+=c}return r+sor}).join('\r\n')+'\r\n';
}
function letolt(nev,szov,tip){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([szov],{type:tip}));a.download=nev;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function masol(s,ok){try{await navigator.clipboard.writeText(s);szol(ok)}catch{$('ablakbelso').innerHTML=`<h2 id="ablakcim">Másold ki innen</h2><textarea aria-label="Másolható szöveg" readonly>${esc(s)}</textarea><button value="x">Bezárom</button>`;if(!$('ablak').open)$('ablak').showModal();$('ablakbelso').querySelector('textarea').select()}}
function exportAblak(){
  $('ablakbelso').innerHTML=`<h2 id="ablakcim">Mentés és export</h2><p>A terved ebben a böngészőben magától mentődik.</p><p class="sugo">A Neptun Órarendtervezőjébe nem lehet fájlt importálni. A lista a tárgykódokkal és csoportokkal segít, hogy gyorsan megtaláld és hozzáadd őket.</p>
  <button type="button" id="x_lista">Neptun-lista másolása</button><button type="button" id="x_ics">Naptárfájl letöltése (.ics)</button><button type="button" id="x_nyom">Nyomtatás vagy PDF</button><button type="button" id="x_json">Terv mentése fájlba</button><button type="button" id="x_be">Terv betöltése fájlból</button><input type="file" id="x_f" accept=".json,application/json" hidden><button type="button" id="x_ures">Mindent törlök, üres lappal kezdem</button><button value="x">Bezárom</button>`;
  $('ablak').showModal();
  $('x_lista').onclick=()=>{$('ablak').close();masol(A.targyak.map(c=>`${c}\t${TARGY[c].nev}\t${TARGY[c].kr} kr`+A.blokk.filter(b=>b.kod===c&&b.d!=null).map(b=>`\n\t${TIP[b.t]}${b.n?' '+b.n:''}: ${NAPOK[b.d]} ${ORAK[b.s][0]}–${ORAK[b.s+b.h-1][1]}${b.ops.length?'':' (terv)'}`).join('')).join('\n'),'Neptun-lista a vágólapon')};
  $('x_ics').onclick=()=>letolt('orarend.ics',ics(),'text/calendar');
  $('x_nyom').onclick=()=>{$('ablak').close();window.print()};
  $('x_json').onclick=()=>letolt('orarend-terv.json',tomor(),'application/json');
  $('x_be').onclick=()=>$('x_f').click();
  $('x_f').onchange=async e=>{try{const u=tisztit(JSON.parse(await e.target.files[0].text()));$('ablak').close();modosit(()=>A=u);szol('Terv betöltve')}catch{szol('Ez nem egy mentett terv')}};
  $('x_ures').onclick=()=>{$('ablak').close();modosit(()=>{A.targyak=[];A.blokk=[];A.kiv.foglalt=[]});szol('Üres lap. A Visszavonás visszahozza az előzőt')};
}

/* ---------- események ---------- */
document.addEventListener('click',e=>{
  const o=e.target.closest('.ora'); if(o&&o.dataset.id){if(!huzott)oraAblak(A.blokk.find(b=>b.id===o.dataset.id));return}
  const g=e.target.closest('button'); if(!g||huzott)return; const D=g.dataset;
  if(D.c)modosit(()=>{const f=A.kiv.foglalt,i=f.indexOf(D.c);i<0?f.push(D.c):f.splice(i,1)});
  else if(D.nap){modosit(()=>A.kiv.napok[+D.nap]=D.m);document.querySelector(`[data-nap="${D.nap}"][data-m="${D.m}"]`).focus()}
  else if(D.t){const y=D.t;kiBe(y);document.querySelector(`[data-t="${y}"]`)?.focus({preventScroll:true})}
  else if(D.k)modosit(()=>{const i=A.kesz.indexOf(D.k);i<0?A.kesz.push(D.k):A.kesz.splice(i,1)},{ujravalt:false});
  else if(D.sz){szuro=D.sz;db=30;rajzolLista();$('targyak').scrollTop=0;document.querySelector(`[data-sz="${D.sz}"]`).focus()}
  else if(D.tobb){const y=$('targyak').scrollTop;db=999;rajzolLista();$('targyak').scrollTop=y}
  else if(D.v==='uj')rak(); else if(D.v){lepes();alkalmaz(+D.v);ment();rajzol()}
});
$('rakd').onclick=rak;
$('tol').onchange=e=>modosit(()=>{A.kiv.tol=+e.target.value;if(A.kiv.ig<=A.kiv.tol)A.kiv.ig=MAX});
$('ig').onchange=e=>modosit(()=>{A.kiv.ig=+e.target.value;if(A.kiv.tol>=A.kiv.ig)A.kiv.tol=0});
for(const i of['celnap','celrovid'])$(i).onchange=e=>modosit(()=>A.kiv.cel=e.target.value);
for(const i of['bejar','atfed','ebed'])$(i).onchange=e=>modosit(()=>A.kiv[i]=e.target.checked);
for(const i of['keres','csaktav','csakfel'])$(i).oninput=rajzolLista;
const visszavon=()=>{if(!mult.length)return;A=tisztit(JSON.parse(mult.pop()));valt=[];ment();rajzol()};
$('vissza').onclick=visszavon;
$('sablon').onclick=()=>{lepes();A=sablonAllapot();magv=1;valt=MO.rakd(A.blokk,A.kiv,{mag:magv++});alkalmaz(0);ment();rajzol();szol(`Sablon betöltve: ${SABLON.nev}`)};
$('megoszt').onclick=()=>masol(location.href.split('#')[0]+'#t='+b64.be(tomor()),'Link a vágólapon, bárki megnyithatja a tervedet');
$('tobb').onclick=exportAblak;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!$('ablak').open){e.preventDefault();visszavon()}});

/* ---------- indulás: link > mentett terv > sablon ---------- */
function linkbol(){const m=location.hash.match(/^#t=([\w-]+)$/);if(!m)return null;try{return tisztit(JSON.parse(b64.ki(m[1])))}catch{szol('Ez a link hibás, a saját terved töltöttem be');return null}finally{history.replaceState(null,'',location.pathname+location.search)}}
let regi=null;try{regi=localStorage.getItem(KULCS)}catch{}
let kapott=linkbol();
if(kapott){if(regi)mult.push(regi);A=kapott;ment();szol(regi?'Megosztott terv. A Visszavonás visszahozza a sajátodat':'Megosztott terv betöltve')}
else{try{A=regi?tisztit(JSON.parse(regi)):null}catch{A=null}if(!A){A=sablonAllapot();valt=MO.rakd(A.blokk,A.kiv,{mag:magv++});alkalmaz(0)}}
rajzol();
window.addEventListener('hashchange',()=>{const x=linkbol();if(x)modosit(()=>A=x)});
}
