{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const HUE=[32,232,150,88,300,196,2,264,62,174,335,118], ROV=['H','K','Sze','Cs','P'];
const TIP={E:'előadás',G:'gyakorlat',L:'labor',P:'projektóra'}, TR={E:'Előadás',G:'Gyakorlat',L:'Labor',P:'Projekt'}, TK={E:'ea.',G:'gyak.',L:'labor',P:'proj.'};
const MOD={b:['Lehet óra','Bármilyen óra kerülhet ide'],n:['Csak kihagyható','Olyan óra, amire nem kell bemenned'],x:['Szabad nap','Semmilyen óra ne legyen ekkor']};
const KULCS='sze-orarend-v1', MAX=13, IK={plusz:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',pipa:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',bal:'<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',jobb:'<svg viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg>'};
const lassu=matchMedia('(prefers-reduced-motion:reduce)');
let A, mult=[], valt=[], valtI=0, szuro='mind', magv=1, db=40, idk=0, idozito;

/* ---------- állapot ---------- */
/* a tárgy tavalyi csoportjai a rendezőnek; i: a heti hányadik óra */
const tavOps=(kod,ty,i,h)=>(KURZUS[kod]?.[ty]?.tavaly||[]).filter(c=>c.h[i]&&c.h[i][1]+h<=MAX).map(c=>({d:c.h[i][0],s:c.h[i][1],n:c.n}));
const csoport=(b,n=b.n)=>b.tav?KURZUS[b.kod]?.[b.t]?.tavaly.find(c=>c.n===n):null;
const testver=b=>A.blokk.find(x=>x!==b&&x.kod===b.kod&&x.t===b.t&&x.ops.length);
/* áttesz egy órát; ha a csoportnak heti két órája van, a másik is megy vele */
function tesz(b,d,s,lock){const o=b.ops.find(o=>o.d===d&&o.s===s);b.d=d;b.s=s;b.n=o?o.n:'';if(lock)b.lock=true;
  const p=o&&testver(b),q=p?.ops.find(x=>x.n===o.n);if(q){p.d=q.d;p.s=q.s;p.n=q.n;if(lock)p.lock=true}}
function orak(kod){
  const t=TARGY[kod],r=[],uj=(ty,h)=>{const ops=tavOps(kod,ty,r.filter(b=>b.t===ty).length,h);r.push({id:'b'+(++idk),kod,t:ty,h,d:null,s:null,n:'',lock:false,kell:null,tem:temKell(kod,ty),ops,tav:ops.length>0})};
  if(t.e>3){uj('E',2);uj('E',t.e-2)}else if(t.e)uj('E',t.e);
  if(t.g>3){uj('G',2);uj('G',t.g-2)}else if(t.g)uj('G',t.g);
  if(t.l)uj('L',t.l); if(t.p)uj('P',t.p); return r;
}
function sablonAllapot(){
  return{v:3,targyak:[...SABLON.targyak],blokk:SABLON.targyak.flatMap(orak),kesz:[...SABLON.kesz],
    kiv:{napok:[...SABLON.napok],tol:0,ig:MAX,cel:'nap',jar:'gyak',atfed:false,ebed:true,foglalt:[]}};
}
/* Kívülről (link, fájl, tároló) jövő adat: csak ismert kódot és értelmes számot enged át */
function tisztit(x){
  const u=sablonAllapot(),volt=new Set(),azon=i=>{if(!/^b\d{1,6}$/.test(i)||volt.has(i))i='b'+(++idk);else idk=Math.max(idk,+i.slice(1));volt.add(i);return i}; if(!x||typeof x!=='object')return u;
  const sz=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d, k=x.kiv||{};
  u.targyak=[...new Set((x.targyak||[]).filter(c=>Object.hasOwn(TARGY,c)))];
  u.kesz=[...new Set((x.kesz||[]).filter(c=>Object.hasOwn(TARGY,c)))];
  u.blokk=(x.blokk||[]).filter(b=>b&&u.targyak.includes(b.kod)&&TIP[b.t]).slice(0,120).map(b=>{
    const h=sz(b.h,1,6,2),d=sz(b.d,0,4,null),s=sz(b.s,0,MAX-h,null);
    return{id:azon(b.id),kod:b.kod,t:b.t,h,d:s===null?null:d,s:d===null?null:s,n:String(b.n||'').slice(0,12),lock:!!b.lock&&d!==null&&s!==null,kell:x.v>=3&&typeof b.kell==='boolean'?b.kell:null,tem:temKell(b.kod,b.t),
      ops:(b.ops||[]).filter(o=>o&&sz(o.d,0,4,null)!==null&&sz(o.s,0,MAX-h,null)!==null).slice(0,40).map(o=>({d:o.d,s:o.s,n:String(o.n||'').slice(0,12)})),tav:!!b.tav};});
  /* a tavalyi időpontok előtti mentések megkapják a csoportokat, a helyükön hagyva az órákat */
  if(!(x.v>=2))for(const c of u.targyak)for(const ty in TIP)u.blokk.filter(b=>b.kod===c&&b.t===ty).forEach((b,i)=>{if(b.ops.length||b.lock)return;b.ops=tavOps(c,ty,i,b.h);b.tav=b.ops.length>0;b.n=b.ops.find(o=>o.d===b.d&&o.s===b.s)?.n||''});
  for(const c of u.targyak)if(!u.blokk.some(b=>b.kod===c))u.blokk.push(...orak(c));
  u.kiv={napok:[0,1,2,3,4].map(i=>'bnx'.includes((k.napok||[])[i]||'?')?k.napok[i]:'b'),tol:sz(k.tol,0,MAX-1,0),ig:sz(k.ig,1,MAX,MAX),cel:k.cel==='rovid'?'rovid':'nap',
    jar:['min','gyak','mind'].includes(k.jar)?k.jar:k.bejar?'mind':'gyak',atfed:!!k.atfed,ebed:!!k.ebed,foglalt:(k.foglalt||[]).filter(f=>/^[0-4]-(\d|1[0-2])$/.test(f))};
  return u;
}
const b64={be:s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
  ki:s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))};
const tomor=()=>JSON.stringify(A);
function ment(){try{localStorage.setItem(KULCS,tomor())}catch{}}
function lepes(){mult.push(tomor());if(mult.length>60)mult.shift()}
function modosit(f,{ujravalt=true}={}){lepes();f();if(ujravalt)valt=[];ment();rajzol()}
function szol(s){const nyitott=[...document.querySelectorAll('dialog[open]')].pop();(nyitott||document.body).append($('uzenet'));$('uzenet').textContent=s;requestAnimationFrame(()=>$('uzenet').classList.add('lat'));clearTimeout(idozito);idozito=setTimeout(()=>$('uzenet').classList.remove('lat'),2600)}
function eloJo(t){
  if(!t.elo)return true; const k=new Set(A.kesz);
  return t.elo.split(' VAGY ').some(r=>r.split(' ÉS ').every(c=>k.has(c.trim())));
}
const eloSzov=t=>t.elo.replace(/[A-Z]{4,5}_[A-ZÁÉ]{4}\d{3}/g,c=>TARGY[c]?.nev||c).replace(/ ÉS /g,' és ').replace(/ VAGY /g,' vagy ');
const hue=kod=>HUE[Math.max(0,A.targyak.indexOf(kod))%HUE.length];
/* lágy elválasztójelek a hosszú összetett szavakba */
const szet=s=>esc(s).replace(/(vállalat|szoftver|projekt|adatbázis|rendszer|mikro|elektro|gazdaság|változás|termelés|alkalmazás|technoló|kommuniká|informati|optimali|virtuali|programo|modelle|kombinato|valószínűség)(?=\p{L}{3})/giu,'$1\u00AD');

/* ---------- összerakás ---------- */
function alkalmaz(i){valtI=i;valt[i].hely.forEach(([d,s,n],j)=>{const b=A.blokk[j];b.d=d;b.s=s;b.n=n||(b.lock?b.n:'')})}
/* a kért beállítás szerinti legjobb mellé más szempontú megoldásokat is ad: kevesebb nap, rövidebb napok */
function valtozatok(){
  const jel=v=>A.blokk.map((b,i)=>MO.muszaj(b,A.kiv)?b.kod+b.t+v.hely[i].slice(0,2):'').filter(Boolean).sort().join(),lat=new Set(),ki=[],m=magv++;
  for(const mas of[{},{cel:'nap',ebed:false},{cel:'rovid',ebed:false}])for(const v of MO.rakd(A.blokk,{...A.kiv,...mas},{mag:m,futas:mas.cel?4:7,db:mas.cel?1:2})){
    const st=MO.stat(A.blokk.map((b,i)=>({...b,d:v.hely[i][0],s:v.hely[i][1]})),A.kiv);const cim=st.napok+oraSzov(bentPerc(A.blokk.map((b,i)=>({...b,d:v.hely[i][0],s:v.hely[i][1]}))));if(lat.has(jel(v))||lat.has(cim)||(ki.length&&st.utk+st.serul>ki[0].st.utk+ki[0].st.serul))continue;lat.add(jel(v));lat.add(cim);ki.push({...v,st,perc:bentPerc(A.blokk.map((b,i)=>({...b,d:v.hely[i][0],s:v.hely[i][1]})))})}
  return ki;
}
const perc=o=>{const[a,b]=o.split(':');return+a*60+ +b};
/* naponta az első és az utolsó olyan óra, amire be kell menni */
const bentNap=bl=>[0,1,2,3,4].map(d=>{const x=bl.filter(b=>b.d===d&&MO.muszaj(b,A.kiv));return x.length?[Math.min(...x.map(b=>b.s)),Math.max(...x.map(b=>b.s+b.h))]:null});
const bentPerc=bl=>bentNap(bl).reduce((a,x)=>a+(x?perc(ORAK[x[1]-1][1])-perc(ORAK[x[0]][0]):0),0);
function rak(){
  if(!A.blokk.length){szol('Előbb adj hozzá tárgyakat');return}
  lepes();valt=valtozatok();alkalmaz(0);ment();rajzol();
  const st=MO.stat(A.blokk,A.kiv);if(st.utk||st.serul)szol('Minden kívánság nem fért bele, a pirosat nézd meg');
}
function valtas(i){lepes();alkalmaz(i);ment();rajzol()}

/* ---------- naptár: az elemek megmaradnak, és átúsznak az új helyükre ---------- */
const EV=new Map();
function evFrissit(b,sor,db2,idx){
  let e=EV.get(b.id),uj=!e;const t=TARGY[b.kod],m=MO.muszaj(b,A.kiv),ido=b.d==null?'':ORAK[b.s][0];
  if(uj){e=document.createElement('button');e.type='button';e.dataset.id=b.id;EV.set(b.id,e)}
  const utk=b.d!=null&&A.blokk.some(x=>x!==b&&MO.atfedes(b,x)&&!MO.szabadE(b,x,A.kiv));
  e.className='ev'+(b.h===1?' egy':'')+(m?'':' opc')+(utk?' utk':'')+(b.lock?' lock':'');e.dataset.kod=b.kod;
  e.setAttribute('aria-label',`${t.nev}, ${TIP[b.t]}${b.d==null?', nincs helye':`, ${NAPOK[b.d]} ${ido}–${ORAK[b.s+b.h-1][1]}`}${m?'':', kihagyható'}${b.lock?', rögzítve':''}${utk?', ütközik':''}`);
  e.innerHTML=`<b class="h">${szet(t.nev)}</b><b class="r">${esc(t.rov)}</b><small>${b.d==null?TK[b.t]:`<span class="h">${ido}–${ORAK[b.s+b.h-1][1]} <br>${TIP[b.t]}</span><span class="r">${TK[b.t]}</span>`}${b.n&&!b.tav?' '+esc(b.n):''}</small>`;
  e.style.cssText=`--hue:${hue(b.kod)};--sor:${b.h>2?4:b.h>1?2:1};`+(b.d==null?'':`left:calc(${b.d*20}% + var(--g)*${b.d*.2} + (20% - var(--g)*.8)*${idx/db2} + 3px);width:calc((20% - var(--g)*.8)/${db2} - 6px);top:calc(${b.s/MAX*100}% + 2px);height:calc(${b.h/MAX*100}% - 4px)`);
  return[e,uj];
}
function rajzolNaptar(){
  const k=A.kiv,racs=$('racs'),regi=new Map();
  for(const[id,e]of EV)if(e.isConnected)regi.set(id,e.getBoundingClientRect());
  racs.querySelectorAll('.oszl,.fogl,.ki,.cel').forEach(x=>x.remove());
  const hol=d=>`left:calc(${d*20}% + var(--g)*${d*.2})`;let h='';for(let d=0;d<5;d++)h+=`<div class="oszl${k.napok[d]==='x'?' x':''}" style="${hol(d)}">${k.napok[d]==='x'&&!A.blokk.some(b=>b.d===d)?'<span>Szabad</span>':''}</div>`;
  if(k.tol)h+=`<div class="ki" style="left:0;width:100%;top:0;height:${k.tol/MAX*100}%"></div>`;
  if(k.ig<MAX)h+=`<div class="ki" style="left:0;width:100%;top:${k.ig/MAX*100}%;bottom:0"></div>`;
  for(const f of k.foglalt){const[d,s]=f.split('-');h+=`<div class="fogl" style="${hol(d)};top:${s/MAX*100}%;height:${100/MAX}%"></div>`}
  racs.insertAdjacentHTML('afterbegin',h);
  const el=new Set(A.blokk.map(b=>b.id));
  for(const[id,e]of EV)if(!el.has(id)){EV.delete(id);if(lassu.matches||!e.isConnected)e.remove();else{e.style.pointerEvents='none';e.animate([{opacity:1},{opacity:0,transform:'scale(.95)'}],{duration:180,fill:'forwards'}).onfinish=()=>e.remove()}}
  const talca=[];let n=0;
  for(const b of A.blokk){
    const cs=b.d==null?[b]:A.blokk.filter(x=>x.d===b.d&&(x===b||MO.atfedes(b,x)));
    const[e,uj]=evFrissit(b,0,cs.length,cs.indexOf(b));
    if(b.d==null){talca.push(e);continue}
    const kivul=e.parentNode!==racs;if(kivul)racs.append(e);
    if(lassu.matches)continue;
    const r=regi.get(b.id);
    if(r){const q=e.getBoundingClientRect(),x=r.left-q.left,y=r.top-q.top;if(Math.abs(x)+Math.abs(y)>1)e.animate([{transform:`translate(${x}px,${y}px)`,zIndex:4},{transform:'none',zIndex:4}],{duration:460,delay:Math.min(n++*12,160),easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}
    else e.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:300,delay:Math.min(n++*14,220),easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});
  }
  $('talca').hidden=!talca.length;$('talca').replaceChildren(...talca.length?['Nincs még helyük:',...talca]:[]);
}
const oraSzov=p=>{const f=Math.round(p/30)/2;return Number.isInteger(f)?f+' óra':Math.floor(f)?Math.floor(f)+' és fél óra':'fél óra'};
const felsorol=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' és '+l.at(-1);
function rajzolFej(){
  const k=A.kiv,st=MO.stat(A.blokk,k),bn=bentNap(A.blokk),T=A.targyak.map(c=>TARGY[c]),vz=T.filter(t=>t.sz==='V'),mg=vz.filter(t=>t.meg).length,ures=NAPOK.filter((_,d)=>!A.blokk.some(b=>b.d===d)).map(n=>n.toLowerCase());
  $('fejek').innerHTML=NAPOK.map((n,d)=>{const van=A.blokk.some(b=>b.d===d),x=bn[d],al=x?`<span class="h">${ORAK[x[0]][0]}–${ORAK[x[1]-1][1]}</span><span class="r">${ORAK[x[0]][0]}</span>`:van?'<span class="h">nem kell bemenned</span>':'<span class="h">nincs órád</span>';
    return`<button type="button" class="nap${x?' bent':''}" data-nap="${d}" aria-haspopup="menu" aria-label="${n}, beállítás: ${MOD[k.napok[d]][0]}"><b><span class="h">${n}</span><span class="r">${ROV[d]}</span></b><small>${al}</small></button>`}).join('');
  $('mondat').textContent=st.napok?`Heti ${st.napok} nap, ${oraSzov(bentPerc(A.blokk))} bent`:A.blokk.length?'Egyik napra sem kell bemenned':'Még nincs tárgyad';
  $('alcim').innerHTML=T.length?`${T.reduce((a,t)=>a+t.kr,0)} kredit, ${T.length} tárgy, ${vz.length-mg} vizsga${mg?` és ${mg} megajánlható jegy`:''}.${ures.length&&ures.length<5?` ${felsorol(ures).replace(/^./,c=>c.toUpperCase())} teljesen üres.`:''}`+(st.utk?` <b>${st.utk} ütközés.</b>`:'')+(st.serul?` <b>${st.serul} óra rossz helyen van.</b>`:''):'Adj hozzá tárgyakat, vagy töltsd be a sablont a menüből.';
  $('valt').innerHTML=valt.length>1?valt.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===valtI}"><b>${x.st.napok} nap</b> ${oraSzov(x.perc)}</button>`).join(''):'';
}
const SZINT=[[3,'Elsőként vedd fel'],[2,'Siess vele'],[1,'Ráér'],[0,'Nincs létszámadat']];
const sorrend=()=>A.targyak.map(c=>TARGY[c]).sort((a,b)=>{const x=surgos(a.kod),y=surgos(b.kod);return y.szint-x.szint||x.kicsi-y.kicsi});
const nevek=l=>l.map(t=>esc(t.nev)).join(', ').replace(/\.?$/,'.');
const JAR={min:'Csak azokra az órákra, ahol a tematika előírja a jelenlétet. Az oktató az első órán ettől eltérőt is mondhat.',gyak:'Minden gyakorlatra, és azokra az előadásokra, ahol a tematika előírja a jelenlétet.',mind:'Minden órára, előadásra is.'};
function rajzolOldal(){
  const k=A.kiv,T=A.targyak.map(c=>TARGY[c]);
  $('valasztott').innerHTML=T.map(t=>`<button type="button" class="chip" data-tk="${t.kod}" style="--hue:${hue(t.kod)}"><i></i>${esc(t.nev)}<small>${t.kr}</small></button>`).join('')+`<button type="button" class="chip uj" data-uj="1">${IK.plusz}Tárgy hozzáadása</button>`;
  for(const i of['tol','ig'])$(i).innerHTML=ORAK.map((o,j)=>`<option value="${i==='tol'?j:j+1}">${o[i==='tol'?0:1]}</option>`).join('');
  $('tol').value=k.tol;$('ig').value=k.ig;for(const i of['atfed','ebed'])$(i).checked=k[i];$('jarsugo').textContent=JAR[k.jar];
  document.querySelectorAll('[data-cel]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cel===k.cel));document.querySelectorAll('[data-jar]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.jar===k.jar));
  const f=[],el=T.filter(t=>!eloJo(t)),vk=T.filter(t=>VIZSGAK.has(t.kod)),rossz=A.blokk.filter(b=>b.d!=null&&b.ops.length&&!b.ops.some(o=>o.d===b.d&&o.s===b.s)),nt=T.filter(t=>!t.tavasz),no=T.filter(t=>!A.blokk.some(b=>b.kod===t.kod));
  if(el.length)f.push(`<b>Hiányzó előfeltétel:</b> ${nevek(el)}`);
  if(nt.length)f.push(`<b>Tavasszal nem indul:</b> ${nevek(nt)}`);
  if(vk.length)f.push(`<b>Tavasszal csak vizsgakurzusa van, órája nincs:</b> ${nevek(vk)}`);
  if(rossz.length)f.push(`<b>${rossz.length} óra olyankor van, amikor nincs csoport.</b> A Rendezd el gomb a valódi időpontokra teszi.`);
  if(no.length)f.push(`Nincs heti órája: ${nevek(no)}`);
  if(A.blokk.some(b=>b.tav))f.push('Az időpontok a tavalyi tavaszból valók, idén változhatnak.');
  const ures=T.filter(t=>A.blokk.some(b=>b.kod===t.kod&&!b.ops.length));if(ures.length)f.push(`Nincs ismert időpontja, csak becsült helyen áll: ${nevek(ures)}`);
  $('figy').innerHTML=f.join(' ');$('vissza').disabled=!mult.length;
}
/* ---------- felvételi sorrend ---------- */
const FELSZOV={3:'Tavaly többen akarták, mint ahány hely idén van, vagy nagyon kevés a hely.',2:'Lesz hely, de a jó időpontok hamar elfogynak.',1:'Tavaly itt maradt szabad hely.',0:'Ezekhez nincs létszámadat.'};
function rajzolFelvetel(){
  let n=0;
  $('v-fel').innerHTML=`<div class="cim"><div><h2>Ebben a sorrendben vedd fel</h2><p>A tárgyfelvétel január 25-én 8:00-kor nyílik, és január 30-án 23:59-ig tart.</p></div><div class="vez"><button type="button" class="gomb" id="listam">Lista másolása</button></div></div>`+
  (A.targyak.length?SZINT.map(([sz,nev])=>{const l=sorrend().filter(t=>surgos(t.kod).szint===sz);if(!l.length)return'';
    return`<section class="fel s${sz}"><div class="felfej"><h3>${nev}</h3><p>${FELSZOV[sz]}</p></div><ol start="${n+1}">${l.map(t=>{n++;const u=surgos(t.kod),b=foOra(t.kod),tt=b?tartalekLista(b):[];
      return`<li><button type="button" data-tk="${t.kod}" style="--hue:${hue(t.kod)}"><span class="sz">${n}</span><span class="nev"><b>${esc(t.nev)}</b><small>${u.ok||'Nézd meg a létszámot a Neptunban.'}</small></span><span class="ido">${b?`<b>${ROV[b.d]} ${ORAK[b.s][0]}–${ORAK[b.s+b.h-1][1]}</b><small>${b.ops.length>1?tt.length?'Tartalék: '+tt.slice(0,2).join(', '):'Nincs beleférő tartalék':b.ops.length?'Csak egy csoport van':'Becsült időpont'}</small>`:''}</span></button></li>`}).join('')}</ol></section>`}).join(''):'<p class="ures">Még nincs tárgyad. Az Órarend fülön tudsz hozzáadni.</p>');
}
/* ---------- kreditek, a TTR mintájára ---------- */
function rajzolKredit(){
  const kesz=new Set(A.kesz),terv=new Set(A.targyak.filter(c=>!kesz.has(c))),kr=(cs,h)=>Object.values(TARGY).filter(t=>t.cs===cs&&h.has(t.kod)).reduce((a,t)=>a+t.kr,0);
  const K=KERET.map(([cs,n,ossz])=>({cs,n,ossz,k:Math.min(ossz,kr(cs,kesz)),t:Math.min(ossz-Math.min(ossz,kr(cs,kesz)),kr(cs,terv))})),k=K.reduce((a,x)=>a+x.k,0),t=K.reduce((a,x)=>a+x.t,0);
  const sav=(a,b,o)=>`<div class="sav" role="img" aria-label="${a} teljesítve, ${b} a tervben, összesen ${o}"><i style="width:${a/o*100}%"></i><i class="terv" style="width:${b/o*100}%"></i></div>`;
  const felev=[1,2,3,4,5,6,7].map(f=>Object.values(TARGY).filter(t=>t.cs==='kot'&&t.f===f));
  const cella=t=>{const a=kesz.has(t.kod)?'kesz':terv.has(t.kod)?'terv':'';return`<button type="button" class="${a}" data-mt="${t.kod}" style="--kr:${Math.max(t.kr,1.6)};--so:${Math.max(1,Math.floor((t.kr*19-13)/17))};--hue:${hue(t.kod)}" aria-label="${esc(t.nev)}, ${t.kr} kredit, ${a==='kesz'?'teljesítve':a==='terv'?'a tavaszi tervedben':'még hátravan'}"><b>${szet(t.nev)}</b><small>${t.kr}</small></button>`};
  const valaszt=(cs,cim)=>{const l=Object.values(TARGY).filter(x=>x.cs===cs&&(kesz.has(x.kod)||terv.has(x.kod))),x=K.find(y=>y.cs===cs),m=x.ossz-x.k-x.t;return`<div><h3>${cim}</h3><p class="chips">${l.map(y=>`<button type="button" class="chip" data-mt="${y.kod}" style="--hue:${hue(y.kod)}"><i></i>${esc(y.nev)}<small>${y.kr}</small></button>`).join('')||'Még nincs ilyen tárgyad.'}</p><p>${m?`Még ${m} kredit kell ebből.`:'Ez a keret megvan.'}</p></div>`};
  const db=(l,h)=>l.filter(c=>h.has(c)).length,krit=(n,l,megj)=>{const a=db(l,kesz),b=db(l,terv);return`<tr><th>${n}</th><td>${a} kész${b?`, ${b} most tavasszal`:''}</td><td>${l.length} kell</td><td>${megj}</td></tr>`};
  const kiv=Object.values(TARGY).filter(x=>x.cs==='egyeb'&&(kesz.has(x.kod)||terv.has(x.kod))).reduce((a,x)=>a+x.kr,0);
  $('v-kred').innerHTML=`<div class="cim"><div><h2>${k} kredit megvan, tavasszal ${k+t} lesz</h2><p>A diplomához 210 kell. Az első félév mindenkinek ugyanaz, ezért az alapból teljesítettnek számít.</p></div></div>
  <div class="nagy">${sav(k,t,210)}<p><span><i class="kk"></i>Teljesítve ${k}</span><span><i class="kt"></i>Tavaszi terv ${t}</span><span><i class="km"></i>Hátravan ${210-k-t}</span></p></div>
  <div class="keretek">${K.map(x=>`<div><h3>${x.n}</h3><p><b>${x.k+x.t}</b> / ${x.ossz}</p>${sav(x.k,x.t,x.ossz)}<small>${x.k} kész, ${x.t} tavasszal</small></div>`).join('')}</div>
  <h3 class="mcim">Kötelező tárgyak félévenként</h3><p class="msugo">Egy tárgy magassága a kreditje. Kattints rá, ha teljesítetted, vagy fel akarod venni.</p>
  <div class="matrix">${felev.map((l,i)=>{const o=l.reduce((a,x)=>a+x.kr,0),m=l.filter(x=>kesz.has(x.kod)).reduce((a,x)=>a+x.kr,0),b=l.filter(x=>terv.has(x.kod)).reduce((a,x)=>a+x.kr,0);return`<div><h4>${i+1}. félév<small>${m+b?`${m+b} / ${o}`:o}</small></h4>${l.map(cella).join('')}</div>`}).join('')}</div>
  <div class="vala">${valaszt('kv','Kötelezően választható')}${valaszt('szab','Szabadon választható')}</div>
  <h3 class="mcim">Ami nem a kreditkeretbe számít, de kell</h3>
  <div class="tabla"><table><tbody>${krit('Szakmentori konzultáció',['GKNB_INTM108','GKNB_INTM109'],'')}${krit('Testnevelés',['TKNB_TSKM001','TKNB_TSKM002','TKNB_TSKM003','TKNB_TSKM004'],'Félévente egyet érdemes, ha ősszel volt már, jelöld be a tárgylistában.')}${krit('Szakmai idegen nyelv',['KGNB_NOKM079','KGNB_NOKM080'],'Nyelvvizsgával felmentés kérhető, a tárgyfelelőssel kell egyeztetni.')}</tbody></table></div>
  <p class="msugo">A mostani tárgyaid közül ${kiv} kredit (szakmentori, testnevelés, felkészítők) ebbe a 210-be nem számít bele.</p>`;
}
function rajzolLista(){
  const q=$('keres').value.trim().toLocaleLowerCase('hu'),fel=$('csakfel').checked&&!q;
  $('szurok').innerHTML=[['mind','Mind'],['kot','Kötelező'],['kv','Köt. választható'],['szab','Szabadon vál.'],['egyeb','Egyéb']].map(([v,n])=>`<button type="button" data-sz="${v}" aria-pressed="${szuro===v}">${n}</button>`).join('');
  const l=Object.values(TARGY).filter(t=>(szuro==='mind'||t.cs===szuro)&&(!q||(t.nev+' '+t.kod+' '+t.rov).toLocaleLowerCase('hu').includes(q))&&(!fel||A.targyak.includes(t.kod)||(t.tavasz&&!VIZSGAK.has(t.kod)&&eloJo(t)&&!A.kesz.includes(t.kod))));
  const SZ={V:'vizsga',F:'évközi jegy',B:'beszámoló',A:'aláírás'},rang=t=>A.targyak.includes(t.kod)?1:A.kesz.includes(t.kod)?3:t.tavasz&&eloJo(t)?0:2;l.sort((a,b)=>rang(a)-rang(b));
  $('targyak').innerHTML=l.slice(0,db).map(t=>{const be=A.targyak.includes(t.kod),kesz=A.kesz.includes(t.kod),o=[t.e&&t.e+' előadás',t.g&&t.g+' gyakorlat',t.l&&t.l+' labor',t.p&&t.p+' projekt'].filter(Boolean).join(' + ')||'nincs heti óra';
    return`<div class="t${be?' be':''}"><strong>${esc(t.nev)}</strong><button type="button" data-t="${t.kod}" aria-pressed="${be}" aria-label="${esc(t.nev)} ${be?'kivétele':'hozzáadása'}">${be?IK.pipa:IK.plusz}</button><p>${t.kr} kredit, ${o}, ${SZ[t.sz]}${t.meg?`, megajánlott jegy: ${esc(t.meg)}`:''}${t.tavasz?VIZSGAK.has(t.kod)?', most csak vizsgakurzus':'':', most nem indul'}${surgos(t.kod).szint===3?', <span class="gyors">hamar betelik</span>':''}</p><p>${eloJo(t)?'':`<span class="elo">Kell hozzá: ${esc(eloSzov(t))}.</span> `}<button type="button" class="kesz" data-k="${t.kod}" aria-label="${esc(t.nev)}: ${kesz?'mégsem teljesítettem':'már teljesítettem'}">${kesz?'Teljesítve, visszavonom':'Már megvan'}</button></p></div>`}).join('')||'<p class="ures">Nincs találat. Próbálj rövidebb szót, vagy kapcsold ki a szűrőt.</p>';
  if(l.length>db)$('targyak').insertAdjacentHTML('beforeend',`<button type="button" class="sor uj" data-tobb="1">Még ${l.length-db} tárgy mutatása</button>`);
}
let nezet='ora';
function rajzol(){rajzolFej();rajzolOldal();if(nezet==='ora')rajzolNaptar();if(nezet==='fel')rajzolFelvetel();if(nezet==='kred')rajzolKredit();if($('fiok').open){const y=$('targyak').scrollTop;rajzolLista();$('targyak').scrollTop=y}}

/* ---------- húzás: egérrel azonnal, érintésnél hosszú nyomásra ---------- */
let H=null,huzott=false,K=null;
const hely=(x,y,h)=>{const r=$('racs').getBoundingClientRect();if(x<r.left||x>r.right||y<r.top-20||y>r.bottom+20)return null;return[Math.min(4,Math.floor((x-r.left)/r.width*5)),Math.max(0,Math.min(MAX-h,Math.round((y-r.top)/r.height*MAX)))]};
function indul(){
  H.megy=true;H.e.classList.add('huz');H.e.setPointerCapture?.(H.id);navigator.vibrate?.(8);
  for(const o of H.b.ops)$('racs').insertAdjacentHTML('beforeend',`<div class="cel op" style="left:calc(${o.d*20}% + var(--g)*${o.d*.2});top:${o.s/MAX*100}%;height:calc(${H.b.h/MAX*100}% - 4px)"></div>`);
  H.cel=document.createElement('div');H.cel.className='cel';H.cel.style.height=`calc(${H.b.h/MAX*100}% - 4px)`;H.cel.hidden=true;$('racs').append(H.cel);
}
document.addEventListener('pointerdown',e=>{
  if(e.button)return;const o=e.target.closest('.ev');
  if(o){const r=o.getBoundingClientRect();H={b:A.blokk.find(b=>b.id===o.dataset.id),e:o,x:e.clientX,y:e.clientY,r,id:e.pointerId,ujj:e.pointerType==='touch'};if(H.ujj)H.t=setTimeout(()=>H&&indul(),230);return}
  if(e.target.closest('#racs')){const h=hely(e.clientX,e.clientY,1),r=$('racs').getBoundingClientRect();if(h){h[1]=Math.max(0,Math.min(MAX-1,Math.floor((e.clientY-r.top)/r.height*MAX)));K={d:h[0],s:h[1],v:h[1],id:e.pointerId,ujj:e.pointerType==='touch'}}}
});
document.addEventListener('pointermove',e=>{
  if(K&&e.pointerId===K.id&&!K.ujj){const r=$('racs').getBoundingClientRect();K.v=Math.max(0,Math.min(MAX-1,Math.floor((e.clientY-r.top)/r.height*MAX)));
    K.e??=$('racs').appendChild(Object.assign(document.createElement('div'),{className:'cel'}));const a=Math.min(K.s,K.v),n=Math.abs(K.s-K.v)+1;K.e.style.cssText=`left:calc(${K.d*20}% + var(--g)*${K.d*.2});top:${a/MAX*100}%;height:calc(${n/MAX*100}% - 4px);transition:none`}
  if(!H||e.pointerId!==H.id)return;const x=e.clientX-H.x,y=e.clientY-H.y;
  if(!H.megy){if(Math.hypot(x,y)<6)return;if(H.ujj){clearTimeout(H.t);H=null;return}indul()}
  H.e.style.transform=`translate(${x}px,${y}px)`;
  H.c=hely(e.clientX,H.r.top+y,H.b.h);H.cel.hidden=!H.c;if(H.c){H.cel.style.left=`calc(${H.c[0]*20}% + var(--g)*${H.c[0]*.2})`;H.cel.style.top=H.c[1]/MAX*100+'%'}
});
document.addEventListener('touchmove',e=>{if(H?.megy)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(H?.megy)e.preventDefault()});
function veg(e,dob){
  if(K&&e.pointerId===K.id){const k=K;K=null;k.e?.remove();if(dob){const a=Math.min(k.s,k.v),z=Math.max(k.s,k.v),l=[];for(let i=a;i<=z;i++)l.push(k.d+'-'+i);
    modosit(()=>{const f=A.kiv.foglalt,torol=f.includes(k.d+'-'+k.s);A.kiv.foglalt=torol?f.filter(x=>!l.includes(x)):[...new Set([...f,...l])]})}}
  if(!H||e.pointerId!==H.id)return;const h=H;H=null;clearTimeout(h.t);if(!h.megy)return;
  huzott=true;setTimeout(()=>huzott=false,60);
  const r=h.e.getBoundingClientRect();h.e.classList.remove('huz');
  if(dob&&h.c&&!(h.b.d===h.c[0]&&h.b.s===h.c[1])){const[d,s]=h.c,o=h.b.ops.find(o=>o.d===d&&o.s===s);if(h.b.ops.length&&!o)szol(h.b.tav?'Ekkor tavaly nem volt csoport, de tervnek odatettem':'Ekkor nincs csoport, de tervnek odatettem');modosit(()=>tesz(h.b,d,s,true))}
  else rajzol();
}
document.addEventListener('pointerup',e=>veg(e,true));document.addEventListener('pointercancel',e=>veg(e,false));
/* egy tárgy kiemelése, amíg a listában fölötte van az egér */
const kiemel=kod=>{$('racs').classList.toggle('fokusz',!!kod);for(const e of EV.values())e.classList.toggle('fk',e.dataset.kod===kod)};
$('valasztott').addEventListener('pointerover',e=>{if(e.pointerType==='mouse')kiemel(e.target.closest('[data-tk]')?.dataset.tk)});$('valasztott').addEventListener('pointerleave',()=>kiemel());

/* ---------- lebegő lap: menü vagy óra részletei ---------- */
const lap=$('lap');
function nyit(html,mellé){if(lap.open)lap.close();lap.innerHTML=html;lap.showModal();helyez(lap,mellé)}
function helyez(lap,mellé){
  const r=mellé.getBoundingClientRect(),w=lap.offsetWidth,h=lap.offsetHeight,W=innerWidth,Hh=innerHeight,oldalt=mellé.classList.contains('ev');
  let x=oldalt?(r.right+8+w<W?r.right+8:r.left-w-8):Math.min(r.left,r.right-w>0&&r.left+w>W?r.right-w:r.left),y=oldalt?r.top:r.bottom+6;
  lap.style.left=Math.max(10,Math.min(W-w-10,x))+'px';lap.style.top=Math.max(10,Math.min(Hh-h-10,y))+'px';
}
const lapMeret=new ResizeObserver(()=>{const r=lap.getBoundingClientRect();if(lap.open&&r.bottom>innerHeight-10)lap.style.top=Math.max(10,innerHeight-10-lap.offsetHeight)+'px'});lapMeret.observe(lap);
for(const l of[lap,$('beall')])l.addEventListener('click',e=>{if(e.target===l)l.close()});$('fiok').addEventListener('click',e=>{if(e.target===$('fiok')&&e.clientX<$('fiok').getBoundingClientRect().left)$('fiok').close()});
function menu(mellé,elemek){
  nyit(`<div class="menu" role="menu">${elemek.map((m,i)=>m?`<button type="button" role="${m.be===undefined?'menuitem':'menuitemradio'}"${m.be===undefined?'':` aria-checked="${m.be}"`} data-m="${i}">${m.n}${m.s?`<small>${m.s}</small>`:''}</button>`:'<hr>').join('')}</div>`,mellé);
  lap.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{lap.close();elemek[+b.dataset.m].f()});
}
const NAPRE=[['hétfő','hetfo','h'],['kedd','k'],['szerda','sze'],['csütörtök','csutortok','cs'],['péntek','pentek','p']];
function csoportSor(sor,h){
  const l=sor.toLocaleLowerCase('hu'),i=l.match(/(\d{1,2})[:.](\d{2})/);if(!i)return null;
  const szavak=l.slice(0,i.index).split(/[^a-záéíóöőúüű0-9_\-/]+/).filter(Boolean);
  let d=-1,hol=-1;szavak.forEach((w,j)=>NAPRE.forEach((n,k)=>{if(n.includes(w)){d=k;hol=j}}));if(d<0)return null;
  const p=+i[1]*60+ +i[2],s=ORAK.findIndex(o=>{const[a,b]=o[0].split(':');return Math.abs(+a*60+ +b-p)<=12});
  if(s<0||s+h>MAX)return null;
  return{d,s,n:(szavak.filter((_,j)=>j!==hol)[0]||'').slice(0,12)};
}
const HOSSZ=(d,s,h)=>`${NAPOK[d]} ${ORAK[s][0]}–${ORAK[s+h-1][1]}`;
/* belefér-e a csoport a mostani tervbe úgy, hogy a többi óra marad */
const befer=(b,o)=>{const p=testver(b),q=p?.ops.find(x=>x.n===o.n),u=[{...b,d:o.d,s:o.s},...(q?[{...p,d:q.d,s:q.s}]:[])];
  return u.every(x=>A.kiv.napok[x.d]!=='x'&&!(A.kiv.napok[x.d]==='n'&&MO.muszaj(x,A.kiv))&&!A.blokk.some(y=>y!==b&&!(q&&y===p)&&MO.atfedes(x,y)&&!MO.szabadE(x,y,A.kiv)))};
function csoportLista(b){
  if(!b.ops.length)return'';
  const l=b.ops.map((o,i)=>({o,i,c:csoport(b,o.n),most:o.d===b.d&&o.s===b.s&&o.n===b.n})).sort((x,y)=>x.o.d-y.o.d||x.o.s-y.o.s);
  return`<div class="csl"><h3>${b.tav?'Tavalyi csoportok':'Csoportok'}</h3>${l.map(({o,i,c,most})=>{const j=most||befer(b,o),p=c?c.fo===null?1:Math.min(1,c.fo/c.lim):0;
    return`<button type="button" data-op="${i}" aria-pressed="${most}" class="${j?'':'nem'}"><b>${HOSSZ(o.d,o.s,b.h)}</b><small>${c?c.fo===null?'betelt':c.tele?`${c.fo}/${c.lim} betelt`:`${c.fo}/${c.lim}`:esc(o.n)}</small>${c?`<i class="${p>=.95?'tele':''}" style="--p:${p}"></i>`:''}</button>`}).join('')}${l.some(x=>!x.most&&!befer(b,x.o))?'<p class="sugo">A halványak ütköznek a mostani terveddel.</p>':''}</div>`;
}
const jelenlet=kod=>{const j=JELENLET[kod];return j?.sz?`<p class="jel">${j.sz} <small>Tematika: ${j.ev}</small></p>`:''};
const surgosSor=kod=>{const u=surgos(kod);return u.ok?`<p class="ok s${u.szint}"><b>${SZINT.find(x=>x[0]===u.szint)[1]}.</b> ${u.ok}</p>`:''};
function reszletek(id,mellé){
  const b=()=>A.blokk.find(x=>x.id===id),q=b(),t=TARGY[q.kod],opt=(l,v)=>l.map(([a,n])=>`<option value="${a}"${a===v?' selected':''}>${n}</option>`).join('');
  nyit(`<div class="reszl"><h2>${esc(t.nev)}</h2><p>${TR[q.t]}, ${t.kr} kredit, ${q.kod}</p>${jelenlet(q.kod)}${csoportLista(q)}
  <div class="harom"><label for="o_d">Nap<select id="o_d">${opt([...(q.d==null?[['','–']]:[]),...NAPOK.map((n,i)=>[i,n])],q.d??'')}</select></label><label for="o_s">Kezdés<select id="o_s">${opt(ORAK.map((o,i)=>[i,o[0]]),q.s)}</select></label><label for="o_h">Tanóra<select id="o_h">${opt([1,2,3,4,5,6].map(i=>[i,i]),q.h)}</select></label></div>
  <div><label class="kapcs">Rögzítem ide<input type="checkbox" role="switch" id="o_l"${q.lock?' checked':''}></label><label class="kapcs">Bemegyek erre az órára<input type="checkbox" role="switch" id="o_k"${MO.muszaj(q,A.kiv)?' checked':''}></label></div>
  <details><summary>${q.tav?'Idei csoportok beírása':'Csoportok szerkesztése'}</summary><p class="sugo">Soronként egy: csoport, nap, kezdés. A rendező csak ezekből választ.</p><textarea id="o_c" aria-label="Csoportok" placeholder="22 hétfő 10:20&#10;23 szerda 14:00">${(q.tav?[]:q.ops).map(o=>`${esc(o.n)} ${NAPOK[o.d].toLowerCase()} ${ORAK[o.s][0]}`.trim()).join('\n')}</textarea><div class="gsor"><button type="button" id="o_ok">Csoportok mentése</button></div></details>
  <div class="gsor"><button type="button" id="o_ket"${q.h<2?' disabled':''}>Kettévágom</button><button type="button" id="o_ki" class="torl">Tárgy kivétele</button></div></div>`,mellé);
  const n=x=>{x.n=x.ops.find(o=>o.d===x.d&&o.s===x.s)?.n||''};
  $('o_d').onchange=e=>modosit(()=>{const x=b();if(e.target.value==='')return;x.d=+e.target.value;x.s=Math.min(+$('o_s').value,MAX-x.h);n(x)});
  $('o_s').onchange=e=>modosit(()=>{const x=b();x.s=Math.min(+e.target.value,MAX-x.h);x.d??=0;$('o_d').value=x.d;n(x)});
  $('o_h').onchange=e=>modosit(()=>{const x=b();x.h=+e.target.value;if(x.s!=null)x.s=Math.min(x.s,MAX-x.h);x.ops=x.ops.filter(o=>o.s+x.h<=MAX)});
  $('o_l').onchange=e=>modosit(()=>{const x=b();x.lock=e.target.checked&&x.d!=null});
  $('o_k').onchange=e=>modosit(()=>b().kell=e.target.checked);
  $('o_ok').onclick=()=>{const x=b(),sorok=$('o_c').value.split('\n').filter(s=>s.trim()),ops=sorok.map(s=>csoportSor(s,x.h)),i=ops.findIndex(o=>!o);
    if(i>=0){szol(`Nem értem: „${sorok[i].slice(0,24)}". Így írd: 22 hétfő 10:20`);return}lap.close();modosit(()=>{x.ops=ops;x.tav=false;n(x)});szol(ops.length?'Csoportok mentve, most rendezd el':'Csoportok törölve')};
  $('o_ket').onclick=()=>{lap.close();modosit(()=>{const x=b(),a=Math.ceil(x.h/2),m=x.h-a,u={...x,id:'b'+(++idk),h:m,s:x.s==null?null:x.s+a,ops:[],tav:false,n:''};x.h=a;x.ops=[];x.tav=false;x.n='';A.blokk.splice(A.blokk.indexOf(x)+1,0,u)})};
  lap.querySelectorAll('[data-op]').forEach(g=>g.onclick=()=>{const x=b(),o=x.ops[+g.dataset.op];lap.close();modosit(()=>{tesz(x,o.d,o.s,true);x.n=o.n});szol(`${t.rov}: ${NAPOK[o.d].toLowerCase()} ${ORAK[o.s][0]}, rögzítve`)});
  $('o_ki').onclick=()=>{lap.close();kiBe(q.kod)};
}
/* a tervben lévő csoport és azok, amikre ütközés nélkül át lehet váltani */
const foOra=kod=>{const l=A.blokk.filter(b=>b.kod===kod&&b.d!=null);return l.find(b=>b.t!=='E'&&b.ops.length>1)||l.find(b=>b.ops.length>1)||l[0]};
const telites=c=>c?c.fo===null?1:c.fo/c.lim:0;
const tartalekLista=b=>[...new Set(b.ops.filter(o=>!(o.d===b.d&&o.s===b.s)&&befer(b,o)).sort((x,y)=>telites(csoport(b,x.n))-telites(csoport(b,y.n))).map(o=>`${ROV[o.d]} ${ORAK[o.s][0]}`))];
function tartalek(kod){
  const b=foOra(kod);if(!b||b.ops.length<2)return'';const c=csoport(b),u=tartalekLista(b).slice(0,4);
  return`<dl><dt>A tervedben</dt><dd>${HOSSZ(b.d,b.s,b.h)}${c?.tele?', tavaly betelt':''}</dd><dt>Tartalék, ha betelik</dt><dd>${u.length?u.join(', '):'Nincs másik, ami beleférne a tervedbe'}</dd></dl>`;
}
function targyLap(kod,mellé){
  const t=TARGY[kod],SZ={V:'Vizsgás',F:'Évközi jegyes',B:'Beszámolós',A:'Aláírásos'};
  nyit(`<div class="reszl"><h2>${esc(t.nev)}</h2><p>${kod}, ${t.kr} kredit. ${SZ[t.sz]}${t.meg?`, megajánlott jegy: ${esc(t.meg)}`:''}.</p>${jelenlet(kod)}${surgosSor(kod)}${tartalek(kod)}${kod==='TKNB_TSKM001'?'<p class="sugo">Az UH jelű csoportokkal számol, az UK jelűek nincsenek benne.</p>':''}${t.elo?`<p class="sugo">Előfeltétel: ${esc(eloSzov(t))}</p>`:''}<div class="gsor"><button type="button" id="o_ki" class="torl">Tárgy kivétele</button></div></div>`,mellé);
  $('o_ki').onclick=()=>{lap.close();kiemel();kiBe(kod)};
}
/* a kreditnézet tárgyai: teljesítve, tervben */
function tantervLap(kod,mellé){
  const t=TARGY[kod],kesz=A.kesz.includes(kod),be=A.targyak.includes(kod),veh=t.tavasz&&!VIZSGAK.has(kod);
  nyit(`<div class="reszl"><h2>${esc(t.nev)}</h2><p>${kod}, ${t.kr} kredit${t.f?`, ajánlott a ${t.f}. félévben`:''}.</p>${t.elo?`<p class="sugo">Előfeltétel: ${esc(eloSzov(t))}</p>`:''}<div><label class="kapcs">Teljesítettem<input type="checkbox" role="switch" id="t_k"${kesz?' checked':''}></label>${veh||be?`<label class="kapcs">Felveszem most tavasszal<input type="checkbox" role="switch" id="t_b"${be?' checked':''}></label>`:`<p class="sugo">${t.tavasz?'Most tavasszal csak vizsgakurzusa van.':'Most tavasszal nem indul.'}</p>`}</div></div>`,mellé);
  $('t_k').onchange=()=>modosit(()=>{const i=A.kesz.indexOf(kod);i<0?A.kesz.push(kod):A.kesz.splice(i,1)},{ujravalt:false});if($('t_b'))$('t_b').onchange=()=>kiBe(kod);
}
function kiBe(kod){
  const van=A.targyak.includes(kod),t=TARGY[kod];
  modosit(()=>{if(van){A.targyak=A.targyak.filter(c=>c!==kod);A.blokk=A.blokk.filter(b=>b.kod!==kod)}else{A.targyak.push(kod);A.blokk.push(...orak(kod))}});
  szol(van?`${t.nev} kivéve`:`${t.nev} hozzáadva`);
}

/* ---------- export ---------- */
function ics(){
  const[e,h,n]=FELEV.eleje.split('-').map(Number),z=x=>String(x).padStart(2,'0'),f=(d,o)=>{const x=new Date(e,h-1,n+d),[a,b]=o.split(':');return`${x.getFullYear()}${z(x.getMonth()+1)}${z(x.getDate())}T${z(a)}${b}00`};
  const ev=s=>s.replace(/([,;\\])/g,'\\$1'),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SZE orarendtervezo//HU','CALSCALE:GREGORIAN','BEGIN:VTIMEZONE','TZID:Europe/Budapest','BEGIN:STANDARD','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','END:STANDARD','BEGIN:DAYLIGHT','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','END:DAYLIGHT','END:VTIMEZONE'];
  A.blokk.filter(b=>b.d!=null).forEach((b,i)=>L.push('BEGIN:VEVENT',`UID:${b.kod}-${b.t}-${i}@orarend-tervezo`,'DTSTAMP:20261225T200000Z',`DTSTART;TZID=Europe/Budapest:${f(b.d,ORAK[b.s][0])}`,`DTEND;TZID=Europe/Budapest:${f(b.d,ORAK[b.s+b.h-1][1])}`,`RRULE:FREQ=WEEKLY;UNTIL=${FELEV.vege.replace(/-/g,'')}T215959Z`,`SUMMARY:${ev(TARGY[b.kod].nev)} (${TIP[b.t]})`,`DESCRIPTION:${b.kod}${b.n&&!b.tav?'\\, csoport: '+ev(b.n):''}${b.tav?'\\, tavalyi időpont':b.ops.length?'':'\\, tervezett időpont'}`,'END:VEVENT'));
  /* 75 bájtnál hosszabb sorok tördelése az RFC 5545 szerint */
  const te=new TextEncoder();return[...L,'END:VCALENDAR'].map(s=>{let r='',sor='';for(const c of s){if(te.encode(sor+c).length>73){r+=sor+'\r\n ';sor=''}sor+=c}return r+sor}).join('\r\n')+'\r\n';
}
function letolt(nev,szov,tip){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([szov],{type:tip}));a.download=nev;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function masol(s,ok){try{await navigator.clipboard.writeText(s);szol(ok)}catch{nyit(`<div class="reszl"><h2>Másold ki innen</h2><textarea aria-label="Másolható szöveg" readonly>${esc(s)}</textarea></div>`,$('tobb'));lap.querySelector('textarea').select()}}
function sablon(){lepes();A=sablonAllapot();magv=1;valt=valtozatok();alkalmaz(0);ment();rajzol();szol(`Sablon: ${SABLON.nev}`)}
const neptunLista=()=>SZINT.map(([sz,n])=>{const l=sorrend().filter(t=>surgos(t.kod).szint===sz);return l.length?n.toUpperCase()+'\n'+l.map(({kod:c})=>`${c}\t${TARGY[c].nev}\t${TARGY[c].kr} kr`+A.blokk.filter(b=>b.kod===c&&b.d!=null).map(b=>`\n\t${TIP[b.t]}${b.n&&!b.tav?' '+b.n:''}: ${HOSSZ(b.d,b.s,b.h)}${b.tav?' (tavalyi időpont)':b.ops.length?'':' (terv)'}`).join('')).join('\n'):''}).filter(Boolean).join('\n\n');
$('tobb').onclick=()=>{const vil=document.documentElement.dataset.theme==='light';menu($('tobb'),[
  {n:'Sablon betöltése',s:SABLON.nev,f:sablon},{n:'Üres lap',s:'Minden tárgy kivétele',f:()=>{modosit(()=>{A.targyak=[];A.blokk=[];A.kiv.foglalt=[]});szol('Üres lap, a visszavonás visszahozza')}},null,
  {n:'Neptun-lista másolása',s:'Kódok felvételi sorrendben',f:()=>masol(neptunLista(),'Neptun-lista a vágólapon')},{n:'Naptárfájl (.ics)',s:'Google vagy Apple Naptárba',f:()=>letolt('orarend.ics',ics(),'text/calendar')},{n:'Nyomtatás vagy PDF',f:()=>setTimeout(()=>print(),50)},null,
  {n:'Terv mentése fájlba',f:()=>letolt('orarend-terv.json',tomor(),'application/json')},{n:'Terv betöltése fájlból',f:()=>$('fajl').click()},null,
  {n:vil?'Sötét mód':'Világos mód',f:()=>{const u=vil?'dark':'light';document.documentElement.dataset.theme=u;try{localStorage.setItem('sze-tema',u)}catch{}}}])};
$('fajl').onchange=async e=>{try{const u=tisztit(JSON.parse(await e.target.files[0].text()));modosit(()=>A=u);szol('Terv betöltve')}catch{szol('Ez nem egy mentett terv')}e.target.value=''};

/* ---------- események ---------- */
document.addEventListener('click',e=>{
  if(huzott)return;const o=e.target.closest('.ev');if(o){reszletek(o.dataset.id,o);return}
  const g=e.target.closest('button');if(!g)return;const D=g.dataset;
  if(D.nap!==undefined){const d=+D.nap;menu(g,Object.entries(MOD).map(([v,[n,s]])=>({n,s,be:A.kiv.napok[d]===v,f:()=>{modosit(()=>A.kiv.napok[d]=v);document.querySelector(`[data-nap="${d}"]`).focus()}})))}
  else if(D.nezet)valtNezet(D.nezet);
  else if(D.uj)hozzaad();
  else if(D.mt)tantervLap(D.mt,g);
  else if(g.id==='listam')masol(neptunLista(),'Lista a vágólapon');
  else if(D.tk)targyLap(D.tk,g);
  else if(D.t){kiBe(D.t);document.querySelector(`[data-t="${D.t}"]`)?.focus({preventScroll:true})}
  else if(D.k)modosit(()=>{const i=A.kesz.indexOf(D.k);i<0?A.kesz.push(D.k):A.kesz.splice(i,1)},{ujravalt:false});
  else if(D.sz){szuro=D.sz;db=40;rajzolLista();$('targyak').scrollTop=0;document.querySelector(`[data-sz="${D.sz}"]`).focus()}
  else if(D.tobb){const y=$('targyak').scrollTop;db=999;rajzolLista();$('targyak').scrollTop=y}
  else if(D.v)valtas(+D.v); else if(D.jar)modosit(()=>{A.kiv.jar=D.jar;A.blokk.forEach(b=>b.kell=null)}); else if(D.cel)modosit(()=>A.kiv.cel=D.cel);
});
$('rakd').onclick=rak;
const hozzaad=()=>{db=40;$('keres').value='';$('fiok').showModal();rajzolLista();$('targyak').scrollTop=0;if(matchMedia('(hover:hover)').matches)$('keres').focus()};
$('beallg').onclick=()=>{$('beall').showModal();helyez($('beall'),$('beallg'))};
function valtNezet(n){nezet=n;for(const v of['ora','fel','kred']){$('v-'+v).hidden=v!==n;document.querySelector(`[data-nezet="${v}"]`)[v===n?'setAttribute':'removeAttribute']('aria-current','page')}rajzol();scrollTo(0,0)}
$('fiokki').onclick=()=>$('fiok').close();$('keres').oninput=rajzolLista;$('csakfel').onchange=rajzolLista;
$('tol').onchange=e=>modosit(()=>{A.kiv.tol=+e.target.value;if(A.kiv.ig<=A.kiv.tol)A.kiv.ig=MAX});
$('ig').onchange=e=>modosit(()=>{A.kiv.ig=+e.target.value;if(A.kiv.tol>=A.kiv.ig)A.kiv.tol=0});
for(const i of['atfed','ebed'])$(i).onchange=e=>modosit(()=>A.kiv[i]=e.target.checked);
const visszavon=()=>{if(!mult.length)return;A=tisztit(JSON.parse(mult.pop()));valt=[];ment();rajzol()};
$('vissza').onclick=visszavon;
$('megoszt').onclick=()=>masol(location.href.split('#')[0]+'#t='+b64.be(JSON.stringify({...A,blokk:A.blokk.map(({id,...b})=>b)})),'Link a vágólapon');
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();visszavon()}});

/* ---------- indulás: link > mentett terv > sablon ---------- */
$('idok').innerHTML=ORAK.map((o,i)=>`<span style="top:${i/MAX*100}%">${o[0]}</span>`).join('');
function linkbol(){const m=location.hash.match(/^#t=([\w-]+)$/);if(!m)return null;try{return tisztit(JSON.parse(b64.ki(m[1])))}catch{szol('Ez a link hibás');return null}finally{history.replaceState(null,'',location.pathname+location.search)}}
let regi=null;try{regi=localStorage.getItem(KULCS)}catch{}
const kapott=linkbol();
if(kapott){if(regi)mult.push(regi);A=kapott;ment();szol(regi?'Megosztott terv. A visszavonás visszahozza a sajátod':'Megosztott terv betöltve')}
else{try{A=regi?tisztit(JSON.parse(regi)):null}catch{A=null}const regiSablon=A&&!(JSON.parse(regi).v>=3)&&A.targyak.length===11&&[SABLON.regi.split(' '),SABLON.targyak].some(l=>l.every(c=>A.targyak.includes(c)));if(regiSablon){mult.push(regi);A=null;szol('Frissült a sablon. A visszavonás visszahozza a régit')}
  if(!A){A=sablonAllapot();valt=valtozatok();alkalmaz(0)}}
rajzol();
window.addEventListener('hashchange',()=>{const x=linkbol();if(x)modosit(()=>A=x)});
}
