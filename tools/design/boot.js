/* ---------- boot ---------- */
$("#resetBtn").onclick=()=>{
  const b=$("#resetBtn"), lab=b.querySelector(".lab");
  if(b.dataset.armed){S={m:0,s:0,seen:{},ans:{},w:{}};save();lab.textContent="Start over";delete b.dataset.armed;b.classList.remove("armed");go();}
  else{b.dataset.armed="1";b.classList.add("armed");lab.textContent="Click again to erase";setTimeout(()=>{if(b.dataset.armed){delete b.dataset.armed;b.classList.remove("armed");lab.textContent="Start over";}},4000);}
};
const THEMES=["auto","light","dark"], TI={auto:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',dark:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'};
let theme="auto"; try{theme=localStorage.getItem("fc-theme")||"auto";}catch(e){}
function applyTheme(){
  if(theme==="auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme=theme;
  const b=$("#themeBtn"); b.innerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${TI[theme]}</svg>`;
  const t="Theme: "+(theme==="auto"?"match system":theme)+". Click to change."; b.title=t; b.setAttribute("aria-label",t);
}
$("#themeBtn").onclick=()=>{theme=THEMES[(THEMES.indexOf(theme)+1)%3];try{localStorage.setItem("fc-theme",theme);}catch(e){}applyTheme();};
applyTheme();
document.addEventListener("keydown",e=>{
  if(e.target.closest("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==="ArrowRight"){$("#next").click();} else if(e.key==="ArrowLeft"){const b=$("#back"); if(!b.disabled)b.click();}
});
renderLesson(); renderRail(); save();
