HSK.add({
 id:'3-feelings-1',cover:'kaixin',
 words:{
  kaixin:{p:'kāixīn',m:'happy',s:'今天 我 很 开心 。',en:'I’m very happy today.',order:1,alt:['我 今天 很 开心'],see:'奇怪 担心 难过',
   gap:['今天 是 我 的 生日 ， 我 很 [开心] 。','奇怪 关心 放心','Today is my birthday. I’m very happy.']},
  manyi:{p:'mǎnyì',m:'satisfied',s:'你 对 这个 房间 满意 吗 ？',en:'Are you happy with this room?',order:1,
   gap:['老师 对 我 的 作业 很 [满意] 。','喜爱 心里 感到','The teacher is pleased with my homework.']},
  xiai:{p:'xǐ’ài',m:'love, be fond of',s:'这 本 书 很 受 孩子们 喜爱 。',en:'This book is loved by children.',order:1,
   gap:['这个 歌手 很 受 大家 [喜爱] 。','满意 开心 感到','This singer is loved by everyone.']},
  gandao:{p:'gǎndào',m:'feel',s:'我 感到 有点儿 累 。',en:'I feel a bit tired.',order:1,
   gap:['听到 这个 消息 ， 我 [感到] 很 高兴 。','满意 关心 放心','I felt very happy when I heard the news.']},
  xinli:{p:'xīnli',m:'in one’s heart, inside',s:'我 心里 很 高兴 。',en:'I’m really happy inside.',order:1,alt:['心里 我 很 高兴'],
   gap:['他 没 说话 ， 可是 [心里] 很 高兴 。','喜爱 满意 放心','He said nothing, but he was happy inside.']},
  fangxin:{p:'fàngxīn',m:'feel at ease',s:'放心 吧 ， 我 会 准时 到 。',en:'Don’t worry, I’ll be on time.',
   gap:['[放心] 吧 ， 我 会 照顾好 他 的 。','奇怪 感到 喜爱','Don’t worry, I’ll take good care of him.']},
  guanxin:{p:'guānxīn',m:'care about',s:'谢谢 你 关心 我 。',en:'Thank you for caring about me.',order:1,
   gap:['妈妈 很 [关心] 我 的 身体 。','放心 满意 奇怪','Mum cares a lot about my health.']},
  qiguai:{p:'qíguài',m:'strange',s:'这 件 事 很 奇怪 。',en:'This is very strange.',order:1,see:'开心 满意 关心',
   gap:['真 [奇怪] ， 门 开 着 ， 可是 家里 没有人 。','开心 满意 关心','How strange: the door is open but nobody is home.']}
 },
 match:'kaixin manyi fangxin guanxin qiguai',
 story:{title:'桌子上的花',en1:'The flower on my desk',s:'早上 ， 我 的 桌子 上 有 一 朵 花 。 我 感到 很 奇怪 ： 这是 谁 的 ？ 第二天 ， 又 有 一个 蛋糕 ！ 我 很 开心 ， 可是 心里 有点儿 不 放心 。 我 问 同事 ， 大家 都 笑 了 。 花 和 蛋糕 是 新来的 同事 送 的 。 她 说 ： 谢谢 你 上周 关心 我 ！ 我 对 这个 礼物 很 满意 ， 这种 蛋糕 很 受 大家 喜爱 。',
  en:'In the morning there was a flower on my desk. I felt it was strange: whose was it? The next day there was a cake too! I was happy, but a little uneasy inside. I asked my colleagues and everyone laughed. The flower and cake were from the new colleague. She said: thank you for caring about me last week! I was very pleased with the present. Everyone loves this kind of cake.'},
 ask:{q:'花 是 谁 送 的 ？',a:'新来的 同事',o:["经理", "妈妈"],en:'Who gave the flower? The new colleague.'},
 scenes:{
  kaixin(t){ const j=Math.abs(Math.sin(t*4))*26; kid(t,0,{s:1.1,y:-j,shirt:RED,a:150,b:150,face:{eyes:'happy',open:.7}}); D.confetti(t); },
  manyi(t){ kid(t,-50,{shirt:BLUE,a:56,ba:100,face:{eyes:'happy'}}); const [x,y]=H(-50); box(x-6,y-26,11,24,5,SKIN); box(x-10,y-8,24,19,7,SKIN); D.stars(t,-250,5); D.gift(92,-6,.92,RED); },
  xiai(t){ D.book(0,-70,1.35,RED); [-124,-74,74,124].forEach((x,i)=>kid(t,x,{s:.56,shirt:[YEL,BLUE,GREEN,WHITE][i],a:x<0?120:20,b:x>0?120:20,face:{look:x<0?5:-5,eyes:'happy'}})); [0,.33,.66].forEach((q,i)=>{ const p=(t*.45+q)%1; fade(1-p,()=>heart(-50+i*50,-196-p*70,.9,RED)); }); },
  gandao(t){ const c=Math.floor(cyc(t,6)/2); kid(t,0,{s:1.08,shirt:WHITE,a:44,ba:-128,face:{eyes:c===0?'happy':c===1?'tired':'open',mouth:c===0?'smile':'sad',blush:c===0?.2:0}}); at(0,-112,0,1+Math.abs(wave(t,.9,.18)),()=>heart(0,6,.9,[RED,'#6C7A9C','#FF8A1F'][c])); [0,1].forEach(i=>{ const p=(t*.6+i/2)%1; fade(1-p,()=>arc(0,-110,30+p*70,0,TAU,4,[RED,'#6C7A9C','#FF8A1F'][c])); }); },
  xinli(t){ kid(t,-20,{s:1.12,shirt:BLUE,face:{mouth:'flat'}}); at(-20,-114,0,1.5+Math.abs(wave(t,.9,.2)),()=>{ heart(0,8,1,RED); arc(-5,-5,2.6,Math.PI,TAU,2,WHITE); arc(5,-5,2.6,Math.PI,TAU,2,WHITE); arc(0,-2,5,.3,Math.PI-.3,2,WHITE); }); D.arrow(112,-150,38,-120,8,INK); },
  fangxin(t){ kid(t,-64,{s:1.06,shirt:RED,a:74,ba:-20,face:{eyes:'happy',look:3}}); kid(t,46,{s:.76,shirt:BLUE,a:40,ba:-126,face:{eyes:'shut'}}); const p=cyc(t,3)/3; fade(Math.sin(p*Math.PI),()=>{ line([[96+p*30,-122],[126+p*34,-122]],6,WHITE); line([[96+p*30,-106],[116+p*34,-106]],6,WHITE); }); D.tick(110,-210,1.3); },
  guanxin(t){ kid(t,-70,{shirt:RED,a:80,ba:6,face:{look:4,eyes:'happy'}}); kid(t,72,{shirt:BLUE,b:50,bb:-70,face:{look:-4,mouth:'flat',nose:1}}); const [x,y]=H(-70); D.cup(x+10,y+16,.8,YEL); D.steam(x+10,y-18,t,.8); heart(0,-216,1.2+Math.abs(wave(t,1,.16)),RED); },
  qiguai(t){ kid(t,-84,{shirt:BLUE,a:120,ba:112,face:{look:5,open:.3}}); at(70,-14+wave(t,1.4,5),0,1.1,()=>{ D.fish(0,-60,1.2); [-16,18].forEach(q=>line([[q,-56],[q+4,-22],[q+16,-22]],7,'#FF8A1F')); fill('M-46-92H-8V-122H-46z',INK); box(-56,-94,58,7,2,INK); }); txt('?',24,-226,56,RED); txt('?',130,-206,40,RED); }
 }
});
