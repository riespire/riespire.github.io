HSK.add({
 id:'3-sports-hobbies-1',cover:'tiyu',
 words:{
  tiyu:{p:'tǐyù / tǐyùguǎn',m:'sport, PE / gym, stadium',s:'我们 在 体育馆 打球 。',en:'We play ball at the gym.',order:1,
   gap:['我们 在 [体育馆] 打篮球 。','得分 比赛 游戏','We play basketball in the gym.']},
  qiuchang:{p:'qiúchǎng',m:'ball court, pitch',s:'学校 旁边 有 一个 球场 。',en:'There’s a ball court next to the school.',see:'游戏 运动员 得分',
   gap:['很多 孩子 在 [球场] 上 踢 足球 。','得分 比赛 运动员','Many children are playing football on the pitch.']},
  bisai:{p:'bǐsài',m:'match; compete',s:'明天 有 一场 足球 比赛 。',en:'There’s a football match tomorrow.',
   gap:['昨天 的 足球 [比赛] ， 我们 班 赢了 。','球场 体育馆 运动员','Our class won yesterday’s football match.']},
  yundonghui:{p:'yùndònghuì / yùndòngyuán',m:'sports meet / athlete',s:'他 是 一名 运动员 。',en:'He is an athlete.',order:1,
   gap:['学校 明天 有 [运动会] ， 我 要 参加 跑步 。','球场 得分 体育馆','There’s a sports day at school tomorrow. I’m going to run.']},
  defen:{p:'défēn',m:'score',s:'他 这次 得分 最高 。',en:'He got the highest score this time.',order:1,alt:['这次 他 得分 最高'],see:'爬 游戏 球场',
   gap:['这次 考试 他 [得分] 最高 。','比赛 球场 游戏','He got the highest score in this exam.']},
  wangqiu:{p:'wǎngqiú / yǔmáoqiú',m:'tennis / badminton',s:'我们 周末 去 打 羽毛球 吧 。',en:'Let’s play badminton at the weekend.',see:'游戏 球场 得分',
   gap:['我 会 打 [网球] ， 不会 踢 足球 。','球场 得分 体育馆','I can play tennis but not football.']},
  tiao:{p:'tiào',m:'jump',s:'小狗 跳到 了 沙发 上 。',en:'The puppy jumped onto the sofa.',mk:['跳到'],order:1,see:'爬 打 坐',
   gap:['他 能 [跳] 一米五 高 。','打 坐 说','He can jump 1.5 metres high.']},
  pa:{p:'pá',m:'climb; crawl',s:'我们 明天 去 爬 山 。',en:'We’re going hiking in the mountains tomorrow.',order:1,alt:['明天 我们 去 爬 山'],see:'跳 打 坐',
   gap:['周末 我们 去 [爬] 山 。','跳 打 坐','We’re going hiking at the weekend.']},
  youxi:{p:'yóuxì',m:'game',s:'孩子们 在 玩 游戏 。',en:'The children are playing a game.',order:1,see:'球场 网球 比赛',
   gap:['做完 作业 才 能 玩儿 [游戏] 。','得分 球场 体育馆','You can only play games once you’ve finished your homework.']}
 },
 match:'bisai defen wangqiu tiao pa',
 story:{title:'运动会',en1:'Sports day',s:'昨天 学校 有 运动会 。 我 参加 了 跳高 ， 我 的 朋友 参加 了 跑步 。 下午 ， 我们 在 体育馆 看 网球 比赛 。 我们 班 得分 最高 ！ 比赛 以后 ， 大家 在 球场 上 玩儿 游戏 。 今天 我 很 累 ， 可是 爸爸 说 ： 走 ， 我们 去 爬 山 ！',
  en:'There was a sports day at school yesterday. I did the high jump and my friend ran. In the afternoon we watched a tennis match in the gym. Our class got the highest score! After the match everyone played games on the court. Today I’m tired, but Dad says: come on, let’s go hiking!'},
 ask:{q:'今天 爸爸 想 做 什么 ？',a:'爬 山',o:["打 网球", "跑步"],en:'What does Dad want to do today? Go hiking.'},
 scenes:{
  tiyu(t){ fill('M-170-130Q0-262 170-130V0H-170z',WHITE); fill('M-170-130Q0-262 170-130L156-116Q0-236-156-116z',BLUE); box(-60,-84,120,84,3,DARK); const h=Math.abs(Math.sin(t*3.4)); D.ball(0,-26-h*40,22,'basket'); D.ball(-116,-40,24,'foot'); D.ball(116,-40,20,'tennis'); },
  qiuchang(t){ box(-176,-250,352,236,6,GREEN); g.strokeStyle=WHITE; g.lineWidth=5; g.strokeRect(-164,-238,328,212); line([[0,-238],[0,-26]],5,WHITE); arc(0,-132,38,0,TAU,5,WHITE); g.strokeRect(-164,-178,44,92); g.strokeRect(120,-178,44,92); D.ball(wave(t,4,110),-132+wave(t,2.6,50),14,'foot'); },
  bisai(t){ kid(t,-96,{s:.94,shirt:RED,lean:6,a:40,walk:t*8,face:{look:4,mouth:'flat'}}); kid(t,96,{s:.94,shirt:BLUE,lean:-6,b:40,walk:t*8+2,face:{look:-4,mouth:'flat'}}); D.ball(wave(t,1.4,34),-24-Math.abs(wave(t,.7,16)),23,'foot'); box(-62,-268,124,48,8,INK); txt((1+Math.floor(cyc(t,8)/4))+' : 1',0,-233,34,WHITE); },
  yundonghui(t){ D.ground('#D9603B',56); [-14,-34].forEach(y=>line([[-200,y],[200,y]],3,WHITE)); [[0,RED],[.5,BLUE],[1,WHITE]].forEach(([q,c],i)=>{ const x=-90+i*74+wave(t,3,14,q); kid(t,x,{s:.76,y:-12-i*14,shirt:c,pants:INK,lean:9,walk:t*13+i*2,a:60+Math.sin(t*13+i)*30,ba:60,b:-50+Math.sin(t*13+i)*30,bb:-50,face:{look:4}}); }); for(let i=0;i<7;i++) fill(`M${-170+i*52}-268H${-130+i*52}L${-150+i*52}-236z`,[RED,YEL,BLUE][i%3]); },
  defen(t){ const n=Math.floor(clamp(cyc(t,5)/2.4)*98); box(-104,-244,208,118,14,INK); txt(String(n),0,-160,86,YEL); D.cup1(0,-4,.9+(n>97?Math.abs(wave(t,.8,.08)):0)); },
  wangqiu(t){ const p=cyc(t,1.6)/1.6, u=p<.5?p*2:2-p*2; kid(t,-116,{s:.84,shirt:WHITE,a:92,ba:40,face:{look:4}}); kid(t,116,{s:.84,shirt:RED,b:92,bb:40,face:{look:-4}}); const [x,y]=H(-116,.84), [x2,y2]=H(116,.84,'L'); D.racket(x,y+6,24,.62); D.racket(x2,y2+6,-24,.62,BLUE); box(-3,-74,6,74,1,INK); for(let i=0;i<5;i++) line([[-3,-70+i*14],[3,-70+i*14]],2,WHITE); D.ball(lerp(-56,56,u),-122-Math.sin(u*Math.PI)*70,11,'tennis'); },
  tiao(t){ const j=Math.abs(Math.sin(t*3)); D.sofa(96,150); D.dog(lerp(-90,70,(Math.sin(t*1.5)+1)/2),-20-j*110,.95,t); [0,1,2].forEach(i=>arc(-120+i*8,-10,8,Math.PI,TAU,3,INK)); D.arrow(-128,-70,-128,-190,9,RED); },
  pa(t){ fill('M-190 2L40-262L200 2z','#6C7A9C'); fill('M4-222L40-262L72-210L50-218L34-200L20-216z',WHITE); D.flag(40,-256,34,RED,t); const u=cyc(t,6)/6; kid(t,lerp(-150,6,u),{s:.6,y:-lerp(28,214,u),lean:22,walk:t*6,shirt:RED,a:120,ba:20,b:-10,face:{look:4}}); D.sun(-120,-240,20,t); },
  youxi(t){ D.tv(0,-132,t,1.3); box(-48,-206,96,58,0,DARK); const x=wave(t,2.2,34); dot(x,-160,7,YEL); dot(x+12,-190+cyc(t,1)*26,5,RED); box(-40,-154,80,4,0,GREEN); [[-84,RED],[84,BLUE]].forEach(([q,c],i)=>{ kid(t,q,{s:.74,shirt:c,a:50,ba:-80,b:50,bb:-80,face:{look:i?-4:4,open:.3}}); at(q,-62,wave(t,.5,6,i*.3),1,()=>{ box(-24,-12,48,22,11,INK); dot(-13,-1,5,GREY); dot(13,-1,5,RED); }); }); }
 }
});
