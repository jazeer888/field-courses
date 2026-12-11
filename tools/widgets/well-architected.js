/* ---------- Well-Architected course widgets (need the core pack) ---------- */
/* ---------- availability calculator: chain of components, each with copies ---------- */
W.avail=function(el){
  const A=D.avail, L=[99,99.5,99.9,99.95,99.99];
  S.w.av=S.w.av||{a:A.comps.map(c=>c[1]),n:A.comps.map(c=>c[3]||1)};
  const v=S.w.av;
  const per=A.comps.map((c,i)=>1-Math.pow(1-L[v.a[i]]/100,v.n[i]));
  const comp=per.reduce((x,y)=>x*y,1);
  const ok=comp*100>=A.target-1e-9;
  el.innerHTML=`<div class="avlist">${A.comps.map((c,i)=>`<div class="avrow">
      <div class="avname"><b>${esc(c[0])}</b><small>${esc(c[2])}</small></div>
      <div class="avctl"><span class="wlabel">Each copy</span><div class="seg">${L.map((l,j)=>`<button type="button" class="${j===v.a[i]?"on":""}" data-k="a" data-i="${i}" data-v="${j}">${l}%</button>`).join("")}</div></div>
      <div class="avctl"><span class="wlabel">Copies</span><div class="seg">${[1,2,3].map(n=>`<button type="button" class="${n===v.n[i]?"on":""}" data-k="n" data-i="${i}" data-v="${n}">${n}</button>`).join("")}</div></div>
      <div class="avres mono">${pct(per[i])}</div></div>`).join("")}</div>
    <div class="formula">chain  = A₁ × A₂ × A₃ × …        (every part must work)
copies = 1 − (1 − A)ⁿ             (any one copy is enough, if they fail independently)</div>
    <div class="stats">
      <div class="stat"><div class="v">${pct(comp)}</div><div class="l">whole workload</div></div>
      <div class="stat"><div class="v">${dur((1-comp)*43200)}</div><div class="l">expected downtime per 30-day month</div></div>
      <div class="stat"><div class="v">${dur((1-comp)*525600)}</div><div class="l">expected downtime per year</div></div></div>
    <div class="notice ${ok?"ok":"bad"}">${ok?`<b>Meets the ${A.target}% target.</b> `:`<b>Misses the ${A.target}% target.</b> `}${esc(ok?A.okMsg:A.badMsg)}</div>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.dataset.k==="a")v.a[i]=+b.dataset.v;else v.n[i]=+b.dataset.v;save();W.avail(el);});
};

/* ---------- cost levers simulator ---------- */
W.costsim=function(el){
  const C=D.cost;
  const LV=[
    ["rs","Rightsize oversized production servers","Most run below 30% CPU. Move them down one size."],
    ["sch","Stop dev and test environments outside working hours","Running 50 of 168 hours a week instead of all of them."],
    ["com",C.commit,"Commit to a steady baseline for one year in exchange for a lower rate."],
    ["arc","Move logs older than 30 days to "+C.archive,"Same data, cheaper storage tier, slower to read back."],
    ["idl","Delete unattached disks, old snapshots and idle IP addresses","Leftovers from past experiments that nobody owns."],
    ["zone","Remove the second availability zone","Run production in one zone only."],
    ["logs","Switch off most application logging","Keep only error logs."]];
  S.w.co=S.w.co||{};
  const o=S.w.co;
  const rows=[
    ["Production compute",4000,4000*(o.rs?0.8:1)*(o.zone?0.65:1)*(o.com?0.72:1)],
    ["Dev and test compute",1500,1500*(o.sch?0.3:1)],
    ["Managed database",2200,2200*(o.zone?0.6:1)*(o.com?0.8:1)],
    ["Storage and logs",900,900*(o.arc?0.6:1)*(o.logs?0.67:1)],
    ["Idle leftovers",400,o.idl?0:400]];
  const before=rows.reduce((a,r)=>a+r[1],0), after=rows.reduce((a,r)=>a+r[2],0);
  const warns=[];
  if(o.zone) warns.push(["bad",`<b>${esc(D.P.rel)} pays for this.</b> One zone is now a single point of failure. A zone outage takes the whole store offline. This is a deliberate trade-off, not free savings.`]);
  if(o.logs) warns.push(["bad",`<b>${esc(D.P.ops)} and ${esc(D.P.sec)} pay for this.</b> When the next incident happens you'll have no trail to debug it or to show what an attacker touched.`]);
  if(o.com&&!o.rs) warns.push(["warn",`<b>Order matters.</b> You committed to a year of oversized servers. Rightsize first, then commit to what's left.`]);
  el.innerHTML=`<div class="evbtns">${LV.map(l=>`<button type="button" class="evbtn ${o[l[0]]?"on":""}" data-k="${l[0]}"><b>${o[l[0]]?"✓ ":""}${esc(l[1])}</b><small>${esc(l[2])}</small></button>`).join("")}</div>
    <div class="tw"><table><thead><tr><th>Monthly cost</th><th>Before</th><th>After</th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="num">${money(r[1])}</td><td class="num">${money(r[2])}</td></tr>`).join("")}
      <tr><td><b>Total</b></td><td class="num"><b>${money(before)}</b></td><td class="num"><b>${money(after)}</b></td></tr></tbody></table></div>
    <div class="stats"><div class="stat"><div class="v">${money(before-after)}</div><div class="l">saved per month</div></div>
      <div class="stat"><div class="v">${Math.round((before-after)/before*100)}%</div><div class="l">of the bill</div></div></div>
    ${warns.map(w=>`<div class="notice ${w[0]}">${w[1]}</div>`).join("")}
    ${!warns.length&&after<before?`<div class="notice ok">Every saving so far is pure waste removed. No other pillar pays for it.</div>`:""}
    <p style="font-size:13px;color:var(--muted)">Illustrative numbers for a small online store, not real prices.</p>`;
  el.querySelectorAll(".evbtn").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(o[k])delete o[k];else o[k]=1;save();W.costsim(el);});
};

/* ---------- safe deployment simulator ---------- */
W.deploy=function(el){
  const ST=[
    ["All at once","Replace every server with the new version in one go.",100,30,"Everyone gets the bug at once. Rolling back means a second full deployment."],
    ["Rolling, 25% at a time","Update a quarter of the servers, check health, then the next quarter.",25,15,"The health check fails after the first batch, so the rollout stops. A quarter of users saw errors until the batch was replaced."],
    ["Blue-green","Build a full copy with the new version, then switch all traffic to it.",100,3,"Everyone hits the bug the moment traffic switches, but switching back to the old copy takes a couple of minutes."],
    ["Canary with automatic rollback","Send 5% of traffic to the new version, compare its error rate with the old one, and roll back automatically if it's worse.",5,8,"Only the canary slice saw errors, and the pipeline rolled back on its own."]];
  const v=S.w.dp==null?0:S.w.dp, s=ST[v];
  const max=Math.max(...ST.map(x=>x[2]*x[3]));
  el.innerHTML=`<div class="wlabel">A release with a bug that makes 1 in 3 checkouts fail. Pick how to ship it.</div>
    <div class="evbtns">${ST.map((x,i)=>`<button type="button" class="evbtn ${i===v?"on":""}" data-i="${i}"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></button>`).join("")}</div>
    <div class="stats"><div class="stat"><div class="v">${s[2]}%</div><div class="l">of users exposed</div></div>
      <div class="stat"><div class="v">${s[3]} min</div><div class="l">until back to normal</div></div>
      <div class="stat"><div class="v">${(s[2]*s[3]).toLocaleString("en-US")}</div><div class="l">user-%-minutes of impact</div></div></div>
    <div class="notice ${v===3?"ok":v===0?"bad":"warn"}">${esc(s[4])}</div>
    <div class="hbars">${ST.map((x,i)=>`<div class="hbar ${i===v?"on":""}"><span>${esc(x[0])}</span><div class="meter ${x[2]*x[3]>1000?"over":x[2]*x[3]>100?"warn":""}"><i style="width:${Math.max(2,x[2]*x[3]/max*100)}%"></i></div><span class="mono">${(x[2]*x[3]).toLocaleString("en-US")}</span></div>`).join("")}</div>
    <p style="font-size:13px;color:var(--muted)">Illustrative numbers. ${esc(D.deployNote)}</p>`;
  el.querySelectorAll(".evbtn").forEach(b=>b.onclick=()=>{S.w.dp=+b.dataset.i;save();W.deploy(el);});
};

/* ---------- scaling explorer: one day of traffic ---------- */
W.scale=function(el){
  const DM=[3,2,2,2,2,3,4,6,7,7,7,8,8,7,7,7,8,9,10,10,9,7,5,4];
  const FX=[4,6,8,10,14];
  S.w.sc2=S.w.sc2||{mode:0,f:2};
  const v=S.w.sc2;
  const cap=DM.map(d=>v.mode===0?FX[v.f]:Math.max(2,Math.ceil(d/0.75)));
  const over=DM.filter((d,i)=>d>cap[i]).length;
  const ih=cap.reduce((a,b)=>a+b,0), util=DM.reduce((a,b)=>a+b,0)/ih;
  const top=14;
  el.innerHTML=`<div class="fields">
      <div class="field"><span class="wlabel">Capacity</span><div class="seg">${["Fixed number of servers","Autoscale to 75% busy"].map((l,i)=>`<button type="button" class="${i===v.mode?"on":""}" data-k="mode" data-v="${i}">${l}</button>`).join("")}</div></div>
      ${v.mode===0?`<div class="field"><span class="wlabel">Servers, all day</span><div class="seg">${FX.map((n,i)=>`<button type="button" class="${i===v.f?"on":""}" data-k="f" data-v="${i}">${n}</button>`).join("")}</div></div>`:""}
    </div>
    <div class="day" role="img" aria-label="Demand and capacity for each hour of the day">${DM.map((d,i)=>`<div class="hr ${d>cap[i]?"over":""}"><i class="dem" style="height:${d/top*100}%"></i><i class="cap" style="bottom:${Math.min(cap[i],top)/top*100}%"></i><span>${i%6===0?i+"h":""}</span></div>`).join("")}</div>
    <p style="font-size:13px;color:var(--muted)">Bars: demand in each hour (one unit fills one server). Line: servers running. Red bars: more demand than servers.</p>
    <div class="stats"><div class="stat"><div class="v">${over} h</div><div class="l">hours overloaded</div></div>
      <div class="stat"><div class="v">${ih}</div><div class="l">server-hours paid for</div></div>
      <div class="stat"><div class="v">${Math.round(util*100)}%</div><div class="l">average utilization</div></div></div>
    <div class="notice ${over?"bad":v.mode===0?"warn":"ok"}">${over?"Customers wait or get errors at the busiest hours. Fixed capacity sized for the average fails at the peak.":v.mode===0?"No overload, but you pay for peak capacity all night while it sits mostly idle.":"Capacity follows demand: no overload and far fewer server-hours. Real autoscaling reacts with a delay of minutes, so known peaks still deserve a scheduled scale-up ahead of time."}</div>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.v;save();W.scale(el);});
};

/* ---------- review simulator ---------- */
W.review=function(el){
  const R=D.review, A=["Yes","Partly","No"];
  S.w.rv=S.w.rv||{};
  const v=S.w.rv;
  const done=Object.keys(v).length;
  const ps=[...new Set(R.qs.map(q=>q[0]))];
  const score=p=>{const qs=R.qs.map((q,i)=>[q,i]).filter(x=>x[0][0]===p);const a=qs.filter(x=>v[x[1]]!=null);if(!a.length)return null;return Math.round(a.reduce((s,x)=>s+(2-v[x[1]]),0)/(a.length*2)*100);};
  const issues=R.qs.map((q,i)=>[q,i,v[i]]).filter(x=>x[2]===2||x[2]===1).sort((a,b)=>b[2]-a[2]);
  el.innerHTML=`<div class="wlabel">${esc(R.intro)}</div>
    <div class="sort">${R.qs.map((q,i)=>`<div class="sitem ${v[i]==null?"":v[i]===0?"right":v[i]===2?"wrong":""}"><span class="txt"><small>${esc(D.P[q[0]])}</small>${esc(q[1])}</span>
      <div class="seg">${A.map((a,j)=>`<button type="button" class="${v[i]===j?"on":""}" data-i="${i}" data-v="${j}">${a}</button>`).join("")}</div></div>`).join("")}</div>
    <p style="font-size:14px;color:var(--muted)">${done}/${R.qs.length} answered</p>
    ${done?`<div class="hbars">${ps.map(p=>{const s=score(p);return `<div class="hbar"><span>${esc(D.P[p])}</span><div class="meter ${s==null?"":s<50?"over":s<100?"warn":""}"><i style="width:${s==null?0:Math.max(3,s)}%"></i></div><span class="mono">${s==null?"–":s+"%"}</span></div>`;}).join("")}</div>
    <div><div class="wlabel" style="margin-bottom:6px">${esc(R.planTitle)}</div>${issues.length?`<ol class="plan">${issues.map(x=>`<li><span class="pill ${x[2]===2?"bad":"warn"}">${esc(x[2]===2?R.high:R.med)}</span> ${esc(x[0][2])}</li>`).join("")}</ol>`:`<p>No issues found yet.</p>`}</div>`:""}`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.i]=+b.dataset.v;save();W.review(el);});
};

/* ---------- Well-Architected diagrams (need the diagrams pack and D.cloud) ---------- */

/* one online store; every pillar shapes different parts of it */
function storeSVG(hl){
  const C=D.cloud; hl=hl||{};
  const n=k=>hl.all||(hl.nodes||[]).includes(k), a=k=>hl.all||(hl.arrows||[]).includes(k);
  return `<svg viewBox="0 0 800 494" role="img" aria-label="An online store on ${esc(C.name)}: customers reach a CDN and web firewall, then a load balancer in one region. App servers and a primary and standby database run in two zones. Identity, a deployment pipeline, monitoring and backups in another region sit around it.">${MK("st")}
  ${node("users",320,8,160,52,"Customers",[],n("users"))}
  ${node("edge",250,80,300,60,"CDN + web firewall",[C.edge],n("edge"))}
  <rect class="zone" x="170" y="158" width="460" height="328" rx="16"/><text class="zl" x="186" y="182">Region</text>
  ${node("lb",300,172,200,58,"Load balancer",[C.lb],n("lb"))}
  <rect class="zone" x="186" y="252" width="200" height="200" rx="14"/><text class="zl" x="286" y="472" text-anchor="middle">${esc(C.zone)} A</text>
  <rect class="zone" x="414" y="252" width="200" height="200" rx="14"/><text class="zl" x="514" y="472" text-anchor="middle">${esc(C.zone)} B</text>
  ${node("appA",200,280,172,58,"App servers",[C.app],n("appA"))}
  ${node("appB",428,280,172,58,"App servers",[C.app],n("appB"))}
  ${node("dbA",200,362,172,76,"Database",["primary",C.db],n("dbA"))}
  ${node("dbB",428,362,172,76,"Database",["standby",C.db],n("dbB"))}
  ${node("iam",14,84,142,62,"Identity",[C.iam],n("iam"))}
  ${node("pipe",14,280,142,74,"Pipeline",["tested, automated","releases"],n("pipe"))}
  ${node("mon",644,84,142,62,"Monitoring",[C.obs],n("mon"))}
  ${node("bak",644,362,142,76,"Backups",["a copy in","another region"],n("bak"))}
  ${arrow("st","M400 62 L400 76",a("in"),"",0,0)}
  ${arrow("st","M400 142 L400 168",a("in"),"",0,0)}
  ${arrow("st","M350 232 L300 276",a("lb"),"",0,0)}
  ${arrow("st","M450 232 L500 276",a("lb"),"",0,0)}
  ${arrow("st","M286 340 L286 358",a("data"),"",0,0)}
  ${arrow("st","M444 340 L364 360",a("data"),"",0,0)}
  ${arrow("st","M376 400 L424 400",a("sync"),"",0,0)}
  ${arrow("st","M604 400 L640 400",a("bak"),"",0,0)}
  ${arrow("st","M160 312 L196 308",a("deploy"),"",0,0)}
  ${arrow("st","M160 130 L190 156",a("access"),"",0,0)}
  ${arrow("st","M610 156 L640 130",a("metrics"),"",0,0)}
  </svg>`;
}
function storeSteps(){
  const C=D.cloud, P=C.p, z=C.zones;
  const ST=[
    {all:true,h:"One online store, every pillar",p:C.overview},
    {n:["lb","appA","appB","dbA","dbB","bak"],a:["lb","sync","bak"],h:P.rel,p:`Copies of the app run in two ${z} behind a load balancer, so losing one ${z.replace(/s$/,"")} doesn't take the store down. The database keeps a standby copy in the second ${z.replace(/s$/,"")}, and backups go to another region, because replication copies mistakes and deletions too.`},
    {n:["edge","iam","dbA","dbB"],a:["access","in"],h:P.sec,p:`A web firewall at the edge filters attacks before they reach the app. Identity (${C.iam}) gives every person and service only the access it needs, with no long-lived keys pasted into code. Data is encrypted at rest and in transit.`},
    {n:["appA","appB","edge","bak"],a:[],h:P.cost,p:"Pay for what the store actually uses: the app tier scales in at night, the steady baseline can use commitment discounts, the CDN takes load off the servers, and old backups move to cheaper storage or expire. Tags show which team owns which part of the bill."},
    {n:["pipe","mon","appA","appB"],a:["deploy","metrics"],h:P.ops,p:`Changes reach production through an automated pipeline: infrastructure as code, small releases, gradual rollout and automatic rollback. Monitoring (${C.obs}) watches what customers experience, and every incident feeds back into improvements.`},
    {n:["edge","lb","appA","appB"],a:["in","lb"],h:P.perf,p:"The CDN serves images and pages from close to customers. The load balancer spreads traffic, and the app tier adds servers when demand rises. Measure first, then tune: pick the right machine types, add caching, and load-test before a big sale."}];
  if(P.sus) ST.push({n:["appA","appB","edge","bak"],a:[],h:P.sus,p:"Run only what's needed: scale in when traffic drops, prefer managed services that share infrastructure efficiently, keep data only as long as it's useful, and consider regions with lower-carbon electricity where requirements allow."});
  return ST;
}
W.store=function(el){ stepFlow(el,"store",storeSVG,storeSteps()); };
function storeRevisit(){
  const C=D.cloud, P=C.p, M2=C.mod;
  const rows=[["rel","Two zones, load balancer, standby database, backups in another region"],["sec","Web firewall, identity with least privilege, encrypted data"],["cost","App tier that scales in, CDN offload, backup lifecycle, tags"],["ops","Pipeline with gradual rollout and rollback, monitoring"],["perf","CDN, load balancer, autoscaling, load tests"],["sus","Scaling in, managed services, data lifecycle, region choice"]].filter(r=>P[r[0]]);
  return `${dgWrap(storeSVG({all:true}),"The same store from module 0. Each pillar is a different question asked about the same design.")}
    <div class="tw"><table><thead><tr><th>Pillar</th><th>Where you see it in the picture</th><th>Module</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td><b>${esc(P[r[0]])}</b></td><td>${esc(r[1])}</td><td class="num">${M2[r[0]]}</td></tr>`).join("")}
    </tbody></table></div>`;
}

/* a house: workload roof, pillars, foundation */
function pillarsSVG(sp){
  const n=sp.pillars.length, x0=40, w=(680-(n-1)*12)/n;
  const col=(p,i)=>{const x=x0+i*(w+12);return `<g data-k="p${i}"><rect class="box" x="${x}" y="88" width="${w}" height="${sp.band?168:92}" rx="10"/>${p[0].map((l,j)=>`<text class="hd" x="${x+w/2}" y="${114+j*17}" text-anchor="middle" style="font-size:12.5px">${esc(l)}</text>`).join("")}<text class="m" x="${x+w/2}" y="${sp.band?158:160}" text-anchor="middle">${esc(p[1])}</text></g>`;};
  const by=sp.band?272:202;
  return `<svg viewBox="0 0 760 ${by+130}" role="img" aria-label="${esc(sp.label)}">
  <polygon class="roof" points="24,74 380,14 736,74"/><text class="hd" x="380" y="58" text-anchor="middle">${esc(sp.roof)}</text>
  ${sp.pillars.map(col).join("")}
  ${sp.band?`<rect class="band" x="30" y="190" width="700" height="44" rx="10"/><text class="hd" x="46" y="210">${esc(sp.band[0])}</text><text class="tx" x="46" y="226">${esc(sp.band[1])}</text>`:""}
  <text class="tx" x="380" y="${by}" text-anchor="middle">${esc(sp.detail)}</text>
  <g data-k="base" class="on"><rect class="box" x="20" y="${by+16}" width="720" height="98" rx="12"/></g>
  <text class="t" x="38" y="${by+44}">${esc(sp.base[0])}</text><text class="s" x="${38+sp.base[0].length*9.2}" y="${by+44}">${esc(sp.base[1])}</text>
  ${sp.base[2].map((l,i)=>`<text class="tx" x="38" y="${by+70+i*19}">${esc(l)}</text>`).join("")}
  </svg>`;
}

/* chain versus redundant copies */
function availSVG(){
  return `<svg viewBox="0 0 760 300" role="img" aria-label="Three components at 99.99% in a chain give about 99.97%. Two independent copies at 99.9% side by side give about 99.9999%.">${MK("av")}
  <rect class="zone" x="10" y="10" width="740" height="130" rx="16"/><text class="zl" x="28" y="34">In a chain: hard dependencies multiply</text>
  ${node("w",30,52,170,64,"Web",["99.99%"],false)}${node("a",240,52,170,64,"API",["99.99%"],false)}${node("d",450,52,170,64,"Database",["99.99%"],false)}
  <g class="no">${node("r1",650,58,90,52,"≈ 99.97%",[],false)}</g>
  ${arrow("av","M204 84 L236 84",false,"",0,0)}${arrow("av","M414 84 L446 84",false,"",0,0)}${arrow("av","M624 84 L646 84",true,"",0,0)}
  <rect class="zone" x="10" y="156" width="740" height="134" rx="16"/><text class="zl" x="28" y="180">Side by side: independent copies</text>
  ${node("c1",30,194,170,40,"Copy 1 · 99.9%",[],false)}${node("c2",30,242,170,40,"Copy 2 · 99.9%",[],false)}
  <path class="axis" d="M204 214 L240 214 L240 262 L204 262"/>
  ${arrow("av","M240 238 L330 238",true,"",0,0)}
  <g class="ok">${node("r2",336,206,170,64,"≈ 99.9999%",["both must fail at once"],false)}</g>
  <text class="tx" x="526" y="232">down only 0.1% × 0.1%</text><text class="tx" x="526" y="252">= 0.0001% of the time</text>
  </svg>`;
}

/* recovery objectives on a timeline */
function rtoSVG(){
  return `<svg viewBox="0 0 760 210" role="img" aria-label="Timeline: last good backup, then the disaster, then service restored. The gap from backup to disaster is the data you can lose, measured by RPO. The gap from disaster to restoration is the downtime, measured by RTO.">${MK("rt")}
  <rect class="band warn" x="170" y="64" width="260" height="34" rx="8"/><text class="hd" x="300" y="86" text-anchor="middle">RPO · data you can lose</text>
  <rect class="band bad" x="430" y="64" width="220" height="34" rx="8"/><text class="hd" x="540" y="86" text-anchor="middle">RTO · time you are down</text>
  <text class="tx" x="300" y="48" text-anchor="middle">orders written here may be gone</text><text class="tx" x="540" y="48" text-anchor="middle">customers can't order</text>
  ${arrow("rt","M30 128 L736 128",false,"",0,0)}<text class="al" x="726" y="118" text-anchor="end">time</text>
  <circle class="dot" cx="170" cy="128" r="7"/><circle class="dot bad" cx="430" cy="128" r="7"/><circle class="dot" cx="650" cy="128" r="7"/>
  <text class="hd" x="170" y="160" text-anchor="middle">Last good backup</text><text class="hd" x="430" y="160" text-anchor="middle">Disaster</text><text class="hd" x="650" y="160" text-anchor="middle">Service restored</text>
  <text class="tx" x="170" y="180" text-anchor="middle">recovery point</text><text class="tx" x="430" y="180" text-anchor="middle">a region fails, data is deleted</text><text class="tx" x="650" y="180" text-anchor="middle">back in business</text>
  </svg>`;
}

/* flows rated by criticality */
function flowsSVG(){
  const row=(y,k,t,s,c,lab,on)=>`${node(k,250,y,490,70,t,[s],on)}<g class="pl ${c}"><rect x="640" y="${y+22}" width="84" height="26" rx="13"/><text x="682" y="${y+40}" text-anchor="middle">${lab}</text></g>`;
  return `<svg viewBox="0 0 760 290" role="img" aria-label="A customer order starts three flows: checkout and payment is high criticality, order confirmation emails are medium, satisfaction surveys are low.">${MK("fl")}
  ${node("cust",20,108,180,74,"Customer",["places an order"],false)}
  ${row(18,"f1","Checkout and payment","must work: failure stops revenue","h","High",true)}
  ${row(110,"f2","Order confirmation email","can wait in a queue and retry later","m","Medium",false)}
  ${row(202,"f3","Satisfaction survey","can be paused during an incident","l","Low",false)}
  ${arrow("fl","M204 132 L246 56",true,"",0,0)}${arrow("fl","M204 145 L246 145",false,"",0,0)}${arrow("fl","M204 158 L246 236",false,"",0,0)}
  </svg>`;
}

/* SLO and error budget */
function budgetSVG(){
  return `<svg viewBox="0 0 760 236" role="img" aria-label="Over 30 days, an SLO of 99.9% leaves an error budget of 0.1%, about 43 minutes. With budget left, ship features; with the budget spent, prioritize reliability.">${MK("eb")}
  <text class="tx" x="30" y="38">30 days of checkout requests</text><text class="tx" x="730" y="38" text-anchor="end">error budget: 0.1% ≈ 43 min</text>
  <rect class="band" x="30" y="50" width="640" height="42" rx="8"/><text class="hd" x="350" y="76" text-anchor="middle">99.9% must succeed: the SLO</text>
  <rect class="band warn" x="674" y="50" width="56" height="42" rx="8"/>
  ${arrow("eb","M300 98 L200 130",false,"",0,0)}${arrow("eb","M700 98 L590 130",false,"",0,0)}
  ${node("left",30,134,330,84,"Budget left",["ship features and run experiments"],true)}
  <g class="no">${node("spent",400,134,330,84,"Budget spent",["pause risky launches,","fix reliability first"],false)}</g>
  </svg>`;
}

/* who secures what */
function sharedSVG(sp){
  const nc=sp.cols.length, x0=290, cw=(740-x0-(nc-1)*10)/nc, rh=44, y0=sp.cols[0][1]?72:56;
  const H=y0+sp.rows.length*(rh+8)+(sp.banner?64:8);
  const lab={you:"You",prov:sp.prov,both:"Shared"};
  return `<svg viewBox="0 0 760 ${H}" role="img" aria-label="${esc(sp.label)}">
  ${sp.cols.map((c,i)=>`<text class="hd" x="${x0+i*(cw+10)+cw/2}" y="28" text-anchor="middle">${esc(c[0])}</text>${c[1]?`<text class="s" x="${x0+i*(cw+10)+cw/2}" y="47" text-anchor="middle">${esc(c[1])}</text>`:""}`).join("")}
  ${sp.rows.map((r,j)=>{const y=y0+j*(rh+8);return `<text class="tx" x="20" y="${y+27}">${esc(r)}</text>`+sp.cells[j].map((c,i)=>`<rect class="cell ${c}" x="${x0+i*(cw+10)}" y="${y}" width="${cw}" height="${rh}" rx="10"/><text class="ct ${c}" x="${x0+i*(cw+10)+cw/2}" y="${y+27}" text-anchor="middle">${esc(lab[c])}</text>`).join("");}).join("")}
  ${sp.banner?`<rect class="band" x="20" y="${H-56}" width="720" height="44" rx="10"/><text class="hd" x="36" y="${H-36}">${esc(sp.banner[0])}</text><text class="tx" x="36" y="${H-19}">${esc(sp.banner[1])}</text>`:""}
  </svg>`;
}

/* fixed capacity versus capacity that follows demand */
function costSVG(){
  const d=[.25,.2,.18,.18,.2,.28,.4,.55,.65,.7,.72,.75,.78,.75,.72,.7,.75,.85,.97,1,.92,.7,.5,.35,.25];
  const X=h=>60+h*27.5, Y=v=>236-v*165, fixed=1.08;
  const curve=d.map((v,h)=>`${h?"L":"M"}${X(h).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");
  const waste=`M${X(0)} ${Y(fixed)} L${X(24)} ${Y(fixed)} `+d.slice().reverse().map((v,i)=>`L${X(24-i).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ")+" Z";
  let steps="";d.slice(0,24).forEach((v,h)=>{const c=Math.min(fixed,Math.ceil(Math.max(v,d[h+1])*1.1*10)/10);steps+=`${h?"L":"M"}${X(h)} ${Y(c).toFixed(1)} L${X(h+1)} ${Y(c).toFixed(1)} `;});
  return `<svg viewBox="0 0 760 284" role="img" aria-label="Over a day, demand rises to an evening peak. Capacity fixed at the peak leaves a large shaded area paid for but idle. Capacity that scales with demand stays just above the demand curve.">
  <path class="ln" d="M60 16 L82 16"/><text class="tx" x="90" y="20">demand</text>
  <path class="ln acc" d="M160 16 L182 16"/><text class="tx" x="190" y="20">capacity that scales with demand</text>
  <path class="ln cap" d="M420 16 L442 16"/><text class="tx" x="450" y="20">fixed capacity, sized for the peak</text>
  <rect class="waste" x="672" y="8" width="22" height="16" rx="3"/><text class="tx" x="700" y="20">idle</text>
  <path class="waste" d="${waste}"/>
  <path class="axis" d="M60 238 L720 238"/>
  <path class="ln cap" d="M${X(0)} ${Y(fixed)} L${X(24)} ${Y(fixed)}"/>
  <path class="ln acc" d="${steps}"/>
  <path class="ln" d="${curve}"/>
  ${[0,6,12,18,24].map(h=>`<text class="s" x="${X(h)}" y="262" text-anchor="middle">${String(h).padStart(2,"0")}:00</text>`).join("")}
  <text class="hd" x="${X(1)}" y="${Y(.88)}" style="fill:var(--bad)">paid for, sitting idle</text>
  </svg>`;
}

/* gradual, reversible releases */
function pipeSVG(){
  return `<svg viewBox="0 0 760 236" role="img" aria-label="A change goes from commit to automated build and tests, then to a canary that gets a small share of traffic. If metrics stay healthy it rolls out to everyone; if errors rise it rolls back automatically and the team fixes it.">${MK("pp")}
  ${node("c",20,24,130,66,"Commit",["a small change"],false)}
  ${node("b",176,24,156,66,"Build and test",["automated"],false)}
  ${node("k",358,24,166,66,"Canary",["a small share of traffic"],true)}
  ${node("w",550,24,190,66,"Watch metrics",["errors, latency"],true)}
  <g class="ok">${node("r",550,150,190,66,"Roll out to all",["one step at a time"],false)}</g>
  <g class="no">${node("x",300,150,200,66,"Automatic rollback",["in minutes, not hours"],false)}</g>
  ${arrow("pp","M154 57 L172 57",false,"",0,0)}${arrow("pp","M336 57 L354 57",false,"",0,0)}${arrow("pp","M528 57 L546 57",false,"",0,0)}
  ${arrow("pp","M645 94 L645 146",true,"healthy",656,124,false,"start")}
  ${arrow("pp","M590 94 L480 146",false,"errors rise",548,140,false,"start")}
  ${arrow("pp","M296 183 L85 183 L85 94",false,"fix it, try again",190,176)}
  </svg>`;
}

/* autoscaling and caching */
function scaleSVG(){
  return `<svg viewBox="0 0 760 256" role="img" aria-label="Customers hit a CDN and cache for repeat requests and a load balancer for the rest. The load balancer spreads requests across a server group. Metrics such as CPU and request rate feed a scaling rule that adds or removes servers.">${MK("sc")}
  ${node("u",20,96,140,58,"Customers",[],false)}
  ${node("cdn",196,18,176,66,"CDN and cache",["serves repeat requests"],true)}
  ${node("lb",196,150,176,58,"Load balancer",[],false)}
  <rect class="zone" x="406" y="128" width="196" height="112" rx="14"/><text class="zl" x="420" y="150">Server group</text>
  ${node("s1",420,164,52,40,"VM",[],false)}${node("s2",480,164,52,40,"VM",[],false)}
  <g data-k="s3" class="on"><rect class="box" x="540" y="164" width="52" height="40" rx="12" style="stroke-dasharray:4 3"/><text class="t" x="566" y="190" text-anchor="middle">+</text></g>
  ${node("m",626,18,124,66,"Metrics",["CPU, requests"],false)}
  ${node("p",626,150,124,66,"Scaling rule",["add or remove"],true)}
  ${arrow("sc","M164 116 L192 64",false,"",0,0)}${arrow("sc","M164 134 L192 172",false,"",0,0)}
  ${arrow("sc","M376 179 L402 179",false,"",0,0)}
  ${arrow("sc","M580 124 L640 88",false,"",0,0)}
  ${arrow("sc","M688 88 L688 146",true,"",0,0)}
  ${arrow("sc","M622 196 L606 196",true,"",0,0)}
  <text class="al on" x="700" y="122">triggers</text>
  </svg>`;
}

/* review as a loop */
function reviewSVG(sp){
  const L=[[290,20],[550,20],[550,200],[290,200]];
  const gap=sp.inputs.length>2?92:120, iy=sp.inputs.length>2?16:44;
  return `<svg viewBox="0 0 760 292" role="img" aria-label="${esc(sp.label)}">${MK("rv")}
  ${sp.inputs.map((p,i)=>node("i"+i,20,iy+i*gap,224,66,p[0],[p[1]],false)+arrow("rv",`M248 ${iy+i*gap+33} L286 ${56}`,false,"",0,0)).join("")}
  ${sp.loop.map((p,i)=>node("l"+i,L[i][0],L[i][1],190,72,p[0],[p[1]],i===sp.hot)).join("")}
  ${arrow("rv","M484 56 L546 56",true,"",0,0)}${arrow("rv","M645 96 L645 196",true,"",0,0)}${arrow("rv","M546 236 L484 236",true,"",0,0)}${arrow("rv","M385 196 L385 96",true,"",0,0)}
  <text class="al on" x="515" y="150" text-anchor="middle">${esc(sp.center)}</text>
  </svg>`;
}

/* pillars crossed by perspectives */
function matrixSVG(sp){
  const n=sp.cols.length, x0=200, w=(740-x0-(n-1)*8)/n;
  return `<svg viewBox="0 0 760 240" role="img" aria-label="${esc(sp.label)}">
  ${sp.cols.map((c,i)=>{const x=x0+i*(w+8);return `<g data-k="c${i}"><rect class="box" x="${x}" y="16" width="${w}" height="212" rx="10"/>${c.map((l,j)=>`<text class="hd" x="${x+w/2}" y="${40+j*16}" text-anchor="middle" style="font-size:12px">${esc(l)}</text>`).join("")}</g>`;}).join("")}
  <text class="hd" x="20" y="40">Pillars</text><text class="tx" x="20" y="58">one quality, any workload</text><text class="tx" x="20" y="76">each: principles →</text><text class="tx" x="20" y="92">recommendations</text>
  ${sp.rows.map((r,i)=>{const y=120+i*54;return `<rect class="band" x="194" y="${y}" width="552" height="42" rx="10"/><text class="hd" x="20" y="${y+18}">${esc(r[0])}</text><text class="tx" x="20" y="${y+35}">perspective</text><text class="tx" x="${x0+12}" y="${y+26}">${esc(r[1])}</text>`;}).join("")}
  </svg>`;
}
