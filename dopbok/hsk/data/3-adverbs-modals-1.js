HSK.add({
 id:'3-adverbs-modals-1',han:1,cover:'yiding',
 words:{
  yiding:{p:'yídìng',m:'certainly, must',s:'你 一定 要 来 。',en:'You must come.',order:1,
   gap:['这个 电影 很 好看 ， 你 [一定] 要 看 ！','不用 愿意 只能','This film is great, you must see it!']},
  bixu:{p:'bìxū',m:'must',s:'你 必须 早点儿 睡 。',en:'You must go to bed earlier.',order:1,
   gap:['坐 飞机 [必须] 带 护照 。','不用 愿意 好像','You must bring your passport when you fly.'],
   right:['你 不用 来 。','你 不 必须 来 。','You don’t have to come.','The negative of 必须 is 不用, never 不必须.']},
  yinggai:{p:'yīnggāi / gāi',m:'should',s:'我 该 走了 。',en:'I should go.',
   gap:['你 病 了 ， [应该] 去 医院 。','不用 愿意 好像','You’re ill, you should go to hospital.']},
  dei:{p:'děi',m:'have to (spoken)',s:'我 得~děi 走了 。',en:'I have to go.',mk:['得'],
   gap:['太晚 了 ， 我 [得~děi] 回家 了 。','不用 愿意 好像','It’s late, I have to go home.']},
  zuihao:{p:'zuìhǎo',m:'had better',s:'你 最好 带 伞 。',en:'You’d better bring an umbrella.',order:1,
   gap:['明天 很 冷 ， 你 [最好] 多 穿 一点儿 。','不用 只能 愿意','It’ll be cold tomorrow, you’d better wear more.']},
  buyong:{p:'búyòng',m:'need not',s:'不用 谢 。',en:'No need to thank me.',
   gap:['明天 是 星期天 ， [不用] 上班 。','必须 应该 一定','Tomorrow is Sunday, there’s no need to go to work.']},
  zhineng:{p:'zhǐnéng',m:'can only',s:'我 只能 等 。',en:'I can only wait.',
   gap:['没有 车 了 ， 我们 [只能] 走路 回家 。','不用 愿意 其实','There are no more buses. We can only walk home.']},
  yuanyi:{p:'yuànyì',m:'be willing',s:'你 愿意 帮 我 吗 ？',en:'Are you willing to help me?',order:1,
   gap:['他 很 热情 ， [愿意] 帮助 别人 。','必须 不用 只能','He is kind-hearted and willing to help others.']}
 },
 match:'yiding zuihao buyong zhineng yuanyi',
 story:{title:'明天的飞机',en1:'Tomorrow’s flight',s:'明天 你 要 坐 飞机 ， 所以 今天 你 应该 早点儿 睡 。 你 必须 带 护照 ， 一定 不要 忘 ！ 明天 路上 车 很多 ， 你 最好 六点 出门 。 不用 担心 早饭 ， 我 愿意 给 你 做 。 如果 没有 出租车 ， 我们 就 只能 坐 地铁 。 好了 ， 很晚 了 ， 你 得~děi 睡觉 了 ！',
  en:'You’re flying tomorrow, so you should go to bed early tonight. You must bring your passport, don’t forget it! There’ll be a lot of traffic tomorrow, so you’d better leave at six. No need to worry about breakfast, I’m happy to make it for you. If there are no taxis, we can only take the underground. All right, it’s late, you have to go to sleep!'},
 ask:{q:'明天 他 最好 几点 出门 ？',a:'六点',o:["八点", "九点"],en:'What time had he better leave tomorrow? Six o’clock.'},
 scenes:{
  yiding(t){ D.say(t,()=>{ at(0,-40,0,1+Math.abs(wave(t,.8,.08)),()=>{ box(-13,-88,26,72,8,RED); dot(0,8,14,RED); }); },{k:{a:80,ba:20,shirt:RED}}); },
  bixu(t){ D.night('#1D204466'); D.mum(t,-94,{shirt:WHITE,a:80,ba:10,face:{look:4,open:.3}}); D.clock(-10,-240,34,10,0); at(76,0,0,.78,()=>D.bed(t,0,-20)); D.zz(t,40,-90); },
  yinggai(t){ const c=cyc(t,4.5); kid(t,-60,{shirt:RED,a:c>1.4?150:60,ba:c>1.4?0:120,walk:null,face:{open:c>1.4?.4:0,look:4}}); D.clock(-60+130,-220,46,9,30); D.door(110,.7,76,160); D.arrow(10,-60,58,-60,9); },
  dei(t){ const x=lerp(-60,140,clamp((cyc(t,4.5)-1.2)/2.4)); D.door(120,1,84,180); kid(t,x,{shirt:BLUE,walk:x>-60?t*10:null,b:x>-60?100:20,bb:x>-60?40+wave(t,.5,20):0,face:{look:x>-60?-3:4}}); D.clock(-120,-214,42,11,0); },
  zuihao(t){ D.mum(t,-84,{shirt:RED,a:80,ba:20,face:{look:4,open:.25}}); D.umbrella(8,-46,1,BLUE); kid(t,100,{s:.84,shirt:WHITE,b:70,bb:30,face:{look:-4}}); D.cloud(90,-256,1,GREY); },
  buyong(t){ kid(t,-74,{shirt:RED,a:84,ba:66+wave(t,.6,16),b:16,face:{look:4,eyes:'happy'}}); D.gift(76,-14,.9,BLUE); D.no(116,-110,1.4); },
  zhineng(t){ line([[104,0],[104,-190]],7,INK); box(74,-216,60,52,6,BLUE); D.wheels(104,-172,.36); D.clock(-110,-224,38,8,(t*30)%60); kid(t,10,{shirt:RED,b:50,bb:-90,a:50,ba:-90,face:{look:4,eyes:t%4<2?'tired':undefined,mouth:'flat'}}); },
  yuanyi(t){ kid(t,-76,{shirt:RED,a:86,ba:0,face:{look:4,eyes:'happy'}}); kid(t,84,{shirt:BLUE,b:70,bb:30,face:{look:-4,open:.2}}); D.boxp(84,-86,.86); heart(-4,-186+wave(t,1.6,6),1.2,RED); }
 }
});
