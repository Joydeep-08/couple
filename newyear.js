/* New Year 2027, universal. Load after the page script, after people.js */
(()=>{
const $=id=>document.getElementById(id), q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
const txt=(s,t)=>{const e=q(s);if(e)e.textContent=t};
let rel="", lastDefault=$("in-message").value;

document.head.insertAdjacentHTML("beforeend",`<style>
body{background:#f6c9d6}
.btn,.btn-ghost{box-shadow:none}
#fw{position:fixed;inset:0;pointer-events:none;z-index:20}
#cd{position:fixed;inset:0;z-index:19;display:grid;place-items:center;background:#7d1730;color:#fff;font:700 min(45vw,240px) 'Playfair Display',serif}
#cd span{animation:slam .7s cubic-bezier(.2,1.4,.4,1)}
@keyframes slam{from{scale:2.6;opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`);

/* fireworks */
const cv=document.createElement("canvas");cv.id="fw";document.body.append(cv);
const g=cv.getContext("2d");let dots=[],running=false;
function burst(x,y){
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 cv.width=innerWidth;cv.height=innerHeight;
 const c=["#7d1730","#b83b5e","#e28aa3","#c9a227","#fff"][Math.random()*5|0];
 for(let i=0;i<60;i++){const a=i/60*6.283,s=1+Math.random()*4;dots.push({x,y,c,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1})}
 if(!running){running=true;draw()}
}
function draw(){
 g.clearRect(0,0,cv.width,cv.height);
 dots=dots.filter(d=>d.l>0);
 for(const d of dots){d.x+=d.vx;d.y+=d.vy;d.vy+=.04;d.vx*=.98;d.l-=.013;g.globalAlpha=Math.max(d.l,0);g.fillStyle=d.c;g.beginPath();g.arc(d.x,d.y,2.6,0,7);g.fill()}
 if(dots.length)requestAnimationFrame(draw);else running=false;
}
const show=n=>{for(let i=0;i<n;i++)setTimeout(()=>burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.12+Math.random()*.4)),i*260)};

/* pictures: names from people.js, resolved per relation */
function put(img,url,name){
 if(url){img.onerror=null;delete img.dataset.pic;img.src=url}else setPic(img,name);
}
const statics=qa(".board-photo.side img");
function staticPics(){put($("letter-photo"),"","p2");put(statics[0],"","p4");put(statics[1],"","p5")}
window.populateBoard=photos=>[0,1,2].forEach(i=>put($("board-photo-"+i),photos[i],"p"+(i+1)));

/* words */
const CAPS={Love:["My favourite person","My happiness","You + me","For my love","Us in 2027"],
 Bestie:["Certified menace","My person","No context","The duo","Us in 2027"],
 Family:["Home","My safe place","Our people","Always","Us in 2027"]};
const LINE=()=>CUR.end||"In 2027: same us, better days.";
function words(){
 const done=CUR.done||[], caps=CAPS[CUR.base]||CAPS.Love;
 qa(".agree-item:not(.agree-final-row)>div:last-child").forEach((e,i)=>e.textContent=done[i]||"Survived 2026");
 txt(".agree-final-row b",(CUR.agree||"I agree to one more year with {n}").replace("{n}",state.sender||"me"));
 qa(".board-caption").forEach((e,i)=>e.textContent=caps[i]);
 qa(".board-note").forEach((n,i)=>{
  n.querySelector("h4").textContent=i?"Also noted":"Leaving in 2026";
  n.querySelector("ul").replaceChildren(...((i?CUR.after:CUR.bags)||[]).map(t=>Object.assign(document.createElement("li"),{textContent:t})));
 });
 txt(".board-quote",LINE());
 txt("#step-gif .font-display",LINE());
}
function fill(){
 words();staticPics();
 put($("env-photo"),state.photos[0],"photo");
 populateBoard(state.photos);
 txt("#env-title","Happy New Year 2027");
 txt("#agree-recipient-name",state.recipient);
}

/* fixed labels */
txt(".phone-time .dd","31 December");
txt("#step-intake .font-display","Make their New Year");
txt("#step-payment p","Unlock the link to send it to them.");
txt("#step-linkout p","Copy this link and send it to them.");
txt("#step-gif .font-script","welcome to 2027");
txt("#step-gif p","a little something, just for you");
qa("#step-gif .font-script")[1].textContent="happy new year ✨";
txt("#step-agreement .font-display","2027 Renewal Agreement");
txt("#step-gallery .font-script","2026, with you");
txt("#step-gallery>div:nth-child(2)","pinned, before the year ends");
q(".board-ribbon").innerHTML='new year, same us<span class="font-script" style="color:#fff">Happy 2027 ✨</span>';
txt(".agree-terms span","Term: all of 2027");
qa(".agree-terms span")[1].textContent="Refunds: lol no";
txt("#envelope span","27");
document.title="Happy New Year 2027 ✨";

/* relation picker */
const sel=document.createElement("select");sel.className="inp";sel.setAttribute("aria-label","They are my");
sel.add(new Option("They are my…",""));
let group;
Object.entries(PEOPLE).forEach(([k,p])=>{
 if(!group||group.label!==p.group){group=document.createElement("optgroup");group.label=p.group;sel.append(group)}
 group.append(new Option(p.icon+" "+p.label,p.label));
});
$("in-recipient").before(sel);
$("in-recipient").placeholder="Their name";
const msg=$("in-message");
msg.value=lastDefault="Before 2027 starts, I want you to know that 2026 was better with you in it.\n\nHere's to another year of us.";
sel.onchange=()=>{rel=sel.value;applyPerson(rel);words();staticPics();
 if(msg.value===lastDefault&&CUR.letter)msg.value=lastDefault=CUR.letter};
staticPics();words();

/* flow */
const oPreview=window.startPreview,oGo=window.goTo,oView=window.renderViewer,oSave=window.saveOrderLocal;
window.startPreview=()=>{
 const err=$("intake-err");
 if(!rel){err.textContent="Pick who it’s for.";err.style.display="block";return}
 err.textContent="Add both names and a message first.";
 oPreview();
 if(err.style.display==="none")fill();
};
window.goTo=id=>{oGo(id);const n={"step-gif":4,"step-gallery":2,"step-linkout":5}[id];if(n)show(n)};
window.openNotification=()=>{
 const o=document.createElement("div");o.id="cd";document.body.append(o);
 let n=3;(function tick(){
  if(!n){o.remove();goTo("step-envelope");show(5);return}
  o.innerHTML=`<span>${n--}</span>`;setTimeout(tick,750)})();
};

/* coupons, checkout name */
Object.keys(COUPONS).forEach(k=>delete COUPONS[k]);
Object.assign(COUPONS,{NAHH:0,NAHH1:1,LOVE:79});
const RZ=window.Razorpay;
const brand=o=>new RZ({...o,name:"New Year 2027 Surprise",theme:{color:"#b83b5e"}});
if(RZ)window.Razorpay=brand;

/* save to the newyear table */
window.saveOrderLocal=o=>{o.rel=o.rel||rel;oSave(o)};
let busy=false;
window.finalizeSurprise=async order=>{
 if(busy)return;busy=true;
 order.id=order.id||crypto.randomUUID();saveOrderLocal(order);
 $("pay-btn").disabled=true;$("pay-fail").style.display="none";$("pay-loading").style.display="flex";
 const dup=e=>e&&!/duplicate|already exists/i.test(e.message);
 try{
  const urls=[];
  for(let i=0;i<3;i++){
   if(!order.photos[i]){urls.push("");continue}
   setLoadingText(`Uploading photo ${i+1} of 3…`);
   const path=`photos/ny-${order.id}/${i}.jpg`,box=sb.storage.from("photos");
   await withRetry(async()=>{const{error}=await box.upload(path,dataUrlToBlob(order.photos[i]),{contentType:"image/jpeg"});if(dup(error))throw error});
   urls.push(box.getPublicUrl(path).data.publicUrl);
  }
  setLoadingText("Saving your surprise…");
  await withRetry(async()=>{const{error}=await sb.from("newyear").insert({id:order.id,sender:order.sender,receiver:order.recipient,rel:order.rel,message:order.message,photos:urls,payment_id:order.paymentId});if(dup(error))throw error});
  rel=order.rel;applyPerson(rel);
  Object.assign(state,{sender:order.sender,recipient:order.recipient,message:order.message,photos:urls});
  $("notif-sender-name").textContent=order.sender;$("letter-name").textContent=order.recipient;$("letter-sender").textContent=order.sender;
  fill();
  $("out-link").value=`${location.origin}${location.pathname}?t=${order.id}`;
  clearOrderLocal();$("resume-banner").style.display="none";goTo("step-linkout");
 }catch(e){console.error(e);$("pay-fail").style.display="block"}
 finally{busy=false;$("pay-btn").disabled=false;$("pay-loading").style.display="none"}
};

/* certificate: your original design, words and photo swapped per person */
const oCert=window.downloadCertificate,oWrap=window.wrapCanvasText;
window.wrapCanvasText=(ctx,t,...r)=>{
 const d=CUR.done||[];
 if(t.startsWith("Certificate of"))t="Certificate of Renewal for 2027";
 else if(t.startsWith("has been unanimously"))t="has been unanimously renewed for 2027. No vacancy, no replacement, no competition.";
 else if(t.startsWith("Mandatory"))t=d.slice(0,2).join(". ")+".";
 else if(t.startsWith("Full veto"))t=d.slice(2,4).join(". ")+".";
 else if(t.startsWith("Effective"))t=LINE();
 return oWrap(ctx,t,...r);
};
const PDF=window.jspdf&&window.jspdf.jsPDF;
window.downloadCertificate=async()=>{
 if(!PDF)return oCert();
 const m=new Image();await new Promise(r=>setPic(m,"p6",r));
 const lib=window.jspdf;
 window.jspdf={jsPDF:function(o){
  const doc=new PDF(o),save=doc.save.bind(doc);
  doc.save=()=>{
   if(m.naturalWidth){const k=200/Math.max(m.naturalWidth,m.naturalHeight),w=m.naturalWidth*k,h=m.naturalHeight*k;doc.addImage(m,"JPEG",500-w/2,900-h/2,w,h)}
   save("certificate-2027.pdf");
  };
  return doc;
 }};
 try{await oCert()}finally{window.jspdf=lib}
};

/* shared link: ?t=<id> */
window.renderViewer=(receiver,sender,message,photos)=>{oView(receiver,sender,message,photos);fill()};
const id=new URLSearchParams(location.search).get("t");
if(id){
 oGo("step-bootload");$("resume-banner").style.display="none";
 sb.rpc("get_newyear",{p_id:id}).then(({data,error})=>{
  const d=Array.isArray(data)?data[0]:data;
  if(error||!d)throw error||new Error("not found");
  rel=d.rel;applyPerson(rel);renderViewer(d.receiver,d.sender,d.message,d.photos);
 }).catch(()=>{$("bootload-spinner").style.display="none";$("bootload-text").textContent="This link didn’t load. Check your internet and try again.";$("bootload-retry").style.display="inline-block"});
}
})();