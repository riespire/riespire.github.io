HSK.add({
 id:'3-adverbs-degree',han:1,cover:'geng',
 words:{
  geng:{p:'gèng',m:'even more',s:'今天 更 冷 。',en:'Today is even colder.',
   gap:['昨天 三十度 ， 今天 三十五度 ， 今天 [更] 热 。','几乎 极了 差不多','Yesterday it was 30 degrees, today it’s 35. Today is even hotter.'],
   right:['今天 比 昨天 更 冷 。','今天 比 昨天 很 冷 。','Today is even colder than yesterday.','With 比 you can say 更, but never 很.']},
  ji:{p:'jí',m:'extremely',mk:['极了'],s:'好 极了 ！',en:'Excellent!',
   gap:['这个 电影 好看 [极了] ！','更 挺 比较','This film is extremely good!'],
   right:['好吃 极了 ！','极了 好吃 ！','Extremely tasty!','极了 comes after the adjective.']},
  ting:{p:'tǐng',m:'quite',s:'这个 挺 好 的 。',en:'This one is quite good.',order:1,
   gap:['这 件 衣服 [挺] 好看 的 。','极了 几乎 差不多','These clothes look quite nice.']},
  tebie:{p:'tèbié',m:'especially; special',s:'我 特别 喜欢 猫 。',en:'I especially like cats.',order:1,
   gap:['我 [特别] 喜欢 吃 西瓜 ， 每天 都 吃 。','几乎 差不多 极了','I especially like watermelon. I eat it every day.']},
  bijiao:{p:'bǐjiào',m:'fairly, relatively; to compare',s:'今天 比较 忙 。',en:'Today is fairly busy.',order:1,
   gap:['我 家 离 学校 [比较] 远 ， 要 坐 车 去 。','极了 几乎 差不多','My home is fairly far from school, so I have to go by bus.']},
  jihu:{p:'jīhū',m:'almost',s:'我 几乎 忘 了 。',en:'I almost forgot.',order:1,
   gap:['他 [几乎] 每天 都 运动 ， 只有 星期天 休息 。','极了 挺 更','He exercises almost every day and only rests on Sundays.']},
  chabuduo:{p:'chàbuduō',m:'about the same; almost',s:'我们 差不多 高 。',en:'We’re about the same height.',
   gap:['哥哥 一米七八 ， 我 一米七九 ， 我们 [差不多] 高 。','更 极了 几乎','My brother is 1.78 m and I’m 1.79 m. We’re about the same height.'],
   right:['我 和 哥哥 差不多 高 。','我 比 哥哥 差不多 高 。','My older brother and I are about the same height.','差不多 goes with 和, not 比: A 和 B 差不多.']}
 },
 match:'geng ji tebie jihu chabuduo',
 story:{title:'我的猫',en1:'My cat',s:'我 有 一 只 猫 ， 我 特别 喜欢 它 。 它 三 岁 ， 和 我 弟弟 差不多 大 。 它 挺 胖 的 ， 因为 它 几乎 每天 都 在 吃 东西 。 平时 我 比较 忙 ， 晚上 才 能 和 它 玩儿 。 今天 我 给 它 买了 鱼 ， 它 高兴 极了 ！ 吃完 以后 ， 它 更 胖 了 。',
  en:'I have a cat and I especially like it. It is three, about the same age as my little brother. It’s quite fat, because it is eating almost every day. I’m usually fairly busy and can only play with it in the evening. Today I bought it a fish, and it was extremely happy! After eating, it was even fatter.'},
 ask:{q:'猫 为什么 胖 ？',a:'它 几乎 每天 都 在 吃 东西',o:['它 不 喜欢 玩儿','它 三 岁 了'],en:'Why is the cat fat? Because it is eating almost every day.'},
 scenes:{
  geng(t){ const u=seg(t,.4,1.3), th=(x,l,n)=>{ box(x-17,-226,34,176,17,WHITE); dot(x,-40,25,RED); box(x-7,-44-l,14,l,7,RED); txt(n,x,-242,30); }; th(-112,96,'8°'); fade(seg(t,.3,.5),()=>{ D.arrow(-76,-140,-30-10+30*u-20,-140); }); kid(t,18+wave(t,.13,1.6),{s:.86,a:20,ba:-70,b:20,bb:-70,shirt:BLUE,pants:INK,face:{mouth:'flat',nose:1,eyes:u>.8?'tired':undefined}}); th(122,lerp(96,18,u),u>.7?'−5°':'8°'); for(let i=0;i<14;i++){ const p=(t*(.2+hash(i)*.1)+hash(i+7))%1; fade(u,()=>dot(-20+hash(i+2)*190,-290+p*290,3.5,WHITE)); } },
  ji(t){ D.stars(t,-250,5); const j=t>1.2?Math.abs(Math.sin(t*4)):0; kid(t,0,{s:.98,y:-j*22,a:152,b:152,shirt:RED,face:{eyes:'happy',open:.6}}); for(let i=0;i<12;i++){ const p=(t*.4+hash(i))%1; fade(t>1.2?1-p:0,()=>box((hash(i+4)*2-1)*165,-270+p*250,9,9,2,[RED,BLUE,GREEN,WHITE][i%4])); } },
  ting(t){ D.stars(t,-250,3); kid(t,0,{a:52,ba:96+wave(t,1.8,6),shirt:GREEN,face:{look:2}}); const [x,y]=H(0); box(x-6,y-26,11,24,5,SKIN); box(x-10,y-8,24,19,7,SKIN); },
  tebie(t){ kid(t,-56,{shirt:BLUE,a:62,ba:-24,face:{eyes:'happy',look:3}}); D.cat(66,0,1.18,t); [0,.33,.66].forEach((q,i)=>{ const p=(t*.45+q)%1; fade(Math.sin(p*Math.PI),()=>heart(-10+i*34,-150-p*90,.85,RED)); }); },
  bijiao(t){ D.table(0,310,74); D.stack(-104,-74,7,1.05); D.stack(104,-74,4,1.05); g.save(); g.beginPath(); g.rect(-180,-300,360,226); g.clip(); kid(t,0,{y:32,shirt:WHITE,a:40,ba:-70+wave(t,.5,12),b:40,bb:-70,face:{look:wave(t,2,5),mouth:'flat'}}); g.restore(); D.sheet(0,-60,60,30,0,1); },
  jihu(t){ const c=cyc(t,5.5), go=soft(c/1.5), b=soft((c-2.6)/1.1), x=lerp(-40,118,go)-lerp(0,146,b); D.table(-128,100,72); D.umbrella(-128,-70,.62); kid(t,x,{s:.98,walk:(c<1.5||blip(c,2.6,3.7))?c*8:null,a:blip(c,1.6,2.7)?120:20,ba:blip(c,1.6,2.7)?60:0,b:c>3.7?100:16,face:{open:blip(c,1.6,2.6)?.7:0,look:c>1.6?-5:3}}); if(blip(c,1.6,2.8)) at(x,-236,0,pop(c,1.6),()=>{ box(-6,-40,12,34,5,RED); dot(0,4,7,RED); }); },
  chabuduo(t){ kid(t,-66,{leg:62,shirt:RED,face:{look:3}}); kid(t,66,{leg:58,shirt:BLUE,face:{look:-3}}); const u=seg(t,.4,.8,out); line([[-66-55*u,-212],[-66+55*u,-212]],5,INK); line([[66-55*u,-208],[66+55*u,-208]],5,INK); fade(seg(t,1.2,.4),()=>txt('≈',0,-222,54)); }
 }
});
