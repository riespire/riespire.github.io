HSK.add({
 id:'3-time-holidays-1',cover:'chunxia',
 words:{
  chunxia:{p:'chūntiān / xiàtiān / qiūtiān / dōngtiān',m:'spring / summer / autumn / winter',s:'我 最 喜欢 秋天 。',en:'I like autumn best.',
   gap:['[冬天] 很 冷 ， 常常 下雪 。','夏天 春天 秋天','Winter is cold and it often snows.']},
  jijie:{p:'sìjì / jì / jìjié',m:'four seasons / season',s:'你 最 喜欢 哪个 季节 ？',en:'Which season do you like best?',
   gap:['一 年 有 四个 [季节] 。','春天 周末 后天','There are four seasons in a year.']},
  qiantian:{p:'qiántiān / hòutiān',m:'the day before yesterday / the day after tomorrow',s:'我 后天 去 北京 。',en:'I’m going to Beijing the day after tomorrow.',order:1,alt:['后天 我 去 北京'],
   gap:['今天 是 星期一 ， [前天] 是 星期六 。','后天 后年 最近','Today is Monday. The day before yesterday was Saturday.']},
  qiannian:{p:'qiánnián / hòunián',m:'the year before last / the year after next',s:'我 前年 来过 这里 。',en:'I came here the year before last.',order:1,alt:['前年 我 来过 这里'],
   gap:['我 [前年] 来过 这里 ， 已经 两年 了 。','后年 后天 周末','I came here the year before last. It’s already been two years.']},
  zhoumo:{p:'zhōumò',m:'weekend',s:'周末 你 有 什么 打算 ？',en:'What are your plans for the weekend?',order:1,alt:['你 周末 有 什么 打算'],
   gap:['我们 [周末] 不 上班 ， 星期一 再 去 公司 。','后来 后年 前年','We don’t work at weekends. We go to the office again on Monday.']},
  zuijin:{p:'zuìjìn',m:'recently',s:'你 最近 怎么样 ？',en:'How have you been lately?',
   gap:['我 [最近] 很 忙 ， 每天 工作 到 十点 。','后来 后年 后天','I’ve been very busy lately, working until ten every day.']},
  yiqian:{p:'yǐqián / yǐhòu',m:'before / after, later',s:'以前 我 不 喜欢 运动 。',en:'I didn’t use to like sport.',order:1,alt:['我 以前 不 喜欢 运动'],
   gap:['吃饭 [以前] 要 洗手 。','后来 最近 周末','Wash your hands before eating.']},
  houlai:{p:'hòulái',m:'afterwards (past only)',s:'后来 我们 成了 好 朋友 。',en:'Later we became good friends.',order:1,alt:['我们 后来 成了 好 朋友'],
   gap:['以前 他 住 在 北京 ， [后来] 去了 上海 。','后天 以前 后年','He used to live in Beijing. Later he went to Shanghai.'],
   right:['以后 我 想 当 老师 。','后来 我 想 当 老师 。','In the future I want to be a teacher.','后来 is only for the past. For the future, use 以后.']}
 },
 match:'jijie zhoumo zuijin yiqian houlai',
 story:{title:'我最喜欢的季节',en1:'My favourite season',s:'一 年 有 四个 季节 ， 我 最 喜欢 秋天 。 以前 我 住 在 北方 ， 冬天 特别 冷 。 前年 ， 我 来到 了 南方 。 后来 我 发现 ， 这里 的 冬天 不 下雪 ！ 最近 天气 很 好 ， 不 冷 也 不 热 。 周末 我 打算 和 朋友 去 公园 。 听说 后天 会 下雨 ， 所以 我们 明天 就 去 。',
  en:'There are four seasons in a year, and I like autumn best. I used to live in the north, where winters are very cold. The year before last I came to the south. Later I found that it doesn’t snow here in winter! The weather has been nice lately, neither cold nor hot. At the weekend I plan to go to the park with friends. I hear it will rain the day after tomorrow, so we’re going tomorrow.'},
 ask:{q:'他 最 喜欢 哪个 季节 ？',a:'秋天',o:["夏天", "冬天"],en:'Which season does he like best? Autumn.'},
 scenes:{
  chunxia(t){ const k=Math.floor(cyc(t,6)/1.5); [['#CFF3D8',0],['#FFE9A0',1],['#FFD0A0',2],['#E3ECFF',3]].forEach(([c,i])=>{ const x=-166+(i%2)*170,y=-282+Math.floor(i/2)*140; box(x,y,162,132,12,c); if(i===k){ g.strokeStyle=RED; g.lineWidth=7; g.beginPath(); g.roundRect(x,y,162,132,12); g.stroke(); } at(x+81,y+124,0,.92,()=>{ D.tree(0,0,1,['#FF9FC0',GREEN,'#E8731C','#C9D3EA'][i]); if(i===1) D.sun(52,-98,12,t); if(i>1) for(let j=0;j<6;j++){ const p=(t*.25+hash(j+i))%1; dot(-60+j*24,-110+p*108,i===2?5:4,i===2?'#E8731C':WHITE); } }); }); },
  jijie(t){ at(0,-142,t*22,1,()=>{ ['#FF9FC0','#2BC46D','#FF8A1F','#E3ECFF'].forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(0,0); g.arc(0,0,122,i*TAU/4,(i+1)*TAU/4); g.fill(); }); [()=>D.flower(0,24,.7,WHITE),()=>D.sun(0,0,14,0),()=>fill('M0 24C-26 4-18-22 0-30C18-22 26 4 0 24z','#B5402A'),()=>{ for(let i=0;i<3;i++) at(0,0,i*60,1,()=>line([[-22,0],[22,0]],5,BLUE)); }].forEach((f,i)=>{ const a=(i+.5)*TAU/4; at(Math.cos(a)*74,Math.sin(a)*74,-t*22,1,f); }); }); dot(0,-142,12,INK); },
  qiantian(t){ const d=[4,5,6,7,8]; d.forEach((n,i)=>{ const on=i===0||i===4; at(-140+i*70,-90+(on?-Math.abs(wave(t,1.6,8,i*.1)):0),0,.72,()=>D.cal(0,0,1,String(n),on?RED:i===2?BLUE:GREY)); }); D.arrow(-20,-190,-136,-176,8,RED); D.arrow(20,-190,136,-176,8,RED); kid(t,0,{s:.36,y:-160,shirt:BLUE,face:{look:wave(t,2,6)}}); },
  qiannian(t){ ['−2','−1','0','+1','+2'].forEach((n,i)=>{ const x=-140+i*70,on=i===0||i===4; box(x-29,-124,58,58,8,on?RED:i===2?BLUE:WHITE); txt(n,x,-86,26,on||i===2?WHITE:INK); }); line([[-170,-46],[166,-46]],6,INK); D.arrow(150,-46,174,-46,6); g.strokeStyle=INK; g.lineWidth=7; [[-1],[1]].forEach(([d])=>{ g.beginPath(); g.moveTo(d*8,-140); g.quadraticCurveTo(d*70,-216-wave(t,1.6,8),d*136,-142); g.stroke(); D.arrow(d*126,-158,d*138,-136,7,INK); }); },
  zhoumo(t){ ['M','T','W','T','F'].forEach((d,i)=>{ box(-170+i*44,-262,38,52,6,'#ffffff77'); txt(d,-151+i*44,-226,22,'#6A6B80'); }); ['S','S'].forEach((d,i)=>{ const y=-Math.abs(wave(t,1.2,6,i*.2)); box(56+i*58,-268+y,52,66,8,RED); txt(d,82+i*58,-222+y,34,WHITE); }); D.sofa(0,220); kid(t,-10,{s:.82,y:-28,sit:1,shirt:BLUE,a:88,ba:80,b:88,bb:80,face:{eyes:'happy'}}); },
  zuijin(t){ D.cal(-70,-60,1.5,'…',RED); const k=Math.floor(cyc(t,3)/1); for(let i=0;i<3;i++) box(40+i*42,-150,34,60,6,i<=k?BLUE:WHITE); D.arrow(168,-60,30,-60,8,RED); txt('?',94,-190,46); },
  yiqian(t){ line([[-170,-60],[170,-60]],8,INK); D.arrow(150,-60,178,-60,8); dot(0,-60,17,RED); D.mum(t,-104,{s:.5,y:-70,shirt:WHITE,face:{long:0}}); kid(t,104,{s:.84,y:-70,shirt:BLUE}); const k=t%3<1.5; D.arrow(-24,-30,-90,-30,k?11:6,k?RED:INK); D.arrow(24,-30,90,-30,k?6:11,k?INK:RED); },
  houlai(t){ const c=cyc(t,5), b=c>2.4; [[-1,RED],[1,BLUE]].forEach(([d,col])=>kid(t,d*(b?52:112),{s:.94,shirt:col,a:b?(d<0?66:20):50,ba:b?20:-90,b:b?(d>0?66:20):50,bb:b?20:-90,face:{eyes:b?'happy':'open',mouth:b?'smile':'flat',look:b?-d*3:d*5}})); if(b) heart(0,-218,1.2,RED); else D.arrow(-20,-240,26,-240,8); }
 }
});
