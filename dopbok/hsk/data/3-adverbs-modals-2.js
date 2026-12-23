HSK.add({
 id:'3-adverbs-modals-2',han:1,cover:'dagai',
 words:{
  dagai:{p:'dàgài',m:'probably; roughly',s:'他 大概 不 来了 。',en:'He’s probably not coming.',order:1,
   gap:['从 我 家 到 学校 [大概] 要 二十分钟 。','像 不行 行','It takes about twenty minutes from my home to school.']},
  haoxiang:{p:'hǎoxiàng',m:'seem, as if',s:'他 好像 生气 了 。',en:'He seems angry.',order:1,
   gap:['他 没 说话 ， [好像] 不太 高兴 。','当然 不行 只能','He didn’t say anything. He seems a bit unhappy.']},
  xiang4:{p:'xiàng',m:'be like, resemble',s:'她 很 像 她 妈妈 。',en:'She looks a lot like her mother.',order:1,
   gap:['弟弟 长得~zhǎngde 很 [像] 爸爸 。','好像 看来 其实','My little brother looks a lot like Dad.']},
  kanlai:{p:'kànlái',m:'it seems',s:'看来 要 下雨 了 。',en:'It looks like it’s going to rain.',order:1,
   gap:['天 黑 了 ， [看来] 要 下雨 了 。','当然 只是 像','It’s getting dark. It looks like rain.']},
  qishi:{p:'qíshí',m:'actually',s:'其实 我 不 饿 。',en:'Actually I’m not hungry.',order:1,alt:['我 其实 不 饿'],
   gap:['大家 以为 他 是 学生 ， [其实] 他 是 老师 。','当然 比如 如果','Everyone thought he was a student. Actually he’s a teacher.']},
  dangran:{p:'dāngrán',m:'of course',s:'当然 可以 。',en:'Of course you can.',
   gap:['你 想 吃 蛋糕 吗 ？ [当然] 想 ！','看来 好像 只是','Do you want some cake? Of course I do!']},
  xing:{p:'xíng / bùxíng',m:'OK / not OK',s:'明天 行 吗 ？',en:'Is tomorrow OK?',
   gap:['这里 不能 拍照 ， [不行] ！','当然 其实 好像','You can’t take photos here. No!']},
  zhishi:{p:'zhǐ / zhǐshì',m:'only / merely',s:'我 只有 十 块 钱 。',en:'I only have ten yuan.',mk:['只有'],order:1,
   gap:['我 [只] 有 一个 苹果 ， 没有 别的 了 。','像 都 更','I only have one apple and nothing else.']}
 },
 match:'dagai xiang4 qishi dangran xing',
 story:{title:'我的猫在哪儿？',en1:'Where is my cat?',s:'我 的 猫 不见 了 ！ 大概 它 又 去 邻居 家 了 。 我 去 邻居 家 ， 看见 一 只~zhī 猫 ， 好像 是 我 的 ， 其实 不 是 。 那 只~zhī 猫 很 像 我 的 猫 ， 只是 胖 一点儿 。 我 问 邻居 ： 我 能 看看 你 家 吗 ？ 她 说 ： 当然 行 ！ 没有 我 的 猫 ， 看来 我 得~děi 找 很 久 。 可是 ， 我 一 回家 ， 就 看见 它 在 沙发 上 睡觉 ！',
  en:'My cat is gone! It has probably gone to the neighbour’s again. I went to the neighbour’s and saw a cat that seemed to be mine, but actually it wasn’t. That cat looked a lot like mine, only a bit fatter. I asked the neighbour: may I look around your home? She said: of course! My cat wasn’t there. It looked like I’d have to search for a long time. But as soon as I got home, I saw it sleeping on the sofa!'},
 ask:{q:'猫 在 哪儿 ？',a:'在 沙发 上',o:["在 邻居 家", "在 公园 里"],en:'Where is the cat? On the sofa.'},
 scenes:{
  dagai(t){ kid(t,-84,{shirt:RED,a:84,ba:70,b:84,bb:70,face:{mouth:'flat',look:3}}); at(70,-150,0,1,()=>{ dot(0,0,78,WHITE); g.fillStyle=BLUE; g.beginPath(); g.moveTo(0,0); g.arc(0,0,70,-Math.PI/2,-Math.PI/2+TAU*.75); g.fill(); txt('75%',12,42,32,WHITE); }); },
  haoxiang(t){ kid(t,76,{shirt:RED,a:52,ba:-100,b:52,bb:-100,face:{eyes:'shut',mouth:'sad',blush:.5}}); [0,1].forEach(i=>{ const p=(t*.7+i*.5)%1; fade(1-p,()=>dot(48+i*56,-216-p*36,8+p*10,WHITE)); }); kid(t,-92,{shirt:BLUE,s:.9,a:120,ba:60,face:{look:4}}); txt('?',-30,-196,52); },
  xiang4(t){ D.mum(t,-56,{s:1.05,shirt:RED,a:40,ba:0,face:{look:3}}); D.mum(t,62,{s:.68,shirt:RED,b:60,bb:30,face:{look:-3,eyes:'happy'}}); txt('=',8,-206,54); },
  kanlai(t){ D.cloud(40,-240,1.6,'#8A8FA8'); D.cloud(-70,-252,1.1,GREY); kid(t,-40,{shirt:RED,a:122,ba:26,face:{look:5}}); D.rain(t,20,110,-206,-170,4); D.umbrella(118,0,.9,BLUE); },
  qishi(t){ const c=cyc(t,5), n=c>2; kid(t,-60,{shirt:RED,a:n?84:52,ba:n?70:-90,face:{mouth:'smile'}}); D.table(92,140,66); D.bowl(92,-66,1.1,BLUE); D.steam(92,-134,t); if(n) D.no(140,-150,1.3); },
  dangran(t){ D.say(t,()=>at(0,-62,0,1.2+Math.abs(wave(t,1,.1)),()=>D.tick(0,0,2.2)),{k:{shirt:RED,a:96,ba:30},f:{eyes:'happy'}}); },
  xing(t){ const y=cyc(t,4)<2; kid(t,0,{shirt:WHITE,a:62,ba:88,b:62,bb:88,face:{mouth:y?'smile':'sad',eyes:y?'happy':undefined}}); at(-116,-160,0,y?1.25:.9,()=>D.tick(0,0,1.8)); at(116,-160,0,y?.9:1.25,()=>D.no(0,0,1.8)); },
  zhishi(t){ kid(t,-70,{shirt:RED,a:76,ba:30,face:{mouth:'sad',look:4}}); D.note1(70,-104,1.2,'10',BLUE,-4+wave(t,2,3)); txt('1',70,-28,56); }
 }
});
