(()=>{"use strict";
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
/* cursor spotlight on cards (PC) */
if(matchMedia("(hover:hover)").matches){document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")},{passive:true})}
/* result pop when the number changes */
const pop=(id)=>{const el=document.getElementById(id);if(!el)return;new MutationObserver(()=>{const b=el.closest(".big");if(!b)return;b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),260)}).observe(el,{childList:true,characterData:true,subtree:true})};
["big","pbig","tbig"].forEach(pop);
/* TPI and Ply: calculate only when the button is pressed; hide an old answer when inputs change */
const stale=(res,extra)=>()=>{const r=$(res);if(r&&!r.hidden){r.hidden=true;(extra||[]).forEach(i=>{const e=$(i);e&&(e.hidden=true)})}};
const tOld=stale("#tres"),pOld=stale("#pres",["#pread","#pnote2","#pcalc"]);
["#tn","#tm"].forEach(q=>{const e=$(q);e&&e.addEventListener("input",tOld)});$("#tsys")&&$("#tsys").addEventListener("change",tOld);
const pr=$("#prows");if(pr){pr.addEventListener("input",pOld);pr.addEventListener("change",pOld)}$("#pr")&&$("#pr").addEventListener("change",pOld);
[["#tn","#tgo"],["#tm","#tgo"]].forEach(([i,g])=>{const e=$(i);e&&e.addEventListener("keydown",k=>{if(k.key==="Enter"){k.preventDefault();$(g).click()}})});
pr&&pr.addEventListener("keydown",k=>{if(k.key==="Enter"&&k.target.tagName==="INPUT"){k.preventDefault();$("#pgo").click()}});
/* All systems panel open by default on wide screens */
if(matchMedia("(min-width:900px)").matches){const a=$("#allp");a&&a.setAttribute("open","")}

/* unit label always follows the typed number */
if(window.placeSfx){const fl=$(".field");window.ResizeObserver&&fl&&new ResizeObserver(()=>placeSfx()).observe(fl);addEventListener("resize",()=>placeSfx());document.fonts&&document.fonts.ready.then(()=>placeSfx());placeSfx()}

/* custom dropdown: styled group headings, bottom sheet on phones */
const CHEV='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let openCs=null;
function unitOf(o){try{return typeof S!=="undefined"&&S[+o.value]?S[+o.value].u:""}catch(e){return ""}}
function enhance(sel){
 if(sel.dataset.cs)return;sel.dataset.cs="1";
 const w=document.createElement("div");w.className="cs";sel.parentNode.insertBefore(w,sel);w.appendChild(sel);
 sel.classList.add("cs-native");sel.tabIndex=-1;sel.setAttribute("aria-hidden","true");
 const btn=document.createElement("button");btn.type="button";btn.className="cs-btn";btn.setAttribute("aria-haspopup","listbox");btn.setAttribute("aria-expanded","false");
 const lab=sel.id&&document.querySelector('label[for="'+sel.id+'"]');if(lab&&lab.id==="")lab.id=sel.id+"-l";
 btn.id=(sel.id||"cs"+Math.random().toString(36).slice(2,7))+"-btn";btn.setAttribute(lab?"aria-labelledby":"aria-label",lab?lab.id+" "+btn.id:"Choose a system");
 w.appendChild(btn);
 const refresh=()=>{const o=sel.options[sel.selectedIndex];btn.innerHTML=o?'<span class="cs-v"><b>'+esc(o.text)+'</b><i>'+esc(unitOf(o))+'</i></span>'+CHEV:CHEV};
 const d=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value");
 Object.defineProperty(sel,"value",{get(){return d.get.call(this)},set(v){d.set.call(this,v);refresh()},configurable:true});
 sel.addEventListener("change",refresh);refresh();
 if(lab)lab.addEventListener("click",e=>{e.preventDefault();btn.focus()});
 btn.addEventListener("click",()=>openCs&&openCs.btn===btn?closeCs():open(sel,btn,lab&&lab.textContent));
 btn.addEventListener("keydown",e=>{if(["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();open(sel,btn,lab&&lab.textContent)}});
}
function closeCs(restore=true){if(!openCs)return;const c=openCs;openCs=null;c.pop.classList.remove("on");c.ov.classList.remove("on");c.btn.setAttribute("aria-expanded","false");document.documentElement.style.overflow=c.ovf;document.removeEventListener("keydown",c.key,true);removeEventListener("resize",c.rs);setTimeout(()=>{c.pop.remove();c.ov.remove()},300);if(restore)c.btn.focus({preventScroll:true})}
function open(sel,btn,title){
 closeCs(false);
 const sheet=matchMedia("(max-width:640px)").matches,ov=document.createElement("div"),pop=document.createElement("div");
 ov.className="cs-ov";pop.className="cs-pop"+(sheet?" sheet":"");
 let h="";if(sheet)h+='<div class="cs-top"><b>'+esc(title||"Choose a system")+'</b><button type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>';
 let list='';const cur=sel.value;
 [...sel.children].forEach(g=>{const os=g.tagName==="OPTGROUP"?[...g.children]:[g];if(g.tagName==="OPTGROUP")list+='<div class="cs-h" role="presentation">'+esc(g.label)+'<em>'+os.length+'</em></div>';
  os.forEach(o=>{list+='<div class="cs-o" role="option" id="cso-'+o.value+'" data-v="'+esc(o.value)+'" aria-selected="'+(o.value===cur)+'"><span class="o1"><b>'+esc(o.text)+'</b><i>'+esc(unitOf(o))+'</i></span><span class="ck"></span></div>'})});
 pop.innerHTML=h+'<div class="cs-list" role="listbox" tabindex="-1" aria-label="'+esc(title||"Systems")+'">'+list+'</div>';
 document.body.appendChild(ov);document.body.appendChild(pop);
 const L=pop.querySelector(".cs-list"),opts=[...pop.querySelectorAll(".cs-o")];
 if(!sheet){ov.style.background="transparent";const r=btn.getBoundingClientRect(),W=Math.min(Math.max(r.width,300),innerWidth-16),left=Math.max(8,Math.min(r.left,innerWidth-W-8)),below=innerHeight-r.bottom-14,above=r.top-14,down=below>=260||below>=above,mh=Math.max(180,Math.min(420,down?below:above));
  pop.style.width=W+"px";pop.style.left=left+"px";pop.style.maxHeight=mh+"px";if(down)pop.style.top=(r.bottom+6)+"px";else pop.style.bottom=(innerHeight-r.top+6)+"px"}
 const ovf=document.documentElement.style.overflow;if(sheet)document.documentElement.style.overflow="hidden";
 let act=Math.max(0,opts.findIndex(o=>o.dataset.v===cur));
 const mark=(i,sc)=>{opts.forEach(o=>o.classList.remove("act"));act=(i+opts.length)%opts.length;const o=opts[act];o.classList.add("act");L.setAttribute("aria-activedescendant",o.id);if(sc!==false)o.scrollIntoView({block:"nearest"})};
 const pick=o=>{sel.value=o.dataset.v;sel.dispatchEvent(new Event("change",{bubbles:true}));closeCs()};
 let tb="",tt;
 const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeCs()}
  else if(e.key==="ArrowDown"){e.preventDefault();mark(act+1)}else if(e.key==="ArrowUp"){e.preventDefault();mark(act-1)}
  else if(e.key==="Home"){e.preventDefault();mark(0)}else if(e.key==="End"){e.preventDefault();mark(opts.length-1)}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(opts[act])}
  else if(e.key==="Tab"){closeCs(false)}
  else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){tb+=e.key.toLowerCase();clearTimeout(tt);tt=setTimeout(()=>tb="",600);const i=opts.findIndex(o=>o.textContent.toLowerCase().startsWith(tb));if(i>-1)mark(i)}};
 const rs=()=>closeCs(false);
 document.addEventListener("keydown",key,true);if(!sheet)addEventListener("resize",rs);
 pop.addEventListener("click",e=>{const o=e.target.closest(".cs-o");if(o)return pick(o);if(e.target.closest(".cs-top button"))closeCs()});
 pop.addEventListener("pointermove",e=>{const o=e.target.closest(".cs-o");if(o){const i=opts.indexOf(o);if(i!==act)mark(i,false)}});
 ov.addEventListener("pointerdown",()=>closeCs(sheet));
 if(!sheet)document.addEventListener("pointerdown",function f(e){if(!openCs){document.removeEventListener("pointerdown",f,true);return}if(!pop.contains(e.target)&&!btn.contains(e.target)){document.removeEventListener("pointerdown",f,true);closeCs(false)}},true);
 openCs={btn,pop,ov,ovf,key,rs};btn.setAttribute("aria-expanded","true");
 requestAnimationFrame(()=>{ov.classList.add("on");pop.classList.add("on");mark(act,false);const o=opts[act];if(o){const top=o.offsetTop-L.clientHeight/2+o.offsetHeight/2;L.scrollTop=Math.max(0,top)}L.focus({preventScroll:true})});
}
["f","t","pr","tsys"].forEach(i=>{const e=document.getElementById(i);e&&enhance(e)});
all("#prows select").forEach(enhance);
const prw=$("#prows");if(prw)new MutationObserver(()=>all("#prows select").forEach(enhance)).observe(prw,{childList:true});

/* email link: address is assembled here so it is not sitting in the page text */
const ml=document.getElementById("mail");if(ml)ml.href="mailto:"+ml.dataset.u+"@"+ml.dataset.d+"?subject="+encodeURIComponent("Yarn.count feedback");
})();
