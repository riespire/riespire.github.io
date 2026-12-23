HSK.add({
 id:'3-society-change-1',cover:'shijie',
 words:{
  shijie:{p:'shìjiè',m:'world',s:'我 想 去 看看 世界 。',en:'I want to see the world.',order:1,see:'历史 习惯 方便',
   gap:['[世界] 上 有 很多 国家 。','习惯 文化 方便','There are many countries in the world.']},
  guojia:{p:'guójiā',m:'country',s:'你 去过 几个 国家 ？',en:'How many countries have you been to?',order:1,
   gap:['中国 是 一个 很 大 的 [国家] 。','习惯 历史 生活','China is a very big country.']},
  wenhua:{p:'wénhuà',m:'culture',s:'我 对 中国 文化 很 感兴趣 。',en:'I’m very interested in Chinese culture.',order:1,
   gap:['不同的 国家 有 不同的 [文化] 。','世界 方便 有名','Different countries have different cultures.']},
  lishi:{p:'lìshǐ',m:'history',s:'北京 有 很 长 的 历史 。',en:'Beijing has a long history.',order:1,
   gap:['这个 城市 有 三千年 的 [历史] 。','世界 方便 习惯','This city has three thousand years of history.']},
  youming:{p:'yǒumíng',m:'famous',s:'这家 饭馆 很 有名 。',en:'This restaurant is very famous.',order:1,
   gap:['这个 画家 很 [有名] ， 大家 都 知道 他 。','方便 有用 文化','This painter is famous. Everyone knows him.']},
  shenghuo:{p:'shēnghuó',m:'life; live',s:'你 在 这里 生活 习惯 吗 ？',en:'Are you used to life here?',
   gap:['我 喜欢 在 农村 [生活] 。','历史 有名 世界','I like living in the countryside.']},
  xiguan:{p:'xíguàn',m:'habit; be used to',s:'我 已经 习惯 了 早起 。',en:'I’m used to getting up early now.',order:1,
   gap:['我 [习惯] 早睡早起 。','历史 世界 方便','I’m used to going to bed and getting up early.']},
  fangbian:{p:'fāngbiàn',m:'convenient',s:'住 在 这里 很 方便 。',en:'Living here is very convenient.',order:1,
   gap:['楼下 就 有 超市 ， 买 东西 很 [方便] 。','有名 有用 习惯','There’s a supermarket downstairs, so shopping is very convenient.']},
  youyong:{p:'yǒuyòng',m:'useful',s:'这 本 书 对 我 很 有用 。',en:'This book is very useful to me.',order:1,
   gap:['这 本 词典 很 [有用] ， 我 每天 都 查 。','有名 历史 生活','This dictionary is very useful. I use it every day.']}
 },
 match:'shijie wenhua lishi xiguan fangbian',
 story:{title:'我用筷子！',en1:'I use chopsticks!',s:'世界 上 有 很多 国家 ， 每个 国家 都 有 自己 的 文化 和 历史 。 我 在 中国 生活 了 两年 。 开始 的时候 ， 我 不 习惯 用 筷子 。 朋友 告诉 了 我 一个 很 有用 的 方法 ， 现在 我 觉得 筷子 很 方便 ！ 上个月 ， 我们 去了 一 家 很 有名 的 饭馆 。 服务员 给了 我 一个 勺子 。 我 说 ： 不用 ， 我 有 筷子 ！',
  en:'There are many countries in the world, and each has its own culture and history. I’ve lived in China for two years. At first I wasn’t used to chopsticks. A friend told me a very useful trick, and now I find chopsticks convenient! Last month we went to a famous restaurant. The waiter gave me a spoon. I said: no need, I have chopsticks!'},
 ask:{q:'他 在 中国 生活 了 多长时间 ？',a:'两年',o:["三 年", "两 个 月"],en:'How long has he lived in China? Two years.'},
 scenes:{
  shijie(t){ D.globe(0,-140,124,t); [[-60,-190],[50,-170],[-20,-86],[70,-96]].forEach(([x,y],i)=>at(x,y-Math.abs(wave(t,2,8,i*.2)),0,.8,()=>{ fill('M0 0C-22-24-18-46 0-46C18-46 22-24 0 0z',RED); dot(0,-28,8,WHITE); })); },
  guojia(t){ [[-120,[RED,WHITE,RED]],[0,[BLUE,YEL,BLUE]],[120,[GREEN,WHITE,'#FF8A1F']]].forEach(([x,c],i)=>{ line([[x-40,-6],[x-40,-236]],7,INK); c.forEach((k,j)=>{ g.fillStyle=k; g.beginPath(); g.moveTo(x-38,-232+j*24); for(let q=0;q<=84;q+=6) g.lineTo(x-38+q,-232+j*24+Math.sin(q*.07-t*4+i)*4); for(let q=84;q>=0;q-=6) g.lineTo(x-38+q,-207+j*24+Math.sin(q*.07-t*4+i)*4); g.fill(); }); }); },
  wenhua(t){ at(-104,-20,0,1.15,()=>[0,1,2].forEach(i=>{ fill(`M${-60+i*12}-${20+i*46}H${60-i*12}L${44-i*12}-${44+i*46}H${-44+i*12}z`,RED); box(-34+i*9,-(20+i*46),68-i*18,24,0,WHITE); })); D.bowl(4,-14,.86,BLUE,'noodle'); at(4,-120,wave(t,2,8),1,()=>{ dot(0,0,34,WHITE,38); dot(-12,-4,5,INK); dot(12,-4,5,INK); arc(0,8,13,.2,Math.PI-.2,4,RED); [-20,20].forEach(x=>dot(x,8,6,RED)); }); at(112,-20,0,1,()=>{ dot(0,-52,40,BROWN,52); dot(0,-140,28,BROWN,32); dot(0,-62,12,INK); box(-6,-226,12,90,2,INK); [-3,3].forEach(x=>line([[x,-220],[x,-24]],2,WHITE)); }); },
  lishi(t){ line([[-172,-40],[160,-40]],8,INK); D.arrow(150,-40,176,-40,8); [[-130,()=>{ fill('M-44 0L0-76L44 0z','#E0B45C'); fill('M0-76L44 0H12z','#C4953C'); }],[-22,()=>{ box(-34,-52,68,52,0,GREY); [-34,-12,10].forEach(x=>box(x,-68,24,18,0,GREY)); box(-10,-30,20,30,0,INK); }],[92,()=>D.block(0,0,56,112,WHITE,.6)]].forEach(([x,f],i)=>{ dot(x,-40,10,RED); at(x,-62,0,1.1,f); }); const x=lerp(-150,120,cyc(t,6)/6); D.clock(x,-226,30,(12-t*2%12),(60-t*30%60)); },
  youming(t){ D.shop(-20,0,1.7,RED); for(let i=0;i<5;i++) D.star(-88+i*34,-214+Math.abs(wave(t,1.2,5,i*.15)),14,YEL); [90,124,158].forEach((x,i)=>kid(t,x,{s:.52,shirt:[BLUE,WHITE,GREEN][i],face:{look:-4}})); },
  shenghuo(t){ const k=Math.floor(cyc(t,6)/2); [[-116,()=>{ D.bowl(0,0,.95,RED); D.steam(0,-56,t); }],[0,()=>D.house(0,0,.72,WHITE,BLUE,1)],[116,()=>{ D.sofa(0,100); kid(t,0,{s:.48,y:-20,sit:1,shirt:RED,face:{eyes:'happy'}}); }]].forEach(([x,f],i)=>{ box(x-54,-190,108,160,14,i===k?'#ffffffcc':'#ffffff55'); at(x,-56,0,1,f); }); },
  xiguan(t){ const r=[0,1,2]; at(0,-142,0,1,()=>{ arc(0,0,98,t*.8,t*.8+5.4,10,INK); D.arrow(Math.cos(t*.8+5.3)*98,Math.sin(t*.8+5.3)*98,Math.cos(t*.8+5.5)*98,Math.sin(t*.8+5.5)*98,10); [()=>D.clock(0,0,32,6,0),()=>{ dot(0,0,34,WHITE); D.brush(-20,10,-20,.5); },()=>{ dot(0,0,34,WHITE); at(0,20,0,.5,()=>D.shoe(0,0,1,RED)); }].forEach((f,i)=>{ const a=-Math.PI/2+i*TAU/3; at(Math.cos(a)*98,Math.sin(a)*98,0,1.1,f); }); }); kid(t,0,{s:.5,y:-96,shirt:BLUE,face:{eyes:'happy'}}); },
  fangbian(t){ D.block(-70,-14,110,228,WHITE,.5); D.shop(64,-14,1.05,GREEN); D.ground(GREY,14); const x=lerp(-60,40,.5+.5*Math.sin(t*1.2)); kid(t,x,{s:.62,shirt:RED,walk:t*8,face:{look:4}}); box(x+20,-40,24,26,3,YEL); D.tick(140,-204,1.3); },
  youyong(t){ at(-20,-20,-5,1.5,()=>D.book(0,0,1.25,BLUE)); D.bulb(94,-120+wave(t,2,5),1.5,1); D.tick(60,-40,1.3); }
 }
});
