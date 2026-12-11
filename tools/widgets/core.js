/* ---------- core helpers shared by built courses: formatting, card reveal, stage picker, auto-registered widgets, results ---------- */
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
