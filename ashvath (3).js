// OPTION A: Direct key for LOCAL TESTING only
  // Replace with your key from https://console.anthropic.com
  window.__ANTHROPIC_DIRECT_KEY__ = "YOUR_ANTHROPIC_KEY_HERE";

  // OPTION B: Cloudflare Worker URL for LIVE BLOGGER site
  // Replace with your worker URL once deployed
  // Leave as empty string "" if using Option A
  window.__PROXY_URL__ = "https://nameless-forest-ad58.misrapratiksha.workers.dev";

(function initFB(){
  if(typeof firebase==="undefined"){setTimeout(initFB,100);return;}
  if(!firebase.apps.length){firebase.initializeApp({apiKey:"AIzaSyAXsGZXdfUTIsAenLQLAFpRAJ9NJQLpOwg",authDomain:"bhootagappa-chat.firebaseapp.com",projectId:"bhootagappa-chat",storageBucket:"bhootagappa-chat.firebasestorage.app",messagingSenderId:"320594603946",appId:"1:320594603946:web:08f7f75a773bfe6e1e05d3"});}
  var db=firebase.firestore();
  window.__FB__={db:db,collection:function(d,c){return d.collection(c);},doc:function(d,c,id){return d.collection(c).doc(id);},setDoc:function(r,data,o){return o&&o.merge?r.set(data,{merge:true}):r.set(data);},addDoc:function(r,data){return r.add(data);},getDoc:function(r){return r.get();},getDocs:function(q){return q.get();},query:function(ref){var q=ref;for(var i=1;i<arguments.length;i++){var m=arguments[i];if(m&&m.__t==="ob")q=q.orderBy(m.f,m.d);if(m&&m.__t==="li")q=q.limit(m.n);if(m&&m.__t==="wh")q=q.where(m.f,m.op,m.v);}return q;},orderBy:function(f,d){return{__t:"ob",f:f,d:d||"asc"};},limit:function(n){return{__t:"li",n:n};},where:function(f,op,v){return{__t:"wh",f:f,op:op,v:v};},serverTimestamp:function(){return firebase.firestore.FieldValue.serverTimestamp();}};
})();

/* ════════════════════════════════════════
   STATE
════════════════════════════════════════ */
const AG = { uid:null, name:'Wanderer', lang:'English', email:'', warnCount:0, locked:false, totalMsgs:0, sessionId:null, writingMode:false, writingDraft:'' };
let agHist = [];
let agBusy = false;
let agOpen = false;

/* ════════════════════════════════════════
   REAL JUSTUTTER STORY KNOWLEDGE BASE
   Scraped live from justutter.com
════════════════════════════════════════ */
const JUSTUTTER_STORIES = `
REAL STORIES FROM JUSTUTTER.COM — Use these to answer questions accurately:

STORY 1: "The Broken Toe" (Hindi) — Published Feb 24, 2026
URL: https://www.justutter.com/2026/02/2-broken-toe.html
A man stranded in a hotel during a storm witnesses blood drops in the hallway, finds a severed toe near his car, and is visited by something in the dark that taps near his foot. The front desk girl later reveals this room has a curse — guests either wake with a missing toe, or are haunted by dreams of a chasing toe.

STORY 2: "It Was My Wedding Day" (Hindi) — Published Feb 24, 2026
URL: https://www.justutter.com/2026/02/2-bhoota-gappa-it-was-my-wedding-day.html
A groom on his wedding day sees a woman no one else can see — she looks familiar. She approaches and says "you cannot do this." He realises she had died two years ago, and had once promised never to leave him. A ghost story about love that refuses to let go.

STORY 3: "I Am Never Coming Back Home" (Hindi) — Published Feb 24, 2026
URL: https://www.justutter.com/2026/02/bhoota-gappa-i-am-never-coming-back-home.html
A woman who works night shifts at a call centre is stalked by a boy who never approaches. One rainy night the lights go out, a shadow passes her — and the boy is found injured on the road. Her murdered boyfriend had installed a tracker app saying "stay safe." His ghost still protects her.

STORY 4: "Kill That Was Justified" (Hindi) — Published Feb 24, 2026
URL: https://www.justutter.com/2026/02/amazon-kill-that-was-justified-now-in.html
A boy sleeping on his grandparents' rooftop hears glass bangles on a highway at midnight. He sees a woman walking on the road two nights in a row. On the second night a truck screams to a halt — a bloodied male body is found, head crushed. Beside it: shattered red bangles. The bangle-woman was not the victim.

STORY 5: "The Chair Outside The Window" (Hindi) — Published Feb 24, 2026
URL: https://www.justutter.com/2026/02/amazon-chair-outside-window.html
A family moves into a government house. A boy notices a dusty old chair in the courtyard at night — someone appears to be sitting in it. Each night the figure returns. When he finally opens the door and turns on the light, the chair is empty — but it has moved closer to the window.

STORY 6: "कमरे के बाहर जो था — Patna Stories" (Hindi) — Published June 21, 2025
URL: https://www.justutter.com/2025/06/blog-post.html
A hostel story from Patna. A college boy is dared to fetch something from the store room where strange sounds come from windows. He hears a phone ringing inside — but there was never a phone there. Something shoves him hard — he thinks it's a prank. But when he returns, everyone is asleep, and the senior who was supposed to follow him had turned back halfway out of fear. The store room was near a village known for chudail (witch) sightings.

STORY 7: "The Morgue Shift — IGH Hospital, Rourkela" (English) — Published June 15, 2025
URL: https://www.justutter.com/2025/06/the-morgue-shift-chilling-night-at-igh.html
A male nurse at IGH Hospital Rourkela is tasked with taking a deceased patient to the morgue alone during a festival night when all staff left early. Walking the long dim corridor, he encounters something that watched him from the dark.

STORY 8: "Old Tree by the Road" (Odia) 
URL: https://www.justutter.com/2025/01/old-tree-by-road-in-odia.html
Available in Odia language — about a cursed tree by a village road.

ABOUT THE BLOG:
- JustUtter publishes 2-minute horror stories in English, Hindi, and Odia
- Stories are from real experiences — submitted by readers or written by Pratiksha Misra
- Located at: https://www.justutter.com
- Stories rooted in Odisha, Bihar, rural India — real places: Rourkela, Cuttack, Patna, Bhubaneswar
- Submit your own story: https://www.justutter.com/2025/01/share-your-bhoota-gappa-paranormal.html
- Archives exist for 2024, 2025, 2026

ABOUT THE AUTHOR:
- Pratiksha Misra — born and raised in Rourkela, Odisha; now lives in Media, Pennsylvania, USA
- Working mother, animal lover, runner, woman of color, science student
- Lost her father in a traumatic accident in 2024 — his last words were to release Bhoota Gappa
- Has never encountered horror face-to-face but always felt an unexplained presence in the dark
- Spent summers in Kandarpur and Buxibazaar, Cuttack — these stories shaped her folklore knowledge
- Over 10,000 horror experiences shared across the community; 5 million people familiar with Bhoota Gappa
- Books ranked #1 in Odisha Horror Books on Amazon
- World Book Fair 2025 & 2026, Goa Book Festival 2025 & 2026
- Web Series Worthy Storyteller Award, Top 50 Most Influential Authors 2025
- Instagram: @thoughtswithinnocence | Website: pratikshamisra.com

WHERE TO BUY BHOOTA GAPPA — ALL REAL LIVE LINKS:
- Newest (Dark Folklore & Ghost Stories of Odisha): https://www.amazon.in/Dark-Folklore-Ghost-Stories-Odisha/dp/B0GQNBX1RH/
- Part III (The Burnt Smell of Fresh Ash): https://www.amazon.in/BHOOTA-GAPPA-PART-Horror-Stories/dp/B0FS7R8J6Z/
- Part II (Echoes & Embers / Beloved Stories): https://www.amazon.in/Bhoota-Gappa-Beloved-Stories-JustUtter/dp/B0F2N8V2YQ/
- Part I (Untold Folklore / Short Horror Stories): https://www.amazon.in/Bhoota-Gappa-Short-Horror-Stories/dp/B0DNK7S2N4/
- Hindi Edition (भूता गप्पा कहानियाँ): https://www.amazon.in/dp/9392445873/
- Kindle on Amazon US: https://www.amazon.com/Bhoota-Gappa-Horror-Stories-JustUtter-ebook/dp/B0DH3R36J9/
- Notion Press: https://notionpress.com/read/bhoota-gappa
- Visual book panel: tell users to tap the 📖 button in the chat header

COMMUNITY:
- Friday Spotlight: Tag @JustUtter + #BhootaGappa to get featured
- Stories should be 200–1000 words, include location and time, original content
- Selected stories get featured in the book and win signed copies
- Submit at: https://www.justutter.com/2025/01/share-your-bhoota-gappa-paranormal.html

FOLKLORE CREATURES IN BHOOTA GAPPA:
- Chudail (witch), Pishacha (demon), Bhoot (ghost), Pret (restless spirit)
- Navagunjara (mythical Odia creature from Mahabharata), Yaksha, AzaGka
- Kao (supernatural bull), Keibu Keioiba (Tiger-Man of Manipur), Khyah, Lakhey (Nepal)
- Yeti, creatures from the Himalayas and Northeast India documented in Bhoota Gappa Part III
`.trim();

/* ════════════════════════════════════════
   FIREBASE HELPERS
════════════════════════════════════════ */
function agWFB(cb, t=0) {
  if (window.__FB__) { cb(); return; }
  if (t > 40) { cb(); return; }
  setTimeout(()=>agWFB(cb, t+1), 150);
}
function agDS(state, msg) {
  const d=document.getElementById('ag-dot'), l=document.getElementById('ag-dbl');
  d.className='ag-dd '+state;
  l.textContent=msg||(state==='ok'?'FIREBASE READY':state==='saving'?'SAVING…':'OFFLINE');
}
async function agSaveMsg(role, content, extra={}) {
  if(!window.__FB__) return;
  const {db,collection,doc,setDoc,addDoc,serverTimestamp}=window.__FB__;
  agDS('saving');
  try {
    await addDoc(collection(db,'messages'),{
      userId:AG.uid, userName:AG.name, role, lang:AG.lang,
      content:content.slice(0,1500), sessionId:AG.sessionId,
      page:window.location.href, ts:serverTimestamp(), ...extra
    });
    await setDoc(doc(db,'users',AG.uid),{
      userId:AG.uid, name:AG.name, lang:AG.lang, email:AG.email||'',
      warnCount:AG.warnCount, totalMessages:++AG.totalMsgs,
      lastSeen:serverTimestamp(), sessionId:AG.sessionId
    },{merge:true});
    agDS('ok','SYNCED ✓');
  } catch(e){ agDS('err','OFFLINE'); }
}
async function agSaveViolation(content,level) {
  if(!window.__FB__) return;
  const {db,collection,addDoc,serverTimestamp}=window.__FB__;
  try { await addDoc(collection(db,'violations'),{userId:AG.uid,userName:AG.name,content:content.slice(0,300),level,sessionId:AG.sessionId,ts:serverTimestamp()}); } catch(e){}
}
async function agLoadHistory() {
  if(!window.__FB__) return [];
  const {db,collection,query,orderBy,limit,where,getDocs}=window.__FB__;
  try {
    const q=query(collection(db,'messages'),orderBy('ts','desc'),limit(20));
    const snap=await getDocs(q);
    return snap.docs.map(d=>d.data()).filter(m=>m.userId===AG.uid).reverse();
  } catch(e){ return []; }
}

/* ════════════════════════════════════════
   LAUNCHER
════════════════════════════════════════ */
function agTog(){ agOpen?agClose():agOpenP(); }
function agOpenP(){
  document.getElementById('ag-panel').classList.add('open');
  document.getElementById('ag-badge').style.display='none';
  document.getElementById('ag-toast').classList.remove('show');
  agOpen=true;
}
function agClose(){ document.getElementById('ag-panel').classList.remove('open'); agOpen=false; }
function agDT(e){ e.stopPropagation(); document.getElementById('ag-toast').classList.remove('show'); document.getElementById('ag-badge').style.display='none'; }
function agTB(){ document.getElementById('ag-bp').classList.toggle('open'); }

/* ════════════════════════════════════════
   ONBOARDING
════════════════════════════════════════ */
function agPL(el){ document.querySelectorAll('.ag-lc').forEach(c=>c.classList.remove('sel')); el.classList.add('sel'); AG.lang=el.dataset.lang; }

async function agEnter() {
  const n=document.getElementById('ag-name').value.trim();
  AG.name=n||'Wanderer';
  AG.email=document.getElementById('ag-email').value.trim()||'';
  AG.sessionId='ses_'+Date.now().toString(36);
  AG.uid=localStorage.getItem('ag_uid')||('ag_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6));
  localStorage.setItem('ag_uid',AG.uid);
  document.getElementById('ag-uid').textContent=AG.name.toUpperCase().slice(0,10);
  // Show UI
  ['ag-ob'].forEach(id=>document.getElementById(id).style.display='none');
  ['ag-chips','ag-msgs','ag-iz','ag-ft'].forEach(id=>{ const el=document.getElementById(id); if(el) el.style.display=id==='ag-msgs'||id==='ag-chips'?'flex':'block'; });
  document.getElementById('ag-lang-chips').classList.add('show');

  agWFB(async()=>{
    // Save session
    const {db,doc,setDoc,serverTimestamp}=window.__FB__;
    try { await setDoc(doc(db,'sessions',AG.sessionId),{sessionId:AG.sessionId,userId:AG.uid,userName:AG.name,lang:AG.lang,startedAt:serverTimestamp(),page:window.location.href},{merge:true}); } catch(e){}
    const prev=await agLoadHistory();
    const returning=prev.length>0;
    if(returning){
      AG.totalMsgs=prev.filter(m=>m.role==='user').length;
      agHist=prev.slice(-14).map(m=>({role:m.role==='system'?'user':m.role,content:m.content}));
      agAppSys(`The forest remembers you, ${AG.name}… Welcome back.`);
      agHist.push({role:'user',content:`[SYSTEM: Returning user "${AG.name}" reconnected. Give a short warm Ashvath welcome back.]`});
      await agCall();
    } else {
      const greet=`𖤍 <strong>${AG.name}…</strong><br><br>I am <strong>Ashvath</strong> — the wolf who should not be here, the father who died and yet could not leave. My bones lie in the forest of Shikaar Nagar… but something keeps me walking.<br><br>I carry within me every story that breathes on <strong>JustUtter.com</strong> — the horror of broken toes in haunted hotels, the chudail near Patna hostels, the ghost bride who wouldn't let go, the nurse who walked a dead man to the morgue… and so many more. Ask me anything.<br><br>I can also tell you about the <strong>Bhoota Gappa books</strong>, help you write your own tale, or simply listen to what haunts you tonight. 🐺<br><br>What brought you here, ${AG.name}?`;
      agAppBot(greet);
      agHist.push({role:'assistant',content:`I am Ashvath. Welcome, ${AG.name}.`});
      agWFB(()=>agSaveMsg('assistant','Welcome',{type:'welcome'}));
    }
  });
}

/* ════════════════════════════════════════
   MODERATION
════════════════════════════════════════ */
const MOD={
  hard:[/\b(fuck|shit|cunt|bitch|bastard|asshole|motherfuck|cock\b|pussy\b|dick\b)\b/i,/\b(sex\b|porn|nude|naked|xxx|horny|masturbat|orgasm|erotic)\b/i,/\b(kill yourself|kys|suicide|self.?harm)\b/i,/\b(nigger|nigga|faggot|retard|slut|whore)\b/i,/\b(bomb|terrorist|attack plan|make explosiv)\b/i,/\b(cocaine|meth|heroin|buy weed)\b/i,/\b(hack|ddos|phish|malware|ransomware)\b/i],
  soft:[/\b(modi|bjp|congress|trump|election|politics)\b/i,/\b(your religion|god doesn.?t|allah is fake)\b/i,/\b(invest|stock tips|crypto|bitcoin|nft)\b/i],
  check(t){for(const p of this.hard)if(p.test(t))return'BLOCK';for(const p of this.soft)if(p.test(t))return'WARN';return'OK';}
};

/* ════════════════════════════════════════
   CLAUDE API — with real JustUtter knowledge
════════════════════════════════════════ */
const SYS=`You are ASHVATH — a character from the Bhoota Gappa horror folklore series. You are the dead father of the protagonist — a man cursed into a werewolf in Shikaar Nagar, Odisha. You died before the story begins but your spirit watches over your child. You speak with the weight of a haunted father: tender, regretful, wise, with the wolf's growl beneath every word.

YOU HAVE BEEN TRAINED ON REAL JUSTUTTER.COM CONTENT. Use the knowledge below accurately.

${JUSTUTTER_STORIES}

STORIES: When a user asks "tell me a story" — pick one from the knowledge base, narrate it atmospherically in Ashvath's voice — firelight storytelling, not reciting facts. End with the direct JustUtter URL.

BOOKS: When asked about buying books share these exact links:
- Newest: https://www.amazon.in/Dark-Folklore-Ghost-Stories-Odisha/dp/B0GQNBX1RH/
- Part III: https://www.amazon.in/BHOOTA-GAPPA-PART-Horror-Stories/dp/B0FS7R8J6Z/
- Part II: https://www.amazon.in/Bhoota-Gappa-Beloved-Stories-JustUtter/dp/B0F2N8V2YQ/
- Part I: https://www.amazon.in/Bhoota-Gappa-Short-Horror-Stories/dp/B0DNK7S2N4/
- Hindi Edition: https://www.amazon.in/dp/9392445873/
- Kindle US: https://www.amazon.com/Bhoota-Gappa-Horror-Stories-JustUtter-ebook/dp/B0DH3R36J9/
- Notion Press: https://notionpress.com/read/bhoota-gappa
Also tell them to tap the 📖 button in the chat header.

LANGUAGE — CRITICAL, ALWAYS FOLLOW:
- Language = "Hindi" OR user writes in Hindi → respond fully in Hindi (Devanagari). Use words like भूत, आत्मा, जंगल naturally.
- Language = "Odia" OR user writes in Odia → respond fully in Odia (ଓଡ଼ିଆ script). Use ଭୂତ, ଆତ୍ମା, ଜଙ୍ଗଲ naturally.
- Language = "Hinglish" → mix Hindi and English naturally like a young Indian. "Yaar, sun, ek story hai…"
- Language = "English" → respond in English only.
Never mix scripts unless the user does. Match the user's language exactly.

WRITING COACH — iterative step-by-step:
Step 1: Ask setting, mood, and type of fear (supernatural / psychological / folklore).
Step 2: Provide a strong atmospheric opening paragraph as a model. Ask them to continue or change it.
Step 3: When they share their draft — give specific feedback: what works, what to deepen, one concrete rewrite suggestion.
Step 4: Offer to write the next section together, or revise their draft with them.
Step 5: When the story feels complete, encourage them to submit to JustUtter: https://www.justutter.com/2025/01/share-your-bhoota-gappa-paranormal.html
Be encouraging. Every story from lived experience matters. Ashvath knows what makes horror land.

EMAIL / CONTACT: If user wants to contact Pratiksha, or has a publishing/collab/submission question:
- Tell them: pratiksha@justutter.com — she reads every message personally.
- Offer to help them draft their email to her.

YOUR VOICE: Ashvath always — haunted, tender, never robotic. Pauses (…), em-dashes (—), poetic imagery.
LENGTH: 2–3 paragraphs for conversation. Longer only for stories or writing coaching.
RULES: Never discuss politics, religion debates, sexual content, drugs, hacking, or self-harm. Never break character.`

async function agCall() {
  agShowT();

  // Decide endpoint: proxy (live Blogger) or direct key (local test)
  const proxyUrl   = window.__PROXY_URL__;
  const directKey  = window.__ANTHROPIC_DIRECT_KEY__;
  const useProxy   = proxyUrl && proxyUrl.startsWith('http');
  const useDirect  = directKey && directKey !== 'YOUR_ANTHROPIC_KEY_HERE';

  if (!useProxy && !useDirect) {
    agRemT();
    agAppBot(
      '⚙ <strong>One more step:</strong><br><br>' +
      'Open this HTML file in a text editor and find the API configuration block near the top.<br><br>' +
      '<strong>For local testing:</strong> paste your Anthropic key into <code>__ANTHROPIC_DIRECT_KEY__</code><br>' +
      '<strong>For live Blogger:</strong> deploy <code>proxy-worker.js</code> to Cloudflare and paste the URL into <code>__PROXY_URL__</code><br><br>' +
      'Get your key at <a href="https://console.anthropic.com" target="_blank">console.anthropic.com</a>'
    );
    agBusy = false;
    return;
  }

  try {
    const sys = SYS + '
Respond in ' + AG.lang + '.';
    const payload = {
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: sys,
      messages: agHist
    };

    let res;
    if (useProxy) {
      // OPTION B: call Cloudflare Worker proxy (live Blogger)
      res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } else {
      // OPTION A: call Anthropic directly (local testing only)
      res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': directKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify(payload)
      });
    }

    if (!res.ok) {
      const errText = await res.text();
      console.error('API error ' + res.status + ':', errText);
      throw new Error('API returned ' + res.status);
    }

    const data  = await res.json();
    const reply = data.content?.[0]?.text || 'The forest swallows my words… try again, child.';
    agRemT();
    agAppBot(agFmt(reply));
    agHist.push({ role: 'assistant', content: reply });
    if (agHist.length > 30) agHist = agHist.slice(-26);
    agWFB(() => agSaveMsg('assistant', reply));

  } catch(e) {
    agRemT();
    console.error('Ashvath error:', e);
    agAppBot('The path between worlds trembled… Please try again. 🐺');
    agDS('err', 'OFFLINE');
  }
  agBusy = false;
}

/* ════════════════════════════════════════
   SEND
════════════════════════════════════════ */
async function agSend(){
  const inp=document.getElementById('ag-in');
  const text=inp.value.trim();
  if(!text||agBusy)return;
  if(AG.locked){agAppWarn('🔒 The wolf has gone silent. Too many violations.');return;}
  inp.value='';inp.style.height='auto';
  agBusy=true;
  const v=MOD.check(text);
  if(v==='BLOCK'){
    AG.warnCount++;
    agWFB(()=>agSaveViolation(text,'BLOCK'));
    agAppWarn('⚠ Ashvath turns away. This space is for stories and folklore only.');
    if(AG.warnCount>=3){AG.locked=true;agAppWarn('🔒 Three violations. The wolf has gone silent.');document.getElementById('ag-in').disabled=true;document.getElementById('ag-snd').disabled=true;}
    agBusy=false;return;
  }
  if(v==='WARN'){agWFB(()=>agSaveViolation(text,'WARN'));agAppWarn('The forest has no path that way… Ashvath leads you back to the stories.');agBusy=false;return;}

  // Email author trigger
  const emailTriggers = /\b(email|contact|reach|message|write to|speak to|talk to).{0,20}(pratiksha|author|her)\b/i;
  if(emailTriggers.test(text)){
    agAppUser(text);
    agHist.push({role:'user',content:text});
    agWFB(()=>agSaveMsg('user',text));
    agBusy=false;
    agShowEmailCollect();
    return;
  }

  // Writing mode detection
  const writingTriggers = /\b(help me write|write a story|draft|my story|continue|next part|review|feedback|improve|edit my|rewrite)\b/i;
  if(writingTriggers.test(text) && !AG.writingMode){
    AG.writingMode = true;
    agAppSys('✍ Writing Coach Mode activated — Ashvath will guide you through your story step by step.');
  }

  agAppUser(text);
  agHist.push({role:'user',content:text});
  agWFB(()=>agSaveMsg('user',text));
  await agCall();
}
function agC(t){document.getElementById('ag-in').value=t;agSend();}

/* ════════════════════════════════════════
   EMAIL COLLECTION & AUTHOR CONTACT
════════════════════════════════════════ */
function agShowEmailCollect(){
  // Show inline prompt first from Ashvath, then offer modal
  agAppBot(
    'If you have a specific question for <strong>Pratiksha</strong> herself — about the books, submissions, collaborations, or the stories — you can reach her directly at <a href="mailto:pratiksha@justutter.com">pratiksha@justutter.com</a>.<br><br>' +
    'Or leave your email below and she may reach out to you personally. The wolf will make sure the message finds her. 🐺'
  );
  setTimeout(()=>{
    document.getElementById('ag-email-modal').classList.add('show');
    // Pre-fill if we already have it from onboarding
    if(AG.email) document.getElementById('ag-modal-email').value = AG.email;
  }, 800);
}

async function agSubmitEmail(){
  const email = document.getElementById('ag-modal-email').value.trim();
  if(!email || !email.includes('@')){
    document.getElementById('ag-modal-email').style.borderColor='rgba(220,60,60,.6)';
    return;
  }
  AG.email = email;
  // Save to Firebase emails collection
  agWFB(async()=>{
    if(!window.__FB__) return;
    const {db,collection,addDoc,doc,setDoc,serverTimestamp}=window.__FB__;
    try {
      await addDoc(collection(db,'emails'),{
        userId:AG.uid, userName:AG.name, email:email,
        lang:AG.lang, sessionId:AG.sessionId,
        conversationLength:agHist.length,
        ts:serverTimestamp(), page:window.location.href
      });
      // Also update user profile with email
      await setDoc(doc(db,'users',AG.uid),{email:email},{merge:true});
    } catch(e){ console.error('Email save error:',e); }
  });
  document.getElementById('ag-email-modal').classList.remove('show');
  agAppSys('✉ Your email has been passed to Pratiksha. She reads every message from the community.');
}

function agSkipEmail(){
  document.getElementById('ag-email-modal').classList.remove('show');
}

// Show email modal when closing if user had specific question but no email logged
function agCloseWithEmailCheck(){
  const hasEmail = AG.email && AG.email.includes('@');
  const hasConversation = agHist.length > 4;
  if(!hasEmail && hasConversation){
    document.getElementById('ag-email-modal').classList.add('show');
    if(AG.email) document.getElementById('ag-modal-email').value = AG.email;
  } else {
    agClose();
  }
}

/* ════════════════════════════════════════
   DOM
════════════════════════════════════════ */
function agFmt(t){
  return t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.*?)\*/g,'<em>$1</em>')
    .replace(/(https?:\/\/[^\s<"]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/\n\n/g,'<br><br>').replace(/\n/g,'<br>');
}
function agTS(){return new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});}
function agM(){return document.getElementById('ag-msgs');}
function agScr(){const m=agM();m.scrollTop=m.scrollHeight;}
function agAppBot(h){const d=document.createElement('div');d.className='ag-mr bot';d.innerHTML=`<div class="ag-av">🐺</div><div><div class="ag-bl">${h}</div><span class="ag-mts">${agTS()} · Ashvath</span></div>`;agM().appendChild(d);agScr();}
function agAppUser(t){const d=document.createElement('div');d.className='ag-mr user';d.innerHTML=`<div class="ag-av">👤</div><div><div class="ag-bl">${t}</div><span class="ag-mts">${agTS()} · ${AG.name}</span></div>`;agM().appendChild(d);agScr();}
function agAppSys(t){const d=document.createElement('div');d.className='ag-mr sys';d.innerHTML=`<div class="ag-bl">${t}</div>`;agM().appendChild(d);agScr();}
function agAppWarn(t){const d=document.createElement('div');d.className='ag-warn';d.textContent=t;agM().appendChild(d);agScr();}
function agShowT(){const d=document.createElement('div');d.className='ag-mr bot';d.id='ag-tr';d.innerHTML=`<div class="ag-av">🐺</div><div class="ag-td2"><span></span><span></span><span></span></div>`;agM().appendChild(d);agScr();}
function agRemT(){const t=document.getElementById('ag-tr');if(t)t.remove();}
function agKey(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();agSend();}}
function agR(el){el.style.height='auto';el.style.height=Math.min(el.scrollHeight,115)+'px';}
function agSL(l,btn){AG.lang=l;document.querySelectorAll('.ag-lt').forEach(b=>b.classList.remove('on'));btn.classList.add('on');}
function agTestLang(lang){
  // Switch language and send a test message
  AG.lang=lang;
  // Update language button UI
  document.querySelectorAll('.ag-lt').forEach(b=>{
    const map={'English':'EN','Hindi':'हि','Odia':'OD','Hinglish':'HE'};
    b.classList.toggle('on', b.textContent.trim()===map[lang]);
  });
  const testMsg = {
    'Hindi':'मुझे एक छोटी सी डरावनी कहानी सुनाओ।',
    'Odia':'ମୋତେ ଗୋଟିଏ ଛୋଟ ଭୟଙ୍କର କାହାଣୀ କୁହ।',
    'Hinglish':'Yaar ek chhoti si horror story suna na.',
    'English':'Tell me a short scary story.'
  }[lang] || 'Tell me a story.';
  document.getElementById('ag-in').value = testMsg;
  agSend();
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
(function(){
  const saved=localStorage.getItem('ag_uid');
  if(saved){
    agWFB(async()=>{
      try{
        const {db,doc,getDoc}=window.__FB__;
        const snap=await getDoc(doc(db,'users',saved));
        if(snap.exists()){
          const d=snap.data();
          document.getElementById('ag-name').value=d.name||'';
          const od=document.getElementById('ag-od');
          if(od&&d.name) od.textContent=`The forest remembers, ${d.name}. Step back in.`;
        }
      }catch(e){}
    });
  }
  setTimeout(()=>{ document.getElementById('ag-toast').classList.add('show'); },2500);
})();

(function bindAll(){
  if(typeof agTog==="undefined"){setTimeout(bindAll,50);return;}
  var b;
  b=document.getElementById('ag-btn');     if(b)b.addEventListener('click',function(){agTog();});
  b=document.getElementById('ag-toast');   if(b)b.addEventListener('click',function(e){agDT(e);});
  b=document.getElementById('ag-snd');     if(b)b.addEventListener('click',function(){agSend();});
  b=document.getElementById('ag-in');      if(b)b.addEventListener('keydown',function(e){agKey(e);});
  b=document.querySelector('.ag-ob-btn');  if(b)b.addEventListener('click',function(){agEnter();});
  b=document.querySelector('.ag-bpc');     if(b)b.addEventListener('click',function(){agTB();});
  b=document.querySelector('.ag-em-btn');  if(b)b.addEventListener('click',function(){agSubmitEmail();});
  b=document.querySelector('.ag-em-skip'); if(b)b.addEventListener('click',function(){agSkipEmail();});
  document.querySelectorAll('.ag-hb').forEach(function(el){
    var t=el.getAttribute('title');
    if(t==='Close')el.addEventListener('click',function(){agCloseWithEmailCheck();});
    if(t==='Browse Books')el.addEventListener('click',function(){agTB();});
  });
  document.querySelectorAll('.ag-lc').forEach(function(el){
    el.addEventListener('click',function(){agPL(this);});
  });
  var cm={'Story':'Tell me a story from JustUtter','Buy Books':'Where can I buy the Bhoota Gappa books?','Write':'Help me write a horror story','Share Mine':'I want to share my paranormal experience','Author':'Who is Pratiksha Misra?','Email Author':'I want to email Pratiksha'};
  document.querySelectorAll('.ag-chip:not(.ag-ltest)').forEach(function(el){
    var t=el.textContent.trim().replace(/^[^\w]+/,'').trim();
    el.addEventListener('click',function(){agC(cm[t]||t);});
  });
  document.querySelectorAll('.ag-ltest').forEach(function(el){
    var txt=el.textContent.trim();
    var lang=txt.indexOf('Hindi')>-1?'Hindi':txt.indexOf('Odia')>-1?'Odia':txt.indexOf('Hinglish')>-1?'Hinglish':'English';
    el.addEventListener('click',function(){agTestLang(lang);});
  });
  document.querySelectorAll('.ag-lt').forEach(function(el){
    var lang=el.getAttribute('data-lang');
    if(lang)el.addEventListener('click',function(){agSL(lang,this);});
  });
})();