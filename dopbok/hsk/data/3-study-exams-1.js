HSK.add({
 id:'3-study-exams-1',cover:'shuxue',
 words:{
  shuxue:{p:'shùxué',m:'maths',s:'我 的 数学 不太 好 。',en:'I’m not very good at maths.',order:1,see:'外语 对话 句子',
   gap:['[数学] 课 上 ， 老师 问 ： 五 加 八 是 多少 ？','外语 对话 句子','In maths class the teacher asked: what is five plus eight?']},
  waiyu:{p:'wàiyǔ / yǔyán',m:'foreign language / language',s:'学 外语 要 多 说 多 听 。',en:'To learn a foreign language, speak and listen a lot.',see:'数学 作业 笔记',
   gap:['他 会 说 三种 [外语] 。','数学 作业 笔记','He can speak three foreign languages.']},
  juzi:{p:'jùzi',m:'sentence',s:'请 用 这个 词 造 一个 句子 。',en:'Please make a sentence with this word.',order:1,
   gap:['这个 [句子] 有 十 个 词 。','数学 复习 练习','This sentence has ten words.']},
  duihua:{p:'duìhuà',m:'dialogue',s:'我们 来 练习 这 段 对话 。',en:'Let’s practise this dialogue.',order:1,see:'数学 笔记 作业',
   gap:['请 听 [对话] ， 然后 回答 问题 。','数学 作业 笔记','Please listen to the dialogue, then answer the questions.']},
  lianxi:{p:'liànxí / liàn',m:'practise; exercise',s:'我 每天 练习 说 中文 。',en:'I practise speaking Chinese every day.',order:1,alt:['每天 我 练习 说 中文'],
   gap:['想 学好 外语 ， 每天 都 要 [练习] 。','作业 笔记 数学','If you want to learn a language well, practise every day.']},
  biji:{p:'bǐjì',m:'notes',s:'上课 的时候 要 记 笔记 。',en:'Take notes in class.',order:1,
   gap:['上课 的时候 ， 他 认真 记 [笔记] 。','外语 数学 对话','He takes careful notes in class.']},
  cha4:{p:'chá',m:'look up, check',s:'我 上网 查 一下 。',en:'I’ll look it up online.',order:1,
   gap:['不 认识 的 字 ， 可以 [查] 词典 。','练 记 写','You can look up characters you don’t know in a dictionary.']},
  zuoye:{p:'zuòyè',m:'homework',s:'今天 的 作业 很多 。',en:'There’s a lot of homework today.',order:1,
   gap:['老师 ， 我 忘 带 [作业] 了 。','外语 数学 句子','Sorry, I forgot to bring my homework.']},
  fuxi:{p:'fùxí',m:'review',s:'考试 前 要 好好 复习 。',en:'Review well before the exam.',order:1,
   gap:['明天 有 考试 ， 今天晚上 我 要 [复习] 。','作业 笔记 句子','There’s an exam tomorrow, so I’m going to review tonight.']}
 },
 match:'shuxue waiyu juzi duihua fuxi',
 story:{title:'我的作业',en1:'My homework',s:'我 在 学习 外语 。 每天 我 写 五 个 句子 ， 还 和 朋友 练习 对话 。 上课 的时候 ， 我 记 很多 笔记 。 不 懂 的 词 ， 我 就 查 词典 。 昨天 我 复习 到 十一点 。 今天 早上 ， 老师 说 ： 请 大家 拿出 作业 ！ 我 看了看 书包 ： 里面 只有 数学 作业 ！',
  en:'I’m learning a foreign language. Every day I write five sentences and practise dialogues with a friend. In class I take lots of notes. When I don’t understand a word, I look it up. Yesterday I reviewed until eleven. This morning the teacher said: everyone, please take out your homework! I looked in my school bag: there was only my maths homework!'},
 ask:{q:'他 忘 带 什么 了 ？',a:'外语 作业',o:["数学 作业", "词典"],en:'What did he forget? His foreign language homework.'},
 scenes:{
  shuxue(t){ D.board(0,-78,310,180); txt('12 + 8 = ',-46,-196,40,WHITE); if(cyc(t,4)>1.4) txt('20',84,-196,46,YEL); fill('M-120-100L-70-170L-20-100z','#ffffff33'); g.strokeStyle=WHITE; g.lineWidth=5; g.stroke(new Path2D('M-120-100L-70-170L-20-100z')); arc(60,-132,34,0,TAU,5,WHITE); line([[60,-132],[94,-132]],5,WHITE); box(-60,-76,120,8,2,'#FFE7C2'); D.stack(120,-10,3,.8); },
  waiyu(t){ [['Hello',-88,-176,RED,-1],['Hola',78,-206,BLUE,1],['Bonjour',74,-108,GREEN,1]].forEach(([s,x,y,c,d],i)=>{ const w=i===2?136:116; at(0,wave(t,2.2,5,i*.3),0,1,()=>{ box(x-w/2,y-54,w,62,18,c); fill(`M${x-d*20} ${y+4}L${x-d*34} ${y+28}L${x} ${y+4}z`,c); txt(s,x,y-12,i===2?28:31,WHITE); }); }); kid(t,-20,{s:.6,shirt:YEL,face:{open:.3+.3*Math.abs(Math.sin(t*6))}}); },
  juzi(t){ box(-164,-196,328,112,14,WHITE); const w=[60,38,78,50], k=Math.floor(cyc(t,4)/.7); let x=-146; w.forEach((q,i)=>{ box(x,-162,q,40,8,i<=k?[RED,BLUE,GREEN,'#7C3AED'][i]:GREY); x+=q+12; }); if(k>3) dot(x+2,-128,8,INK); D.pencil(112,-20,24,.9); },
  duihua(t){ const k=t%3<1.5; kid(t,-104,{s:.84,shirt:RED,a:60,ba:40,face:{look:4,open:k?.4*Math.abs(Math.sin(t*8)):0}}); D.mum(t,104,{s:.84,shirt:BLUE,b:60,bb:40,face:{look:-4,open:k?0:.4*Math.abs(Math.sin(t*8))}}); D.bubble(-34,-210,150,62,-1,k?WHITE:'#ffffff99'); [-70,-40].forEach((x,i)=>line([[x-28+i*30,-242],[x+10+i*34,-242]],8,RED)); D.bubble(34,-130,150,62,1,k?'#ffffff99':WHITE); [0,40].forEach((x,i)=>line([[x-20+i*14,-162],[x+18+i*14,-162]],8,BLUE)); },
  lianxi(t){ const k=1+Math.floor(cyc(t,4)); D.desk(t,{x:-56,w:200,k:{shirt:BLUE},f:{open:.3*Math.abs(Math.sin(t*7))}}); for(let i=0;i<4;i++) D.tick(96+(i%2)*48,-216+Math.floor(i/2)*50,i<k?1.05:.4,i<k?GREEN:GREY); g.strokeStyle=RED; g.lineWidth=8; g.lineCap='round'; g.beginPath(); g.arc(118,-86,28,t*3,t*3+4.6); g.stroke(); },
  biji(t){ const u=cyc(t,4)/3.4; at(-14,-20,-4,1,()=>{ box(-92,-230,184,230,8,'#FFF3B0'); for(let i=0;i<9;i++) arc(-92,-214+i*25,7,0,TAU,4,INK); for(let i=0;i<5;i++){ const q=clamp(u*5-i); line([[-66,-194+i*38],[70,-194+i*38]],2,GREY); if(q>0) line([[-66,-200+i*38],[lerp(-66,66-(i%2)*34,q),-200+i*38]],7,BLUE); } }); const r=Math.min(4,Math.floor(u*5)), q=clamp(u*5-r); D.pencil(lerp(-74,60,q),-216+r*38,28,.9); },
  cha4(t){ D.laptop(-20,-10,1.62,()=>{ box(-48,-80,96,20,10,PALE); dot(38,-70,5,RED); [0,1,2].forEach(i=>line([[-48,-46+i*12],[20+i*10,-46+i*12]],5,i===1?BLUE:GREY)); }); at(70+wave(t,2.4,20),-120+wave(t,1.8,14),0,1.1,()=>{ line([[24,24],[56,56]],15,INK); fade(.4,()=>dot(0,0,32,WHITE)); arc(0,0,32,0,TAU,9,INK); }); },
  zuoye(t){ D.stack(-104,-74,8,1.05); D.table(0,320,74); D.behind(74,()=>kid(t,26,{y:34,shirt:RED,a:40,ba:-82+wave(t,.4,10),b:92,bb:112,face:{eyes:'tired',mouth:'flat'}})); D.sheet(26,-62,74,34,0,2); D.sheet(108,-74,60,80,4,4); },
  fuxi(t){ D.night('#1D204499'); D.lamp(-116,1,.86); D.desk(t,{x:34,w:210,k:{shirt:YEL}}); D.clock(118,-224,38,10,(t*12)%60); g.strokeStyle=RED; g.lineWidth=8; g.lineCap='round'; g.beginPath(); g.arc(34,-222,22,t*2.4,t*2.4+4.6); g.stroke(); }
 }
});
