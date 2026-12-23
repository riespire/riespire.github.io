/* One player for every chapter. chapter.html?c=<id> plays a chapter, &w=<word> opens it at that word,
   chapter.html?review=1 plays words that are due today, and ?review=miss plays the ones last answered wrong. */
const Q=new URLSearchParams(location.search), REVIEW=Q.get('review');
const $=s=>document.querySelector(s), app=$('#app'), feed=$('#feed'), sheet=$('#sheet');
const BOOKS={}, SKY=['#FFD23F','#8AD4FF','#FF9FC0','#86E0B0','#C5B4FF','#FFA35C','#7FE0E0'];
const HSK={add(d){ BOOKS[d.id]=d; Object.assign(SCENES,d.scenes||{}); Object.values(d.words).forEach((w,i)=>w.bg??=SKY[i%7]); d.feed??=plan(d); }};
/* Lay out a chapter that has no feed of its own. Each word is met once, then practised a few cards later and again later still.
   see 'a b c' wrong words for the picture | gap [sentence,'a b c',english] | right [good,bad,english,why] | order 1. gap and right can be lists. */
function plan(d){
  const names=CHAPTERS.find(c=>c.id===d.id).words, ids=Object.keys(names), n=ids.length, many=x=>!x?[]:Array.isArray(x[0])?x:[x];
  const jobs=ids.map((w,i)=>{ const o=d.words[w], han=d.han||i%2, by=k=>[2,4,1,3,5].map(q=>ids[(i+q)%n]).filter((x,j,a)=>x!==w&&a.indexOf(x)===j).slice(0,3).map(k);
    const see=o.see?{k:'see',w,a:o.is||names[w].split(' / ')[0],o:o.see.split(' ')}:null, listen={k:'listen',w,a:han?names[w]:o.m,o:by(x=>han?names[x]:d.words[x].m)};
    const gaps=many(o.gap).map(([s,x,en])=>({k:'gap',w,s,o:x.split(' ').map(shown),en})), rights=many(o.right).map(([a,x,en,why])=>({k:'right',w,a,x,en,why})), order=o.order?[{k:'order',w}]:[];
    const first=see&&i%3!==1?see:listen, second=rights[0]||(see&&first===listen?see:null);
    const all=[first,second,gaps[0],...order,rights[1],gaps[1]].filter(Boolean); (d.pool??=[]).push(...all,...(see&&!all.includes(see)?[see]:[]));
    return n<5?all:[i%3===2&&order[0]||first,rights[0],gaps[0],n<8&&order[0]].filter((x,j,a)=>x&&a.indexOf(x)===j); });   // the rest of the pool is kept for the daily review
  const feed=[{k:'cover',scene:d.cover||ids[0],bg:SKY[CHAPTERS.findIndex(c=>c.id===d.id)%7]}], due=[];
  ids.forEach((w,i)=>{ feed.push({k:'meet',w}); jobs[i].forEach((j,q)=>due.push([i+1+q*2,q,j])); due.sort((a,b)=>a[0]-b[0]||b[1]-a[1]); let room=i<1?0:i===n-1?0:jobs.flat().length>n*2.2?2+i%2:2; while(room-->0&&due.length&&due[0][0]<=i+.99) feed.push(due.shift()[2]); });
  if(d.match) due.splice(Math.ceil(due.length/2),0,[0,0,{k:'match',w:d.match.split(' ')}]);
  due.forEach(x=>feed.push(x[2])); if(d.story) feed.push({k:'story',...d.story}); if(d.ask) feed.push({k:'ask',...d.ask});
  feed.push({k:'end',scene:'cover',bg:'#86E0B0'}); return feed;
}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const shuffle=a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const PUNCT=/^[，。？！：、；]$/;
const I={back:'<path d="M20 12H4M11 5l-7 7 7 7"/>',loud:'<path d="M4 9v6h4l5 4V5L8 9H4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9H4zM17 9.500l4 5M21 9.500l-4 5"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'};
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
let P=read('hsk-prefs',{sound:true,py:false}); app.classList.toggle('py',P.py);

/* ---------- SOUND: recorded clips, with the device's Chinese voice for sentences that have none ---------- */
const player=new Audio(), blobs={}; let turn=0, unlocked=false;
const web=location.protocol.startsWith('http');
function clip(url){ return blobs[url]??=web?fetch(url).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(b=>URL.createObjectURL(b)).catch(()=>{ delete blobs[url]; return url; }):Promise.resolve(url); }
const clipOf=(c,kind)=>`audio/${CHAPTERS.find(x=>x.id===c.book).audio}/${c.w}-${kind}.mp3`;
function hush(){ turn++; player.pause(); window.speechSynthesis?.cancel(); document.querySelectorAll('.play.on').forEach(b=>b.classList.remove('on')); }
async function play(urls,btn){
  hush(); const me=turn; btn?.classList.add('on');
  for(const u of urls){ const src=await clip(u); if(me!==turn) return; player.src=src;
    try{ await player.play(); }catch(e){ break; }
    await new Promise(r=>{ player.onended=player.onerror=player.onpause=r; }); if(me!==turn) return;
    await new Promise(r=>setTimeout(r,350)); if(me!==turn) return; }
  btn?.classList.remove('on');
}
function say(text,btn){
  hush(); const s=window.speechSynthesis; if(!s) return; const me=turn, vs=s.getVoices(), v=vs.find(x=>/^zh[-_]CN/i.test(x.lang)&&x.localService)||vs.find(x=>/^zh[-_]CN/i.test(x.lang));
  const u=new SpeechSynthesisUtterance(text); u.lang='zh-CN'; if(v) u.voice=v; u.rate=.85; btn?.classList.add('on'); u.onend=u.onerror=()=>{ if(me===turn) btn?.classList.remove('on'); }; s.speak(u);
}
// Phones only allow sound after a tap, so the first tap plays the card you are on.
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
addEventListener('click',e=>{ if(unlocked) return; unlocked=true; if(!player.paused) return; player.src=SILENT; player.play().catch(()=>{}); if(!e.target.closest('button,a,.tk')) voice(true); },true);

/* ---------- TEXT ---------- */
const esc=s=>s.replace(/"/g,'&quot;');
const shown=t=>t.replace(/~[^\s\]]+/g,'');   // 得~děi is written 得 but has its own entry in the dictionary
const plain=s=>shown(s).replace(/[\[\]\s]/g,'');
// Words become tappable, and punctuation sticks to the word before it.
function zh(s,mark,hole){
  const ts=s.split(' '); let h='';
  for(let i=0;i<ts.length;i++){ let t=ts[i], after=''; while(ts[i+1]&&PUNCT.test(ts[i+1])) after+=ts[++i];
    const gap=t[0]==='['; if(gap) t=t.slice(1,-1);
    const w=gap&&hole?'<span class="hole">&nbsp;</span>':`<span class="tk${gap||(mark&&mark.includes(shown(t)))?' new':''}" data-t="${esc(t)}"><ruby>${shown(t)}<rt>${DICT[t]?.p||''}</rt></ruby></span>`;
    h+=after?`<span class="nb">${w}${after}</span>`:w; }
  return h;
}

/* ---------- BUILD THE LIST OF CARDS ---------- */
let CARDS=[], ID=Q.get('c'), KEY='hsk-'+ID, S={at:0,seen:[],n:0}, chapter;
const word=c=>BOOKS[c.book].words[c.w], hanzi=c=>CHAPTERS.find(x=>x.id===c.book).words[c.w];
const parts=h=>h.split(/ \/ |…/).flatMap(x=>[x,x+'了']), marks=c=>[...parts(hanzi(c)),...(word(c).mk||[])], zsize=h=>{ const u=[...h].reduce((a,x)=>a+(/[\u4e00-\u9fff]/.test(x)?1:x==='…'?.9:.3),0); return Math.min(112,Math.floor((u>2.5?330:300)/u)); };
const exercise=c=>['see','listen','gap','order','right','match','ask'].includes(c.k);
function build(){
  if(REVIEW){
    const keys=(REVIEW==='miss'?missed():due()).slice(0,15);
    CARDS=keys.map((k,i)=>{ const [book,w]=k.split('/'), own=(BOOKS[book].pool||BOOKS[book].feed).filter(c=>c.w===w&&['see','listen','gap','order','right'].includes(c.k)); const c=own[(today()+i)%own.length]; return {...c,book,key:k}; });
    CARDS.push({k:'done',scene:'jiankang',bg:'#86E0B0',total:keys.length});
  } else {
    chapter=CHAPTERS.find(c=>c.id===ID); CARDS=BOOKS[ID].feed.map((c,i)=>({...c,book:ID,base:i,key:c.w&&typeof c.w==='string'?ID+'/'+c.w:null}));
    S={...S,...read(KEY,{})}; S.n=CARDS.length; write(KEY,S);
  }
}

/* ---------- CARDS ---------- */
const HOME='index.html';
function topBar(c){
  const ws=REVIEW?null:Object.keys(BOOKS[ID].words), label=c.k==='meet'?`Word ${ws.indexOf(c.w)+1} of ${ws.length}`:REVIEW?(REVIEW==='miss'?'Missed words':'Review'):c.retry?'Try again':'';
  return `<div class="top"><div class="left"><a class="ic" draggable="false" href="${HOME}" aria-label="All levels">${svg(I.back)}</a><span>${label}</span></div>
  <div class="right">${REVIEW?'':`<button class="ic" data-do="list" aria-label="All words in this chapter">${svg(I.list)}</button>`}<button class="ic pyb" data-do="py" aria-label="Show pinyin" aria-pressed="${P.py}">pīn</button><button class="ic snd" data-do="sound" aria-label="Sound" aria-pressed="${P.sound}">${svg(P.sound?I.loud:I.mute)}</button></div></div>`;
}
const bar=c=>`<div class="bar"><i style="width:${REVIEW?0:Math.round((c.base??0)/(S.n-1)*100)}%"></i></div>`;
const playBtn=(what,label,cls='')=>`<button class="play ${cls}" data-play="${what}" aria-label="${label}">${svg(I.loud)}</button>`;
const pic='<div class="pic"><canvas aria-hidden="true"></canvas></div>';
const optBtn=(o,i)=>`<button class="opt" data-i="${i}">${o}</button>`;
const idle='<div class="fb idle" aria-live="polite">Swipe up to skip.</div>';
function html(c){
  const w=c.w&&typeof c.w==='string'?word(c):null;
  switch(c.k){
  case 'cover': { const n=Object.keys(chapter.words).length; return `${topBar(c)}${pic}<div class="flow"><p style="font-size:18px;font-weight:600">HSK ${chapter.level}, ${chapter.topic}</p><h1 class="title">${chapter.name}</h1><p class="en">${n} words, then a short story that uses them. Tap any Chinese word to hear it and see what it means.</p><div class="btns"><button class="btn main" data-do="next">${S.seen.length>1?'Start again from the top':'Start'}</button></div></div>`; }
  case 'meet': { const h=hanzi(c); return `${topBar(c)}${pic}<div class="flow"><div><p class="hz" lang="zh-CN" style="--z:${zsize(h)}px">${h}</p></div>
    <div class="pn">${playBtn('w','Hear the word')}<div><p>${w.p}</p><p class="mean">${w.m}</p></div></div>
    <div class="sen">${playBtn('s','Hear the sentence')}<div><p class="zh" lang="zh-CN">${zh(w.s,marks(c))}</p><p class="en">${w.en}</p></div></div></div>`; }
  case 'see': c.list=shuffle([c.a,...c.o]); return `${topBar(c)}<div class="pic see"><canvas aria-hidden="true"></canvas></div><div class="flow"><h1>Which word fits the picture?</h1><div class="opts" lang="zh-CN">${c.list.map(optBtn).join('')}</div>${idle}</div>`;
  case 'listen': { c.list=shuffle([c.a,...c.o]); const han=/[\u4e00-\u9fff]/.test(c.a); return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>${han?'Which word do you hear?':'What does it mean?'}</h1>${playBtn('w','Play the word','big')}<div class="opts${han?'':' en'}">${c.list.map(optBtn).join('')}</div>${idle}</div>`; }
  case 'gap': c.list=shuffle([c.a=shown(c.s.match(/\[(.+?)\]/)[1]),...c.o]); return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>Fill the gap</h1><p class="zh sentence" lang="zh-CN" style="font-size:calc(31px*var(--s))">${zh(c.s,null,true)}</p><div class="opts" lang="zh-CN">${c.list.map(optBtn).join('')}</div>${idle}</div>`;
  case 'right': c.list=shuffle([c.a,c.x]); return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>Which sentence is correct?</h1><p class="en">${c.en}</p><div class="opts one" lang="zh-CN">${c.list.map((o,i)=>optBtn(plain(o),i)).join('')}</div>${idle}</div>`;
  case 'order': { c.want=w.s.split(' ').filter(t=>!PUNCT.test(t)); do c.list=shuffle(c.want); while(c.list.join()===c.want.join()); c.got=[];
    return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>Build the sentence</h1><p class="en" style="font-size:calc(20px*var(--s))">${w.en}</p><div class="line" lang="zh-CN"></div><div class="pool" lang="zh-CN">${c.list.map((t,i)=>`<button class="chip" data-i="${i}">${shown(t)}</button>`).join('')}</div>${idle}</div>`; }
  case 'match': { c.left=shuffle(c.w); c.rightSide=shuffle(c.w); const b=BOOKS[c.book].words; return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>Match the pairs</h1><div class="opts en">${c.left.map((k,i)=>`<button class="opt" lang="zh-CN" style="font-size:calc(${chapter.words[k].length>5?18:chapter.words[k].length>3?21:26}px*var(--s))" data-m="z${k}">${chapter.words[k]}</button><button class="opt" data-m="e${c.rightSide[i]}">${b[c.rightSide[i]].m}</button>`).join('')}</div><div class="fb idle" style="min-height:calc(64px*var(--s))" aria-live="polite">Tap a word, then its meaning.</div></div>`; }
  case 'story': return `${topBar(c)}<div class="gapfill"></div><div class="flow story"><div class="pn">${playBtn('story','Hear the story')}<p lang="zh-CN">${plain(c.title)}</p></div><p class="zh" lang="zh-CN">${zh(c.s,Object.keys(chapter.words).flatMap(k=>marks({book:ID,w:k})))}</p><button class="btn" data-do="english">Show the English</button></div>`;
  case 'ask': c.list=shuffle([c.a,...c.o]); return `${topBar(c)}<div class="gapfill"></div><div class="flow"><h1>About the story</h1><p class="zh" lang="zh-CN">${zh(c.q)}</p><div class="opts one" lang="zh-CN">${c.list.map((o,i)=>optBtn(plain(o),i)).join('')}</div>${idle}</div>`;
  case 'end': case 'done': return `${topBar(c)}${pic}<div class="flow" id="end"></div>`;
  }
}
const light=c=>['cover','meet','end','done'].includes(c.k);
const colour=c=>c.k==='meet'?word(c).bg:c.bg||'#1D2044';
function make(c){ const el=document.createElement('section'); el.className='card'+(light(c)?'':' dark'); el.style.setProperty('--bg',colour(c)); el.innerHTML=html(c)+bar(c); el.c=c; el.cv=el.querySelector('canvas');
  el.scene=c.k==='meet'||c.k==='see'?c.w:c.scene; el.setAttribute('aria-label',{cover:'Chapter cover',meet:'New word',end:'End of chapter',done:'End of review',story:'Story'}[c.k]||'Exercise'); return el; }
function finish(el){
  const c=el.c, box=el.querySelector('#end'), right=[...feed.children].filter(e=>e.ok===true&&!e.c.retry).length, all=[...feed.children].filter(e=>e.ok!==undefined&&!e.c.retry).length, x=missed().filter(k=>REVIEW||k.startsWith(ID+'/')), next=!REVIEW&&CHAPTERS[CHAPTERS.indexOf(chapter)+1];
  const come=REVIEW?0:known().filter(([k,w])=>k.startsWith(ID+'/')&&w.d===today()+1).length;
  box.innerHTML=REVIEW&&!c.total?`<h1 class="title">Nothing to review</h1><p class="en">Words you have practised come back here when it is time to see them again.</p><div class="btns"><a class="btn main" href="${HOME}">Choose a chapter</a></div>`:
   `<h1 class="title">${REVIEW?'Review done':'Chapter done'}</h1><p class="en" style="font-size:calc(19px*var(--s))">${all?`${right} of ${all} right the first time.`:'You read it without answering any exercise.'} ${come?`${come} word${come>1?'s come':' comes'} back tomorrow.`:''}</p>
   <div class="btns">${x.length?`<a class="btn main" href="chapter.html?review=miss">Practise ${x.length} missed word${x.length>1?'s':''}</a>`:next?`<a class="btn main" href="chapter.html?c=${next.id}">Next: ${next.name}</a>`:''}<a class="btn${x.length||next?'':' main'}" href="${HOME}">All levels</a></div>`;
}

/* ---------- LAYOUT: shrink the text a little until everything fits ---------- */
function fitOne(el){ const f=el.querySelector('.flow'), p=el.querySelector('.pic'), used=[...el.children].filter(x=>x!==f&&x!==p&&!x.classList.contains('gapfill')).reduce((a,x)=>a+x.offsetHeight,0), H=el.clientHeight, top=Math.min(1.12,app.clientWidth/390)*(p||el.c.k==='story'?1:1.14);
  for(const [room,low] of p?[[Math.min(300,H*.36),.86],[H*.27,.74],[H*.18,.58]]:[[24,.86],[0,.5]]) for(let s=top;s>=low;s-=.03){ el.style.setProperty('--s',s.toFixed(3)); if(used+f.offsetHeight+room<=H&&f.scrollWidth<=f.clientWidth+1) return; } }
const fit=()=>[...feed.children].forEach(fitOne);

/* ---------- FEED ---------- */
let cur=null, t0=0, held=0, last=0;
const at_=()=>feed.children[Math.round(feed.scrollTop/feed.clientHeight)];
function go(el,smooth=true){ if(el) feed.scrollTo({top:[...feed.children].indexOf(el)*feed.clientHeight,behavior:smooth&&!calm.matches?'smooth':'instant'}); }
function arrive(el){
  if(!el||el===cur) return; cur=el; t0=performance.now(); held=0; tipOff();
  if(!REVIEW&&el.c.base!=null){ S.at=el.c.base; if(!S.seen.includes(S.at)) S.seen.push(S.at); write(KEY,S); }
  if(el.c.k==='end'||el.c.k==='done'){ finish(el); fitOne(el); }
  $('meta[name=theme-color]').content=light(el.c)?colour(el.c):'#1D2044';
  hush(); voice(true);
}
// What a card says when you land on it.
function voice(auto){ if(!cur||!P.sound&&auto) return; const c=cur.c; if(c.k==='meet') play([clipOf(c,'w'),clipOf(c,'s')],cur.querySelector('[data-play=w]')); else if(c.k==='listen') play([clipOf(c,'w')],cur.querySelector('.play')); }
let raf=0; feed.addEventListener('scroll',()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>feed.clientHeight&&arrive(at_())); },{passive:true});
function frame(now){ requestAnimationFrame(frame); if(!cur) return; if(sheet.classList.contains('open')){ held+=now-last; last=now; return; } last=now;
  const t=calm.matches?2.4:Math.max(0,(now-t0-held)/1000);
  for(const el of [cur,cur.previousElementSibling,cur.nextElementSibling]) if(el?.cv){ if(el===cur){ paint(el.cv,el.scene,el.c.k==='see'?'#E9E9F7':colour(el.c),t); el.still=''; } else { const k=el.cv.clientWidth+'x'+el.cv.clientHeight; if(el.still!==k){ paint(el.cv,el.scene,el.c.k==='see'?'#E9E9F7':colour(el.c),calm.matches?2.4:0); el.still=k; } } } }

/* ---------- ANSWERS ---------- */
function verdict(el,ok,extra=''){ const c=el.c, w=c.w&&typeof c.w==='string'?word(c):null, fb=el.querySelector('.fb'); fb.classList.remove('idle');
  let line='';
  if(c.k==='see'||c.k==='listen') line=`<p class="zh" lang="zh-CN">${hanzi(c)} <span style="font-size:.85em">${w.p}</span></p><p>${w.m}</p>`;
  if(c.k==='gap'||c.k==='ask') line=`<p>${c.en}</p>`;
  if(c.k==='right') line=`<p>${c.why}</p>`;
  if(c.k==='order'&&!ok) line=`<p class="zh" lang="zh-CN">${plain(w.s)}</p>`;
  fb.innerHTML=`<b>${ok?'Right':'Not quite'}</b>${line}${extra}`;
  if(P.sound){ if(c.k==='see'||c.k==='listen') play([clipOf(c,'w')]); else if(c.k==='order'||c.clip) play([clipOf(c,'s')]); else if(c.k==='gap') say(plain(c.s)); else if(c.k==='right') say(plain(c.a)); }
  settle(el,ok); fitOne(el); }
function settle(el,ok){ const c=el.c; el.ok=ok; navigator.vibrate?.(ok?10:[20,50,20]); if(c.key) { if(!(c.retry&&ok&&!REVIEW)) grade(c.key,ok,!!REVIEW); }
  if(!ok&&c.key){ const again={...c,retry:1,base:null}, from=[...feed.children].indexOf(el), all=[...feed.children], stop=all.findIndex((e,i)=>i>from&&['story','end','done'].includes(e.c.k)); const n=make(again); feed.insertBefore(n,all[Math.min(from+4,stop<0?all.length-1:stop)]); fitOne(n); } }
function choose(el,b){ if(el.ok!==undefined) return; const c=el.c, v=c.list[+b.dataset.i], ok=v===c.a;
  el.querySelectorAll('.opt').forEach((o,i)=>{ if(c.list[i]===c.a) o.classList.add('good'); else if(o===b) o.classList.add('bad'); else o.classList.add('dim'); });
  if(c.k==='gap'){ const h=el.querySelector('.hole'); h.textContent=c.a; } verdict(el,ok); }
function chip(el,b){ if(el.ok!==undefined) return; const c=el.c, line=el.querySelector('.line');
  if(b.parentElement===line){ c.got.splice([...line.children].indexOf(b),1); el.querySelector(`.pool [data-i="${b.dataset.i}"]`).classList.remove('used'); b.remove(); return; }
  c.got.push(c.list[+b.dataset.i]); const n=b.cloneNode(true); line.append(n); b.classList.add('used'); fitOne(el);
  if(c.got.length===c.want.length){ const ok=[c.want.join(' '),...(word(c).alt||[])].includes(c.got.join(' ')); line.classList.add(ok?'good':'bad'); el.querySelector('.pool').style.display='none'; verdict(el,ok); } }
function pair(el,b){ if(b.classList.contains('good')) return; const s=el.querySelector('.sel'); el.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));
  const kind=b.dataset.m[0], k=b.dataset.m.slice(1); if(!s||s===b||s.dataset.m[0]===kind){ s?.classList.remove('sel'); if(s!==b) b.classList.add('sel'); if(kind==='z'&&P.sound) play([clipOf({book:el.c.book,w:k},'w')]); return; }
  s.classList.remove('sel'); const fb=el.querySelector('.fb'); if(s.dataset.m.slice(1)===k){ s.classList.add('good'); b.classList.add('good'); setTimeout(()=>fitOne(el),0); fitOne(el); if(P.sound&&kind==='z') play([clipOf({book:el.c.book,w:k},'w')]); }
  else { [s,b].forEach(x=>x.classList.add('bad')); el.slips=(el.slips||0)+1; const z=(kind==='z'?b:s).dataset.m.slice(1); grade(el.c.book+'/'+z,false); fb.textContent='Not a pair. Try another one.'; return; }
  if(el.querySelectorAll('.good').length===el.c.w.length*2){ fb.classList.remove('idle'); fb.innerHTML=`<b>${el.slips?'All matched':'All matched, no mistakes'}</b>`; el.ok=!el.slips; } else fb.textContent='Tap a word, then its meaning.'; }

/* ---------- WORD TIP AND PANEL ---------- */
let tipT; function tipOff(){ clearTimeout(tipT); $('#tip').classList.remove('open'); }
function tip(t){ const d=DICT[t]; if(!d) return; $('#tip').innerHTML=`<b lang="zh-CN">${shown(t)}</b><i>${d.p}</i><span>${d.m}</span>`; $('#tip').classList.add('open'); clearTimeout(tipT); tipT=setTimeout(tipOff,4000); if(P.sound) say(shown(t)); }
let from; function open(h){ from=document.activeElement; hush(); tipOff(); sheet.innerHTML=h; sheet.inert=false; sheet.scrollTop=0; sheet.classList.add('open'); $('#shade').classList.add('open'); feed.inert=true; sheet.querySelector('button')?.focus({preventScroll:true}); }
function close(){ sheet.classList.remove('open'); sheet.inert=true; feed.inert=false; $('#shade').classList.remove('open'); from?.focus?.({preventScroll:true}); }
$('#shade').onclick=close;
sheet.onclick=e=>{ const r=e.target.closest('[data-go]'); if(r){ close(); go([...feed.children].find(x=>x.c.k==='meet'&&x.c.w===r.dataset.go),false); } else if(e.target.closest('[data-x]')) close(); };

feed.addEventListener('click',e=>{
  const el=e.target.closest('.card'), b=e.target.closest('button,.tk'); if(!b){ tipOff(); return; }
  if(b.matches('.tk')) return tip(b.dataset.t);
  if(b.matches('.chip')) return chip(el,b);
  if(b.dataset.m) return pair(el,b);
  if(b.matches('.opt')) return choose(el,b);
  if(b.dataset.play){ const k=b.dataset.play; return k==='story'?say(plain(el.c.s),b):play([clipOf(el.c,k)],b); }
  switch(b.dataset.do){
   case 'next': return go(el.nextElementSibling);
   case 'sound': P.sound=!P.sound; write('hsk-prefs',P); document.querySelectorAll('.snd').forEach(x=>{ x.innerHTML=svg(P.sound?I.loud:I.mute); x.setAttribute('aria-pressed',P.sound); }); return P.sound?voice(true):hush();
   case 'py': P.py=!P.py; write('hsk-prefs',P); app.classList.toggle('py',P.py); document.querySelectorAll('.pyb').forEach(x=>x.setAttribute('aria-pressed',P.py)); return fit();
   case 'english': return open(`<h2>${el.c.en1}</h2><p>${el.c.en}</p><button class="btn main" data-x>Close</button>`);
   case 'list': return open(`<h2>Words in this chapter</h2>${Object.entries(chapter.words).map(([k,h])=>`<button class="row" data-go="${k}"><b lang="zh-CN">${h}</b><span><i>${BOOKS[ID].words[k].p}</i><br>${BOOKS[ID].words[k].m}</span></button>`).join('')}`);
  }
});
addEventListener('keydown',e=>{ if(e.key==='Escape') return sheet.classList.contains('open')?close():tipOff(); if(sheet.classList.contains('open')) return;
  if(e.key==='ArrowDown'||e.key==='PageDown'){ e.preventDefault(); go(cur.nextElementSibling); } if(e.key==='ArrowUp'||e.key==='PageUp'){ e.preventDefault(); go(cur.previousElementSibling); } });
document.addEventListener('visibilitychange',()=>{ if(document.hidden) hush(); });

/* ---------- START ---------- */
const load=id=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=`data/${id}.js`; s.onload=ok; s.onerror=no; document.head.append(s); });
(async()=>{
  const need=REVIEW?CHAPTERS.map(c=>c.id):CHAPTERS.some(c=>c.id===ID)?[ID]:null; if(!need) return location.replace(HOME);
  await Promise.all(need.map(load)); build(); document.title=REVIEW?'HSK review':`${chapter.name}, HSK ${chapter.level}`;
  feed.append(...CARDS.map(make)); await Promise.race([document.fonts?.ready,new Promise(r=>setTimeout(r,1500))]); fit();
  const w=Q.get('w'), start=w?[...feed.children].find(x=>x.c.k==='meet'&&x.c.w===w):!REVIEW&&S.at<S.n-1?feed.children[S.at]:feed.children[0]; go(start,false); arrive(start); requestAnimationFrame(frame);
  if(REVIEW) [...new Set(CARDS.filter(c=>c.w).map(c=>clipOf(c,'w')))].forEach(clip); else Object.keys(chapter.words).forEach(k=>['w','s'].forEach(x=>clip(clipOf({book:ID,w:k},x))));
  let W=app.clientWidth,H=app.clientHeight; new ResizeObserver(()=>{ if(!app.clientHeight||(W===app.clientWidth&&H===app.clientHeight)) return; W=app.clientWidth; H=app.clientHeight; const k=cur; fit(); go(k,false); }).observe(app);
})();
