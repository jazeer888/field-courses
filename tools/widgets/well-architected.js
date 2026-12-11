/* ---------- shared helpers for the Well-Architected courses ---------- */
const pct=p=>{let s=(p*100).toFixed(4); s=s.replace(/0+$/,"").replace(/\.$/,""); return s+"%";};
function dur(min){
  if(min<1) return Math.round(min*60)+" s";
  if(min<60) return (min<10?+min.toFixed(1):Math.round(min))+" min";
  if(min<1440){const h=Math.floor(min/60),m=Math.round(min%60);return h+" h"+(m?" "+m+" min":"");}
  const d=Math.floor(min/1440),h=Math.round((min%1440)/60);return d+" days"+(h?" "+h+" h":"");
}
const money=n=>"$"+Math.round(n).toLocaleString("en-US");

/* card reveal: list of {k,t,s,btn,r:[[tag,text,cls]]} */
function cards(el,key,list){
  S.w[key]=S.w[key]||{};
  const st=S.w[key];
  el.innerHTML=`<div class="grid2">${list.map((c,i)=>`<div class="pc">${c.k?`<span class="ref" style="align-self:flex-start">${esc(c.k)}</span>`:""}<h4>${esc(c.t)}</h4>${c.s?`<p style="font-size:14px;color:var(--muted)">${esc(c.s)}</p>`:""}
    ${st[i]?`<div class="more">${c.r.map(r=>`<span class="tag ${r[2]||"a"}">${esc(r[0])}</span><span>${esc(r[1])}</span>`).join("")}</div>`:`<button class="link" type="button" data-i="${i}">${esc(c.btn||"Show what it means")} →</button>`}</div>`).join("")}</div>
    <p style="font-size:13.5px;color:var(--muted)">${Object.keys(st).length} of ${list.length} opened</p>`;
  el.querySelectorAll(".link").forEach(b=>b.onclick=()=>{st[b.dataset.i]=1;save();cards(el,key,list);});
}

/* stage picker: list of {s,t,pill,cls,p,ul:[],ulh} */
function stages(el,key,list){
  const v=S.w[key]==null?0:S.w[key];
  const c=list[v];
  el.innerHTML=`<div class="stages">${list.map((s,i)=>`<button type="button" class="stage ${i===v?"on":""}" data-i="${i}"><span class="s">${esc(s.s)}</span><b>${esc(s.t)}</b></button>`).join("")}</div>
    <div class="detail">${c.pill?`<span class="pill ${c.cls||"off"}" style="align-self:flex-start">${esc(c.pill)}</span>`:""}<p>${esc(c.p)}</p>${c.ul?`<div class="wlabel">${esc(c.ulh||"In practice")}</div><ul>${c.ul.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>`;
  el.querySelectorAll(".stage").forEach(b=>b.onclick=()=>{S.w[key]=+b.dataset.i;save();stages(el,key,list);});
}

Object.keys(D.sorters||{}).forEach(k=>{W["sort_"+k]=el=>sorter(el,"so_"+k,D.sorters[k].items,D.sorters[k].labels);});
Object.keys(D.cards||{}).forEach(k=>{W["cards_"+k]=el=>cards(el,"ca_"+k,D.cards[k]);});
Object.keys(D.stages||{}).forEach(k=>{W["stages_"+k]=el=>stages(el,"st_"+k,D.stages[k]);});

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

/* ---------- results ---------- */
W.results=function(el){
  let tot=0,right=0,answered=0; const rows=[];
  M.forEach((m,i)=>{let q=0,r=0,a=0; m.steps.forEach((s,j)=>{ if(s.t!=="quiz")return; q++; const x=S.ans[i+"-"+j]; if(x!=null){a++; if(x===s.a)r++;} });
    if(q){tot+=q;right+=r;answered+=a;rows.push([i,m.title,q,a,r,m.refs.join(", ")]);}});
  S.w.ck=S.w.ck||{};
  const p=tot?Math.round(right/tot*100):0;
  el.innerHTML=`<div class="stats">
      <div class="stat"><div class="v">${right}/${tot}</div><div class="l">checkpoints correct</div></div>
      <div class="stat"><div class="v">${answered}/${tot}</div><div class="l">checkpoints answered</div></div>
      <div class="stat"><div class="v">${Object.keys(S.seen).length}/${total}</div><div class="l">steps completed</div></div></div>
    <div class="notice ${p>=80?"ok":"warn"}">${answered<tot?"Some checkpoints are still unanswered. Use the module list to go back to them.":p>=80?esc(D.goodMsg):esc(D.reviseMsg)}</div>
    <div class="tw"><table><thead><tr><th>Module</th><th>Score</th><th>Revisit</th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td>${r[0]}. ${esc(r[1])}</td><td class="num">${r[3]?r[4]+"/"+r[2]:"–"}</td><td>${esc(r[5])}</td></tr>`).join("")}</tbody></table></div>
    <div><div class="wlabel" style="margin-bottom:8px">${esc(D.checkTitle)}</div>
    <div class="check">${D.checklist.map((c,i)=>`<label for="ck${i}"><input type="checkbox" id="ck${i}" data-i="${i}" ${S.w.ck[i]?"checked":""}><span>${esc(c)}</span></label>`).join("")}</div></div>
    <div><div class="wlabel" style="margin-bottom:6px">Read next</div><ul>
      ${D.readNext.map(r=>`<li><a href="${r[1]}" target="_blank" rel="noopener">${esc(r[0])}</a></li>`).join("")}
    </ul></div>
    <div class="starcta"><p><b>Found this course useful?</b> A star on GitHub helps other engineers find Field Courses, and tells me which courses to build next.</p><a class="starbtn" href="https://github.com/jazeer888/field-courses" target="_blank" rel="noopener"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style="vertical-align:-3px"><path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg> Star on GitHub</a></div>`;
  el.querySelectorAll(".check input").forEach(c=>c.onchange=()=>{ if(c.checked)S.w.ck[c.dataset.i]=1; else delete S.w.ck[c.dataset.i]; save(); });
};
