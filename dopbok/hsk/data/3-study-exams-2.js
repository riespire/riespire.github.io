HSK.add({
 id:'3-study-exams-2',cover:'jiang',
 words:{
  jiang:{p:'jiǎng',m:'explain, speak',s:'老师 讲 得 很 清楚 。',en:'The teacher explains very clearly.',order:1,
   gap:['老师 [讲] 了 两 遍 ， 我 才 听懂 。','记 提高 查','The teacher explained it twice before I understood.']},
  huida:{p:'huídá',m:'answer',s:'请 回答 我 的 问题 。',en:'Please answer my question.',order:1,
   gap:['老师 问 问题 ， 学生 [回答] 。','提高 成绩 难题','The teacher asks and the students answer.']},
  jizhu:{p:'jì',m:'remember; write down',s:'我 记不住 他 的 名字 。',en:'I can’t remember his name.',mk:['记不住'],order:1,
   gap:['这个 词 太 长 了 ， 我 [记] 不 住 。','讲 提高 查','This word is too long, I can’t remember it.']},
  nanti:{p:'nántí',m:'hard problem',s:'这道 难题 我 不会 做 。',en:'I can’t solve this hard problem.',order:1,see:'成绩 简单 回答',
   gap:['这道 [难题] ， 我 想 了 一个 小时 。','成绩 水平 提高','I thought about this hard problem for an hour.']},
  jiandan:{p:'jiǎndān',m:'simple',s:'这个 问题 很 简单 。',en:'This question is very simple.',order:1,
   gap:['这道 题 很 [简单] ， 我 一分钟 就 做完 了 。','难 提高 成绩','This question is easy. I finished it in a minute.']},
  rongyi:{p:'róngyì / nán',m:'easy / difficult',s:'学 中文 不太 难 。',en:'Learning Chinese isn’t too hard.',order:1,
   gap:['说 中文 不 难 ， 写 汉字 很 [难] 。','容易 简单 提高','Speaking Chinese isn’t hard, but writing characters is.']},
  chengji:{p:'chéngjì',m:'grades, results',s:'他 的 考试 成绩 很 好 。',en:'His exam results are very good.',order:1,see:'难题 讲 记',
   gap:['他 考试 的 [成绩] 很 好 。','提高 难题 记','His exam results are very good.']},
  shuiping:{p:'shuǐpíng',m:'level',s:'你 的 中文 水平 提高 了 。',en:'Your Chinese has improved.',order:1,
   gap:['他 的 汉语 [水平] 很 高 。','难题 回答 讲','His Chinese is at a high level.']},
  tigao:{p:'tígāo',m:'improve, raise',s:'我 想 提高 我 的 口语 。',en:'I want to improve my speaking.',order:1,
   gap:['多 听 多 说 ， 可以 [提高] 口语 水平 。','回答 记 讲','Listening and speaking a lot improves your spoken language.']}
 },
 match:'huida nanti jiandan chengji tigao',
 story:{title:'数学考试',en1:'The maths exam',s:'明天 有 数学 考试 。 我 觉得 数学 很 难 ， 朋友 觉得 很 容易 。 他 给 我 讲 了 三 道 难题 。 第一道 很 简单 ， 我 会 回答 。 第二道 ， 我 记不住 方法 。 第三道 ， 他 也 不会 ！ 我们 就 一起 去 问 老师 。 考试 以后 ， 我 的 成绩 是 九十分 。 老师 说 ： 你 的 水平 提高 了 ！',
  en:'There’s a maths exam tomorrow. I find maths very hard, but my friend finds it easy. He explained three hard problems to me. The first was simple, and I could answer it. For the second, I couldn’t remember the method. The third, he couldn’t do either! So we went to ask the teacher together. After the exam, my result was ninety points. The teacher said: you’ve improved!'},
 ask:{q:'他 考 了 多少 分 ？',a:'九十分',o:["三十分", "一百分"],en:'What was his score? Ninety points.'},
 scenes:{
  jiang(t){ D.board(30,-104,250,160); txt('A = B',50,-200,44,WHITE); line([[-30,-150],[60+wave(t,2,40),-150]],6,YEL); D.mum(t,-104,{s:.96,shirt:RED,a:104+wave(t,1.6,10),ba:-6,face:{look:4,open:.2+.3*Math.abs(Math.sin(t*7))}}); [40,96,150].forEach(x=>dot(x,-14,24,HAIR)); },
  huida(t){ const c=cyc(t,4), a=c>1.3; D.board(-30,-150,180,110); txt('?',-30,-180,62,WHITE); [[-110,BLUE],[-20,RED],[74,YEL]].forEach(([x,cl],i)=>kid(t,x,{s:.74,shirt:cl,b:i===1?170:20,face:{open:i===1&&a?.4*Math.abs(Math.sin(t*8)):0}})); if(a) { D.bubble(108,-150,100,66,-1); D.tick(108,-184,1); } },
  jizhu(t){ kid(t,-40,{s:1.08,shirt:BLUE,b:130,bb:60,face:{mouth:'flat',eyes:t%3<1?'shut':'open'}}); const p=cyc(t,3)/3; D.bulb(-40,-222,.001); at(lerp(150,24,soft(p*1.6)),lerp(-90,-196,soft(p*1.6)),0,lerp(1,.4,soft(p*1.6)),()=>{ box(-44,-30,88,44,8,WHITE); txt('ABC',0,2,28); }); rays(-40,-232,8,.7,5,RED,Math.PI*1.15,Math.PI*1.85); },
  nanti(t){ D.sheet(56,-20,180,214,3,0); txt('x² + y³',58,-176,31); txt('= ?',58,-130,40,RED); line([[-10,-92],[118,-88]],4,GREY); line([[-10,-66],[88,-62]],4,GREY); kid(t,-104,{s:.92,shirt:RED,a:128,ba:112,b:30,face:{mouth:'sad',eyes:'tired',look:4}}); D.drops(t,-104,-170,48); },
  jiandan(t){ D.sheet(60,-20,170,200,3,0); txt('1 + 1',60,-160,46); const a=cyc(t,3.4)>1.1; txt(a?'= 2':'=',60,-96,54,a?GREEN:INK); kid(t,-92,{shirt:BLUE,a:a?150:52,ba:a?0:-96,face:{eyes:a?'happy':undefined,look:4}}); },
  rongyi(t){ const k=t%5<2.5; fill('M-172 0Q-100-70-28 0z',GREEN); fill('M10 0L96-232L182 0z','#6C7A9C'); fill('M76-178L96-232L116-178L96-190z',WHITE); kid(t,-100,{s:.62,y:-32,shirt:RED,a:k?150:20,b:k?150:20,face:{eyes:'happy'}}); kid(t,44,{s:.5,y:-68,lean:24,shirt:BLUE,walk:t*4,a:120,face:{eyes:'tired',look:4}}); D.drops(t,40,-140,24); },
  chengji(t){ D.sheet(0,-16,176,236,-3+wave(t,3,2),0); [['A',RED],['B',BLUE],['A',RED]].forEach(([s,c],i)=>{ line([[-62,-196+i*66],[-4,-196+i*66]],8,GREY); at(44,-180+i*66,0,Math.max(.6,pop(cyc(t,5),.3+i*.5)),()=>txt(s,0,4,50,c)); }); D.star(104,-226,24,'#FF8A1F',Math.sin(t)); },
  shuiping(t){ const k=Math.min(5,Math.floor(cyc(t,5)/.7)); for(let i=0;i<6;i++){ const h=36+i*34; box(-160+i*54,-h-10,44,h,5,i<=k?mixc('#FFB03A',RED,i/5):WHITE); } D.arrow(-150,-110,lerp(-140,110,k/5),lerp(-116,-252,k/5),8); },
  tigao(t){ const u=cyc(t,4)/3; for(let i=0;i<5;i++) box(-160+i*64,-(i+1)*34,64,(i+1)*34,0,i%2?WHITE:PALE); const k=Math.min(4,u*4.4), i=Math.floor(k); kid(t,-128+Math.min(4,k)*64,{s:.62,y:-(i+1)*34-Math.sin((k-i)*Math.PI)*16,shirt:RED,walk:t*8,a:u>1?150:20,b:u>1?150:20,face:{look:4,eyes:u>1?'happy':undefined}}); D.arrow(-140,-110,-20,-216,10,RED); }
 }
});
