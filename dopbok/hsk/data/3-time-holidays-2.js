HSK.add({
 id:'3-time-holidays-2',cover:'jiaqi',
 words:{
  jiaqi:{p:'jiàqī',m:'holiday period',s:'假期 你 去 哪儿 玩 了 ？',en:'Where did you go during the holiday?',see:'晚会 新年 礼物',
   gap:['这个 [假期] 有 七天 。','礼物 放假 晚会','This holiday is seven days long.']},
  fangjia:{p:'fàngjià',m:'have a holiday / day off',s:'我们 下星期 放假 。',en:'We’re on holiday next week.',
   gap:['学校 下周 [放假] ， 我们 不用 上课 。','假期 晚会 好久','School is off next week, so we have no classes.'],
   right:['我们 明天 放假 。','我们 明天 假期 。','We have the day off tomorrow.','假期 is a noun. The verb is 放假.']},
  xinnian:{p:'xīnnián',m:'New Year',s:'新年 快乐 ！',en:'Happy New Year!',
   gap:['[新年] 快乐 ！','过去 不久 放假','Happy New Year!']},
  jieri:{p:'jiérì / guòjié',m:'festival / celebrate a festival',s:'过节 的时候 大家 都 回家 。',en:'Everyone goes home for the holidays.',order:1,alt:['大家 过节 的时候 都 回家'],
   gap:['新年 是 一个 很 重要 的 [节日] 。','礼物 晚会 过去','New Year is a very important festival.']},
  wanhui:{p:'wǎnhuì',m:'evening party',s:'今天晚上 有 一个 晚会 。',en:'There’s a party this evening.',see:'礼物 放假 过去',
   gap:['今天晚上 我们 去 参加 一个 [晚会] 。','放假 新年 过去','We’re going to a party this evening.']},
  liwu:{p:'lǐwù',m:'gift',s:'这是 送给 你 的 礼物 。',en:'This is a present for you.',order:1,see:'晚会 假期 新年',
   gap:['这是 我 送给 你 的 生日 [礼物] 。','假期 放假 过去','This is my birthday present for you.']},
  guoqu:{p:'guòqù',m:'the past',s:'过去 的 事 就 别 想 了 。',en:'Don’t dwell on the past.',
   gap:['[过去] 的 事 ， 别 想 了 。','礼物 晚会 后天','Don’t think about the past.']},
  haojiu:{p:'hǎojiǔ / jiǔ',m:'a long time / long',s:'好久不见 ！',en:'Long time no see!',mk:['好久不见'],
   gap:['我们 [好久] 没 见面 了 。','不久 晚会 礼物','We haven’t seen each other for a long time.']},
  bujiu:{p:'bùjiǔ',m:'soon; not long after',s:'不久 以后 他 就 回来 了 。',en:'He came back not long after.',
   gap:['他 刚 走 [不久] ， 你 就 来了 。','好久 过去 假期','He had only just left when you came.']}
 },
 match:'jiaqi xinnian wanhui liwu haojiu',
 story:{title:'奶奶的礼物',en1:'Grandma’s present',s:'好久不见 ！ 你 的 假期 怎么样 ？ 我们 学校 放假 了 ， 我 回到 了 奶奶 家 。 过去 ， 我们 过节 的时候 都 在 奶奶 家 吃饭 。 新年 那天 ， 家里 有 一个 小 晚会 。 我 给 大家 准备 了 礼物 。 奶奶 打开 礼物 ， 不久 就 笑 了 ： 是 一 双 红色 的 鞋 ！ 她 说 ， 她 年轻 的时候 最 喜欢 红色 。',
  en:'Long time no see! How was your holiday? Our school was off and I went back to Grandma’s. In the past we always ate at Grandma’s during festivals. On New Year’s Day there was a small party at home. I had prepared presents for everyone. Grandma opened hers and soon she smiled: a pair of red shoes! She said red was her favourite colour when she was young.'},
 ask:{q:'奶奶 的 礼物 是 什么 ？',a:'一 双 鞋',o:["一 条 裙子", "一个 蛋糕"],en:'What was Grandma’s present? A pair of shoes.'},
 scenes:{
  jiaqi(t){ ['1','2','3','4','5','6','7'].forEach((n,i)=>{ box(-170+i*49,-268,43,50,7,RED); txt(n,-148.500+i*49,-233,25,WHITE); }); D.ground('#FFE7C2',30); at(-94,-26,0,1,()=>D.umbrella(0,0,1.05,BLUE)); kid(t,30,{s:.86,y:-22,shirt:YEL,pants:RED,a:150,b:150,face:{eyes:'happy',open:.5}}); D.ball(116,-46-Math.abs(Math.sin(t*3))*50,22,'basket'); },
  fangjia(t){ D.door(-110,1,86,186); [0,1,2].forEach(i=>{ const p=((t+i*1.1)/3.3)%1; kid(t,lerp(-84,190,p),{s:.72,y:-Math.abs(Math.sin(t*5+i))*14,shirt:[RED,BLUE,YEL][i],walk:t*10+i,a:155,b:155,face:{eyes:'happy',open:.6}}); }); txt('0',40,-226,1); D.confetti(t,8); },
  xinnian(t){ D.night(); [[-96,-196,RED,0],[84,-222,YEL,.35],[10,-150,'#2BC46D',.7]].forEach(([x,y,c,q])=>{ const p=(t*.5+q)%1; fade(1-p,()=>{ for(let i=0;i<12;i++){ const a=i*TAU/12; line([[x+Math.cos(a)*p*40,y+Math.sin(a)*p*40],[x+Math.cos(a)*p*78,y+Math.sin(a)*p*78]],6,c); } }); }); D.ground(INK,14); [[-60,RED],[0,YEL],[60,BLUE]].forEach(([x,c])=>kid(t,x,{s:.64,shirt:c,pants:WHITE,a:155,b:155,face:{eyes:'happy',open:.5}})); },
  jieri(t){ [-124,0,124].forEach((x,i)=>at(x,-268,wave(t,2.4,5,i*.3),1,()=>{ line([[0,-20],[0,12]],4,YEL); dot(0,44,36,RED,30); [-14,0,14].forEach(q=>line([[q,18],[q*1.3,44],[q,70]],2.5,YEL)); box(-14,10,28,7,2,YEL); box(-14,72,28,7,2,YEL); line([[0,79],[0,104]],5,YEL); })); D.table(0,240,56); D.bowl(-64,-56,.8,BLUE); D.fish(4,-60,.7); D.bowl(70,-56,.8,RED,'noodle'); D.steam(-64,-104,t); },
  wanhui(t){ D.night('#1D2044aa'); dot(0,-256,24,STEEL); rays(0,-256,30,1.2,9,YEL,.2,Math.PI-.2); [[-110,RED,0],[-36,WHITE,.4],[38,BLUE,.8],[112,YEL,.2]].forEach(([x,c,q],i)=>kid(t,x,{s:.84,y:-Math.abs(Math.sin(t*5+q*4))*14,shirt:c,pants:'#7C5BA8',a:100+wave(t,.8,40,q),b:100-wave(t,.8,40,q),face:{eyes:'happy',long:i%2?.34:0}})); [[-150,-170],[150,-190]].forEach(([x,y],i)=>D.note(x,y+wave(t,1,8,i*.4),1.4,WHITE)); },
  liwu(t){ at(0,-14,wave(t,.7,cyc(t,3)<1?4:0),1.8,()=>D.gift(0,0,1,RED)); [[-120,-190,0],[122,-210,2]].forEach(([x,y,p])=>D.spark(x,y,t,p)); },
  guoqu(t){ D.photo(-20,-30,1.7,-5,()=>{ box(-60,-100,120,110,0,'#D9C49A'); at(0,4,0,.4,()=>D.old(t,0,{shirt:'#8A6A44',pants:'#5E4528',face:{hair:'#5E4528'}})); }); D.arrow(140,-250,70,-250,9,INK); D.arrow(150,-226,96,-226,9,INK); },
  haojiu(t){ at(0,-140,0,1,()=>{ box(-66,-120,132,14,4,WOOD); box(-66,106,132,14,4,WOOD); fill('M-52-106H52Q52-40 8 0Q52 40 52 106H-52Q-52 40-8 0Q-52-40-52-106z','#ffffffbb'); const p=cyc(t,8)/8; fill(`M${-44*(1-p*.7)} ${-80+p*62}H${44*(1-p*.7)}Q30-30 0-4Q-30-30 ${-44*(1-p*.7)} ${-80+p*62}z`,'#FF8A1F'); line([[0,-4],[0,100]],4,'#FF8A1F'); fill(`M-46 104Q0 ${100-p*84} 46 104z`,'#FF8A1F'); }); },
  bujiu(t){ const c=cyc(t,4.4); D.door(-100,1,80,176); D.clock(110,-216,46,3,5+Math.min(c,2.2)*3); if(c<1.4) kid(t,lerp(-60,190,c/1.4),{s:.86,shirt:RED,walk:t*10,face:{look:4}}); else kid(t,lerp(190,-20,clamp((c-1.9)/1.3)),{s:.86,shirt:RED,walk:c<3.2?t*10:null,b:c>3.2?120:20,bb:40,face:{look:-4,eyes:c>3.2?'happy':undefined}}); }
 }
});
