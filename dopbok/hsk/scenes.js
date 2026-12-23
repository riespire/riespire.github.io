/* The pictures. One person acts out every word, so each scene is that same person with one thing changed.
   A scene is a pure function of t (seconds since the card arrived). x = 0 is the middle, y = 0 the ground, up is negative.
   The stage is 360 wide and 290 high. Nothing random: use hash(i) for variety. */
const TAU=Math.PI*2, INK='#17171F', SKIN='#F3BC90', SKIN2='#E2A172', HAIR='#22202B', WHITE='#FFFFFF', RED='#E5383B', BLUE='#2F5BEA';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,u)=>a+(b-a)*u;
const soft=u=>.5-.5*Math.cos(Math.PI*clamp(u)), out=u=>1-(1-clamp(u))**3;
const seg=(t,at,dur,e=soft)=>e((t-at)/dur), wave=(t,p,amp=1,ph=0)=>amp*Math.sin(TAU*(t/p+ph));
const hash=n=>{ const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const mixc=(a,b,u)=>{ const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b); return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(u))).toString(16).padStart(2,'0')).join(''); };
let g, BG, SHADE;
const fill=(d,c)=>{ g.fillStyle=c; g.fill(new Path2D(d)); };
const dot=(x,y,r,c,ry)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,Math.max(0,r),Math.max(0,ry??r),0,0,TAU); g.fill(); };
const line=(pts,w,c)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap=g.lineJoin='round'; g.beginPath(); pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)); g.stroke(); };
const box=(x,y,w,h,r,c)=>{ g.fillStyle=c; g.beginPath(); g.roundRect(x,y,w,h,r); g.fill(); };
const at=(x,y,rot,s,fn)=>{ g.save(); g.translate(x,y); g.rotate(rot*Math.PI/180); g.scale(s,s); fn(); g.restore(); };
const fade=(a,fn)=>{ if(a<=.01) return; g.save(); g.globalAlpha*=clamp(a); fn(); g.restore(); };
const arc=(x,y,r,a,b,w,c)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap='round'; g.beginPath(); g.arc(x,y,r,a,b); g.stroke(); };
const blinkAt=t=>(t+.6)%3.4<.13;

const mane=(long,sway=0,hair=HAIR)=>{ const l=lerp(8,150,long); g.fillStyle=hair; g.beginPath(); g.moveTo(-43,-6); g.bezierCurveTo(-50,l*.4,-50+sway*.5,l*.8,-44+sway,l); g.quadraticCurveTo(sway,l+12,44+sway,l); g.bezierCurveTo(50+sway*.5,l*.8,50,l*.4,43,-6); g.fill(); };   // long hair, behind everything
/* The head, centred on 0,0 with a radius of about 40. */
function head(t,{blush=0,mouth='smile',open=0,eyes,long=0,ear=1,look=0,nose=0,sway=0,hair=HAIR,bust=0,bare=0}={}){
  const skin=mixc(SKIN,'#F0604F',blush*.62), sk2=mixc(SKIN2,'#C93A34',blush*.7);
  if(long>0){ if(!bare) mane(long,sway,hair); if(bust){ box(-10,28,20,24,6,sk2); g.fillStyle=bust; g.beginPath(); g.moveTo(-50,130); g.bezierCurveTo(-52,62,-40,52,-14,48); g.quadraticCurveTo(0,58,14,48); g.bezierCurveTo(40,52,52,62,50,130); g.fill(); } }
  [-1,1].forEach(d=>at(d*39,5,0,ear,()=>{ dot(d*2,0,9.5,skin,12); dot(d*2.5,1,4.5,sk2,6.5); }));
  dot(0,0,40,skin,38);
  g.fillStyle=hair; g.beginPath(); g.moveTo(-41,3); g.bezierCurveTo(-47,-54,47,-54,41,3); g.bezierCurveTo(36,-10,30,-16,22,-19); g.bezierCurveTo(4,-12,-18,-13,-30,-17); g.quadraticCurveTo(-38,-10,-41,3); g.fill();
  const e=eyes||(blinkAt(t)?'shut':'open');
  [-1,1].forEach(d=>{ if(e==='open') dot(d*15+look,3,3.7,INK,4.6); else if(e==='shut') line([[d*15-5,4],[d*15+5,4]],3,INK); else if(e==='happy') arc(d*15,6,5.5,Math.PI*1.08,Math.PI*1.92,3,INK); else line([[d*15-5,-d*2+3],[d*15+5,d*2+3]],3.2,INK); });
  if(blush<.3) [-1,1].forEach(d=>fade(.45,()=>dot(d*25,14,6,'#F0806A',4)));
  dot(look*.6,11,nose?6:2.6,nose?'#E0453F':sk2,nose?5:2);
  if(open>0) { dot(0,22,lerp(5,11,open),'#7A1524',lerp(1.5,10,open)); if(open>.5) dot(0,27,6,'#F0707A',4); }
  else if(mouth==='smile') arc(0,16,9,.2*Math.PI,.8*Math.PI,3,INK); else if(mouth==='sad') arc(0,30,8,1.22*Math.PI,1.78*Math.PI,3,INK); else line([[-5,22],[5,22]],3,INK);
}
/* The whole person. Feet at x,0. a and b are arm angles (0 hangs, 90 straight out, 180 up); bend folds the elbow; sit goes 0 to 1. */
function kid(t,x,{s=1,w=1,leg=56,a=14,b=14,ba=0,bb=0,sit=0,walk=null,shirt=WHITE,pants=BLUE,y=0,lean=0,coat=0,face={}}={}){
  if(shirt===BG) shirt=BG===WHITE?RED:WHITE;   // never lose the shirt against the background
  at(x,y,lean,s,()=>{
    const hip=-lerp(leg,34,sit)-6, sh=hip-62, W=26*w; if(face.long) at(0,sh-39,0,1,()=>mane(face.long,face.sway||0,face.hair));
    [-1,1].forEach(d=>{ const st=walk==null?0:Math.sin(walk+(d>0?Math.PI:0))*17, up=walk==null?0:Math.max(0,Math.cos(walk+(d>0?Math.PI:0)))*7, hx=d*11*w, fx=hx*1.05+st+sit*32;
      line([[hx,hip],[lerp((hx+fx)/2,hx+34,sit),lerp(hip/2,hip+3,sit)],[fx,-9-up]],15+(w-1)*9,pants); box(fx-10,-10-up,24,11,5.5,INK); });
    const arm=(d,q,bd)=>{ const r=q*Math.PI/180, sx=d*(W-3), sy=sh+13, ex=sx+d*Math.sin(r)*27, ey=sy+Math.cos(r)*27, r2=(q+bd)*Math.PI/180, hx=ex+d*Math.sin(r2)*25, hy=ey+Math.cos(r2)*25; line([[ex,ey],[hx,hy]],11,SKIN); line([[sx,sy],[ex,ey]],15,coat?WHITE:shirt); dot(hx,hy,7.5,SKIN); return [hx,hy]; };
    const L=arm(-1,b,bb), R=arm(1,a,ba);
    g.fillStyle=shirt; g.beginPath(); g.moveTo(-23,sh+6); g.quadraticCurveTo(0,sh-6,23,sh+6); g.bezierCurveTo(W+6,sh+14,W+(w-1)*26,sh+40,W*.95,hip+8); g.quadraticCurveTo(0,hip+14+(w-1)*8,-W*.95,hip+8); g.bezierCurveTo(-W-(w-1)*26,sh+40,-W-6,sh+14,-23,sh+6); g.fill();
    if(coat){ line([[0,sh+8],[0,hip+8]],2.5,'#B9BED0'); line([[-10,sh+3],[-9,sh+22],[0,sh+30],[9,sh+22],[10,sh+3]],3,INK); dot(0,sh+33,5,INK); }
    box(-8,sh-9,16,16,6,SKIN2); at(0,sh-39,0,1+(w-1)*.12,()=>head(t,{...face,bare:1})); kid.L=L; kid.R=R; kid.top=sh-79;
  });
}
const rays=(x,y,r,u,n=7,c=RED,a0=0,a1=TAU)=>{ for(let i=0;i<n;i++){ const q=a0+(a1-a0)*(n>1?i/(a1-a0<6?n-1:n):0); line([[x+Math.cos(q)*r,y+Math.sin(q)*r],[x+Math.cos(q)*(r+14*u),y+Math.sin(q)*(r+14*u)]],5,c); } };
const cross=(x,y,s,c)=>{ box(x-s*.17,y-s*.5,s*.34,s,2,c); box(x-s*.5,y-s*.17,s,s*.34,2,c); };
const heart=(x,y,s,c)=>at(x,y,0,s,()=>fill('M0 12C-26-6-20-26-8-24Q-2-23 0-15Q2-23 8-24C20-26 26-6 0 12z',c));

const SCENES={
  cover(t){ const h=wave(t,1.1,14); kid(t,0,{s:1.18,a:112+h*.4,ba:52+h,b:16,face:{mouth:'smile',open:.35+.3*Math.max(0,wave(t,2.2))}}); },
  ai(t){ const hop=Math.abs(Math.sin(t*3))*(t%4<2.1?26:0); kid(t,-62,{leg:92,shirt:RED,face:{long:.38,look:3}}); kid(t,68,{leg:24,s:.92,y:-hop,a:hop?150:14,b:hop?150:14,face:{look:-3,mouth:hop?'flat':'sad'}});
    const u=seg(t,.3,.7,out); g.setLineDash([1,11]); line([[-62-60*u,-236],[-62+60*u,-236]],5,INK); line([[68-60*u,-159],[68+60*u,-159]],5,INK); g.setLineDash([]); },
  pang(t){ const c=t%7, u=soft((c-1.6)/1.5)-soft((c-5.6)/1.2); kid(t,0,{s:1.12,w:lerp(1.95,.74,u),a:lerp(38,12,u),b:lerp(38,12,u),shirt:WHITE,face:{eyes:u>.9?'happy':undefined}}); },
  shengao(t){ box(74,-268,30,268,4,WHITE); for(let i=0;i<=12;i++) line([[76,-10-i*20],[76+(i%4?9:17),-10-i*20]],3,INK); const y=lerp(-262,-207,seg(t,.3,.9)); kid(t,-6,{leg:64,s:.99,face:{look:t<1.3?2:0,mouth:t<1.2?'flat':'smile'}});
    box(-46,y-10,136,11,4,RED); const u=seg(t,1.1,.4,out); at(-104,-186,0,u,()=>{ box(-54,-23,108,46,23,INK); g.fillStyle=WHITE; g.font='700 24px Bricolage,sans-serif'; g.textAlign='center'; g.fillText('1.65 m',0,8); }); },
  erduo(t){ const p=.5+.5*Math.sin(t*4); at(0,-128,wave(t,3.4,1.5),2.5,()=>head(t,{ear:1.35+p*.16,mouth:'sad',eyes:'open',look:3})); [1.0,1.35,1.7].forEach((q,i)=>fade(clamp(Math.sin(t*4-i*.9)+.5),()=>{ arc(104,-116,34*q,-.75,.75,7,RED); arc(-104,-116,34*q,Math.PI-.75,Math.PI+.75,7,RED); })); },
  lian(t){ const c=t%6, u=soft((c-.7)/1.6)-soft((c-5.2)/.7); at(0,-126,wave(t,3,2.5),2.55,()=>head(t,{blush:u,long:.45,bust:WHITE,eyes:u>.7?'happy':undefined,mouth:'smile'})); [[-128,-196,.0],[132,-170,.4]].forEach(([x,y,p])=>fade(u,()=>heart(x,y+wave(t,1.6,6,p),.95,RED))); },
  zui(t){ const o=clamp(.5+.62*Math.sin(t*3.2)); at(0,-150,0,2.7,()=>head(t,{open:.12+.88*o,mouth:'flat'})); const u=.6+.4*o; [-1,1].forEach(d=>[-.45,0,.45].forEach(q=>line([[d*(62+Math.cos(q)*2),-90+q*46],[d*(62+26*u),-90+q*78]],6,INK))); },
  ya(t){ at(0,-146,0,2.7,()=>{ head(t,{mouth:'none',eyes:'happy'}); box(-19,14,38,20,9,'#7A1524'); for(let i=0;i<5;i++){ box(-17+i*6.9,15,6.3,8.2,2,WHITE); box(-17+i*6.9,24.6,6.3,8,2,WHITE); } });
    const x=wave(t,.62,24); at(x,-82,-7,1,()=>{ box(34,-7,150,14,7,RED); box(-30,-7,70,12,6,RED); for(let i=0;i<6;i++) box(-27+i*10,-20,8,15,2,'#DCE6FF'); }); for(let i=0;i<7;i++){ const p=(t*.55+hash(i))%1; fade(1-p,()=>dot(-46+i*15+wave(t,1.7,4,i),-74+p*46,5+hash(i+4)*6,WHITE)); } },
  toufa(t){ const u=seg(t,.2,2.4); kid(t,0,{s:1.2,shirt:WHITE,a:9,b:9,face:{long:lerp(.05,.86,u),sway:wave(t,2.6,9*u),eyes:'happy'}}); const y=lerp(-176,-42,u); [-1,1].forEach(d=>{ line([[d*92,-196],[d*92,y]],5,INK); line([[d*92-10,y-12],[d*92,y],[d*92+10,y-12]],5,INK); }); },
  jiao(t){ const p=.5+.5*Math.sin(t*3.6); [[-88,0],[22,.5]].forEach(([x,ph])=>{ const lift=Math.max(0,wave(t,2.4,1,ph))*16; at(x,-lift,0,1,()=>{ box(-6,-300,50,190,0,BLUE); box(-12,-138,62,30,8,'#1F42B8'); box(2,-116,34,72,10,SKIN); fill('M2-60C-4-30-10-4 8-2H92C108-4 106-26 88-30C62-34 40-46 36-62z',SKIN); for(let i=0;i<4;i++) dot(94-i*2-(i?i*9:0),-22-(i?4+i*1.5:0)+wave(t,.9,1.6,i*.2),i?6:10,SKIN2); }); rays(x+62,-52-lift,16,p,5,RED,-2.3,-.6); }); },
  tui(t){ const c=t%7, u=soft((c-.4)/1.5)-soft((c-6.2)/.7), go=c>2.2&&c<6; kid(t,0,{s:.86,leg:lerp(26,158,u),walk:go?(c-2.2)*6:null,a:go?14+22*Math.sin(c*6):14,b:go?14-22*Math.sin(c*6):14,pants:RED,face:{look:3}}); const h=lerp(26,158,u)*.86+5; line([[-88,-h],[-88,-3]],5,INK); [-h,-3].forEach(y=>line([[-98,y],[-78,y]],5,INK)); },
  zhan(t){ const c=t%5.5, u=soft((c-.9)/.6)-soft((c-4.8)/.6); box(-92,-128,12,128,4,'#B5562B'); box(-92,-44,74,13,5,'#B5562B'); box(-30,-40,11,40,4,'#B5562B'); const x=lerp(-48,46,u); kid(t,x,{leg:66,sit:1-u,shirt:RED,a:14,b:14,face:{look:2}}); fade(u,()=>[-1,1].forEach(d=>line([[46+d*66,-150],[46+d*66,-196],[46+d*66-9,-186],[46+d*66,-196],[46+d*66+9,-186]],5,INK))); },
  bingren(t){ box(-168,-104,12,104,4,INK); box(52,-70,10,70,4,INK); box(-160,-52,216,22,6,WHITE); box(-154,-84,64,34,14,'#DCE6FF'); at(-112,-86,-84,.86,()=>head(t,{mouth:'sad',blush:.12,eyes:t%4<2?'open':'shut'})); const br=1+wave(t,2.8,.03); g.save(); g.translate(0,-44); g.scale(1,br); fill('M-76 0V-26Q-60-50-10-44Q40-44 54-20V6H-76z',RED); g.restore(); box(-78,-44,134,22,0,RED);
    kid(t,112,{s:.98,coat:1,shirt:WHITE,pants:INK,b:66+wave(t,2.2,7),bb:12,a:16,face:{look:-4}}); cross(-6,-196,46,RED); },
  fashao(t){ const u=seg(t,.2,2.2); at(0,-124,wave(t,1.1,1.6),2.45,()=>head(t,{blush:.35+.65*u,mouth:'flat',eyes:'tired'})); at(8,-66,-24,1,()=>{ box(0,-9,122,18,9,WHITE); box(4,-4,lerp(18,108,u),8,4,RED); dot(4,0,11,RED); });
    [-54,0,54].forEach((x,i)=>{ const p=(t*.45+i*.33)%1; fade(Math.sin(p*Math.PI)*u,()=>{ const y=-232-p*28; g.strokeStyle=INK; g.lineWidth=6; g.lineCap='round'; g.beginPath(); g.moveTo(x,y+16); g.bezierCurveTo(x-14,y+6,x+14,y-6,x,y-16); g.stroke(); }); }); [0,.5].forEach((q,i)=>{ const p=(t*.5+q)%1; fade(1-p,()=>at(i?-72:74,-176+p*66,0,1,()=>fill('M0-12C9 2 8 11 0 11C-8 11-9 2 0-12z',WHITE))); }); },
  ganmao(t){ for(let i=0;i<26;i++){ const p=(t*(.11+hash(i)*.08)+hash(i+7))%1; dot((hash(i+2)*2-1)*190+wave(t,3,8,hash(i)),-300+p*300,3+hash(i+5)*3,WHITE); } const c=t%2.8, wind=soft((c-.5)/.7)*(c<1.4?1:0), boom=c>=1.4?Math.exp(-(c-1.4)*3.2):0;
    kid(t,-34,{s:1.14,lean:-7*wind+13*boom,b:22+boom*30,a:22+boom*46,shirt:RED,face:{nose:1,eyes:wind>.4||boom>.12?'tired':'open',open:wind*.5+boom,mouth:'sad'}}); at(-34,0,-7*wind+13*boom,1.14,()=>{ box(-29,-138,58,20,10,WHITE); box(8,-128,18,44+wave(t,1.6,2),7,WHITE); });
    if(boom>.02) for(let i=0;i<11;i++){ const u=1-boom; fade(boom*1.6,()=>dot(20+u*(70+hash(i)*70),-160+(hash(i+3)-.5)*110*u+u*u*24,4+hash(i+1)*6,WHITE)); } },
  jiancha(t){ box(-84,-252,168,236,10,WHITE); for(let i=0;i<5;i++){ const y=-220+i*42, u=seg(t%7.5,.55+i*.95,.25,out); line([[-28,y],[lerp(10,58,hash(i+2)),y]],9,'#C9CCDC'); g.strokeStyle='#C9CCDC'; g.lineWidth=4; g.strokeRect(-66,y-11,22,22); if(u>0) at(-55,y,0,u,()=>line([[-9,0],[-2,8],[13,-13]],7,'#0E8A57')); }
    const c=t%7.5, row=clamp((c-.3)/.95,0,4.2), y=-220+row*42, x=26+wave(t,1.9,20); at(x,y,0,1,()=>{ line([[27,27],[62,62]],17,INK); fade(.35,()=>dot(0,0,36,'#8AD4FF')); arc(0,0,36,0,TAU,9,INK); }); },
  zhuyuan(t){ const c=t%8, inn=clamp((c-.3)/2), done=c>4.2, o=clamp((c-4.3)/2.4), open=(c>1.2&&c<2.7)||(c>3.9&&c<5.4);
    box(-52,-232,212,232,6,WHITE); cross(54,-196,46,RED); [[-30,-150],[116,-150],[116,-90],[116,-206],[-30,-206]].forEach(([x,y])=>box(x,y,26,30,3,'#A9B7E8')); box(14,-116,80,116,4,open?INK:'#A9B7E8'); if(!open) line([[54,-112],[54,-2]],4,WHITE);
    if(!done&&inn<1){ const x=lerp(-140,50,inn); g.save(); if(inn>.86) g.globalAlpha=1-(inn-.86)/.14; kid(t,x,{s:.62,walk:c*8,face:{mouth:'sad',blush:.25,hair:'#A7A9B8'},a:50,ba:40}); g.restore(); }
    if(done&&o>0){ const x=lerp(50,-128,soft(o)); g.save(); g.globalAlpha=clamp(o*6); kid(t,x,{s:.62,walk:o<1?c*9:null,y:o>=1?-Math.abs(Math.sin(c*5))*10:0,a:o>=1?150:30,b:o>=1?150:30,shirt:RED,face:{eyes:'happy',hair:'#A7A9B8'}}); g.restore(); } },
  jiankang(t){ const b=Math.max(0,Math.sin(t*5.2))**3; heart(-116,-178,1.45+b*.26,RED); heart(118,-206,.95+b*.2,RED); kid(t,0,{s:1.2,a:92,ba:92+wave(t,1.2,7),b:92,bb:92-wave(t,1.2,7),face:{eyes:'happy'}}); },
  duanlian(t){ const u=.5-.5*Math.cos(t*3.4), o={s:1.06,a:lerp(52,150,u),ba:lerp(104,18,u),b:lerp(52,150,u),bb:lerp(104,18,u),shirt:RED,face:{mouth:'flat',eyes:u>.75?'tired':'open',blush:.2}}; kid(t,0,o); const y=kid.L[1]*1.06; line([[-118,y],[118,y]],8,INK); [-1,1].forEach(d=>{ box(d*110-9,y-33,18,66,6,INK); box(d*130-7,y-23,14,46,5,INK); }); kid(t,0,o); [0,.5].forEach((p0,i)=>{ const p=(t*.8+p0)%1; fade(1-p,()=>at((i?-1:1)*(44+p*16),-168+p*40,0,.8,()=>fill('M0-12C9 2 8 11 0 11C-8 11-9 2 0-12z',WHITE))); }); }
};
/* Draw one scene into a canvas that fills the space above the words. */
function paint(cv,name,bg,t){
  BG=bg; const W=cv.clientWidth,H=cv.clientHeight; if(!W||H<40) return; const dpr=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){ cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); }
  g=cv.getContext('2d'); g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,H); const k=Math.min(W/360,H/306);
  g.fillStyle=mixc(bg,INK,.13); g.beginPath(); g.ellipse(W/2,H-13*k,Math.min(W*.46,176*k),11*k,0,0,TAU); g.fill();
  g.save(); g.translate(W/2,H-14*k); g.scale(k,k); SCENES[name](t); g.restore();
}
