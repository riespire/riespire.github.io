HSK.add({
 id:'3-common-verbs-2',cover:'jie4',
 words:{
  jie4:{p:'jiè',m:'borrow, lend',s:'我 可以 借 你 的 笔 吗 ？',en:'Can I borrow your pen?',order:1,
   gap:['我 没 带 笔 ， 可以 [借] 你 的 吗 ？','还~huán 丢 起','I didn’t bring a pen. Can I borrow yours?']},
  huan2:{p:'huán',m:'give back',s:'我 明天 还~huán 你 书 。',en:'I’ll give you the book back tomorrow.',mk:['还'],order:1,alt:['明天 我 还~huán 你 书'],
   gap:['书 看完 了 ， 我 要 去 图书馆 [还~huán] 书 。','丢 起 受','I’ve finished the book. I’m going to the library to return it.']},
  diu:{p:'diū',m:'lose',s:'我 的 钱包 丢 了 。',en:'I’ve lost my wallet.',order:1,
   gap:['我 的 钥匙 [丢] 了 ， 进不去 家门 。','起 受 分开','I lost my keys and can’t get into my home.']},
  bujian:{p:'bújiàn',m:'be missing',s:'我 的 手机 不见 了 。',en:'My phone is missing.',order:1,
   gap:['我 的 钱包 [不见] 了 ！','帮助 分开 受到','My wallet is gone!']},
  bangzhu:{p:'bāngzhù',m:'help',s:'谢谢 你 的 帮助 。',en:'Thank you for your help.',order:1,
   gap:['有 问题 的时候 ， 朋友 会 [帮助] 我 。','分开 不见 受到','When I have a problem, my friends help me.']},
  fenkai:{p:'fēnkāi',m:'separate',s:'我们 分开 走 吧 。',en:'Let’s go separately.',order:1,
   gap:['红 的 和 白 的 衣服 要 [分开] 洗 。','帮助 不见 得到','Wash red and white clothes separately.']},
  qi3:{p:'qǐ',m:'rise, get up',s:'我 每天 六点 起 床 。',en:'I get up at six every day.',mk:['起', '起床'],order:1,alt:['每天 我 六点 起床'],
   gap:['我 明天 要 早点儿 [起] 床 。','丢 借 帮助','I have to get up a bit earlier tomorrow.']},
  dedao:{p:'dé / dédào',m:'get, obtain',s:'他 得到 了 一个 好 机会 。',en:'He got a good opportunity.',order:1,
   gap:['他 努力 学习 ， [得到] 了 好 成绩 。','分开 不见 帮助','He studied hard and got good results.']},
  shou4:{p:'shòu / shòudào',m:'receive (受到欢迎 be welcomed)',s:'这个 节目 很 受 欢迎 。',en:'This programme is very popular.',order:1,
   gap:['这个 老师 很 [受] 学生 欢迎 。','借 丢 还~huán','This teacher is very popular with the students.']}
 },
 match:'jie4 diu fenkai qi3 dedao',
 story:{title:'同学的书',en1:'My classmate’s book',s:'上个星期 ， 我 借 了 同学 一 本 书 。 昨天 我 六点 起床 ， 想 把 书 还~huán 给 他 ， 可是 书 不见 了 ！ 我 丢 了 同学 的 书 ， 怎么办 ？ 朋友们 来 帮助 我 ， 我们 分开 找 。 半 个 小时 以后 ， 我们 在 冰箱 里 找到 了 它 ！ 同学 听 了 这个 故事 ， 笑 了 半天 。 现在 这个 故事 在 我们 班 很 受 欢迎 ， 我 也 得到 了 一个 新 名字 ： 冰箱 。',
  en:'Last week I borrowed a book from a classmate. Yesterday I got up at six and wanted to return it, but the book was gone! I had lost my classmate’s book. What should I do? My friends came to help and we split up to search. Half an hour later we found it in the fridge! My classmate laughed for ages when he heard the story. Now it’s very popular in our class, and I got a new name: Fridge.'},
 ask:{q:'书 在 哪儿 ？',a:'在 冰箱 里',o:["在 图书馆 里", "在 床上"],en:'Where was the book? In the fridge.'},
 scenes:{
  jie4(t){ const u=soft((cyc(t,4.4)-.9)/1.2); kid(t,-88,{shirt:RED,a:86,ba:0,face:{look:4,eyes:u>.9?'happy':undefined}}); kid(t,88,{shirt:BLUE,b:86,bb:0,face:{look:-4}}); at(lerp(30,-28,u),-100,-60,1,()=>D.pencil(0,0,0,.72)); D.arrow(34,-210,-34,-210,10,INK); },
  huan2(t){ const u=soft((cyc(t,4.4)-.9)/1.2); kid(t,-88,{shirt:RED,a:86,ba:0,face:{look:4}}); kid(t,88,{shirt:BLUE,b:86,bb:0,face:{look:-4,eyes:u>.9?'happy':undefined}}); D.book(lerp(-28,28,u),-88,.62,GREEN); g.strokeStyle=INK; g.lineWidth=10; g.lineCap='round'; g.beginPath(); g.arc(0,-216,30,2.6,6.6); g.stroke(); D.arrow(28,-214,27,-196,10,INK); },
  diu(t){ const x=lerp(-70,130,clamp(cyc(t,5)/4)); kid(t,x,{shirt:BLUE,walk:t*8,face:{look:4}}); const u=clamp((cyc(t,5)-.7)/.5); at(-60,lerp(-70,-8,u*u),u*24,1,()=>{ box(-26,-34,52,34,5,BROWN); box(6,-24,20,14,3,YEL); }); if(u>=1) [0,1].forEach(i=>arc(-60,-60-i*14,10+i*8,Math.PI*1.2,Math.PI*1.8,4,RED)); },
  bujian(t){ D.table(66,160,66); g.setLineDash([9,9]); g.strokeStyle=INK; g.lineWidth=5; g.beginPath(); g.roundRect(44,-150,46,82,8); g.stroke(); g.setLineDash([]); txt('?',67,-92,40,RED); kid(t,-80,{shirt:BLUE,a:120,ba:110,b:120,bb:110,face:{open:.6,mouth:'sad',look:wave(t,1.2,6)}}); },
  bangzhu(t){ const y=wave(t,1.6,3); D.boxp(0,-74+y,1.7); kid(t,-92,{shirt:RED,a:72,ba:30,face:{look:4}}); kid(t,92,{shirt:BLUE,b:72,bb:30,face:{look:-4,eyes:'happy'}}); heart(0,-216,1,RED); },
  fenkai(t){ const u=clamp(cyc(t,4.6)/3.4); box(-36,-60,72,60,0,'#4A4C5E'); g.strokeStyle='#4A4C5E'; g.lineWidth=52; [-1,1].forEach(d=>{ g.beginPath(); g.moveTo(0,-40); g.quadraticCurveTo(d*10,-120,d*150,-220); g.stroke(); }); [[-1,RED],[1,BLUE]].forEach(([d,c])=>kid(t,d*lerp(18,120,u),{s:lerp(.8,.6,u),y:-lerp(16,160,u),shirt:c,walk:t*8,face:{look:d*4}})); },
  qi3(t){ const c=cyc(t,5), u=soft((c-1.6)/.7); D.clock(112,-226,42,6,0); if(blip(c,.8,1.8)) rays(112,-226,50,.9,9,RED); if(u<.5) at(-10,0,0,1,()=>D.bed(t,0,-14,{eyes:c<1?'shut':'open'})); else { D.table(60,150,40,WHITE); box(-15,-62,150,24,8,BLUE); kid(t,-78,{shirt:YEL,pants:RED,a:155,b:155,face:{open:.6,eyes:'shut'}}); } D.arrow(-150,-70,-150,-170,9,RED); },
  dedao(t){ const j=Math.abs(Math.sin(t*3))*10; kid(t,0,{y:-j,shirt:RED,a:128,ba:46,b:128,bb:-20,face:{eyes:'happy',open:.5}}); at(62,-176-j,0,1,()=>D.cup1(0,0,.86)); D.confetti(t,10); },
  shou4(t){ box(-60,-54,120,54,4,WOOD); kid(t,0,{y:-54,s:.86,shirt:YEL,a:150,b:150,face:{eyes:'happy'}}); [-140,-92,92,140].forEach((x,i)=>kid(t,x,{s:.6,shirt:[RED,BLUE,WHITE,GREEN][i],a:150+wave(t,.5,10,i*.2),b:150,face:{look:x<0?4:-4,open:.5}})); [0,.33,.66].forEach((q,i)=>{ const p=(t*.5+q)%1; fade(1-p,()=>heart(-80+i*80,-190-p*70,.7,RED)); }); }
 }
});
