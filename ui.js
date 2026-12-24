/* Lock In — shared component layer.
   Every screen builds from these so later pages are assembly, not bespoke markup.
   All functions return HTML strings; none of them touch state. */
const UI = (()=>{
  const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const reduce = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tile(n,l,sub){
    return `<div class="tile"><div class="n">${esc(n)}</div><div class="l">${esc(l)}</div>${sub?`<div class="tile-sub">${esc(sub)}</div>`:""}</div>`;
  }
  function ring(pct,label){
    const p = pct==null?"—":Math.round(pct);
    return `<div class="ring" style="--p:${pct==null?0:pct}" aria-label="${p} percent"><b>${label!=null?esc(label):(pct==null?"—":p+"%")}</b></div>`;
  }
  function bar(pct){
    return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(pct||0)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(0,Math.min(100,pct||0))}%"></i></div>`;
  }
  function chip(text,kind){
    return `<span class="chip${kind?" "+kind:""}">${esc(text)}</span>`;
  }
  function section(title,right,inner){
    return `<div class="section"><div class="section-head"><h2>${esc(title)}</h2>${right||""}</div>${inner}</div>`;
  }
  function empty(text,action){
    return `<div class="empty"><img class="char-empty" alt="" width="260" height="225" loading="lazy" decoding="async" src="img/empty-d1x.png" srcset="img/empty-d1x.png 1x, img/empty-d2x.png 2x"><p>${esc(text)}</p>${action?`<div class="row" style="margin-top:12px;justify-content:center">${action}</div>`:""}</div>`;
  }
  function list(rows){
    return `<div class="list">${rows&&rows.length?rows.join(""):empty("Nothing here yet.")}</div>`;
  }
  function row(title,sub,right,href){
    return `<div class="item"><div class="body"><div class="t">${href?`<a href="${href}">${esc(title)}</a>`:esc(title)}</div>
      ${sub?`<div class="s">${sub}</div>`:""}</div>${right||""}</div>`;
  }
  function button(label,opts){
    const o=opts||{};
    const cls="btn"+(o.ghost?" ghost":"")+(o.small?" sm":"");
    const attrs=o.href?`href="${o.href}"`:(o.id?`id="${o.id}"`:"");
    const tag=o.href?"a":"button";
    return `<${tag} class="${cls}" ${attrs}${o.data?` ${o.data}`:""}>${esc(label)}</${tag}>`;
  }
  /* Entrance + progress animation. Called once per render with the page root. */
  function animate(root){
    if(!root) return;
    const still=reduce();
    const kids=[...root.children].slice(0,8);
    kids.forEach((el,i)=>{
      if(still) return;
      el.style.animationDelay=Math.min(i*45,270)+"ms";
    });
    if(still) return;
    requestAnimationFrame(()=>{
      root.querySelectorAll(".bar i").forEach(el=>{
        el.style.transform="scaleX(0)";
        requestAnimationFrame(()=>{ el.style.transform="scaleX(1)"; });
      });
      root.querySelectorAll(".ring").forEach(el=>{
        const p=el.style.getPropertyValue("--p");
        if(p==="" ) return;
        el.style.setProperty("--p","0");
        requestAnimationFrame(()=>{ el.style.setProperty("--p",p); });
      });
    });
  }
  /* Tab panels: a short cross-fade so switching tabs does not feel like a page reload. */
  function animateTab(root){
    if(!root||reduce()) return;
    const panel=root.querySelector(".tabpanel")||root;
    panel.classList.add("tab-in");
  }

  /* ---------- illustration language ----------
     Original shapes, one style: rounded forms, no outlines, pastel fills,
     each one says what the screen is about rather than decorating it. */
  const ART = {
    atom: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <g fill="none" stroke="var(--art,#2B2E28)" stroke-width="16" stroke-linecap="round" opacity=".55">
        <ellipse cx="100" cy="100" rx="72" ry="30"/>
        <ellipse cx="100" cy="100" rx="72" ry="30" transform="rotate(60 100 100)"/>
        <ellipse cx="100" cy="100" rx="72" ry="30" transform="rotate(120 100 100)"/>
      </g>
      <circle cx="100" cy="100" r="26" fill="var(--art,#2B2E28)"/>
      <circle cx="100" cy="100" r="10" fill="#F7F6F1"/>
      <circle cx="168" cy="100" r="13" fill="var(--art,#2B2E28)"/>
      <circle cx="60" cy="163" r="10" fill="var(--art,#2B2E28)"/>
    </svg>`,
    flask: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M74 30h52v42l40 76a18 18 0 0 1-16 26H50a18 18 0 0 1-16-26l40-76z" fill="var(--art,#2B2E28)" opacity=".16"/>
      <path d="M64 112h72l26 50a16 16 0 0 1-14 24H52a16 16 0 0 1-14-24z" fill="var(--art,#2B2E28)" opacity=".55"/>
      <rect x="70" y="20" width="60" height="20" rx="10" fill="var(--art,#2B2E28)"/>
      <circle cx="88" cy="136" r="9" fill="#F7F6F1" opacity=".8"/>
      <circle cx="116" cy="154" r="6" fill="#F7F6F1" opacity=".6"/>
      <circle cx="104" cy="122" r="5" fill="#F7F6F1" opacity=".5"/>
    </svg>`,
    solids: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="64" cy="72" r="38" fill="var(--art,#2B2E28)" opacity=".45"/>
      <path d="M132 40l48 84h-96z" fill="var(--art,#2B2E28)" opacity=".6"/>
      <rect x="92" y="112" width="82" height="60" rx="16" fill="var(--art,#2B2E28)" opacity=".3"/>
      <circle cx="46" cy="148" r="22" fill="var(--art,#2B2E28)" opacity=".22"/>
    </svg>`,
    cap: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M100 44l86 34-86 34-86-34z" fill="var(--art,#2B2E28)" opacity=".85"/>
      <path d="M46 96v36c0 16 24 28 54 28s54-12 54-28V96" fill="var(--art,#2B2E28)" opacity=".35"/>
      <circle cx="182" cy="84" r="9" fill="var(--art,#2B2E28)"/>
      <path d="M182 84v34" stroke="var(--art,#2B2E28)" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    </svg>`,
    clock: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="68" fill="var(--art,#2B2E28)" opacity=".2"/>
      <circle cx="100" cy="100" r="68" fill="none" stroke="var(--art,#2B2E28)" stroke-width="12" opacity=".55"/>
      <path d="M100 60v44l30 20" fill="none" stroke="var(--art,#2B2E28)" stroke-width="13" stroke-linecap="round" opacity=".8"/>
    </svg>`
  };
  const SCENE = {
    lav: `<svg viewBox="0 0 300 240" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="pNuc" cx="46%" cy="34%" r="66%"><stop offset="0" stop-color="#FFFDF7"/><stop offset=".48" stop-color="#A594D8"/><stop offset="1" stop-color="#54457F"/></radialGradient>
        <linearGradient id="pWave" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E7CC3" stop-opacity=".95"/><stop offset="1" stop-color="#5B4B8A" stop-opacity=".2"/></linearGradient>
        <linearGradient id="pOrb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B79BE"/><stop offset="1" stop-color="#392D5C"/></linearGradient>
        <radialGradient id="pShadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#241E38" stop-opacity=".3"/><stop offset="1" stop-color="#241E38" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="150" cy="200" rx="112" ry="26" fill="url(#pShadow)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="url(#pOrb)" stroke-width="14" opacity=".7" transform="rotate(-14 150 118)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="#CFC3EC" stroke-width="4" opacity=".55" transform="rotate(-14 150 118)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="url(#pOrb)" stroke-width="14" opacity=".5" transform="rotate(46 150 118)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="#CFC3EC" stroke-width="4" opacity=".4" transform="rotate(46 150 118)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="url(#pOrb)" stroke-width="14" opacity=".85" transform="rotate(104 150 118)"/>
      <ellipse cx="150" cy="118" rx="96" ry="38" stroke="#DED6F2" stroke-width="4" opacity=".6" transform="rotate(104 150 118)"/>
      <circle cx="248" cy="62" r="11" fill="#392D5C"/><circle cx="244.5" cy="58.5" r="3.2" fill="#EFEAFB" opacity=".85"/>
      <circle cx="60" cy="178" r="8" fill="#392D5C" opacity=".85"/><circle cx="57.6" cy="175.6" r="2.2" fill="#EFEAFB" opacity=".7"/>
      <circle cx="150" cy="118" r="31" fill="url(#pNuc)"/>
      <circle cx="140" cy="107" r="8" fill="#FFFDF7" opacity=".62"/>
      <path d="M8 214c22 0 22-26 44-26s22 26 44 26 22-26 44-26 22 26 44 26 22-26 44-26" stroke="url(#pWave)" stroke-width="7" stroke-linecap="round"/>
    </svg>`,
    olive: `<svg viewBox="0 0 300 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cLiq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4BF76"/><stop offset="1" stop-color="#66721F"/></linearGradient>
        <linearGradient id="cGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF7" stop-opacity=".9"/><stop offset="1" stop-color="#E7E9D8" stop-opacity=".35"/></linearGradient>
        <radialGradient id="cShadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2F3612" stop-opacity=".28"/><stop offset="1" stop-color="#2F3612" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="152" cy="204" rx="96" ry="22" fill="url(#cShadow)"/>
      <g stroke="#3F4A16" stroke-width="10" opacity=".4" stroke-linejoin="round">
        <path d="M212 44l26 15v30l-26 15-26-15V59z"/>
        <path d="M238 89l26 15v30l-26 15-26-15v-30z"/>
      </g>
      <g stroke="#AEB97A" stroke-width="3.5" opacity=".6" stroke-linejoin="round" fill="none">
        <path d="M212 44l26 15v30l-26 15-26-15V59z"/>
        <path d="M238 89l26 15v30l-26 15-26-15v-30z"/>
      </g>
      <path d="M150 26c-9 0-16 7-16 15 0 5 2 8 2 12v12l-30 62c-8 17 4 34 22 34h44c18 0 30-17 22-34l-30-62V53c0-4 2-7 2-12 0-8-7-15-16-15z" fill="url(#cGlass)" stroke="#3F4A16" stroke-width="7"/>
      <path d="M120 138h60c6 12-2 23-16 23h-28c-14 0-22-11-16-23z" fill="url(#cLiq)"/>
      <path d="M126 140h48" stroke="#D9E0AC" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>
      <circle cx="140" cy="152" r="6.5" fill="#FFFDF7" opacity=".72"/>
      <circle cx="164" cy="145" r="4.5" fill="#FFFDF7" opacity=".6"/>
      <circle cx="152" cy="128" r="3.5" fill="#66721F" opacity=".65"/>
      <path d="M104 32h12M184 32h12" stroke="#3F4A16" stroke-width="6" stroke-linecap="round" opacity=".45"/>
    </svg>`,
    peach: `<svg viewBox="0 0 300 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2683A" stop-opacity=".6"/><stop offset="1" stop-color="#C2683A" stop-opacity=".1"/></linearGradient>
        <linearGradient id="mCube" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE0CE"/><stop offset="1" stop-color="#CF8158"/></linearGradient>
        <linearGradient id="mBall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3C6A6"/><stop offset="1" stop-color="#D08A5F"/></linearGradient>
        <radialGradient id="mShadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4A2513" stop-opacity=".26"/><stop offset="1" stop-color="#4A2513" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="150" cy="206" rx="118" ry="22" fill="url(#mShadow)"/>
      <path d="M14 196c34-58 66-58 96 0" stroke="#A9572C" stroke-width="6" opacity=".5" stroke-linecap="round"/>
      <path d="M14 196c34-58 66-58 96 0z" fill="url(#mShade)"/>
      <path d="M14 196c34-58 66-58 96 0" stroke="#E9B493" stroke-width="2.5" opacity=".5" stroke-linecap="round" transform="translate(0 -5)"/>
      <path d="M176 92l44-22 44 22v44l-44 22-44-22z" fill="url(#mCube)"/>
      <path d="M176 92l44 22 44-22" stroke="#A9572C" stroke-width="5" opacity=".45"/>
      <path d="M176 92l44 22 44-22" stroke="#FBE6D8" stroke-width="2" opacity=".7"/>
      <path d="M220 114v44" stroke="#A9572C" stroke-width="5" opacity=".3"/>
      <circle cx="96" cy="70" r="34" fill="url(#mBall)"/>
      <circle cx="85" cy="59" r="11" fill="#FFF6EE" opacity=".7"/>
      <path d="M196 190c18-14 36-14 54 0" stroke="#A9572C" stroke-width="6" opacity=".4" stroke-linecap="round"/>
    </svg>`
  };
  const TONE = {"xii-phy":"lav","xi-phy":"lav","xii-chem":"olive","xi-chem":"olive","xii-math":"peach","xi-math":"peach"};
  function toneFor(subjectId){ return TONE[subjectId]||"butter"; }
  function artFor(subjectId){
    if(subjectId==="potato"){
      return `<img class="char" alt="" width="520" height="463" decoding="async"
        src="img/potato-d1x.png" srcset="img/potato-d1x.png 1x, img/potato-d2x.png 2x">`;
    }
    if(subjectId==="prims"){
      return `<img class="char prims" alt="" width="520" height="476" decoding="async"
        src="img/prims-d1x.png" srcset="img/prims-d1x.png 1x, img/prims-d2x.png 2x">`;
    }
    const t=toneFor(subjectId);
    const n = t==="olive" ? "fun" : t==="peach" ? "cmp" : "mag";
    return `<img class="char" alt="" width="520" height="520" decoding="async"
      src="img/${n}-d1x.png" srcset="img/${n}-d1x.png 1x, img/${n}-d2x.png 2x">`;
  }
  function artGlyph(subjectId){
    if(!subjectId) return ART.atom;
    if(/chem/.test(subjectId)) return ART.flask;
    if(/math/.test(subjectId)) return ART.solids;
    if(/phy/.test(subjectId)) return ART.atom;
    return ART.cap;
  }
  /* One hero block per screen: the number that matters, in colour. */
  function hero(o){
    return `<div class="hero-wrap">
    <section class="hero tone-${o.tone||"lav"}">
      <div class="hero-copy">
        ${o.eyebrow?`<p class="eyebrow">${esc(o.eyebrow)}</p>`:""}
        ${o.big!=null?`<div class="hero-head"><div class="hero-big">${esc(o.big)}${o.unit?` <span>${esc(o.unit)}</span>`:""}</div><div class="hero-art-m">${o.art||""}</div></div>`:""}
        ${o.title?`<h2 class="hero-title${o.serifTitle?" hero-title-serif":""}">${esc(o.title)}</h2>`:""}
        ${o.sub?`<p class="hero-sub">${esc(o.sub)}</p>`:""}
        ${o.actions?`<div class="row" style="margin-top:14px;flex-wrap:wrap">${o.actions}</div>`:""}
      </div>
    </section>
    <div class="hero-scene" aria-hidden="true">${o.art||""}</div>
    </div>`;
  }


  /* ---------- equations ----------
     Notes carry equations as readable plain text. Typeset them with KaTeX at render
     time, converting only the patterns we can convert safely; anything that fails
     falls back to the plain string rather than showing a broken formula. */
  const MATH_WORDS={sin:1,cos:1,tan:1,sec:1,cosec:1,csc:1,cot:1,sinh:1,cosh:1,tanh:1,log:1,ln:1,exp:1,sqrt:1,max:1,min:1,lim:1,mod:1,rms:1,emf:1,avg:1,deg:1,rad:1,det:1,adj:1,tr:1,re:1,im:1,ph:1,pka:1,pkb:1,ka:1,kb:1,kw:1,kc:1,kp:1,kf:1,cm:1,mm:1,nm:1,km:1,kg:1,mol:1,ml:1,atm:1,bar:1,ev:1,mev:1,kev:1,kwh:1,kcal:1,cal:1,hz:1,khz:1,mhz:1,ghz:1,pa:1,kpa:1,mpa:1,ohm:1,amu:1,u:1,na:1,n0:1,kx:1,dx:1,dy:1,dt:1,du:1,dv:1};
  const GREEK={alpha:"\\alpha",beta:"\\beta",gamma:"\\gamma",delta:"\\delta",Delta:"\\Delta",epsilon:"\\epsilon",theta:"\\theta",Theta:"\\Theta",lambda:"\\lambda",Lambda:"\\Lambda",mu:"\\mu",nu:"\\nu",pi:"\\pi",Pi:"\\Pi",rho:"\\rho",sigma:"\\sigma",Sigma:"\\Sigma",tau:"\\tau",phi:"\\phi",Phi:"\\Phi",omega:"\\omega",Omega:"\\Omega",hbar:"\\hbar"};
  function sqrtFix(t){
    let i=t.indexOf("sqrt(");
    while(i>=0){
      let depth=0,j=i+4,close=-1;
      for(;j<t.length;j++){ if(t[j]==="(") depth++; else if(t[j]===")"){ depth--; if(depth===0){ close=j; break; } } }
      if(close<0) break;
      const inner=sqrtFix(t.slice(i+5,close));
      t=t.slice(0,i)+"\\sqrt{"+inner+"}"+t.slice(close+1);
      i=t.indexOf("sqrt(",i+5);
    }
    return t;
  }
  const PROSE=/\b(and|the|can|each|when|then|with|from|for|is|are|of|to|in|at|that|this|which|between|where|while|both|only|not)\b/i;
  function toTex(s){
    let t=String(s);
    t=sqrtFix(t);
    t=t.replace(/\^\s*\(([^()]*)\)/g,"^{$1}");
    t=t.replace(/\^\s*(-?\d+(?:\.\d+)?)/g,"^{$1}");
    t=t.replace(/\b(sin|cos|tan|log|ln|exp)\b/g,"\\$1");
    t=t.replace(/([A-Za-z])\(([A-Za-z]{1,4})\)/g,"$1_{$2}");
    t=t.replace(/\b([A-Za-z][A-Za-z]+)\b/g,(m,w)=>GREEK[w]||m);
    t=t.replace(/\*/g,"\\cdot ");
    return t;
  }
  const TEX_CACHE=new Map();
  function texHTML(tex,display){
    const k=(display?"D":"I")+tex;
    let v=TEX_CACHE.get(k);
    if(v===undefined){
      try{ v=katex.renderToString(tex,{throwOnError:true,displayMode:display}); }
      catch(e){ v=null; }
      TEX_CACHE.set(k,v);
    }
    return v;
  }
  function typeset(root){
    if(!root||typeof katex==="undefined") return;
    root.querySelectorAll("[data-texd]").forEach(el=>{
      if(el.dataset.texed) return;
      const tex=el.getAttribute("data-texd");
      const html=texHTML(tex,true);
      if(html){ el.innerHTML=html; el.dataset.texed="1"; }
      else el.textContent=tex;
    });
    root.querySelectorAll(".formula").forEach(el=>{
      if(el.dataset.texed) return;
      const raw=el.textContent.trim();
      if(!raw) return;
      if(raw.split(/\s+/).length>16) return;
      const groups=raw.match(/\([^()]*\)/g)||[];
      if(groups.some(g=>g.length>6)) return;
      if(/^(for|in|a|an|the|if|when|while|at|as|this|that|there|every|most|two|three)\b/i.test(raw)) return;
      const long=(raw.match(/\b[a-z]{5,}\b/g)||[]).filter(w=>!/^(sqrt|sinh|cosh|total|axial)$/.test(w));
      const bracketed=/[\[\]()]/.test(raw);
      if(long.length>=2&&!bracketed) return;
      if(long.length>=4) return;
      /* every word must be a maths token, a single letter or a short symbol name,
         otherwise the string is prose and stays exactly as it was written */
      const words=raw.match(/[A-Za-z]+/g)||[];
      const prose=words.some(w=>w.length>1&&!MATH_WORDS[w.toLowerCase()]&&!/^[A-Z]{1,3}$/.test(w));
      if(prose) return;
      const html=texHTML(toTex(raw),false);
      if(html){ el.innerHTML=html; el.dataset.texed="1"; el.classList.add("texed"); }
    });
  }

  return {esc,tile,ring,bar,chip,section,empty,list,row,button,animate,animateTab,reduce,ART,SCENE,hero,toneFor,artFor,artGlyph,typeset,toTex};
})();
window.UI = UI;
