HSK.add({
 id:'3-adverbs-time-2',han:1,cover:'yizhi',
 words:{
  yizhi:{p:'yìzhí',m:'all along, continuously',s:'雨 一直 下 。',en:'It kept raining.',
   gap:['我 [一直] 住 在 北京 ， 没去过 别的 城市 。','然后 最后 突然','I’ve always lived in Beijing and have never been to another city.']},
  zong:{p:'zǒng / zǒngshì',m:'always',s:'他 总是 迟到 。',en:'He is always late.',
   gap:['他 [总是] 忘 带 伞 ， 每次 都 这样 。','然后 最后 突然','He always forgets his umbrella, every single time.']},
  changchang:{p:'cháng / chángcháng',m:'often',s:'我 常常 去 公园 。',en:'I often go to the park.',order:1,
   gap:['我 和 朋友 [常常] 见面 ， 一个星期 两三次 。','最后 然后 突然','My friend and I often meet, two or three times a week.']},
  pingshi:{p:'píngshí',m:'usually, normally',s:'我 平时 七点 起床 。',en:'I usually get up at seven.',order:1,alt:['平时 我 七点 起床'],
   gap:['我 [平时] 坐车 上班 ， 今天 走路 去 。','然后 最后 突然','I usually take the bus to work, but today I’m walking.']},
  xian:{p:'xiān',m:'first',s:'你 先 说 。',en:'You speak first.',
   gap:['[先] 洗手 ， 再 吃饭 。','又 才 最后','Wash your hands first, then eat.']},
  ranhou:{p:'ránhòu',m:'then, after that',s:'先 吃饭 ， 然后 看 电影 。',en:'Eat first, then watch a film.',
   gap:['我 先 做 作业 ， [然后] 看 电视 。','平时 总是 一直','I do my homework first, then watch TV.']},
  zuihou:{p:'zuìhòu',m:'finally, last',s:'最后 他 同意 了 。',en:'In the end he agreed.',order:1,alt:['他 最后 同意 了'],
   gap:['我们 先 去 公园 ， 再 吃饭 ， [最后] 看 电影 。','平时 总是 一直','First we go to the park, then eat, and finally watch a film.']},
  yibian:{p:'yìbiān',m:'while (two actions at once)',s:'他 一边 吃饭 一边 看 手机 。',en:'He eats while looking at his phone.',order:1,
   gap:['他 一边 走路 [一边] 唱歌 。','然后 最后 先','He sings while he walks.'],
   right:['她 又 漂亮 又 聪明 。','她 一边 漂亮 一边 聪明 。','She is both pretty and clever.','一边…一边 is only for two actions. For qualities, use 又…又.']},
  yikuair:{p:'yíkuàir',m:'together',s:'我们 一块儿 去 吧 。',en:'Let’s go together.',order:1,
   gap:['你 也 去 超市 吗 ？ 我们 [一块儿] 去 吧 。','一直 然后 平时','Are you going to the supermarket too? Let’s go together.']}
 },
 match:'yizhi changchang pingshi zuihou yikuair',
 story:{title:'我的一天',en1:'My day',s:'平时 我 七点 起床 。 我 先 刷牙 ， 然后 吃 早饭 。 我 总是 一边 吃 早饭 一边 听 新闻 。 上午 我 一直 在 上课 。 下午 我 常常 和 同学 一块儿 打球 。 最后 ， 我 回家 做 作业 。 可是 今天 是 星期六 ， 我 睡到 十点 ！',
  en:'I usually get up at seven. First I brush my teeth, then I have breakfast. I always listen to the news while I eat. In the morning I’m in class the whole time. In the afternoon I often play ball with my classmates. Finally I go home and do my homework. But today is Saturday, and I slept until ten!'},
 ask:{q:'今天 他 几点 起床 ？',a:'十点',o:["七点", "八点"],en:'What time did he get up today? Ten o’clock.'},
 scenes:{
  yizhi(t){ D.road(-40,t,70); kid(t,-20,{y:-62,s:.86,shirt:RED,walk:t*8,a:20,face:{look:4}}); D.arrow(50,-190,150,-190,12); D.cloud(120-((t*20)%380),-262,.8); },
  zong(t){ for(let i=0;i<5;i++){ const k=Math.floor(cyc(t,5)/.8); at(-136+i*68,-200,0,.62,()=>D.cal(0,0,1,'',RED)); if(i<=k) at(-136+i*68,-206,0,.8,()=>D.umbrella(0,0,.34,BLUE)); if(i<=k) D.no(-114+i*68,-204,.6); } kid(t,0,{s:.74,shirt:RED,a:70,ba:60,b:70,bb:60,face:{mouth:'sad'}}); },
  changchang(t){ const on=[0,2,3,5,7,8,10,12,13]; box(-150,-268,300,250,12,WHITE); box(-150,-268,300,40,12,RED); for(let i=0;i<15;i++){ const x=-116+(i%5)*58,y=-196+Math.floor(i/5)*64; box(x-22,y-22,44,44,8,PALE); if(on.includes(i)&&t%6>on.indexOf(i)*.4) D.tick(x,y,.85); } },
  pingshi(t){ D.clock(-112,-218,52,7,0); [[-112,'M'],[-37,'T'],[37,'W'],[112,'T']].forEach(([x,d],i)=>{ if(i) { box(x-28,-250,56,60,8,WHITE); txt(d,x,-208,30); } }); D.bed(t,0,-20,{eyes:t%4<2?'shut':'open'}); if(t%4>2) rays(-112,-218,60,.8,9,RED); },
  xian(t){ const k=Math.floor(cyc(t,4)/2); [[-84,1],[84,2]].forEach(([x,n],i)=>{ dot(x,-232,30,i===k?RED:WHITE); txt(String(n),x,-220,36,i===k?WHITE:INK); }); D.arrow(-40,-232,36,-232,8); at(-84,-20,0,1,()=>{ line([[-40,-120],[0,-120],[0,-100]],12,STEEL); D.rain(t,-4,6,-100,-54,5,BLUE,10); dot(-12,-42,14,SKIN); dot(12,-42,14,SKIN); }); D.bowl(84,-28,1.2,RED); D.steam(84,-102,t); },
  ranhou(t){ const k=Math.floor(cyc(t,4)/2); D.desk(t,{x:-98,w:140,k:{s:.8}}); D.arrow(-14,-120,30,-120,10,k?RED:INK); D.sofa(116,130); kid(t,112,{s:.66,y:-28,sit:1,shirt:BLUE,face:{look:4}}); dot(-98,-240,20,k?WHITE:RED); txt('1',-98,-231,26,k?INK:WHITE); dot(116,-240,20,k?RED:WHITE); txt('2',116,-231,26,k?WHITE:INK); },
  zuihou(t){ [0,1,2,3].forEach(i=>{ const h=[40,70,100,140][i]; box(-168+i*84,-h,82,h,4,i===3?RED:WHITE); txt(String(i+1),-127+i*84,-h+38,30,i===3?WHITE:INK); }); const c=cyc(t,5), k=Math.min(3,Math.floor(c/.9)), h=[40,70,100,140][k]; kid(t,-127+k*84,{s:.6,y:-h-Math.abs(Math.sin(t*4))*6,shirt:BLUE,a:k===3?150:20,b:k===3?150:20,face:{eyes:k===3?'happy':undefined}}); },
  yibian(t){ D.table(24,210,70); D.bowl(70,-70,.9,RED,'noodle'); D.behind(70,()=>kid(t,-10,{y:32,shirt:BLUE,a:62,ba:60+wave(t,.7,20),b:52,bb:100,face:{look:-4,open:.3+.2*Math.sin(t*9)}})); const [x,y]=H(-10,1); D.chop(x+4,y+36,-40,.5); D.phone(-62,-88,.5,null,-12); },
  yikuair(t){ [[-86,RED],[0,YEL],[86,BLUE]].forEach(([x,c],i)=>(i===1?D.mum:kid)(t,x,{s:.94,shirt:i===1?WHITE:c,walk:t*7,a:46,ba:-10,b:46,bb:-10,face:{eyes:'happy',...(i===1?{long:.38}:{})}})); }
 }
});
