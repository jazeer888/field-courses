/* ---------- state ---------- */
const KEY="course-@@SLUG@@-v1";
let S={m:0,s:0,seen:{},ans:{},w:{}};
try{const raw=localStorage.getItem(KEY); if(raw){const p=JSON.parse(raw); if(p&&typeof p==="object") S=Object.assign(S,p);}}catch(e){}
if(!M[S.m]) S.m=0; if(!M[S.m].steps[S.s]) S.s=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
const $=(sel,el)=> (el||document).querySelector(sel);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const total=M.reduce((a,m)=>a+m.steps.length,0);
const reduceMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let timers=[];
function clearTimers(){timers.forEach(t=>clearTimeout(t));timers=[];}

@@SHELL@@/* ---------- generic sorter (two or more buckets) ---------- */
function sorter(el,key,items,labels,opts){
  opts=opts||{};
  S.w[key]=S.w[key]||{};
  const st=S.w[key];
  const done=Object.keys(st).length, right=Object.entries(st).filter(([i,a])=>items[i][1]===a).length;
  el.innerHTML=`<div class="sort">${items.map((t,i)=>{const a=st[i];const has=a!=null;const ok=has&&a===t[1];
      const txt=opts.snippet?`<span class="txt"><small>${esc(t[3]||"")}</small><span class="snip">${esc(t[0])}</span></span>`:`<span class="txt">${esc(t[0])}</span>`;
      return `<div class="sitem ${has?(ok?"right":"wrong"):""}">${txt}
      <div class="seg">${has?`<span class="pill ${ok?"ok":"bad"}">${esc(labels[t[1]])}</span>`:labels.map((l,j)=>`<button type="button" data-i="${i}" data-v="${j}">${esc(l)}</button>`).join("")}</div>
      ${has?`<span class="why">${ok?"Correct. ":"It's "+esc(labels[t[1]])+". "}${esc(t[2])}</span>`:""}</div>`;}).join("")}</div>
    <p style="font-size:14px;color:var(--muted)">${done}/${items.length} sorted${done?` · ${right} correct`:""}</p>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{st[b.dataset.i]=+b.dataset.v;save();sorter(el,key,items,labels,opts);});
}

/* ---------- widgets ---------- */
const W={};
