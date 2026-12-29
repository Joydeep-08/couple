/* polish.js: load LAST, after people.js and newyear.js */
(()=>{
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};

document.head.insertAdjacentHTML("beforeend",`
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&display=swap" rel="stylesheet">
<style>
/* ---- picker ---- */
.who{position:relative}
.who-btn{width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;border:2px solid #b83b5e;border-radius:16px;background:linear-gradient(135deg,#fff,#ffe6ee);cursor:pointer;text-align:left;font-family:'Inter',sans-serif;color:#3a0f1a;box-shadow:0 8px 20px -10px #b83b5e99}
.who-btn.empty{animation:whoGlow 1.8s ease-in-out infinite}
@keyframes whoGlow{50%{box-shadow:0 0 0 6px #b83b5e26}}
.who-ico{width:42px;height:42px;border-radius:50%;background:#b83b5e;display:grid;place-items:center;font-size:21px;flex-shrink:0}
.who-main{flex:1;font-size:15px;font-weight:600}
.who-main small{display:block;font-size:11.5px;font-weight:400;color:#8a4a5c;margin-top:2px}
.who-arrow{width:9px;height:9px;border:solid #b83b5e;border-width:0 2.5px 2.5px 0;transform:rotate(45deg);margin-right:4px;transition:transform .2s}
.who.open .who-arrow{transform:rotate(225deg)}
.who-panel{display:none;position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:15;background:#fffaf5;border:1.5px solid #ecc3cf;border-radius:18px;padding:6px 12px 12px;box-shadow:0 24px 44px -14px #5a0a1e73}
.who.open .who-panel{display:block}
.who-group{font:700 19px 'Caveat',cursive;color:#b83b5e;margin:8px 2px 5px}
.who-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.who-opt{display:flex;align-items:center;gap:8px;padding:10px;border:1.5px solid #f3d3da;border-radius:12px;background:#fff;cursor:pointer;font:500 13px 'Inter',sans-serif;color:#3a0f1a;text-align:left}
.who-opt span:first-child{font-size:20px}
.who-opt:hover,.who-opt[aria-pressed="true"]{border-color:#b83b5e;background:#ffe6ee}

/* ---- envelope ---- */
#env-photo{opacity:.5!important}
#env-photo+div{background:linear-gradient(160deg,#fff6f055,#fff6f011)!important}
#env-flap{border-top-color:#fbdfe6a6!important}

/* ---- letter ---- */
#frame.on-letter .corner-deco,#frame.on-intake .corner-deco{display:none}
#step-letter{background:#f9dfe6;padding:22px 14px 18px}
#step-letter>div{flex-direction:column!important}
#step-letter>div>div:first-child{width:auto!important;align-self:center;background:#fff;padding:9px 9px 30px;transform:rotate(-2.5deg);box-shadow:0 14px 26px -12px #5a0a1e66;z-index:2;overflow:visible!important}
#step-letter>div>div:first-child:before{content:"";position:absolute;width:74px;height:22px;top:-11px;left:50%;transform:translateX(-50%) rotate(3deg);background:#e28aa399}
#letter-photo{display:block;width:auto!important;height:auto!important;max-width:220px;max-height:230px;object-fit:contain!important}
#step-letter>div>div:last-child{width:100%!important;margin-top:-14px;padding:40px 24px 20px!important;background:#fffdf7;border-radius:6px;box-shadow:0 18px 32px -18px #5a0a1e73}
#step-letter>div>div:last-child>.font-display:first-of-type,#step-letter>div>div:last-child .font-display{font-family:'Caveat',cursive!important;font-style:normal!important}
#letter-name,#step-letter .font-display:has(#letter-name){font-size:34px!important;font-weight:700}
#step-letter .font-display:has(#letter-sender){font-size:28px!important;transform:rotate(-3deg);transition:opacity .8s}
#step-letter.writing .font-display:has(#letter-sender){opacity:0}
#letter-body{font-family:'Caveat',cursive!important;font-size:23px!important;font-weight:500;line-height:32px!important;color:#31244d!important;border-left:0!important;padding:0!important;overflow:visible!important;min-height:192px;cursor:pointer;position:relative;background:repeating-linear-gradient(transparent 0 31px,#efd3dc 31px 32px)!important}
#letter-cursor{display:none!important}
.ink{opacity:0;filter:blur(2px);transition:opacity .22s,filter .3s}
.ink.on{opacity:1;filter:none}
#pen{position:absolute;width:26px;height:26px;pointer-events:none;transition:left .07s linear,top .12s;display:none}
@media(max-width:380px){#letter-body{font-size:21px!important}}
.who-btn{padding:14px 18px;border:1px solid #d99aad;border-radius:12px;background:#fffdfb;box-shadow:none}
.who-btn.empty{animation:whoGlow 2.2s ease-in-out infinite}
.who-main{font:italic 600 18px 'Playfair Display',serif}
.who-main small{font:400 11.5px 'Inter',sans-serif}
.who-panel{border:1px solid #ecc3cf;border-radius:12px;padding:8px 16px 16px;box-shadow:0 18px 36px -18px #5a0a1e66}
.who-group{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:600;margin:10px 0 7px}
.who-group:after{content:"";flex:1;height:1px;background:#f3d3da}
.who-opt{display:block;text-align:center;padding:11px 8px;border:1px solid #f0cdd6;border-radius:8px;background:transparent;box-shadow:none;font:600 14px 'Playfair Display',serif}
.who-opt:hover{background:#fdeef0;border-color:#d99aad}
.who-opt[aria-pressed="true"]{background:#7d1730;border-color:#7d1730;color:#fff}

/* ---- paper tape labels ---- */
.tag{position:absolute;padding:3px 14px 5px;font:600 17px/1.1 'Caveat',cursive;color:#5a2a3a;background:#ead7b7d9;white-space:nowrap;pointer-events:none;
 clip-path:polygon(0 8%,5% 0,95% 6%,100% 0,97% 50%,100% 94%,94% 100%,6% 93%,0 100%,3% 50%)}
.tag-top{top:42px;right:8px;transform:rotate(5deg)}
.tag-sign{align-self:flex-start;position:relative;margin:4px 0 -28px;background:#d5ded0;transform:rotate(-3deg)}
#step-letter>div>div:first-child{padding-bottom:38px}
#step-letter>div>div:first-child:after{content:attr(data-cap);position:absolute;left:0;right:0;bottom:8px;text-align:center;font:600 20px 'Caveat',cursive;color:#7d1730}
#letter-name{overflow-wrap:anywhere}
</style>`);

/* ---------- custom dropdown (drives your hidden <select>) ---------- */
const sel=document.querySelector('select[aria-label="They are my"]');
if(sel){
 sel.style.display="none";
 const who=el("div","who"),btn=el("button","who-btn empty"),panel=el("div","who-panel");
 btn.type="button";btn.setAttribute("aria-expanded","false");
 const main=el("span","who-main","Who is this for?"),sub=el("small","","Tap to choose. The whole surprise changes.");
 main.append(sub);btn.append(main,el("span","who-arrow"));
 const toggle=open=>{who.classList.toggle("open",open);btn.setAttribute("aria-expanded",open)};
 let group,grid;
 Object.values(PEOPLE).forEach(p=>{
  if(group!==p.group){group=p.group;grid=el("div","who-grid");panel.append(el("div","who-group",group),grid)}
  const o=el("button","who-opt");o.type="button";o.setAttribute("aria-pressed","false");
  o.textContent=p.label;
  o.onclick=()=>{
   sel.value=p.label;sel.onchange();
   panel.querySelectorAll(".who-opt").forEach(x=>x.setAttribute("aria-pressed",x===o));
   main.firstChild.textContent=p.label;sub.textContent="Tap to change";
   btn.classList.remove("empty");$("intake-err").style.display="none";toggle(false);btn.focus();
  };
  grid.append(o);
 });
 btn.onclick=()=>toggle(!who.classList.contains("open"));
 document.addEventListener("click",e=>{if(!who.contains(e.target))toggle(false)});
 who.addEventListener("keydown",e=>{if(e.key==="Escape"){toggle(false);btn.focus()}});
 who.append(btn,panel);sel.before(who);
}

/* ---------- no emojis on the page (the sender's own text is left alone) ---------- */
const emoji=/[\u{1F000}-\u{1FAFF}\u2728\u2764\uFE0F]/gu;
const walk=document.createTreeWalker($("frame"),NodeFilter.SHOW_TEXT);
for(let n;(n=walk.nextNode());){
 if(!n.parentElement.closest("textarea,script,#letter-body"))n.nodeValue=n.nodeValue.replace(emoji,"");
}
document.title=document.title.replace(emoji,"").trim();

/* ---------- letter labels ---------- */
const paper=document.querySelector("#step-letter>div>div:last-child");
const topTag=paper.firstElementChild;
topTag.removeAttribute("style");topTag.className="tag tag-top";topTag.textContent="read slowly";
$("letter-sender").parentElement.after(el("span","tag tag-sign","saved for 2027"));
const photoCard=document.querySelector("#step-letter>div>div:first-child");

/* ---------- handwriting ---------- */
let run=0;
window.typewriterLetter=text=>{
 const id=++run,body=$("letter-body"),out=$("letter-body-text"),page=$("step-letter");
 let pen=$("pen");
 if(!pen){
  body.insertAdjacentHTML("beforeend",`<svg id="pen" viewBox="0 0 24 24"><path d="M2 22l3-8L17 2l5 5L10 19z" fill="#b83b5e"/><path d="M2 22l3-8 5 5z" fill="#c9a227"/></svg>`);
  pen=$("pen");
 }
 out.textContent="";page.classList.add("writing");
 const chars=[];
 /* lay out every word first so lines never jump while writing */
 (text||"").split(/(\s+)/).forEach(part=>{
  if(!part.trim()){out.append(part);return}
  const word=el("span");word.style.display="inline-block";word.style.maxWidth="100%";
  const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(part)].map(s=>s.segment):Array.from(part);
  seg.forEach(c=>{const s=el("span","ink",c);word.append(s);chars.push(s)});
  out.append(word);
 });
 const finish=()=>{chars.forEach(c=>c.classList.add("on"));pen.style.display="none";page.classList.remove("writing")};
 body.onclick=()=>{run++;finish()};
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return finish();
 let i=0;
 (function write(){
  if(id!==run)return;
  const c=chars[i++];
  if(!c)return finish();
  c.classList.add("on");
  const a=c.getBoundingClientRect(),b=body.getBoundingClientRect();
  pen.style.display="block";pen.style.left=a.right-b.left-2+"px";pen.style.top=a.top-b.top-12+"px";
  if(a.bottom>innerHeight-20)scrollBy({top:64,behavior:"smooth"});
  const t=c.textContent;
  setTimeout(write,/[.!?]/.test(t)?340:/[,;:]/.test(t)?180:28+Math.random()*30);
 })();
};

/* ---------- music: song.mp3 for gf/bf, song1.mp3 for everyone else ---------- */
const music=new Audio();music.loop=true;
const openNotif=window.openNotification;
window.openNotification=()=>{
 const file=["gf","bf"].includes(curKey)?"song.mp3":"song1.mp3";
 if(music.getAttribute("src")!==file)music.src=file;
 music.currentTime=0;
 music.play().catch(e=>console.warn("Music blocked or missing:",file,e));
 openNotif();
};

/* ---------- welcome GIF: default for gf/bf, other one for friends and family ---------- */
const gif=document.querySelector("#step-gif img"),loveGif=gif.src;
const otherGif="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExejlpOHI0YzJ0MWt1enNpMDJ3emQwanhtcnA3MmhybmtmZnU1NXN6ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TjSPQgowhhJdHgvnwA/giphy.gif";

/* ---------- per-step fixes ---------- */
const go=window.goTo;
window.goTo=id=>{
 if(id==="step-intake")music.pause();
 if(id==="step-gif"){
  const love=["gf","bf"].includes(curKey);
  gif.src=love?loveGif:otherGif;
  gif.alt=love?"a warm hug":"a happy greeting";
 }
 if(id==="step-envelope"){
  setPic($("env-photo"),"p5");
  $("env-title").textContent="Happy New Year 2027";
 }
 $("frame").classList.toggle("on-letter",id==="step-letter");
 $("frame").classList.toggle("on-intake",id==="step-intake");
 if(id==="step-letter")photoCard.dataset.cap={gf:"my favourite face",bf:"my favourite human",ffriend:"partner in gossip",mfriend:"certified menace",mother:"home",father:"my quiet hero",sister:"built-in best friend",brother:"resident troublemaker"}[curKey]||"us";
 go(id);
};
if($("step-intake").style.display!=="none")$("frame").classList.add("on-intake");
})();