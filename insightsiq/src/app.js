
/* ======================= INSIGHTS IQ APP ======================= */
const INDM=Object.fromEntries(INDUSTRIES.map(i=>[i.id,i]));
const A={ind:'fmcg',persona:null,sector:'all',q:'',sel:null,fkpi:{},roce:{...ROCE_BASE},linked:false,iq:null,tileFocus:null};
const SL={good:'On track',warn:'Watch',bad:'Act now'},SC={good:'#12855a',warn:'#e0a100',bad:'#d63a40'};
const kobj=(fid,i)=>{const r=KPIS[fid][i];return {fid,i,n:r[0],u:r[1],a:r[2],t:r[3],b:r[4],lv:r[5],p:r[6],def:r[7],fx:r[8],fq:r[9]};};
const fk=fid=>KPIS[fid].map((_,i)=>kobj(fid,i));
const ALLK=FUNCS.flatMap(f=>fk(f.id));
function kst(k){const den=Math.max(Math.abs(k.t),1),g=k.b==='h'?(k.t-k.a)/den:(k.a-k.t)/den;return g<=0?'good':g<=.25?'warn':'bad';}
function score(k){if(k.b==='h')return k.t?k.a/k.t*100:100;if(k.t===0)return k.a===0?100:100/(1+k.a);return k.t/k.a*100;}
const dec=v=>{v=Math.abs(v);if(Number.isInteger(v))return 0;return v>=100?0:v>=10?1:v<1?2:1;};
function kv(v,u,d){d=d??dec(v);const n=fmt(v,d);return u.startsWith('%')?n+'%':u==='₹ Cr'?'₹'+n+' Cr':u==='₹ L'?'₹'+n+' L':u==='×'?n+'×':u==='#'?n:n+' '+u;}
const ku=u=>u.startsWith('%')?'%':u==='₹ Cr'?'Cr':u==='₹ L'?'L':u==='×'?'×':u==='#'?'':u;
const kvp=(v,u)=>(u.startsWith('₹')?'₹':'')+fmt(v,dec(v));
function hash32(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){let a=hash32(seed);return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function series(k){const r=rng(k.fid+k.n),amp=Math.abs(k.a)*.035+.02,dir=kst(k)==='good'?-1:1,drift=(k.b==='h'?dir:-dir)*(.04+r()*.06);const s0=k.a*(1+drift);
  return Array.from({length:12},(_,i)=>i===11?k.a:s0+(k.a-s0)*i/11+(r()-.5)*2*amp);}
const REG=['West','South','North','East'];
function regions(k){const r=rng('rg'+k.fid+k.n);const v=REG.map(()=>k.a*(1+(r()-.5)*.18));const m=v.reduce((x,y)=>x+y)/4;return v.map(x=>x*k.a/m);}
const counts=ks=>ks.reduce((o,k)=>(o[kst(k)]++,o),{good:0,warn:0,bad:0});
const pOK=k=>!A.persona||k.p.includes(A.persona);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- views & tint ---------- */
function view(id){$$('.view').forEach(v=>v.classList.toggle('on',v.id===id));}
function tint(I){const r=document.documentElement.style;if(!I){['--c1','--c2','--c3','--c4','--c5'].forEach(k=>r.removeProperty(k));return;}
  r.setProperty('--c1',`color-mix(in srgb,${I.a} 90%,white)`);r.setProperty('--c2',`color-mix(in srgb,${I.b} 55%,white)`);r.setProperty('--c3',`color-mix(in srgb,${I.a} 55%,#ffd9c2)`);r.setProperty('--c4',`color-mix(in srgb,${I.b} 30%,#d9ccff)`);r.setProperty('--c5',`color-mix(in srgb,${I.a} 60%,white)`);}
const personaChips=()=>PERSONAS.map(([k,n,c])=>`<button class="chip${A.persona===k?' on':''}" data-persona="${k}"><i style="background:${c}"></i>${n}</button>`).join('');
const gbar=(crumbs,right='')=>`<div class="gbar glass"><a class="mark" data-href="#/"><b>IQ</b><span>Insights IQ</span></a><div class="crumbs">${crumbs}</div><div class="sp"></div>${right}</div>`;
const crumb=(...p)=>p.map((x,i)=>i===p.length-1?`<b>${x[0]}</b>`:`<a data-href="${x[1]}">${x[0]}</a>`).join('<i>/</i>');
const sib=(cur)=>{const I=INDM[A.ind],b=`#/i/${I.id}`;return [['value-chain','flow','Value chain'],['roce','tree','ROCE'],['kpis','book','KPIs']].map(([h,i,n])=>`<a class="gbtn${cur===h?' dk':''}" data-href="${b}/${h}">${ic(i)}${n}</a>`).join('')+`<a class="gbtn ai" data-href="${b}/iq/exec">${ic('spark')}Insight IQ</a>`;};

/* ======================= CATALOG ======================= */
function showCat(){view('v-cat');tint(null);renderCat();}
function card(I){return `<div class="ind glass${A.sel===I.id?' sel':''}" tabindex="0" role="button" data-id="${I.id}" aria-label="${I.n}: double-click or press Enter to open" style="--a:${I.a};--b:${I.b}">
  <div class="scene">${ic(I.i)}</div><span class="badge ${I.live?'b-live':'b-tpl'}"><i></i>${I.live?'Live':'Template'}</span>
  <div class="lab"><b>${I.n}</b><button class="go" data-open="${I.id}" aria-label="Open ${I.n}">${ic('arrow')}</button></div></div>`;}
function renderCat(){
  $('#secChips').innerHTML=[['all','All sectors'],...SECTORS.map(s=>[s.id,s.code])].map(([k,n])=>`<button class="chip${A.sector===k?' on':''}" data-sector="${k}" title="${k==='all'?'':SECTORS.find(s=>s.id===k).n}">${n}</button>`).join('');
  const band=s=>{const L=INDUSTRIES.filter(i=>i.s===s.id);return `<div class="bh"><span>${s.n}</span><span class="code">${s.code}</span><span class="ln"></span><small>${L.length} ${L.length>1?'industries':'industry'}</small></div><div class="cards">${L.map(card).join('')}</div>`;};
  $('#sectors').innerHTML=`<div class="band">${band(SECTORS[0])}</div><div class="band">${band(SECTORS[1])}</div><div class="band split"><div style="flex:2">${band(SECTORS[2])}</div><div style="flex:1">${band(SECTORS[3])}</div></div>`;
  filterCat();
}
function filterCat(){const q=A.q.trim().toLowerCase();let n=0;
  $$('.ind').forEach(c=>{const I=INDM[c.dataset.id],ok=(A.sector==='all'||I.s===A.sector)&&(!q||I.n.toLowerCase().includes(q)||SECTORS.find(s=>s.id===I.s).n.toLowerCase().includes(q));c.classList.toggle('dim',!ok);if(ok)n++;});
  $('#catCount').textContent=n===INDUSTRIES.length?`${INDUSTRIES.length} industries across ${SECTORS.length} sectors`:`${n} of ${INDUSTRIES.length} industries match`;}
const openInd=id=>{location.hash=`#/i/${id}`;};

/* ======================= INDUSTRY HUB ======================= */
function showHub(){const I=INDM[A.ind],live=!!I.live;view('v-hub');
  const c=counts(ALLK),iqs=counts(ALLK);
  const D=[
    {n:'Value chain',i:'flow',h:'value-chain',p:'FS',d:live?'Source → Make → Move → Market → Sell, with the functions and KPIs behind each step.':'The five stages of the '+I.n.toLowerCase()+' value chain, with the KPIs to track at each.',pk:live?[String(c.bad),'KPIs off target across 5 stages']:['5','stages to tailor']},
    {n:'ROCE drivers',i:'tree',h:'roce',p:'SB',d:'How margin and capital turns build return on capital, with levers you can move.',pk:live?['44.0%','ROCE · 2.34× capital turns']:['Template','driver tree']},
    {n:'KPI repository',i:'book',h:'kpis',p:'F',d:'Every KPI with its definition, formula, frequency, level and persona.',pk:[String(ALLK.length),'KPIs across 13 functions']}];
  const Q=[
    {n:'Strategic IQ',i:'compass',h:'iq/strat',p:'SB',tint:'#7c8cff',d:'Market size, competitors and peer comparatives.',pk:['5.9%','growth vs 7.89% market']},
    {n:'Financial IQ',i:'chart',h:'iq/fin',p:'SB',tint:'#3fd0a0',d:'Group P&L, Beverages unit economics, pricing and returns.',pk:['15.2%','PAT margin, a five-year high']},
    {n:'Operational IQ',i:'layers',h:'iq/ops',p:'F',tint:'#ffad5c',d:'Thirteen functions, each with a dashboard and KPI journey.',pk:[String(iqs.bad),'KPIs to act on now']}];
  const door=(o,iq)=>{const rec=A.persona&&o.p.includes(A.persona),dim=A.persona&&!rec;
    return `<a class="door glass${iq?' iq':''}${rec?' rec':''}${dim?' dim':''}" data-href="#/i/${I.id}/${o.h}" tabindex="0" style="--tint:${o.tint||'#9fb0ff'}">
      ${iq&&!live?'<span class="badge b-tpl tag2"><i></i>Not connected</span>':''}${rec?'<span class="badge b-l1 tag2">For you</span>':''}
      <span class="ic" style="color:${o.tint||'#3b4fd8'}">${ic(o.i)}</span><h3>${o.n}</h3><p>${o.d}</p>
      <div class="peek">${live||!iq?`<b>${o.pk[0]}</b><span>${o.pk[1]}</span>`:'<span>Goes live once data is connected</span>'}</div>
      <span class="open">Open ${ic('arrow')}</span></a>`;};
  $('#v-hub').innerHTML=`<div class="hero">
      <a class="gbtn back" data-href="#/">${ic('back')}All industries</a>
      <svg class="i hero-art" viewBox="0 0 24 24" style="--art:${I.b}">${ICON[I.i]}</svg>
      <div class="eyebrow">${I.n} · industry hub</div>
      <h1>${live?'Business':I.n}<span>Intelligence Hub</span></h1>
      <p class="lede">${live?'One place to see how Company ABC competes, earns and operates. Open a door for the value chain, the ROCE drivers or the KPI library, or go straight to the Insight IQ dashboards.':`A template hub for ${I.n.toLowerCase()}. The value chain and KPI library are ready to tailor; the Insight IQ dashboards go live once company data is connected.`}</p>
      <div class="stats"><div><b>3</b><span>Personas</span></div><div><b>13</b><span>Functions</span></div><div><b>${ALLK.length}</b><span>KPIs covered</span></div></div>
      <div class="pers"><div class="eyebrow">View as</div><div class="chips">${personaChips()}</div></div>
      <div class="foot">${live?'Company ABC · FY24 · demo with illustrative data':'Template · structure only, no company data'}</div>
    </div>
    <div class="doors">
      <div class="dsec"><div><h2>Explore the business</h2><p>Structure, returns and the KPI library</p></div></div>
      <div class="drow">${D.map(o=>door(o,0)).join('')}</div>
      <div class="dsec"><div><h2>Insight IQ dashboards</h2><p>${live?'Strategy, finance and operations, stitched into one story':'Available for FMCG today'}</p></div>${live?`<a class="gbtn ai" data-href="#/i/${I.id}/iq/exec">${ic('spark')}Start with the overview</a>`:`<a class="gbtn" data-href="#/i/fmcg">Open the FMCG demo ${ic('arrow')}</a>`}</div>
      <div class="drow">${Q.map(o=>door(o,1)).join('')}</div>
    </div>`;
}

/* ======================= VALUE CHAIN ======================= */
function showVC(){const I=INDM[A.ind];view('v-vc');const b=`#/i/${I.id}`;
  const top=gbar(crumb(['Industries','#/'],[I.n,b],['Value chain']),sib('value-chain'));
  if(!I.live){$('#v-vc').innerHTML=top+`<div class="pg"><div class="pg-h"><div><div class="eyebrow">${I.n} · template</div><h1>The ${I.n.toLowerCase()} value chain in five stages</h1><p>Example KPIs per stage · map functions, owners and data sources during discovery</p></div></div>
    <div class="vct">${I.vc.map((s,j)=>`<div class="stage glass" style="--a:${I.a};--b:${I.b}"><span class="no">0${j+1}</span><span class="ic">${ic(I.i)}</span><h3>${s[0]}</h3><p>Stage ${j+1} of 5 · example KPIs</p><div class="kp">${s[1].split(' · ').map(k=>`<span>${k}</span>`).join('')}</div><div class="todo">${['Owner function','Data source','Target and frequency'].map(t=>`<span>${t}</span>`).join('')}</div><span class="arr">${ic('arrow')}</span></div>`).join('')}</div>
    <div class="pane glass steps"><h3>How a template goes live</h3><div class="sub">Four steps take ${I.n.toLowerCase()} from this template to live Insight IQ dashboards, as FMCG is today</div>
      <ol>${[['Map','Confirm the stages, functions and KPIs with each function head'],['Connect','Point each KPI at its source system and refresh frequency'],['Target','Set targets and the persona who owns each KPI'],['Publish','Switch on Strategic, Financial and Operational IQ']].map((x,i)=>`<li><b><i>${i+1}</i>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>
      <a class="gbtn dk" data-href="#/i/fmcg/value-chain" style="align-self:flex-start;margin-top:auto">See the live FMCG value chain ${ic('arrow')}</a></div></div>`;return;}
  const stK=s=>s.fns.flatMap(f=>fk(f));
  const sc=VC_FMCG.map(s=>({s,c:counts(stK(s))}));const worst=[...sc].sort((x,y)=>(y.c.bad/(y.c.bad+y.c.warn+y.c.good))-(x.c.bad/(x.c.bad+x.c.warn+x.c.good)));
  const li=([f,i])=>{const k=kobj(f,i),s=kst(k);return `<li data-href="${b}/iq/ops/${f}/${i}" title="${esc(k.def)}"><i style="background:${SC[s]}"></i><span>${k.n}</span><b>${kv(k.a,k.u)}<small>/ ${kvp(k.t,k.u)}</small></b></li>`;};
  $('#v-vc').innerHTML=top+`<div class="pg">
    <div class="pg-h"><div><div class="eyebrow">FMCG · Company ABC</div><h1>Value leaks most in ${worst[0].s.n} and ${worst[1].s.n}</h1><p>Five stages, the functions that run them and the KPIs that show how each is doing · click a KPI or function to open its dashboard</p></div>
      <div class="r">${Object.entries(SL).map(([k,n])=>`<span class="sdot s-${k}">${n}</span>`).join('')}</div></div>
    <div class="vc">${VC_FMCG.map((s,j)=>`<div class="stage glass" style="--a:${s.a};--b:${s.b}"><span class="no">0${j+1}</span><span class="ic">${ic(s.i)}</span><h3>${s.n}</h3><div class="q">${s.q}</div>
      <div class="fns">${s.fns.map(f=>`<button data-href="${b}/iq/ops/${f}">${FN[f].n}</button>`).join('')}</div>
      <ul>${s.k.map(li).join('')}</ul>
      <div class="call">${ic('spark')}<span>${s.call}${s.deep?` · <a data-href="${b}/iq/ops/supply" style="font-weight:800;cursor:pointer">deep dive →</a>`:''}</span></div><span class="arr">${ic('arrow')}</span></div>`).join('')}</div>
    <div class="vc-low">
      <div class="pane glass"><h3>${worst[0].s.n} has the highest share of KPIs off target</h3><div class="sub">All KPIs of the functions in each stage, by status</div><div class="fig" id="f-vcs"></div></div>
      <div class="pane glass"><h3>Enablers across the chain</h3><div class="sub">Functions that support every stage · dots = KPIs by status</div>
        <div class="ens">${ENABLERS.map(f=>{const K=fk(f),c=counts(K);return `<div class="en" data-href="${b}/iq/ops/${f==='finance'?'finance':f}"><span class="ic">${ic(FN[f].i)}</span><b>${FN[f].n.split(':')[0]}</b><span>${c.good} of ${K.length} on track</span><div class="dots">${K.map(k=>`<i style="background:${SC[kst(k)]}" title="${esc(k.n)}"></i>`).join('')}</div></div>`;}).join('')}</div></div>
    </div></div>`;
  requestAnimationFrame(()=>{const el=$('#f-vcs');if(!el)return;const {svg,W,H}=fit(el);const row=Math.min(34,H/5),x0=70,x1=W-70;
    sc.forEach((o,i)=>{const cy=i*row+row/2,tot=o.c.good+o.c.warn+o.c.bad;let x=x0;T(svg,x0-10,cy+4,o.s.n,{class:'lb','text-anchor':'end'});
      ['bad','warn','good'].forEach(k=>{const w=o.c[k]/tot*(x1-x0);if(w>0){const r=S('rect',{x,y:cy-9,width:Math.max(0,w-2),height:18,rx:5,fill:SC[k],class:'gx',opacity:k==='good'?.85:1},svg);hov(r,()=>`<b>${o.s.n}</b>${tr(SC[k],SL[k],o.c[k]+' KPIs')}`);if(w>22)T(svg,x+w/2-1,cy+4,o.c[k],{class:'il','text-anchor':'middle'});}x+=w;});
      T(svg,x1+8,cy+4,`${Math.round(o.c.bad/tot*100)}% act`,{class:'vl hl'});});});
}

/* ======================= ROCE DRIVERS ======================= */
function rc(s){const cogs=s.rev*(1-s.gm/100),ebitp=s.gm-s.ap-s.emp-s.opex-s.da,ebit=s.rev*ebitp/100,inv=cogs*s.invd/365,rec=s.rev*s.recd/365,pay=cogs*s.payd/365,nwc=inv+rec-pay,ce=s.fa+nwc+s.oth,turns=s.rev/ce;return {...s,cogs,ebitp,ebit,inv,rec,pay,nwc,ce,turns,roce:ebit/ce*100};}
const RT=[ // id, label, col, parent, value fn, fmt, lever key, better
  ['roce','ROCE',0,null,m=>m.roce,v=>fmt(v,1)+'%',null,'h'],
  ['ebit','EBIT margin',1,'roce',m=>m.ebitp,v=>fmt(v,1)+'%',null,'h'],
  ['turns','Capital turns',1,'roce',m=>m.turns,v=>fmt(v,2)+'×',null,'h'],
  ['gm','Gross margin',2,'ebit',m=>m.gm,v=>fmt(v,1)+'%','gm','h'],
  ['ap','A&P spend',2,'ebit',m=>m.ap,v=>fmt(v,1)+'%','ap','l'],
  ['emp','Employee cost',2,'ebit',m=>m.emp,v=>fmt(v,1)+'%',null,'l'],
  ['opex','Other opex',2,'ebit',m=>m.opex,v=>fmt(v,1)+'%',null,'l'],
  ['da','Depreciation',2,'ebit',m=>m.da,v=>fmt(v,1)+'%',null,'l'],
  ['rev','Revenue',2,'turns',m=>m.rev,v=>'₹'+fmt(v)+' Cr',null,'h'],
  ['ce','Capital employed',2,'turns',m=>m.ce,v=>'₹'+fmt(v)+' Cr',null,'l'],
  ['fa','Net fixed assets',3,'ce',m=>m.fa,v=>'₹'+fmt(v)+' Cr',null,'l'],
  ['nwc','Net working capital',3,'ce',m=>m.nwc,v=>'₹'+fmt(v)+' Cr',null,'l'],
  ['inv','Inventory days',4,'nwc',m=>m.invd,v=>fmt(v)+' d','invd','l'],
  ['rec','Receivable days',4,'nwc',m=>m.recd,v=>fmt(v)+' d','recd','l'],
  ['pay','Payable days',4,'nwc',m=>m.payd,v=>fmt(v)+' d','payd','h'],
  ['oth','Other capital',3,'ce',m=>m.oth,v=>'₹'+fmt(v)+' Cr',null,'l']];
const LEV=[['gm','Gross margin',44,56,.5,v=>fmt(v,1)+'%',1,'+1 pt gross margin'],['ap','A&P spend',6,12,.1,v=>fmt(v,1)+'%',-1,'−1 pt A&P'],['invd','Inventory days',40,90,1,v=>v+' d',-10,'−10 inventory days'],['recd','Receivable days',15,45,1,v=>v+' d',-5,'−5 receivable days'],['payd','Payable days',40,90,1,v=>v+' d',5,'+5 payable days']];
function showRoce(){const I=INDM[A.ind];view('v-roce');const b=`#/i/${I.id}`;
  $('#v-roce').innerHTML=gbar(crumb(['Industries','#/'],[I.n,b],['ROCE drivers']),sib('roce'))+`<div class="pg">
    <div class="pg-h"><div><div class="eyebrow">${I.live?'FMCG · Company ABC · FY24':I.n+' · template with FMCG figures'}</div><h1 id="roceH">ROCE of 44% rests on margin; capital turns are the lever</h1><p>Return on capital employed = EBIT margin × capital turns · gold = levers you can move on the right</p></div>
      <div class="r"><button class="gbtn" id="lkBtn">${ic('link')}Linked ROCE visual</button><button class="gbtn" id="rsBtn">${ic('reset')}Reset levers</button></div></div>
    <div class="roce"><div class="pane glass"><h3>Driver tree</h3><div class="sub">Base vs scenario · blue ring = changed by a lever</div><div class="tree" id="tree"></div>
        <div class="linked${A.linked?' on':''}" id="linked">${ROCE_EMBED_URL?`<iframe src="${esc(ROCE_EMBED_URL)}" title="ROCE visual"></iframe>`:`<b>Your existing ROCE visual goes here</b><span>Set <code>ROCE_EMBED_URL</code> at the top of the app script to embed it in this pane and in the Financial IQ tile.</span><button class="gbtn" id="lkClose">Back to the driver tree</button>`}</div></div>
      <div class="pane glass" id="levers"><h3>Scenario</h3><div class="sub">Move a lever; the tree and ROCE update</div><div class="res" id="rres"></div><div id="lv"></div><h3 style="margin-top:8px">Which lever moves ROCE most?</h3><div class="sub">ROCE gain from one favourable step, from base</div><div class="fig" id="f-sens"></div></div></div></div>`;
  const lv=$('#lv');LEV.forEach(([k,l,mn,mx,stp,f])=>{const inp=slider(lv,{id:'rv'+k,label:l,min:mn,max:mx,step:stp,value:A.roce[k],f,base:ROCE_BASE[k]});inp.addEventListener('input',()=>{A.roce[k]=+inp.value;drawTree();});});
  $('#rsBtn').onclick=()=>{A.roce={...ROCE_BASE};showRoce();};
  $('#lkBtn').onclick=()=>{A.linked=!A.linked;$('#linked').classList.toggle('on',A.linked);};
  const lc=$('#lkClose');if(lc)lc.onclick=()=>{A.linked=false;$('#linked').classList.remove('on');};
  requestAnimationFrame(()=>{layoutTree();drawTree();
    const b0=rc(ROCE_BASE).roce;hBars($('#f-sens'),{data:LEV.map(([k,,,,,,d,n])=>({l:n,v:rc({...ROCE_BASE,[k]:ROCE_BASE[k]+d}).roce-b0,hl:true})).sort((x,y)=>y.v-x.v),f:v=>'+'+fmt(v,1)+' pts',lw:132});});
}
function layoutTree(){const el=$('#tree');if(!el)return;const W=el.clientWidth,H=el.clientHeight;
  const kids=id=>RT.filter(r=>r[3]===id).map(r=>r[0]);const leaves=[];const walk=id=>{const k=kids(id);if(!k.length)leaves.push(id);k.forEach(walk);};walk('roce');
  const y={},rowH=H/leaves.length;leaves.forEach((id,i)=>y[id]=i*rowH+rowH/2);
  const setY=id=>{const k=kids(id);if(k.length){k.forEach(setY);y[id]=k.reduce((a,c)=>a+y[c],0)/k.length;}};setY('roce');
  const cols=5,nw=Math.min(178,(W-16)/cols-26),cw=(W-nw)/(cols-1),nh=Math.min(46,rowH-6);
  el.innerHTML='<svg class="links"></svg>'+RT.map(r=>{const h=r[0]==='roce'?Math.max(nh+18,60):nh;return `<div class="node${r[0]==='roce'?' root':r[2]===1?' l1':''}${r[6]?' lev':''}" id="n-${r[0]}" style="left:${r[2]*cw}px;top:${y[r[0]]-h/2}px;width:${nw}px;height:${h}px"><span>${r[1]}</span><b></b></div>`;}).join('');
  const svg=$('svg.links',el);RT.filter(r=>r[3]).forEach(r=>{const p=RT.find(q=>q[0]===r[3]);const x1=p[2]*cw+nw,y1=y[p[0]],x2=r[2]*cw,y2=y[r[0]],mx=(x1+x2)/2;S('path',{d:`M${x1},${y1}C${mx},${y1} ${mx},${y2} ${x2},${y2}`},svg);});}
function drawTree(){const m=rc(A.roce),m0=rc(ROCE_BASE);
  RT.forEach(([id,,, ,vf,f,,bt])=>{const n=$('#n-'+id);if(!n)return;const v=vf(m),v0=vf(m0),d=v-v0,ch=Math.abs(d)>1e-6;const good=bt==='h'?d>0:d<0;
    $('b',n).innerHTML=f(v)+(ch?`<small style="color:${id==='roce'?(good?'#9ff0c4':'#ffb3b3'):(good?'var(--good)':'var(--bad)')}">${d>0?'▲':'▼'}${id==='turns'?fmt(Math.abs(d),2):id==='roce'||id==='ebit'||['gm','ap','emp','opex','da'].includes(id)?fmt(Math.abs(d),1):fmt(Math.abs(d))}</small>`:'');n.classList.toggle('chg',ch&&id!=='roce');});
  $('#rres').innerHTML=`<div class="hi"><span>ROCE · scenario</span><b>${fmt(m.roce,1)}%</b></div><div><span>Base · peer median ${pm('roce')}%</span><b>${fmt(m0.roce,1)}%</b></div><div><span>EBIT margin</span><b>${fmt(m.ebitp,1)}%</b></div><div><span>Capital turns</span><b>${fmt(m.turns,2)}×</b></div>`;
  const d=m.roce-m0.roce;$('#roceH').textContent=Math.abs(d)<.05?'ROCE of 44% rests on margin; capital turns are the lever':`This scenario ${d>0?'lifts':'cuts'} ROCE by ${fmt(Math.abs(d),1)} pts to ${fmt(m.roce,1)}%`;}

/* ======================= KPI REPOSITORY ======================= */
const KF={q:'',fn:'all',lv:'all'};
function showKpi(){const I=INDM[A.ind];view('v-kpi');const b=`#/i/${I.id}`;
  $('#v-kpi').innerHTML=gbar(crumb(['Industries','#/'],[I.n,b],['KPI repository']),sib('kpis'))+`<div class="pg">
    <div class="pg-h"><div><div class="eyebrow">${I.live?'FMCG · Company ABC':I.n+' · cross-industry library (from FMCG)'}</div><h1>KPI repository</h1><p id="kcount"></p></div>
      <div class="r kfil"><label class="search glass" style="width:230px;height:36px">${ic('search')}<input id="kq" placeholder="Search KPIs" value="${esc(KF.q)}" aria-label="Search KPIs"></label>
        <select class="gsel" id="kfn" aria-label="Function"><option value="all">All functions</option>${FUNCS.map(f=>`<option value="${f.id}"${KF.fn===f.id?' selected':''}>${f.n}</option>`).join('')}</select>
        <div class="seg" id="klv"></div><div class="chips">${personaChips()}</div></div></div>
    <div class="pane glass" style="flex:1;padding:6px 8px"><div class="ktab" id="ktab"></div></div></div>`;
  seg($('#klv'),[['all','All levels'],['1','L1 foundational'],['2','L2–3 advanced']],KF.lv,k=>{KF.lv=k;kTable();});
  $('#kq').oninput=e=>{KF.q=e.target.value;kTable();};$('#kfn').onchange=e=>{KF.fn=e.target.value;kTable();};kTable();}
function kTable(){const I=INDM[A.ind],live=!!I.live,q=KF.q.trim().toLowerCase();
  const rows=ALLK.filter(k=>(KF.fn==='all'||k.fid===KF.fn)&&(KF.lv==='all'||String(k.lv)===KF.lv)&&pOK(k)&&(!q||(k.n+' '+k.def+' '+FN[k.fid].n).toLowerCase().includes(q)));
  $('#kcount').textContent=`${rows.length} of ${ALLK.length} KPIs across ${new Set(rows.map(r=>r.fid)).size} functions · definition, formula, frequency, level, persona${live?' and current status':''}${live?' · click a row to open its dashboard':''}`;
  $('#ktab').innerHTML=`<table><thead><tr><th>KPI</th><th>Function</th><th>Definition</th><th>Formula</th><th>Frequency</th><th>Level</th><th>Personas</th>${live?'<th class="n">Actual</th><th class="n">Target</th><th>Status</th>':''}</tr></thead><tbody>${rows.map(k=>{const s=kst(k);return `<tr${live?` data-href="#/i/${I.id}/iq/ops/${k.fid}/${k.i}"`:''}><td class="nw"><b>${k.n}</b></td><td class="nw">${FN[k.fid].n.split(':')[0]}</td><td class="def">${k.def}</td><td class="fx">${k.fx}</td><td class="nw">${k.fq}</td><td class="nw"><span class="badge ${k.lv===1?'b-l1':'b-l2'}">${k.lv===1?'L1':'L2–3'}</span></td><td class="nw"><span class="pd">${PERSONAS.map(([p])=>`<i class="${k.p.includes(p)?'on':''}" title="${PERSONAS.find(x=>x[0]===p)[1]}">${p==='F'?'FH':p==='S'?'SL':'BD'}</i>`).join('')}</span></td>${live?`<td class="n nw"><b>${kv(k.a,k.u)}</b></td><td class="n nw">${kv(k.t,k.u)}</td><td class="nw"><span class="sdot s-${s}">${SL[s]}</span></td>`:''}</tr>`;}).join('')||`<tr><td colspan="10" style="padding:30px;text-align:center;color:var(--ink3)">No KPIs match these filters</td></tr>`}</tbody></table>`;}

/* ======================= INSIGHT IQ ======================= */
const STG={exec:{n:1,t:'Overview',i:'grid',q:'What is the one story across strategy, finance and operations?'},strat:{n:2,t:'Strategic IQ',i:'compass',q:'Where do we play, and how do we compare with peers?'},
  fin:{n:3,t:'Financial IQ',i:'chart',q:'How do we earn, and where is margin leaking?'},ops:{n:4,t:'Operational IQ',i:'layers',q:'Which functions are on track, and what needs action now?'}};
const TM={'t-story':'warn','t-peer':'warn','t-watch':'bad','t-map':'bad','t-pat':'warn','t-gap':'bad','t-trend':'warn','t-cat':'bad','t-eb':'bad','t-bridge':'bad','t-price':'warn','t-roce':'good','t-age':'bad','t-city':'warn','t-svc':'bad','t-frt':'bad','t-liq':'good'};
function showEmpty(){const I=INDM[A.ind];view('v-empty');$('#v-empty').innerHTML=gbar(crumb(['Industries','#/'],[I.n,`#/i/${I.id}`],['Insight IQ']),sib(''))+`<div class="empty"><div class="pane glass"><span class="door"><span class="ic" style="color:#3b4fd8;font-size:24px">${ic('spark')}</span></span><h2>Insight IQ for ${I.n} isn't connected yet</h2><p>The dashboards go live once company data is mapped to the KPI repository. The FMCG demo shows what you get.</p><div style="display:flex;gap:8px;justify-content:center"><a class="gbtn dk" data-href="#/i/fmcg/iq/exec">Open the FMCG demo</a><a class="gbtn" data-href="#/i/${I.id}">Back to the hub</a></div></div></div>`;}
function showIQ(stage,fid,kIdx){if(!STG[stage])stage='exec';if(stage==='ops'&&fid==='finance'){location.replace(`#/i/${A.ind}/iq/fin`);return;}
  if(fid&&!FN[fid])fid=null;view('v-iq');const I=INDM[A.ind],b=`#/i/${I.id}`;
  if(fid&&kIdx!==undefined&&KPIS[fid][+kIdx])A.fkpi[fid]=+kIdx;
  const pg=stage!=='ops'?'p-'+stage:!fid?'p-hub':fid==='supply'?'p-ops':'p-fn';A.iq={stage,fid,pg};
  const ord=['exec','strat','fin','ops'],si=ord.indexOf(stage);
  $('#rail').innerHTML=`<a class="mark" data-href="#/" title="All industries"><b>IQ</b></a><div style="height:10px"></div><button class="stp home" data-href="${b}" title="${I.n} hub"><span class="n">${ic('home')}</span>Hub</button>`+
    ord.map((k,j)=>`<div class="vl2"></div><button class="stp${k===stage?' on':j<si?' done':''}" data-href="${b}/iq/${k}"><span class="n">${STG[k].n}</span>${STG[k].t.replace(' IQ','')}</button>`).join('')+`<div class="sp"></div>`;
  $('#iqtop').innerHTML=`<div class="brand2">Insight IQ<small>${I.n} · Company ABC</small></div><div class="crumbs">${crumb(['Industries','#/'],[I.n,b],...(fid?[[STG.ops.t,b+'/iq/ops'],[FN[fid].n]]:[[STG[stage].t]]))}</div><div class="sp"></div>
    <span class="fchip">Period <b class="y">FY24</b></span><span class="fchip">Units <b>₹ Cr</b></span><span class="fchip">Peers <b>5 listed</b></span><button class="gbtn ai" id="askBtn">${ic('spark')}Ask IQ</button>`;
  const S2=STG[stage],prev=ord[si-1],next=ord[si+1];
  $('#stagebar').innerHTML=`<div class="sb">STAGE <b>${S2.n}</b></div><h2>${fid?S2.t+' · '+FN[fid].n:S2.t}</h2><q>${fid?FN[fid].d:S2.q}</q><div class="r">${fid?`<button class="nchip" data-href="${b}/iq/ops">← All functions</button><button class="nchip" data-href="${b}/kpis">KPI repository</button>`:(prev?`<button class="nchip" data-href="${b}/iq/${prev}">← ${STG[prev].t}</button>`:`<button class="nchip" data-href="${b}">← Hub</button>`)+(next?`<button class="nchip fw" data-href="${b}/iq/${next}">Feeds ${STG[next].n} · ${STG[next].t} →</button>`:`<button class="nchip fw" data-href="${b}/value-chain">Value chain →</button>`)}</div>`;
  $('#askBtn').onclick=()=>openDrill('ask');
  $$('#iqmain .page').forEach(s=>s.classList.toggle('on',s.id===pg));
  requestAnimationFrame(renderIQ);}
function renderIQ(){if(!A.iq)return;const {pg,fid}=A.iq;
  ({'p-exec':pExec,'p-strat':pStrat,'p-fin':pFin,'p-ops':pOps,'p-hub':pHub,'p-fn':()=>pFn(fid)})[pg]();
  if(pg==='p-fin'){const r=$('#roceOpen');r.innerHTML='↗ Drivers';r.onclick=e=>{e.stopPropagation();location.hash=`#/i/${A.ind}/roce`;};}
  decorate($('#'+pg));}
function decorate(p){$$('.tile',p).forEach(t=>{const th=$('.th',t);if(!th)return;let m=$('.meta',th);if(!m){m=document.createElement('div');m.className='meta';const db=$('.dbtn',th);th.insertBefore(m,db||null);}
  const cls=[...t.classList].find(c=>c.startsWith('t-')),s=t.dataset.st||TM[cls];m.innerHTML=(s?`<span class="stt ${s}">${SL[s]}</span>`:'')+`<button class="spk" title="Ask IQ about this tile" aria-label="Ask IQ about this tile">${ic('spark')}</button>`;
  $('.spk',m).onclick=e=>{e.stopPropagation();A.tileFocus=t;openDrill('ask');};$('.spk',m).ondblclick=e=>e.stopPropagation();});}

/* ---------- Operational IQ: function hub ---------- */
function pHub(){const b=`#/i/${A.ind}`;const K=ALLK.filter(pOK),c=counts(K),tot=K.length;
  $('#fhub').innerHTML=`<div class="fhub-h"><div><h1>${c.bad} of ${tot} operational KPIs need action now${A.persona?` · ${PERSONAS.find(p=>p[0]===A.persona)[1]} view`:''}</h1><p>Thirteen functions in scope · a dashboard and a KPI journey each · built for three persona views</p></div><div class="r chips">${personaChips()}</div></div>
    <div class="fgrid">${FUNCS.map(f=>{const fc=counts(fk(f.id).filter(pOK));return `<div class="fcard glass" tabindex="0" role="link" data-href="${b}/iq/ops/${f.id}" style="--tb:${f.tb};--tc:${f.tc}">
      ${f.id==='supply'?'<span class="badge b-l2">Deep dive</span>':f.id==='finance'?'<span class="badge b-l1">Financial IQ</span>':''}
      <span class="ic">${ic(f.i)}</span><h3>${f.n}</h3><p>${f.d}</p>
      <div class="sm">${fc.bad?`<span class="sdot s-bad">${fc.bad} act</span>`:''}${fc.warn?`<span class="sdot s-warn">${fc.warn} watch</span>`:''}${fc.good?`<span class="sdot s-good">${fc.good} on track</span>`:''}</div>
      <span class="open">Open ${f.id==='finance'?'Financial IQ':'dashboard'} ${ic('arrow')}</span></div>`;}).join('')}
      <div class="fcard glass sum"><span class="ic" style="--tb:#fff4d6;--tc:#b07800">${ic('spark')}</span><h3>Status across all KPIs</h3>
        <div class="sbar">${['bad','warn','good'].map(k=>`<i style="flex:${c[k]};background:${SC[k]}"></i>`).join('')}</div>
        <div class="slist">${['bad','warn','good'].map(k=>`<div><span class="sdot s-${k}">${SL[k]}</span><b>${c[k]} · ${Math.round(c[k]/tot*100)}%</b></div>`).join('')}</div></div>
      <div class="fcard glass" data-href="${b}/value-chain" style="--tb:#e9e3ff;--tc:#5b3db8"><span class="ic">${ic('flow')}</span><h3>See it on the value chain</h3><p>How these functions line up from Source to Sell, and where value leaks.</p><span class="open" style="margin-top:auto">Open value chain ${ic('arrow')}</span></div>
    </div>`;}

/* ---------- Operational IQ: generic function dashboard ---------- */
function pFn(fid){const f=FN[fid],K=fk(fid);let si=A.fkpi[fid];if(si===undefined){si=K.map((k,i)=>[score(k),i]).sort((a,b)=>a[0]-b[0])[0][1];A.fkpi[fid]=si;}
  const k=K[si],ks=kst(k),c=counts(K),worst=[...K].sort((a,b)=>score(a)-score(b))[0],best=[...K].sort((a,b)=>score(b)-score(a))[0];
  $('#fn-h').textContent=c.bad?`${c.bad} of ${K.length} ${f.n.split(':')[0]} KPIs need action; ${worst.n} is furthest from target`:`${f.n} is on track on ${c.good} of ${K.length} KPIs`;
  $('#k-fn').innerHTML=K.map((x,i)=>{const s=kst(x);return `<div class="kpi pick${i===si?' sel':''}" data-k="${i}" tabindex="0" role="button" aria-label="Chart ${esc(x.n)}"><span class="sd" style="background:${SC[s]}"></span><div class="l">${x.n}</div><div class="v">${kvp(x.a,x.u)}${ku(x.u)?`<small>${ku(x.u)}</small>`:''}</div><div class="d" style="color:${s==='good'?'var(--good)':s==='warn'?'#b26a00':'var(--bad)'}">${s==='good'?'▲':'▼'} target ${kv(x.t,x.u)}</div></div>`;}).join('');
  $$('#k-fn .kpi').forEach(e=>{const go=()=>{A.fkpi[fid]=+e.dataset.k;pFn(fid);decorate($('#p-fn'));};e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter')go();};});
  const sv=series(k),fv=v=>kv(v,k.u),lo=Math.min(...sv,k.t),hi=Math.max(...sv,k.t),pad=(hi-lo)*.15||Math.abs(hi)*.1||1;
  const first=sv[0],chg=k.a-first,up=chg>0,goodDir=(k.b==='h')===up;
  $('#fn-tr-h').textContent=`${k.n} ${Math.abs(chg)<Math.abs(k.a)*.01?'held flat':up?'rose':'fell'} over the year and is ${ks==='good'?'on target':(k.u.startsWith('%')?fmt(Math.abs(k.a-k.t),dec(k.a-k.t))+' pts':kv(Math.abs(k.a-k.t),k.u))+' off target'}`;
  $('#fn-tr-p').textContent=`FY24 monthly · ${k.u} · dashed = target ${kv(k.t,k.u)} · ${k.b==='h'?'higher':'lower'} is better`;
  $('.t-ftr').dataset.st=ks;
  legend($('#lg-ftr'),[[C.brick,k.n,1],['#8a94a8','Target',1]]);
  lines($('#f-ftr'),{x:SVC.m,series:[{n:k.n.length>14?'Actual':k.n,c:C.brick,v:sv,w:2.6}],f:fv,af:v=>fmt(v,dec(v)),lo:lo-pad,hi:hi+pad,refs:[{v:k.t}],mr:96});
  const rv=regions(k),ri=rv.map((v,i)=>[v,i]),bestR=[...ri].sort((a,b)=>k.b==='h'?b[0]-a[0]:a[0]-b[0]);
  $('#fn-rg-h').textContent=`${REG[bestR[0][1]]} leads and ${REG[bestR[3][1]]} lags on ${k.n}`;$('#fn-rg-p').textContent=`FY24 by region · ${k.u} · dashed = target · blue = furthest from target`;
  hBars($('#f-freg'),{data:ri.map(([v,i])=>({l:REG[i],v,hl:i===bestR[3][1]})).sort((a,b)=>b.v-a.v),f:fv,ref:{v:k.t,lab:'target '+kv(k.t,k.u)},lw:70});
  const spark=x=>{const v=series(x),lo2=Math.min(...v),hi2=Math.max(...v),w=64,h=18;return `<svg width="${w}" height="${h}" viewBox="-2 -2 ${w+4} ${h+4}"><polyline points="${v.map((y,i)=>`${i/11*w},${h-(y-lo2)/(hi2-lo2||1)*h}`).join(' ')}" fill="none" stroke="${SC[kst(x)]}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;};
  $('#f-fsc').innerHTML=`<table class="fsc"><thead><tr><th>KPI</th><th>Level</th><th class="n">Actual</th><th class="n">Target</th><th>12 months</th><th>Status</th></tr></thead><tbody>${K.map((x,i)=>{const s=kst(x);return `<tr data-k="${i}" class="${i===si?'sel':''}${pOK(x)?'':' off'}"><td><b>${x.n}</b></td><td><span class="badge ${x.lv===1?'b-l1':'b-l2'}">${x.lv===1?'L1':'L2–3'}</span></td><td class="n"><b>${kv(x.a,x.u)}</b></td><td class="n">${kv(x.t,x.u)}</td><td>${spark(x)}</td><td><span class="sdot s-${s}">${SL[s]}</span></td></tr>`;}).join('')}</tbody></table>`;
  $$('#f-fsc tr[data-k]').forEach(r=>r.onclick=()=>{A.fkpi[fid]=+r.dataset.k;pFn(fid);decorate($('#p-fn'));});
  $('#fn-sc-h').textContent=`KPI scorecard: ${c.good} on track, ${c.warn} on watch, ${c.bad} to act on`;
  $('#fn-gp-h').textContent=`${worst.n} is the widest gap, at ${fmt(Math.max(0,score(worst)),0)}% of target`;
  {const el=$('#f-fgap');const {svg,W,H}=fit(el);const rows=[...K].sort((a,b)=>score(a)-score(b));const row=Math.min(30,H/rows.length),lw=150,x0=lw,x1=W-48,mx=130,X=v=>x0+Math.max(0,Math.min(mx,v))/mx*(x1-x0);
   rows.forEach((x,i)=>{const cy=i*row+row/2,s=kst(x),sc2=score(x);T(svg,x0-10,cy+4,x.n,{class:'lb'+(x===k?' hl':''),'text-anchor':'end'});
     const p=S('path',{d:hbar(x0,X(sc2),cy-7,14),fill:SC[s],class:'gx',style:`animation-delay:${i*40}ms`},svg);T(svg,X(sc2)+6,cy+4,fmt(Math.max(0,sc2),0)+'%',{class:'vl'});
     hov(p,()=>`<b>${x.n}</b>${tr(SC[s],'Actual',kv(x.a,x.u))}${tr('#8a94a8','Target',kv(x.t,x.u))}<span>${fmt(Math.max(0,sc2),0)}% of target · ${SL[s]}</span>`,()=>{A.fkpi[fid]=K.indexOf(x);pFn(fid);decorate($('#p-fn'));});});
   const xr=X(100);S('line',{x1:xr,x2:xr,y1:0,y2:H,class:'rf'},svg);S('line',{x1:x0,x2:x0,y1:0,y2:H,class:'bl'},svg);}
  $('#fn-ins').innerHTML=`${ic('spark')}<span><b>${worst.n}</b> at ${kv(worst.a,worst.u)} against a target of ${kv(worst.t,worst.u)} is the first thing to fix; <b>${best.n}</b> is the strongest at ${fmt(Math.min(score(best),999),0)}% of target.</span>`;}

/* ---------- extra drill-throughs ---------- */
DRILL.fdef={k:'Operational IQ · drill-through',t:'',s:'',r:(el)=>{const fid=A.iq&&A.iq.fid;if(!fid)return;const f=FN[fid];$('#dt').textContent=`${f.n}: KPI definitions`;$('#ds').textContent='From the KPI repository · level, personas, formula and frequency';
  el.innerHTML=box('c12',[`${fk(fid).length} KPIs tracked for ${f.n}`,'L1 = foundational, reviewed by function heads · L2–3 = advanced, used for diagnosis'],`<div class="tw"><table><thead><tr><th>KPI</th><th>Definition</th><th>Formula</th><th>Frequency</th><th>Level</th><th class="n">Actual</th><th class="n">Target</th><th>Status</th></tr></thead><tbody>${fk(fid).map(k=>{const s=kst(k);return `<tr><td><b>${k.n}</b></td><td style="white-space:normal;min-width:200px">${k.def}</td><td style="white-space:normal;font-family:ui-monospace,Consolas,monospace;font-size:12px;color:var(--ink3)">${k.fx}</td><td>${k.fq}</td><td><span class="badge ${k.lv===1?'b-l1':'b-l2'}">${k.lv===1?'L1':'L2–3'}</span></td><td class="n"><b>${kv(k.a,k.u)}</b></td><td class="n">${kv(k.t,k.u)}</td><td><span class="sdot s-${s}">${SL[s]}</span></td></tr>`;}).join('')}</tbody></table></div><a class="btn" style="display:inline-block;text-decoration:none" data-href="#/i/${A.ind}/kpis">Open the KPI repository →</a>`);}};
DRILL.ask={k:'Ask IQ · scripted insights',t:'',s:'Each insight is the finding a tile states, with the evidence named under it. Click one to jump to its tile.',r:(el)=>{
  const p=A.iq&&$('#'+A.iq.pg);const name=A.iq?(A.iq.fid?FN[A.iq.fid].n:STG[A.iq.stage].t):'this page';$('#dt').textContent=`What stands out in ${name}`;
  let tiles=p?$$('.tile',p).filter(t=>$('.th h3',t)):[];if(A.tileFocus&&tiles.includes(A.tileFocus))tiles=[A.tileFocus,...tiles.filter(t=>t!==A.tileFocus)];
  const hl=p?$('.title h1',p):null;
  el.innerHTML=`<div class="c12" style="display:flex;flex-direction:column;gap:10px">${hl&&hl.textContent?`<div class="ask" style="background:linear-gradient(140deg,#3b4fd8,#1e2a78);color:#fff;cursor:default">${ic('spark')}<div><b>${esc(hl.textContent)}</b><small style="color:#c9d2ff">The headline for this page</small></div></div>`:''}${tiles.map((t,i)=>{const s=[...t.classList].find(c=>c.startsWith('t-')),st2=t.dataset.st||TM[s];return `<div class="ask" data-i="${i}"${t===A.tileFocus?' style="box-shadow:0 0 0 2px rgba(246,195,67,.9)"':''}>${ic('spark')}<div><b>${esc($('.th h3',t).textContent)}</b><small>${esc(($('.th p',t)||{textContent:''}).textContent)}</small></div>${st2?`<span class="stt ${st2}" style="margin-left:auto">${SL[st2]}</span>`:''}</div>`;}).join('')}
    <p class="note">Insights are generated from the dashboard data with fixed rules (demo: no live AI).</p></div>`;
  $$('.ask[data-i]',el).forEach(a=>a.onclick=()=>{const t=tiles[+a.dataset.i];closeDrill();t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash');});A.tileFocus=null;}};

/* ======================= ROUTER & EVENTS ======================= */
function route(){closeDrill();tip.style.opacity=0;const p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  if(!p.length)return showCat();
  if(p[0]==='i'&&INDM[p[1]]){A.ind=p[1];tint(INDM[p[1]]);
    if(!p[2])return showHub();if(p[2]==='value-chain')return showVC();if(p[2]==='roce')return showRoce();if(p[2]==='kpis')return showKpi();
    if(p[2]==='iq')return INDM[p[1]].live?showIQ(p[3]||'exec',p[4],p[5]):showEmpty();}
  location.replace('#/');}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{
  const pc=e.target.closest('[data-persona]');if(pc){A.persona=A.persona===pc.dataset.persona?null:pc.dataset.persona;const v=$('.view.on');if(v.id==='v-hub')showHub();else if(v.id==='v-kpi'){$$('[data-persona]',v).forEach(c=>c.classList.toggle('on',c.dataset.persona===A.persona));kTable();}else if(v.id==='v-iq')renderIQ();return;}
  const sc=e.target.closest('[data-sector]');if(sc){A.sector=sc.dataset.sector;$$('[data-sector]').forEach(c=>c.classList.toggle('on',c===sc));filterCat();return;}
  const op=e.target.closest('[data-open]');if(op){e.stopPropagation();openInd(op.dataset.open);return;}
  const ind=e.target.closest('.ind');if(ind){A.sel=ind.dataset.id;$$('.ind').forEach(c=>c.classList.toggle('sel',c===ind));ind.focus();return;}
  const h=e.target.closest('[data-href]');if(h){e.preventDefault();if(location.hash===h.dataset.href)route();else location.hash=h.dataset.href;return;}
  const g=e.target.closest('[data-go]');if(g){let r=g.dataset.go;const then=g.dataset.then;if(r==='ops'&&then)r='ops/supply';location.hash=`#/i/${A.ind}/iq/${r}`;if(then)setTimeout(()=>openDrill(then),260);return;}
  const d=e.target.closest('.dbtn[data-drill]');if(d){e.stopPropagation();openDrill(d.dataset.drill);}});
document.addEventListener('dblclick',e=>{const ind=e.target.closest('.ind');if(ind){openInd(ind.dataset.id);return;}const t=e.target.closest('.tile.drill');if(t&&!e.target.closest('#drawer'))openDrill(t.dataset.drill);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrill();if(e.key==='Enter'){const t=e.target.closest&&e.target.closest('.ind,.door,.fcard[data-href]');if(t){t.classList.contains('ind')?openInd(t.dataset.id):(location.hash=t.dataset.href);}}});
$('#q').addEventListener('input',e=>{A.q=e.target.value;filterCat();});
$('#dclose').onclick=closeDrill;$('#scrim').onclick=closeDrill;
let rz,lastW=0,lastH=0;new ResizeObserver(()=>{if(innerWidth===lastW&&innerHeight===lastH)return;lastW=innerWidth;lastH=innerHeight;clearTimeout(rz);rz=setTimeout(()=>{const v=$('.view.on');if(!v)return;
  if(v.id==='v-iq'){renderIQ();if(st.drill)DRILL[st.drill[0]].r($('#db'),st.drill[1]);}else if(v.id==='v-roce'){layoutTree();drawTree();}else if(v.id==='v-vc')showVC();},140);}).observe(document.documentElement);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{const v=$('.view.on');if(v&&v.id==='v-iq')renderIQ();if(v&&v.id==='v-roce'){layoutTree();drawTree();}});
route();
