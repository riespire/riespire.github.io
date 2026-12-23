HSK.add({
 id:'3-measure-words-2',han:1,cover:'bian4',
 words:{
  bian4:{p:'biàn',m:'times (from start to finish)',s:'请 再 说 一 遍 。',en:'Please say it once more.',order:1,
   gap:['这个 电影 我 看了 三 [遍] 。','句 节 刻','I’ve watched this film three times.'],
   right:['请 再 说 一 遍 。','请 说 再 一 遍 。','Please say it again.','再 goes before the verb, 一遍 goes after it.']},
  ju:{p:'jù',m:'measure word for sentences',s:'这 句 话 是 什么 意思 ？',en:'What does this sentence mean?',order:1,
   gap:['他 只 说 了 一 [句] 话 。','节 刻 遍','He only said one sentence.']},
  sheng1:{p:'shēng',m:'measure word for sounds',s:'走 的时候 说 一 声 。',en:'Tell me when you leave.',
   gap:['有 事 的话 ， 叫 我 一 [声] 。','节 刻 句','If something comes up, give me a shout.']},
  jieke:{p:'jié',m:'measure word for lessons',s:'今天 上午 有 两 节 课 。',en:'There are two lessons this morning.',order:1,
   gap:['我 今天 下午 有 三 [节] 课 。','句 刻 声','I have three lessons this afternoon.']},
  duan4:{p:'duàn',m:'section, period',s:'这 段 时间 我 很 忙 。',en:'I’ve been very busy lately.',order:1,alt:['我 这 段 时间 很 忙'],
   gap:['我 在 北京 住过 一 [段] 时间 。','句 节 刻','I lived in Beijing for a while.']},
  ke4:{p:'kè',m:'quarter hour',s:'现在 三点 一 刻 。',en:'It’s a quarter past three.',
   gap:['现在 是 八点 一 [刻] 。','段 句 遍','It’s a quarter past eight now.']},
  jin:{p:'gōngjīn / jīn',m:'kilogram / jin (500 g)',s:'我 买了 两 斤 苹果 。',en:'I bought one kilo of apples.',order:1,
   gap:['我 买了 三 [斤] 苹果 。','节 段 刻','I bought three jin (1.5 kg) of apples.']},
  mao:{p:'jiǎo / máo',m:'0.1 yuan (毛 is spoken)',s:'这个 只要 五 毛 钱 。',en:'This is only fifty cents.',order:1,
   gap:['这个 本子 两块五 [毛] 。','节 段 遍','This notebook costs 2.50 yuan.']}
 },
 match:'bian4 ju jieke ke4 jin',
 story:{title:'我的苹果',en1:'My apples',s:'今天 上午 有 三 节 课 。 八点 一 刻 ， 我 才 到 学校 。 老师 说 了 一 句 话 ， 我 没 听清楚 ， 请 他 再 说 一 遍 。 他 说 ： 请 大家 读 一 段 课文 。 中午 我 去 买 水果 ， 两 斤 苹果 九块五 毛 。 走 的时候 ， 有人 叫 了 我 一 声 ： 你 的 苹果 忘 带了 ！',
  en:'I had three lessons this morning. I didn’t get to school until a quarter past eight. The teacher said something I didn’t hear clearly, so I asked him to say it again. He said: everyone, please read a passage of the text. At noon I went to buy fruit. Two jin of apples were 9.50 yuan. As I was leaving, someone called out: you forgot your apples!'},
 ask:{q:'两 斤 苹果 多少 钱 ？',a:'九块五 毛',o:["两块五 毛", "八 块"],en:'How much were the apples? 9.50 yuan.'},
 scenes:{
  bian4(t){ const k=1+Math.floor(cyc(t,4.5)/1.5); D.say(t,()=>{ arc(0,-62,46,-1.2+t*2,3.8+t*2,11,RED); txt(k+'×',0,-48,40); },{k:{shirt:RED}}); },
  ju(t){ D.say(t,()=>{ const u=clamp(cyc(t,4)/2); line([[-74,-92],[lerp(-74,70,clamp(u*2)),-92]],9,INK); if(u>.5) line([[-74,-60],[lerp(-74,34,u*2-1),-60]],9,INK); if(u>=1) dot(54,-60,6,RED); },{k:{shirt:RED}}); },
  sheng1(t){ kid(t,-70,{shirt:RED,a:118,ba:80,b:118,bb:80,face:{open:.8,look:3}}); [0,1,2].forEach(i=>{ const p=(t*.7+i/3)%1; fade(1-p,()=>arc(-40,-150,40+p*140,-.5,.5,8,INK)); }); },
  jieke(t){ D.board(20,-110,230,150); [[-46,'1'],[58,'2']].forEach(([x,n],i)=>{ box(x-40,-232,80,74,6,WHITE); txt(n,x,-180,46,RED); }); D.mum(t,-118,{s:.86,shirt:BLUE,a:100,ba:20,face:{look:4,open:.2}}); },
  duan4(t){ box(-160,-150,320,34,17,WHITE); box(-60,-150,140,34,4,RED); [-60,80].forEach(x=>line([[x,-168],[x,-98]],5,INK)); D.clock(10,-226,44,(t*.6)%12,(t*36)%60); D.arrow(-40,-86,-60,-86,6); D.arrow(60,-86,80,-86,6); line([[-50,-86],[70,-86]],6,INK); },
  ke4(t){ dot(0,-150,120,INK); dot(0,-150,112,WHITE); g.fillStyle=RED; g.globalAlpha=.85; g.beginPath(); g.moveTo(0,-150); g.arc(0,-150,100,-Math.PI/2,0); g.fill(); g.globalAlpha=1; for(let i=0;i<12;i++) dot(Math.sin(i*TAU/12)*98,-150-Math.cos(i*TAU/12)*98,i%3?3:6,INK); line([[0,-150],[52,-136]],11,INK); line([[0,-150],[86,-150]],7,INK); dot(0,-150,9,INK); txt('15',44,-184,34,WHITE); },
  jin(t){ const q=wave(t,2.4,3); box(-90,-60,180,60,10,RED); dot(0,-30,24,WHITE); line([[0,-30],[Math.sin(.6+q*.1)*18,-30-Math.cos(.6+q*.1)*18]],4,INK); box(-8,-84,16,26,2,INK); at(0,-84,q*.5,1,()=>{ fill('M-112-22H112Q88 6 0 6T-112-22z',STEEL); [-60,-14,34].forEach((x,i)=>D.apple(x,-16,1.25,i===1?GREEN:RED)); D.apple(10,-54,1.25); }); },
  mao(t){ D.note1(-20,-120,1.9,'5',GREEN,-5); [[-90,-54],[-30,-40],[34,-50],[96,-46]].forEach(([x,y],i)=>D.coin(x,y-Math.abs(wave(t,2,7,i*.2)),27,'5')); }
 }
});
