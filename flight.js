(()=>{
const css=document.createElement("style");css.textContent=`
.pg{text-align:center;margin:44px 0 110px}
.route{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:28px;margin:12px 0}
.bars{height:36px;margin-top:12px;background:repeating-linear-gradient(90deg,var(--ink) 0 3px,#0000 3px 6px,var(--ink) 6px 11px,#0000 11px 14px)}
.flaps{background:var(--ink);border-radius:18px;padding:16px;box-shadow:7px 7px 0 var(--blue);width:min(100%,400px)}
.row{display:flex;justify-content:center;gap:4px;margin:8px 0}
.row b{width:30px;height:44px;display:grid;place-items:center;font-size:26px;color:var(--lemon);background:linear-gradient(#2b2540 49%,var(--ink) 49% 52%,#2b2540 52%);border-radius:5px}
.row b.f{animation:flap .05s}@keyframes flap{from{scale:1 .1}}
.bag{display:block;width:100%;margin:14px 0;background:var(--white);touch-action:pan-y}
.bag:nth-child(even){background:var(--pink)}
.win{width:min(78vw,300px);aspect-ratio:3/4;margin:10px auto;border:14px solid var(--white);outline:3px solid var(--ink);border-radius:48%/36%;overflow:hidden;position:relative;background:linear-gradient(var(--blue),var(--lilac));box-shadow:8px 8px 0 3px var(--ink);cursor:pointer}
.win img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:drift 3.2s both}
@keyframes drift{from{translate:100% 0;scale:1.2}25%{translate:0 0}to{scale:1}}
.win i{position:absolute;z-index:1;font-style:normal;font-size:54px;left:100%;animation:cloud 5s linear infinite;pointer-events:none}
@keyframes cloud{to{left:-30%}}
.mail{display:block;width:100%;height:200px;margin-top:20px;border-radius:14px;font-size:64px;border:12px solid transparent;background:linear-gradient(var(--white),var(--white)) padding-box,repeating-linear-gradient(45deg,var(--pink) 0 14px,var(--white) 14px 24px,var(--blue) 24px 38px,var(--white) 38px 48px) border-box;outline:3px solid var(--ink)}
.rise{animation:rise .9s cubic-bezier(.2,1.3,.4,1) both}@keyframes rise{from{opacity:0;translate:0 120px;scale:1 .2}}
.pass{min-height:250px;display:grid;place-items:center;background:var(--lemon)}
.cute{width:46px;height:46px;object-fit:cover;border:2px solid var(--ink);border-radius:50%;vertical-align:middle;margin-right:10px;background:var(--white)}
.mail .cute{width:110px;height:110px;margin:0;border-width:3px;rotate:-6deg}
.tick{display:flex;gap:12px;align-items:center;text-align:left;margin:12px 0;font-weight:800}.tick input{width:26px;height:26px;flex:none;accent-color:var(--blue)}
.tick.final{background:var(--lemon);border:3px dashed var(--ink);border-radius:12px;padding:12px}
.pg button:disabled{opacity:.45;cursor:not-allowed}
.mem{width:82%;margin:34px auto 10px;padding:10px 10px 6px;rotate:-3deg;position:relative}.mem.r{rotate:3deg}
.mem>img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;border:2px solid var(--ink);border-radius:8px}
.mem .pin{position:absolute;width:76px;height:76px;aspect-ratio:1;border-radius:50%;border:3px solid var(--ink);right:-22px;top:-30px;rotate:10deg}
.note2{background:var(--mint);margin:18px 0;rotate:2deg}.pass #stamp{margin:0;background:var(--white);animation:slam .6s both}
.plane{position:fixed;width:180px;left:-190px;top:70%;z-index:30;pointer-events:none}
`;css.textContent+=`
.pg.fit{margin:0 0 56px}.fit h2{font-size:clamp(26px,7vw,38px);margin-bottom:4px}
#mems{width:94vw;margin-left:50%;translate:-50%;display:flex;justify-content:center;align-items:flex-start;gap:2vw;padding-top:26px}
#mems .mem{width:min(27vw,34vh,280px);margin:0;padding:8px;cursor:pointer;rotate:-4deg;transition:.25s}
#mems .mem:nth-child(2){rotate:3deg;margin-top:26px}#mems .mem:nth-child(3){rotate:-2deg}
#mems .mem:hover{rotate:0deg;scale:1.05;z-index:2}
#mems .mem>b{display:block;font-size:18px;margin-top:4px}#mems .mem p{font-size:17px;line-height:1.15}
#mems .pin{width:28%;height:auto;right:-12px;top:-20px}
.wrap:has(.fit:not(.hide)){padding-top:14px;padding-bottom:0}
#story .fit .stk.big{width:min(40vw,17vh);margin:4px auto 6px;padding:5px}.fit>.hand{font-size:clamp(16px,2.6vh,22px)}
#mems{flex-wrap:nowrap;gap:2.5vw;padding-top:14px}
#mems .mem{width:min(28vw,23vh,210px);padding:6px}#mems .mem:nth-child(2){margin-top:12px}
#mems .mem>b{font-size:clamp(13px,2.2vh,17px)}#mems .mem p{font-size:clamp(12px,2.1vh,16px)}
.fit .tapes{margin:16px -20px 0;font-size:17px;padding:6px 0}
#zoom{position:fixed;inset:0;background:#14101fcc;z-index:19;display:grid;place-items:center;padding:16px;text-align:center}
#zoom .box{width:min(92vw,400px);animation:slam .5s both}#zoom img{max-width:100%;max-height:48vh;border-radius:8px;border:2px solid var(--ink)}
#zoom .note2{margin:8px 0 0;padding:8px;font-size:19px}`;
document.head.append(css);

const stk={};all("#story .stk.big").forEach(e=>stk[e.dataset.a]=e);
const tape=document.querySelector("#story .tapes"),btns=["again","gen","edit"].map($);
const wrap=document.querySelector("#story .wrap");wrap.replaceChildren();pages.length=0;
const pic=(src,c)=>{const m=el("img",c);/^(p\d|photo)\.jpeg$/.test(src)?setPic(m,src.split(".")[0]):m.src=src;m.alt="";return m};
function sec(title,art,html){const s=el("section","pg");s.append(el("h2","",title));if(stk[art])s.append(stk[art]);s.insertAdjacentHTML("beforeend",html);wrap.append(s);pages.push(s);return s}

const DONE=["Survived 2026, barely","Said “5 minutes” while still in bed","Made plans, then prayed they got cancelled","Typed “haha” with a dead straight face","Charged the phone at 2% like a surgery"];
sec("Certificate of renewal",'hello',`<p class="hand">wait wait. first, your 2026 report card</p><div class="box" id="checks">${DONE.map(t=>`<label class="tick"><input type="checkbox" checked disabled>${t}</label>`).join("")}<label class="tick final"><input type="checkbox" id="agree"><span id="oath"></span></label></div><button class="full" id="dl" disabled>Download certificate</button>`);
sec("Luggage check",'wrapped',`<p class="hand"><b id="hname"></b>, extra baggage will be charged. tap or swipe it off.</p><div id="bags"></div><p class="hand" id="left"></p>`);
const mem=sec("Memories, unfortunately",'coupon',`<p class="hand">straight from the gallery. tap a photo. no delete option.</p><div id="mems"></div>`);
mem.classList.add("fit");mem.append(tape);
sec("In-flight mail",'letter',`<button class="mail" id="mail" aria-label="Open your letter"><img class="cute" src="p2.jpeg" data-pic="p2" alt=""></button><div class="box hand hide" id="letter"></div>`);
const last=sec("Now landing",'seal',`<div class="box pass" id="pass"><button id="land">Stamp my passport</button></div><p class="hand" id="end"></p><p class="hand">love, <span id="from"></span></p><p class="hand" id="clock"></p>`);
const row=el("p");row.append(...btns);last.append(row);

/* luggage */
const BAGS=["overthinking at 2 a.m.","“I’ll start Monday”","replying three days late","doubting yourself"];
let count;
function bags(){const list=CUR.bags||BAGS;count=list.length;$("left").textContent=`${count} bags to drop`;$("bags").replaceChildren(...list.map(t=>{const b=el("button","bag",t);b.prepend(pic(`p${list.indexOf(t)+1}.jpeg`,"cute"));let x,gone;
 const toss=dir=>{if(gone)return;gone=true;b.animate({translate:`${dir*120}vw 0`,rotate:`${dir*30}deg`},{duration:500,easing:"ease-in",fill:"forwards"}).onfinish=()=>{b.style.visibility="hidden";$("left").textContent=--count?`${count} to go`:"all clear. this light only after exams ✨";if(!count)boom(innerWidth/2,innerHeight/2)}};
 b.onpointerdown=e=>x=e.clientX;b.onpointerup=e=>{if(Math.abs(e.clientX-x)>40)toss(Math.sign(e.clientX-x))};b.onclick=()=>toss(1);return b}))}

/* memories */
const MEM=[["Exhibit A","looking innocent. we know better."],["Exhibit B","zero thoughts, full confidence."],["Exhibit C","somehow still my favourite. annoying."]];
const AFTER=["Times you said “last one, promise”: too many.","Photos taken: 400. Usable: these 3.","Delete request: rejected."];
function zoom(u,i){const M=CUR.mem||MEM,A=CUR.after||AFTER;const o=el("div"),c=el("div","box"),m=pic(u);o.id="zoom";c.append(m,el("h2","",M[i][0]),el("p","hand",M[i][1]),el("div","box hand note2",A[i]));o.append(c);o.onclick=()=>o.remove();$("story").append(o)}
function memories(){const M=CUR.mem||MEM;$("mems").replaceChildren(...D.photos.map((u,i)=>{const c=el("div","box mem");c.tabIndex=0;c.setAttribute("role","button");c.append(pic(u),pic(`p${[5,1,4][i]}.jpeg`,"pin"),el("b","",M[i][0]),el("p","hand",M[i][1]));c.onclick=()=>zoom(u,i);c.onkeydown=e=>{if(e.key==="Enter")zoom(u,i)};return c}))}

/* certificate */
$("agree").onchange=()=>{$("dl").disabled=!$("agree").checked;if($("agree").checked)boom(innerWidth/2,innerHeight/2,60)};
$("dl").onclick=async()=>{await document.fonts.ready;const c=el("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d"),F="'Bricolage Grotesque',sans-serif",H="'Gochi Hand',cursive";
  const V={"#efe9ff":"--lilac","#14101f":"--ink","#ff6fb5":"--pink","#4b3bff":"--blue","#ffe552":"--lemon"};
 const C=c=>V[c]?getComputedStyle(document.documentElement).getPropertyValue(V[c]).trim():c;
 const box=(x,y,w,h,col)=>{g.fillStyle=C(col);g.fillRect(x,y,w,h);g.lineWidth=6;g.strokeStyle=C("#14101f");g.strokeRect(x,y,w,h)};
 const text=(t,y,size,font=F,col="#14101f")=>{g.fillStyle=C(col);g.textAlign="center";g.font=`800 ${size}px ${font}`;g.fillText(t,540,y,900)}; box(0,0,1080,1350,"#efe9ff");box(70,70,960,1230,"#14101f");box(50,50,960,1230,"#fff");box(50,50,960,230,"#ff6fb5");
 text("Certificate of Renewal",190,72);text("This certifies that",370,36);text(D.receiver,460,82,F,"#4b3bff");text("has been renewed for 2027, after completing:",530,34);
 (CUR.done||DONE).concat("Signed the 2027 agreement with "+D.sender).forEach((t,i)=>text("✓ "+t,620+i*62,38,H));
 box(330,1010,420,90,"#ffe552");text("NO REFUNDS",1072,44);text("issued by "+D.sender+", who is stuck with you",1180,40,H);
 const m=new Image();try{await new Promise(r=>setPic(m,"p6",r));g.drawImage(m,830,960,150,150)}catch(e){}
 const a=el("a");a.href=c.toDataURL("image/png");a.download="certificate-of-renewal.png";document.body.append(a);a.click();a.remove()};

/* letter + stamp */
$("mail").onclick=()=>{$("mail").classList.add("hide");$("letter").classList.remove("hide");$("letter").classList.add("rise");const c=Array.from(D.message);let i=0;clearInterval(typer);typer=setInterval(()=>{$("letter").textContent+=c[i++]||"";if(i>=c.length)clearInterval(typer)},40)};
const land=$("land");
land.onclick=()=>{const s=el("div","","ARRIVED 2027");s.id="stamp";$("pass").replaceChildren(s);$("pass").animate({translate:["0","-10px 6px","8px -4px","0"]},{duration:300,delay:350});setTimeout(()=>boom(innerWidth/2,innerHeight/2,80),350)};

/* boarding pass */
const top=document.querySelector("#ticket .top");
top.insertAdjacentHTML("beforeend",`<div class="route"><span>2026</span><img src="plane.png" alt="" width="48"><span>2027</span></div><p>Seat 1A, <b id="seat"></b> class</p><div class="bars"></div>`);
top.querySelector("h1").textContent="Boarding pass";top.querySelector("h1").style.fontSize="34px";

/* departure board */
const board=el("div","flaps"),skip=el("button","full","Skip");skip.style.maxWidth="160px";
const rows=[0,1,2].map(()=>board.appendChild(el("div","row")));
$("count").replaceChildren(el("h2","","Departures"),board,skip);
let timers=[],busy=false;
function flip(r,text){r.replaceChildren(...[...text].map((ch,i)=>{const b=el("b","",ch);let k=0;const t=setInterval(()=>{b.classList.remove("f");void b.offsetWidth;b.classList.add("f");if(++k>1+i/2){clearInterval(t);b.textContent=ch}else b.textContent="ABCDEFGHJKLMNPRSTUVXYZ"[Math.random()*22|0]},35);timers.push(t);return b}))}
function stopBoard(){timers.forEach(t=>{clearInterval(t);clearTimeout(t)});timers=[]}
function arrive(){stopBoard();busy=false;go("story");page(0)}
function takeoff(){const p=el("img","plane");p.src="plane.png";p.alt="";document.body.append(p);p.animate({translate:["0 0","140vw -80vh"]},{duration:1400,easing:"ease-in"}).onfinish=()=>p.remove()}
function depart(){go("count");flip(rows[0],"NY 2027");flip(rows[1],"BOARDING");
 [5,4,3,2,1].forEach((v,i)=>timers.push(setTimeout(()=>flip(rows[2],"IN "+v),i*600)));
 timers.push(setTimeout(()=>{flip(rows[1],"DEPARTED");flip(rows[2],"BYE 26");takeoff()},3100),setTimeout(arrive,4500))}
skip.onclick=arrive;
$("tear").onclick=()=>{if(busy)return;busy=true;play();$("ticket").classList.add("torn");timers.push(setTimeout(depart,800))};

reset=()=>{stopBoard();busy=false;clearInterval(typer);bags();$("agree").checked=false;$("dl").disabled=true;$("letter").textContent="";$("letter").classList.add("hide");$("mail").classList.remove("hide");$("pass").replaceChildren(land);$("ticket").classList.remove("torn");all(".maker").forEach(b=>b.classList.toggle("hide",!!viewId))};
render=d=>{D=d;applyPerson(d.rel);all("#checks .tick:not(.final)").forEach((l,i)=>l.lastChild.textContent=(CUR.done||DONE)[i]);$("gname").textContent=$("hname").textContent=d.receiver;$("from").textContent=d.sender;$("seat").textContent=d.rel;$("oath").textContent=(CUR.agree||"I agree to tolerate {n} for one more year").replace("{n}",()=>d.sender);$("end").textContent=CUR.end||"";all(".tapes span").forEach(s=>s.textContent=(CUR.tape||"new year ✺ 2027 ✺ ").repeat(8));reset();memories()};

const NEXT=["Check the baggage","Show the old photos","Read the letter","Time to land",""];
page=(i,push=true)=>{$("zoom")?.remove();cur=Math.max(0,Math.min(i,pages.length-1));pages.forEach((x,k)=>{x.classList.toggle("hide",k!==cur);x.classList.toggle("rv",k===cur);x.classList.toggle("in",k===cur)});
 $("back").style.visibility=cur?"visible":"hidden";$("next").style.visibility=NEXT[cur]?"visible":"hidden";$("next").textContent=NEXT[cur];$("pno").textContent=`${cur+1} / ${pages.length}`;
 if(push)history.pushState({p:cur},"",location.search+"#"+(cur+1));scrollTo(0,0)};

if(D){const inStory=!$("story").classList.contains("hide");render(D);if(inStory)page(pages.length-1,false)}
})();