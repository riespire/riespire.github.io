HSK.add({
 id:'3-society-change-2',cover:'bian1',
 words:{
  bian1:{p:'biàn / biànchéng / biànhuà',m:'change / become / change (noun)',s:'这几年 这里 变化 很 大 。',en:'This place has changed a lot in recent years.',
   gap:['秋天 ， 树叶 [变] 红了 。','参加 影响 发生','In autumn the leaves turn red.']},
  fazhan:{p:'fāzhǎn',m:'develop',s:'这个 城市 发展 得 很 快 。',en:'This city is developing very fast.',order:1,
   gap:['这几年 ， 我们 公司 [发展] 得 很 快 。','参加 关注 重要','Our company has developed fast in recent years.']},
  fasheng:{p:'fāshēng',m:'happen',s:'发生 了 什么 事 ？',en:'What happened?',order:1,
   gap:['昨天 这里 [发生] 了 一 件 大 事 。','变成 重要 结束','Something big happened here yesterday.']},
  yingxiang:{p:'yǐngxiǎng',m:'influence',s:'天气 影响 了 我们 的 计划 。',en:'The weather affected our plans.',order:1,
   gap:['别 说话 ， 会 [影响] 别人 学习 。','参加 发生 结束','Don’t talk, it will disturb people who are studying.']},
  zhongyao:{p:'zhòngyào / zhǔyào',m:'important / main',s:'健康 最 重要 。',en:'Health is the most important thing.',
   gap:['这个 会议 很 [重要] ， 别 迟到 。','变化 参加 结束','This meeting is important, don’t be late.']},
  canjia:{p:'cānjiā',m:'take part in',s:'我 想 参加 这次 比赛 。',en:'I want to take part in this competition.',order:1,
   gap:['明天 的 运动会 ， 你 [参加] 吗 ？','发生 影响 变化','Are you taking part in tomorrow’s sports day?']},
  guanzhu:{p:'guānzhù',m:'follow, pay attention to',s:'很多 人 关注 这个 新闻 。',en:'Many people are following this news.',order:1,
   gap:['很多 人 [关注] 这次 比赛 。','发生 变成 重要','Many people are following this match.']},
  jieshu:{p:'jiéshù',m:'end, finish',s:'会议 结束 了 。',en:'The meeting is over.',
   gap:['电影 十点 [结束] ， 我们 十点半 就 能 到 家 。','参加 关注 影响','The film ends at ten, so we can be home by half past.']}
 },
 match:'bian1 fazhan yingxiang canjia jieshu',
 story:{title:'十年以前',en1:'Ten years ago',s:'十年 以前 ， 这里 是 一个 小 村子 。 后来 城市 发展 得 很 快 ， 村子 变成了 一个 很 大 的 小区 。 这个 变化 影响 了 很多 人 的 生活 。 昨天 ， 小区 里 发生 了 一 件 重要 的 事 ： 图书馆 开门 了 ！ 很多 人 参加 了 晚会 ， 电视台 也 很 关注 。 晚会 结束 以后 ， 爷爷 说 ： 以前 ， 这里 是 我 家 的 菜地 ！',
  en:'Ten years ago this was a small village. Then the city developed fast, and the village became a big residential compound. This change affected many people’s lives. Yesterday something important happened in the compound: the library opened! Many people came to the party, and the TV station followed it too. When the party ended, Grandpa said: this used to be my vegetable garden!'},
 ask:{q:'以前 这里 是 什么 ？',a:'一个 小 村子',o:["一个 图书馆", "一个 公园"],en:'What was here before? A small village.'},
 scenes:{
  bian1(t){ const u=soft((cyc(t,6)-.8)/1.4)-soft((cyc(t,6)-5)/.8); D.arrow(-24,-60,28,-60,9); fill('M-96-26C-150-70-138-140-96-196C-54-140-42-70-96-26z',GREEN); line([[-96,-20],[-96,-160]],4,'#0B6B45'); at(100,0,0,1,()=>{ fill('M0-26C-54-70-42-140 0-196C42-140 54-70 0-26z',mixc(GREEN,RED,u)); line([[0,-20],[0,-160]],4,mixc('#0B6B45','#8E1F22',u)); }); },
  fazhan(t){ const u=clamp(cyc(t,6)/3.4); [[-130,60],[-72,110],[-10,170],[54,210],[120,250]].forEach(([x,h],i)=>{ const q=clamp(u*5-i*.8); D.block(x,-16,52,Math.max(24,h*soft(q)),i%2?PALE:WHITE,.5); }); D.ground(GREY,16); line([[-160,-90],[-90,-136],[-20,-190],[30,-232]],8,RED); D.arrow(30,-232,96,-276,9,RED); },
  fasheng(t){ [[-120,RED],[-60,WHITE],[64,BLUE],[122,YEL]].forEach(([x,c],i)=>kid(t,x,{s:.72,shirt:c,a:x<0?70:20,b:x>0?70:20,face:{look:x<0?5:-5,open:.5}})); at(0,-150,wave(t,.3,3),1,()=>{ g.fillStyle=YEL; g.beginPath(); for(let i=0;i<20;i++){ const r=i%2?52:82+Math.abs(wave(t,.8,8)),a=i*TAU/20; g.lineTo(Math.cos(a)*r,Math.sin(a)*r); } g.fill(); txt('!?',0,18,54,RED); }); },
  yingxiang(t){ for(let i=0;i<6;i++){ const f=clamp((cyc(t,4.4)-.5-i*.3)/.5); at(-120+i*48,-20,lerp(0,66,soft(f)),1,()=>box(-9,-116,18,116,3,i===0?RED:WHITE)); } at(-160,-120,lerp(-20,20,soft(cyc(t,4.4)/.5)),1,()=>line([[0,0],[-30,10]],16,SKIN)); D.arrow(-90,-190,110,-190,9); },
  zhongyao(t){ const s=1+Math.abs(wave(t,1.4,.07)); at(0,-26,0,s,()=>{ box(-20,-216,40,146,14,RED); dot(0,-28,24,RED); }); [-1,1].forEach(d=>{ D.star(d*96,-196,24,'#FF8A1F'); D.star(d*122,-110,16,'#FF8A1F'); }); },
  canjia(t){ [[-20,BLUE],[46,YEL],[112,GREEN]].forEach(([x,c],i)=>kid(t,x,{s:.86,shirt:c,b:i?66:100,bb:i?10:20,a:66,ba:10,face:{look:i?0:-4,eyes:'happy'}})); const u=soft(cyc(t,4.6)/1.6); kid(t,lerp(-190,-92,u),{s:.86,shirt:RED,walk:u<1?t*9:null,a:80,ba:0,face:{look:4,eyes:'happy'}}); cross(-96,-226,40,RED); },
  guanzhu(t){ box(-44,-262,88,150,14,INK); box(-36,-250,72,126,4,WHITE); D.star(0,-200,24+Math.abs(wave(t,1.2,4)),RED); [0,1].forEach(i=>line([[-22,-160+i*16],[22-i*12,-160+i*16]],5,GREY)); [[-140,.2],[-84,0],[84,.4],[140,.6]].forEach(([x,q],i)=>{ at(x,-120-(i%3?0:36),0,1,()=>{ dot(0,0,30,WHITE,20); dot(x<0?9:-9,-3,11,INK); dot(x<0?12:-6,-7,3.5,WHITE); }); }); [-110,0,110].forEach((x,i)=>kid(t,x,{s:.5,shirt:[RED,BLUE,YEL][i],face:{look:-x/24}})); },
  jieshu(t){ const u=soft(cyc(t,5)/1.8); box(-172,-272,344,252,6,DARK); kid(t,0,{s:.7,y:-20,shirt:YEL,a:60,face:{eyes:'happy'}}); g.fillStyle=RED; [-1,1].forEach(d=>{ const w=lerp(44,172,u); g.fillRect(d<0?-172:172-w,-272,w,252); for(let i=1;i<4;i++) line([[d<0?-172+w*i/4:172-w*i/4,-268],[d<0?-172+w*i/4:172-w*i/4,-24]],3,'#A3182E'); }); box(-180,-280,360,26,4,'#A3182E'); if(u>=1) txt('END',0,-128,56,WHITE); box(-180,-20,360,20,0,WOOD); }
 }
});
