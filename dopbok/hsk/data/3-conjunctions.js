HSK.add({
 id:'3-conjunctions',han:1,cover:'ruguo',
 words:{
  keshi:{p:'kě / kěshì',m:'but',s:'我 想 去 ， 可是 没 时间 。',en:'I want to go, but I have no time.',
   gap:['这 件 衣服 很 好看 ， [可是] 太 贵 了 。','或者 如果 比如','These clothes look great, but they’re too expensive.']},
  huozhe:{p:'huò / huòzhě',m:'or (in statements)',s:'你 可以 喝 茶 或者 咖啡 。',en:'You can drink tea or coffee.',order:1,
   gap:['我们 星期六 [或者] 星期天 去 都 可以 。','可是 而且 比如','We can go on Saturday or Sunday, either is fine.'],
   right:['你 喝 茶 还是 咖啡 ？','你 喝 茶 或者 咖啡 ？','Do you want tea or coffee?','When you ask someone to choose, “or” is 还是. 或者 is for statements.']},
  biru:{p:'bǐrú',m:'for example',s:'我 喜欢 水果 ， 比如 苹果 。',en:'I like fruit, for example apples.',
   gap:['他 会 很多 运动 ， [比如] 跑步 和 游泳 。','如果 可是 只要','He can do many sports, for example running and swimming.']},
  ruguo:{p:'rúguǒ',m:'if',s:'如果 下雨 ， 我们 就 不 去 。',en:'If it rains, we won’t go.',
   gap:['[如果] 你 累 了 ， 就 休息 一下 。','不但 或者 比如','If you’re tired, take a rest.']},
  budan:{p:'búdàn…érqiě',m:'not only… but also',s:'他 不但 聪明 ， 而且 努力 。',en:'He is not only clever but also hard-working.',
   gap:['这个 菜 [不但] 好吃 ， 而且 便宜 。','如果 只有 可是','This dish is not only tasty but also cheap.'],
   right:['她 不但 会 唱歌 ， 而且 会 跳舞 。','她 不但 会 唱歌 ， 可是 会 跳舞 。','She can not only sing but also dance.','不但 pairs with 而且, not with 可是.']},
  yue:{p:'yuè…yuè',m:'the more… the more',mk:['越来越'],s:'雨 越 下 越 大 。',en:'The rain is getting heavier and heavier.',order:1,
   gap:['他 越 跑 [越] 快 。','更 很 只','He runs faster and faster.'],
   right:['天气 越来越 冷 了 。','天气 越来越 很 冷 了 。','It’s getting colder and colder.','越 already means “more”, so there is no 很 after it.']},
  zhiyao:{p:'zhǐyào…jiù',m:'as long as',s:'只要 努力 ， 就 能 学好 。',en:'As long as you work hard, you can learn it well.',
   gap:['[只要] 你 来 ， 我 就 高兴 。','只有 不但 可是','As long as you come, I’m happy.'],
   right:['只要 努力 ， 就 能 学好 。','只要 努力 ， 才 能 学好 。','As long as you work hard, you can learn it well.','只要 pairs with 就. 只有 pairs with 才.']},
  zhiyou:{p:'zhǐyǒu…cái',m:'only if',s:'只有 多 练 ， 才 能 说好 。',en:'Only by practising a lot can you speak well.',
   gap:['[只有] 好好 复习 ， 才 能 考好 。','只要 如果 可是','Only if you review properly can you do well in the exam.']}
 },
 match:'keshi huozhe biru ruguo budan',
 story:{title:'这个周末',en1:'This weekend',s:'这个 周末 你 有 时间 吗 ？ 如果 天气 好 ， 我们 就 去 公园 吧 。 公园 里 不但 有 山 ， 而且 有 水 。 我们 可以 做 很多 事 ， 比如 跑步 、 拍照 或者 吃 东西 。 可是 ， 我 的 朋友 说 ， 星期天 会 下雨 ， 而且 雨 会 越 下 越 大 。 没关系 ， 只要 带 伞 ， 就 可以 去 ！ 只有 和 朋友 一起 玩儿 ， 周末 才 有意思 。',
  en:'Do you have time this weekend? If the weather is good, let’s go to the park. The park has not only hills but also water. We can do lots of things, for example run, take photos or eat something. But my friend says it will rain on Sunday, and the rain will get heavier and heavier. Never mind: as long as we bring an umbrella, we can go! A weekend is only fun if you spend it with friends.'},
 ask:{q:'星期天 天气 怎么样 ？',a:'会 下雨',o:['很 热','会 下雪'],en:'How will the weather be on Sunday? It will rain.'},
 scenes:{
  keshi(t){ const c=cyc(t,6), n=c>2.4; kid(t,-62,{shirt:RED,a:n?30:120,ba:n?0:40,b:16,face:{look:4,mouth:n?'sad':'smile',eyes:n?undefined:'happy'}}); D.bubble(74,-162,180,112,-1,WHITE,1); if(!n){ D.sun(50,-222,17,t); fill('M-2-172Q50-196 90-176T156-174V-172H0z',BLUE); D.umbrella(118,-172,.46); } else { D.clock(74,-218,45,(8+c*2)%12,(c*130)%60); D.no(134,-184,.95); } },
  huozhe(t){ const l=wave(t,3.2,7); D.table(0,320,74); D.cup(-108,-74,1.35,WHITE,'#7FB45A'); D.steam(-108,-126,t); D.cup(108,-74,1.35,RED,BROWN); D.steam(108,-126,t+.4); g.save(); g.beginPath(); g.rect(-180,-300,360,226); g.clip(); kid(t,0,{y:28,s:1,shirt:BLUE,a:l>0?64:14,b:l<0?64:14,ba:20,bb:20,face:{look:l}}); g.restore(); },
  biru(t){ kid(t,-96,{shirt:GREEN,a:74,ba:36,face:{look:4,open:.3+.2*Math.sin(t*7)}}); D.bubble(64,-96,196,160); const i=Math.floor(cyc(t,4.5)/1.5), u=pop(cyc(t,1.5),0); [[14,-196],[64,-196],[114,-196]].forEach(([x],k)=>dot(x,-228,7,k===i?RED:GREY)); at(64,-112,0,Math.max(.01,u)*1.15,()=>[()=>D.apple(0,-8,1.5),()=>D.banana(0,-8,1.05),()=>D.melon(0,-6,.92)][i]()); },
  ruguo(t){ const c=cyc(t,6), r=c>2; kid(t,-78,{shirt:BLUE,a:36,ba:112,face:{look:5,mouth:r?'sad':'smile'}}); D.bubble(72,-120,192,140,-1,WHITE,1); if(!r) D.sun(72,-196,26,t); else { D.cloud(62,-216,.86,GREY); D.rain(t,24,118,-196,-140,10); fade(seg(c,2.8,.4),()=>D.no(142,-146,1.1)); } },
  budan(t){ D.table(0,300,74); D.stack(-108,-74,5,.95); g.save(); g.beginPath(); g.rect(-180,-300,360,226); g.clip(); kid(t,0,{y:34,shirt:RED,a:44,ba:-80+wave(t,.4,10),b:40,bb:-76,face:{look:2,mouth:'smile'}}); g.restore(); D.open(4,-66,.62); at(-108,-172,0,pop(t,.4)+.01,()=>D.bulb(0,0,1.15)); fade(seg(t,1,.4),()=>cross(108,-236,30,INK)); at(108,-84,0,pop(t,1.3)+.01,()=>{ D.pencil(-16,0,-14,.95); D.sheet(22,2,54,74,6,3); }); },
  yue(t){ const c=cyc(t,7), u=clamp(c/5.5); D.cloud(-40,-262,lerp(.7,1.5,u),mixc('#FFFFFF','#8A8FA8',u)); D.cloud(70,-256,lerp(.5,1.4,u),mixc('#FFFFFF','#8A8FA8',u)); D.rain(t,-170,170,-244,-8,Math.round(lerp(4,64,u)),BLUE,lerp(8,24,u)); kid(t,-16,{s:.86,a:62,ba:84,shirt:RED,face:{mouth:u>.6?'sad':'flat',look:2}}); const [x,y]=H(-16,.86); D.umbrella(x+2,y+10,1.2,YEL); fade(u,()=>dot(0,0,150*u,'#8AD4FF',9*u)); },
  zhiyao(t){ const c=cyc(t,5.5), u=seg(c,1.9,.5,out); D.table(-66,170,70); g.save(); g.beginPath(); g.rect(-190,-300,380,230); g.clip(); kid(t,-74,{y:32,s:.94,shirt:BLUE,a:42,ba:-78+wave(t,.35,12),b:38,bb:-76,face:{look:2,eyes:u>.8?'happy':undefined}}); g.restore(); D.open(-62,-62,.6); D.arrow(18,-120,18+34*seg(c,1.5,.4),-120); at(112,-40,wave(t,3,2),Math.max(.01,u),()=>{ D.sheet(0,0,104,132,0,0); txt('100',0,-62,46,RED); line([[-34,-44],[34,-44]],4,RED); line([[-34,-35],[34,-35]],4,RED); }); },
  zhiyou(t){ const c=cyc(t,6), k=c<1.8?0:1, u=seg(c,2.7,.5); [[-1,GREY],[1,YEL]].forEach(([d,col],i)=>{ const go=k===i, x=lerp(d*128,d*46,go?seg(c,i?1.9:.3,.7)-(!i?seg(c,1.3,.4):0):0); at(x,-64,0,1,()=>{ dot(0,0,17,col); dot(0,0,7,BG||'#0000'); box(d>0?-52:14,-5,40,10,2,col); [0,1].forEach(q=>box(d>0?-50+q*12:42-q*12+(i?0:0),2,7,i?14:9,1,col)); }); }); at(0,-190-u*24,0,1,()=>{ arc(0,0,38,Math.PI,TAU,14,GREY); line([[-38,0],[-38,60]],14,GREY); line([[38,0],[38,u>.05?18:40]],14,GREY); }); box(-58,-166,116,96,12,u>.6?GREEN:RED); dot(0,-124,12,INK); box(-5,-124,10,28,3,INK); if(blip(c,1.05,1.8)) D.no(0,-240,1.1); fade(u,()=>D.tick(0,-262,1.2)); }
 }
});
