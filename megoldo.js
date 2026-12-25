/* Órarend-összerakó: szimulált hűtés. A DOM-tól független, ezért node-ból is tesztelhető.
   blokk: {id,kod,t:'E'|'G'|'L'|'P',h,d,s,lock,kell,tem,ops:[{d,s,n}]}   d: nap 0-4, s: kezdő tanóra 0-12
   kiv:   {napok:['b'|'n'|'x' ×5], tol, ig, cel:'nap'|'rovid', jar, atfed, ebed, foglalt:['nap-óra']} */
const MO = (() => {
  const N = 13;
  /* kell: kézi felülírás (true/false) vagy null; tem: a tematika szerint kötelező; jar: 'min' | 'gyak' | 'mind' */
  const muszaj = (b,k) => b.kell ?? (k.jar==='mind' || !!b.tem || (k.jar==='gyak' && b.t!=='E'));
  function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function atfedes(a,b){return a.d!==b.d||a.d==null?0:Math.max(0,Math.min(a.s+a.h,b.s+b.h)-Math.max(a.s,b.s))}
  function szabadE(a,b,k){return k.atfed && a.t==='E' && b.t==='E' && !muszaj(a,k) && !muszaj(b,k)}
  function koltseg(bl,k,fogl){
    let c=0; const nap=[[],[],[],[],[]], opc=[0,0,0,0,0];
    for(let i=0;i<bl.length;i++){
      const a=bl[i]; if(a.d==null){c+=5000;continue}
      const m=muszaj(a,k);
      for(let j=i+1;j<bl.length;j++){const o=atfedes(a,bl[j]); if(o)c+=szabadE(a,bl[j],k)?2*o:1000*o;
        if(a.kod===bl[j].kod&&a.d===bl[j].d&&a.t==='E'&&bl[j].t==='E')c+=15}
      const mod=k.napok[a.d];
      if(mod==='x')c+=450*a.h; else if(mod==='n'&&m)c+=450*a.h;
      if(a.s<k.tol)c+=200*(k.tol-a.s); if(a.s+a.h>k.ig)c+=200*(a.s+a.h-k.ig);
      for(let q=a.s;q<a.s+a.h;q++)if(fogl[a.d*N+q])c+=300;
      if(m)nap[a.d].push(a);else opc[a.d]+=a.h;
      c+=.15*(a.s+a.h);
    }
    for(let d=0;d<5;d++){
      const x=nap[d]; if(!x.length){if(opc[d]&&k.napok[d]!=='n')c+=6;continue}
      let mn=N,mx=0,ossz=0;const o=new Uint8Array(N);
      for(const b of x){mn=Math.min(mn,b.s);mx=Math.max(mx,b.s+b.h);for(let q=b.s;q<b.s+b.h;q++)if(!o[q]){o[q]=1;ossz++}}
      const lyuk=mx-mn-ossz;
      c+=(k.cel==='nap'?70:14)+lyuk*(k.cel==='nap'?7:9);
      const hossz=k.cel==='nap'?8:4; if(ossz>hossz)c+=(k.cel==='nap'?14:16)*(ossz-hossz);
      if(k.ebed&&mn<4&&mx>6&&o[4]&&o[5])c+=30;
    }
    return c;
  }
  function helyek(b,k){
    if(b.lock&&b.d!=null)return[{d:b.d,s:b.s}];
    if(b.ops&&b.ops.length)return b.ops.map(o=>({d:o.d,s:o.s,n:o.n}));
    const r=[];for(let d=0;d<5;d++)for(let s=0;s+b.h<=N;s++)r.push({d,s});return r;
  }
  function egy(bl,k,mag,lepes){
    const r=rng(mag),fogl=new Uint8Array(5*N);for(const f of k.foglalt){const[d,q]=f.split('-');fogl[d*N+ +q]=1}
    const b=bl.map(x=>({...x})),h=b.map(x=>helyek(x,k)),mozg=[];
    /* ugyanannak a csoportnak a heti két órája együtt mozog */
    const par=b.map((x,i)=>x.ops&&x.ops.length?b.findIndex((y,j)=>j!==i&&y.kod===x.kod&&y.t===x.t&&(y.ops||[]).length):-1);
    par.forEach((j,i)=>{if(j>=0&&b[j].lock&&!b[i].lock&&b[j].n){const s=h[i].filter(v=>v.n===b[j].n);if(s.length)h[i]=s}});
    const parja=(i,n)=>{const j=par[i];if(j<0||h[j].length<2||!n)return null;const v=h[j].find(v=>v.n===n);return v?[b[j],v]:null};
    b.forEach((x,i)=>{const v=h[i][Math.floor(r()*h[i].length)];x.d=v.d;x.s=v.s;x.n=v.n||'';if(h[i].length>1)mozg.push(i)});
    b.forEach((x,i)=>{const p=par[i]>i&&parja(i,x.n);if(p){p[0].d=p[1].d;p[0].s=p[1].s;p[0].n=p[1].n}});
    let c=koltseg(b,k,fogl),jo=c,leg=b.map(x=>[x.d,x.s,x.n]);
    if(mozg.length)for(let l=0;l<lepes;l++){
      const T=220*Math.pow(.4/220,l/lepes),i=mozg[Math.floor(r()*mozg.length)],x=b[i],rd=x.d,rs=x.s,rn=x.n;
      let j=-1,y,o2,p=null,pr;
      if(r()<.2){j=mozg[Math.floor(r()*mozg.length)];y=b[j];if(j===i||y.h!==x.h||(x.ops||[]).length||(y.ops||[]).length)j=-1}
      if(j>=0){o2=[y.d,y.s];x.d=y.d;x.s=y.s;y.d=rd;y.s=rs}
      else{const v=h[i][Math.floor(r()*h[i].length)];x.d=v.d;x.s=v.s;x.n=v.n||'';p=parja(i,x.n);if(p){pr=[p[0].d,p[0].s,p[0].n];p[0].d=p[1].d;p[0].s=p[1].s;p[0].n=p[1].n}}
      const u=koltseg(b,k,fogl);
      if(u<=c||r()<Math.exp((c-u)/T)){c=u;if(c<jo-1e-9){jo=c;leg=b.map(z=>[z.d,z.s,z.n])}}
      else{x.d=rd;x.s=rs;x.n=rn;if(p){p[0].d=pr[0];p[0].s=pr[1];p[0].n=pr[2]}if(j>=0){y.d=o2[0];y.s=o2[1]}}
    }
    return{ar:jo,hely:leg};
  }
  /* Több indításból a legjobb, egymástól eltérő változatok */
  function rakd(bl,k,{mag=1,db=3,lepes=9000,futas=7}={}){
    if(!bl.length)return[];
    const v=[];for(let i=0;i<futas;i++)v.push(egy(bl,k,mag*101+i*7919,lepes));
    v.sort((a,b)=>a.ar-b.ar);const ki=[],lat=new Set();
    for(const x of v){const al=bl.map((b,i)=>muszaj(b,k)?b.kod+b.t+x.hely[i].slice(0,2):'').filter(Boolean).sort().join();if(lat.has(al))continue;lat.add(al);ki.push(x);if(ki.length===db)break}
    return ki;
  }
  function stat(bl,k){
    const nap=[0,0,0,0,0],o=Array.from({length:5},()=>new Uint8Array(N));let utk=0,ora=0,serul=0;
    bl.forEach((a,i)=>{if(a.d==null)return;const m=muszaj(a,k);
      for(let j=i+1;j<bl.length;j++)if(atfedes(a,bl[j])&&!szabadE(a,bl[j],k))utk++;
      if(k.napok[a.d]==='x'||(k.napok[a.d]==='n'&&m)||a.s<k.tol||a.s+a.h>k.ig)serul++;
      if(m){nap[a.d]=1;ora+=a.h;for(let q=a.s;q<a.s+a.h;q++)o[a.d][q]=1}});
    let lyuk=0;for(const x of o){const e=x.indexOf(1);if(e<0)continue;const v=x.lastIndexOf(1);for(let q=e;q<=v;q++)if(!x[q])lyuk++}
    return{napok:nap.reduce((a,b)=>a+b),ora,lyuk,utk,serul,nap};
  }
  return{rakd,stat,koltseg,atfedes,szabadE,muszaj,N};
})();
if (typeof module!=='undefined') module.exports=MO;
