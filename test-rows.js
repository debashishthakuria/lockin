/* Headless test for whole-row hit areas. Not shipped. */
const fs=require("fs");
const {JSDOM}=require("jsdom");
const html=fs.readFileSync("index.html","utf8");
const dom=new JSDOM(html,{url:"https://example.test/?nosync=1",pretendToBeVisual:true,runScripts:"outside-only"});
const w=dom.window;
w.matchMedia=()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
w.fetch=()=>Promise.reject(new Error("offline in test"));
w.scrollTo=()=>{}; w.requestAnimationFrame=cb=>setTimeout(cb,0); w.confirm=()=>true;
const files=["data.js","bank.js","bank2.js","bank3.js","notes.js","summaries.js","formulas.js","cards.js","ui.js","app.js"];
let bundle=""; for(const f of files) bundle+="\n/* "+f+" */\n"+fs.readFileSync(f,"utf8");
w.eval(bundle);
function go(h){ w.location.hash=h; w.render(); return w.document; }
function click(el){ el.dispatchEvent(new w.MouseEvent("click",{bubbles:true,cancelable:true,button:0})); }
function press(el){ el.dispatchEvent(new w.MouseEvent("pointerdown",{bubbles:true,cancelable:true,button:0})); }
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };

/* 1. subject chapter rows */
let d=go("#/subjects/physics");
let rows=[...d.querySelectorAll(".item[data-go]")];
ok(rows.length>=15,`subject page chapter rows carry data-go (${rows.length})`);
ok(rows[0].dataset.go.startsWith("#/subjects/physics/"),"row go target: "+rows[0].dataset.go);
w.location.hash="#/subjects/physics";
click(rows[1].querySelector(".chip"));
ok(w.location.hash===rows[1].dataset.go,"click on a chip inside the row navigates ("+w.location.hash+")");

/* 2. tick inside the row must not navigate */
d=go("#/subjects/physics"); rows=[...d.querySelectorAll(".item[data-go]")];
const tickRow=rows.find(r=>r.querySelector("[data-tick]"));
ok(!!tickRow,"a chapter row has a tick control");
const before=w.location.hash; const st=JSON.parse(w.localStorage.getItem("lockin.v1")||"{}");
const tickKey=tickRow.querySelector("[data-tick]").dataset.tick;
click(tickRow.querySelector("[data-tick]"));
const after=JSON.parse(w.localStorage.getItem("lockin.v1")||"{}");
ok(w.location.hash===before,"clicking the tick does not navigate ("+w.location.hash+")");
ok(JSON.stringify(after.ticks)!==JSON.stringify(st.ticks),"clicking the tick still toggles ("+tickKey+")");

/* 3. pressed state */
d=go("#/subjects/physics"); rows=[...d.querySelectorAll(".item[data-go]")];
press(rows[0].querySelector(".chip"));
ok(rows[0].classList.contains("pressed"),"pointerdown adds .pressed to the row");
w.document.dispatchEvent(new w.MouseEvent("pointerup",{bubbles:true}));
ok(!rows[0].classList.contains("pressed"),"pointerup clears .pressed");
const tickBtn=rows.find(r=>r.querySelector("[data-tick]")).querySelector("[data-tick]");
press(tickBtn);
ok(!tickBtn.closest(".item").classList.contains("pressed"),"pressing the tick does not press the row");

/* 4. practice rows: body navigates, Start button does not */
d=go("#/practice"); const prows=[...d.querySelectorAll(".item[data-go]")];
ok(prows.length>0,`practice chapter rows carry data-go (${prows.length})`);
ok(!!prows[0].querySelector("[data-quiz]"),"practice row has its own Start control");
w.location.hash="#/practice";
click(prows[0].querySelector(".chip"));
ok(w.location.hash===prows[0].dataset.go,"practice row body navigates ("+w.location.hash+")");

/* 5. recall topic rows: whole row starts the test */
d=go("#/recall/physics/x12p3"); const trows=[...d.querySelectorAll(".item.rcrow[data-rcstart]")];
ok(trows.length>0,`recall topic rows start the test from anywhere (${trows.length})`);
w.location.hash="#/recall/physics/x12p3";
click(trows[0].querySelector(".chip"));
const afterRow=w.document.body.innerHTML;
ok(/rc-card|Grade|Show answer/.test(afterRow),"clicking a recall topic row starts a session");
ok(!/Choose what to test yourself on/.test(afterRow),"the picker is replaced by the session");

/* 6. videos rows */
d=go("#/videos"); const vrows=[...d.querySelectorAll(".vid[data-go]")];
ok(vrows.length>0,`video rows carry data-go (${vrows.length})`);
w.location.hash="#/videos";
click(vrows[0].querySelector(".chip"));
ok(w.location.hash===vrows[0].dataset.go,"video row body navigates ("+w.location.hash+")");

/* 7. anchor inside a row still wins, and no double navigation */
d=go("#/subjects/physics"); rows=[...d.querySelectorAll(".item[data-go]")];
const a=rows[0].querySelector("a"); w.location.hash="#/subjects/physics";
click(a);
ok(w.location.hash==="#/subjects/physics","row handler leaves the title link to the browser (no hijack)");

console.log(fails?`\n${fails} FAILURES`:"\nall row tests passed");
process.exit(fails?1:0);
