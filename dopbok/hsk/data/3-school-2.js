HSK.add({
 id:'3-school-2',cover:'tushuguan',
 words:{
  tushuguan:{p:'túshūguǎn',m:'library',s:'我 在 图书馆 看书 。',en:'I’m reading in the library.',see:'黑板 名单 铅笔',order:1,
   gap:['我 想 借 书 ， 我们 去 [图书馆] 吧 。','黑板 词典 名单','I want to borrow a book. Let’s go to the library.']},
  heiban:{p:'hēibǎn',m:'blackboard',s:'老师 在 黑板 上 写字 。',en:'The teacher is writing on the blackboard.',see:'图书馆 词典 课本',order:1,
   gap:['请 看 [黑板] ， 老师 写了 一 个 新 词 。','铅笔 图书馆 校园','Please look at the blackboard. The teacher has written a new word.']},
  qianbi:{p:'qiānbǐ',m:'pencil',s:'考试 的时候 要 用 铅笔 。',en:'You have to use a pencil in the exam.',see:'纸 黑板 名单',order:1,
   gap:['我 用 [铅笔] 写字 ， 写错 了 可以 改 。','纸 黑板 词典','I write with a pencil, so I can fix my mistakes.']},
  zhi:{p:'zhǐ',m:'paper',s:'请 把 名字 写 在 纸 上 。',en:'Please write your name on the paper.',see:'铅笔 黑板 词典',order:1,
   gap:['请 给 我 一 张 [纸] ， 我 要 写 名字 。','铅笔 词典 课本','Please give me a sheet of paper, I need to write my name.']},
  keben:{p:'kèběn / kèwén',m:'textbook / lesson text',s:'请 大家 读 一下 课文 。',en:'Everyone, please read the lesson text.',see:'铅笔 黑板 名单',order:1,
   gap:['上课 了 ， 请 打开 [课本] 。','铅笔 图书馆 纸','Class has started. Please open your textbooks.']},
  bijiben:{p:'bǐjìběn',m:'notebook; laptop',s:'我 的 笔记本 电脑 坏了 。',en:'My laptop is broken.',see:'黑板 铅笔 图书馆',order:1,
   gap:['他 把 老师 的 话 写 在 [笔记本] 上 。','铅笔 图书馆 词典','He writes what the teacher says in his notebook.']},
  cidian:{p:'cídiǎn / zìdiǎn',m:'dictionary (words / characters)',s:'不 懂 的 词 可以 查 词典 。',en:'You can look up words you don’t know in a dictionary.',see:'铅笔 黑板 纸',order:1,
   gap:['这个 词 是 什么 意思 ？ 我 查 一下 [词典] 。','铅笔 黑板 纸','What does this word mean? I’ll look it up in the dictionary.']},
  mingdan:{p:'míngdān',m:'list of names',s:'你 的 名字 在 名单 上 。',en:'Your name is on the list.',see:'词典 铅笔 图书馆',order:1,
   gap:['老师 看 着 [名单] 叫 我们 的 名字 。','铅笔 图书馆 词典','The teacher looks at the list and calls our names.']}
 },
 match:'tushuguan heiban qianbi zhi cidian',
 story:{title:'明天考试',en1:'Exam tomorrow',s:'明天 有 考试 ， 今天 我 去 图书馆 复习 。 我 带了 课本 、 笔记本 和 一 支 铅笔 。 有 一 个 词 我 不 懂 ， 所以 查了 词典 。 旁边 的 同学 没有 纸 ， 我 给了 他 几 张 。 第二天 ， 老师 把 考试 的 名单 写 在 黑板 上 。 我 看了 三 遍 ， 没有 我 的 名字 ！ 老师 说 ： 你 的 考试 是 下个星期 。',
  en:'There was an exam the next day, so I went to the library to review. I brought my textbook, my notebook and a pencil. There was a word I didn’t know, so I looked it up in the dictionary. The student next to me had no paper, so I gave him a few sheets. The next day the teacher wrote the exam list on the blackboard. I read it three times, and my name wasn’t there! The teacher said: your exam is next week.'},
 ask:{q:'他 什么时候 考试 ？',a:'下个星期',o:['今天','明天'],en:'When is his exam? Next week.'},
 scenes:{
  tushuguan(t){ box(-172,-266,344,176,4,WOOD); [0,1].forEach(r=>{ box(-162,-256+r*84,324,72,0,'#7A3B1C'); for(let i=0;i<17;i++){ const h=48+hash(i+r*20)*20; if(r===0&&i===9) continue; box(-158+i*19,-184+r*84-h,16,h,2,[RED,BLUE,WHITE,GREEN,YEL,'#8B5CF6'][Math.floor(hash(i*3+r*7)*6)]); } }); D.table(0,250,62); g.save(); g.beginPath(); g.rect(-190,-300,380,238); g.clip(); kid(t,0,{y:44,s:.94,shirt:RED,a:40,ba:-80,b:40,bb:-80,face:{look:wave(t,2.4,4),mouth:'smile'}}); g.restore(); D.open(0,-54,.66); },
  heiban(t){ D.board(28,-104,262,160); const u=clamp(cyc(t,5)/3.2), S=[[-60,-226],[20,-226],[-20,-250],[-20,-180],[-58,-176],[30,-176],[66,-240],[112,-240],[89,-240],[89,-176]]; for(let i=0;i<S.length;i+=2){ const q=clamp(u*5-i/2); if(q>0) line([S[i],[lerp(S[i][0],S[i+1][0],q),lerp(S[i][1],S[i+1][1],q)]],7,WHITE); } D.mum(t,-104,{s:.98,shirt:YEL,a:122+wave(t,.5,7),ba:-10,face:{look:4,long:.38}}); const [x,y]=H(-104,.98); box(x-3,y-15,7,17,2,WHITE); },
  qianbi(t){ const u=cyc(t,4)/4; box(-150,-44,300,44,4,WHITE); const x=lerp(-116,104,clamp(u*1.2)), pts=[]; for(let q=-116;q<=x;q+=4) pts.push([q,-24+Math.sin(q*.14)*9]); if(pts.length>1) line(pts,4.5,INK); at(x,-24+Math.sin(x*.14)*9,28,1.85,()=>D.pencil(0,0)); },
  zhi(t){ [[-9,-30],[-3,-16],[4,0]].forEach(([r,dx],i)=>D.sheet(dx,-8-i*3,164,222,r+(i===2?wave(t,2.6,2.4):0),i===2?0:0,i===2?WHITE:PALE)); const c=cyc(t,4), w=clamp(c/1.8); if(w>.02) line([[-46,-120],[lerp(-46,50,w),-120-Math.sin(w*9)*7]],6,BLUE); fill('M86-229L62-229L86-205z',GREY); },
  keben(t){ at(0,-6,0,2.15,()=>{ D.open(0,0,1); box(-58,-64,34,22,2,'#FFD23F'); dot(-41,-53,6,RED); }); const p=cyc(t,3)/1.1; if(p<1) at(0,-6,0,2.15,()=>{ const a=Math.cos(p*Math.PI); fill(`M0-62Q${a*32}-${80+20*Math.sin(p*Math.PI)} ${a*66}-${70+14*Math.sin(p*Math.PI)}V-${14+14*Math.sin(p*Math.PI)}Q${a*32}-24 0-8z`,PALE); }); },
  bijiben(t){ at(-88,-30,-6,1.42,()=>{ box(-40,-116,84,116,5,BLUE); box(-24,-98,52,28,3,WHITE); for(let i=0;i<7;i++) arc(-40,-106+i*16,5,0,TAU,3,INK); }); D.laptop(84,-30,.94,()=>{ line([[-40,-70],[wave(t,2,18)+20,-70]],5,BLUE); line([[-40,-54],[30,-54]],5,GREY); line([[-40,-38],[8,-38]],5,GREY); }); },
  cidian(t){ at(-44,-8,-4,1.7,()=>{ box(-46,-122,92,122,6,RED); box(38,-116,16,110,2,WHITE); [0,1,2,3].forEach(i=>line([[41,-104+i*28],[52,-104+i*28]],2.5,GREY)); box(-32,-100,60,40,3,WHITE); txt('A–Z',-2,-72,24); }); const a=t*1.4,x=92+Math.cos(a)*14,y=-140+Math.sin(a)*12; at(x,y,0,1.05,()=>{ line([[24,24],[58,58]],15,INK); fade(.5,()=>dot(0,0,33,WHITE)); arc(0,0,33,0,TAU,9,INK); txt('?',0,13,38,BLUE); }); },
  mingdan(t){ box(-92,-262,184,262,10,WOOD); box(-78,-240,156,226,3,WHITE); box(-32,-274,64,26,7,STEEL); const k=Math.floor(cyc(t,6)/1.1); for(let i=0;i<5;i++){ const y=-206+i*42; dot(-54,y,11,[SKIN,SKIN2,SKIN,SKIN2,SKIN][i]); fill(`M-66 ${y-2}A12 12 0 0 1-42 ${y-2}z`,HAIR); line([[-32,y],[lerp(20,40,hash(i)),y]],8,i===k?BLUE:GREY); if(i<k) D.tick(60,y,.55); } }
 }
});
