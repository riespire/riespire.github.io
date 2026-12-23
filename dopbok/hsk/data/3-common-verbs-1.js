HSK.add({
 id:'3-common-verbs-1',cover:'yong',
 words:{
  yong:{p:'yòng',m:'use',s:'我 可以 用 一下 你 的 电脑 吗 ？',en:'Can I use your computer for a moment?',order:1,
   gap:['中国人 [用] 筷子 吃饭 。','放 关 接','Chinese people eat with chopsticks.']},
  fang:{p:'fàng',m:'put',s:'把 书 放 在 桌子 上 。',en:'Put the book on the table.',order:1,see:'关 接 收',
   gap:['请 把 书 [放] 在 桌子 上 。','用 接 加','Please put the book on the table.']},
  guan:{p:'guān',m:'close, turn off',s:'出门 前 请 关 门 。',en:'Please close the door before going out.',order:1,see:'放 带 加',
   gap:['睡觉 以前 ， 别 忘了 [关] 灯 。','接 加 带','Don’t forget to turn off the light before you go to sleep.']},
  dai:{p:'dài',m:'bring, take',s:'别 忘了 带 护照 。',en:'Don’t forget to bring your passport.',order:1,
   gap:['明天 会 下雨 ， 别 忘了 [带] 伞 。','关 接 加','It’ll rain tomorrow, don’t forget to take an umbrella.']},
  jie2:{p:'jiē',m:'pick up; receive',s:'我 去 机场 接 朋友 。',en:'I’m going to the airport to pick up a friend.',order:1,
   gap:['我 去 火车站 [接] 妈妈 。','放 加 关','I’m going to the station to pick up Mum.']},
  jia:{p:'jiā',m:'add',s:'咖啡 里 加 点儿 牛奶 吧 。',en:'Add a little milk to the coffee.',order:1,see:'关 接 带',
   gap:['汤 里 [加] 点儿 水 吧 。','接 关 带','Add a little water to the soup.']},
  shi4:{p:'shì',m:'try',s:'我 可以 试 一下 这 件 衣服 吗 ？',en:'Can I try on this piece of clothing?',order:1,
   gap:['这 件 衣服 我 可以 [试] 一下 吗 ？','接 加 关','Can I try this on?']},
  fa:{p:'fā',m:'send',s:'我 给 你 发了 一个 邮件 。',en:'I sent you an email.',order:1,see:'放 关 加',
   gap:['我 给 你 [发] 了 一个 邮件 。','收 关 加','I sent you an email.']},
  shou:{p:'shōu',m:'receive, collect',s:'这里 不 收 现金 。',en:'Cash isn’t accepted here.',
   gap:['我 昨天 [收] 到了 他 的 信 。','关 试 加','I got his letter yesterday.']}
 },
 match:'fang guan jia fa shou',
 story:{title:'接朋友',en1:'Picking up a friend',s:'明天 我 去 机场 接 朋友 。 出门 以前 ， 我 要 关 灯 、 关 门 ， 还 要 带 伞 。 我 给 朋友 发了 一个 信息 ， 可是 他 没收到 。 我 把 花 放 在 车上 。 朋友 到了 以后 ， 想 喝 咖啡 。 他 用 勺子 加 了 三次 糖 。 我 说 ： 让 我 试 一下 。 太 甜 了 ！',
  en:'Tomorrow I’m going to the airport to pick up a friend. Before I leave I have to turn off the lights, close the door and take an umbrella. I sent him a message, but he didn’t get it. I put flowers in the car. When he arrived, he wanted coffee. He added sugar with a spoon three times. I said: let me try. Far too sweet!'},
 ask:{q:'他 去 机场 做 什么 ？',a:'接 朋友',o:["喝 咖啡", "坐 飞机"],en:'Why is he going to the airport? To pick up a friend.'},
 scenes:{
  yong(t){ D.table(24,240,72); D.laptop(56,-72,.9,()=>{ line([[-40,-70],[wave(t,1.2,30)+8,-70]],6,BLUE); line([[-40,-50],[30,-50]],6,GREY); }); kid(t,-96,{shirt:RED,a:66,ba:26+wave(t,.4,9),face:{look:4}}); },
  fang(t){ const u=soft((cyc(t,4)-.6)/1); D.table(60,190,72); kid(t,-72,{shirt:BLUE,a:lerp(110,66,u),ba:0,face:{look:4}}); at(lerp(-4,56,u),lerp(-150,-72,u),0,1,()=>D.book(0,0,.8,RED)); if(u<.95) D.arrow(110,-190,86,-120,8); },
  guan(t){ const c=cyc(t,4.4), o=1-soft((c-1.2)/.8); D.door(60,o,96,206); kid(t,-70,{shirt:RED,a:lerp(84,66,o),ba:6,face:{look:4,eyes:o<.05?'happy':undefined}}); if(blip(c,1.95,2.6)) rays(108,-110,12,.8,3,INK,-.6,.6); },
  dai(t){ kid(t,-20,{shirt:BLUE,walk:t*7,a:40,ba:-10,face:{look:4}}); D.bag(-58,-34,.66,RED); const [x,y]=H(-20); D.umbrella(x+4,y+68,.8,YEL); D.pass(94,-150+wave(t,2,5),.62,8); D.arrow(82,-140,34,-118,6); },
  jie2(t){ box(-180,-262,360,46,0,INK); D.plane(-110,-240,.34); txt('08:30',30,-228,28,YEL); kid(t,-88,{s:.9,shirt:RED,a:118,ba:30,b:70,face:{look:4,open:.5}}); at(-60,-196,0,1,()=>{ box(-34,-4,68,30,3,WHITE); line([[-22,10],[20,10]],5,BLUE); }); const x=lerp(180,44,clamp(cyc(t,5)/2.4)); kid(t,x,{s:.9,shirt:BLUE,walk:cyc(t,5)<2.4?t*9:null,b:110,bb:40,face:{look:-4,eyes:'happy'}}); D.bag(x+44,0,.6,YEL); },
  jia(t){ const u=.5+.5*Math.sin(t*1.7); D.table(0,300,54); D.cup(-20,-54,2.1,WHITE); at(66,-206,-52-u*20,1,()=>{ fill('M-24 0H24V-62L14-84H-14L-24-62z',BLUE); box(-14,-94,28,12,2,WHITE); box(-24,-44,48,22,0,WHITE); }); if(u>.3) line([[-2,-222],[-14,-134]],8,WHITE); cross(-116,-196,56,RED); },
  shi4(t){ box(38,-262,122,262,8,WOOD); box(48,-252,102,244,4,'#CFE8FF'); const c=[RED,GREEN,BLUE][Math.floor(cyc(t,3.6)/1.2)]; kid(t,-66,{shirt:c,a:86,ba:16,b:86,bb:16,face:{look:4}}); D.behind(8,()=>kid(t,98,{s:.78,shirt:c,a:86,ba:16,b:86,bb:16,face:{look:-4}})); },
  fa(t){ const p=cyc(t,2.6)/2.2; at(-96,-10,0,1.4,()=>D.phone(0,0,1,()=>{ box(-20,-60,40,26,6,BLUE); fill('M-8-56L8-47L-8-38z',WHITE); })); at(lerp(-60,130,soft(p)),-150-Math.sin(clamp(p)*Math.PI)*70,12,1,()=>{ fill('M46-6L-44-40L-18-2L-44 34z',WHITE); fill('M46-6L-18-2L-30 6z',GREY); }); [0,1,2].forEach(i=>dot(lerp(-60,130,soft(p-.1*(i+1))),-150-Math.sin(clamp(p-.1*(i+1))*Math.PI)*70,5,INK)); },
  shou(t){ const c=cyc(t,4), u=soft(c/1.4); box(20,-150,116,96,12,RED); box(20,-150,116,22,8,mixc(RED,INK,.2)); box(70,-54,16,54,2,WOOD); box(38,-116,80,10,3,INK); at(lerp(-140,78,u),lerp(-230,-104,u),lerp(-20,0,u),lerp(1.1,.72,u),()=>{ if(u<.98) D.env(0,20,1); }); if(c>1.5) dot(136,-152,20,YEL), txt('1',136,-143,26); kid(t,-104,{s:.8,shirt:BLUE,a:c>1.5?150:60,b:c>1.5?150:20,face:{look:4,eyes:c>1.5?'happy':undefined}}); }
 }
});
