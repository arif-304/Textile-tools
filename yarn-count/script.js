const $=id=>document.getElementById(id);
const SUF={s:"English cotton (Ne)",ne:"English cotton (Ne)",tex:"Tex",d:"Denier",den:"Denier",denier:"Denier",dtex:"Decitex",nm:"Metric (Nm)",nw:"Worsted",worsted:"Worsted",ktex:"Ktex",mtex:"Millitex",grex:"Grex",nf:"French cotton (Nf)",lea:"Linen lea (wet or dry spun)",spy:"Jute (spyndle)"};
const SHORT={"English cotton (Ne)":"Ne","Tex":"tex","Denier":"den","Decitex":"dtex","Metric (Nm)":"Nm","Worsted":"Nw","Ktex":"ktex","Millitex":"mtex","Grex":"grex","Linen lea (wet or dry spun)":"lea","Jute (spyndle)":"spy","French cotton (Nf)":"Nf"};
const QUICK=[["English cotton (Ne)","Ne"],["Tex","Tex"],["Denier","Den"],["Metric (Nm)","Nm"]];
const USE={"English cotton (Ne)":"Used for cotton and spun yarns. Ne 30 means 30 hanks of 840 yards weigh 1 lb.","Tex":"The ISO standard. Used for all fibres, and the middle step of this converter.","Denier":"Used for filament yarns like silk, nylon and polyester.","Decitex":"Used for filament and technical yarns. Common in Europe.","Metric (Nm)":"Used for wool, blends and spun yarns in much of Europe and Asia.","Worsted":"Used for worsted wool yarns.","Linen lea (wet or dry spun)":"Used for linen yarns.","Jute (spyndle)":"Used for jute yarns."};
const GL=["Common systems","Other systems","Specialised & legacy systems"];
const idx=n=>S.findIndex(s=>s.n===n),short=s=>SHORT[s.n]||(s.n.match(/\(([^)]+)\)/)||[0,s.n])[1],L=n=>SHORT[n]||n;
const toTex=(s,v)=>s.t==="d"?v/s.k:s.k/v,fromTex=(s,t)=>s.t==="d"?t*s.k:s.k/t;
const g=x=>x.toLocaleString("en-US",{useGrouping:false,maximumSignificantDigits:7,maximumFractionDigits:20});
let dp=4,last="",tex=null;const openI=new Set(),openG=new Set([0]);
const trim=s=>s.includes(".")&&!/e/.test(s)?s.replace(/\.?0+$/,""):s;
const fmt=x=>trim((x!==0&&+x.toFixed(dp)===0)?x.toPrecision(3):x.toFixed(dp));
let exact=null,uerr=0,lock=null;
const setIn=fi=>{const v=fromTex(S[fi],tex);const t=String(+v.toPrecision(8));$("v").value=t;lock={txt:t,f:fi,tex}};
const opts=()=>GL.map((l,gi)=>'<optgroup label="'+l+'">'+S.map((s,i)=>grp(s)===gi?'<option value="'+i+'">'+s.n+"</option>":"").join("")+"</optgroup>").join("");
["f","t","pr"].forEach(i=>$(i).innerHTML=opts());
$("f").value=idx("English cotton (Ne)");$("t").value=idx("Tex");$("pr").value=idx("English cotton (Ne)");
$("seg").innerHTML=QUICK.map(q=>'<button data-q="'+q[0]+'" aria-pressed="false">'+q[1]+"</button>").join("");
function placeSfx(){const v=$("v"),m=$("mir"),f=$("sfx"),fl=v.parentNode,c=getComputedStyle(v),ar=fl.querySelector(".arrows");
 ["fontFamily","fontSize","fontWeight","fontStyle","letterSpacing","fontVariantNumeric","fontFeatureSettings"].forEach(k=>m.style[k]=c[k]);
 m.textContent=v.value||"0";
 const padL=parseFloat(c.paddingLeft)||0,bl=parseFloat(c.borderLeftWidth)||0,aw=ar?ar.offsetWidth+12:0,sw=f.offsetWidth,gap=10,
  want=bl+padL+m.offsetWidth+gap,lim=fl.clientWidth-aw-sw-gap;
 v.style.paddingRight=(aw+sw+gap*2)+"px";
 f.style.left=Math.max(bl+padL,Math.min(want,lim))+"px"}
const fr=(a,b)=>'<span class="fr"><span>'+a+"</span><span>"+b+"</span></span>";

function num(raw){
 let t=raw.trim().replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));
 if(!t)return{empty:1};
 if((t.match(/[,،٫]/g)||[]).length>1)return{m:"Use a single decimal mark, like 24.5."};
 t=t.replace(/[,،٫]/,".");
 if(!/^(\d+\.?\d*|\.\d+)$/.test(t))return{m:"Use digits only, like 30 or 24.5. Fractions, negatives and 1e5 style numbers are not used."};
 const v=Number(t);
 if(v<=0)return{m:"A yarn count must be above zero."};
 if(v>1e9||v<1e-6)return{m:"That is far outside any real yarn count. Check the number."};
 return{v};
}
function info(s){
 const V=tex==null?null:fromTex(s,tex),I=s.t==="i",
  DF={"English cotton (Ne)":"The number of 840-yard hanks that weigh one pound.","Tex":"The mass in grams of 1,000 metres of yarn. The base unit of the universal Tex system.","Denier":"The mass in grams of 9,000 metres of yarn.","Decitex":"The mass in grams of 10,000 metres of yarn (one tenth of a Tex).","Metric (Nm)":"The number of kilometres of yarn that weigh one kilogram.","Worsted":"The number of 560-yard hanks that weigh one pound.","Linen lea (wet or dry spun)":"The number of 300-yard leas that weigh one pound.","Jute (spyndle)":"The mass in pounds of 14,400 yards (one spyndle) of yarn."},
  df=DF[s.n]||(I?"The number of standard lengths of yarn that weigh one standard weight ("+s.u+").":"The weight of one standard length of yarn ("+s.u+")."),
  mean=V==null?"Type a count above to see what this number means.":I?`A count of ${g(V)} ${s.n} means ${g(V*s.l)} m (${g(V*s.l/YD)} yd) of yarn weigh ${g(s.w)} g.`:`A count of ${g(V)} ${s.n} means ${g(s.l)} m (${g(s.l/YD)} yd) of yarn weigh ${g(V*s.w)} g.`,
  cv=s.n==="Tex"?"Tex is the base unit here. 1 Tex = 1 g per 1,000 m.":"Tex = "+(I?fr(g(s.k),short(s)):fr(short(s),g(s.k))),
  R=[["Definition",df],["Unit",s.u],["What the count means",mean],["How to read the number",I?"Higher count = finer yarn.":"Higher count = coarser (thicker) yarn."],["Where it is used",USE[s.n]||"Historical or regional system. Included so that old specifications and tables can be read."],["Conversion to Tex",cv],["Cross-check with","ISO 1144 (Tex system) and ASTM D2260 (conversion tables)"]];
 return '<dl class="il">'+R.map(r=>"<div><dt>"+r[0]+"</dt><dd>"+r[1]+"</dd></div>").join("")+"</dl>"}
let mth=1;
const gp=x=>x.toLocaleString("en-US",{useGrouping:false,maximumSignificantDigits:10,maximumFractionDigits:20}),cap=s=>{const t=short(s);return t[0].toUpperCase()+t.slice(1)};
function steps(A,B,v,x){
 const I=s=>s.t==="i",bl=a=>'<ul class="bl">'+a.map(t=>"<li>"+t+"</li>").join("")+"</ul>",sn=t=>` <small class="sn">(${t})</small>`,
  st=(n,t,b)=>`<div class="st"><h3><b class="n">${n}</b>${t}</h3>${b}</div>`,w=t=>`<span class="w">${t}</span>`,m=t=>`<span class="m">${t}</span>`;
 const D=!I(A),Lv=D?A.lv:v*A.lv,Wv=D?v*A.wv:A.wv,cL=LU[A.lu]/LU[B.lu],cW=WU[A.wu]/WU[B.wu],cf=c=>Math.abs(c-1)>1e-12?` <span class="cf">× ${gp(c)}</span>`:"";
 const tL=gp(Lv)+cf(cL),tW=gp(Wv)+cf(cW),tv=I(B)?[Lv*cL*B.wv,Wv*cW*B.lv]:[Wv*cW*B.lv,Lv*cL*Math.max(B.wv,0)||Lv*cL*B.wv];
 const top=I(B)?`${tL} × ${gp(B.wv)}`:`${tW} × ${gp(B.lv)}`,bot=I(B)?`${tW} × ${gp(B.lv)}`:`${tL} × ${gp(B.wv)}`;
 const fn=[cL!==1&&Math.abs(cL-1)>1e-12?`1 ${A.lu} = ${gp(cL)} ${B.lu}`:"",Math.abs(cW-1)>1e-12?`1 ${A.wu} = ${gp(cW)} ${B.wu}`:""].filter(Boolean);
 const M1=st(1,"Given",bl([`Count, N = ${gp(v)} ${A.n}`,`Sample length, L = ${D?gp(Lv):gp(v)+" × "+gp(A.lv)} ${A.lu}`+sn(D?`one standard length of ${A.n}`:`= ${gp(Lv)} ${A.lu}`),`Sample weight, W = ${D?gp(v)+" × "+gp(A.wv):gp(Wv)} ${A.wu}`+sn(D?`= ${gp(Wv)} ${A.wu}`:`one standard weight of ${A.n}`),`Unit length, l = ${gp(B.lv)} ${B.lu}`+sn(`standard length of ${B.n}`),`Unit weight, w = ${gp(B.wv)} ${B.wu}`+sn(`standard weight of ${B.n}`)]))
 +st(2,"Formula",m(`${cap(B)} = `+(I(B)?fr("L × w","W × l"):fr("W × l","L × w")))+w(`${B.n} is ${I(B)?"indirect, so the length goes on top":"direct, so the weight goes on top"}. L, W = sample length and weight. l, w = unit length and weight of ${B.n}.`))
 +st(3,"Put in the values",m(`${cap(B)} = `+fr(top,bot))+w(fn.length?`The coloured numbers change units (${fn.join("; ")}). Nothing is rounded during the working.`:"Both systems use the same units, so no conversion is needed."))
 +st(4,"Multiply and divide",m(`${cap(B)} = `+fr(gp(tv[0]),gp(tv[1])))+w("Top: multiply all the top values. Bottom: multiply all the bottom values. Then divide.")+m(`${cap(B)} = ${g(x)} ${B.n}`));
 const k=s=>s.t==="d"?`1 Tex = ${g(s.k)} ${s.u}`:`${g(s.M)} g per ${g(s.L*YD)} m, scaled to 1000 m, gives constant ${g(s.k)}`;
 const f1=A.t==="d"?"Tex = "+fr(short(A),g(A.k)):"Tex = "+fr(g(A.k),short(A)),n1=A.t==="d"?fr(g(v),g(A.k)):fr(g(A.k),g(v)),
  f2=B.t==="d"?`${cap(B)} = Tex × ${g(B.k)}`:`${cap(B)} = `+fr(g(B.k),"Tex"),n2=B.t==="d"?`${g(tex)} × ${g(B.k)}`:fr(g(B.k),g(tex)),
  lin=A.t==="d"&&B.t==="d"?`Both are direct, so one multiplier works: 1 ${A.n} = ${g(fromTex(B,toTex(A,1)))} ${B.n}.`:A.t==="i"&&B.t==="i"?"Both are indirect, so the two counts are in inverse proportion: a bigger count means a finer yarn.":"One is direct and one is indirect, so the count flips: thick yarn gives a small indirect count.";
 const M2=st(1,"Given",bl([`Count = ${gp(v)} ${A.n}`,`Convert to ${B.n}`]))
 +st(2,`${A.n} to Tex`,w("Known factor: "+k(A))+m(f1)+m(`Tex = ${n1} = ${g(tex)}`))
 +st(3,`Tex to ${B.n}`,w("Known factor: "+k(B))+m(f2)+m(`${cap(B)} = ${n2} = ${g(x)}`))
 +st(4,"Quick check",w(lin));
 const tab=(n,t,s)=>`<button data-m="${n}" aria-pressed="${mth===n}"><b>${t}</b><small>${s}</small></button>`;
 return `<div class="mt" role="group" aria-label="Method">${tab(1,"Method 1","Formula: L, W, l, w")}${tab(2,"Method 2","Conversion factor")}</div><div data-p="1"${mth===1?"":" hidden"}>${M1}</div><div data-p="2"${mth===2?"":" hidden"}>${M2}</div>`;
}
$("how").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;mth=+b.dataset.m;$("how").querySelectorAll("[data-m]").forEach(y=>y.setAttribute("aria-pressed",+y.dataset.m===mth));$("how").querySelectorAll("[data-p]").forEach(y=>y.hidden=+y.dataset.p!==mth)};
function draw(){
 const o=S[+$("t").value],sn=x=>(x.n.match(/\((.*?)\)/)||[0,x.n])[1],rv=num($("yref").value).v||1,rt=toTex(o,rv),dR=Math.sqrt(rt),dY=Math.sqrt(tex),k=46/Math.max(dR,dY),R0=dR*k,D=dY*k,cl=Math.min(R0,D)<2.5,ratio=dY/dR;$("yerr").textContent=num($("yref").value).v?"":"Enter a number above 0. Using 1 for now.";
 const Y=(y,d,col,A)=>{const h=Math.max(d,2),w=h*.85,s=h,p=w+h*.2,sw=Math.max(.7,h*.08);let b="";for(let x=30;x+w+s<=570;x+=p){const o=A*Math.sin((x-30)/540*2*Math.PI),t=y+o-h/2,u=t+h;b+=`<path d="M${x} ${t}h${w}C${x+w+s*.4} ${t+h*.3} ${x+w+s*.6} ${t+h*.7} ${x+w+s} ${u}h${-w}C${x+s*.6} ${t+h*.7} ${x+s*.4} ${t+h*.3} ${x} ${t}z"/>`}
  return `<g fill="${col}" stroke="var(--card)" stroke-width="${sw}" stroke-linejoin="round">${b}</g>`};
 $("yarn").innerHTML=(()=>{const K=58/Math.max(dR,dY),C=(cx,r,col,lab,val)=>{r=Math.max(r*K,2.5);return `<g><circle cx="${cx}" cy="68" r="${r}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="2"/><circle cx="${cx}" cy="68" r="${r*.72}" fill="none" stroke="${col}" stroke-opacity=".55" stroke-width="${Math.max(1,r*.09)}" stroke-dasharray="${Math.max(2,r*.28)} ${Math.max(2,r*.18)}"/><circle cx="${cx}" cy="68" r="${r*.4}" fill="none" stroke="${col}" stroke-opacity=".4" stroke-width="${Math.max(1,r*.07)}" stroke-dasharray="${Math.max(1.5,r*.18)} ${Math.max(1.5,r*.14)}"/><circle cx="${cx}" cy="68" r="${Math.max(1,r*.1)}" fill="${col}"/><text x="${cx}" y="150" text-anchor="middle" class="yl">${lab}</text><text x="${cx}" y="168" text-anchor="middle" class="yv2">${val}</text></g>`};return C(80,dR,"var(--mut)","Reference",g(rv)+" "+sn(o))+C(240,dY,"var(--acc)","Your yarn",g(+fromTex(o,tex).toPrecision(6))+" "+sn(o))})();
 const u=tex<=7?"very fine yarns for light, sheer fabrics such as fine voile and high-end shirting.":tex<=15?"fine yarns for shirting, fine knits and light woven fabrics.":tex<=30?"medium-fine yarns common in T-shirts, polo shirts, bed linen and general apparel.":tex<=60?"medium yarns for towels, casual wear and heavier fabrics.":tex<=150?"coarse yarns for denim, canvas and heavy fabrics.":"very coarse yarns for ropes, carpets, sacking and industrial products.";
 $("ycap").innerHTML='<dl class="il"><div><dt>Relative thickness</dt><dd>'+(Math.abs(ratio-1)<.005?"The same thickness as the reference":ratio>1?"About <b class=\"hl\">"+g(+ratio.toFixed(2))+"×</b> the diameter of the reference":"About <b class=\"hl\">"+g(+(1/ratio).toFixed(2))+"×</b> thinner in diameter than the reference")+", with <b class=\"hl\">"+g(+(tex/rt).toPrecision(4))+"×</b> its weight per length, for the same fibre and packing."+(cl?" The thinner yarn is drawn at a minimum size so it stays visible, so trust the numbers.":"")+'</dd></div><div><dt>Typical applications</dt><dd>Examples only: '+u+'</dd></div><div><dt>Important note</dt><dd>This is a guide to the idea, not a measurement. The real thickness depends on fibre type, yarn structure and packing density.</dd></div></dl>'}
function list(){
 const qq=$("q").value.trim().toLowerCase(),f=+$("f").value,t=+$("t").value;let h="",n=0;
 GL.forEach((l,gi)=>{let r="";
  S.forEach((s,i)=>{if(grp(s)!==gi||(qq&&!(s.n+" "+s.u).toLowerCase().includes(qq)))return;n++;const v=tex==null?"–":fmt(fromTex(s,tex));
   r+='<div class="row'+(i===t?" to":"")+(i===f?" from":"")+'"><div><span class="nm">'+s.n+'</span><span class="un">'+s.u+'</span></div><button class="val" data-c="'+v+" "+s.n+'" title="Tap to copy" aria-label="Copy '+v+' '+s.n+'">'+v+'</button><button class="i" data-i="'+i+'" aria-label="About '+s.n+'" aria-expanded="'+openI.has(i)+'"></button><div class="inf" '+(openI.has(i)?"":"hidden")+">"+info(s)+"</div></div>"});
  if(r){const op=!!qq||openG.has(gi);h+='<button class="grp'+(op?" op":"")+'" data-g="'+gi+'" aria-expanded="'+op+'">'+l+"<i></i></button>"+(op?r:"")}});
 $("all").innerHTML=h;$("none").hidden=n>0}
function render(){
 const a=S[+$("f").value],b=S[+$("t").value],r=num($("v").value);
 $("sfx").textContent=short(a);placeSfx();$("seg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.q===a.n));
 document.querySelectorAll(".dpv").forEach(x=>x.textContent=dp);
 $("e").textContent="";
 if(!r.v){tex=null;exact=null;last="";$("big").textContent="–";$("bu").textContent="";$("read").textContent=r.empty?"Type a count above to see the result.":"";if(r.m)$("e").textContent=uerr?"Unknown unit. Try tex, den, dtex, Nm, Ne or Nw.":r.m;uerr=0;$("how").innerHTML="";$("yarn").innerHTML="";list();return}
 tex=(lock&&lock.f===+$("f").value&&lock.txt===$("v").value)?lock.tex:toTex(a,r.v);const x=fromTex(b,tex);exact=x;
 $("big").textContent=fmt(x);$("bu").innerHTML="<b>"+b.n+"</b><span>"+b.u+"</span>";last=fmt(x)+" "+b.n;
 $("read").textContent=g(r.v)+" "+a.n+" = "+fmt(x)+" "+b.n;
 $("how").innerHTML=steps(a,b,r.v,x);draw();list();
}
function inp(){const m=$("v").value.match(/^(.*?)\s*([a-z]+)\s*$/i);
 if(m&&SUF[m[2].toLowerCase()]){$("f").value=idx(SUF[m[2].toLowerCase()]);$("v").value=m[1]}
 else if(/[a-z]/i.test($("v").value)){uerr=1}
 render()}
function toast(m){let t=$("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("aria-hidden","true");document.body.appendChild(t)}t.textContent=m;t.classList.remove("on");void t.offsetWidth;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),1900)}
function copy(t,btn){const s=btn.querySelector("[data-cl]")||btn.querySelector("span"),o=s?(s.dataset.cl||s.dataset.o||(s.dataset.o=s.textContent)):"",
 done=m=>{const ok=m==="Copied";btn.classList.toggle("done",ok);if(s)s.textContent=ok?"Copied":m;$("live").textContent=m;toast(ok?(btn.dataset.toast||"Copied "+t):m);clearTimeout(btn._h);btn._h=setTimeout(()=>{btn.classList.remove("done");if(s)s.textContent=o;$("live").textContent=""},1900)};
const fb=()=>{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(a);a.select();a.setSelectionRange(0,99999);let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();if(ok)done("Copied");else{try{const r=document.createRange();r.selectNodeContents((btn.closest(".result")||document).querySelector(".big")||$("big"));const g=getSelection();g.removeAllRanges();g.addRange(r)}catch(e){}done("Press Ctrl/⌘+C")}};
if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(()=>done("Copied"),fb);else fb()}
$("v").oninput=inp;$("f").onchange=()=>{if(tex!=null)setIn(+$("f").value);render()};$("t").onchange=render;$("q").oninput=list;
$("seg").onclick=e=>{const b=e.target.closest("button");if(b){$("f").value=idx(b.dataset.q);render()}};
$("sw").onclick=()=>{const a=$("f").value;$("f").value=$("t").value;$("t").value=a;if(tex!=null)setIn(+$("f").value);render()};
function bump(d){const r=num($("v").value);const v=r.v||0,n=+(v+d).toFixed(6);if(n<=0){$("e").textContent="A yarn count must be above zero.";return}$("v").value=String(n);render()}
$("up").onclick=()=>bump(1);$("dn").onclick=()=>bump(-1);
$("cpy").onclick=e=>last&&copy(last,e.currentTarget);
$("all").onclick=e=>{const gb=e.target.closest(".grp");if(gb){const n=+gb.dataset.g;openG.has(n)?openG.delete(n):openG.add(n);list();return}const v=e.target.closest(".val"),i=e.target.closest(".i");
 if(v&&!v.dataset.c.startsWith("–"))copy(v.dataset.c,v);
 if(i){const n=+i.dataset.i;openI.has(n)?openI.delete(n):openI.add(n);list()}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(b){dp=Math.max(0,Math.min(8,dp+ +b.dataset.d));render();if(!$("pres").hidden)$("pgo").click();if(!$("tres").hidden)$("tgo").click()}});
const th=$("theme");function setTheme(t){document.documentElement.dataset.theme=t;th.setAttribute("aria-pressed",t==="dark");th.setAttribute("aria-label",t==="dark"?"Dark theme on. Switch to light":"Light theme on. Switch to dark");try{localStorage.setItem("yc-theme",t)}catch(e){}}
th.onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");setTheme(document.documentElement.dataset.theme);

/* Ply tool */
const IC=(p,s)=>'<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+"</svg>";
const IC_X=IC('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',14);
const NE=idx("English cotton (Ne)");let pl=[{c:"",s:NE,e:"1"},{c:"",s:NE,e:"1"}];
function plyUI(){$("prows").innerHTML=pl.map((y,i)=>'<div class="prow"><div class="ph"><span class="lab">Yarn '+(i+1)+'</span>'+(pl.length>1?'<button data-rm="'+i+'" aria-label="Remove yarn '+(i+1)+'">'+IC_X+'</button>':"")+'</div><div><label class="lab" for="pc'+i+'">Count</label><input id="pc'+i+'" data-i="'+i+'" inputmode="decimal" ></div><div><label class="lab" for="pe'+i+'">Plies</label><input id="pe'+i+'" data-e="'+i+'" inputmode="numeric" ></div><div class="pfull"><label class="lab" for="ps'+i+'">System</label><select id="ps'+i+'" data-s="'+i+'">'+opts()+"</select></div></div>").join("");
 pl.forEach((y,i)=>{$("pc"+i).value=y.c;$("pe"+i).value=y.e;$("ps"+i).value=y.s})}
plyUI();
$("prows").addEventListener("input",e=>{const d=e.target.dataset;if(d.i!=null)pl[+d.i].c=e.target.value;if(d.e!=null)pl[+d.e].e=e.target.value});
$("prows").addEventListener("change",e=>{if(e.target.dataset.s!=null)pl[+e.target.dataset.s].s=+e.target.value});
$("prows").onclick=e=>{const b=e.target.closest("[data-rm]");if(b){pl.splice(+b.dataset.rm,1);plyUI()}};
$("padd").onclick=()=>{pl.push({c:"",s:NE,e:"1"});plyUI()};
const sh=v=>{$("pres").hidden=!v;["pread","pnote2","pcalc"].forEach(i=>$(i).hidden=!v)};
$("pgo").onclick=()=>{const er=$("perr"),o=S[+$("pr").value];er.textContent="";sh(0);let sum=0;const P=[];
 for(let i=0;i<pl.length;i++){const r=num(pl[i].c),q=num(pl[i].e);
  if(!r.v){er.textContent="Yarn "+(i+1)+": "+(r.empty?"enter a count.":r.m);return}
  if(!q.v||!Number.isInteger(q.v)||q.v>99){er.textContent="Yarn "+(i+1)+": plies must be a whole number from 1 to 99.";return}
  const s=S[pl[i].s],t=toTex(s,r.v);sum+=q.v*t;P.push({p:q.v,c:r.v,s,t})}
 const ends=P.reduce((a,x)=>a+x.p,0),s0=P[0].s,same=P.every(x=>x.s===s0);let w;
 if(same&&s0.t==="i")w="All yarns use "+s0.n+", an indirect system, so the resultant is 1 ÷ ("+P.map(x=>x.p+"/"+gp(x.c)).join(" + ")+") = "+gp(1/P.reduce((a,x)=>a+x.p/x.c,0))+" "+s0.n+".";
 else if(same)w="All yarns use "+s0.n+", a direct system, so the resultant is the sum: "+P.map(x=>x.p+" × "+gp(x.c)).join(" + ")+" = "+gp(sum<0?0:fromTex(s0,sum))+" "+s0.n+".";
 else w="Each yarn is changed to Tex, multiplied by its plies and added: "+P.map(x=>x.p+" × "+gp(x.t)).join(" + ")+" = "+gp(sum)+" tex.";
 $("pbig").textContent=fmt(fromTex(o,sum));$("pbu").innerHTML="<b>"+o.n+"</b><span>"+o.u+"</span>";$("pbu").dataset.n=o.n;$("pread").textContent=ends+" ply in total · "+fmt(sum)+" tex";$("pwork").textContent=w;sh(1)};
$("tgo").onclick=()=>{const er=$("terr");er.textContent="";$("tres").hidden=true;const c=num($("tn").value),m=num($("tm").value);
 if(!c.v){er.textContent="Count: "+(c.empty?"enter a count.":c.m);return}if(!m.v){er.textContent="Twist multiplier: "+(m.empty?"enter a number.":m.m);return}
 const t=m.v*Math.sqrt(fromTex(S[NE],toTex(S[+$("tsys").value],c.v)));$("tbig").textContent=fmt(t);$("tbu").innerHTML="<b>TPI</b><span>twists per inch</span>";$("tread").textContent=fmt(t*39.37)+" twists per metre";$("tres").hidden=false};

/* Conversion table */
const TB=["English cotton (Ne)","Tex","Denier","Decitex","Metric (Nm)","Worsted"].map(n=>S[idx(n)]);
$("tbl").innerHTML="<tr><th>1 unit of</th>"+TB.map(s=>"<th>"+L(s.n)+"</th>").join("")+"</tr>"+TB.map(a=>"<tr><td>"+L(a.n)+"</td>"+TB.map(b=>"<td>"+(a===b?"1":fromTex(b,toTex(a,1)).toPrecision(5).replace(/\.?0+$/,""))+"</td>").join("")+"</tr>").join("");
render();

/* Logo: thread woven through the letters */
$("ttl").setAttribute("aria-label","Yarn.count");
document.fonts&&document.fonts.ready.then(render);

$("ttl").innerHTML='Yarn<i>.</i>count';

$("pcpy").onclick=e=>copy($("pbig").textContent+" "+($("pbu").dataset.n||""),e.currentTarget);

$("tsys").innerHTML=opts();$("tsys").value=NE;

$("yref").oninput=()=>{if(tex!=null)draw()};
const ystep=d=>{const v=num($("yref").value).v||1,st=(v>1||(v===1&&d>0))?1:v>.1?.1:.01,n=+(v+d*st).toFixed(6);if(n<=0)return;$("yref").value=String(n);if(tex!=null)draw()};
$("ym").onclick=()=>ystep(-1);$("yp").onclick=()=>ystep(1);

$("share").onclick=e=>copy(location.href.split("#")[0],e.currentTarget);
(()=>{const f=()=>{const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=document.documentElement.dataset.theme==="light"?"#F3EEE5":"#11100F"};f();new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]})})();

$("tcpy").onclick=e=>copy($("tbig").textContent+" TPI",e.currentTarget);
