HSK.add({
 id:'3-pronouns',han:1,cover:'biede',
 words:{
  biede:{p:'biéde',m:'other',s:'还 要 别的 吗 ？',en:'Anything else?',order:1,
   gap:['这 件 太 小 了 ， 有 [别的] 吗 ？','别人 一共 咱们','This one is too small. Do you have any others?']},
  bieren:{p:'biérén',m:'other people',s:'别 听 别人 的 。',en:'Don’t listen to others.',order:1,
   gap:['这是 [别人] 的 书 ， 不 是 我 的 。','别的 半天 一共','This is someone else’s book, not mine.']},
  qita:{p:'qítā',m:'other, the rest',s:'其他 人 都 走了 。',en:'Everyone else has left.',order:1,
   gap:['只有 我 去了 ， [其他] 人 都 在 家 。','一共 怎样 半天','Only I went. Everyone else stayed at home.']},
  zanmen:{p:'zánmen',m:'we (including the listener)',s:'咱们 走 吧 。',en:'Let’s go.',
   gap:['快 来 ， [咱们] 一起 吃饭 吧 ！','别人 一共 怎样','Come quickly, let’s eat together!']},
  zenyang:{p:'zěnyàng',m:'how; what kind',s:'怎样 学好 中文 ？',en:'How do you learn Chinese well?',
   gap:['你 知道 [怎样] 去 火车站 吗 ？','一共 咱们 好多','Do you know how to get to the railway station?']},
  zenmeban:{p:'zěnmebàn',m:'what to do',s:'怎么办 ？',en:'What should we do?',
   gap:['我 的 钱包 丢 了 ， [怎么办] ？','怎样 一共 好多','I’ve lost my wallet. What should I do?']},
  yigong:{p:'yígòng',m:'altogether',s:'一共 多少 钱 ？',en:'How much altogether?',
   gap:['三 个 苹果 ， 两 个 香蕉 ， [一共] 五 个 水果 。','别的 怎样 咱们','Three apples and two bananas: five pieces of fruit altogether.']},
  haoduo:{p:'hǎoduō',m:'a lot of',s:'公园 里 有 好多 人 。',en:'There are lots of people in the park.',order:1,
   gap:['他 有 [好多] 书 ， 家里 都 放不下 了 。','一共 怎样 咱们','He has so many books that they don’t fit in his home any more.']},
  bantian:{p:'bàntiān',m:'half a day; a long time',s:'我 等 了 半天 。',en:'I waited ages.',order:1,
   gap:['我 找 了 [半天] ， 还是 没找到 。','别人 咱们 一共','I searched for ages and still couldn’t find it.']}
 },
 match:'bieren zanmen zenmeban yigong haoduo',
 story:{title:'钥匙在哪儿？',en1:'Where are the keys?',s:'今天 咱们 班 去 公园 ， 一共 二十 个 人 。 我 准备 了 好多 吃的 ， 可是 出门 的时候 ， 钥匙 不见 了 ！ 我 找 了 半天 ， 也 没找到 。 怎么办 ？ 我 给 朋友 打电话 ， 问 怎样 去 公园 最 快 。 他 说 ： 别人 都 到了 ， 你 在 哪儿 ？ 我 打开 书包 ， 里面 有 两 个 苹果 ， 还 有 别的 东西 ： 我 的 钥匙 ！ 其他 同学 都 笑 了 。',
  en:'Today our class is going to the park, twenty people altogether. I had prepared lots of food, but when I was leaving, my keys were gone! I searched for ages and couldn’t find them. What should I do? I called a friend to ask for the quickest way to the park. He said: everyone else is here, where are you? I opened my school bag. Inside were two apples and something else: my keys! The other classmates all laughed.'},
 ask:{q:'钥匙 在 哪儿 ？',a:'在 书包 里',o:["在 公园 里", "在 门 上"],en:'Where were the keys? In the school bag.'},
 scenes:{
  biede(t){ const k=Math.floor(cyc(t,3.6)/1.2); [[-110,RED],[0,BLUE],[110,GREEN]].forEach(([x,c],i)=>at(x,i===k?-92:-80,0,i===k?.92:.74,()=>D.shirt(0,0,1,c))); line([[-170,-226],[170,-226]],7,INK); [-110,0,110].forEach(x=>line([[x,-226],[x,-204]],5,INK)); txt('?',0,-22,52); },
  bieren(t){ kid(t,-94,{shirt:RED,a:20,ba:0,face:{look:4,mouth:'flat'}}); [[60,WHITE],[128,BLUE]].forEach(([x,c],i)=>kid(t,x,{s:.86,shirt:c,b:60,bb:60,face:{look:i?-3:4,open:.3*Math.max(0,Math.sin(t*6+i*2))}})); line([[-20,-10],[-20,-220]],5,INK); },
  qita(t){ kid(t,-96,{shirt:RED,face:{look:4,mouth:'sad'}}); [0,1,2].forEach(i=>{ const x=60+i*50+clamp(cyc(t,5)/4)*90; kid(t,x,{s:.72,shirt:WHITE,walk:t*8+i,face:{look:4}}); }); },
  zanmen(t){ kid(t,-60,{shirt:RED,a:70,ba:0,b:96,bb:-190,walk:t*6,face:{look:3,eyes:'happy'}}); kid(t,64,{shirt:BLUE,b:70,bb:0,walk:t*6+1,face:{look:-3,eyes:'happy'}}); heart(2,-212,1,RED); },
  zenyang(t){ D.say(t,()=>{ line([[-70,-20],[-70,-70],[0,-70],[0,-116],[70,-116]],12,GREY); txt('?',34,-36,60,RED); dot(-70,-20,9,INK); },{think:1}); },
  zenmeban(t){ kid(t,0,{shirt:RED,a:132,ba:118,b:132,bb:118,face:{mouth:'sad',open:.35,eyes:'tired'}}); [[-112,-200,0],[112,-216,.4],[-96,-90,.7],[112,-100,.2]].forEach(([x,y,p])=>at(x,y,wave(t,1.6,14,p),1,()=>txt('?',0,16,54,INK))); D.drops(t,0,-190,52); },
  yigong(t){ [[-120,()=>D.apple(0,0,1.1)],[-50,()=>D.banana(0,0,.6)],[24,()=>D.cup(0,0,.8)]].forEach(([x,f],i)=>{ at(x,-150,0,1,f); if(i<2) txt('+',x+36,-154,30); }); line([[-160,-126],[160,-126]],6,INK); txt('¥ 28',60,-62,lerp(50,60,Math.abs(wave(t,1.6,1))),RED); txt('=',-60,-66,44); txt('?',118,-154,40); },
  haoduo(t){ for(let r=0;r<3;r++) for(let i=0;i<7;i++) kid(t,-156+i*52+(r%2)*22,{s:.44,y:-120+r*52,shirt:[RED,BLUE,WHITE,YEL,GREEN][(i*2+r)%5],a:(i+r)%4?14:150,face:{long:(i+r)%3?0:.34}}); },
  bantian(t){ D.clock(76,-196,66,(t*1.2)%12,(t*70)%60); box(-150,-46,150,14,4,WOOD); [-140,-14].forEach(x=>box(x-4,-34,9,34,2,WOOD)); kid(t,-84,{s:.94,y:-14,sit:1,shirt:RED,a:50,ba:-96,b:40,bb:-90,face:{eyes:'tired',mouth:'flat'}}); }
 }
});
