HSK.add({
 id:'3-places-directions-2',cover:'fujin',
 words:{
  fujin:{p:'fùjìn',m:'nearby',s:'附近 有 超市 吗 ？',en:'Is there a supermarket nearby?',order:1,see:'身边 面前 以外',
   gap:['我 家 [附近] 有 两 个 超市 ， 很 方便 。','以外 以下 到处','There are two supermarkets near my home. Very convenient.']},
  zhongjian:{p:'zhōng / zhōngjiān',m:'in, among / middle, between',s:'银行 在 两 个 饭馆 中间 。',en:'The bank is between two restaurants.',order:1,
   gap:['我 站 在 爸爸 和 妈妈 [中间] 。','以上 到处 以外','I’m standing between Dad and Mum.']},
  mianqian:{p:'miànqián',m:'in front of (someone)',s:'他 站 在 我 面前 。',en:'He is standing in front of me.',order:1,
   gap:['老师 走 到 我 [面前] ， 给了 我 一 本 书 。','以上 到处 以外','The teacher came up to me and gave me a book.']},
  shenbian:{p:'shēnbiān',m:'by one’s side',s:'有 朋友 在 身边 真好 。',en:'It’s great to have friends by your side.',order:1,
   gap:['生病 的时候 ， 妈妈 一直 在 我 [身边] 。','以上 到处 以外','When I was ill, Mum was always by my side.']},
  yishang:{p:'yǐshàng / yǐxià',m:'above, over / below, under',s:'今天 气温 在 三十度 以上 。',en:'Today’s temperature is above thirty degrees.',
   gap:['六十岁 [以上] 的 老人 不用 买票 。','附近 身边 面前','People over sixty don’t need to buy a ticket.']},
  yiwai:{p:'yǐwài',m:'beyond; apart from',s:'除了 中文 以外 ， 他 还会 说 英语 。',en:'Besides Chinese, he can also speak English.',
   gap:['除了 他 [以外] ， 大家 都 来了 。','以上 附近 中间','Everyone came except him.']},
  daochu:{p:'dàochù',m:'everywhere',s:'春天 到处 都是 花 。',en:'In spring there are flowers everywhere.',order:1,alt:['到处 春天 都是 花'],
   gap:['节日 的时候 ， 街 上 [到处] 都是 人 。','以外 以上 面前','During the festival there are people everywhere in the streets.']},
  di:{p:'dì',m:'ground, land',s:'东西 掉在 地 上 了 。',en:'Something fell on the ground.',
   gap:['孩子 坐 在 [地] 上 玩儿 。','附近 以外 身边','The child sits on the ground and plays.']}
 },
 match:'fujin zhongjian yishang daochu di',
 story:{title:'春天的公园',en1:'The park in spring',s:'春天 来了 ， 公园 里 到处 都是 花 。 六十岁 以上 的 老人 不用 买票 ， 所以 附近 的 爷爷 奶奶 都 来了 。 我 坐 在 爸爸 和 妈妈 中间 吃 冰激凌 。 除了 冰激凌 以外 ， 我们 还 带了 水果 。 突然 ， 一 只~zhī 小狗 跑 到 我 面前 ， 我 的 冰激凌 掉在 地 上 了 ！ 小狗 很 高兴 ， 一直 在 我 身边 ， 不 想 走 。',
  en:'Spring has come and there are flowers everywhere in the park. People over sixty don’t need a ticket, so all the grandparents from nearby came. I sat between Dad and Mum eating ice cream. Besides the ice cream, we had also brought fruit. Suddenly a puppy ran up to me, and my ice cream fell on the ground! The puppy was very happy, stayed by my side and didn’t want to leave.'},
 ask:{q:'什么 掉在 地 上 了 ？',a:'冰激凌',o:["水果", "花"],en:'What fell on the ground? The ice cream.'},
 scenes:{
  fujin(t){ D.house(-20,-20,.9); [0,1].forEach(i=>{ const p=(t*.35+i/2)%1; fade(1-p,()=>{ g.strokeStyle=RED; g.lineWidth=6; g.beginPath(); g.ellipse(-20,-20,80+p*110,18+p*22,0,0,TAU); g.stroke(); }); }); D.shop(112,-14,.8,BLUE); D.tree(-134,-10,.8); D.arrow(48,-170,96,-116,8,RED); },
  zhongjian(t){ D.shop(-112,0,1,RED); D.shop(112,0,1,BLUE); D.bank(0,0,.68); D.arrow(0,-196+wave(t,1,7),0,-128,10,RED); },
  mianqian(t){ kid(t,-30,{s:1.1,shirt:BLUE,face:{look:4}}); kid(t,72,{s:.66,shirt:RED,b:60,bb:80,face:{look:-4}}); D.arrow(12,-26,38,-26,7,INK); D.arrow(38,-26,12,-26,7,INK); },
  shenbian(t){ box(-120,-52,240,12,4,WOOD); [-104,104].forEach(x=>box(x-5,-42,10,42,2,WOOD)); kid(t,-44,{s:.94,y:-18,sit:1,shirt:RED,a:62,ba:-10,face:{look:3,eyes:'happy'}}); kid(t,28,{s:.94,y:-18,sit:1,shirt:BLUE,face:{look:-3,eyes:'happy'}}); heart(0,-226+wave(t,1.6,5),1,RED); },
  yishang(t){ const u=.5+.5*Math.sin(t*1.2); box(-40,-262,48,196,24,WHITE); dot(-16,-46,36,RED); box(-26,-60-150*lerp(.35,.95,u),20,150*lerp(.35,.95,u)+20,10,RED); line([[-66,-160],[60,-160]],6,INK); txt('30°',98,-150,34); D.arrow(98,-190,98,-236,10,u>.45?RED:GREY); D.arrow(98,-120,98,-74,10,u<=.45?BLUE:GREY); },
  yiwai(t){ dot(-46,-130,104,'#ffffff88'); arc(-46,-130,104,0,TAU,6,INK); [[-94,-90,RED],[-10,-90,YEL],[-52,-150,WHITE]].forEach(([x,y,c])=>kid(t,x,{y:y+20,s:.42,shirt:c})); kid(t,120,{s:.62,y:-70,shirt:BLUE,b:60,bb:80+wave(t,.8,14),face:{look:-4}}); D.arrow(120,-20+wave(t,1.2,4),120,-60,8,RED); },
  daochu(t){ D.ground(GREEN,56); for(let i=0;i<19;i++) D.flower(-168+hash(i)*336,-2-hash(i+5)*50,.6+hash(i+2)*.45,['#FF9FC0',WHITE,YEL,RED][i%4],t+i); kid(t,0,{s:.88,y:-30,shirt:BLUE,a:88,b:88,face:{eyes:'happy',open:.5}}); D.sun(120,-240,22,t); },
  di(t){ D.ground(BROWN,44); box(-400,-48,800,8,0,GREEN); const c=cyc(t,3), y=c<.6?lerp(-190,-60,(c/.6)**2):-60-Math.abs(Math.sin((c-.6)*7))*18*Math.exp(-(c-.6)*2.4); D.apple(46,y,1.5); kid(t,-64,{y:-44,shirt:RED,a:82,ba:20,face:{look:4,open:.4}}); D.arrow(110,-140,110,-70,9,RED); }
 }
});
