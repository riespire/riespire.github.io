/* What this device remembers. hsk-<chapter>: place in a chapter. hsk-words: when each word should come back.
   A word comes back after 1 day, then 2, 4, 8, 16 and 32 days. A wrong answer sends it back to 1 day. */
const read=(k,d)=>{ try{ return JSON.parse(localStorage.getItem(k))??d; }catch(e){ return d; } };
const write=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const GAPS=[1,2,4,8,16,32];
/* w[key] = {b: step in GAPS, d: day it is due, x: 1 if last answered wrong} */
function grade(key,ok,review){
  const all=read('hsk-words',{}), w=all[key];
  if(!ok) all[key]={b:0,d:today()+1,x:1};
  else if(!w) all[key]={b:0,d:today()+1,x:0};
  else if(review&&!(w.x&&w.d>today())){ const b=w.x?0:Math.min(w.b+1,GAPS.length-1); all[key]={b,d:today()+GAPS[b],x:0}; }
  else if(review) all[key]={...w,x:0};
  write('hsk-words',all);
}
const known=()=>Object.entries(read('hsk-words',{})).filter(([k])=>CHAPTERS.some(c=>k.startsWith(c.id+'/')&&c.words[k.split('/')[1]]));
const due=()=>known().filter(([,w])=>w.d<=today()).sort((a,b)=>b[1].x-a[1].x||a[1].d-b[1].d).map(([k])=>k);
const missed=()=>known().filter(([,w])=>w.x).map(([k])=>k);
const progress=id=>{ const s=read('hsk-'+id,null); return !s?0:s.n?clamp01((s.seen||[]).length/s.n):0; };
const clamp01=x=>Math.max(0,Math.min(1,x));
