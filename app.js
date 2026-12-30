/* Lock In — application shell, router and pages */
const FB={apiKey:"AIzaSyAVkKFjBZBDKPmD1gB-xsXgWCnMOMLAgGg",project:"fitness-tracker-51846"};
const LS="lockin.v1";
const DAY_START=5;

const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function store(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }

let S=load();
let remoteOk=null, saveT=null, IMPORT=[];

function load(){
  let d={};
  try{ d=JSON.parse(store(LS)||"{}"); }catch(e){ d={}; }
  return Object.assign({ticks:{},sessions:[],key:null,created:Date.now(),mocks:[],papers:[],errors:[],stats:{},watched:{},bookmarks:{},tasks:[],last:null},d);
}
function save(){ store(LS,JSON.stringify(S)); queuePush(); }

/* ---------- sync (unchanged protocol) ---------- */
async function sha256(str){
  const b=new TextEncoder().encode(str);
  const h=await crypto.subtle.digest("SHA-256",b);
  return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function newKey(){
  const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789"; let s="";
  for(const x of crypto.getRandomValues(new Uint8Array(20))) s+=A[x%A.length];
  return s.match(/.{1,5}/g).join("-");
}
const docUrl=id=>`https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents/study/${id}?key=${FB.apiKey}`;
const NO_SYNC=/[?&]nosync=1/.test(location.search);
async function docId(){ if(NO_SYNC) return null; return S.key? await sha256(S.key) : null; }
function queuePush(){ clearTimeout(saveT); saveT=setTimeout(push,1200); }
async function push(){
  const id=await docId(); if(!id) return;
  S.updatedAt=Date.now(); store(LS,JSON.stringify(S));
  try{ const r=await fetch(docUrl(id),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{blob:{stringValue:JSON.stringify(S)}}})}); remoteOk=r.ok; }
  catch(e){ remoteOk=false; }
  paintSync();
}
async function pull(){
  const id=await docId(); if(!id) return;
  try{
    const r=await fetch(docUrl(id));
    if(r.status===404){ remoteOk=null; return paintSync(); }   /* nothing stored yet: not "synced", just empty */
    if(!r.ok){ remoteOk=false; return paintSync(); }
    const j=await r.json(); const blob=j.fields&&j.fields.blob&&j.fields.blob.stringValue;
    if(blob){ const rem=JSON.parse(blob); if((rem.updatedAt||0)>(S.updatedAt||0)){ const key=S.key; S=Object.assign(load(),rem,{key}); store(LS,JSON.stringify(S)); render(); } }
    remoteOk=true;
  }catch(e){ remoteOk=false; }
  paintSync();
}
function paintSync(){
  const d=$("#syncDot"); if(!d) return;
  d.className="sync "+(remoteOk===null?"":remoteOk?"on":"off");
  d.title=remoteOk===null?"Not synced yet":remoteOk?"Synced across your devices":"Saved on this device only";
}

/* ---------- content helpers ---------- */
const SUBJ_SLUG={};
const SLUGS={"phy":"physics","chem":"chemistry","math":"mathematics","eng":"english","ait":"alternative-english","cs":"computer-science"};
function slugFor(s){ const k=s.id.replace(/^x(ii|i)-/,""); const base=SLUGS[k]||k; return s.cls===11?base+"-11":base; }
function subjects(){ return SUBJECTS; }
function subjectBySlug(sl){ return SUBJECTS.find(s=>slugFor(s)===sl); }
function chaptersOf(s){ return s.chapters; }
function clip(t,n){ t=(t||"").trim(); if(t.length<=n) return t; const cut=t.slice(0,n); const sp=cut.lastIndexOf(" "); return (sp>n*0.6?cut.slice(0,sp):cut).replace(/[\s,;:.]+$/,"")+"…"; }
function allChapters(){ const out=[]; for(const s of SUBJECTS) for(const c of s.chapters) out.push(Object.assign({sub:s},c)); return out; }
function chapterById(id){ return allChapters().find(c=>c.id===id); }
function todayKey(){ const d=new Date(); d.setHours(d.getHours()-DAY_START); return d.toISOString().slice(0,10); }
function dayKey(ts){ const d=new Date(ts); d.setHours(d.getHours()-DAY_START); return d.toISOString().slice(0,10); }
function daysTo(iso){ return Math.max(0,Math.ceil((new Date(iso)-Date.now())/86400000)); }
function hasQuestions(c){ return !!((MCQ[c.id]&&MCQ[c.id].length)||NUM.some(n=>n.chap===c.id)); }
function ticked(c,k){ if(k==="watch"&&c.topics&&c.topics.length) return c.topics.every((t,i)=>!!S.ticks[c.id+":topic:"+i]); return !!S.ticks[c.id+":"+k]; }
function chapterDone(c){
  if(c.skipped) return false;
  const needQuiz=!!((MCQ[c.id]||[]).length), needNum=NUM.some(n=>n.chap===c.id);
  const okWatch=ticked(c,"watch"), okQuiz=!needQuiz||ticked(c,"quiz"), okNum=!needNum||ticked(c,"num");
  return okWatch&&okQuiz&&okNum;
}
function setChapterWatch(c,v){ if(c.topics&&c.topics.length){ c.topics.forEach((t,i)=>{S.ticks[c.id+":topic:"+i]=v;}); } S.ticks[c.id+":watch"]=v; save(); }
function subjStats(s){
  const live=s.chapters.filter(c=>!c.skipped);
  const done=live.filter(chapterDone).length;
  const minsLeft=live.reduce((a,c)=>a+(ticked(c,"watch")?0:c.min),0);
  return {total:live.length,done,minsLeft,pct:live.length?Math.round(done/live.length*100):0};
}
function streak(){
  const days=new Set(S.sessions.map(x=>dayKey(x.t))); let n=0,d=new Date();
  for(;;){ const k=dayKey(d.getTime()); if(days.has(k)){n++;d=new Date(d.getTime()-86400000);} else if(n===0&&k===todayKey()){d=new Date(d.getTime()-86400000);} else break; }
  return n;
}
function minutesToday(){ return S.sessions.filter(x=>dayKey(x.t)===todayKey()).reduce((a,x)=>a+x.min,0); }
function totalMinutes(){ return S.sessions.reduce((a,x)=>a+x.min,0); }
function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(t._x); t._x=setTimeout(()=>t.classList.remove("show"),2000); }

function queue(){
  const order=["xii-chem","xii-phy","xii-math","xi-chem","xi-phy","xi-math"];
  const lists=order.map(id=>{ const s=SUBJECTS.find(x=>x.id===id); return s? s.chapters.filter(c=>!c.skipped&&!chapterDone(c)).map(c=>Object.assign({sub:s},c)) : []; });
  const out=[]; let i=0;
  while(lists.some(l=>l.length)){ const l=lists[i%lists.length]; if(l.length) out.push(l.shift()); i++; }
  return out;
}
function todayTargets(){
  const q=queue().filter(hasQuestions); if(!q.length) return [];
  const left=daysTo(EXAMS.boards.date)||1;
  const total=q.reduce((a,c)=>a+c.min,0);
  const quota=Math.min(240,Math.max(45,Math.round(total/left)));
  const out=[]; let m=0;
  for(const c of q){ if(out.length>=4) break; out.push(c); m+=Math.min(c.min,90); if(m>=quota) break; }
  return out;
}
function accuracy(){
  let r=0,w=0; for(const k in S.stats||{}){ r+=S.stats[k].r||0; w+=S.stats[k].w||0; }
  return {r,w,pct:(r+w)?Math.round(r/(r+w)*100):0};
}

/* ---------- router ---------- */
function parseHash(){
  const raw=(location.hash||"#/").replace(/^#/,"");
  const parts=raw.split("/").filter(Boolean);
  return {parts, tab:parts[3]||"overview"};
}
function go(path){ location.hash="#"+path; }
let route={parts:[]};

const ICONS={
  home:'M3 10.5 12 3l9 7.5V21H3z', book:'M4 5h7a3 3 0 013 3v11a3 3 0 00-3-3H4zM20 5h-7a3 3 0 00-3 3v11a3 3 0 013-3h7z',
  grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', plan:'M8 3v3M16 3v3M3 8h18M5 5h14v16H5z',
  play:'M8 5l11 7-11 7z', check:'M4 12l5 5L20 6', chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
  bolt:'M13 2 4 14h6l-1 8 9-12h-6z', warn:'M12 3 2 21h20zM12 9v6M12 18h.01',
  search:'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4', timer:'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  chev:'M9 5l7 7-7 7', gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a7.9 7.9 0 000-6l2-1-2-3-2 1a8 8 0 00-3-1.7V2h-4v2.3A8 8 0 007 6L5 5 3 8l2 1a7.9 7.9 0 000 6l-2 1 2 3 2-1a8 8 0 003 1.7V22h4v-2.3a8 8 0 003-1.7l2 1 2-3z'
};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[n]||ICONS.grid}"/></svg>`;

const NAV=[["/","home","Home"],["/learning","book","My Learning"],["/subjects","grid","Subjects"],["/planner","plan","Planner"],["/videos","play","Videos"],["/practice","check","Practice"],["/notebook","book","Notebook"],["/mistakes","warn","Mistakes"],["/search","search","Search"],["/mocks","timer","Mocks"],["/cee","chart","CEE 2027"],["/progress","chart","Progress"],["/settings","gear","Settings"]];
const MOBILE=[["/","home","Home"],["/subjects","grid","Subjects"],["/practice","check","Practice"],["/mocks","timer","Mocks"],["/planner","plan","Planner"]];

function navHTML(){
  const cur="/"+route.parts.join("/");
  const on=p=>p==="/"?cur==="/":cur===p||cur.startsWith(p+"/");
  return `<nav class="nav" aria-label="Main">
    <div class="nav-label">Study</div>
    ${NAV.slice(0,5).map(([p,i,l])=>`<a href="#${p}" class="${on(p)?"on":""}">${icon(i)}<span>${l}</span></a>`).join("")}
    <div class="nav-label">Improve</div>
    ${NAV.slice(5).map(([p,i,l])=>`<a href="#${p}" class="${on(p)?"on":""}">${icon(i)}<span>${l}</span></a>`).join("")}
    <div class="nav-label" style="display:none">Mobile</div>
    <div class="mobile-only" style="display:none">${MOBILE.map(([p,i,l])=>`<a href="#${p}">${icon(i)}<span>${l}</span></a>`).join("")}</div>
  </nav>`;
}
function mobileNavHTML(){
  const cur="/"+route.parts.join("/");
  const on=p=>p==="/"?cur==="/":cur===p||cur.startsWith(p+"/");
  return `<nav class="nav" aria-label="Main"><span class="nav-ind" aria-hidden="true"></span>${MOBILE.map(([p,i,l])=>`<a href="#${p}" class="${on(p)?"on":""}">${icon(i)}<span>${l}</span></a>`).join("")}</nav>`;
}

/* ---------- shared partials ---------- */
/* ---------- nav indicator ---------- */
let navPrev=null, navSeq=0;
function navMatch(cur,p){ return p==="/" ? cur==="/" : (cur===p||cur.startsWith(p+"/")); }
function paintNavInd(animate){
  const nav=document.querySelector(".nav"); if(!nav) return;
  const ind=nav.querySelector(".nav-ind"); if(!ind) return;
  const on=nav.querySelector("a.on");
  if(!on||!on.offsetWidth){ ind.style.opacity="0"; navPrev=null; return; }
  const left=on.offsetLeft, width=on.offsetWidth, href=on.getAttribute("href")||"";
  const kind=((nav.closest(".shell")||{}).dataset||{}).kind||"";
  ind.style.opacity="1";
  const prev=navPrev;
  navPrev={href,left,width,kind};
  ind.style.transition="none";
  const links=[...nav.querySelectorAll("a")];
  const iNew=links.indexOf(on);
  const iOld=prev?links.findIndex(a=>(a.getAttribute("href")||"")===prev.href):-1;
  const jump = animate===true && prev && prev.href!==href && prev.kind===kind && iOld>=0 && iNew>=0 && !UI.reduce();
  if(!jump){
    navSeq++;
    ind.getAnimations().forEach(a=>a.cancel());
    ind.style.transform="translateX("+left+"px)";
    ind.style.width=width+"px";
    links.forEach(a=>{a.style.color="";a.style.transition="";});
    return;
  }
  const steps=Math.max(1,Math.abs(iNew-iOld));
  const rightward=left>prev.left;
  const lo=Math.min(prev.left,left);
  const hi=Math.max(prev.left+prev.width,left+width);
  const midWidth=Math.min(hi-lo, width*2.6);
  const midLeft = rightward ? lo : hi-midWidth;
  const dur=Math.min(520, 240+55*(steps-1));
  ind.getAnimations().forEach(a=>a.cancel());
  ind.style.transform="translateX("+left+"px)";
  ind.style.width=width+"px";
  ind.animate([
    {transform:"translateX("+prev.left+"px)",width:prev.width+"px",offset:0},
    {transform:"translateX("+midLeft+"px)",width:midWidth+"px",offset:0.48},
    {transform:"translateX("+left+"px)",width:width+"px",offset:1}
  ],{duration:dur,easing:"cubic-bezier(.22,.68,.3,1)",fill:"none"});
  const oldA=links[iOld], newA=on;
  const other=links.find(a=>a!==oldA&&a!==newA);
  [oldA,newA].forEach(a=>{a.style.transition="none";});
  const cOff=other?getComputedStyle(other).color:"rgba(31,33,29,.58)";
  const cOn=getComputedStyle(newA).color;
  const nums=c=>(c.match(/[\d.]+/g)||[0,0,0,1]).map(Number);
  const mix=(a,b,p)=>{const A=nums(a),B=nums(b);
    const g=i=>Math.round((A[i]||0)+((B[i]||0)-(A[i]||0))*p);
    const al=(A[3]===undefined?1:A[3])+((B[3]===undefined?1:B[3])-(A[3]===undefined?1:A[3]))*p;
    return "rgba("+g(0)+","+g(1)+","+g(2)+","+al.toFixed(3)+")";};
  /* Label ink follows the capsule, but nothing is measured inside the frame
     loop: the capsule's own geometry is computed here, so a long page under the
     nav is never laid out again just to colour two words. */
  const nL=newA.offsetLeft, oL=oldA.offsetLeft;
  newA.style.color=cOff; oldA.style.color=cOn;
  const clamp01=v=>v<0?0:v>1?1:v;
  const seq=++navSeq;
  const clear=()=>{ if(seq!==navSeq) return; [oldA,newA].forEach(a=>{a.style.color="";a.style.transition="";}); };
  const bezier=(t,x1,y1,x2,y2)=>{
    const cx=3*x1, bx=3*(x2-x1)-cx, ax=1-cx-bx;
    const cy=3*y1, by=3*(y2-y1)-cy, ay=1-cy-by;
    let u=t;
    for(let i=0;i<5;i++){ const x=((ax*u+bx)*u+cx)*u-t; const d=(3*ax*u+2*bx)*u+cx; if(Math.abs(x)<1e-4||Math.abs(d)<1e-6) break; u-=x/d; }
    return ((ay*u+by)*u+cy)*u;
  };
  const at=p=>{
    if(p<=0.48){ const k=p/0.48; return {left:prev.left+(midLeft-prev.left)*k, width:prev.width+(midWidth-prev.width)*k}; }
    const k=(p-0.48)/0.52; return {left:midLeft+(left-midLeft)*k, width:midWidth+(width-midWidth)*k};
  };
  const t0=performance.now();
  const drive=()=>{
    if(seq!==navSeq) return;
    const t=Math.min(1,(performance.now()-t0)/dur);
    const g=at(bezier(t,.22,.68,.3,1));
    ind.style.transform="translateX("+g.left.toFixed(2)+"px)";
    ind.style.width=g.width.toFixed(2)+"px";
    const lead=rightward?g.left+g.width:g.left, tail=rightward?g.left:g.left+g.width;
    const p=rightward?clamp01((lead-nL)/Math.max(1,width)):clamp01((nL+width-lead)/Math.max(1,width));
    const q=rightward?clamp01((tail-oL)/Math.max(1,prev.width)):clamp01((oL+prev.width-tail)/Math.max(1,prev.width));
    newA.style.color=mix(cOff,cOn,p);
    oldA.style.color=mix(cOn,cOff,q);
    if(t<1) requestAnimationFrame(drive);
    else clear();
  };
  requestAnimationFrame(drive);
  setTimeout(clear,dur+140);
}
window.addEventListener("resize",()=>paintNavInd(false));
function topbar(){
  const b=daysTo(EXAMS.boards.date), c=daysTo(EXAMS.cee.date);
  return `<header class="topbar"><div class="topbar-in">
    <a href="#/" class="brand"><span class="wordmark"><span class="mark">A</span>Aloooooo</span>${HOME_GREET?`<span class="greet">${esc(HOME_GREET)}</span>`:""}</a>
    <div class="spacer"></div>
    <span class="session">${b} days to boards · ${c} to CEE</span>
    <a href="#/settings" class="topgear" aria-label="Settings">${icon("gear")}</a>
    <span id="syncDot" class="sync"><i></i><span id="syncTxt">Sync</span></span>
  </div></header>`;
}
function crumb(trail){
  return `<div class="crumbs">${trail.map((t,i)=>t[1]?`<a href="#${t[1]}">${esc(t[0])}</a>`:`<span>${esc(t[0])}</span>`).join("<span>/</span>")}</div>`;
}
function tickEl(id,on,label){
  return `<button class="tick ${on?"on":""}" data-tick="${id}" aria-label="${esc(label)}" aria-pressed="${on}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 13l4 4L19 7"/></svg></button>`;
}

/* ---------- pages: home ---------- */
function arc(pct,label){
  const r=18, c=2*Math.PI*r, off=c-(Math.max(0,Math.min(100,pct))/100)*c;
  return `<div class="arc" style="--p:${pct}"><svg viewBox="0 0 44 44" width="44" height="44">
    <circle class="tr" cx="22" cy="22" r="${r}"/>
    <circle class="fg" cx="22" cy="22" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><b>${label!=null?label:pct+"%"}</b></div>`;
}
function weekStrip(){
  const out=[]; const today=new Date(); const dk=dayKey(Date.now());
  const active=new Set(S.sessions.map(x=>dayKey(x.t)));
  for(let i=3;i>=-3;i--){
    const d=new Date(today.getTime()-i*86400000); const k=dayKey(d.getTime());
    out.push(`<div class="d ${i===0?"today":""} ${active.has(k)?"done":""}">
      <div class="k">${d.toLocaleDateString("en-IN",{weekday:"short"}).slice(0,3)}</div>
      <div class="v">${d.getDate()}</div></div>`);
  }
  return `<div class="week">${out.join("")}</div>`;
}
function pageHome(){
  const b=daysTo(EXAMS.boards.date), c=daysTo(EXAMS.cee.date);
  const targets=todayTargets();
  const last=S.last?chapterById(S.last.id):null;
  const q=queue(), hoursLeft=Math.round(q.reduce((a,x)=>a+x.min,0)/60);
  const acc=accuracy();
  return `${topbar()}<div class="page">
    ${UI.hero({
      tone:"lav",
      eyebrow:new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"}),
      big:b, unit:"days",
      title:"to your first board paper",
      sub:`First paper Chemistry, 16 March, 1:30 PM. ${c} days to CEE, ${hoursLeft} hours of lecture left across ${q.length} chapters.`,
      actions:`${last?`<a class="btn" href="#/subjects/${slugFor(last.sub)}/${last.id}">Resume ${esc(last.name)}</a>`:`<a class="btn" href="#/subjects">Pick a subject</a>`}<a class="btn ghost" href="#/planner">Today's block</a>`,
      art:UI.artFor("potato")
    })}

    ${weekStrip()}

    <div class="section"><a class="card recall-entry" href="#/recall">
      <span class="re-icon">${icon("bolt")}</span>
      <span class="re-body"><b>Recall</b><span class="tiny">Pick a subject, chapter and topic, then test yourself</span></span>
      <span class="re-go">${icon("chev")}</span>
    </a></div>

    <div class="section"><div class="dark-card">
      <div class="section-head"><h2>Today</h2><a href="#/planner">Open planner</a></div>
      <div class="list">${targets.length?targets.map(c=>`
        <div class="item" data-go="#/subjects/${slugFor(c.sub)}/${c.id}">
          <div class="body"><div class="t"><a href="#/subjects/${slugFor(c.sub)}/${c.id}">${esc(c.name)}</a></div>
          <div class="s"><span class="chip">${esc(c.sub.name)}</span><span class="chip">${c.min?Math.round(c.min)+" min":"read"}</span>${c.topics?`<span class="chip">${topicCount(c)}</span>`:""}</div></div>
          ${tickEl(c.id+":watch",ticked(c,"watch"),"Mark lecture watched")}
        </div>`).join(""):`<div class="empty">Every chapter is closed. Move to past papers in Practice.</div>`}</div>
    </div></div>

    <div class="section"><div class="tiles">
      <div class="tile"><div class="n">${b}</div><div class="l">Days to boards</div></div>
      <div class="tile"><div class="n">${c}</div><div class="l">Days to CEE</div></div>
      <div class="tile"><div class="n">${streak()}</div><div class="l">Day streak</div></div>
      <div class="tile"><div class="n">${acc.r+acc.w?acc.pct+"%":"—"}</div><div class="l">Accuracy</div></div>
    </div></div>

    <div class="section"><div class="section-head"><h2>Subjects</h2><a href="#/subjects">All subjects</a></div>
      <div class="grid g2">${SUBJECTS.filter(s=>s.cls===12).map(s=>subjCard(s)).join("")}</div></div>
  </div>`;
}
/* ---------- the line under the wordmark: home only ----------
   Four bands on a 5 AM day start. Each band is a deck, not a random pick: the
   lines come out in shuffled order and the deck is only reshuffled once it is
   used up, so nothing repeats until the band has been seen through. The deck
   and the last line live in localStorage, deliberately outside the synced
   record, so a reload or a return to home later does not repeat either. */
const GREETS={
"late night":["Late night, Aloo Pitika","The small hours","Still up","Quiet house, Aloo Pitika",
  "Nothing is due at this hour","Sleep counts too","Late enough to be early","The night shift, then"],
morning:["Good morning, Aloo Pitika","Morning","Chai first, then physics","The day is still unspent",
  "Nothing broken yet today","Morning, Aloo Pitika","First look of the day","Before the day gets loud"],
afternoon:["Good afternoon, Aloo Pitika","Afternoon","The flat part of the day","Afternoon, Aloo Pitika",
  "Half the day is gone","The middle of it","Where you left it","Post-lunch, then"],
evening:["Good evening, Aloo Pitika","Evening","Evening, Aloo Pitika","The last useful hours",
  "Almost through today","Lamps on, day nearly done","Evening, then","Today is nearly filed away"]
};
const GREET_KEY="lockin.greet.v1";
let HOME_GREET="", GREET_PATH=null;
function greetBand(){ const h=new Date().getHours(); return h<5?"late night":h<12?"morning":h<17?"afternoon":"evening"; }
function nextGreet(){
  const band=greetBand(), pool=GREETS[band]||[];
  if(!pool.length) return "";
  let st={};
  try{ st=JSON.parse(localStorage.getItem(GREET_KEY)||"{}")||{}; }catch(e){ st={}; }
  let deck=(st.band===band&&Array.isArray(st.deck))?st.deck.slice():[];
  const last=st.last||"";
  if(!deck.length){
    deck=pool.slice();
    for(let i=deck.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=deck[i]; deck[i]=deck[j]; deck[j]=t; }
    if(deck.length>1&&deck[0]===last){ const t=deck[0]; deck[0]=deck[1]; deck[1]=t; }
  }
  const line=deck.shift();
  try{ localStorage.setItem(GREET_KEY,JSON.stringify({band,deck,last:line})); }catch(e){}
  return line;
}
/* Picked once per visit to home, not once per render: ticking a topic or
   opening a sheet must not swap the line under him. */
function greetForRoute(path){
  if(path!=="/"){ HOME_GREET=""; }
  else if(GREET_PATH!=="/"){ HOME_GREET=nextGreet(); }
  GREET_PATH=path;
}
function topicCount(c){ const n=c.topics?c.topics.filter((t,i)=>S.ticks[c.id+":topic:"+i]).length:0; return `${n}/${c.topics.length} topics`; }
/* Topic status: 0 not started, 1 learning, 2 revised, 3 mastered.
   A topic counted as revised keeps the old tick on, so chapter completion,
   the home counts and the sync document keep exactly the meaning they had. */
const TSTATES=["Not started","Learning","Revised","Mastered"];
function tstatus(c,i){
  const k=c.id+":"+i;
  if(S.tstatus&&typeof S.tstatus[k]==="number") return S.tstatus[k];
  return S.ticks[c.id+":topic:"+i]?2:0;
}
function setTstatus(c,i,v){
  S.tstatus=S.tstatus||{};
  const val=Math.max(0,Math.min(3,v));
  S.tstatus[c.id+":"+i]=val;
  S.ticks[c.id+":topic:"+i]=val>=2;
  save();
}
function topicProgress(c){
  if(!c.topics||!c.topics.length) return {pct:0,mastered:0,total:0,revised:0};
  let sum=0,mastered=0,revised=0;
  c.topics.forEach((t,i)=>{ const v=tstatus(c,i); sum+=v; if(v===3)mastered++; if(v>=2)revised++; });
  return {pct:Math.round(sum/(3*c.topics.length)*100),mastered,total:c.topics.length,revised};
}
function tstatEl(c,i){
  const v=tstatus(c,i);
  return `<button class="tstat" data-tstat="${c.id}:${i}" data-v="${v}" aria-label="Topic status: ${TSTATES[v]}. Tap to change">
    <span class="dots">${[0,1,2,3].map(n=>`<i class="dot ${n<=v&&v>0?"f":""}"></i>`).join("")}</span>${TSTATES[v]}</button>`;
}
/* a class divider: hairline with a label for each side, only when both sides exist */
function classBar(above,below){
  if(!above||!below) return "";
  return `<div class="classbar" role="separator" aria-label="${esc(above)} above, ${esc(below)} below">
    <span class="cb-side">${esc(above)}</span><span class="cb-line"></span><span class="cb-side cb-down">${esc(below)}</span>
  </div>`;
}
function classLabel(cls,n,what){ return `Class ${cls} · ${n} ${what}`; }
function subjCard(s){
  if(s.pending) return `<a class="subj-card" href="#/subjects/${slugFor(s)}">
    <div class="ring" style="--p:0"><b>—</b></div>
    <div class="meta"><div class="name">${esc(s.name)}</div>
      <div class="line">Class ${s.cls} · chapter list pending verification</div>
      <div class="bar" style="margin-top:9px"><i style="width:0"></i></div></div>
  </a>`;
  const st=subjStats(s);
  return `<a class="subj-card" href="#/subjects/${slugFor(s)}">
    <div class="ring" style="--p:${st.pct}"><b>${st.pct}%</b></div>
    <div class="meta"><div class="name">${esc(s.name)}</div>
      <div class="line">Class ${s.cls} · ${st.done}/${st.total} chapters${st.minsLeft?` · ${(st.minsLeft/60).toFixed(1)} h left`:""}</div>
      <div class="bar" style="margin-top:9px"><i style="width:${st.pct}%"></i></div></div>
  </a>`;
}

/* ---------- pages: my learning ---------- */
function pageLearning(){
  const inProgress=[];
  for(const s of SUBJECTS) for(const c of s.chapters){
    if(c.skipped) continue;
    const started=c.topics? c.topics.some((t,i)=>S.ticks[c.id+":topic:"+i]) : !!S.ticks[c.id+":watch"];
    if(started&&!chapterDone(c)) inProgress.push(Object.assign({sub:s},c));
  }
  const recent=[...inProgress].slice(0,6);
  const errors=(S.errors||[]).slice(-6).reverse();
  return `${topbar()}<div class="page">
    <p class="eyebrow">My learning</p>
    <h1 style="margin:6px 0 8px">Pick up where you stopped</h1>
    <p class="lede">Chapters you have opened and not closed, and the questions you got wrong most recently.</p>
    <div class="section"><div class="section-head"><h2>In progress</h2><span class="tiny">${inProgress.length} open</span></div>
      <div class="list">${recent.length?recent.map(c=>`<div class="item"><div class="body">
        <div class="t"><a href="#/subjects/${slugFor(c.sub)}/${c.id}">${esc(c.name)}</a></div>
        <div class="s"><span class="chip">${esc(c.sub.name)}</span><span class="chip">${c.topics?topicCount(c):"started"}</span></div></div>
        <a class="btn ghost sm" href="#/subjects/${slugFor(c.sub)}/${c.id}/learn">Open</a></div>`).join(""):`<div class="empty">Nothing open yet. Start with today's block on the home screen.</div>`}</div>
    </div>
    <div class="section"><div class="section-head"><h2>Needs another look</h2><a href="#/practice">Practice</a></div>
      <div class="list">${errors.length?errors.map(e=>`<div class="item"><div class="body"><div class="t">${esc(e.q.slice(0,90))}${e.q.length>90?"…":""}</div>
        <div class="s"><span class="chip">${esc((chapterById(e.chap)||{name:"Mixed"}).name)}</span></div></div></div>`).join(""):`<div class="empty">No wrong answers recorded yet.</div>`}</div>
    </div>
  </div>`;
}

/* ---------- pages: subjects ---------- */
function pageSubjects(){
  return `${topbar()}<div class="page">
    <p class="eyebrow">Subjects</p>
    <h1 style="margin:6px 0 8px">Your subjects</h1>
    <p class="lede">Physics, Chemistry and Mathematics, Class 12 and Class 11. Each subject opens into its chapters, and each chapter is its own room.</p>
    <div class="section"><div class="grid g2">${(()=>{
      const twelve=SUBJECTS.filter(s=>s.cls===12), eleven=SUBJECTS.filter(s=>s.cls!==12);
      return twelve.map(subjCard).join("")
        + classBar(twelve.length?classLabel(12,twelve.length,"subjects"):"", eleven.length?classLabel(11,eleven.length,"subjects"):"")
        + eleven.map(subjCard).join("");
    })()}</div></div>
    <p class="tiny" style="margin-top:14px">Computer Science is in, Class 12: the five syllabus units written out with runnable standard C++ and practice, plus four chapters past the syllabus on modern C++, OOP in depth and data structures. English and Alternative English chapter lists are prepared and come after this.</p>
  </div>`;
}
/* ---------- computer science practical ---------- */
function practicalCard(s){
  if(s.id!=="xii-cs"||typeof PRACTICAL==="undefined") return "";
  const total=PRACTICAL.programs.length+PRACTICAL.sql_items.length;
  return `<div class="section"><a class="card recall-entry" href="#/subjects/${slugFor(s)}/practical" data-go="#/subjects/${slugFor(s)}/practical">
    <span class="re-icon">${icon("bolt")}</span>
    <span class="re-body"><b>Practical and viva</b><span class="tiny">${total} record items, the fifteen programs in both dialects, and ${PRACTICAL.viva.reduce((a,g)=>a+g.q.length,0)} viva questions with answers</span></span>
    <span class="re-go">${icon("chev")}</span></a></div>`;
}
function sqlTable(cols,rows){
  return `<div class="sqltable"><table><thead><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function pagePractical(sl,tab){
  const s=subjectBySlug(sl);
  if(!s||s.id!=="xii-cs"||typeof PRACTICAL==="undefined") return pageNotFound();
  const P=PRACTICAL;
  const totalMarks=P.marks.reduce((a,m)=>a+m[1],0);
  const vivaCount=P.viva.reduce((a,g)=>a+g.q.length,0);
  const tabs=[["record","Record"],["sql","SQL"],["programs","Programs"],["viva","Viva"]];
  if(!tabs.some(t=>t[0]===tab)) tab="record";

  const record=`
    <div class="tiles" style="margin-top:18px">
      ${P.marks.map(m=>`<div class="tile"><div class="n">${m[1]}</div><div class="l">${esc(m[0])}</div></div>`).join("")}
      <div class="tile"><div class="n">${totalMarks}</div><div class="l">Marks in all</div></div>
    </div>
    <div class="section"><div class="card">
      <p class="eyebrow">What the 30 marks are</p>
      <div class="prose" style="margin-top:8px">
        <p>Programming in C++ is 10 marks: one or two programs written and run in front of the examiner. SQL commands are 3 marks, usually three or four statements on the tables you already have. The project is 6, the practical file is 6, and the viva is 5. The board's practical window this year is ${esc(P.window)}.</p>
        <p>The file is 6 marks of the 30 and it is the easiest 6 to lose, because it is checked for thirty completed items, written up and signed. Your record is written by hand and it is yours; what is here is the rehearsal, not a replacement for it.</p>
      </div>
    </div></div>
    <div class="section"><div class="section-head"><h2>The thirty items</h2><span class="tiny">15 SQL, 15 programs</span></div>
      <div class="list">${P.sql_items.map(it=>`<a class="item rcrow" href="#/subjects/${sl}/practical/sql">
        <div class="body"><div class="t">SQL ${it.n}. ${esc(it.q.replace(/\.\s*\(Your sheet.*$/,""))}</div>
        <div class="s"><span class="chip">${it.kind==="select"?"SELECT":it.kind==="update"?"UPDATE":"ALTER"}</span></div></div>
        <span class="rcgo">${icon("chev")}</span></a>`).join("")}
        ${P.programs.map(pr=>`<a class="item rcrow" href="#/subjects/${sl}/practical/programs">
        <div class="body"><div class="t">Program ${pr.n}. ${esc(pr.short)}</div>
        <div class="s"><span class="chip">C++</span><span class="chip">Turbo and modern</span></div></div>
        <span class="rcgo">${icon("chev")}</span></a>`).join("")}
      </div>
    </div>
    <div class="section"><div class="card soft"><p class="eyebrow">What this page is not</p>
      <div class="prose" style="margin-top:8px">
        <p>It is not your record and it will not be accepted as one. The file you submit is hand-written, signed and yours. This is the rehearsal: the same thirty items, the same programs in the dialect you will run them, and the viva answers you can say out loud.</p>
      </div>
    </div></div>`;

  const sqlTab=`
    <div class="section"><div class="card"><p class="eyebrow">The three tables</p>
      <div class="codeblock"><div class="codehead"><span>create_tables.sql</span><span class="run">run in MySQL or Oracle</span></div><pre class="code"><code>${esc(P.sql_schema)}</code></pre></div>
      <p class="tiny" style="margin:10px 0 0">Your sheet's Employee table has no Job column, but two of its queries ask about jobs. The Job column here is the smallest change that makes those two answerable, and it is the one thing on this page that is not in your sheet exactly as written. If your teacher wants the attributes untouched, answer Q4 with the count of managers from Department and Q6 from Mngrno.</p>
      <div class="codeblock" style="margin-top:14px"><div class="codehead"><span>insert_rows.sql</span><span class="run">eight employees, five departments, five locations</span></div><pre class="code"><code>${esc(P.sql_inserts)}</code></pre></div>
      <p class="tiny" style="margin:10px 0 0">These rows are a worked example, not a copy of your file. They are chosen so that every one of the fifteen queries returns something worth looking at.</p>
    </div></div>
    ${P.sql_items.map(it=>`<div class="card" style="margin-top:14px">
      <p class="eyebrow">Q${it.n}</p>
      <p style="margin:6px 0 10px">${esc(it.q)}</p>
      <div class="codeblock"><div class="codehead"><span>MySQL</span></div><pre class="code"><code>${esc(it.sql)}</code></pre></div>
      ${it.kind==="select"?`<p class="tiny" style="margin:10px 0 4px">Expected output</p>${sqlTable(it.cols,it.rows)}`:""}
      ${it.kind==="update"?`<p class="tiny" style="margin:10px 0 4px">${it.affected} row changed. Checking it:</p>
        <div class="codeblock"><div class="codehead"><span>verify.sql</span></div><pre class="code"><code>${esc(it.verify)}</code></pre></div>${sqlTable(it.cols,it.rows)}`:""}
      ${it.kind==="alter"?`<p class="tiny" style="margin:10px 0 0">${esc(it.note)}</p>`:""}
    </div>`).join("")}`;

  const programsTab=`
    <div class="section"><div class="card soft"><div class="prose">
      <p><b>Read this first.</b> Your record is written in Turbo C++ style, because that is what your teacher sees: iostream.h, conio.h, void main, clrscr, getch. Every program below shows that version exactly as it belongs in your file, and beside it the same program in standard C++ that you can actually run: g++ in VS Code, no Turbo headers, nothing that needs DOS.</p>
      <p>The output quoted under each program is the real one from the record. In the input-driven programs a keyboard run echoes your typing as well, which is why your file shows the values inside the prompts and a terminal run does not.</p>
    </div></div>
    ${P.programs.map(p=>`<details class="card progcard" style="margin-top:12px">
      <summary><span class="pnum">${p.n}</span><span class="ptitle">${esc(p.short)}</span><span class="pchev">${icon("chev")}</span></summary>
      <p style="margin:10px 0 10px">${esc(p.task)}</p>
      <div class="codeblock"><div class="codehead"><span>record.cpp · Turbo C++, as your file has it</span></div><pre class="code"><code>${esc(p.turbo)}</code></pre></div>
      <div class="codeblock"><div class="codehead"><span>modern.cpp · standard C++</span><span class="run">g++ -std=c++17 modern.cpp -o modern && ./modern</span></div><pre class="code"><code>${esc(p.modern)}</code></pre></div>
      ${p.record_out?`<p class="tiny" style="margin:10px 0 4px">Output, as your record shows it</p><pre class="code"><code>${esc(p.record_out)}</code></pre>`:""}
    </details>`).join("")}`;

  const vivaTab=`
    <div class="section"><p class="tiny" style="margin:0 0 12px">These are the questions a lab examiner actually asks: what a primary key is, why a virtual destructor, what ios::app does. Answer in one or two sentences and stop; a long answer invites the next question.</p>
    ${P.viva.map(g=>`<div class="card" style="margin-top:14px">
      <p class="eyebrow">${esc(g.g)}</p>
      ${g.q.map(qa=>`<details class="qa"><summary>${esc(qa[0])}</summary><p>${esc(qa[1])}</p></details>`).join("")}
    </div>`).join("")}`;

  const body={record,sql:sqlTab,programs:programsTab,viva:vivaTab}[tab];
  return `${topbar()}<div class="page theme-${UI.toneFor(s.id)}">
    ${crumb([["Home","/"],["Subjects","/subjects"],[s.name,`/subjects/${sl}`],["Practical"]])}
    <p class="eyebrow">Computer Science · practical</p>
    <h1 style="margin:6px 0 8px">Practical and viva</h1>
    <p class="lede">The lab paper is 30 marks and it is marked on what you do in front of the examiner, not on what you can write. This is the rehearsal: the thirty record items, every program in both dialects, and the questions the viva actually asks.</p>
    <div class="tabband"><div class="tabs">${tabs.map(([k,l])=>`<a href="#/subjects/${sl}/practical/${k}" class="${tab===k?"on":""}">${l}</a>`).join("")}</div></div>
    ${body}
  </div>`;
}
function pageSubject(sl){
  const s=subjectBySlug(sl);
  if(!s) return pageNotFound();
  const st=subjStats(s);
  if(s.pending) return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Subjects","/subjects"],[s.name]])}
    <p class="eyebrow">Class ${s.cls}</p><h1 style="margin:6px 0 8px">${esc(s.name)}</h1>
    <div class="card" style="margin-top:16px"><p class="eyebrow">Chapter list pending</p>
    <p style="margin-top:8px">${esc(s.note||"Chapter list is being verified against the official syllabus.")}</p>
    <p class="tiny">I will not put chapter names here that I cannot point to in the AHSEC syllabus, because a wrong chapter list is worse than none.</p></div>
    <div class="section"><a class="btn ghost" href="#/subjects">Back to subjects</a></div></div>`;
  let lastGroup=null;
  const rowArr=s.chapters.map(c=>{
    const ghead=(c.group&&c.group!==lastGroup)?`<div class="ghead">${esc(c.group)}</div>`:"";
    if(c.group) lastGroup=c.group;
    if(c.skipped) return `<div class="item"><div class="body"><div class="t" style="color:var(--faint)">${c.n}. ${esc(c.name)}</div>
      <div class="s"><span class="chip">Skipped · zero marks</span></div></div></div>`;
    const done=chapterDone(c);
    return ghead+`<div class="item" data-go="#/subjects/${sl}/${c.id}">
      <div class="body">
        <div class="t"><a href="#/subjects/${sl}/${c.id}">${c.n}. ${esc(c.name)}</a></div>
        <div class="s">
          <span class="chip">${c.min?Math.round(c.min)+" min":"reading"}</span>
          ${c.author?`<span class="chip">${esc(c.author)}</span>`:""}
          ${c.topics?`<span class="chip">${topicProgress(c).mastered}/${c.topics.length} mastered</span>`:""}
          ${hasQuestions(c)?`<span class="chip">${(MCQ[c.id]||[]).length} MCQs</span>`:""}
          ${done?`<span class="chip ok">Closed</span>`:""}
          ${c.weak?`<span class="chip warn">Thin lecture</span>`:""}
        </div>
        ${c.topics?`<div class="tprog mini" style="display:none"></div>`:""}
      </div>
      ${c.topics?arc(topicProgress(c).pct):tickEl(c.id+":watch",ticked(c,"watch"),"Mark watched")}
    </div>`;
  });
  const clsOf=c=>(c.cls||s.cls)===12?12:11;
  const byClass={};
  for(const c of s.chapters){ (byClass[clsOf(c)]=byClass[clsOf(c)]||[]).push(c); }
  const twoClasses=!!(byClass[12]&&byClass[11]);
  const rows=rowArr.map((html,i)=>{
    const c=s.chapters[i], prev=s.chapters[i-1];
    const bar=(twoClasses&&clsOf(c)===11&&prev&&clsOf(prev)===12)
      ? classBar(classLabel(12,byClass[12].length,"chapters"),classLabel(11,byClass[11].length,"chapters"))
      : "";
    return bar+html;
  }).join("");
  return `${topbar()}<div class="page theme-${UI.toneFor(s.id)}">
    ${crumb([["Home","/"],["Subjects","/subjects"],[s.name]])}
    ${UI.hero({
      tone:UI.toneFor(s.id),
      eyebrow:`Class ${s.cls} · ${s.chapters.length} chapters · ${st.pct}% closed`,
      big:st.done, unit:`of ${st.total} chapters`,
      title:s.name,
      sub:subjectIntro(s),
      actions:`<a class="btn" href="#/subjects/${sl}/${(s.chapters.find(c=>!chapterDone(c))||s.chapters[0]).id}">${st.done?"Next chapter":"Start chapter 1"}</a>${s.chapters.some(c=>c.v)?`<a class="btn ghost" href="#/videos">Lectures</a>`:`<a class="btn ghost" href="#/subjects/${sl}/${(s.chapters.find(c=>!chapterDone(c))||s.chapters[0]).id}/practice">Practice instead</a>`}`,
      art:UI.artFor(s.id)
    })}
    <div class="tiles" style="margin-top:20px">
      <div class="tile"><div class="n">${st.done}/${st.total}</div><div class="l">Chapters closed</div></div>
      <div class="tile"><div class="n">${st.minsLeft?(st.minsLeft/60).toFixed(0)+"h":st.total}</div><div class="l">${st.minsLeft?"Lecture left":"Chapters"}</div></div>
      <div class="tile"><div class="n">${s.chapters.filter(c=>hasQuestions(c)).length}</div><div class="l">With practice</div></div>
      <div class="tile"><div class="n" style="font-size:17px">${s.teacher?teacherName(s.teacher):"—"}</div><div class="l">${s.teacher&&YT[s.teacher].channel?YT[s.teacher].channel:"Main teacher"}</div></div>
    </div>
    ${s.marks||s.units||s.books?`<div class="section"><div class="section-head"><h2>Paper and books</h2><span class="tiny">${s.marks?`${s.marks.theory} marks${s.marks.practical?" + "+s.marks.practical+" practical":""}${s.marks.duration?" · "+s.marks.duration:""}`:""}</span></div>
      <div class="card">
        ${(s.units||[]).map(u=>`<div class="urow"><div class="ucode">${esc(u.code)}</div><div class="ubody"><div class="uname">${esc(u.name)}${u.marks!=null?` <span class="umarks">${u.marks} marks</span>`:""}${u.periods?` <span class="tiny">${u.periods} periods</span>`:""}</div>${u.detail?`<div class="udetail">${esc(u.detail)}</div>`:""}</div></div>`).join("")}
        ${(s.books||[]).length?`<div class="urow" style="border-bottom:0;margin-top:4px;padding-top:12px"><div class="ucode">Books</div><div class="ubody">${s.books.map(b=>`<div class="udetail">${esc(b)}</div>`).join("")}</div></div>`:""}
        ${s.note?`<div class="callout" style="margin-top:14px">${esc(s.note)}</div>`:""}
        ${s.source?`<div class="tiny" style="margin-top:12px">Source: ${esc(s.source.pdf)}${s.source.session?" · "+esc(s.source.session):""}</div>`:""}
      </div></div>`:""}
    ${practicalCard(s)}
    <div class="section"><div class="section-head"><h2>Chapters</h2><span class="tiny">Tap a chapter to open it</span></div>
      <div class="list">${rows}</div></div>
  </div>`;
}
function teacherName(k){ return (YT[k]&&YT[k].name)||"—"; }
function subjectIntro(s){
  const map={
    "xii-phy":"Fifteen chapters listed, fourteen with lectures, all numerical. Electrostatics, current and optics carry the most marks in the board paper; modern physics is quick to revise and quick to score.",
    "xii-chem":"Ten chapters. Physical chemistry is numerical and predictable, inorganic is memory, organic is mechanism and named reactions. Solutions and Electrochemistry give the easiest full marks.",
    "xii-math":"Thirteen chapters, revised for 2026-27. Calculus and algebra carry the paper; keep Integrals and Determinants in constant rotation.",
    "xi-phy":"The base for Class 12. Mechanics and thermodynamics do most of the work in CEE.",
    "xi-chem":"Nine units as AHSEC lists them. Mole concept, equilibrium and bonding are the ones Class 12 stands on.",
    "xi-math":"Sets through probability. Limits and derivatives here are the doorway to the whole Class 12 calculus paper.",
    "xii-eng":"Fourteen text pieces across Flamingo and Vistas, on the board's 2026-27 pattern: reading 10, writing 25, grammar 20, literature 45. Flamingo here is the ASSEB edition, so it carries Memoirs of Chota Sahib.",
    "xi-eng":"Ten text pieces across Hornbill and Snapshots, with reading, writing, grammar and literature sections. The base for the Class 12 paper.",
    "xii-ait":"Eleven pieces on the Alternative English list. Fewer texts than English, so each one carries more marks; poetry and the novel do most of the work.",
    "xi-ait":"Twelve pieces on the Alternative English list for Class 11, split across the two prescribed books.",
    "xii-cs":"Five theory units and a 30-mark practical: C++, data structures, SQL, Boolean algebra and networking, all written here with runnable standard C++ rather than Turbo. Chapters 6 to 9 go past the syllabus into modern C++, OOP in depth and data structures, for the B.Tech you are aiming at. The board's 2022 syllabus is the one in force, because the 2026-27 index does not list this subject.",
    "xi-cs":"Four theory units plus the practical: computer fundamentals, programming in C++, data structures and Boolean logic."
  };
  return map[s.id]||"Chapters follow the AHSEC syllabus for this subject.";
}

/* ---------- chapter page ---------- */
function pageChapter(sl,id,tab){
  const s=subjectBySlug(sl); const c=s&&s.chapters.find(x=>x.id===id);
  if(!s||!c) return pageNotFound();
  S.last={id:c.id,t:Date.now()}; store(LS,JSON.stringify(S));
  const tabs=[["overview","Overview"],["learn","Learn"],["watch","Watch"],["practice","Practice"],["revision","Revision"],["progress","Progress"]];
  const body={overview:tabOverview,learn:tabLearn,watch:tabWatch,practice:tabPractice,revision:tabRevision,progress:tabProgress}[tab]||tabOverview;
  return `${topbar()}<div class="page theme-${UI.toneFor(s.id)}">
    ${crumb([["Home","/"],["Subjects","/subjects"],[s.name,`/subjects/${sl}`],[c.name]])}
    ${UI.hero({
      tone:UI.toneFor(s.id),
      eyebrow:`Class ${s.cls} · Chapter ${c.n}${c.min?" · "+Math.round(c.min)+" min lecture":""}`,
      big:c.n, unit:"",
      title:c.name, serifTitle:true,
      sub:heroSummary(c,s),
      actions:`${c.v?`<a class="btn" href="#/subjects/${sl}/${c.id}/watch">Watch lecture</a>`:`<a class="btn" href="#/subjects/${sl}/${c.id}/learn">Read notes</a>`}${hasQuestions(c)?`<a class="btn ghost" href="#/subjects/${sl}/${c.id}/practice">Practice</a>`:""}`,
      art:UI.artFor(s.id)
    })}
    <div class="tabband"><div class="tabs">${tabs.map(([k,l])=>`<a href="#/subjects/${sl}/${c.id}/${k}" class="${tab===k?"on":""}">${l}</a>`).join("")}</div></div>
    ${body(c,s)}
  </div>`;
}
function pageNotFound(){
  return `${topbar()}<div class="page"><h1>Page not found</h1><p class="lede">That link does not match a chapter. Start from <a href="#/subjects" style="color:var(--accent)">Subjects</a>.</p></div>`;
}
function tabOverview(c,s){
  const notes=NOTES[c.id];
  const objectives=notes&&notes.objectives?notes.objectives:[];
  return `<div class="grid g2">
    <div class="card">
      <p class="eyebrow">What this chapter is</p>
      <p style="margin-top:8px">${esc(chapterSummary(c,s))}</p>
      ${c.note?`<div class="prose"><div class="callout">${esc(c.note)}</div></div>`:""}
    </div>
    <div class="card tonecard">
      <p class="eyebrow">Status</p>
      <div class="row" style="margin-top:10px;gap:18px">
        <div><div class="tiny">${c.v?"Lecture":(c.topics?"Topics":"Lecture")}</div><b>${ticked(c,"watch")?(c.v?"Watched":"Mastered"):"Not yet"}</b></div>
        <div><div class="tiny">Practice</div><b>${ticked(c,"quiz")?"Done":"Not yet"}</b></div>
        <div><div class="tiny">Numericals</div><b>${ticked(c,"num")?"Done":"Not yet"}</b></div>
      </div>
      <div style="margin-top:14px" class="row">
        ${c.v?`<a class="btn sm" href="#/subjects/${slugFor(s)}/${c.id}/watch">Watch lecture</a>`:""}
        ${hasQuestions(c)?`<a class="btn ghost sm" href="#/subjects/${slugFor(s)}/${c.id}/practice">Practice</a>`:""}
      </div>
    </div>
  </div>
  ${(()=>{const cc=allCards().filter(x=>x.chap===c.id); if(!cc.length) return "";
    const started=cc.filter(x=>cardRec(x.id)).length;
    return `<div class="section"><div class="section-head"><h2>Recall</h2><span class="tiny">${cc.length} cards</span></div>
    <div class="card"><p class="eyebrow">This chapter's formulas</p>
      <p style="margin-top:8px">${cc.length} cards from ${esc(c.name)}. ${started?started+" started so far.":"None started yet."} They also join the main Recall pool.</p>
      <a class="btn sm" style="margin-top:12px" href="#/recall/${c.id}">Run these cards</a></div></div>`;})()}
  ${c.topics?`<div class="section"><div class="section-head"><h2>Topics</h2><span class="tiny">${topicCount(c)}</span></div>
    <div class="card soft" style="margin-bottom:12px">
      <div class="tprog"><span class="tiny">Chapter progress</span><div class="bar"><i style="width:${topicProgress(c).pct}%"></i></div><span class="pc">${topicProgress(c).pct}%</span></div>
      <p class="tiny" style="margin:6px 0 0">${topicProgress(c).mastered} of ${topicProgress(c).total} topics mastered. Tap a topic's state to move it along.</p>
    </div>
    <div class="list">${c.topics.map((t,i)=>`<div class="item trow">
      <div class="body"><div class="t">${i+1}. ${esc(t)}</div></div>
      ${tstatEl(c,i)}
    </div>`).join("")}</div></div>`:""}
  ${objectives.length?`<div class="section"><div class="section-head"><h2>What you should be able to do</h2></div>
    <div class="card"><div class="prose"><ul>${objectives.map(o=>`<li>${esc(o)}</li>`).join("")}</ul></div></div></div>`:""}`;
}
function heroSummary(c,s){
  const written=window.SUMMARIES&&SUMMARIES[c.id];
  if(written) return written;
  return clip(chapterSummary(c,s).split(". ")[0]||"",140);
}
function chapterSummary(c,s){
  const n=NOTES[c.id];
  if(n&&n.intro) return n.intro;
  if(s.notesLater) return `${c.name} is chapter ${c.n} of Class ${s.cls} ${s.name}${c.author?", by "+c.author:""}. The text itself is the work: read it, then answer the board's question types on it. Topic notes for this subject come after the physics, chemistry and maths run, so nothing is invented here in the meantime.`;
  return `${c.name} is chapter ${c.n} of Class ${s.cls} ${s.name}, ${c.min?Math.round(c.min)+" minutes of lecture":"with no free lecture"}. Notes for this chapter are being written; the lecture, the question set and the topic checklist are ready below.`;
}
/* ---------- notebook ----------
   Free notes he writes himself, one page per chapter. Plain text, saved as he
   types, listed on one page so anything he wrote can be found again. */
function noteOf(id){ return (S.notes&&S.notes[id])||""; }
function noteCard(c){
  return `<div class="card" style="margin-top:16px">
    <div class="section-head" style="margin-bottom:6px"><p class="eyebrow" style="margin:0">Notebook</p><span class="tiny" id="noteState">${noteOf(c.id)?"saved":"empty"}</span></div>
    <textarea class="note" data-note="${c.id}" rows="6" placeholder="Anything you want to keep about this chapter: a step you keep missing, a doubt to ask, the page number in the book.">${esc(noteOf(c.id))}</textarea>
  </div>`;
}
/* ---------- mistakes ----------
   Every wrong answer already lands in S.errors with the question, what he chose
   and the right answer. This page is the notebook over that record. */
function mistakeList(){
  const seen=new Set(), out=[];
  for(const e of (S.errors||[]).slice().reverse()){
    const k=e.chap+"|"+e.q; if(seen.has(k)) continue; seen.add(k); out.push(e);
  }
  return out;
}
function mistakeText(e,which){
  const v=e[which];
  if(e.kind==="num") return v==null?"no answer":String(v);
  const row=(MCQ[e.chap]||[]).find(r=>r[0]===e.q);
  if(!row||v==null) return v==null?"no answer":String(v);
  const opt=row[1+v];
  return opt?String(opt):String(v);
}
function emptyBlock(kicker,text,action){
  return `<div class="card emptyblock"><img class="char-empty" alt="" width="118" height="102" loading="lazy" decoding="async" src="img/empty-d1x.png" srcset="img/empty-d1x.png 1x, img/empty-d2x.png 2x"><div><p class="eyebrow">${esc(kicker)}</p><p style="margin-top:8px">${esc(text)}</p>${action?`<div style="margin-top:12px">${action}</div>`:""}</div></div>`;
}
function pageMistakes(){
  const list=mistakeList();
  const byChap={};
  for(const e of list){ (byChap[e.chap]=byChap[e.chap]||[]).push(e); }
  const ids=Object.keys(byChap);
  return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Mistakes"]])}
    <div class="section-head"><h1 style="margin:0">Mistakes</h1><span class="tiny">${list.length} to revisit</span></div>
    <p class="lede" style="margin-top:6px">Every question you got wrong in Practice or a mock, with what you chose and what was right. Clearing one means you can do it now.</p>
    ${ids.length?ids.map(id=>{ const c=chapterById(id); const rows=byChap[id];
      return `<div class="section"><div class="section-head"><h2 style="font-size:16px">${esc(c?c.name:"Unknown chapter")}</h2>
        <span class="tiny">${c?esc(c.sub.name):""} · ${rows.length}</span></div>
        <div class="list">${rows.map(e=>`<div class="item trow">
          <div class="body">
            <div class="t">${esc(e.q)}</div>
            <div class="s" style="margin-top:6px">
              <span class="chip warn">You: ${esc(mistakeText(e,"chose"))}</span>
              <span class="chip ok">Right: ${esc(mistakeText(e,"right"))}</span>
            </div>
            ${e.why?`<p class="tiny" style="margin:8px 0 0">${esc(e.why)}</p>`:""}
          </div>
          <button class="btn ghost sm" data-clearmistake="${esc(id)}|${esc(e.q)}">Clear</button>
        </div>`).join("")}</div></div>`;
    }).join(""):emptyBlock("Nothing here","Wrong answers from Practice and from numericals collect here automatically. An empty page means nothing is outstanding.",`<a class="btn ghost sm" href="#/practice">Go to Practice</a>`)}
  </div>`;
}
/* ---------- search ----------
   One box over what the app actually holds: chapters, topics, formulas and the
   notes he wrote. Nothing is indexed that the app cannot open. */
function searchAll(q){
  const term=(q||"").trim().toLowerCase();
  if(term.length<2) return null;
  const hits={chapters:[],topics:[],formulas:[],notes:[]};
  for(const c of allChapters()){
    if(c.name.toLowerCase().includes(term)) hits.chapters.push(c);
    (c.topics||[]).forEach((t,i)=>{ if(String(t).toLowerCase().includes(term)) hits.topics.push({c,t,i}); });
  }
  const F=window.FORMULAS||{};
  for(const id of Object.keys(F)){
    const c=chapterById(id); if(!c) continue;
    F[id].forEach((f,i)=>{ if((f.n+" "+f.t).toLowerCase().includes(term)) hits.formulas.push({c,f,i}); });
  }
  for(const id of Object.keys(S.notes||{})){
    const c=chapterById(id); if(c&&String(S.notes[id]).toLowerCase().includes(term)) hits.notes.push({c,text:S.notes[id]});
  }
  return hits;
}
function searchHTML(q){
  const h=searchAll(q);
  if(!h) return `<p class="tiny" style="margin-top:16px">Type at least two letters.</p>`;
  const total=h.chapters.length+h.topics.length+h.formulas.length+h.notes.length;
  if(!total) return `<div class="card" style="margin-top:16px"><p class="eyebrow">Nothing found</p><p style="margin-top:8px">No chapter, topic, formula or note matches "${esc(q)}".</p></div>`;
  const sec=(title,rows)=>rows.length?`<div class="section"><div class="section-head"><h2 style="font-size:16px">${title}</h2><span class="tiny">${rows.length}</span></div><div class="list">${rows.join("")}</div></div>`:"";
  return sec("Chapters",h.chapters.map(c=>`<div class="item" data-go="#/subjects/${slugFor(c.sub)}/${c.id}"><div class="body"><div class="t"><a href="#/subjects/${slugFor(c.sub)}/${c.id}">${esc(c.name)}</a></div><div class="s"><span class="chip">${esc(c.sub.name)}</span><span class="chip">Chapter ${c.n}</span></div></div></div>`))
   + sec("Topics",h.topics.map(x=>`<div class="item" data-go="#/subjects/${slugFor(x.c.sub)}/${x.c.id}"><div class="body"><div class="t"><a href="#/subjects/${slugFor(x.c.sub)}/${x.c.id}">${esc(x.t)}</a></div><div class="s"><span class="chip">${esc(x.c.name)}</span></div></div></div>`))
   + sec("Formulas",h.formulas.map(x=>`<div class="item" data-go="#/subjects/${slugFor(x.c.sub)}/${x.c.id}/revision"><div class="body"><div class="t"><a href="#/subjects/${slugFor(x.c.sub)}/${x.c.id}/revision">${esc(x.f.n)}</a></div><div class="s"><span class="chip">${esc(x.c.name)}</span></div></div></div>`))
   + sec("Your notes",h.notes.map(x=>`<div class="item" data-go="#/subjects/${slugFor(x.c.sub)}/${x.c.id}/learn"><div class="body"><div class="t"><a href="#/subjects/${slugFor(x.c.sub)}/${x.c.id}/learn">${esc(x.c.name)}</a></div><p class="tiny" style="margin:6px 0 0">${esc(String(x.text).slice(0,160))}</p></div></div>`));
}
function pageSearch(){
  return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Search"]])}
    <h1 style="margin:0 0 12px">Search</h1>
    <input class="input" id="searchBox" placeholder="Chapter, topic, formula or your own note" autocomplete="off">
    <div id="searchOut">${searchHTML(searchQ)}</div>
  </div>`;
}
function pageNotebook(){
  const ids=Object.keys(S.notes||{}).filter(id=>noteOf(id).trim()&&chapterById(id));
  return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Notebook"]])}
    <div class="section-head"><h1 style="margin:0">Notebook</h1><span class="tiny">${ids.length} chapter${ids.length===1?"":"s"} with notes</span></div>
    ${ids.length?ids.map(id=>{const c=chapterById(id);return `<div class="card" style="margin-top:14px">
      <div class="section-head" style="margin-bottom:8px"><a href="#/subjects/${slugFor(c.sub)}/${c.id}/learn" style="font-weight:600">${esc(c.name)}</a><span class="tiny">${esc(c.sub.name)}</span></div>
      <p class="tiny" style="white-space:pre-wrap;margin:0">${esc(noteOf(id))}</p></div>`;}).join("")
      :emptyBlock("Nothing written yet","Every chapter's Learn tab has a notebook box at the bottom. Whatever you write there collects on this page.",`<a class="btn ghost sm" href="#/subjects">Open a chapter</a>`)}
  </div>`;
}
function tabLearn(c,s){
  const n=NOTES[c.id];
  if(!n) return `<div class="card"><p class="eyebrow">Notes</p>
    <p style="margin-top:8px">Topic notes for this chapter are not written yet. They are being written chapter by chapter, starting with Class 12 physics, chemistry and maths, and I would rather leave this empty than fill it with padding.</p>
    <p class="tiny">What is ready now: ${c.topics?c.topics.length+" topics to tick":""}${c.v?", the lecture":""}${hasQuestions(c)?", and "+(MCQ[c.id]||[]).length+" questions":""}.</p>
    <div class="row" style="margin-top:14px"><a class="btn ghost sm" href="#/subjects/${slugFor(s)}/${c.id}/watch">Go to the lecture</a>
    <a class="btn ghost sm" href="#/subjects/${slugFor(s)}/${c.id}/practice">Practice instead</a></div></div>
    ${noteCard(c)}`;
  return `<article class="card prose">
    ${n.intro?`<p>${esc(n.intro)}</p>`:""}
    ${n.sections.map(sec=>`
      <h3>${esc(sec.h)}</h3>
      ${(sec.p||[]).map(t=>`<p>${esc(t)}</p>`).join("")}
      ${(sec.list||[]).length?`<ul>${sec.list.map(li=>`<li>${esc(li)}</li>`).join("")}</ul>`:""}
      ${(sec.deriv||[]).length?`<div class="deriv"><p class="eyebrow">Derivation</p>${sec.deriv.map((d,i)=>typeof d==="string"
        ? `<div class="dline"><span class="dn">${i+1}</span><span>${esc(d)}</span></div>`
        : `<div class="dstep"><span class="dn">${i+1}</span><div class="dbody"><div class="dmath" data-texd="${esc(d.m)}"></div>${d.w?`<p class="dwhy">${esc(d.w)}</p>`:""}</div></div>`).join("")}</div>`:""}
      ${(sec.rxn||[]).length?`<div class="rxnblock">${sec.rxn.map(r=>`<div class="formula">${esc(r)}</div>`).join("")}</div>`:""}
      ${(sec.f||[]).length?sec.f.map(x=>`<div class="formula">${esc(x)}</div>`).join(""):""}
      ${(sec.code||[]).length?sec.code.map(cb=>typeof cb==="string"
        ? `<pre class="code"><code>${esc(cb)}</code></pre>`
        : `<div class="codeblock">${cb.t?`<div class="codehead"><span>${esc(cb.t)}</span>${cb.r?`<span class="run">${esc(cb.r)}</span>`:""}</div>`:""}<pre class="code"><code>${esc(cb.c||"")}</code></pre></div>`).join(""):""}
      ${sec.ex?`<div class="example"><p class="eyebrow">Worked example</p><p class="exq">${esc(sec.ex.q)}</p>
        <ol class="exsteps">${(sec.ex.steps||[]).map(st=>`<li>${esc(st)}</li>`).join("")}</ol>
        <p class="exans">Answer: ${esc(sec.ex.ans)}</p></div>`:""}
      ${sec.note?`<div class="callout">${esc(sec.note)}</div>`:""}
    `).join("")}
    <div class="row" style="margin-top:18px">
      ${c.v?`<a class="btn" href="#/subjects/${slugFor(s)}/${c.id}/watch">Watch this chapter</a>`:""}
      ${hasQuestions(c)?`<a class="btn ghost" href="#/subjects/${slugFor(s)}/${c.id}/practice">Test yourself</a>`:""}
    </div>
    ${noteCard(c)}
  </article>`;
}
function ytId(u){ const m=String(u||"").match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/); return m?m[1]:null; }
function tabWatch(c,s){
  const vid=ytId(c.v), alt=c.alt&&ytId(c.alt.v);
  const teacher=s.teacher?YT[s.teacher]:null;
  return `${vid?`<div class="card" style="padding:0;overflow:hidden">
      <div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?rel=0" title="${esc(c.name)} lecture" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
      <div style="padding:16px 18px">
        <div class="between"><div><b>${esc(c.name)}</b><div class="tiny">${teacher?esc(teacher.name)+" · ":""}${c.min?Math.round(c.min)+" min":""}</div></div>
          <button class="btn sm ${ticked(c,"watch")?"soft":"ghost"}" data-chapwatch="${c.id}">${ticked(c,"watch")?"Watched":"Mark watched"}</button></div>
        <p class="tiny" style="margin-top:10px">Marking watched is yours to do. The app cannot know you watched it.</p>
      </div>
    </div>`:`<div class="card"><p class="eyebrow">No lecture</p><p style="margin-top:8px">${esc(c.note||s.videoNote||"No free lecture exists for this chapter.")}</p></div>`}
    ${alt?`<div class="section"><div class="section-head"><h2>Also useful</h2></div>
      <div class="list"><div class="vid"><div class="thumb">${icon("play")}</div>
        <div class="body"><div class="t">${esc(c.alt.label||"Alternate lecture")}</div><div class="s"><span class="chip">${Math.round(c.alt.min)} min</span></div></div>
        <a class="btn ghost sm" href="${esc(c.alt.v)}" target="_blank" rel="noopener">Open</a></div></div></div>`:""}
    ${c.topics?`<div class="section"><div class="section-head"><h2>After watching</h2></div>
      <div class="card soft"><p class="tiny" style="margin:0">Tick the topics you actually understood, then go to Practice. Ticking a topic is what moves the chapter forward.</p></div></div>`:""}`;
}
function tabPractice(c,s){
  const mcq=(MCQ[c.id]||[]).length, num=NUM.filter(n=>n.chap===c.id).length;
  const st=S.stats[c.id]||{r:0,w:0};
  if(!mcq&&!num) return `<div class="card"><p class="eyebrow">Practice</p><p style="margin-top:8px">No questions for this chapter yet.</p></div>`;
  return `<div class="tiles" style="margin-bottom:16px">
      <div class="tile"><div class="n">${mcq}</div><div class="l">MCQs</div></div>
      <div class="tile"><div class="n">${num}</div><div class="l">Numericals</div></div>
      <div class="tile"><div class="n">${st.r+st.w}</div><div class="l">Attempted</div></div>
      <div class="tile"><div class="n">${st.r+st.w?Math.round(st.r/(st.r+st.w)*100)+"%":"—"}</div><div class="l">Accuracy</div></div>
    </div>
    <div class="card"><div class="row" style="gap:10px;flex-wrap:wrap">
      ${mcq?`<button class="btn" data-quiz="${c.id}">Start MCQ set</button>`:""}
      ${num?`<button class="btn ghost" data-num="${c.id}">Solve a numerical</button>`:""}
      <a class="btn ghost" href="#/mocks">Timed paper</a>
    </div></div>`;
}
function tabRevision(c,s){
  const n=NOTES[c.id];
  const tex=window.FORMULAS&&FORMULAS[c.id];
  const formulas=n&&n.formulas?n.formulas:[];
  const sheet=tex&&tex.length
    ? tex.map(f=>`<div class="fitem"><div class="dmath" data-texd="${esc(f.t)}"></div><p class="fnote">${esc(f.n)}</p></div>`).join("")
    : formulas.length
      ? formulas.map(f=>`<div class="formula">${esc(f)}</div>`).join("")
      : `<p class="tiny" style="margin-top:8px">Formula sheet for this chapter is not written yet.</p>`;
  return `<div class="grid g2">
    <div class="card"><p class="eyebrow">Formula sheet${tex&&tex.length?` · ${tex.length} formulas`:""}</p>
      ${sheet}
    </div>
    <div class="card soft"><p class="eyebrow">Revision checklist</p>
      ${window.FORMULAS&&FORMULAS[c.id]?`<a class="btn ghost sm" style="margin:10px 0 4px" href="#/recall">Practise these as flashcards</a>`:""}
      <div style="margin-top:10px">${c.topics?c.topics.map((t,i)=>`<div class="row" style="padding:8px 0;gap:10px;align-items:flex-start">
        <span class="muted" style="font-size:13.5px;flex:1">${esc(t)}</span>${tstatEl(c,i)}</div>`).join(""):`<p class="tiny">No topic list for this chapter.</p>`}</div>
    </div>
  </div>
  <div class="section"><div class="section-head"><h2>Bookmarks</h2></div>
    <div class="card"><button class="btn ghost sm" data-bookmark="${c.id}">${S.bookmarks[c.id]?"Remove bookmark":"Bookmark this chapter"}</button></div></div>`;
}
/* ---------- recall: formula flashcards with spaced repetition ----------
   Cards are built from the authored formula library: the caption on the front,
   the formula on the back. Scheduling is a small SM-2: a card you miss comes
   back in ten minutes, a card you know moves out 1, 3, then interval x ease. */
function formulaFront(f,c){
  const n=(f.n||"").trim();
  if(!n) return "State the relation";
  if(n.toLowerCase()===c.name.toLowerCase()) return "Write the standard equation for "+n.toLowerCase();
  return n;
}
const NUMINST={};
function numInstance(n,id){
  if(!NUMINST[id]){
    try{ NUMINST[id]=n.make(); }catch(e){ NUMINST[id]=null; }
  }
  return NUMINST[id];
}
let CARDS_CACHE=null, CARDS_KEY="";
function allCards(){
  /* Rebuilt only when the underlying libraries change: this used to be called
     once per chapter inside the recall picker, which meant rebuilding 772
     cards about sixty times on every render. */
  const key=String((window.FORMULAS?Object.keys(FORMULAS).length:0)+":"+(typeof DEFS!=="undefined"?Object.keys(DEFS).length:0)+":"+(typeof NUM!=="undefined"?NUM.length:0));
  if(CARDS_CACHE&&CARDS_KEY===key) return CARDS_CACHE;
  const out=[];
  const F=window.FORMULAS||{};
  for(const id of Object.keys(F)){
    const c=chapterById(id); if(!c) continue;
    F[id].forEach((f,i)=>out.push({id:id+":"+i,chap:id,name:c.name,type:"formula",
      front:formulaFront(f,c),back:f.t,tex:true}));
  }
  const D=(typeof DEFS!=="undefined")?DEFS:{};
  for(const id of Object.keys(D)){
    const c=chapterById(id); if(!c) continue;
    D[id].forEach(([term,def],i)=>out.push({id:id+":def"+i,chap:id,name:c.name,type:"def",
      front:term,back:def,tex:false}));
  }
  const NLIST=(typeof NUM!=="undefined")?NUM:[];
  NLIST.forEach((n,i)=>{
    const c=n.chap?chapterById(n.chap):null; if(!c) return;
    out.push({id:c.id+":num"+i,chap:c.id,name:c.name,type:"num",front:n.title,back:"",num:n});
  });
  CARDS_CACHE=out; CARDS_KEY=key;
  return out;
}
/* One pass over the cards gives every count the picker shows. */
function cardCounts(){
  const byChap={}, bySub={};
  for(const card of allCards()) byChap[card.chap]=(byChap[card.chap]||0)+1;
  for(const s of SUBJECTS){
    let n=0;
    for(const c of s.chapters) n+=byChap[c.id]||0;
    bySub[s.id]=n;
  }
  return {byChap,bySub};
}
function cardRec(id){ S.cards=S.cards||{}; return S.cards[id]||null; }
function dueCards(limit){
  const now=Date.now(); const due=[], fresh=[];
  for(const card of allCards()){
    const r=cardRec(card.id);
    if(!r) fresh.push(card);
    else if(r.due<=now) due.push(card);
  }
  due.sort((a,b)=>cardRec(a.id).due-cardRec(b.id).due);
  return {due,fresh,total:due.length+fresh.length};
}
function gradeCard(card,g){
  S.cards=S.cards||{};
  const r=S.cards[card.id]||{ease:2.5,ivl:0,reps:0,due:Date.now()};
  if(g==="again"){ r.reps=0; r.ivl=0; r.ease=Math.max(1.3,r.ease-0.2); r.due=Date.now()+10*60*1000; }
  else {
    r.reps=(r.reps||0)+1;
    if(g==="easy") r.ease=Math.min(3.2,r.ease+0.15);
    if(r.reps===1) r.ivl=1;
    else if(r.reps===2) r.ivl=3;
    else r.ivl=Math.max(1,Math.round((r.ivl||3)*r.ease*(g==="easy"?1.3:1)));
    r.due=Date.now()+r.ivl*24*60*60*1000;
  }
  r.last=Date.now();
  S.cards[card.id]=r;
  save();
}
let searchQ="";
/* ---------- recall: pick a scope, then work through it ----------
   Cards are no longer dealt by what is due. He picks a subject, a chapter and a
   topic, gets that whole slice shuffled, and every card stays in the session:
   grading records the result and moves the schedule, and the arrows still walk
   back to a card he marked easy. */
const RC_STOP=new Set("the and of in a an to for with on its is by from or as at into that this their it what why how".split(" "));
function rcWords(t){ return String(t||"").toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&!RC_STOP.has(w)); }
function rcCardText(card){ return (String(card.front||"")+" "+String(card.back||"")).toLowerCase(); }
/* A card is filed under the topic whose words it hits most, and it needs at
   least two of them, so one shared word does not claim it. */
/* Matching is by stem, so "resistivity" finds "resistive" and "currents" finds
   "current". A card needs one solid hit on a word of five letters or more, or
   two shorter ones, before it is filed under a topic. */
const RC_IRREG={matrices:"matrix",vertices:"vertex",indices:"index",axes:"axis",series:"series",nuclei:"nucleus",formulae:"formula"};
function rcStem(w){
  if(RC_IRREG[w]) return RC_IRREG[w];
  return w.replace(/(ies)$/,"y").replace(/(ing|ed|ive|ity|ies|al|ly|es|s)$/,"");
}
function rcTopicOf(card,topics){
  if(!topics||!topics.length) return -1;
  const have=new Set(rcCardText(card).split(/[^a-z0-9]+/).filter(Boolean).map(rcStem));
  const stems=topics.map(t=>rcWords(t).map(w=>({w,s:rcStem(w)})));
  /* A word that names two topics does not tell them apart, so it is not used. */
  const df={};
  stems.forEach(list=>new Set(list.map(x=>x.s)).forEach(st=>{ df[st]=(df[st]||0)+1; }));
  let best=-1,bestScore=0;
  stems.forEach((list,i)=>{
    let score=0,longest=0;
    for(const {w,s} of list){ if(df[s]===1&&have.has(s)){ score+=w.length; if(w.length>longest) longest=w.length; } }
    /* A short word like "cell" or "types" is not enough to claim a card: it
       takes one word of six letters or more, so the topic actually names it. */
    if(longest<6||score<6) return;
    if(score>bestScore){ bestScore=score; best=i; }
  });
  return best;
}
function shuffleCards(a){
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
/* A topic only earns a place in the picker if it holds enough cards to be worth
   a session; anything thinner goes into Rest of chapter rather than showing a
   stub with two cards behind it. */
function rcBuckets(chap){
  const c=chapterById(chap); if(!c) return null;
  const cards=allCards().filter(x=>x.chap===chap);
  const topics=c.topics||[];
  const groups=topics.map((t,i)=>({i,label:t,cards:[]}));
  const rest=[];
  for(const card of cards){
    const ti=rcTopicOf(card,topics);
    if(ti>=0) groups[ti].cards.push(card); else rest.push(card);
  }
  const floor=Math.max(3,Math.ceil(cards.length*0.12));
  const kept=[];
  for(const g of groups){ if(g.cards.length>=floor) kept.push(g); else rest.push(...g.cards); }
  return {chap,all:cards,topics:kept,rest,floor};
}
/* A session should not open with nine formula cards in a row: mix the three
   kinds so a deck alternates definition, numerical, formula. */
function interleaveCards(list){
  const order=["def","num","formula"], b={}, rest=[];
  order.forEach(t=>b[t]=[]);
  for(const c of list){ if(b[c.type]) b[c.type].push(c); else rest.push(c); }
  const out=[]; let more=true;
  while(more){
    more=false;
    for(const t of order){ if(b[t].length){ out.push(b[t].shift()); more=true; } }
  }
  return out.concat(rest);
}
let RS={scope:"",deck:[],i:0,shown:false,graded:{},finish:false};
function rcScopeOf(chap,topic){ return chap+"|"+(topic===undefined?"":topic); }
function rcStart(chap,topic){
  const b=rcBuckets(chap);
  if(!b) return;
  const cards = (topic==="all"||topic===undefined) ? b.all.slice()
    : topic==="rest" ? b.rest.slice()
    : (b.topics.find(g=>g.i===+topic)||{cards:[]}).cards.slice();
  if(!cards.length){ toast("No cards under that one"); return; }
  RS={scope:rcScopeOf(chap,topic),deck:interleaveCards(shuffleCards(cards)),i:0,shown:false,graded:{},finish:false};
  render();
}
function rcBody(card,r,shown){
  if(card.type==="num"){
    const inst=numInstance(card.num,card.id);
    if(!inst) return {front:"This numerical could not be built.",back:""};
    return {front:inst.q,back:`<div class="rcans"><b>${fmt(inst.ans,inst.dp)} ${esc(inst.unit||"")}</b>
      <ol class="rcsteps">${(inst.steps||[]).map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>`};
  }
  if(card.type==="def") return {front:"Define: "+card.front,back:`<p class="rcdef">${esc(card.back)}</p>`};
  return {front:card.front,back:`<div class="dmath" data-texd="${esc(card.back)}" style="font-size:16px"></div>`};
}
function rcSubjects(){
  const {bySub}=cardCounts();
  return SUBJECTS.map(s=>({s,n:bySub[s.id]||0,chapters:s.chapters.length})).filter(x=>x.n>0);
}
function subjectOfChapter(chap){
  for(const s of SUBJECTS) for(const c of s.chapters) if(c.id===chap) return s;
  return null;
}
function pageRecall(a,b){
  const chapDirect=a&&chapterById(a)?a:null;
  if(chapDirect) return rcTopicPicker(chapDirect);
  if(a&&b&&chapterById(b)) return rcTopicPicker(b);
  if(a&&subjectBySlug(a)) return rcChapterPicker(subjectBySlug(a));
  return rcSubjectPicker();
}
function rcHead(trail,title,lede){
  return `${topbar()}<div class="page rcpage">
    ${crumb(trail)}
    <div class="section-head"><h1 style="margin:0">Recall</h1></div>
    <p class="lede" style="margin-top:6px">${lede}</p>`;
}
function rcSubjectPicker(){
  const subs=rcSubjects();
  const total=allCards().length;
  return `${rcHead([["Home","/"],["Recall"]],"Recall",
    `${total} cards: formulas, definitions and numericals. Choose a subject, then a chapter, then a topic, and only that slice is asked.`)}
    <div class="section"><div class="list">${subs.map(({s,n,chapters})=>`
      <a class="item rcrow" href="#/recall/${slugFor(s)}">
        <div class="body"><div class="t">${esc(s.name)} <span class="tiny">Class ${s.cls}</span></div>
          <div class="s"><span class="chip">${chapters} chapters</span><span class="chip">${n} cards</span></div></div>
        <span class="rcgo">${icon("chev")}</span></a>`).join("")}</div></div>
  </div>`;
}
function rcChapterPicker(s){
  return `${rcHead([["Home","/"],["Recall","/recall"],[s.name]],"",
    `${esc(s.name)}, Class ${s.cls}. Each chapter shows how many cards are behind it.`)}
    <div class="section"><div class="list">${(()=>{const counts=cardCounts();return s.chapters.map(c=>{
      const n=counts.byChap[c.id]||0;
      const b=rcBuckets(c.id);
      const topicBits=b?b.topics.length:0;
      return `<a class="item rcrow" href="#/recall/${slugFor(s)}/${c.id}">
        <div class="body"><div class="t">${c.n?c.n+". ":""}${esc(c.name)}</div>
          <div class="s"><span class="chip">${n} cards</span>${topicBits?`<span class="chip">${topicBits} topic${topicBits===1?"":"s"}</span>`:""}${c.topics?`<span class="chip">${topicCount(c)}</span>`:""}</div></div>
        <span class="rcgo">${icon("chev")}</span></a>`;}).join("");})()}</div></div>
  </div>`;
}
function rcTopicPicker(chap){
  const c=chapterById(chap); if(!c) return pageNotFound();
  const s=subjectOfChapter(chap);
  const b=rcBuckets(chap);
  const scoped=RS.scope&&RS.scope.indexOf(chap+"|")===0;
  if(scoped&&(RS.deck.length||RS.finish)) return rcSession(c,s,b);
  if(!b||!b.all.length) return `${rcHead([["Home","/"],["Recall","/recall"],[c.name]],"","")}
    ${emptyBlock("No cards in this chapter yet","Nothing to recall here yet: this chapter has no formula, definition or numerical cards.","")}</div>`;
  const topicState=c.topics?c.topics.map((t,i)=>tstatus(c,i)):null;
  const thin=!b.topics.length;
  return `${rcHead([["Home","/"],["Recall","/recall"],[s?esc(s.name):"Subject","/recall"+(s?"/"+slugFor(s):"")],[c.name]],"",
    `Choose what to test yourself on in ${esc(c.name)}. ${b.all.length} cards in the chapter.`)}
    <div class="section"><div class="list">
      ${b.topics.map(g=>`<div class="item rcrow" data-rcstart="${c.id}:${g.i}">
        <div class="body"><div class="t">${esc(g.label)}</div>
          <div class="s"><span class="chip">${g.cards.length} cards</span>${topicState?`<span class="chip">${TSTATES[topicState[g.i]]||"Not started"}</span>`:""}</div></div>
        <button class="btn sm" data-rcstart="${c.id}:${g.i}">Test</button></div>`).join("")}
      ${thin?`<div class="item rcrow" data-rcstart="${c.id}:all">
        <div class="body"><div class="t">Whole chapter</div>
          <div class="s"><span class="chip">${b.all.length} cards</span><span class="chip">the cards here do not split cleanly by topic</span></div></div>
        <button class="btn sm" data-rcstart="${c.id}:all">Test</button></div>`:""}
      ${(!thin&&b.rest.length)?`<div class="item rcrow" data-rcstart="${c.id}:rest">
        <div class="body"><div class="t">Rest of chapter</div>
          <div class="s"><span class="chip">${b.rest.length} cards</span><span class="chip">the ones that fit no single topic</span></div></div>
        <button class="btn ghost sm" data-rcstart="${c.id}:rest">Test</button></div>`:""}
    </div>
    ${thin?"":`<p class="tiny" style="margin-top:12px">Topics are worked out from what each card says, so a card sits under the topic it is closest to rather than a hand-filed list. Anything that fits nothing is in Rest of chapter.</p>`}
    </div>
    ${thin?"":`<div class="section"><button class="btn" data-rcstart="${c.id}:all">Test the whole chapter</button>
      <span class="tiny" style="margin-left:10px">${b.all.length} cards, shuffled</span></div>`}
  </div>`;
}
function rcSession(c,s,b){
  const card=RS.deck[RS.i];
  const total=RS.deck.length;
  if(RS.finish||!card) return rcSummary(c,s,total);
  const kind=({formula:"Formula",def:"Definition",num:"Numerical"})[card.type]||"Card";
  const shown=RS.shown||!!RS.graded[card.id];
  const bb=rcBody(card,null,shown);
  const marked=RS.graded[card.id];
  const rec=cardRec(card.id);
  const nextLine=rec&&rec.due?`Next review in ${Math.max(0,Math.round((rec.due-Date.now())/86400000))} day${Math.round((rec.due-Date.now())/86400000)===1?"":"s"}.`:"";
  return `${rcHead([["Home","/"],["Recall","/recall"],[c.name]],"","")}
    <div class="section-head" style="margin-bottom:4px"><h2 style="font-size:15px;margin:0">${esc(c.name)}</h2>
      <span class="tiny">Card ${RS.i+1} of ${total}</span></div>
    <div class="card rccard">
      <div class="rcmain">
        <div class="rcmeta"><span class="chip rckind">${kind}</span>${marked?`<span class="chip ok">Marked ${esc(marked)}</span>`:""}</div>
        <p class="rcfront">${esc(bb.front)}</p>
        ${shown?bb.back:""}
      </div>
      <div class="rcacts">
        ${shown
          ? `<button class="btn ghost sm" data-grade="again">Again</button><button class="btn sm" data-grade="good">Good</button><button class="btn ghost sm" data-grade="easy">Easy</button>`
          : `<button class="btn" data-reveal="1">Show answer</button>`}
        ${marked&&nextLine?`<span class="tiny" style="align-self:center">${nextLine}</span>`:""}
      </div>
    </div>
    <div class="row rcbar">
      <button class="btn ghost sm" data-rcprev="1" ${RS.i===0?"disabled":""}>Previous</button>
      <span class="tiny rcpos">${RS.i+1} / ${total}</span>
      <button class="btn ghost sm" data-rcnext="1" ${RS.i>=total-1?"disabled":""}>Next</button>
      <button class="btn ghost sm" data-rcfinish="1">Finish</button>
    </div>
    <p class="tiny" style="margin-top:10px">Every card stays in this session. Arrows walk back to anything you have already marked.</p>
  </div>`;
}
function rcSummary(c,s,total){
  const g=RS.graded; const counts={again:0,good:0,easy:0};
  for(const k in g) if(counts[g[k]]!==undefined) counts[g[k]]++;
  const done=counts.again+counts.good+counts.easy;
  return `${rcHead([["Home","/"],["Recall","/recall"],[c.name]],"","")}
    <div class="section"><div class="card">
      <p class="eyebrow">Session done</p>
      <h2 style="margin:8px 0 4px">${done} of ${total} marked</h2>
      <p class="lede">${counts.easy} easy, ${counts.good} good, ${counts.again} again. The ones you marked again come back in ten minutes; the rest move out a day, then three.</p>
      <div class="row" style="margin-top:16px;gap:10px;flex-wrap:wrap">
        <button class="btn" data-rcagain="1">Run this again</button>
        <a class="btn ghost" href="#/recall/${s?slugFor(s)+"/":""}${c.id}">Pick another topic</a>
        <a class="btn ghost" href="#/recall">Another subject</a>
      </div>
    </div></div>
  </div>`;
}
function tabProgress(c,s){
  const st=S.stats[c.id]||{r:0,w:0};
  const mins=S.sessions.filter(x=>x.chap===c.id).reduce((a,x)=>a+x.min,0);
  return `<div class="tiles">
      <div class="tile"><div class="n">${c.topics?topicProgress(c).mastered+"/"+c.topics.length:"—"}</div><div class="l">Topics mastered</div></div>
      <div class="tile"><div class="n">${ticked(c,"watch")?"Yes":"No"}</div><div class="l">Lecture watched</div></div>
      <div class="tile"><div class="n">${st.r+st.w}</div><div class="l">Questions tried</div></div>
      <div class="tile"><div class="n">${mins}</div><div class="l">Minutes logged</div></div>
    </div>
    <div class="section card"><p class="eyebrow">Mark your own state</p>
      <div class="row" style="gap:10px;margin-top:10px;flex-wrap:wrap">
        <button class="btn ghost sm" data-state="${c.id}:understood">Understood</button>
        <button class="btn ghost sm" data-state="${c.id}:revision">Needs revision</button>
        <button class="btn ghost sm" data-state="${c.id}:reset">Not started</button>
      </div>
      <p class="tiny" style="margin-top:10px">${S.chapState&&S.chapState[c.id]?"Marked: "+esc(S.chapState[c.id]):"Not marked yet."}</p>
    </div>`;
}

/* ---------- pages: video library ---------- */
function pageVideos(){
  const subs=SUBJECTS.map(s=>({s,list:s.chapters.filter(c=>c.v)}));
  const total=subs.reduce((a,x)=>a+x.list.length,0);
  const watched=allChapters().filter(c=>c.v&&ticked(c,"watch")).length;
  return `${topbar()}<div class="page">
    <p class="eyebrow">Video library</p>
    <h1 style="margin:6px 0 8px">Every lecture, chapter by chapter</h1>
    <p class="lede">${total} lectures, ${watched} marked watched. One teacher per subject, with a second link where a better or Assamese version exists.</p>
    ${subs.map(({s,list})=>`<div class="section"><div class="section-head"><h2>${esc(s.name)} <span class="tiny">Class ${s.cls}</span></h2>
      <span class="tiny">${list.filter(c=>ticked(c,"watch")).length}/${list.length}</span></div>
      <div class="list">${list.map(c=>`<div class="vid" data-go="#/subjects/${slugFor(s)}/${c.id}/watch">
        <div class="thumb">${icon("play")}</div>
        <div class="body"><div class="t"><a href="#/subjects/${slugFor(s)}/${c.id}/watch">${esc(c.name)}</a></div>
          <div class="s"><span class="chip">${c.min?Math.round(c.min)+" min":"—"}</span>${c.alt?`<span class="chip">+ swap</span>`:""}${ticked(c,"watch")?`<span class="chip ok">Watched</span>`:""}</div></div>
        <a class="btn ghost sm" href="${esc(c.v)}" target="_blank" rel="noopener">Open</a>
      </div>`).join("")}</div></div>`).join("")}
  </div>`;
}

/* ---------- pages: practice ---------- */
function pagePractice(){
  const acc=accuracy();
  return `${topbar()}<div class="page">
    ${UI.hero({tone:"butter",eyebrow:"Practice and tests",big:acc.r+acc.w?acc.pct:null,unit:"%",
      title:"Practise, then find the gaps",
      sub:"Chapter sets with a reason after every answer, numericals that are computed rather than typed, and mocks scored the CEE way.",
      actions:`<a class="btn" href="#/mocks">Start a timed paper</a><a class="btn ghost" href="#/progress">See the gaps</a>`,
      art:UI.artFor("prims")})}
    <div class="tiles" style="margin-top:18px">
      <div class="tile"><div class="n">${acc.r+acc.w}</div><div class="l">Answers logged</div></div>
      <div class="tile"><div class="n">${acc.r+acc.w?acc.pct+"%":"—"}</div><div class="l">Accuracy on those</div></div>
      <div class="tile"><div class="n">${(S.errors||[]).length}</div><div class="l">Wrong, still open</div></div>
      <div class="tile"><div class="n">${(S.mocks||[]).length}</div><div class="l">Mocks sat</div></div>
    </div>
    <p class="countnote">The first two count every practice and mock answer. Clearing a wrong answer from Mistakes takes it out of the third tile but leaves it in the accuracy figure, because it did happen.</p>
    <details class="counthelp"><summary>How these are counted</summary><p>The first two count every practice and mock answer. Clearing a wrong answer from Mistakes takes it out of the third tile but leaves it in the accuracy figure, because it did happen.</p></details>
    <div class="section"><div class="section-head"><h2>Timed mock</h2></div>
      <div class="card"><div class="between"><div><b>Ten questions, ten minutes, +4 / −1</b>
        <div class="tiny">Drawn from the whole bank, scored the way CEE scores.</div></div>
        <a class="btn" href="#/mocks">Start a paper</a></div></div>
    </div>
    <div class="section"><div class="section-head"><h2>Weakest chapters</h2><a href="#/progress">Progress</a></div>
      <div class="list">${weakList()}</div>
    </div>
    ${SUBJECTS.map(s=>{
      const rows=s.chapters.filter(c=>!c.skipped&&hasQuestions(c));
      if(!rows.length) return "";
      return `<div class="section"><div class="section-head"><h2>${esc(s.name)} <span class="tiny">Class ${s.cls}</span></h2></div>
        <div class="list">${rows.map(c=>`<div class="item" data-go="#/subjects/${slugFor(s)}/${c.id}/practice"><div class="body">
          <div class="t"><a href="#/subjects/${slugFor(s)}/${c.id}/practice">${c.n}. ${esc(c.name)}</a></div>
          <div class="s"><span class="chip">${(MCQ[c.id]||[]).length} MCQs</span>${NUM.some(n=>n.chap===c.id)?`<span class="chip">Numericals</span>`:""}</div></div>
          <button class="btn ghost sm" data-quiz="${c.id}">Start</button></div>`).join("")}</div></div>`;
    }).join("")}
    <div class="section"><div class="section-head"><h2>Past papers</h2><span class="tiny">Sit it on paper, log the score</span></div>
      <div class="card">
        <div class="grid" style="gap:8px">
          <a class="chip" href="https://gyanpith.com/old-papers" target="_blank" rel="noopener">AHSEC papers, typed with answers</a>
          <a class="chip" href="https://hcdgcdigitallibrary.in" target="_blank" rel="noopener">AHSEC official scans</a>
          <a class="chip" href="https://admission.aglasem.com/assam-cee-question-papers/" target="_blank" rel="noopener">CEE papers with keys</a>
        </div>
        <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">
          <input class="input" id="pName" placeholder="Paper, e.g. Physics 2025" style="max-width:220px">
          <input class="input" id="pRight" inputmode="numeric" placeholder="Right" style="max-width:90px">
          <input class="input" id="pWrong" inputmode="numeric" placeholder="Wrong" style="max-width:90px">
          <button class="btn sm" id="logPaper">Log score</button>
        </div>
        ${(S.papers||[]).length?`<div style="margin-top:14px">${S.papers.slice(-4).reverse().map(p=>`<div class="row" style="padding:6px 0"><b style="width:70px">${p.score}</b><span class="tiny">${esc(p.name)} · ${p.right} right · ${p.wrong} wrong</span></div>`).join("")}</div>`:""}
      </div>
    </div>
  </div>`;
}
function weakList(){
  const rows=Object.keys(S.stats||{}).map(id=>{
    const st=S.stats[id], n=st.r+st.w; const c=chapterById(id)||{name:id};
    return {id,name:c.name,n,acc:n?Math.round(st.r/n*100):0,w:st.w};
  }).filter(x=>x.n>=1).sort((a,b)=>a.acc-b.acc).slice(0,6);
  if(!rows.length) return `<div class="empty">Answer a set and your weakest chapters appear here.</div>`;
  return rows.map(r=>`<div class="item"><div class="body"><div class="t">${esc(r.name)}</div>
    <div class="s"><span class="chip ${r.acc<60?"warn":"ok"}">${r.acc}% right</span><span class="chip">${r.n} tried</span></div></div>
    <button class="btn ghost sm" data-quiz="${r.id}">Drill</button></div>`).join("");
}

/* ---------- pages: planner ---------- */
function pagePlanner(){
  const targets=todayTargets();
  const tasks=(S.tasks||[]).slice().sort((a,b)=>a.due<b.due?-1:1);
  return `${topbar()}<div class="page">
    <p class="eyebrow">Study planner</p>
    <h1 style="margin:6px 0 8px">Your week, written down</h1>
    <p class="lede">Today's chapters come from the syllabus queue. Add your own tasks below and they stay with you across devices.</p>
    <div class="tiles" style="margin-top:18px">
      <div class="tile"><div class="n">${daysTo(EXAMS.boards.date)}</div><div class="l">Days to boards</div></div>
      <div class="tile"><div class="n">${daysTo(EXAMS.cee.date)}</div><div class="l">Days to CEE</div></div>
      <div class="tile"><div class="n">${minutesToday()}</div><div class="l">Minutes today</div></div>
      <div class="tile"><div class="n">${streak()}</div><div class="l">Streak</div></div>
    </div>
    <div class="section"><div class="section-head"><h2>Today's block</h2><span class="tiny">From the queue</span></div>
      <div class="list">${targets.length?targets.map(c=>`<div class="item"><div class="body">
        <div class="t"><a href="#/subjects/${slugFor(c.sub)}/${c.id}">${esc(c.name)}</a></div>
        <div class="s"><span class="chip">${esc(c.sub.name)}</span><span class="chip">${c.min?Math.round(c.min)+" min":"read"}</span></div></div>
        ${tickEl(c.id+":watch",ticked(c,"watch"),"Mark watched")}</div>`).join(""):`<div class="empty">Nothing queued.</div>`}</div>
    </div>
    <div class="section"><div class="section-head"><h2>My tasks</h2></div>
      <div class="card"><div class="row" style="gap:8px;flex-wrap:wrap">
        <input class="input" id="taskText" placeholder="Revise Electrochemistry numericals" style="flex:1;min-width:200px">
        <input class="input" id="taskDate" type="date" style="max-width:170px">
        <button class="btn sm" id="addTask">Add</button>
      </div></div>
      <div class="list" style="margin-top:12px">${tasks.length?tasks.map(t=>`<div class="item">
        ${tickEl("task:"+t.id,!!t.done,"Done")}
        <div class="body"><div class="t" style="${t.done?"text-decoration:line-through;color:var(--faint)":""}">${esc(t.text)}</div>
        <div class="s"><span class="chip">${esc(t.due||"no date")}</span></div></div>
        <button class="btn ghost sm" data-deltask="${t.id}">Remove</button></div>`).join(""):`<div class="empty">No tasks yet.</div>`}</div>
    </div>
  </div>`;
}

/* ---------- pages: CEE ---------- */
function pageCEE(){
  const pcm=SUBJECTS.filter(s=>["Physics","Chemistry","Mathematics"].includes(s.name));
  return `${topbar()}<div class="page">
    <p class="eyebrow">Assam CEE 2027 · 25 April</p>
    <h1 style="margin:6px 0 8px">${daysTo(EXAMS.cee.date)} days to CEE</h1>
    <p class="lede">One paper, three hours, 120 questions: Maths 40, Physics 40, Chemistry 40, +4 for a right answer and −1 for a wrong one. The syllabus is the AHSEC one, so this is the same content at a different pace.</p>
    <div class="card" style="margin-top:18px">
      <div class="between"><div><b>What CEE rewards</b>
        <p class="tiny" style="margin-top:6px">Speed on numericals, full coverage including Class 11, and the habit of attempting with negative marking.</p></div></div>
      <div class="grid" style="gap:8px;margin-top:12px">
        <div class="row"><span class="chip">90 seconds per question</span><span class="chip">no language paper</span><span class="chip">no general test</span></div>
      </div>
    </div>
    ${pcm.map(s=>{ const st=subjStats(s); return `<div class="section"><div class="section-head"><h2>${esc(s.name)}</h2><a href="#/subjects/${slugFor(s)}">Open</a></div>
      <div class="card"><div class="row"><div class="ring" style="--p:${st.pct}"><b>${st.pct}%</b></div>
        <div style="flex:1"><div class="tiny">${st.done}/${st.total} chapters closed · ${(st.minsLeft/60).toFixed(0)} h lecture left</div>
        <div class="bar" style="margin-top:8px"><i style="width:${st.pct}%"></i></div></div></div></div></div>`;}).join("")}
    <div class="section"><div class="section-head"><h2>Class 11 patch</h2><span class="tiny">The part CEE leans on</span></div>
      <div class="card"><p class="tiny" style="margin:0">Class 11 chapters sit in the subjects above as their own entries. The CEE queue is weighted to Class 12 first, exactly as you asked.</p></div>
    </div>
  </div>`;
}

/* ---------- pages: progress ---------- */
function masteredTotal(){
  let n=0; for(const c of allChapters()) if(c.topics) c.topics.forEach((t,i)=>{ if(tstatus(c,i)===3) n++; });
  return n;
}
function milestones(){
  const acc=accuracy(), tried=acc.r+acc.w;
  const done=allChapters().filter(c=>!c.skipped&&chapterDone(c)).length;
  const cards=Object.values(S.cards||{}).filter(r=>r&&r.reps>0).length;
  const mocks=(S.mocks||[]).length;
  return [
    {label:"First chapter closed",got:done>=1,need:"close one chapter"},
    {label:"Ten chapters closed",got:done>=10,need:`${done}/10`},
    {label:"Twenty-five topics mastered",got:masteredTotal()>=25,need:`${masteredTotal()}/25`},
    {label:"Fifty questions answered",got:tried>=50,need:`${tried}/50`},
    {label:"Seventy per cent over a hundred",got:tried>=100&&acc.pct>=70,need:tried>=100?"raise accuracy":"100 questions first"},
    {label:"A week unbroken",got:streak()>=7,need:`${streak()}/7 days`},
    {label:"Twenty-five formulas recalled",got:cards>=25,need:`${cards}/25`},
    {label:"First mock logged",got:mocks>=1,need:"log a mock"}
  ];
}
function pageProgress(){
  const acc=accuracy();
  const days={}; S.sessions.forEach(x=>{const k=dayKey(x.t); days[k]=(days[k]||0)+x.min;});
  const ks=Object.keys(days).sort().slice(-14);
  const max=Math.max(60,...ks.map(k=>days[k]));
  const total=allChapters().filter(c=>!c.skipped);
  const done=total.filter(c=>chapterDone(c)).length;
  return `${topbar()}<div class="page">
    <p class="eyebrow">Progress</p>
    <h1 style="margin:6px 0 8px">Where you actually are</h1>
    <p class="lede">Every number here comes from your own ticks, answers and logged minutes.</p>
    <div class="tiles" style="margin-top:18px">
      <div class="tile"><div class="n">${done}/${total.length}</div><div class="l">Chapters closed</div></div>
      <div class="tile"><div class="n">${Math.round(totalMinutes()/60)}h</div><div class="l">Logged</div></div>
      <div class="tile"><div class="n">${acc.r+acc.w?acc.pct+"%":"—"}</div><div class="l">Accuracy</div></div>
      <div class="tile"><div class="n">${streak()}</div><div class="l">Streak</div></div>
    </div>
    <div class="section"><div class="section-head"><h2>Milestones</h2><span class="tiny">${milestones().filter(m=>m.got).length} of ${milestones().length}</span></div>
      <div class="list">${milestones().map(m=>`<div class="item"><div class="body"><div class="t" ${m.got?"":'style="color:var(--muted)"'}>${esc(m.label)}</div>
        ${m.got?"":`<div class="s" style="margin-top:4px"><span class="chip">${esc(m.need)}</span></div>`}</div>
        ${m.got?`<span class="chip ok">Earned</span>`:""}</div>`).join("")}</div></div>
    <div class="section"><div class="section-head"><h2>Last two weeks</h2></div>
      <div class="card">${ks.length?`<div class="row" style="align-items:flex-end;gap:8px;height:120px">${ks.map(k=>`<div style="flex:1;text-align:center">
        <div style="height:${Math.round(days[k]/max*90)}px;background:var(--accent);border-radius:6px 6px 0 0"></div>
        <div class="tiny" style="margin-top:6px">${k.slice(8)}</div></div>`).join("")}</div>`:`<div class="empty">No sessions logged yet. Start the timer on any chapter.</div>`}</div>
    </div>
    <div class="section"><div class="section-head"><h2>By subject</h2></div>
      <div class="list">${SUBJECTS.map(s=>{const st=subjStats(s);return `<div class="item"><div class="body">
        <div class="t">${esc(s.name)} <span class="tiny">Class ${s.cls}</span></div>
        <div class="bar" style="margin-top:8px"><i style="width:${st.pct}%"></i></div></div>
        <span class="chip">${st.pct}%</span></div>`;}).join("")}</div>
    </div>
    <div class="section"><div class="section-head"><h2>Weakest chapters</h2></div>
      <div class="list">${weakList()}</div></div>
  </div>`;
}

/* ---------- pages: settings ---------- */
function pageSettings(){
  return `${topbar()}<div class="page">
    <p class="eyebrow">Settings</p>
    <h1 style="margin:6px 0 8px">Your record</h1>
    <p class="lede">There is no login. One key carries your progress between devices, so keep it somewhere safe.</p>
    <div class="section card">
      <p class="eyebrow">Sync key</p>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <input class="input" id="keyShow" value="${esc(S.key||"")}" readonly style="flex:1;min-width:220px">
        <button class="btn ghost sm" id="copyKey">Copy</button>
      </div>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <input class="input" id="keyPaste" placeholder="Paste a key from another device" style="flex:1;min-width:220px">
        <button class="btn sm" id="linkKey">Link</button>
      </div>
      <p class="tiny" style="margin-top:10px">A new key starts a fresh record. Only paste a key you already use.</p>
    </div>
    <div class="section card">
      <p class="eyebrow">Timer</p>
      <div class="row" style="margin-top:10px;gap:14px"><div><div class="tiny">Session</div><div id="clock" style="font-size:26px;font-variant-numeric:tabular-nums;font-family:var(--serif)">00:00</div></div>
        <div class="spacer"></div>
        ${timerState.on?`<button class="btn ghost sm" id="stopT">Stop and log</button>`:`<button class="btn sm" id="startT">Start</button>`}</div>
    </div>
    <div class="section card">
      <p class="eyebrow">Data</p>
      <p class="tiny" style="margin-top:8px">${(S.sessions||[]).length} sessions · ${(S.errors||[]).length} wrong answers · ${(S.mocks||[]).length} mocks · ${(S.papers||[]).length} papers logged</p>
      <button class="btn ghost sm" id="exportData" style="margin-top:10px">Download a copy</button>
    </div>
  </div>`;
}

/* ---------- modals ---------- */
function sheet(html){
  closeSheet();
  const m=document.createElement("div");
  m.id="sheet"; m.className="sheet-wrap";
  m.innerHTML=`<div class="sheet"><div class="sheet-in">${html}</div></div>`;
  m.style.cssText="position:fixed;inset:0;z-index:70;background:rgba(32,34,31,.32);display:flex;align-items:flex-end;justify-content:center";
  m.querySelector(".sheet").style.cssText="width:100%;max-width:640px;max-height:92vh;overflow:auto;background:var(--surface);border:1px solid var(--line);border-radius:20px 20px 0 0;padding:20px 20px calc(24px + env(safe-area-inset-bottom))";
  document.body.appendChild(m);
  m.addEventListener("click",e=>{ if(e.target===m) closeSheet(); });
}
function closeSheet(){ const s=$("#sheet"); if(s) s.remove(); }

let quiz=null, mock=null;
function openQuiz(id){
  const c=chapterById(id); const qs=(MCQ[id]||[]).slice().sort(()=>Math.random()-.5);
  if(!qs.length) return toast("No MCQs for this chapter yet");
  quiz={c,i:0,right:0,qs}; drawQuiz();
}
function drawQuiz(){
  const {c,i,qs}=quiz;
  if(i>=qs.length){
    const pct=Math.round(quiz.right/qs.length*100);
    if(pct>=60){ S.ticks[c.id+":quiz"]=true; save(); }
    sheet(`<h3>${pct}%</h3><p class="lede">${quiz.right} of ${qs.length} right. ${pct>=60?"Practice ticked for "+esc(c.name):"Below 60%, not ticked yet."}</p>
      <div class="row" style="margin-top:16px;gap:10px"><button class="btn ghost" data-close>Close</button><button class="btn" data-quiz="${c.id}">Again</button></div>`);
    render(); return;
  }
  const q=qs[i];
  sheet(`<p class="eyebrow">${esc(c.name)} · ${i+1}/${qs.length}</p>
    <div class="q" style="margin-top:10px">${esc(q[0])}</div>
    ${[0,1,2,3].map(k=>`<button class="opt" data-opt="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(q[k+1])}</span></button>`).join("")}
    <div id="why" class="muted" style="margin-top:8px;font-size:13.5px"></div>
    <div class="row" style="margin-top:16px"><button class="btn ghost" data-close>Close</button><div class="spacer"></div><button class="btn hide" id="nextQ">Next</button></div>`);
}
function answer(k){
  const q=quiz.qs[quiz.i], right=q[5];
  const st=S.stats[quiz.c.id]=S.stats[quiz.c.id]||{r:0,w:0};
  $$(".opt").forEach((o,j)=>{ o.classList.remove("sel"); if(j===right)o.classList.add("right"); if(j===k&&k!==right)o.classList.add("wrong"); });
  if(k===right){ quiz.right++; st.r++; }
  else { st.w++; S.errors=S.errors||[]; if(!S.errors.some(x=>x.q===q[0])) S.errors.push({t:Date.now(),chap:quiz.c.id,q:q[0],chose:k,right:right,why:q[6]}); }
  save();
  $("#why").innerHTML="<b>Why:</b> "+esc(q[6]||"");
  const n=$("#nextQ"); n.classList.remove("hide"); n.onclick=()=>{ quiz.i++; drawQuiz(); };
}
function openNum(id){
  const gens=NUM.filter(n=>n.chap===id);
  if(!gens.length) return toast("No numericals for this chapter yet");
  const g=gens[Math.floor(Math.random()*gens.length)], p=g.make();
  sheet(`<p class="eyebrow">${esc(g.title)}</p><div class="q" style="margin-top:10px">${esc(p.q)}</div>
    <input class="input" id="numIn" inputmode="decimal" placeholder="Your answer">
    <div class="tiny" style="margin-top:8px">${p.unit?"Answer in "+esc(p.unit):"Give the number"}</div>
    <div id="numRes" style="margin-top:14px"></div>
    <div class="row" style="margin-top:16px"><button class="btn ghost" data-close>Close</button><div class="spacer"></div><button class="btn" id="checkNum">Check</button></div>`);
  $("#checkNum").onclick=()=>{
    const v=parseFloat(($("#numIn").value||"").replace(/[^0-9.\-eE]/g,""));
    const tol=Math.max(Math.abs(p.ans)*0.02,0.01);
    const ok=isFinite(v)&&Math.abs(v-p.ans)<=tol;
    $("#numRes").innerHTML=`<div class="card" style="border-color:${ok?"#9CC0A8":"#D9B1AA"}">
      <b>${ok?"Correct":"Answer: "+(+p.ans).toFixed(p.dp||2)+" "+esc(p.unit||"")}</b>
      <div class="tiny" style="margin-top:6px">${(p.steps||[]).map(s=>esc(s)).join("<br>")}</div></div>`;
    if(!ok){ S.errors=S.errors||[]; S.errors.push({t:Date.now(),chap:id,kind:"num",q:p.q,chose:isFinite(v)?v:null,right:p.ans,why:(p.steps||[]).join(" · ")}); save(); }
    if(ok){ S.ticks[id+":num"]=true; save(); }
  };
}
/* ---------- mocks ----------
   A timed paper with its own navigation, mark-for-review, auto-submit and a
   result breakdown by chapter. Two marking modes: CEE (+4, -1) and the board
   MCQ mode (1 mark, nothing deducted). Every wrong answer lands in Mistakes. */
let MK=null, mkScope="all", mkCount=10, mkMode="cee", mkMinutes=10;
function mockPool(scope){
  const pool=[];
  if(scope&&scope!=="all"&&MCQ[scope]) MCQ[scope].forEach(q=>pool.push({chap:scope,q}));
  else for(const k in MCQ) MCQ[k].forEach(q=>pool.push({chap:k,q}));
  return pool;
}
function mkStart(scope,count,mode){
  const pool=mockPool(scope);
  if(pool.length<count) return toast("Not enough questions for that size here");
  const qs=pool.sort(()=>Math.random()-.5).slice(0,count);
  MK={scope,mode,qs,i:0,answers:{},marks:{},end:Date.now()+count*60*1000,done:false,start:Date.now()};
  clearInterval(MK.tick);
  MK.tick=setInterval(()=>{ if(!MK||MK.done){ clearInterval(MK.tick); return; }
    if(Date.now()>=MK.end){ mkFinish(); return; }
    const el=document.getElementById("mkTimer");
    if(el){ const left=Math.max(0,Math.round((MK.end-Date.now())/1000)); el.textContent=Math.floor(left/60)+":"+String(left%60).padStart(2,"0"); }
  },1000);
  render();
}
function mkMark(i){ const v=MK.answers[i]; return v===undefined||v===null?"none":(v===MK.qs[i].q[5]?"right":"wrong"); }
function mkFinish(){
  if(!MK||MK.done) return;
  clearInterval(MK.tick);
  MK.done=true;
  let right=0,wrong=0,skip=0,score=0;
  const byChap={};
  MK.qs.forEach((item,i)=>{
    const a=MK.answers[i], q=item.q, ch=item.chap;
    const rec=byChap[ch]=byChap[ch]||{r:0,w:0,s:0};
    if(a===undefined||a===null){ skip++; rec.s++; return; }
    if(a===q[5]){ right++; rec.r++; score+= MK.mode==="cee"?4:1; }
    else {
      wrong++; rec.w++; if(MK.mode==="cee") score-=1;
      S.errors=S.errors||[];
      if(!S.errors.some(x=>x.q===q[0])) S.errors.push({t:Date.now(),chap:ch,q:q[0],chose:a,right:q[5],why:q[6]});
    }
    const st=S.stats[ch]=S.stats[ch]||{r:0,w:0};
    if(a===q[5]) st.r++; else st.w++;
  });
  S.mocks=S.mocks||[];
  S.mocks.push({t:Date.now(),mode:MK.mode,scope:MK.scope,score,correct:right,wrong,skipped:skip,total:MK.qs.length,byChap,min:Math.round((Date.now()-MK.start)/60000)});
  save();
  render();
}
function mockSetup(){
  const scopes=[["all","All subjects"]].concat(SUBJECTS.map(s=>[s.id,s.name+" · Class "+s.cls]));
  return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Mocks"]])}
    ${UI.hero({tone:"butter",eyebrow:"Timed papers",big:(S.mocks||[]).length,unit:(S.mocks||[]).length===1?"paper sat":"papers sat",
      title:"Sit a paper, then read the gaps",
      sub:"A timed paper from this app's own bank, with a breakdown at the end. Written questions, not previous-year papers.",
      actions:`<a class="btn ghost" href="#/practice">Practise a chapter instead</a>`,
      art:UI.artFor("prims")})}
    <div class="card" style="margin-top:16px">
      <p class="eyebrow">Paper</p>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        ${scopes.map(([id,label])=>`<button class="chip ${mkScope===id?"on":""}" data-mkscope="${id}">${esc(label)}</button>`).join("")}
      </div>
      <p class="eyebrow" style="margin-top:16px">Questions</p>
      <div class="row" style="gap:8px;margin-top:10px">${[10,20,40].map(n=>`<button class="chip ${mkCount===n?"on":""}" data-mkcount="${n}">${n}</button>`).join("")}</div>
      <p class="eyebrow" style="margin-top:16px">Marking</p>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="chip ${mkMode==="cee"?"on":""}" data-mkmode="cee">CEE · +4 / −1</button>
        <button class="chip ${mkMode==="board"?"on":""}" data-mkmode="board">Board · 1 mark, nothing deducted</button>
      </div>
      <p class="tiny" style="margin:20px 0 10px">${mkCount} questions · ${mkCount} minutes · ${mkMode==="cee"?"+4 for right, −1 for wrong":"one mark each, nothing deducted"}</p>
      <button class="btn block tall" data-mkstart="1">Start paper</button>
    </div>
    ${(S.mocks||[]).length?`<div class="section"><div class="section-head"><h2>Past papers</h2></div>
      <div class="list">${(S.mocks||[]).slice().reverse().slice(0,10).map(m=>`<div class="item"><div class="body">
        <div class="t">${m.total||m.correct+m.wrong} questions · ${m.mode==="board"?"Board":"CEE"}</div>
        <div class="s"><span class="chip">${m.correct} right</span><span class="chip">${m.wrong} wrong</span>${m.skipped?`<span class="chip">${m.skipped} skipped</span>`:""}</div></div>
        <span class="chip ok">${m.score} marks</span></div>`).join("")}</div></div>`:""}
  </div>`;
}
function mockPaper(){
  const item=MK.qs[MK.i], q=item.q;
  const left=Math.max(0,Math.round((MK.end-Date.now())/1000));
  const answered=Object.keys(MK.answers).length;
  return `${topbar()}<div class="page">
    <div class="paperbar">
      <div class="pbtop">
        <div>
          <p class="eyebrow">Mock · ${MK.mode==="cee"?"CEE +4/−1":"Board, 1 mark"} · ${MK.scope==="all"?"All subjects":esc((chapterById(MK.scope)||{}).name||"")}</p>
          <h1 style="margin:2px 0 0;font-size:20px">Question ${MK.i+1} of ${MK.qs.length}</h1>
        </div>
        <div class="pbtime"><div class="n" id="mkTimer">${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}</div><div class="tiny">left</div></div>
      </div>
      <div class="pbprog"><i style="transform:scaleX(${MK.qs.length?answered/MK.qs.length:0})"></i></div>
      <div class="pbfoot"><span class="tiny">${answered} of ${MK.qs.length} answered</span><span class="tiny">${Object.keys(MK.marks).filter(k=>MK.marks[k]).length} marked for review</span></div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="q">${esc(q[0])}</div>
      <div style="margin-top:14px">${[0,1,2,3].map(k=>`<button class="opt ${MK.answers[MK.i]===k?"sel":""}" data-mkpick="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(q[k+1])}</span></button>`).join("")}</div>
      <div class="row" style="margin-top:16px;gap:10px;flex-wrap:wrap">
        <button class="btn ghost sm" data-mkgoto="${MK.i-1}" ${MK.i===0?"disabled":""}>Previous</button>
        <button class="btn ghost sm" data-mkgoto="${MK.i+1}" ${MK.i===MK.qs.length-1?"disabled":""}>Next</button>
        <button class="btn ghost sm" data-mkmark="${MK.i}">${MK.marks[MK.i]?"Unmark":"Mark for review"}</button>
        <div class="spacer"></div>
        <button class="btn sm" data-mksubmit="1">Submit paper</button>
      </div>
    </div>
    <div class="section"><div class="section-head"><h2 style="font-size:16px">Questions</h2><span class="tiny">Tap to jump</span></div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${MK.qs.map((_,i)=>{
        const cls=MK.marks[i]?"mk-m":MK.answers[i]!==undefined?"mk-a":"mk-n";
        return `<button class="chip ${i===MK.i?"on":""}" data-mkgoto="${i}"><span class="${cls}">${i+1}</span></button>`;
      }).join("")}</div></div>
  </div>`;
}
function mockResult(){
  const m=(S.mocks||[]).slice(-1)[0];
  const total=m.total||(m.correct+m.wrong+(m.skipped||0));
  const acc=m.correct+m.wrong?Math.round(m.correct/(m.correct+m.wrong)*100):0;
  const rows=Object.keys(m.byChap||{});
  return `${topbar()}<div class="page">
    ${crumb([["Home","/"],["Mocks"],["Result"]])}
    ${UI.hero({tone:"butter",eyebrow:`Result · ${m.mode==="board"?"Board, one mark each":"CEE, +4 / −1"}`,big:m.score,unit:"marks",
      title:acc>=70?"That paper went well":acc>=40?"Half there, half to fix":"This one showed you what to fix",
      sub:`${total} questions in ${m.min?(m.min+" minutes"):"under a minute"}. ${m.correct} right, ${m.wrong} wrong${m.skipped?`, ${m.skipped} skipped`:""}. Every wrong answer is already in Mistakes.`,
      actions:`<a class="btn" href="#/mistakes">Open Mistakes</a><button class="btn ghost" data-mkreset="1">Another paper</button>`,
      art:UI.artFor("prims")})}
    <div class="tiles" style="margin-top:16px">
      <div class="tile"><div class="n">${m.correct}</div><div class="l">Right</div></div>
      <div class="tile"><div class="n">${m.wrong}</div><div class="l">Wrong</div></div>
      <div class="tile"><div class="n">${m.skipped||0}</div><div class="l">Skipped</div></div>
      <div class="tile"><div class="n">${acc}%</div><div class="l">Accuracy</div></div>
    </div>
    ${rows.length?(()=>{
      const per=m.mode==="cee"?4:1, neg=m.mode==="cee"?1:0;
      const all=rows.map(ch=>{const r=m.byChap[ch]||{r:0,w:0,s:0};
        const n=(r.r||0)+(r.w||0)+(r.s||0), earned=(r.r||0)*per-(r.w||0)*neg, max=n*per;
        return {ch,r,n,earned,max,lost:max-earned,touched:((r.r||0)+(r.w||0))>0};});
      const touched=all.filter(x=>x.touched).sort((a,b)=>b.lost-a.lost||b.n-a.n);
      const missed=all.filter(x=>!x.touched);
      const missedMax=missed.reduce((a,x)=>a+x.max,0);
      return `<div class="section"><div class="section-head"><h2 style="font-size:16px">Where it went</h2><span class="tiny">Most marks lost first</span></div>
      <div class="list">${touched.map(x=>{const c=chapterById(x.ch);
        return `<div class="item"><div class="body"><div class="t">${esc(c?c.name:x.ch)}</div>
          <div class="s"><span class="chip">${x.r.r||0} of ${x.n} correct</span>${x.r.w?`<span class="chip warn">${x.r.w} wrong</span>`:""}${x.r.s?`<span class="chip">${x.r.s} skipped</span>`:""}</div></div>
          <span class="chip ${x.earned===x.max?"ok":x.earned<=0?"warn":""}" style="white-space:nowrap">${x.earned} of ${x.max} marks</span></div>`;}).join("")}
        ${missed.length?`<div class="item"><div class="body"><div class="t">Not reached</div>
          <div class="s"><span class="chip">${missed.length} chapter${missed.length===1?"":"s"}, every question skipped</span></div></div>
          <span class="chip" style="white-space:nowrap">0 of ${missedMax} marks</span></div>`:""}
      </div></div>`;})():""}

  </div>`;
}
function pageMocks(){
  if(MK&&!MK.done) return mockPaper();
  if(MK&&MK.done) return mockResult();
  return mockSetup();
}
function startMock(scope){
  let pool=[];
  if(scope&&scope!=="all"){ (MCQ[scope]||[]).forEach(q=>pool.push({chap:scope,q})); }
  else { for(const k in MCQ) MCQ[k].forEach(q=>pool.push({chap:k,q})); }
  if(pool.length<4) return toast("Not enough questions here yet");
  const qs=pool.sort(()=>Math.random()-.5).slice(0,10);
  mock={qs,i:0,correct:0,wrong:0,skipped:0,end:Date.now()+10*60000};
  drawMock();
  mock.tick=setInterval(()=>{ if(!mock) return; if(Date.now()>mock.end) finishMock(); },1000);
}
function drawMock(){
  if(!mock) return;
  if(mock.i>=mock.qs.length) return finishMock();
  const {q}=mock.qs[mock.i]; const left=Math.max(0,Math.round((mock.end-Date.now())/1000));
  sheet(`<p class="eyebrow">Mock · ${mock.i+1}/${mock.qs.length} · ${Math.floor(left/60)}:${String(left%60).padStart(2,"0")} left</p>
    <div class="q" style="margin-top:10px">${esc(q[0])}</div>
    ${[0,1,2,3].map(k=>`<button class="opt" data-mopt="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(q[k+1])}</span></button>`).join("")}
    <button class="opt" data-mopt="-1"><span class="k">–</span><span>Skip</span></button>`);
}
function mockAnswer(k){
  const {q}=mock.qs[mock.i]; const ch=mock.qs[mock.i].chap;
  const st=S.stats[ch]=S.stats[ch]||{r:0,w:0};
  if(k===q[5]){ mock.correct++; st.r++; }
  else if(k===-1){ mock.skipped++; }
  else { mock.wrong++; st.w++; S.errors=S.errors||[]; if(!S.errors.some(x=>x.q===q[0])) S.errors.push({t:Date.now(),chap:ch,q:q[0],chose:k,right:q[5],why:q[6]}); }
  save(); mock.i++; drawMock();
}
function finishMock(){
  if(!mock) return; clearInterval(mock.tick);
  const score=mock.correct*4-mock.wrong;
  S.mocks=S.mocks||[]; S.mocks.push({t:Date.now(),score,correct:mock.correct,wrong:mock.wrong});
  save(); const m=mock; mock=null;
  sheet(`<h3>${score} marks</h3><p class="lede">${m.correct} right (+${m.correct*4}), ${m.wrong} wrong (−${m.wrong}), ${m.skipped} skipped.</p>
    <div class="row" style="margin-top:16px"><button class="btn" data-close>Done</button></div>`);
  render();
}

/* ---------- timer ---------- */
let timerState={on:false,t0:0,base:0}, clockT=null;
function startTimer(){ timerState={on:true,t0:Date.now(),base:0}; S.timer=timerState; save(); render(); }
function stopTimer(){
  const secs=Math.floor((Date.now()-timerState.t0)/1000)+(timerState.base||0);
  const min=Math.max(1,Math.round(secs/60));
  S.sessions.push({t:Date.now(),min,chap:S.last?S.last.id:null}); S.timer=null; save();
  timerState={on:false,t0:0,base:0}; clearInterval(clockT); render(); toast(min+" minutes logged");
}
function startClock(){
  clearInterval(clockT);
  const paint=()=>{ const c=$("#clock"); if(!c) return;
    const secs=Math.floor((Date.now()-timerState.t0)/1000)+(timerState.base||0);
    c.textContent=String(Math.floor(secs/60)).padStart(2,"0")+":"+String(secs%60).padStart(2,"0"); };
  paint(); clockT=setInterval(paint,1000);
}

/* ---------- imported content ---------- */
async function loadTopics(){
  try{
    const t=await (await fetch("topics.json",{cache:"no-cache"})).json();
    let n=0; const all=[]; for(const s of SUBJECTS) for(const c of s.chapters) all.push(c);
    for(const c of all){ const list=t[c.id]; if(Array.isArray(list)&&list.length){ c.topics=list; n++; } }
    if(n) render();
  }catch(e){}
}
function bad(file,msg){ IMPORT.push(file+": "+msg); console.warn("set import",file,msg); }
async function loadSets(){
  try{
    const idx=await (await fetch("sets/index.json",{cache:"no-cache"})).json();
    await Promise.all(idx.map(async id=>{
      let j;
      try{ const r=await fetch("sets/"+id+".json",{cache:"no-cache"}); if(!r.ok){ if(r.status!==404) bad(id+".json","HTTP "+r.status); return; } j=await r.json(); }
      catch(e){ bad(id+".json","not valid JSON"); return; }
      if(!allChapters().some(c=>c.id===j.chapter)){ bad(id+".json","unknown chapter id"); return; }
      for(const set of (j.sets||[])) for(const it of (set.items||[])){
        if(it.type==="numeric"){
          if(typeof it.answer!=="number"||!isFinite(it.answer)){ bad(id+".json","numeric answer missing"); continue; }
          if(typeof it.unit==="undefined") it.unit="";
          if(NUM.some(x=>x.q===it.q)) continue;
          NUM.push({chap:j.chapter,title:(set.title||"Set")+" · "+j.chapter,q:it.q,make:()=>({q:it.q,ans:it.answer,unit:it.unit,dp:2,steps:it.steps||[]})});
        }else{
          if(!Array.isArray(it.options)||it.options.length!==4){ bad(id+".json","MCQ without 4 options"); continue; }
          if(typeof it.answer!=="number"||it.answer<0||it.answer>3){ bad(id+".json","MCQ answer out of range"); continue; }
          if(!it.why||String(it.why).trim().length<8){ bad(id+".json","MCQ without a reason"); continue; }
          if(!MCQ[j.chapter]) MCQ[j.chapter]=[];
          if(MCQ[j.chapter].some(r=>r[0]===it.q)) continue;
          MCQ[j.chapter].push([it.q,it.options[0],it.options[1],it.options[2],it.options[3],it.answer,it.why]);
        }
      }
    }));
    render();
  }catch(e){ bad("index.json","could not be read"); }
}

/* ---------- render ---------- */
function render(){
  const r=parseHash(); route=r;
  greetForRoute("/"+r.parts.join("/"));
  if(r.parts[0]!=="recall"){ RS={scope:"",deck:[],i:0,shown:false,graded:{},finish:false}; }
  const [a,b,c,d]=r.parts;
  let body;
  if(!a) body=pageHome();
  else if(a==="learning") body=pageLearning();
  else if(a==="subjects"&&!b) body=pageSubjects();
  else if(a==="subjects"&&b&&!c) body=pageSubject(b);
  else if(a==="subjects"&&b&&c==="practical") body=pagePractical(b,d||"record");
  else if(a==="subjects"&&b&&c) body=pageChapter(b,c,d||"overview");
  else if(a==="videos") body=pageVideos();
  else if(a==="practice") body=pagePractice();
  else if(a==="recall") body=pageRecall(b,c);
  else if(a==="notebook") body=pageNotebook();
  else if(a==="mistakes") body=pageMistakes();
  else if(a==="search") body=pageSearch();
  else if(a==="mocks") body=pageMocks(b);
  else if(a==="planner") body=pagePlanner();
  else if(a==="cee") body=pageCEE();
  else if(a==="progress") body=pageProgress();
  else if(a==="settings") body=pageSettings();
  else body=pageNotFound();
  const nav = window.matchMedia("(min-width:820px)").matches ? navHTML() : mobileNavHTML();
  const themed = (a==="subjects"&&b&&window.UI) ? (subjectBySlug(b)?("theme-"+UI.toneFor(subjectBySlug(b).id)):"") : "";
  document.body.className = themed;
  const app=$("#app");
  const kind = window.matchMedia("(min-width:820px)").matches ? "desk" : "mob";
  let shell=app.querySelector(".shell");
  const wantLinks = kind==="desk" ? NAV.length : MOBILE.length;
  if(!shell || shell.dataset.kind!==kind || shell.querySelectorAll(".nav a").length!==wantLinks){
    app.innerHTML=`<div class="shell" data-kind="${kind}" style="display:contents">${nav}<div class="main">${body}</div></div>`;
    shell=app.querySelector(".shell");
    paintNavInd(false);
  } else {
    const cur="/"+r.parts.join("/");
    shell.querySelectorAll(".nav a").forEach(a=>{
      const p=(a.getAttribute("href")||"").replace(/^#/,"");
      a.classList.toggle("on", navMatch(cur,p));
    });
    shell.querySelector(".main").innerHTML=body;
    paintNavInd(true);
  }
  const tbEl=document.querySelector(".topbar");
  if(tbEl) document.documentElement.style.setProperty("--topbar-h",tbEl.offsetHeight+"px");
  const tabBar=document.querySelector(".tabs"), tabOn=tabBar&&tabBar.querySelector("a.on");
  if(tabBar&&tabOn&&tabBar.scrollWidth>tabBar.clientWidth+2){
    tabBar.scrollLeft=Math.max(0,tabOn.offsetLeft-(tabBar.clientWidth-tabOn.offsetWidth)/2);
  }
  if(window.UI){ UI.animate(document.querySelector(".page")); UI.animateTab(document.querySelector(".page")); UI.typeset(document.querySelector(".page")); }
  paintSync();
  if(timerState.on) startClock();
}

/* ---------- events ---------- */
/* whole-row hit areas: one pattern for every list */
const ROWCTL="a,button,input,select,textarea,label";
document.addEventListener("pointerdown",e=>{
  const r=e.target.closest("[data-go],a.item.rcrow");
  if(r&&!e.target.closest("button,input,select,textarea")) r.classList.add("pressed");
},{passive:true});
const clearPressed=()=>{ const p=document.querySelectorAll(".pressed"); for(const x of p) x.classList.remove("pressed"); };
document.addEventListener("pointerup",clearPressed,{passive:true});
document.addEventListener("pointercancel",clearPressed,{passive:true});
document.addEventListener("click",e=>{
  const row=e.target.closest("[data-go]");
  if(!row) return;
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  if(e.target.closest(ROWCTL)) return;
  const go=row.dataset.go; if(go) location.hash=go;
});

document.addEventListener("click",e=>{
  const t=e.target.closest("[data-mkscope],[data-mkcount],[data-mkmode],[data-mkstart],[data-mkpick],[data-mkgoto],[data-mkmark],[data-mksubmit],[data-mkreset],[data-clearmistake],[data-reveal],[data-grade],[data-rcprev],[data-rcnext],[data-rcstart],[data-rcfinish],[data-rcagain],[data-tstat],[data-tick],[data-chapwatch],[data-quiz],[data-num],[data-mock],[data-close],[data-opt],[data-mopt],[data-bookmark],[data-state],[data-deltask],#startT,#stopT,#copyKey,#linkKey,#logPaper,#addTask,#exportData");
  if(!t) return;
  const d=t.dataset;
  if(d.tick){
    const [id,key]=d.tick.split(":");
    if(id==="task"){ const task=(S.tasks||[]).find(x=>x.id===key); if(task){ task.done=!task.done; save(); render(); } return; }
    if(key==="watch"){ const c=chapterById(id); if(c) setChapterWatch(c,!ticked(c,"watch")); render(); return; }
    if(key.indexOf("topic")>-1){ S.ticks[d.tick]=!S.ticks[d.tick]; save(); render(); return; }
    S.ticks[d.tick]=!S.ticks[d.tick]; save(); render(); return;
  }
  if(d.mkscope){ mkScope=d.mkscope; render(); return; }
  if(d.mkcount){ mkCount=+d.mkcount; mkMinutes=mkCount; render(); return; }
  if(d.mkmode){ mkMode=d.mkmode; render(); return; }
  if(d.mkstart){ mkStart(mkScope,mkCount,mkMode); return; }
  if(d.mkpick!==undefined){ MK.answers[MK.i]=+d.mkpick; render(); return; }
  if(d.mkgoto!==undefined){ const i=+d.mkgoto; if(i>=0&&i<MK.qs.length){ MK.i=i; render(); } return; }
  if(d.mkmark!==undefined){ MK.marks[MK.i]=!MK.marks[MK.i]; render(); return; }
  if(d.mksubmit){ if(confirm("Submit this paper now?")) mkFinish(); return; }
  if(d.mkreset){ MK=null; render(); return; }
  if(d.clearmistake){ const [chap,q]=d.clearmistake.split("|");
    S.errors=(S.errors||[]).filter(x=>!(x.chap===chap&&x.q===q)); save(); render(); toast("Cleared"); return; }
  if(d.reveal){ RS.shown=true; render(); return; }
  if(d.rcprev){ if(RS.i>0){ RS.i--; RS.shown=!!(RS.deck[RS.i]&&RS.graded[RS.deck[RS.i].id]); render(); } return; }
  if(d.rcnext){ if(RS.i<RS.deck.length-1){ RS.i++; RS.shown=!!(RS.deck[RS.i]&&RS.graded[RS.deck[RS.i].id]); render(); } return; }
  if(d.rcstart){ const [cid,t]=String(d.rcstart).split(":"); rcStart(cid,t); return; }
  if(d.rcfinish){ RS.finish=true; render(); return; }
  if(d.rcagain){ const sc=RS.scope.split("|"); rcStart(sc[0],sc[1]===""?undefined:sc[1]); return; }
  if(d.grade){ const card=RS.deck[RS.i];
    if(card){ gradeCard(card,d.grade); RS.graded[card.id]=d.grade; RS.shown=true;
      if(RS.i<RS.deck.length-1){ RS.i++; RS.shown=!!RS.graded[RS.deck[RS.i].id]; }
    }
    render(); return; }
  if(d.tstat){ const [id,i]=d.tstat.split(":"); const c=chapterById(id);
    if(c) setTstatus(c,+i,(tstatus(c,+i)+1)%4);
    render(); return; }
  if(d.chapwatch){ const c=chapterById(d.chapwatch); setChapterWatch(c,!ticked(c,"watch")); render(); return; }
  if(d.quiz){ openQuiz(d.quiz); return; }
  if(d.num){ openNum(d.num); return; }
  if(d.mock){ startMock(d.mock); return; }
  if(d.close!==undefined){ closeSheet(); return; }
  if(d.opt!==undefined){ answer(+d.opt); return; }
  if(d.mopt!==undefined){ mockAnswer(+d.mopt); return; }
  if(d.bookmark){ S.bookmarks[d.bookmark]=!S.bookmarks[d.bookmark]; save(); render(); toast(S.bookmarks[d.bookmark]?"Bookmarked":"Bookmark removed"); return; }
  if(d.state){ const [id,st]=d.state.split(":"); S.chapState=S.chapState||{};
    if(st==="reset"){ delete S.chapState[id]; } else S.chapState[id]=st==="understood"?"Understood":"Needs revision";
    save(); render(); return; }
  if(d.deltask){ S.tasks=(S.tasks||[]).filter(x=>x.id!==d.deltask); save(); render(); return; }
  if(t.id==="startT"){ startTimer(); return; }
  if(t.id==="stopT"){ stopTimer(); return; }
  if(t.id==="copyKey"){ navigator.clipboard&&navigator.clipboard.writeText(S.key||""); toast("Key copied"); return; }
  if(t.id==="linkKey"){ const v=($("#keyPaste").value||"").trim().toUpperCase(); if(v.length<10) return toast("That key looks short");
    S.key=v; store(LS,JSON.stringify(S)); pull().then(()=>{ toast("Linked"); render(); }); return; }
  if(t.id==="logPaper"){ const name=($("#pName").value||"Paper").trim();
    const r=parseInt($("#pRight").value||"0",10)||0, w=parseInt($("#pWrong").value||"0",10)||0;
    S.papers=S.papers||[]; S.papers.push({t:Date.now(),name,right:r,wrong:w,score:r*4-w}); save(); render(); toast("Logged "+(r*4-w)+" marks"); return; }
  if(t.id==="addTask"){ const text=($("#taskText").value||"").trim(); if(!text) return toast("Write the task first");
    S.tasks=S.tasks||[]; S.tasks.push({id:"t"+Date.now(),text,due:($("#taskDate").value||""),done:false}); save(); render(); return; }
  if(t.id==="exportData"){ const blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="lockin-record.json"; a.click(); return; }
});
document.addEventListener("input",e=>{
  if(e.target.id==="searchBox"){
    searchQ=e.target.value;
    const out=document.getElementById("searchOut");
    if(out) out.innerHTML=searchHTML(searchQ);
    return;
  }
  const t=e.target.closest("[data-note]");
  if(!t) return;
  S.notes=S.notes||{};
  const v=t.value;
  if(v.trim()) S.notes[t.dataset.note]=v; else delete S.notes[t.dataset.note];
  clearTimeout(window._nt);
  window._nt=setTimeout(()=>{ store(LS,JSON.stringify(S)); queuePush(); const st=document.getElementById("noteState"); if(st) st.textContent=v.trim()?"saved":"empty"; },600);
});
window.addEventListener("hashchange",()=>{ render(); window.scrollTo(0,0); });
window.addEventListener("load",()=>{ if(window.UI) UI.typeset(document); });
/* resize must not re-render: on a phone the address bar collapsing fires it while scrolling,
   and a full re-render mid-scroll blanks the page. Only a real breakpoint flip needs new markup. */
const layoutMode=()=>window.matchMedia("(min-width:820px)").matches?"desk":"mob";
let lastLayoutMode=layoutMode();
window.addEventListener("resize",()=>{
  clearTimeout(window._rz);
  window._rz=setTimeout(()=>{ const m=layoutMode(); if(m===lastLayoutMode) return; lastLayoutMode=m; render(); },200);
});

/* ---------- crash log: bounded, survives the reload ---------- */
const CRASH_KEY="lockin.crashlog";
function logCrash(kind,msg,stack,extra){
  try{
    const log=JSON.parse(store(CRASH_KEY)||"[]");
    log.push({t:new Date().toISOString(),kind,msg:String(msg==null?"":msg).slice(0,300),stack:String(stack||"").slice(0,900),route:location.hash||"#/",extra:extra||null});
    while(log.length>8) log.shift();
    localStorage.setItem(CRASH_KEY,JSON.stringify(log));
  }catch(e){}
}
window.addEventListener("error",e=>{ if(e&&e.message) logCrash("error",e.message,e.error&&e.error.stack); });
window.addEventListener("unhandledrejection",e=>{ const r=e&&e.reason; logCrash("rejection",(r&&r.message)||String(r||""),r&&r.stack); });

/* ---------- boot ---------- */
(function boot(){
  try{
    if(!S.key){ S.key=newKey(); store(LS,JSON.stringify(S)); }
    try{
      const prev=JSON.parse(store("lockin.session")||"null");
      if(prev&&prev.start) logCrash("session","previous session ended without unload",null,prev);
      localStorage.setItem("lockin.session",JSON.stringify({start:Date.now(),route:location.hash||"#/"}));
      window.addEventListener("pagehide",()=>{ try{ localStorage.removeItem("lockin.session"); }catch(e){} });
    }catch(e){}
    if(S.timer&&S.timer.on) timerState=S.timer;
    if(!location.hash) location.replace("#/");
    render();
    loadTopics().then(()=>loadSets());
    pull();
    setInterval(()=>{ if(remoteOk===false) pull(); },60000);
    document.addEventListener("visibilitychange",()=>{ if(!document.hidden) pull(); });
  }catch(e){
    $("#app").innerHTML='<pre style="padding:24px;color:#A4483C;white-space:pre-wrap">Boot error: '+esc(e.message)+'\n'+esc((e.stack||"").split("\n").slice(0,3).join("\n"))+'</pre>';
  }
})();
