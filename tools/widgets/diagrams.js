/* ---------- diagrams: inline SVG helpers shared by every course ----------
   node(k,x,y,w,h,title,[sub lines],on,pick)  a labelled box; on = accent highlight
   arrow(id,path,on,label,lx,ly,both,anchor)   a dashed arrow (solid accent when on)
   MK(id)                                      marker defs; call once per SVG with the same id as its arrows
   dgWrap(svg,caption)                         a figure for text steps (use a getter: get html(){...})
   stepFlow(el,key,render,steps)               Previous / Next step-through over render(highlight)
*/
const MK=id=>`<defs><marker id="${id}m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="mk-m" d="M0 0L10 5L0 10z"/></marker><marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="mk-a" d="M0 0L10 5L0 10z"/></marker></defs>`;
function node(k,x,y,w,h,t,s,on,pick){
  return `<g data-k="${k}" class="${on?"on":""}${pick?" pick":""}"${pick?` tabindex="0" role="button" aria-label="${esc(t)}"`:""}><rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/><text class="t" x="${x+14}" y="${y+26}">${esc(t)}</text>${(s||[]).map((l,i)=>`<text class="s" x="${x+14}" y="${y+47+i*18}">${esc(l)}</text>`).join("")}</g>`;
}
function arrow(id,d,on,label,lx,ly,both,anchor){
  return `<path class="ar ${on?"on":""}" d="${d}" marker-end="url(#${id}${on?"a":"m"})"${both?` marker-start="url(#${id}${on?"a":"m"})"`:""}/>${label?`<text class="al ${on?"on":""}" x="${lx}" y="${ly}" text-anchor="${anchor||"middle"}">${esc(label)}</text>`:""}`;
}

/* ---------- explanatory diagrams (rendered lazily from text steps through getters) ---------- */
function dgWrap(svg,cap){
  return `<figure class="dgfig"><div class="dg">${svg}</div><figcaption class="dgcap">${cap}<span class="dghint"> Swipe the diagram sideways to see all of it.</span></figcaption></figure>`;
}

/* on phones a diagram scrolls sideways: bring the highlighted parts into view */
function focusDg(el){
  const box=el.querySelector(".dg"), svg=box&&box.querySelector("svg");
  if(!svg||box.scrollWidth<=box.clientWidth+2) return;
  let lo=1e9,hi=-1e9; svg.querySelectorAll(".on").forEach(g=>{try{const b=g.getBBox();lo=Math.min(lo,b.x);hi=Math.max(hi,b.x+b.width);}catch(e){}});
  if(hi<lo) return;
  const k=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width;
  const span=(hi-lo)*k;
  box.scrollLeft=Math.max(0,span>box.clientWidth-24?lo*k-12:(lo+hi)/2*k-box.clientWidth/2);
}

/* steps: [{all:true,h,p} | {n:[node keys],a:[arrow keys],h,p,code}]; a first step with all:true is an overview */
function stepFlow(el,key,render,ST){
  const v=Math.min(S.w[key]==null?0:S.w[key],ST.length-1), s=ST[v], ov=!!ST[0].all, num=ov?v:v+1, tot=ov?ST.length-1:ST.length, first=ov&&v===0;
  el.innerHTML=`<div class="dg">${render(s.all?{all:true}:{nodes:s.n||[],arrows:s.a||[]})}</div>
    <div class="stepper"><button class="btn" type="button" data-d="-1" ${v===0?"disabled":""}>Previous</button><button class="btn primary reveal" type="button" data-d="1">${v===ST.length-1?"Start again":"Next step"}</button><span class="pos">${first?"Overview":num+" / "+tot}</span></div>
    <p class="dgcap dghint">Swipe the diagram sideways to see all of it.</p>
    <div class="stepnote"><b>${first?"":num+". "}${esc(s.h)}</b><span>${esc(s.p)}</span>${s.code?`<span class="snip">${esc(s.code)}</span>`:""}</div>`;
  el.querySelectorAll(".stepper .btn").forEach(b=>b.onclick=()=>{const d=+b.dataset.d;S.w[key]=d>0&&v===ST.length-1?0:Math.max(0,v+d);save();stepFlow(el,key,render,ST);});
  if(!s.all) focusDg(el);
}
