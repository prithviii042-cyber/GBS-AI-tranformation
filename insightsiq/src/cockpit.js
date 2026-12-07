/* ======================= CONFIG ======================= */
const ROCE_EMBED_URL='';   // paste the URL of the existing ROCE driver-tree visual here to embed it in the Financial IQ tile

/* ======================= DATA ======================= */
const C={brick:'#ffe600',brick2:'#fff27a',ink:'#e6e6ee',peer:'#5f5f6e',prior:'#474755',good:'#3ddc97',bad:'#ff5c5c',grey:'#9a9aa6',sand:'#3a3a46'};
const PEERS=[
  {n:'ITC',rev:69481,cagr:9.6,ebitda:37.5,pat:29.4,roce:37,ap:2.5,invd:105,wcd:38,note:'Cigarettes-led conglomerate; FMCG-others is a fraction of profit'},
  {n:'HUL',rev:59579,cagr:8.9,ebitda:23.8,pat:17.0,roce:27,ap:9.8,invd:32,wcd:-12,note:'Category leader; negative working capital'},
  {n:'Nestlé India',rev:24275,cagr:10.4,ebitda:24.2,pat:16.2,roce:135,ap:5.2,invd:40,wcd:-8,note:'Premium foods; very asset-light balance sheet'},
  {n:'Britannia',rev:16983,cagr:8.7,ebitda:18.9,pat:12.6,roce:47,ap:4.0,invd:28,wcd:4,note:'Bakery and dairy; tight inventory discipline'},
  {n:'Varun Beverages',rev:16121,cagr:21.5,ebitda:22.6,pat:13.0,roce:29,ap:1.8,invd:58,wcd:22,note:'Beverage bottler; capacity-led growth'},
  {n:'Company ABC',rev:9653,cagr:5.89,ebitda:20.5,pat:15.2,roce:44,ap:9.5,invd:75,wcd:35,abc:true}
];
const IND=7.89;
const TR={y:['FY20','FY21','FY22','FY23','FY24'],rev:[7315,8048,9512,9764,9653],pat:[14.3,14.4,12.9,13.1,15.2]};
const MIX=[{l:'Indian FMCG, by market',p:[['Urban',65],['Rural',35]]},{l:'Indian FMCG, by segment',p:[['Food & Bev.',52],['Healthcare',29],['Home & Personal',19]]},{l:'Company ABC, by segment',p:[['Food & Bev.',51],['Hair Oils',21.2],['Personal Care',16.5],['Others',11.3]]}];
const CATS=['Carbonated','Non-Carbonated','Dairy Based','Packaged Water'];
const BU={r23:[70.0,66.0,15.0,12.9],r24:[62.0,60.4,11.3,10.33],e23:[10.0,15.0,13.0,5.0],e24:[8.55,11.0,11.0,5.0],reg:['West','South','North','East'],g23:[43,42,40,39],g24:[38,37,35,34]};
const BRIDGE={total:{n:'Total',py:68,inf:12,vol:-1},rm:{n:'Raw material',py:34,inf:7.2,vol:-0.5},pk:{n:'Packaging',py:18,inf:3.5,vol:-0.3},vo:{n:'Variable overhead',py:16,inf:1.3,vol:-0.2}};
const RM=[['Sugar',9.8,12.6],['PET resin',7.4,9.1],['Concentrate',6.2,6.6],['Milk solids',3.9,4.8],['Fruit pulp',3.1,3.6],['Closures',1.5,1.6],['CO₂',1.2,1.3],['Labels',0.9,1.1]];
const AGEK=['< 30 days','30–60','60–90','90–180','180–365','> 365'];
const AGEC=['#3a3a46','#56544c','#a8973a','#d4bd1f','#ffe600','#fff59a'];
const AGE=[{c:'Carbonated',v:[35,0,9,67,22,0]},{c:'Non-Carbonated',v:[26,6,0,46,0,27]},{c:'Dairy Based',v:[7,11,17,0,0,0]},{c:'Packaged Water',v:[18,7,0,4,0,0]}];
const CITY=[{n:'Mumbai',s:112,cap:125},{n:'Delhi',s:98,cap:120},{n:'Bangalore',s:51,cap:80},{n:'Kolkata',s:41,cap:70}];
const TRANS=[
  {sku:'Cold Drink 2 L',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:90,cost:61.5,t:17.4},
  {sku:'Cold Drink 330 ml',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:38,cost:15.7,t:11.9},
  {sku:'Cold Drink 1 L',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:70,cost:33.2,t:11.0},
  {sku:'Cold Drink 2, 2 L',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:90,cost:61.6,t:14.5},
  {sku:'Cold Drink 2, 330 ml',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:38,cost:23.7,t:14.0},
  {sku:'Cold Drink 2, 1 L',c:'Carbonated',from:'Delhi',to:'Mumbai',sp:70,cost:33.3,t:12.0},
  {sku:'Mango Nectar 1 L',c:'Non-Carbonated',from:'Mumbai',to:'Bangalore',sp:85,cost:46.0,t:9.5},
  {sku:'Flavoured Milk 200 ml',c:'Dairy Based',from:'Kolkata',to:'Delhi',sp:32,cost:18.5,t:4.2},
  {sku:'Lassi 200 ml',c:'Dairy Based',from:'Bangalore',to:'Mumbai',sp:30,cost:17.0,t:3.6},
  {sku:'Packaged Water 1 L',c:'Packaged Water',from:'Delhi',to:'Kolkata',sp:14,cost:8.8,t:3.9}];
const LIQ=[
  {sku:'Cold Drink 2 L',c:'Carbonated',sp:90,cost:61,mrp:126,u:6200},{sku:'Cold Drink 330 ml',c:'Carbonated',sp:38,cost:16,mrp:55,u:4800},
  {sku:'Cold Drink 1 L',c:'Carbonated',sp:70,cost:33,mrp:98,u:5100},{sku:'Cold Drink 2, 2 L',c:'Carbonated',sp:90,cost:62,mrp:126,u:4400},
  {sku:'Cold Drink 2, 330 ml',c:'Carbonated',sp:38,cost:24,mrp:53,u:3900},{sku:'Cold Drink 2, 1 L',c:'Carbonated',sp:70,cost:33,mrp:98,u:3600},
  {sku:'Cold Drink 2, 200 ml',c:'Carbonated',sp:20,cost:8,mrp:28,u:2800},{sku:'Cold Drink 2, 650 ml',c:'Carbonated',sp:40,cost:23,mrp:56,u:2500},
  {sku:'Cold Drink 200 ml',c:'Carbonated',sp:20,cost:9,mrp:28,u:2200},{sku:'Mango Nectar 1 L',c:'Non-Carbonated',sp:85,cost:46,mrp:110,u:3400},
  {sku:'Flavoured Milk 200 ml',c:'Dairy Based',sp:32,cost:18.5,mrp:40,u:4100},{sku:'Lassi 200 ml',c:'Dairy Based',sp:30,cost:17,mrp:38,u:2600},
  {sku:'Packaged Water 1 L',c:'Packaged Water',sp:14,cost:8.8,mrp:20,u:1700}];
const SVC={m:['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],otif:[93.1,92.4,90.8,89.5,90.2,91.0,88.7,90.9,92.3,91.8,92.6,91.2],fa:[70,71,68,66,69,72,70,73,74,72,75,72]};
const PC={
  carb:{n:'Carbonated',pack:'1 L PET',vol:159000,mrp:77,tax:31.87,scheme:4.5,disc:15.9,rm:5,pm:8,vc:3,fr:4,e:1.2},
  noncarb:{n:'Non-Carbonated',pack:'1 L Tetra',vol:120000,mrp:99,tax:24.0,scheme:4.5,disc:12.0,rm:14,pm:9,vc:3,fr:4,e:1.0},
  dairy:{n:'Dairy Based',pack:'200 ml',vol:100000,mrp:50,tax:22.8,scheme:4.5,disc:10.9,rm:4,pm:3,vc:2,fr:2,e:0.8},
  water:{n:'Packaged Water',pack:'1 L PET',vol:210000,mrp:20,tax:30.0,scheme:5.0,disc:8.0,rm:0.8,pm:4.2,vc:1.2,fr:2.6,e:1.5}};

/* ======================= HELPERS ======================= */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const fmt=(v,d=0)=>Number(v).toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
const sgn=(v,d=1,u='')=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(v),d)+u;
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pm=k=>med(PEERS.filter(p=>!p.abc).map(p=>p[k]));
const ABC=PEERS.find(p=>p.abc);
const NS='http://www.w3.org/2000/svg';
function S(t,a={},p){const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!==null&&a[k]!==undefined)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function T(p,x,y,s,a={}){const t=S('text',{x,y,...a},p);t.textContent=s;return t;}
function fit(el){el.innerHTML='';const W=Math.max(220,el.clientWidth),H=Math.max(110,el.clientHeight);const svg=S('svg',{viewBox:`0 0 ${W} ${H}`},el);return {svg,W,H};}
function hbar(x0,x1,y,h,r=4){const d=x1>=x0?1:-1,l=Math.abs(x1-x0);r=Math.min(r,h/2,l);if(l<.5)return '';return `M${x0},${y}L${x1-d*r},${y}Q${x1},${y} ${x1},${y+r}L${x1},${y+h-r}Q${x1},${y+h} ${x1-d*r},${y+h}L${x0},${y+h}Z`;}
function vbar(y0,y1,x,w,r=4){const d=y1<=y0?1:-1,l=Math.abs(y1-y0);r=Math.min(r,w/2,l);if(l<.5)return '';return `M${x},${y0}L${x},${y1+d*r}Q${x},${y1} ${x+r},${y1}L${x+w-r},${y1}Q${x+w},${y1} ${x+w},${y1+d*r}L${x+w},${y0}Z`;}
function ticks(lo,hi,n=4){if(hi===lo)hi=lo+1;const st0=(hi-lo)/n,mg=10**Math.floor(Math.log10(st0)),e=st0/mg,st=(e>=7.5?10:e>=3.5?5:e>=1.5?2:1)*mg,a=Math.floor(lo/st)*st,b=Math.ceil(hi/st)*st,t=[];for(let v=a;v<=b+st/2;v+=st)t.push(+v.toFixed(10));return t;}
const tip=$('#tip');
function mv(e){const p=14,r=tip.getBoundingClientRect();let x=e.clientX+p,y=e.clientY+p;if(x+r.width>innerWidth-8)x=e.clientX-r.width-p;if(y+r.height>innerHeight-8)y=e.clientY-r.height-p;tip.style.transform=`translate(${x}px,${y}px)`;}
function hov(n,f,click){n.addEventListener('mousemove',e=>{tip.innerHTML=f();tip.style.opacity=1;mv(e);});n.addEventListener('mouseleave',()=>tip.style.opacity=0);if(click){n.style.cursor='pointer';n.addEventListener('click',e=>{e.stopPropagation();tip.style.opacity=0;click();});n.addEventListener('dblclick',e=>e.stopPropagation());}}
const tr=(c,n,v)=>`<div class="tr"><i style="background:${c}"></i>${n}<b>${v}</b></div>`;
const legend=(el,it)=>el.innerHTML=it.map(([c,n,ln])=>`<span><i class="${ln?'ln':''}" style="background:${c}"></i>${n}</span>`).join('');
function kpi({l,v,u='',d='',c='flat',lead,spark}){return `<div class="kpi${lead?' lead':''}${spark?' hs':''}"><div class="l">${l}</div><div class="v">${v}${u?`<small>${u}</small>`:''}</div><div class="d ${c}">${d}</div>${spark?sparkSvg(spark,lead):''}</div>`;}
function sparkSvg(v,lead){const w=58,h=22,lo=Math.min(...v),hi=Math.max(...v);const P=v.map((x,i)=>[(i/(v.length-1))*w,h-2-((x-lo)/(hi-lo||1))*(h-4)]);const col=lead?'#111':C.brick;return `<svg width="${w}" height="${h}" viewBox="-3 -3 ${w+6} ${h+6}"><polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${P.at(-1)[0]}" cy="${P.at(-1)[1]}" r="3" fill="${col}"/></svg>`;}
function seg(el,items,on,cb){el.innerHTML=items.map(([k,n])=>`<button data-k="${k}" class="${k===on?'on':''}">${n}</button>`).join('');$$('button',el).forEach(b=>b.onclick=e=>{e.stopPropagation();$$('button',el).forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b.dataset.k);});el.ondblclick=e=>e.stopPropagation();}
function slider(p,{id,label,min,max,step,value,f,base}){const d=document.createElement('div');d.className='ctl';d.innerHTML=`<div class="t"><span>${label}${base!==undefined?`<em>base ${f(base)}</em>`:''}</span><b id="${id}-v">${f(value)}</b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${label.replace(/<[^>]+>/g,'')}">`;p.appendChild(d);const i=$('input',d);i.addEventListener('input',()=>$('#'+id+'-v').textContent=f(+i.value));return i;}

/* ======================= CHARTS ======================= */
function hBars(el,{data,f=v=>fmt(v),ref,lw=112,click}){
  const {svg,W,H}=fit(el);const top=ref?18:2;const row=Math.min(38,(H-top-2)/data.length);const bh=clamp(row*.56,8,20);
  const mx=Math.max(...data.map(d=>d.v),ref?ref.v:0);const x0=lw,x1=W-64,X=v=>x0+v/mx*(x1-x0);
  data.forEach((d,i)=>{const cy=top+i*row+row/2;const col=d.hl?C.brick:C.peer;
    T(svg,x0-10,cy+4,d.l,{class:'lb'+(d.hl?' hl':''),'text-anchor':'end'});
    S('path',{d:hbar(x0,X(d.v),cy-bh/2,bh),fill:col,class:'gx',style:`animation-delay:${i*40}ms`},svg);
    T(svg,X(d.v)+6,cy+4,f(d.v),{class:'vl'+(d.hl?' hl':'')});
    const hit=S('rect',{x:0,y:cy-row/2,width:W,height:row,fill:'transparent'},svg);
    hov(hit,()=>`<b>${d.l}</b>${tr(col,'Value',f(d.v))}${ref?`<span>Peer median ${f(ref.v)}</span>`:''}${click?'<span>Click for profile</span>':''}`,click?()=>click(d):null);});
  S('line',{x1:x0,x2:x0,y1:top-2,y2:H-2,class:'bl'},svg);
  if(ref){const x=X(ref.v);S('line',{x1:x,x2:x,y1:top-4,y2:H,class:'rf'},svg);T(svg,x,11,ref.lab,{class:'rl','text-anchor':'middle'});}
}
function groupBars(el,{cats,series,f=v=>fmt(v),delta,yf}){
  const {svg,W,H}=fit(el);const m={t:delta?24:10,r:4,b:24,l:34};const mx=Math.max(...series.flatMap(s=>s.v));const tk=ticks(0,mx,4),ym=tk.at(-1);const Y=v=>m.t+(1-v/ym)*(H-m.t-m.b);
  tk.forEach(t=>{S('line',{x1:m.l,x2:W-m.r,y1:Y(t),y2:Y(t),class:'gl'},svg);T(svg,m.l-7,Y(t)+4,(yf||f)(t),{class:'ax','text-anchor':'end'});});
  const band=(W-m.l-m.r)/cats.length,gw=Math.min(band*.66,series.length*44),bw=(gw-(series.length-1)*3)/series.length;
  cats.forEach((c,i)=>{const gx=m.l+i*band+(band-gw)/2;
    series.forEach((s,j)=>S('path',{d:vbar(Y(0),Y(s.v[i]),gx+j*(bw+3),bw),fill:s.c,class:'gy',style:`animation-delay:${i*50}ms`},svg));
    T(svg,m.l+i*band+band/2,H-6,c,{class:'ax','text-anchor':'middle'});
    if(delta){const a=series[0].v[i],b=series[1].v[i],d=(b-a)/a*100;T(svg,m.l+i*band+band/2,Y(Math.max(a,b))-8,(d>=0?'▲ ':'▼ ')+fmt(Math.abs(d),1)+'%',{class:'dl '+(d>=0?'up':'dn'),'text-anchor':'middle'});}
    const hit=S('rect',{x:m.l+i*band,y:m.t,width:band,height:H-m.t-m.b,fill:'transparent'},svg);
    hov(hit,()=>`<b>${c}</b>`+series.map(s=>tr(s.c,s.n,f(s.v[i]))).join('')+(series.length===2?`<span>Change ${sgn((series[1].v[i]/series[0].v[i]-1)*100,1,'%')}</span>`:''));});
  S('line',{x1:m.l,x2:W-m.r,y1:Y(0),y2:Y(0),class:'bl'},svg);
}
function vBars(el,{x,v,f=v=>fmt(v)}){
  const {svg,W,H}=fit(el);const m={t:18,r:4,b:20,l:4};const ym=Math.max(...v)*1.05;const Y=a=>m.t+(1-a/ym)*(H-m.t-m.b),band=(W-m.l-m.r)/x.length,bw=Math.min(54,band*.6);
  v.forEach((a,i)=>{const bx=m.l+i*band+(band-bw)/2,last=i===v.length-1;S('path',{d:vbar(Y(0),Y(a),bx,bw),fill:last?C.brick:C.prior,class:'gy',style:`animation-delay:${i*50}ms`},svg);
    T(svg,bx+bw/2,Y(a)-6,f(a),{class:'vl'+(last?' hl':''),'text-anchor':'middle'});T(svg,bx+bw/2,H-4,x[i],{class:'ax','text-anchor':'middle'});
    const hit=S('rect',{x:m.l+i*band,y:0,width:band,height:H,fill:'transparent'},svg);hov(hit,()=>`<b>${x[i]}</b>${tr(last?C.brick:C.prior,'Revenue','₹'+f(a)+' Cr')}${i?`<span>YoY ${sgn((a/v[i-1]-1)*100,1,'%')}</span>`:''}`);});
  S('line',{x1:m.l,x2:W-m.r,y1:Y(0),y2:Y(0),class:'bl'},svg);
}
function lines(el,{x,series,f=v=>fmt(v),af,lo,hi,refs=[],mr=92}){
  const {svg,W,H}=fit(el);const m={t:10,r:mr,b:20,l:38};af=af||f;const all=series.flatMap(s=>s.v).concat(refs.map(r=>r.v));
  const tk=ticks(lo??Math.min(...all),hi??Math.max(...all),3),a=tk[0],b=tk.at(-1);
  const X=i=>m.l+i*(W-m.l-m.r)/(x.length-1),Y=v=>m.t+(1-(v-a)/(b-a))*(H-m.t-m.b);
  tk.forEach(t=>{S('line',{x1:m.l,x2:W-m.r+6,y1:Y(t),y2:Y(t),class:'gl'},svg);T(svg,m.l-7,Y(t)+4,af(t),{class:'ax','text-anchor':'end'});});
  const step=(W-m.l-m.r)/x.length<34?2:1;x.forEach((xx,i)=>{if(i%step===0)T(svg,X(i),H-4,xx,{class:'ax','text-anchor':'middle'});});
  refs.forEach(r=>{S('line',{x1:m.l,x2:W-m.r+6,y1:Y(r.v),y2:Y(r.v),class:'rf'},svg);});
  const ends=[];
  series.forEach(s=>{S('path',{d:s.v.map((v,i)=>`${i?'L':'M'}${X(i)},${Y(v)}`).join(''),fill:'none',stroke:s.c,'stroke-width':s.w||2.25,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':s.dash||null},svg);
    s.v.forEach((v,i)=>{if(!s.nodots)S('circle',{cx:X(i),cy:Y(v),r:3.2,fill:s.c,stroke:'#17171f','stroke-width':1.5},svg);});ends.push({y:Y(s.v.at(-1)),s});});
  ends.sort((p,q)=>p.y-q.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<28)ends[i].y=ends[i-1].y+28;
  ends.forEach(e=>{T(svg,W-m.r+10,e.y-1,e.s.n,{class:'ax'});T(svg,W-m.r+10,e.y+13,f(e.s.v.at(-1)),{class:'vl hl'});});
  const cr=S('line',{y1:m.t,y2:H-m.b,stroke:'#8c8c99',opacity:0},svg);const ov=S('rect',{x:m.l-8,y:0,width:W-m.l-m.r+16,height:H,fill:'transparent'},svg);
  ov.addEventListener('mousemove',e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)*(W/r.width),i=clamp(Math.round((px-m.l)/((W-m.l-m.r)/(x.length-1))),0,x.length-1);cr.setAttribute('x1',X(i));cr.setAttribute('x2',X(i));cr.setAttribute('opacity',1);tip.innerHTML=`<b>${x[i]}</b>`+series.map(s=>tr(s.c,s.n,f(s.v[i]))).join('')+refs.map(r=>`<span>${r.lab}</span>`).join('');tip.style.opacity=1;mv(e);});
  ov.addEventListener('mouseleave',()=>{cr.setAttribute('opacity',0);tip.style.opacity=0;});
}
function stacked(el,{rows,keys,colors,f=v=>fmt(v)}){
  const {svg,W,H}=fit(el);const row=Math.min(52,H/rows.length),bh=clamp(row*.6,12,28);const tot=rows.map(r=>r.v.reduce((a,b)=>a+b,0)),mx=Math.max(...tot);const x0=112,x1=W-52,sc=v=>v/mx*(x1-x0);
  rows.forEach((r,i)=>{const cy=i*row+row/2,y=cy-bh/2;let cx=x0;T(svg,x0-10,cy+4,r.c,{class:'lb','text-anchor':'end'});const nz=r.v.map((v,k)=>[v,k]).filter(p=>p[0]>0);
    nz.forEach(([v,k],j)=>{const w=sc(v),last=j===nz.length-1;const n=last?S('path',{d:hbar(cx,cx+w,y,bh),fill:colors[k],class:'gx'},svg):S('rect',{x:cx,y,width:Math.max(0,w-2),height:bh,fill:colors[k],class:'gx'},svg);
      n.style.animationDelay=(i*60)+'ms';if(w>32)T(svg,cx+(w-(last?0:2))/2,cy+4,f(v),{class:'il'+(k<2?' dk':''),'text-anchor':'middle'});
      hov(n,()=>`<b>${r.c}</b>${tr(colors[k],keys[k],f(v)+'K units')}<span>${fmt(v/tot[i]*100,0)}% of category stock</span>`);cx+=w;});
    T(svg,cx+7,cy+4,f(tot[i])+'K',{class:'vl hl'});});
}
function hundred(el,{rows,colors}){
  const {svg,W,H}=fit(el);const row=H/rows.length,bh=clamp(row*.36,14,26);const x0=4,x1=W-4;
  rows.forEach((r,i)=>{const y=i*row+row*.42;T(svg,x0,y-8,r.l,{class:'lb hl'});let cx=x0;
    r.p.forEach(([n,v],k)=>{const w=v/100*(x1-x0),col=colors[k];const first=k===0,last=k===r.p.length-1;const ww=last?w:w-2;
      const n2=S('path',{d:first?`M${cx+5},${y}L${cx+ww},${y}L${cx+ww},${y+bh}L${cx+5},${y+bh}Q${cx},${y+bh} ${cx},${y+bh-5}L${cx},${y+5}Q${cx},${y} ${cx+5},${y}Z`:last?hbar(cx,cx+ww,y,bh,5):`M${cx},${y}h${ww}v${bh}h${-ww}Z`,fill:col,class:'gx'},svg);
      n2.style.animationDelay=(i*80)+'ms';
      if(w>40)T(svg,cx+ww/2,y+bh/2+4,fmt(v,v%1?1:0)+'%',{class:'il'+(col===C.sand?' dk':''),'text-anchor':'middle'});
      if(w>70)T(svg,cx+2,y+bh+15,n,{class:'ax'});
      hov(n2,()=>`<b>${r.l}</b>${tr(col,n,fmt(v,1)+'%')}`);cx+=w;});});
}
function waterfall(el,{steps,f=v=>fmt(v,1),upBad=true}){
  const {svg,W,H}=fit(el);const m={t:20,r:4,b:22,l:34};let run=0;const bs=steps.map(s=>{if(s.k==='tot'){run=s.v;return {...s,a:0,b:s.v};}const o={...s,a:run,b:run+s.v};run+=s.v;return o;});
  const tk=ticks(Math.min(0,...bs.map(b=>Math.min(b.a,b.b))),Math.max(...bs.map(b=>Math.max(b.a,b.b))),4),lo=tk[0],hi=tk.at(-1);
  const Y=v=>m.t+(1-(v-lo)/(hi-lo))*(H-m.t-m.b),band=(W-m.l-m.r)/bs.length,bw=Math.min(58,band*.62);
  tk.forEach(t=>{S('line',{x1:m.l,x2:W-m.r,y1:Y(t),y2:Y(t),class:'gl'},svg);T(svg,m.l-7,Y(t)+4,fmt(t),{class:'ax','text-anchor':'end'});});
  bs.forEach((b,i)=>{const x=m.l+i*band+(band-bw)/2;const col=b.k==='tot'?(b.c||C.ink):(b.v>0)===upBad?C.bad:C.good;const t=Math.max(b.a,b.b),bo=Math.min(b.a,b.b);
    const n=b.k==='tot'?S('path',{d:vbar(Y(0),Y(b.b),x,bw),fill:col,class:'gy'},svg):S('rect',{x,y:Y(t),width:bw,height:Math.max(2,Y(bo)-Y(t)),fill:col,rx:3},svg);
    T(svg,x+bw/2,Y(t)-6,b.k==='tot'?f(b.v):sgn(b.v,Math.abs(b.v)<10?2:1),{class:'vl hl','text-anchor':'middle'});
    T(svg,x+bw/2,H-5,b.l,{class:'ax','text-anchor':'middle'});
    if(i<bs.length-1)S('line',{x1:x+bw,x2:m.l+(i+1)*band+(band-bw)/2,y1:Y(b.b),y2:Y(b.b),stroke:'#8c8c99','stroke-dasharray':'2 3'},svg);
    hov(n,()=>`<b>${b.l}</b>${tr(col,b.k==='tot'?'Level':'Change',b.k==='tot'?f(b.v):sgn(b.v,2))}`);});
  S('line',{x1:m.l,x2:W-m.r,y1:Y(0),y2:Y(0),class:'bl'},svg);
}
function dumbbell(el,{rows,names,f=v=>fmt(v,1)+'%',lw=118,floor,mxv}){
  const {svg,W,H}=fit(el);const row=Math.min(46,(H-22)/rows.length);const all=rows.flatMap(r=>[r.a,r.b]);const tk=ticks(Math.min(0,...all),mxv||Math.max(...all)*1.08,4),lo=tk[0],hi=tk.at(-1);
  const x0=lw,x1=W-64,X=v=>x0+(v-lo)/(hi-lo)*(x1-x0);
  tk.forEach(t=>{S('line',{x1:X(t),x2:X(t),y1:2,y2:H-20,class:'gl'},svg);T(svg,X(t),H-4,fmt(t)+'%',{class:'ax','text-anchor':'middle'});});
  if(floor!==undefined)S('line',{x1:X(floor),x2:X(floor),y1:2,y2:H-20,class:'rf'},svg);
  rows.forEach((r,i)=>{const y=6+i*row+row/2;T(svg,x0-12,y+4,r.l,{class:'lb','text-anchor':'end'});
    S('line',{x1:X(r.a),x2:X(r.b),y1:y,y2:y,stroke:'#4a4a57','stroke-width':4,'stroke-linecap':'round'},svg);
    S('circle',{cx:X(r.a),cy:y,r:6,fill:C.prior,stroke:'#17171f','stroke-width':2},svg);const bad=floor!==undefined&&r.b<floor;S('circle',{cx:X(r.b),cy:y,r:6.5,fill:C.brick,stroke:'#17171f','stroke-width':2},svg);
    const d=r.b-r.a;T(svg,W-4,y+4,d===0?'flat':sgn(d,1,' pts'),{class:'dl '+(d<0?'dn':d>0?'up':''),'text-anchor':'end',fill:d===0?'#8c8c99':null});
    if(row>30){let left=r.b<r.a;if(left&&X(r.b)-x0<44)left=false;const xo=left?X(r.b)-11:(r.b<r.a?Math.max(X(r.b),X(r.a))+11:X(r.b)+11);T(svg,xo,y+4,f(r.b),{class:'vl hl halo','text-anchor':left?'end':'start'});}
    const hit=S('rect',{x:0,y:y-row/2,width:W,height:row,fill:'transparent'},svg);hov(hit,()=>`<b>${r.l}</b>${tr(C.prior,names[0],f(r.a))}${tr(C.brick,names[1],f(r.b))}<span>Change ${sgn(d,1,' pts')}${bad?' · below floor':''}</span>`);});
}
function scatter(el,{pts,click}){
  const {svg,W,H}=fit(el);const m={t:16,r:26,b:36,l:42};const xs=ticks(0,Math.max(...pts.map(p=>p.x))*1.1,5),ys=ticks(Math.min(...pts.map(p=>p.y))*.85,Math.max(...pts.map(p=>p.y))*1.08,4);
  const X=v=>m.l+(v-xs[0])/(xs.at(-1)-xs[0])*(W-m.l-m.r),Y=v=>m.t+(1-(v-ys[0])/(ys.at(-1)-ys[0]))*(H-m.t-m.b);
  const peers=pts.filter(p=>!p.hl),mx=med(peers.map(p=>p.x)),my=med(peers.map(p=>p.y));
  S('rect',{x:m.l,y:Y(my),width:X(mx)-m.l,height:H-m.b-Y(my),fill:'rgba(255,92,92,.14)',opacity:.55},svg);
  xs.forEach(t=>{S('line',{x1:X(t),x2:X(t),y1:m.t,y2:H-m.b,class:'gl'},svg);T(svg,X(t),H-m.b+16,fmt(t)+'%',{class:'ax','text-anchor':'middle'});});
  ys.forEach(t=>{S('line',{x1:m.l,x2:W-m.r,y1:Y(t),y2:Y(t),class:'gl'},svg);T(svg,m.l-7,Y(t)+4,fmt(t)+'%',{class:'ax','text-anchor':'end'});});
  T(svg,m.l+8,H-m.b-8,'Slower growth, lower margin',{class:'rl',fill:C.brick});
  T(svg,W-m.r-6,m.t+12,'Faster growth, higher margin',{class:'rl','text-anchor':'end'});
  T(svg,(m.l+W-m.r)/2,H-3,'Revenue CAGR →',{class:'ax','text-anchor':'middle'});
  S('line',{x1:X(mx),x2:X(mx),y1:m.t,y2:H-m.b,class:'rf'},svg);S('line',{x1:m.l,x2:W-m.r,y1:Y(my),y2:Y(my),class:'rf'},svg);
  const rmax=Math.max(...pts.map(p=>p.r)),R=Math.min(W,H)/12;
  const placed=[];[...pts].sort((a,b)=>b.r-a.r).forEach(p=>{const rr=7+R*Math.sqrt(p.r/rmax);const c=S('circle',{cx:X(p.x),cy:Y(p.y),r:rr,fill:p.hl?C.brick:C.peer,'fill-opacity':p.hl?.95:.6,stroke:'#17171f','stroke-width':2},svg);
    const lw=p.l.length*7+6,cx=X(p.x),cy=Y(p.y);const cands=[[cx+rr+5,cy+4,'start'],[cx-rr-5,cy+4,'end'],[cx,cy-rr-6,'middle'],[cx,cy+rr+14,'middle']];
    const boxOf=([x,y,a])=>{const x0=a==='start'?x:a==='end'?x-lw:x-lw/2;return [x0,y-11,x0+lw,y+3];};const hit=b=>b[0]<2||b[2]>W-2||placed.some(q=>!(b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3]));
    const ch=cands.find(c=>!hit(boxOf(c)))||cands[0];placed.push(boxOf(ch));T(svg,ch[0],ch[1],p.l,{class:'lb halo'+(p.hl?' hl':''),'text-anchor':ch[2]});
    hov(c,()=>`<b>${p.l}</b>${tr(p.hl?C.brick:C.peer,'Revenue CAGR',fmt(p.x,1)+'%')}${tr(p.hl?C.brick:C.peer,'EBITDA margin',fmt(p.y,1)+'%')}${tr(p.hl?C.brick:C.peer,'FY24 revenue','₹'+fmt(p.r)+' Cr')}<span>Click for profile</span>`,()=>click&&click(p));});
}
function heat(el,{rl,cl,vals,cur}){
  const {svg,W,H}=fit(el);const lw=96,th=22,cw=(W-lw)/cl.length,ch=(H-th)/rl.length;const mx=Math.max(...vals.flat().map(Math.abs))||1;
  const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return `rgb(${A.map((x,i)=>Math.round(x+(B[i]-x)*t)).join(',')})`;};
  cl.forEach((c,j)=>T(svg,lw+j*cw+cw/2,14,c,{class:'ax','text-anchor':'middle'}));
  rl.forEach((r,i)=>{T(svg,lw-10,th+i*ch+ch/2+4,r,{class:'ax','text-anchor':'end'});
    cl.forEach((c,j)=>{const v=vals[i][j],t=Math.pow(Math.min(1,Math.abs(v)/mx),.8);const col=v>=0?mix('#2b2b36','#3ddc97',t):mix('#2b2b36','#ff5c5c',t);const x=lw+j*cw,y=th+i*ch;
      const rc=S('rect',{x:x+1.5,y:y+1.5,width:cw-3,height:ch-3,rx:6,fill:col},svg);T(svg,x+cw/2,y+ch/2+4,Math.abs(v)<.05?'0.0':(v>0?'+':'')+fmt(v,1),{'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#fff','pointer-events':'none'});
      if(cur&&cur[0]===i&&cur[1]===j)S('rect',{x:x+1.5,y:y+1.5,width:cw-3,height:ch-3,rx:6,fill:'none',stroke:'#ffe600','stroke-width':2.5},svg);
      hov(rc,()=>`<b>MRP ${r} · discount ${c}</b>${tr(col,'Δ contribution','₹'+sgn(v,1)+' L')}`);});});
}

/* ======================= MODELS ======================= */
function price(k,s){const b=PC[k];const nr=s.mrp*(1-(b.tax+s.scheme+s.disc)/100);const cp=s.mrp*(1-s.disc/100),cp0=b.mrp*(1-b.disc/100);const vol=b.vol*Math.pow(cp/cp0,-b.e);
  const rm=b.rm*(1+s.inf/100),pk=b.pm*(1+s.inf/100),cu=rm+pk+b.vc+b.fr,mu=nr-cu;return {mrp:s.mrp,tax:s.mrp*b.tax/100,scheme:s.mrp*s.scheme/100,disc:s.mrp*s.disc/100,nr,vol,rm,pk,vc:b.vc,fr:b.fr,cu,mu,mp:mu/nr*100,rev:nr*vol,mc:mu*vol};}
const pbase=k=>({mrp:PC[k].mrp,disc:PC[k].disc,scheme:PC[k].scheme,inf:0});
const S0=.30,RESP={'Carbonated':5,'Non-Carbonated':3,'Dairy Based':7,'Packaged Water':2.2};
const sell=(d,c)=>S0+(.95-S0)*(1-Math.exp(-(RESP[c]||4)*d));
function liq(rows,disc){let u=0,cl=0,rec=0,g=0,woA=0,woB=0;const out=rows.map(r=>{const d=(disc[r.c]??0)/100,s=sell(d,r.c),nsp=r.sp*(1-d);const base=r.u*S0*(r.sp-r.cost)-r.u*(1-S0)*r.cost,act=r.u*s*(nsp-r.cost)-r.u*(1-s)*r.cost;
  u+=r.u;cl+=r.u*s;rec+=r.u*s*nsp;g+=act-base;woA+=r.u*(1-s)*r.cost;woB+=r.u*(1-S0)*r.cost;return {...r,d,nsp,s,g0:(r.sp-r.cost)/r.sp*100,g1:(nsp-r.cost)/nsp*100,gain:act-base};});return {out,u,cl,rec,g,woA,woB};}
function best(c){let b=0,bg=-1e18;for(let d=0;d<=60;d++){const g=liq(LIQ.filter(r=>r.c===c),{[c]:d}).g;if(g>bg){bg=g;b=d;}}return b;}
const OPT=Object.fromEntries(CATS.map(c=>[c,best(c)]));
const frt=(t,km)=>{const f=t.t*km/38,rc=t.cost+f;return {...t,f,rc,g0:(t.sp-t.cost)/t.sp*100,g1:(t.sp-rc)/t.sp*100};};
const gapCr=Math.round(TR.rev[4]*(IND-ABC.cagr)/100);

/* ======================= STATE ======================= */
const st={page:'exec',cost:'total',pcat:'carb',km:38,price:Object.fromEntries(Object.keys(PC).map(k=>[k,pbase(k)])),liq:{...OPT},drill:null};

/* ======================= PAGES ======================= */
function pExec(){
  const bu24=BU.r24.reduce((a,b)=>a+b),bu23=BU.r23.reduce((a,b)=>a+b);
  $('#k-exec').innerHTML=[
    kpi({lead:1,l:'Revenue FY24',v:'₹'+fmt(TR.rev[4]),u:'Cr',d:`▼ ${fmt((1-TR.rev[4]/TR.rev[3])*100,1)}% YoY`,c:'dn',spark:TR.rev}),
    kpi({l:'PAT margin',v:'15.2%',d:'▲ 2.1 pts YoY',c:'up',spark:TR.pat}),
    kpi({l:'Growth vs market',v:fmt(ABC.cagr,1)+'%',d:`▼ ${fmt(IND-ABC.cagr,1)} pts vs mkt`,c:'dn'}),
    kpi({l:'ROCE',v:'44%',d:`▲ ${ABC.roce-pm('roce')} pts vs peers`,c:'up'}),
    kpi({l:'Beverages BU',v:'₹'+fmt(bu24,0),u:'Mn',d:`▼ ${fmt((1-bu24/bu23)*100,1)}% YoY`,c:'dn'}),
    kpi({l:'Stock at risk',v:'120.9K',u:'units',d:'73.6K expired',c:'dn'})].join('');
  const L=liq(LIQ,OPT);
  $('#route').innerHTML=[
    {k:'Strategy · where we play',b:'5.9%',s:`growth vs ${IND}% market`,v:['v-bad','Losing share'],li:[`Indian FMCG heads to <b>₹51 L Cr</b> by 2028; rural is 35% of demand`,`Growth gap costs <b>~₹${fmt(gapCr)} Cr</b> of revenue a year`,`<b>35% volume share</b> in core categories is the base to defend`],go:'strat',n:'Strategic'},
    {k:'Finance · how we perform',b:'15.2%',s:'PAT margin, a five-year high',v:['v-mix','Margin up, growth down'],li:[`ROCE of <b>44%</b> beats the peer median of ${pm('roce')}%`,`Beverages BU revenue <b>−12.1%</b>; margins fell in 3 of 4 categories`,`A&amp;P at <b>9.5%</b> of revenue (peers ${fmt(pm('ap'),1)}%) is not buying growth`],go:'fin',n:'Financial'},
    {k:'Operations · how we run',b:'75 days',s:`of inventory vs ${pm('invd')} for peers`,v:['v-bad','Leaking value'],li:[`<b>73.6K units expired</b>; 47.3K more expire within 3 months`,`Delhi → Mumbai freight cuts 2 L margin from <b>31.7% to 12.3%</b>`,`Forecast accuracy of <b>72%</b> (target 80%) is the root cause`],go:'ops',n:'Operational'}
  ].map(s=>`<div class="st"><div class="dot"></div><div class="k">${s.k}</div><div class="big"><b>${s.b}</b><span>${s.s}</span></div><span class="verdict ${s.v[0]}">${s.v[1]}</span><ul>${s.li.map(x=>`<li><span>${x}</span></li>`).join('')}</ul><a data-go="${s.go}">Open ${s.n} IQ →</a></div>`).join('');
  const el=$('#strips');el.innerHTML='';
  [{l:'Revenue growth',n:'5-yr CAGR',k:'cagr',f:v=>fmt(v,1)+'%'},{l:'EBITDA margin',n:'% of revenue',k:'ebitda',f:v=>fmt(v,1)+'%'},{l:'PAT margin',n:'% of revenue',k:'pat',f:v=>fmt(v,1)+'%'},{l:'ROCE',n:'Nestlé capped at 60',k:'roce',f:v=>fmt(v,0)+'%',cap:60},{l:'Inventory days',n:'lower is better',k:'invd',f:v=>fmt(v)+' d',low:1}].forEach(r=>{
    const d=document.createElement('div');d.className='strip';d.innerHTML=`<div class="m">${r.l}<small>${r.n}</small></div><div class="sv"></div><div class="r"></div>`;el.appendChild(d);
    const bx=$('.sv',d),W=Math.max(120,bx.clientWidth),H=30;const svg=S('svg',{viewBox:`0 0 ${W} ${H}`},bx);const cap=v=>Math.min(v,r.cap||1e9);const vals=PEERS.map(p=>cap(p[r.k]));const lo=Math.min(...vals),hi=Math.max(...vals),pad=(hi-lo)*.06||1;const X=v=>9+(cap(v)-lo+pad)/(hi-lo+2*pad)*(W-18);
    S('line',{x1:9,x2:W-9,y1:H/2,y2:H/2,stroke:'#33333f','stroke-width':6,'stroke-linecap':'round'},svg);const m=pm(r.k);S('line',{x1:X(m),x2:X(m),y1:3,y2:H-3,stroke:'#8c8c99','stroke-width':1.5},svg);
    PEERS.filter(p=>!p.abc).forEach(p=>{const c=S('circle',{cx:X(p[r.k]),cy:H/2,r:6,fill:C.peer,stroke:'#17171f','stroke-width':2},svg);hov(c,()=>`<b>${p.n}</b>${tr(C.peer,r.l,r.f(p[r.k]))}`);});
    const c=S('circle',{cx:X(ABC[r.k]),cy:H/2,r:8.5,fill:C.brick,stroke:'#17171f','stroke-width':2.5},svg);hov(c,()=>`<b>Company ABC</b>${tr(C.brick,r.l,r.f(ABC[r.k]))}<span>Peer median ${r.f(m)}</span>`);
    const good=r.low?ABC[r.k]<m:ABC[r.k]>m;$('.r',d).innerHTML=`<b>${r.f(ABC[r.k])}</b><span class="${good?'up':'dn'}">${good?'▲ above':'▼ below'} median</span>`;});
  const wc=Math.round(4778*20/365);const dg=(price('dairy',{...pbase('dairy'),mrp:55}).mc-price('dairy',pbase('dairy')).mc)/1e5;
  const w2=frt(TRANS[0],38);
  $('#acts').innerHTML=[['Release working capital','Cut inventory days from 75 to 55 with S&OP and SKU pruning','₹'+fmt(wc)+' Cr','cash freed','fin',''],
    ['Close the growth gap','Shift A&P to rural reach and fast-growing beverages','₹'+fmt(gapCr)+' Cr','revenue a year','strat','peers'],
    ['Mark down expiring stock','Optimal markdown by category on 47.3K units','+₹'+fmt(L.g/1e5,1)+' L','vs writing off','ops','liq'],
    ['Re-price Dairy','MRP ₹50 → ₹55; demand is inelastic (0.8)',sgn(dg,1)+' L','contribution','fin','price'],
    ['Make West demand in the West','Stop Delhi → Mumbai transfers of 2 L packs',fmt(w2.g0-w2.g1,0)+' pts','margin recovered','ops','frt']]
    .map(a=>`<div class="act" data-go="${a[4]}" data-then="${a[5]}"><div><h5>${a[0]}</h5><p>${a[1]}</p></div><div class="val">${a[2]}<small>${a[3]}</small></div></div>`).join('');
  const bad=TRANS.filter(t=>frt(t,38).g1<20).length;
  $('#watch').innerHTML=[['p-bad','Critical','Packaged Water down 19.9% at a 5% EBITDA margin'],['p-bad','Critical','27K Non-Carbonated units are over a year old'],['p-bad','Critical',`${bad} of ${TRANS.length} transferred SKUs fall below 20% margin after freight`],['p-warn','Watch','Sugar +28.6% and PET +23%: two-thirds of RM inflation'],['p-warn','Watch','Mumbai depot at 90% before the summer peak']]
    .map(w=>`<div class="w"><span class="tag ${w[0]}">${w[1]}</span><span>${w[2]}</span></div>`).join('');
}
function pStrat(){
  $('#k-strat').innerHTML=[kpi({lead:1,l:'Indian FMCG 2028E',v:'₹51',u:'L Cr',d:'▲ 2.7× the 2023 size',c:'up'}),kpi({l:'Indian FMCG 2023',v:'₹19',u:'L Cr',d:'Source: IBEF'}),kpi({l:'Global FMCG 2023',v:'₹1,274',u:'L Cr',d:'Source: Statista'}),
    kpi({l:'ABC volume share',v:'35%',d:'Core categories, Mar-24'}),kpi({l:'ABC vs industry CAGR',v:fmt(ABC.cagr,2)+'%',d:`▼ vs ${IND}%`,c:'dn'})].join('');
  const prof=d=>openDrill('peer',d.l);
  scatter($('#f-map'),{pts:PEERS.map(p=>({l:p.n,x:p.cagr,y:p.ebitda,r:p.rev,hl:p.abc})),click:prof});
  hBars($('#f-rev'),{data:PEERS.map(p=>({l:p.n,v:p.rev,hl:p.abc})).sort((a,b)=>b.v-a.v),click:prof});
  hBars($('#f-pat'),{data:PEERS.map(p=>({l:p.n,v:p.pat,hl:p.abc})).sort((a,b)=>b.v-a.v),f:v=>fmt(v,1)+'%',ref:{v:pm('pat'),lab:'median '+fmt(pm('pat'),1)+'%'},click:prof});
  const ix=TR.rev.map(v=>v/TR.rev[0]*100),ind=TR.y.map((_,i)=>100*(1+IND/100)**i);
  lines($('#f-gap'),{x:TR.y,series:[{n:'Industry',c:C.ink,v:ind,dash:'5 4',nodots:1,w:2},{n:'ABC',c:C.brick,v:ix,w:3}],f:v=>fmt(v,0)});
  $('#h-gap').textContent=`Growing at the market rate would add ₹${fmt(gapCr)} Cr a year`;
  hundred($('#f-mix'),{rows:MIX,colors:[C.brick,C.ink,C.grey,C.sand]});
}
function pFin(){
  const bu24=BU.r24.reduce((a,b)=>a+b),bu23=BU.r23.reduce((a,b)=>a+b);
  $('#k-fin').innerHTML=[kpi({lead:1,l:'Group revenue',v:'₹'+fmt(TR.rev[4]),u:'Cr',d:'▼ 1.1% YoY',c:'dn',spark:TR.rev}),kpi({l:'PAT margin',v:'15.2%',d:'▲ 2.1 pts YoY',c:'up'}),kpi({l:'EBITDA margin',v:'20.5%',d:`▼ ${fmt(pm('ebitda')-ABC.ebitda,1)} pts vs peers`,c:'dn'}),
    kpi({l:'Beverages rev.',v:'₹'+fmt(bu24,1),u:'Mn',d:`▼ ${fmt((1-bu24/bu23)*100,1)}% YoY`,c:'dn'}),kpi({l:'Beverages EBITDA',v:'9.6%',d:'▼ 2.1 pts YoY',c:'dn'}),kpi({l:'Working capital',v:'35',u:'days',d:`peers ${pm('wcd')} days`,c:'dn'})].join('');
  vBars($('#f-trend'),{x:TR.y,v:TR.rev});
  lines($('#f-patl'),{x:TR.y,series:[{n:'PAT %',c:C.brick,v:TR.pat}],f:v=>fmt(v,1)+'%',af:v=>fmt(v)+'%',lo:12,hi:16,mr:62});
  legend($('#lg-cat'),[[C.prior,'FY23'],[C.brick,'FY24']]);legend($('#lg-eb'),[[C.prior,'FY23'],[C.brick,'FY24']]);
  groupBars($('#f-cat'),{cats:['Carbonated','Non-Carb.','Dairy','Water'],series:[{n:'FY23',c:C.prior,v:BU.r23},{n:'FY24',c:C.brick,v:BU.r24}],f:v=>fmt(v,1),yf:v=>fmt(v),delta:1});
  dumbbell($('#f-eb'),{rows:CATS.map((c,i)=>({l:c,a:BU.e23[i],b:BU.e24[i]})),names:['FY23','FY24'],mxv:16});
  seg($('#seg-cost'),Object.entries(BRIDGE).map(([k,v])=>[k,v.n]),st.cost,k=>{st.cost=k;drawBridge();});drawBridge();
  hBars($('#f-price'),{data:Object.keys(PC).map(k=>({l:PC[k].n,v:price(k,pbase(k)).mp,hl:k==='water'})).sort((a,b)=>b.v-a.v),f:v=>fmt(v,1)+'%',lw:118});
  const slot=$('#roceSlot');if(ROCE_EMBED_URL&&!slot.querySelector('iframe')){slot.innerHTML=`<iframe src="${ROCE_EMBED_URL.replace(/"/g,'&quot;')}" title="ROCE driver tree"></iframe>`;}
  $('#roceOpen').onclick=e=>{e.stopPropagation();if(ROCE_EMBED_URL)window.open(ROCE_EMBED_URL,'_blank','noopener');else slot.animate([{background:'rgba(255,230,0,.25)'},{background:'rgba(0,0,0,.25)'}],{duration:700});};
}
function drawBridge(){const b=BRIDGE[st.cost];waterfall($('#f-bridge'),{steps:[{l:'FY23',v:b.py,k:'tot',c:'#6b6b78'},{l:'Inflation',v:b.inf},{l:'Volume',v:b.vol},{l:'FY24',v:b.py+b.inf+b.vol,k:'tot',c:C.ink}]});
  $('#h-bridge').textContent=`Inflation added ₹${fmt(b.inf,1)} Mn of ${st.cost==='total'?'':b.n.toLowerCase()+' '}cost even as volumes fell`;}
function pOps(){
  const tot=AGE.reduce((a,r)=>a+r.v.reduce((x,y)=>x+y,0),0),o90=AGE.reduce((a,r)=>a+r.v[3]+r.v[4]+r.v[5],0);
  $('#k-ops').innerHTML=[kpi({lead:1,l:'Expired inventory',v:'73.6K',u:'units',d:'Write-off exposure',c:'dn'}),kpi({l:'Expiring soon',v:'47.3K',u:'units',d:'within 3 months',c:'dn'}),kpi({l:'YTD write-off',v:'0.86%',d:'target below 0.5%',c:'dn'}),
    kpi({l:'Inventory days',v:'75',u:'days',d:`peers ${pm('invd')} days`,c:'dn'}),kpi({l:'OTIF',v:'91.2%',d:'target 95%',c:'dn'}),kpi({l:'Forecast accuracy',v:'72%',d:'target 80%',c:'dn'})].join('');
  legend($('#lg-age'),AGEK.map((k,i)=>[AGEC[i],k]));
  stacked($('#f-age'),{rows:AGE,keys:AGEK,colors:AGEC});$('#h-age').textContent=`${fmt(o90/tot*100,0)}% of all stock (${fmt(o90)}K units) is older than 90 days`;
  {const el=$('#f-city');const {svg,W,H}=fit(el);const row=Math.min(56,(H-18)/CITY.length);const x0=80,x1=W-74,X=v=>x0+v/130*(x1-x0);
   [0,50,100].forEach(t=>{S('line',{x1:X(t),x2:X(t),y1:0,y2:H-18,class:'gl'},svg);T(svg,X(t),H-3,t+'K',{class:'ax','text-anchor':'middle'});});
   CITY.forEach((c,i)=>{const cy=i*row+row/2,u=c.s/c.cap*100,hot=u>=88;T(svg,x0-10,cy+4,c.n,{class:'lb'+(hot?' hl':''),'text-anchor':'end'});S('rect',{x:x0,y:cy-11,width:X(c.cap)-x0,height:22,rx:5,fill:'rgba(15,27,51,.07)'},svg);
     const p=S('path',{d:hbar(x0,X(c.s),cy-6,12),fill:hot?C.brick:C.ink,class:'gx'},svg);S('line',{x1:X(c.cap),x2:X(c.cap),y1:cy-14,y2:cy+14,stroke:C.ink,'stroke-width':2},svg);
     T(svg,X(c.cap)+8,cy+4,fmt(u,0)+'% full',{class:'vl'+(hot?' hl':'')});hov(p,()=>`<b>${c.n}</b>${tr(hot?C.brick:C.ink,'Stock',c.s+'K')}${tr('#4a4a57','Capacity',c.cap+'K')}<span>${fmt(u,0)}% utilisation</span>`);});}
  lines($('#f-svc'),{x:SVC.m,series:[{n:'OTIF',c:C.ink,v:SVC.otif},{n:'Forecast acc.',c:C.brick,v:SVC.fa}],f:v=>fmt(v,1)+'%',af:v=>fmt(v)+'%',lo:60,hi:100,refs:[{v:95,lab:'OTIF target 95%'},{v:80,lab:'Forecast target 80%'}]});
  const fr=TRANS.map(t=>frt(t,38)).sort((a,b)=>(b.g0-b.g1)-(a.g0-a.g1)).slice(0,6);const worst=fr[0];
  dumbbell($('#f-frt'),{rows:fr.map(r=>({l:r.sku,a:r.g0,b:r.g1})),names:['Before freight','After freight'],lw:140,floor:20,mxv:60});
  $('#h-frt').textContent=`Freight wipes out up to ${fmt(worst.g0-worst.g1,0)} pts of margin on ${worst.from} → ${worst.to}`;
  const L=liq(LIQ,OPT);$('#liqStats').innerHTML=[['Units at risk',fmt(L.u)],['Cleared',fmt(L.cl/L.u*100,0)+'%'],['Cash recovered','₹'+fmt(L.rec/1e5,1)+' L'],['Net gain','+₹'+fmt(L.g/1e5,1)+' L']].map(([l,v])=>`<div class="stat"><span>${l}</span><b>${v}</b></div>`).join('');
  $('#h-liq').textContent=`Optimal markdowns turn expiring stock into +₹${fmt(L.g/1e5,1)} L instead of a write-off`;
  hBars($('#f-liq'),{data:CATS.map(c=>({l:`${c} @ ${OPT[c]}%`,v:liq(LIQ.filter(r=>r.c===c),OPT).g/1e5,hl:true})).sort((a,b)=>b.v-a.v),f:v=>'+₹'+fmt(v,2)+' L',lw:164});
}

/* ======================= DRILL-THROUGH ======================= */
const DRILL={
  peers:{k:'Strategic IQ · drill-through',t:'Peer benchmark scorecard',s:'FY24 · ABC vs 5 listed peers · click a header to sort, a row for the profile',r:dPeers},
  peer:{k:'Strategic IQ · peer profile',t:'',s:'',r:dPeer},
  trend:{k:'Financial IQ · drill-through',t:'Company ABC: five-year view',s:'Revenue, PAT and growth vs the industry index',r:dTrend},
  cat:{k:'Financial IQ · drill-through',t:'Beverages BU by category and region',s:'₹ Mn · FY23 vs FY24',r:dCat},
  rm:{k:'Financial IQ · drill-through',t:'Raw-material cost variance',s:'₹ Mn · FY24 actual vs FY23 · sorted by impact',r:dRm},
  price:{k:'Financial IQ · drill-through',t:'Pricing & profitability simulator',s:"Test MRP, discounts, schemes and input inflation; volume responds through each category's elasticity",r:dPrice},
  age:{k:'Operational IQ · drill-through',t:'Inventory ageing detail',s:"Units '000 by category and age bucket",r:dAge},
  frt:{k:'Operational IQ · drill-through',t:'Transportation cost simulator',s:'Inter-depot transfers · margin after freight at the rate you set',r:dFrt},
  liq:{k:'Operational IQ · drill-through',t:'Ageing-stock liquidation simulator',s:'Stock expiring within 3 months vs doing nothing (30% sells, the rest is written off at cost)',r:dLiq}};
function openDrill(key,arg){const d=DRILL[key];if(!d)return;st.drill=[key,arg];$('#dk').textContent=d.k;$('#dt').textContent=d.t||arg||'';$('#ds').textContent=d.s;$('#db').innerHTML='';$('#db').scrollTop=0;
  document.body.classList.add('drawn');$('#drawer').setAttribute('aria-hidden','false');setTimeout(()=>d.r($('#db'),arg),60);}
function closeDrill(){document.body.classList.remove('drawn');$('#drawer').setAttribute('aria-hidden','true');st.drill=null;}
const box=(cls,h,inner)=>`<div class="tile ${cls}">${h?`<div class="th"><div><h3>${h[0]}</h3>${h[1]?`<p>${h[1]}</p>`:''}</div></div>`:''}${inner}</div>`;
let psort={k:'rev',d:-1};
function dPeers(el){
  const cols=[['n','Company'],['rev','Revenue ₹ Cr'],['cagr','CAGR %'],['ebitda','EBITDA %'],['pat','PAT %'],['roce','ROCE %'],['ap','A&P %'],['invd','Inv. days'],['wcd','WC days']],low={invd:1,wcd:1};
  const rows=[...PEERS].sort((a,b)=>psort.k==='n'?a.n.localeCompare(b.n)*psort.d:(a[psort.k]-b[psort.k])*psort.d);
  const dec=k=>['rev','roce','invd','wcd'].includes(k)?0:1;
  el.innerHTML=box('c12',['ABC wins on ROCE and PAT discipline; trails on growth, EBITDA and working capital','Green = better than the peer median, red = worse'],`<div class="tw"><table><thead><tr>${cols.map(([k,n])=>`<th class="${k==='n'?'':'n'}" data-k="${k}" style="cursor:pointer">${n}${psort.k===k?(psort.d<0?' ↓':' ↑'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(p=>`<tr class="${p.abc?'hl':''}" data-p="${p.n}" style="cursor:pointer">${cols.map(([k])=>{if(k==='n')return `<td>${p.n}</td>`;let c='';if(p.abc&&!['rev','ap'].includes(k))c=(low[k]?p[k]<pm(k):p[k]>pm(k))?'up':'dn';return `<td class="n ${c}">${fmt(p[k],dec(k))}</td>`;}).join('')}</tr>`).join('')}<tr class="tot"><td>Peer median</td>${cols.slice(1).map(([k])=>`<td class="n">${fmt(pm(k),dec(k))}</td>`).join('')}</tr></tbody></table></div><p class="note">Revenue and PAT % as in the source report. Other peer metrics are indicative, rounded from public annual reports; validate before external use.</p>`)
   +box('c6',['ROCE: ABC beats the median by 7 pts','% · dashed = peer median'],`<div class="fig" style="height:250px" id="d1"></div>`)
   +box('c6',['Inventory days: only ITC carries more stock than ABC','days · dashed = peer median'],`<div class="fig" style="height:250px" id="d2"></div>`);
  $$('th',el).forEach(th=>th.onclick=()=>{const k=th.dataset.k;psort={k,d:psort.k===k?-psort.d:-1};dPeers(el);});
  $$('tr[data-p]',el).forEach(r=>r.onclick=()=>openDrill('peer',r.dataset.p));
  hBars($('#d1'),{data:PEERS.map(p=>({l:p.n,v:p.roce,hl:p.abc})).sort((a,b)=>b.v-a.v),f:v=>fmt(v)+'%',ref:{v:pm('roce'),lab:'median '+pm('roce')+'%'}});
  hBars($('#d2'),{data:PEERS.map(p=>({l:p.n,v:p.invd,hl:p.abc})).sort((a,b)=>b.v-a.v),f:v=>fmt(v)+' d',ref:{v:pm('invd'),lab:'median '+pm('invd')+' d'}});
}
function dPeer(el,name){const p=PEERS.find(x=>x.n===name)||ABC;$('#dt').textContent=p.abc?'Company ABC vs peer median':`${p.n} vs Company ABC`;$('#ds').textContent=p.note||'Profile against the median of the five listed peers';
  const ms=[['rev','Revenue ₹ Cr',0],['cagr','Revenue CAGR %',1],['ebitda','EBITDA %',1],['pat','PAT %',1],['roce','ROCE %',0],['ap','A&P % of revenue',1],['invd','Inventory days',0],['wcd','Working-capital days',0]];
  const other=p.abc?Object.fromEntries(ms.map(([k])=>[k,pm(k)])):ABC;const on=p.abc?'Peer median':'Company ABC';
  el.innerHTML=box('c12',[p.abc?'Where ABC stands':`What ${p.n} does differently`,'Gap = this company minus the comparator'],`<div class="tw"><table><thead><tr><th>Metric</th><th class="n">${p.abc?'Company ABC':p.n}</th><th class="n">${on}</th><th class="n">Gap</th></tr></thead><tbody>${ms.map(([k,l,d])=>`<tr><td>${l}</td><td class="n"><b>${fmt(p[k],d)}</b></td><td class="n">${fmt(other[k],d)}</td><td class="n">${sgn(p[k]-other[k],d)}</td></tr>`).join('')}</tbody></table></div><button class="btn" id="backP">← Back to scorecard</button>`);$('#backP').onclick=()=>openDrill('peers');}
function dTrend(el){
  el.innerHTML=box('c7',['Revenue stalled after FY22','₹ Cr'],`<div class="fig" style="height:260px" id="d1"></div>`)+box('c5',['Indexed growth vs industry','FY20 = 100'],`<div class="fig" style="height:260px" id="d2"></div>`)
   +box('c12',['Five-year table',''],`<div class="tw"><table><thead><tr><th>Year</th><th class="n">Revenue ₹ Cr</th><th class="n">YoY %</th><th class="n">PAT %</th><th class="n">PAT ₹ Cr</th><th class="n">Industry index</th><th class="n">ABC index</th><th class="n">Gap ₹ Cr</th></tr></thead><tbody>${TR.y.map((y,i)=>{const ii=100*(1+IND/100)**i,ai=TR.rev[i]/TR.rev[0]*100;return `<tr${i===4?' class="hl"':''}><td>${y}</td><td class="n">${fmt(TR.rev[i])}</td><td class="n">${i?sgn((TR.rev[i]/TR.rev[i-1]-1)*100,1):'–'}</td><td class="n">${fmt(TR.pat[i],1)}</td><td class="n">${fmt(TR.rev[i]*TR.pat[i]/100)}</td><td class="n">${fmt(ii,1)}</td><td class="n">${fmt(ai,1)}</td><td class="n">${sgn(TR.rev[0]*(ai-ii)/100,0)}</td></tr>`;}).join('')}</tbody></table></div>`);
  vBars($('#d1'),{x:TR.y,v:TR.rev});lines($('#d2'),{x:TR.y,series:[{n:'Industry',c:C.ink,v:TR.y.map((_,i)=>100*(1+IND/100)**i),dash:'5 4',nodots:1},{n:'ABC',c:C.brick,v:TR.rev.map(v=>v/TR.rev[0]*100),w:3}],f:v=>fmt(v,0)});}
function dCat(el){
  el.innerHTML=box('c6',['The decline is broad-based: −11% to −13% in every region','₹ Mn'],`<div class="legend" id="dl"></div><div class="fig" style="height:250px" id="d1"></div>`)+box('c6',['Category revenue','₹ Mn'],`<div class="legend" id="dl2"></div><div class="fig" style="height:250px" id="d2"></div>`)
   +box('c12',['Category P&L snapshot',''],`<div class="tw"><table><thead><tr><th>Category</th><th class="n">Revenue FY23</th><th class="n">Revenue FY24</th><th class="n">YoY %</th><th class="n">Share FY24</th><th class="n">EBITDA FY23</th><th class="n">EBITDA FY24</th><th class="n">EBITDA ₹ Mn FY24</th></tr></thead><tbody>${CATS.map((c,i)=>`<tr><td>${c}</td><td class="n">${fmt(BU.r23[i],1)}</td><td class="n">${fmt(BU.r24[i],1)}</td><td class="n dn">${sgn((BU.r24[i]/BU.r23[i]-1)*100,1)}</td><td class="n">${fmt(BU.r24[i]/144.03*100,0)}%</td><td class="n">${fmt(BU.e23[i],1)}%</td><td class="n">${fmt(BU.e24[i],1)}%</td><td class="n">${fmt(BU.r24[i]*BU.e24[i]/100,2)}</td></tr>`).join('')}<tr class="tot"><td>Beverages BU</td><td class="n">163.9</td><td class="n">144.0</td><td class="n dn">−12.1</td><td class="n">100%</td><td class="n">11.7%</td><td class="n">9.6%</td><td class="n">13.8</td></tr></tbody></table></div>`);
  legend($('#dl'),[[C.prior,'FY23'],[C.brick,'FY24']]);legend($('#dl2'),[[C.prior,'FY23'],[C.brick,'FY24']]);
  groupBars($('#d1'),{cats:BU.reg,series:[{n:'FY23',c:C.prior,v:BU.g23},{n:'FY24',c:C.brick,v:BU.g24}],delta:1});
  groupBars($('#d2'),{cats:['Carbonated','Non-Carb.','Dairy','Water'],series:[{n:'FY23',c:C.prior,v:BU.r23},{n:'FY24',c:C.brick,v:BU.r24}],f:v=>fmt(v,1),yf:v=>fmt(v),delta:1});}
function dRm(el){const rm=[...RM].sort((a,b)=>(b[2]-b[1])-(a[2]-a[1])),tp=rm.reduce((a,r)=>a+r[1],0),ta=rm.reduce((a,r)=>a+r[2],0),mx=Math.max(...rm.map(r=>(r[2]/r[1]-1)*100));
  el.innerHTML=box('c12',['Sugar and PET resin drove two-thirds of the ₹6.7 Mn increase','Flag: above 20% = hedge or renegotiate'],`<div class="tw"><table><thead><tr><th>Material</th><th class="n">FY23</th><th class="n">FY24</th><th class="n">Δ ₹ Mn</th><th class="n">Δ %</th><th style="width:30%">Inflation</th><th class="n">Share of Δ</th><th>Action</th></tr></thead><tbody>${rm.map(r=>{const d=r[2]-r[1],p=d/r[1]*100;return `<tr><td>${r[0]}</td><td class="n">${fmt(r[1],1)}</td><td class="n">${fmt(r[2],1)}</td><td class="n dn">${sgn(d,1)}</td><td class="n dn">${sgn(p,1)}</td><td><div style="height:8px;border-radius:4px;background:rgba(15,27,51,.07)"><div style="height:8px;border-radius:4px;width:${p/mx*100}%;background:${p>20?C.brick:C.brick2}"></div></div></td><td class="n">${fmt(d/(ta-tp)*100,0)}%</td><td>${p>20?'<span class="pill p-bad">Hedge / renegotiate</span>':p>10?'<span class="pill p-warn">Monitor</span>':'<span class="pill p-neu">Stable</span>'}</td></tr>`;}).join('')}<tr class="tot"><td>Total</td><td class="n">${fmt(tp,1)}</td><td class="n">${fmt(ta,1)}</td><td class="n">${sgn(ta-tp,1)}</td><td class="n">${sgn((ta/tp-1)*100,1)}</td><td></td><td class="n">100%</td><td></td></tr></tbody></table></div>`)
  +box('c12',['Cost bridge by cost type','₹ Mn'],`<div class="tw"><table><thead><tr><th>Cost type</th><th class="n">FY23</th><th class="n">Inflation</th><th class="n">Volume</th><th class="n">FY24</th><th class="n">Δ %</th></tr></thead><tbody>${['rm','pk','vo','total'].map(k=>{const b=BRIDGE[k],e=b.py+b.inf+b.vol;return `<tr class="${k==='total'?'tot':''}"><td>${b.n}</td><td class="n">${fmt(b.py,1)}</td><td class="n dn">${sgn(b.inf,1)}</td><td class="n up">${sgn(b.vol,1)}</td><td class="n">${fmt(e,1)}</td><td class="n">${sgn((e/b.py-1)*100,1)}</td></tr>`;}).join('')}</tbody></table></div>`);}
function dPrice(el){
  el.innerHTML=box('c4',null,`<div class="seg" id="pcat" style="margin-bottom:6px"></div><div class="seg" id="pre" style="margin-bottom:4px"></div><div id="pctl"></div><p class="note" id="pnote"></p>`)
   +`<div class="c8" style="display:flex;flex-direction:column;gap:14px"><div class="kpis" id="pk" style="grid-auto-flow:row;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"></div>${box('',['Unit economics: MRP down to contribution','₹ per unit · scenario'],`<div class="fig" style="height:250px" id="pw"></div>`)}</div>`
   +box('c7',['Profit pool: change in total contribution vs base','₹ lakh · rows = MRP change, columns = consumer discount · outlined = current scenario'],`<div class="fig" style="height:300px" id="ph"></div><p class="note" id="phn"></p>`)
   +box('c5',['P&L: base vs scenario','₹ per unit and ₹ lakh in total'],`<div class="tw" id="pt"></div>`);
  seg($('#pcat'),Object.entries(PC).map(([k,v])=>[k,v.n]),st.pcat,k=>{st.pcat=k;ctl();upd();});
  seg($('#pre'),[['base','Base'],['price','Price +8%'],['promo','Promo push']],'base',k=>{const b=pbase(st.pcat);st.price[st.pcat]=k==='base'?b:k==='price'?{...b,mrp:Math.round(b.mrp*1.08)}:{...b,disc:b.disc+10,scheme:b.scheme+1.5};ctl();upd();});
  function ctl(){const k=st.pcat,b=PC[k],s=st.price[k],c=$('#pctl');c.innerHTML='';$('#pnote').textContent=`${b.n} · ${b.pack} · base volume ${fmt(b.vol)} units · price elasticity ${b.e}`;
    [['mrp','MRP',Math.round(b.mrp*.8),Math.round(b.mrp*1.3),1,v=>'₹'+fmt(v),b.mrp],['disc','Consumer discount',0,60,.5,v=>fmt(v,1)+'%',b.disc],['scheme','Retailer schemes',0,12,.5,v=>fmt(v,1)+'%',b.scheme],['inf','RM & packing inflation',-10,30,1,v=>sgn(v,0,'%'),0]]
     .forEach(([key,l,mn,mx,stp,f,bv])=>{const i=slider(c,{id:'pc-'+key,label:l,min:mn,max:mx,step:stp,value:s[key],f,base:bv});i.addEventListener('input',()=>{s[key]=+i.value;upd();});});}
  function upd(){const k=st.pcat,b=PC[k],s=st.price[k],B=price(k,pbase(k)),X=price(k,s),dc=v=>v>0.0001?'up':v<-0.0001?'dn':'flat';
    $('#pk').innerHTML=[kpi({l:'Net realisation / unit',v:'₹'+fmt(X.nr,2),d:sgn(X.nr-B.nr,2)+' vs base',c:dc(X.nr-B.nr)}),kpi({l:'Volume',v:fmt(X.vol),d:sgn((X.vol/B.vol-1)*100,1,'%'),c:dc(X.vol-B.vol)}),kpi({l:'Net revenue',v:'₹'+fmt(X.rev/1e5,1),u:'L',d:sgn((X.rev/B.rev-1)*100,1,'%'),c:dc(X.rev-B.rev)}),kpi({lead:1,l:'Contribution',v:'₹'+fmt(X.mc/1e5,1),u:'L',d:sgn((X.mc-B.mc)/1e5,1)+' L vs base',c:dc(X.mc-B.mc)}),kpi({l:'Contribution %',v:fmt(X.mp,1)+'%',d:sgn(X.mp-B.mp,1,' pts'),c:dc(X.mp-B.mp)})].join('');
    waterfall($('#pw'),{steps:[{l:'MRP',v:X.mrp,k:'tot',c:C.ink},{l:'Tax/chan.',v:-X.tax},{l:'Schemes',v:-X.scheme},{l:'Discount',v:-X.disc},{l:'Net real.',v:X.nr,k:'tot',c:'#8c8c99'},{l:'Raw mat.',v:-X.rm},{l:'Packing',v:-X.pk},{l:'Variable',v:-X.vc},{l:'Freight',v:-X.fr},{l:'Contrib.',v:X.mu,k:'tot',c:X.mu>=0?C.good:C.bad}],upBad:false});
    const r=(l,a,c,ta,tc,cl='')=>`<tr class="${cl}"><td>${l}</td><td class="n">${a}</td><td class="n">${c}</td><td class="n">${ta??''}</td><td class="n">${tc??''}</td></tr>`,L=v=>fmt(v/1e5,2);
    $('#pt').innerHTML=`<table><thead><tr><th></th><th class="n">Base /u</th><th class="n">Scen. /u</th><th class="n">Base ₹L</th><th class="n">Scen. ₹L</th></tr></thead><tbody>${r('Volume',fmt(B.vol),fmt(X.vol))}${r('MRP',fmt(B.mrp,2),fmt(X.mrp,2))}${r('Tax & channel',fmt(B.tax,2),fmt(X.tax,2))}${r('Schemes',fmt(B.scheme,2),fmt(X.scheme,2))}${r('Discounts',fmt(B.disc,2),fmt(X.disc,2))}${r('Net realisation',fmt(B.nr,2),fmt(X.nr,2),L(B.rev),L(X.rev),'tot')}<tr class="sec"><td colspan="5">Variable cost</td></tr>${r('Raw material',fmt(B.rm,2),fmt(X.rm,2),L(B.rm*B.vol),L(X.rm*X.vol))}${r('Packing',fmt(B.pk,2),fmt(X.pk,2),L(B.pk*B.vol),L(X.pk*X.vol))}${r('Variable conv.',fmt(B.vc,2),fmt(X.vc,2),L(B.vc*B.vol),L(X.vc*X.vol))}${r('Freight',fmt(B.fr,2),fmt(X.fr,2),L(B.fr*B.vol),L(X.fr*X.vol))}${r('Contribution',fmt(B.mu,2),fmt(X.mu,2),L(B.mc),L(X.mc),'tot')}${r('Contribution %',fmt(B.mp,1)+'%',fmt(X.mp,1)+'%','','','hl')}</tbody></table>`;
    const ms=[-15,-10,-5,0,5,10,15],ds=[0,5,10,15,20,25,30];const vals=ms.map(m=>ds.map(d=>(price(k,{...s,mrp:b.mrp*(1+m/100),disc:d}).mc-B.mc)/1e5));
    const mi=ms.reduce((bi,m,i)=>Math.abs(b.mrp*(1+m/100)-s.mrp)<Math.abs(b.mrp*(1+ms[bi]/100)-s.mrp)?i:bi,0),di=ds.reduce((bi,d,i)=>Math.abs(d-s.disc)<Math.abs(ds[bi]-s.disc)?i:bi,0);
    heat($('#ph'),{rl:ms.map(m=>`${m>0?'+':''}${m}% · ₹${fmt(b.mrp*(1+m/100))}`),cl:ds.map(d=>d+'%'),vals,cur:[mi,di]});
    let bb=[0,0];vals.forEach((row,i)=>row.forEach((v,j)=>{if(v>vals[bb[0]][bb[1]])bb=[i,j];}));
    $('#phn').textContent=`Best cell on this grid: MRP ${ms[bb[0]]>0?'+':''}${ms[bb[0]]}% with a ${ds[bb[1]]}% discount, ₹${sgn(vals[bb[0]][bb[1]],1)} L vs base. ${b.e>1?'Demand is elastic, so deep discounts destroy value fast.':'Demand is inelastic, so there is room to take price.'}`;}
  ctl();upd();}
function dAge(el){const tot=AGE.map(r=>r.v.reduce((a,b)=>a+b,0));
  el.innerHTML=box('c12',['Ageing by category',"units '000"],`<div class="legend" id="dl"></div><div class="fig" style="height:230px" id="d1"></div>`)
   +box('c12',['Ageing table',"units '000 · share over 90 days flagged"],`<div class="tw"><table><thead><tr><th>Category</th>${AGEK.map(k=>`<th class="n">${k}</th>`).join('')}<th class="n">Total</th><th class="n">&gt; 90 days</th><th>Action</th></tr></thead><tbody>${AGE.map((r,i)=>{const o=(r.v[3]+r.v[4]+r.v[5])/tot[i]*100;return `<tr><td>${r.c}</td>${r.v.map(v=>`<td class="n">${v||'–'}</td>`).join('')}<td class="n"><b>${tot[i]}</b></td><td class="n">${fmt(o,0)}%</td><td>${o>60?'<span class="pill p-bad">Liquidate + stop transfers</span>':o>30?'<span class="pill p-warn">Re-plan production</span>':'<span class="pill p-good">Healthy</span>'}</td></tr>`;}).join('')}</tbody></table></div>`);
  legend($('#dl'),AGEK.map((k,i)=>[AGEC[i],k]));stacked($('#d1'),{rows:AGE,keys:AGEK,colors:AGEC});}
function dFrt(el){
  el.innerHTML=box('c12',null,`<div class="ctl" style="padding-top:0"><div class="t"><span>Freight rate (₹ per km per truck-load)<em>base ₹38</em></span><b id="kmv"></b></div><input type="range" id="km" min="20" max="65" step="1" value="${st.km}" aria-label="Freight rate"></div><div class="statrow" id="fs" style="margin-top:8px"></div>`)
   +box('c12',['Margin after freight, by SKU','20% floor dashed'],`<div class="fig" style="height:380px" id="d1"></div>`)
   +box('c12',['Lane table','₹ per unit'],`<div class="tw" id="ft"></div>`);
  const k=$('#km');k.oninput=()=>{st.km=+k.value;u();};
  function u(){$('#kmv').textContent='₹'+st.km+' / km';const rows=TRANS.map(t=>frt(t,st.km));const bad=rows.filter(r=>r.g1<20).length,avg=rows.reduce((a,r)=>a+r.g0-r.g1,0)/rows.length;
    const be=Math.min(...TRANS.map(t=>(t.sp*.8-t.cost)/(t.t/38)));
    $('#fs').innerHTML=[['SKUs below 20%',`${bad} of ${rows.length}`],['Avg margin erosion',fmt(avg,1)+' pts'],['Worst lane','Delhi → Mumbai'],['Rate where first SKU hits 20%',be>0?`₹${fmt(be,0)}/km`:'already below']].map(([l,v])=>`<div class="stat"><span>${l}</span><b>${v}</b></div>`).join('');
    dumbbell($('#d1'),{rows:rows.map(r=>({l:r.sku,a:r.g0,b:r.g1})),names:['Before freight','After freight'],lw:150,floor:20,mxv:60});
    $('#ft').innerHTML=`<table><thead><tr><th>SKU</th><th>Lane</th><th class="n">SP</th><th class="n">Landed cost</th><th class="n">Freight</th><th class="n">Cost after freight</th><th class="n">GM before</th><th class="n">GM after</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.sku}</td><td>${r.from} → ${r.to}</td><td class="n">${fmt(r.sp)}</td><td class="n">${fmt(r.cost,1)}</td><td class="n">${fmt(r.f,1)}</td><td class="n">${fmt(r.rc,1)}</td><td class="n">${fmt(r.g0,1)}%</td><td class="n"><span class="pill ${r.g1<20?'p-bad':r.g1<30?'p-warn':'p-good'}">${fmt(r.g1,1)}%</span></td></tr>`).join('')}</tbody></table>`;}
  u();}
function dLiq(el){
  el.innerHTML=box('c4',['Markdown by category','Optimal = best P&L vs doing nothing'],`<div id="lc"></div><button class="btn" id="lo">Apply optimal markdowns</button>`)
   +`<div class="c8" style="display:flex;flex-direction:column;gap:14px">${box('',null,`<div class="statrow" id="ls"></div><div class="fig" style="height:200px" id="d1"></div>`)}</div>`
   +box('c12',['SKU detail',''],`<div class="tw" id="lt"></div>`);
  const c=$('#lc');CATS.forEach(cat=>{const id='lq'+cat.replace(/\W/g,'');const i=slider(c,{id,label:`${cat}<em>optimal ${OPT[cat]}%</em>`,min:0,max:60,step:1,value:st.liq[cat],f:v=>v+'%'});i.addEventListener('input',()=>{st.liq[cat]=+i.value;u();});});
  $('#lo').onclick=()=>{CATS.forEach(cat=>{st.liq[cat]=OPT[cat];const id='lq'+cat.replace(/\W/g,'');$('#'+id).value=OPT[cat];$('#'+id+'-v').textContent=OPT[cat]+'%';});u();};
  function u(){const L=liq(LIQ,st.liq);$('#ls').innerHTML=[['Units at risk',fmt(L.u)],['Units cleared',fmt(L.cl/L.u*100,0)+'%'],['Cash recovered','₹'+fmt(L.rec/1e5,2)+' L'],['Write-off avoided','₹'+fmt((L.woB-L.woA)/1e5,2)+' L'],['Net vs do-nothing',(L.g>=0?'+':'−')+'₹'+fmt(Math.abs(L.g)/1e5,2)+' L']].map(([l,v])=>`<div class="stat"><span>${l}</span><b>${v}</b></div>`).join('');
    hBars($('#d1'),{data:CATS.map(cat=>({l:`${cat} @ ${st.liq[cat]}%`,v:Math.max(0,liq(LIQ.filter(r=>r.c===cat),st.liq).g/1e5),hl:true})),f:v=>'₹'+fmt(v,2)+' L',lw:174});
    $('#lt').innerHTML=`<table><thead><tr><th>SKU</th><th>Category</th><th class="n">Units</th><th class="n">MRP</th><th class="n">SP</th><th class="n">Disc.</th><th class="n">Disc. SP</th><th class="n">Cost</th><th class="n">GM orig.</th><th class="n">GM revised</th><th class="n">Sell-through</th><th class="n">Gain ₹</th></tr></thead><tbody>${L.out.map(r=>`<tr><td>${r.sku}</td><td>${r.c}</td><td class="n">${fmt(r.u)}</td><td class="n">${fmt(r.mrp)}</td><td class="n">${fmt(r.sp)}</td><td class="n">${fmt(r.d*100)}%</td><td class="n">${fmt(r.nsp,1)}</td><td class="n">${fmt(r.cost,1)}</td><td class="n">${fmt(r.g0,1)}%</td><td class="n ${r.g1<0?'dn':''}">${fmt(r.g1,1)}%</td><td class="n">${fmt(r.s*100,0)}%</td><td class="n ${r.gain>=0?'up':'dn'}">${sgn(r.gain,0)}</td></tr>`).join('')}</tbody></table><p class="note">Sell-through = 30% + 65% × (1 − e<sup>−k × discount</sup>); k: Dairy 7, Carbonated 5, Non-Carbonated 3, Water 2.2. Unsold stock is written off at cost.</p>`;}
  u();}
