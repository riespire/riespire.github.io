HSK.add({
 id:'3-prepositions',han:1,cover:'chule',
 words:{
  chule:{p:'chúle',m:'except; besides (除了…以外)',s:'除了 他 ， 大家 都 来了 。',en:'Everyone came except him.',
   gap:['[除了] 星期天 ， 我 每天 都 上班 。','为了 关于 根据','I go to work every day except Sunday.']},
  guanyu:{p:'guānyú',m:'about, concerning',s:'这是 一 本 关于 历史 的 书 。',en:'This is a book about history.',order:1,
   gap:['我 在 看 一 本 [关于] 动物 的 书 。','除了 为了 根据','I’m reading a book about animals.']},
  weile:{p:'wèi / wèile',m:'for; in order to',s:'为了 学 中文 ， 他 去了 中国 。',en:'He went to China to learn Chinese.',
   gap:['[为了] 健康 ， 他 每天 跑步 。','除了 关于 向','He runs every day for his health.'],
   right:['为了 学 中文 ， 他 去了 中国 。','因为 学 中文 ， 他 去了 中国 。','He went to China to learn Chinese.','为了 gives a purpose. 因为 gives a reason.']},
  genju:{p:'gēnjù',m:'according to',s:'根据 天气预报 ， 明天 下雨 。',en:'According to the forecast, it’ll rain tomorrow.',
   gap:['[根据] 天气预报 ， 明天 会 下雪 。','为了 除了 向','According to the forecast, it will snow tomorrow.']},
  youguan:{p:'yǒuguān',m:'related to',s:'这 和 你 有关 。',en:'This is related to you.',order:1,
   gap:['这个 电影 和 中国 历史 [有关] 。','根据 为了 向','This film is related to Chinese history.']},
  xiangq:{p:'xiàng',m:'towards; to',s:'向 前 走 。',en:'Walk forward.',
   gap:['到了 路口 ， [向] 左 走 。','为了 关于 除了','At the junction, go left.']}
 },
 match:'chule guanyu weile genju xiangq',
 story:{title:'在图书馆',en1:'At the library',s:'为了 学好 中文 ， 我 来到 了 北京 。 除了 星期天 ， 我 每天 都 有 课 。 今天 老师 给 我们 讲 了 一个 关于 月亮 的 故事 。 这个 故事 和 一个 节日 有关 。 下课 以后 ， 我 向 图书馆 走 去 ， 想 借 一 本 这样 的 书 。 根据 图书馆 的 名单 ， 这 本 书 被 大卫 借走 了 ！',
  en:'I came to Beijing to learn Chinese well. I have class every day except Sunday. Today the teacher told us a story about the moon. The story is related to a festival. After class I walked towards the library to borrow a book like that. According to the library’s list, David had borrowed it!'},
 ask:{q:'谁 借走 了 这 本 书 ？',a:'大卫',o:["老师", "我 的 朋友"],en:'Who borrowed the book? David.'},
 scenes:{
  chule(t){ [-140,-84,-28].forEach((x,i)=>kid(t,x,{s:.72,shirt:[RED,BLUE,WHITE][i],a:150+wave(t,.8,10,i*.3),face:{eyes:'happy'}})); line([[20,0],[20,-230]],5,INK); fade(.45,()=>kid(t,100,{s:.72,shirt:GREY,pants:GREY,face:{mouth:'sad'}})); D.no(134,-170,1.3); },
  guanyu(t){ D.open(0,-20,2.0); D.bubble(0,-166,190,116,.01,WHITE,0); at(0,-184,0,.62,()=>{ D.peak(-50,60,110); D.flag(-50,-108,40,RED,t); D.house(60,0,.8,'#FFE7C2',RED); }); },
  weile(t){ kid(t,-110,{s:.84,shirt:RED,walk:t*8,a:50,ba:40,lean:5,face:{look:4}}); g.setLineDash([2,14]); line([[-60,-60],[60,-150]],7,INK); g.setLineDash([]); D.flag(92,-30,190,RED,t); D.star(120,-196,14,YEL); },
  genju(t){ D.phone(-70,-6,1.9,()=>{ D.cloud(-4,-86,.42,GREY); D.rain(t,-18,14,-76,-46,5,BLUE,7); txt('90%',0,-26,16); }); D.arrow(10,-130,54,-130,10); kid(t,112,{s:.78,shirt:RED,a:60,ba:90,b:60}); const [x,y]=H(112,.78); D.umbrella(118,-128,.8,BLUE); },
  youguan(t){ const p=[[-104,-196],[96,-214],[0,-60]]; line([p[0],p[1]],7,INK); line([p[1],p[2]],7,INK); line([p[2],p[0]],7,INK); p.forEach(([x,y],i)=>{ dot(x,y,46+wave(t,2,2,i*.3),WHITE); }); D.book(-104,-166,.62,RED); at(96,-176,0,.8,()=>head2(t)); D.globe(0,-60,30,t); function head2(t){ g.translate(0,-46); head(t,{}); } },
  xiangq(t){ D.road(-20,0,56); kid(t,lerp(-150,40,cyc(t,4)/4),{y:-34,s:.9,shirt:RED,walk:t*8,face:{look:4}}); line([[118,0],[118,-160]],7,WOOD); fill('M70-212H140L170-184L140-156H70z',WHITE); D.arrow(84,-184,146,-184,8,RED); }
 }
});
