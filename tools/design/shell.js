/* ---------- shell ---------- */
const RM=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const IP={
  next:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  restart:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  lesson:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  widget:'<path d="M4 6h9"/><path d="M19 6h1"/><path d="M4 12h3"/><path d="M13 12h7"/><path d="M4 18h11"/><circle cx="16" cy="6" r="2.5"/><circle cx="10" cy="12" r="2.5"/><circle cx="18" cy="18" r="2.5"/>',
  quiz:'<circle cx="12" cy="12" r="9.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  plain:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  tutor:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.7 9 2.7 12 0v-5"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IP[n]}</svg>`;
const RC=97.39;

function renderRail(){
  const rail=$("#rail");
  let doneMods=0;
  const items=M.map((m,i)=>{
    const n=m.steps.length, seen=m.steps.filter((_,j)=>S.seen[i+"-"+j]).length, done=seen===n;
    if(done) doneMods++;
    const cls=["mod"]; if(i===S.m) cls.push("on"); if(done) cls.push("done");
    return `<button class="${cls.join(" ")}" data-m="${i}" type="button" ${i===S.m?'aria-current="step"':''} aria-label="Module ${i}: ${esc(m.title)}. ${seen} of ${n} steps seen"><span class="ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="tr" cx="18" cy="18" r="15.5"/><circle class="pr" cx="18" cy="18" r="15.5" stroke-dasharray="${RC}" stroke-dashoffset="${(RC*(1-seen/n)).toFixed(2)}"/></svg><span class="n">${done?ic("check"):i}</span></span><span class="t">${esc(m.title)}</span><span class="c">${seen}/${n}</span></button>`;
  }).join("");
  rail.innerHTML=`<div class="lbl"><b>Course outline</b><span>${doneMods} of ${M.length} complete</span></div>`+items;
  rail.querySelectorAll(".mod").forEach(b=>b.onclick=()=>{S.m=+b.dataset.m;S.s=0;go();});
  const seenAll=Object.keys(S.seen).length, pct=Math.min(100,Math.round(seenAll/total*100));
  $("#progTxt").textContent=pct+"%";
  $("#progBar").style.width=pct+"%";
  const ring=$("#progRing"); if(ring) ring.style.strokeDashoffset=(RC*(1-pct/100)).toFixed(2);
  const R=$("#resume");
  if(R){
    const cm=M[S.m];
    R.innerHTML=`<div class="rk">Your progress</div>
      <div class="rbig"><span>${pct}<small>%</small></span><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="tr" cx="18" cy="18" r="15.5"/><circle class="pr" cx="18" cy="18" r="15.5" stroke-dasharray="${RC}" stroke-dashoffset="${(RC*(1-pct/100)).toFixed(2)}"/></svg></div>
      <div class="rmeta">${seenAll} of ${total} steps · ${doneMods} of ${M.length} modules</div>
      <div class="rnext"><span>${seenAll>1?"Pick up where you left off":"Start with"}</span><b>Module ${S.m} · ${esc(cm.title)}</b></div>
      <button class="btn primary" type="button" id="resumeGo"><span>${seenAll>1?"Continue":"Start the course"}</span>${ic("next")}</button>`;
    $("#resumeGo").onclick=()=>toLesson(true);
  }
  const on=rail.querySelector(".mod.on");
  if(on&&rail.scrollWidth>rail.clientWidth+4) rail.scrollTo({left:Math.max(0,on.offsetLeft-(rail.clientWidth-on.offsetWidth)/2),behavior:RM?"auto":"smooth"});
}

function renderLesson(){
  if(typeof clearTimers==="function") clearTimers();
  const m=M[S.m], st=m.steps[S.s], L=$("#lesson");
  S.seen[S.m+"-"+S.s]=1;
  const kind=st.t==="quiz"?["quiz","Checkpoint"]:st.t==="widget"?["widget","Hands-on"]:["lesson","Lesson"];
  const atEnd=S.m===M.length-1&&S.s===m.steps.length-1;
  const nextLbl=S.s<m.steps.length-1?"Next":S.m<M.length-1?"Next module":"Back to start";
  L.innerHTML=`
    <header class="lhead">
      <div class="eyebrow">Module ${S.m} <span class="of">of ${M.length-1}</span></div>
      <h2 class="mtitle">${esc(m.title)}</h2>
      <div class="refs">${m.refs.map(r=>`<span class="ref">@@REFP@@${esc(r)}</span>`).join("")}</div>
    </header>
    <div class="stepbar">
      <div class="dots" role="group" aria-label="Steps in this module">${m.steps.map((_,j)=>`<button class="dot ${j===S.s?"cur":S.seen[S.m+"-"+j]?"seen":""}" data-s="${j}" type="button" title="Step ${j+1}" aria-label="Step ${j+1}" ${j===S.s?'aria-current="step"':''}></button>`).join("")}</div>
      <div class="stepmeta"><span class="kind">${ic(kind[0])}${kind[1]}</span><span>Step ${S.s+1} of ${m.steps.length}</span></div>
    </div>
    <article class="card${RM?"":" enter"}" id="stepCard" tabindex="-1">
      <div id="stepBody"></div>
    </article>
    <nav class="controls" aria-label="Step navigation">
      <button class="btn" id="back" type="button" ${S.m===0&&S.s===0?"disabled":""}>${ic("back")}<span>Back</span></button>
      <span class="stepcount"><span class="kb"><kbd>←</kbd><kbd>→</kbd> to move between steps</span><span class="mb">${S.m}.${S.s+1}</span></span>
      <button class="btn primary" id="next" type="button"><span>${nextLbl}</span>${ic(atEnd?"restart":"next")}</button>
    </nav>`;
  const B=$("#stepBody");
  if(st.t==="text"){
    B.innerHTML=`<h3>${esc(st.h)}</h3>${plain(st.plain)}<div class="body ${st.wide?"wide":""}">${st.html}</div>${tip(st.tip)}`;
  } else if(st.t==="quiz"){
    renderQuiz(B,st,S.m+"-"+S.s);
  } else {
    B.innerHTML=`<h3>${esc(st.h)}</h3>${plain(st.plain)}<div class="body wide"><p class="intro">${esc(st.intro)}</p><div class="w" id="wbox"></div></div>${tip(st.tip)}`;
    W[st.w]($("#wbox"));
  }
  L.querySelectorAll(".dot").forEach(d=>d.onclick=()=>{S.s=+d.dataset.s;go();});
  $("#back").onclick=()=>{ if(S.s>0)S.s--; else if(S.m>0){S.m--;S.s=M[S.m].steps.length-1;} go(); };
  $("#next").onclick=()=>{ if(S.s<m.steps.length-1)S.s++; else if(S.m<M.length-1){S.m++;S.s=0;} else {S.m=0;S.s=0;} go(); };
}
function plain(t){return t?`<div class="plain"><span class="who">${ic("plain")}In plain words</span><p>${esc(t)}</p></div>`:"";}
function tip(t){return t?`<div class="tutor"><span class="av">${ic("tutor")}</span><div><span class="who">Tutor tip</span><p>${esc(t)}</p></div></div>`:"";}

function renderQuiz(B,st,key){
  const chosen=S.ans[key], has=chosen!=null, ok=has&&chosen===st.a;
  B.innerHTML=`<div class="body"><p class="q">${esc(st.q)}</p><div class="opts" role="group" aria-label="Answer options">${st.o.map((o,i)=>{
      let c="opt", mk=""; if(has){ if(i===st.a){c+=" right";mk=ic("check");} else if(i===chosen){c+=" wrong";mk=ic("x");} }
      return `<button class="${c}" data-i="${i}" type="button" ${has?"disabled":""}><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span><span class="mk">${mk}</span></button>`;}).join("")}</div>
    ${has?`<div class="fb ${ok?"ok":"no"}" role="status"><span class="ic">${ic(ok?"check":"x")}</span><div><b>${ok?"Correct.":"Not quite. The answer is "+"ABCD"[st.a]+"."}</b>${esc(st.why)}</div></div>`:`<p class="qhint">Pick one. Your first answer is the one that counts.</p>`}</div>`;
  B.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ if(S.ans[key]!=null)return; S.ans[key]=+b.dataset.i; save(); renderQuiz(B,st,key); renderRail(); });
}

function toLesson(always){
  const L=$("#lesson"), top=L.getBoundingClientRect().top+window.scrollY-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||60)-20;
  if(always||window.scrollY>top) window.scrollTo({top:Math.max(0,top),behavior:RM?"auto":"smooth"});
  const c=$("#stepCard"); if(c) c.focus({preventScroll:true});
}
function go(){ renderLesson(); renderRail(); save(); toLesson(false); }

