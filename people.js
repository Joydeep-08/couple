/* Photos: same for everyone: photo, p4, p5. gf+bf: p1-p3, p6 (bf) / p7 (gf).
   Friends: f1-f4. Parents: fa1-fa4. Siblings: s1-s4. */
const FRIEND={p1:"f1",p2:"f2",p3:"f3",p6:"f4"};
const PARENT={p1:"fa1",p2:"fa2",p3:"fa3",p6:"fa4"};
const SIBLING={p1:"s1",p2:"s2",p3:"s3",p6:"s4"};
const PEOPLE={
 gf:{label:"Girlfriend",icon:"💗",group:"Love",base:"Love",swap:{p6:"p7"}},
 bf:{label:"Boyfriend",icon:"💙",group:"Love",base:"Love",male:true},
 ffriend:{label:"Female friend",icon:"🌸",group:"Friends",base:"Bestie",swap:FRIEND},
 mfriend:{label:"Male friend",icon:"😎",group:"Friends",base:"Bestie",swap:FRIEND,male:true},
 mother:{label:"Mother",icon:"🌷",group:"Family",base:"Family",swap:PARENT},
 father:{label:"Father",icon:"☕",group:"Family",base:"Family",swap:PARENT,male:true},
 sister:{label:"Sister",icon:"🎀",group:"Family",base:"Family",swap:SIBLING},
 brother:{label:"Brother",icon:"🎮",group:"Family",base:"Family",swap:SIBLING,male:true}
};

/* TEXT for each person: edit jokes here */
const COPY={
 "gf": {
  "done": [
   "Says “5 minutes” and means a full Netflix season",
   "Is “not hungry”, then finishes my fries",
   "“I’m not angry” has never once been true",
   "Has 400 selfies and still nothing to post"
  ],
  "bags": [
   "“I have nothing to wear”",
   "replaying one text 37 times",
   "“no no, you go, have fun”",
   "crying, then saying it’s the AC"
  ],
  "mem": [
   [
    "Exhibit A",
    "that smile. then asked for 20 retakes."
   ],
   [
    "Exhibit B",
    "acting innocent after starting the fight."
   ],
   [
    "Exhibit C",
    "my favourite notification, in person."
   ]
  ],
  "after": [
   "Photos clicked: 86. Approved by madam: 1.",
   "“Don’t post this” has been noted.",
   "“I look fat in this” has been rejected."
  ],
  "agree": "I agree to admit {n} was right, at least once before 2030",
  "tape": "had food? ✺ text me when you reach ✺ miss you ✺ ",
  "end": "In 2027: less “hmm”, more video calls, same us.",
  "letter": "Okay, no jokes for one minute.\n\n2026 had bad network, silly fights and a lot of “nothing”. It also had you, so I’d call it a good year.\n\nYou’re the person I want to tell things to first, even the useless ones. In 2027 I want more of your long stories."
 },
 "bf": {
  "done": [
   "Says “on my way” while still in a towel",
   "Replies “hmm” to a 14-line message, poetically",
   "Loses every argument, then calls it a “draw”",
   "Can find any game update, never the ketchup"
  ],
  "bags": [
   "“just 5 minutes”",
   "“my phone was on silent”",
   "acting fine when clearly not fine",
   "“you decide” then rejecting it"
  ],
  "mem": [
   [
    "Exhibit A",
    "looking decent. rare footage."
   ],
   [
    "Exhibit B",
    "zero idea this photo was being taken."
   ],
   [
    "Exhibit C",
    "annoying. still my favourite."
   ]
  ],
  "after": [
   "Photos of me he took: blurry. All of them.",
   "Expressions available: one.",
   "He will say “nice” without looking."
  ],
  "agree": "I agree to actually listen to {n}, not just nod professionally",
  "tape": "left or not? ✺ be honest ✺ reply na ✺ miss you ✺ ",
  "end": "In 2027: faster replies, better photos of me, same us.",
  "letter": "One serious minute, then you can go back to your game.\n\nYou act like nothing affects you, but I notice when you’re tired and still ask about my day. I notice the waiting, the drops home, the “text when you reach”.\n\nIn 2027 you can tell me the hard stuff too. I’m here."
 },
 "ffriend": {
  "done": [
   "“Ready in 2 mins” is her longest running fiction",
   "Has nothing to wear, owns a small mall",
   "Texted the ex “just to check something”",
   "Saves my worst photos for emergencies"
  ],
  "bags": [
   "“I’m on the way” (on the bed)",
   "the situationship that never had a name",
   "900 screenshots “for later”",
   "saying sorry to people who bumped into her"
  ],
  "mem": [
   [
    "Exhibit A",
    "candid. after only 30 attempts."
   ],
   [
    "Exhibit B",
    "this face means gossip is loading."
   ],
   [
    "Exhibit C",
    "my unpaid therapist, off duty."
   ]
  ],
  "after": [
   "The Goa plan is still in the group chat.",
   "Group photo approval: pending since March.",
   "She checked only herself in this one."
  ],
  "agree": "I agree to ignore {n}’s advice and then cry to {n} about it",
  "tape": "listen na ✺ guess what? ✺ don’t tell anyone ✺ ",
  "end": "In 2027 the Goa plan happens. Or at least the café one.",
  "letter": "Listen, one serious minute.\n\nThis year you heard the same problem from me so many times and never once said “again?”. Okay, once. Fair.\n\nThank you for being the first person I screenshot things to. In 2027 I want good gossip and good things for you."
 },
 "mfriend": {
  "done": [
   "“Bro I’ll pay you back” since the Stone Age",
   "Has a startup idea every week, zero by Monday",
   "Calls it a “diet” between two biryanis",
   "Says “trust me” right before the disaster"
  ],
  "bags": [
   "“next month for sure, bro”",
   "the Goa trip",
   "checking the ex’s status “by mistake”",
   "“all good” when it isn’t"
  ],
  "mem": [
   [
    "Exhibit A",
    "looking responsible. completely fake."
   ],
   [
    "Exhibit B",
    "this was right before the bad idea."
   ],
   [
    "Exhibit C",
    "brother in name, headache in practice."
   ]
  ],
  "after": [
   "Money owed: he has “no memory of this”.",
   "Who paid that day? Not him.",
   "Goa: still loading."
  ],
  "agree": "I agree to repay {n} in this lifetime, or at least pretend to",
  "tape": "bro ✺ where are you ✺ treat when ✺ what’s the scene ✺ ",
  "end": "In 2027 you pay at least once. Manifesting.",
  "letter": "Bro, one serious minute, don’t make it weird.\n\nYou showed up this year, mostly late, but you showed up. Half my stupid stories have you in them and the other half I told you first.\n\nIn 2027 I hope things work out for you. And if they don’t, chai is on me."
 },
 "mother": {
  "done": [
   "Calls 7 times, then asks why I sound busy",
   "“Eat one more” is not a request, it’s law",
   "Finds in 3 seconds what I “searched everywhere” for",
   "Forwards every health tip on the internet"
  ],
  "bags": [
   "worrying when I don’t pick up in one ring",
   "saving the good cups for guests who never come",
   "“don’t worry about me, you all eat”",
   "doing everything alone, then saying nobody helps"
  ],
  "mem": [
   [
    "Exhibit A",
    "the face that knows I haven’t eaten."
   ],
   [
    "Exhibit B",
    "photo taken after “not now, my hair is a mess”."
   ],
   [
    "Exhibit C",
    "the actual head of this house."
   ]
  ],
  "after": [
   "Number of boxes in the fridge: classified.",
   "She zoomed in and only checked on me.",
   "The ice cream box still has coriander in it."
  ],
  "agree": "I agree to say I ate, {n}, even when it was only chips",
  "tape": "eat something ✺ wear a sweater ✺ keep that phone ✺ ",
  "end": "In 2027 you rest first. We’ll manage. Mostly.",
  "letter": "Maa, I don’t say this properly, so I’m writing it.\n\nYou ask if I’ve eaten even when we’ve just fought. You remember everything for everyone and act like it’s nothing. It isn’t.\n\nIn 2027 eat hot food, sit down once in a while, and buy something only for yourself."
 },
 "father": {
  "done": [
   "Treats the AC remote as national property",
   "“Money doesn’t grow on trees”, daily episode",
   "Asleep on the sofa, still “watching that”",
   "Zooms into photos and types with one finger"
  ],
  "bags": [
   "carrying every tension quietly",
   "“this phone still works, why buy a new one”",
   "skipping the doctor because “it’s nothing”",
   "typing with one finger, in full anger"
  ],
  "mem": [
   [
    "Exhibit A",
    "smiling. someone please frame this."
   ],
   [
    "Exhibit B",
    "standard passport-photo face, on holiday."
   ],
   [
    "Exhibit C",
    "the man who says nothing and does everything."
   ]
  ],
  "after": [
   "He asked how much this website cost.",
   "Photo pose: attention. Always.",
   "He will see this and say “okay, good”."
  ],
  "agree": "I agree to switch off the fan before {n} files a case",
  "tape": "switch off the light ✺ when are you coming? ✺ need money? ✺ ",
  "end": "In 2027 you get that checkup done. No arguing.",
  "letter": "Papa, this is awkward for both of us, so I’ll be quick.\n\nYou rarely say much. But the lift to the station, the “do you have money?”, the waiting up: I got all of it.\n\nIn 2027 look after your health and spend something on yourself without checking the price twice."
 },
 "sister": {
  "done": [
   "Borrows my things with a lifetime validity",
   "Screams first, explains never",
   "Reports me to mummy with bonus details",
   "Takes 90 minutes to look “effortless”"
  ],
  "bags": [
   "“did you take my charger?”",
   "keeping receipts of my mistakes from 2014",
   "“I have nothing to wear”",
   "acting like she doesn’t care (she does)"
  ],
  "mem": [
   [
    "Exhibit A",
    "angelic. do not be fooled."
   ],
   [
    "Exhibit B",
    "plotting something. look at the eyes."
   ],
   [
    "Exhibit C",
    "built-in best friend, factory defects included."
   ]
  ],
  "after": [
   "This top was not hers.",
   "She has already asked to delete it.",
   "Mummy’s favourite, allegedly."
  ],
  "agree": "I agree to return {n}’s stuff. Lol. Just kidding.",
  "tape": "mummyyy ✺ don’t touch my things ✺ listen na ✺ ",
  "end": "In 2027 you return one thing. Just one.",
  "letter": "Okay, don’t screenshot this.\n\nWe fight over chargers and the window seat, but you’re the only one who gets our family jokes without explanation.\n\nIn 2027 I hope you get what you’re working for. I’ll still annoy you, that’s free."
 },
 "brother": {
  "done": [
   "“I didn’t touch it” while still holding it",
   "Contributes to housework purely as a rumour",
   "Charges a fee to bring one glass of water",
   "Believes deodorant counts as a bath"
  ],
  "bags": [
   "“last game, promise”",
   "sleeping at 4, waking at “afternoon”",
   "the pile of clothes on the chair",
   "“how would I know” as a personality"
  ],
  "mem": [
   [
    "Exhibit A",
    "bathed and dressed. must be a wedding."
   ],
   [
    "Exhibit B",
    "thinks he looks like a hero."
   ],
   [
    "Exhibit C",
    "menace since birth. ours though."
   ]
  ],
  "after": [
   "Room cleanliness: not photographed for safety.",
   "He took one photo of me. Eyes closed.",
   "Still owes me ₹50 from Rakhi."
  ],
  "agree": "I agree to fight {n} for the remote with full dignity: none",
  "tape": "get me water ✺ give the remote ✺ mummy’s calling ✺ ",
  "end": "In 2027 you get your own water. Big year.",
  "letter": "One serious minute, no making faces.\n\nYou irritate me daily and the house is weirdly quiet when you’re not doing it. I notice when you stick up for me and then pretend you didn’t.\n\nIn 2027 I hope you figure your things out. Ask me if you’re stuck."
 }
};
for(const k in COPY)Object.assign(PEOPLE[k],COPY[k]);

/* COLOURS: lavender by default, mint for male */
document.head.insertAdjacentHTML("beforeend",`<style>
:root{--ink:#352c52;--blue:#6f55b5;--pink:#ddd2f6;--lemon:#cdbdf1;--mint:#e8e0fa;--lilac:#f1edfa;--grid:#9580cc33}
:root[data-theme=mint]{--ink:#233a40;--blue:#3f7d6c;--pink:#c9e5da;--lemon:#add8c7;--mint:#dff1e9;--lilac:#edf6f2;--grid:#56908026}
body{background-image:linear-gradient(var(--grid) 1px,transparent 1px)}
body:before{background-image:linear-gradient(90deg,var(--grid) 1px,transparent 1px)}
.box,#ddlist{border:1.5px solid color-mix(in srgb,var(--blue) 30%,white);box-shadow:0 16px 40px color-mix(in srgb,var(--ink) 12%,transparent)}
input,textarea{border:1.5px solid color-mix(in srgb,var(--blue) 35%,white)}
button{border-width:1.5px;box-shadow:3px 3px 0 var(--ink)}
.pic{border:2px dashed var(--blue)}
.tapes{border-block-width:1.5px}
#letter{background:repeating-linear-gradient(#fff 0 33px,var(--grid) 33px 35px)}
body,body:before{background-size:40px 40px}
</style>`);

let CUR={}, curKey="";
/* rel is saved as the label. Old links saved Bestie / Love / Family */
function keyOf(rel){return Object.keys(PEOPLE).find(k=>PEOPLE[k].label===rel)||""}
function setPic(img,name,done){
 img.dataset.pic=name;
 const file=PEOPLE[curKey]?.swap?.[name]||name;
 const tries=["jpeg","jpg","png"].map(x=>`${file}.${x}`).concat(name+".jpeg");
 let i=0;img.onload=done||null;img.onerror=()=>{if(++i<tries.length)img.src=tries[i];else if(done)done()};img.src=tries[0];
}
function applyPerson(rel){
 curKey=keyOf(rel);
 CUR=PEOPLE[curKey]||{base:["Love","Family"].includes(rel)?rel:"Bestie"};
 document.documentElement.dataset.theme=CUR.male?"mint":"";
 document.querySelectorAll("img[data-pic]").forEach(m=>setPic(m,m.dataset.pic));
}