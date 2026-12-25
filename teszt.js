/* node teszt.js */
const {TARGY,SABLON,JELENLET,temKell,KERET,TAVASZ,KURZUS,VIZSGAK,surgos}=require('./adat.js'),MO=require('./megoldo.js'),A=require('assert');
const n=Object.keys(TARGY).length;
A.equal(Object.values(TARGY).filter(t=>t.cs==='kot').reduce((a,t)=>a+t.kr,0),151,'kötelező kredit');
A.equal(Object.values(TARGY).filter(t=>t.cs==='kv').length,68);A.equal(Object.values(TARGY).filter(t=>t.cs==='szab').length,31);
for(const k of [...TAVASZ,...Object.keys(JELENLET),...SABLON.targyak,...SABLON.kesz])A.ok(TARGY[k],'ismeretlen kód '+k);
A.equal(SABLON.targyak.reduce((a,k)=>a+TARGY[k].kr,0),40,'sablon kredit');
let id=0;const bl=[];for(const k of SABLON.targyak){const t=TARGY[k];const add=(ty,h)=>bl.push({id:++id,kod:k,t:ty,h,d:null,s:null,kell:null,tem:temKell(k,ty),ops:[]});
 if(t.e===4){add('E',2);add('E',2)}else if(t.e)add('E',t.e);if(t.g)add('G',t.g);if(t.l)add('L',t.l);if(t.p)add('P',t.p)}
const kiv={napok:['b','b','b','b','x'],tol:0,ig:13,cel:'nap',jar:'gyak',atfed:false,ebed:true,foglalt:[]};
const fut=(b,k)=>{const t=Date.now(),v=MO.rakd(b,k);const l=v.map(x=>{const y=b.map((q,i)=>({...q,d:x.hely[i][0],s:x.hely[i][1]}));return{ar:+x.ar.toFixed(1),...MO.stat(y,k),y}});return{ms:Date.now()-t,l}};
let r=fut(bl,kiv);console.log(n,'tárgy,',bl.length,'óra;',r.ms,'ms');r.l.forEach(x=>console.log({...x,y:undefined}));
for(const x of r.l){A.equal(x.utk,0);A.equal(x.serul,0);A.ok(!x.y.some(b=>b.d===4))}
r=fut(bl,{...kiv,napok:['b','b','b','b','x'],tol:1,cel:'rovid'});console.log('szabad péntek',{...r.l[0],y:undefined});A.equal(r.l[0].utk+r.l[0].serul,0);A.ok(!r.l[0].y.some(b=>b.d===4||b.s<1));
const bl2=bl.map(b=>b.kod==='GKNB_MSTM059'&&b.t==='G'?{...b,ops:[{d:2,s:3,n:'22'},{d:4,s:0,n:'23'}]}:b);r=fut(bl2,kiv);const g=r.l[0].y.find(b=>b.kod==='GKNB_MSTM059'&&b.t==='G');A.deepEqual([g.d,g.s],[2,3]);
const bl3=bl.map((b,i)=>i===0?{...b,d:3,s:7,lock:true}:b);r=fut(bl3,kiv);A.deepEqual([r.l[0].y[0].d,r.l[0].y[0].s],[3,7]);
r=fut(bl,{...kiv,foglalt:Array.from({length:13},(_,q)=>'0-'+q)});A.ok(!r.l[0].y.some(b=>b.d===0));
/* tavalyi csoportokkal: ütközés nélküli, szabad péntekes terv, a matek két előadása egy csoportból */
for(const k of [...Object.keys(KURZUS),...VIZSGAK])A.ok(TARGY[k],'ismeretlen kód '+k);
const sor={};const bl4=bl.map(b=>{const i=(sor[b.kod+b.t]=(sor[b.kod+b.t]??-1)+1);return{...b,ops:(KURZUS[b.kod]?.[b.t]?.tavaly||[]).map(c=>({d:c.h[i][0],s:c.h[i][1],n:c.n}))}});
for(const[k,ty]of Object.entries(KURZUS))for(const t in ty){const x=bl4.filter(b=>b.kod===k&&b.t===t);if(x.length)for(const c of ty[t].tavaly)A.equal(c.h.length,x.length,k+t)}
r=fut(bl4,kiv);A.equal(KERET.reduce((a,k)=>a+k[2],0),210);A.ok(!r.l[0].y.some(b=>b.d===4),'üres péntek');r.l.forEach(x=>console.log('tavalyi',{...x,y:undefined}));A.equal(r.l[0].utk+r.l[0].serul,0);
for(const x of r.l)for(const m of [x.y.filter(b=>b.kod==='GKNB_MSTM059'&&b.t==='E')])A.ok(KURZUS.GKNB_MSTM059.E.tavaly.some(c=>JSON.stringify(c.h)===JSON.stringify(m.map(b=>[b.d,b.s]))),'matek ea. pár');
A.equal(surgos('KGNB_VKTM007').szint,3);A.equal(surgos('GKNB_INTM115').szint,1);
console.log('minden rendben');
