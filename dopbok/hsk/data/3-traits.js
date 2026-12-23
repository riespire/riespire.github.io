HSK.add({
 id:'3-traits',cover:'congming',
 words:{
  congming:{p:'cōngming',m:'clever',s:'这个 孩子 很 聪明 。',en:'This child is very clever.',order:1,
   gap:['这个 孩子 很 [聪明] ， 三 岁 就 会 看书 。','难看 坚持 差~chà','This child is clever and could read at three.']},
  keai:{p:'kě’ài',m:'cute',s:'你 的 小狗 真 可爱 。',en:'Your puppy is so cute.',order:1,see:'难看 认真 努力',
   gap:['这 只~zhī 小猫 真 [可爱] ！','认真 努力 差~chà','This kitten is so cute!']},
  reqing:{p:'rèqíng',m:'warm, enthusiastic',s:'这里 的 人 都 很 热情 。',en:'The people here are very warm.',order:1,
   gap:['他 对 客人 很 [热情] 。','可爱 难看 坚持','He is very warm towards guests.']},
  renzhen:{p:'rènzhēn',m:'conscientious, serious',s:'他 学习 很 认真 。',en:'He studies very conscientiously.',order:1,
   gap:['他 上课 很 [认真] ， 每句 话 都 记下来 。','可爱 热情 差~chà','He is very serious in class and writes down every sentence.']},
  nuli:{p:'nǔlì',m:'hard-working; make an effort',s:'我 会 努力 工作 。',en:'I will work hard.',order:1,
   gap:['为了 考好 ， 他 每天 [努力] 学习 。','可爱 聪明 差~chà','He studies hard every day to do well in the exam.']},
  jianchi:{p:'jiānchí',m:'persist, keep at',s:'每天 坚持 锻炼 身体 。',en:'Keep exercising every day.',order:1,alt:['坚持 每天 锻炼 身体'],
   gap:['跑步 很 累 ， 可是 他 每天 都 [坚持] 跑 。','聪明 可爱 热情','Running is tiring, but he keeps at it every day.']},
  nankan:{p:'nánkàn / nántīng',m:'ugly / unpleasant to hear',s:'这 首 歌 真 难听 。',en:'This song sounds awful.',order:1,
   gap:['这 件 衣服 太 [难看] 了 ， 我 不 想 穿 。','认真 坚持 努力','These clothes are too ugly. I don’t want to wear them.']},
  cha3:{p:'chà',m:'poor (quality); lacking',s:'这家 宾馆 的 服务 很 差~chà 。',en:'The service at this hotel is poor.',mk:['差'],order:1,
   gap:['这个 手机 质量 很 [差~chà] ， 用 了 三天 就 坏了 。','认真 聪明 热情','This phone is poor quality. It broke after three days.']}
 },
 match:'congming keai renzhen jianchi nankan',
 story:{title:'小明的小提琴',en1:'Xiaoming’s violin',s:'我 的 邻居 小明 很 聪明 ， 也 很 可爱 ， 对 人 很 热情 。 他 在 学 小提琴 。 开始 的时候 ， 他 的 水平 很 差~chà ， 声音 特别 难听 。 可是 他 很 认真 ， 每天 坚持 练习 两 个 小时 。 我 每天 都 戴 耳机 ！ 一 年 以后 ， 他 的 音乐 真好听 ！ 大家 都 说 ： 小明 真 努力 ！',
  en:'My neighbour Xiaoming is clever, cute and warm to people. He is learning the violin. At first his level was poor and it sounded awful. But he was serious and kept practising two hours a day. I wore headphones every day! A year later his music was really beautiful! Everyone said: Xiaoming really works hard!'},
 ask:{q:'小明 在 学 什么 ？',a:'小提琴',o:["画画儿", "外语"],en:'What is Xiaoming learning? The violin.'},
 scenes:{
  congming(t){ kid(t,-50,{shirt:BLUE,a:120,ba:64,face:{eyes:'happy'}}); at(-50,-216,0,1.2+Math.abs(wave(t,1.4,.1)),()=>D.bulb(0,14,1,1)); D.sheet(84,-30,110,150,4,0); txt('E=mc²',84,-120,26); D.tick(104,-66,1.1); },
  keai(t){ at(0,-10,wave(t,2.4,4),1.9,()=>D.dog(6,0,1,t,'#F2C38B')); [[-120,-190,0],[104,-220,.4],[126,-130,.7]].forEach(([x,y,q])=>heart(x,y+wave(t,1.6,7,q),1,RED)); },
  reqing(t){ kid(t,-50,{s:1.08,shirt:RED,a:88,ba:16+wave(t,.7,10),b:88,bb:16,face:{eyes:'happy',open:.5}}); kid(t,98,{s:.8,shirt:BLUE,b:80,bb:10,face:{look:-4,eyes:'happy'}}); D.sun(-130,-240,20,t); heart(40,-212,1,RED); },
  renzhen(t){ D.desk(t,{k:{shirt:WHITE},f:{mouth:'flat'}}); at(0,0,0,1,()=>[-15,15].forEach(d=>arc(d,-126,12,0,TAU,3.4,INK))); D.stack(-92,-72,4,.8); D.sheet(88,-72,54,70,4,4); D.clock(118,-236,30,9,(t*10)%60); },
  nuli(t){ const u=cyc(t,5)/5; fill('M-190 4L190-216V4z','#6C7A9C'); const x=lerp(-116,86,u), y=-(x+190)*.579; at(x+52,y-54,t*50,1,()=>{ dot(0,0,40,GREY); [[-14,-10],[12,8],[4,-22]].forEach(([a,b])=>dot(a,b,6,'#A9ACBE')); }); kid(t,x-14,{s:.82,y:y+4,lean:20,shirt:RED,walk:t*6,a:88,ba:0,b:-20,face:{eyes:'tired',mouth:'flat',look:4}}); D.drops(t,x-14,y-150,40); },
  jianchi(t){ const k=Math.floor(cyc(t,6)/.8); for(let i=0;i<7;i++){ box(-170+i*49,-272,43,46,7,WHITE); if(i<=k) D.tick(-148+i*49,-249,.72); } D.ground('#D9603B',18); kid(t,0,{y:-12,shirt:BLUE,lean:7,walk:t*11,a:60+Math.sin(t*11)*28,ba:60,b:-50+Math.sin(t*11)*28,bb:-50,face:{look:4,mouth:'flat'}}); D.drops(t,0,-190,46); },
  nankan(t){ const m=cyc(t,5)<2.5; kid(t,-70,{shirt:BLUE,a:m?20:118,ba:m?0:108,b:m?20:118,bb:m?0:108,face:{mouth:'sad',eyes:'tired',look:4}}); if(m) { D.shirt(76,-60,.92,'#8A9A3B'); [[60,-120,'#FF5FA2'],[92,-150,'#7C3AED'],[88,-90,'#FF8A1F'],[58,-160,'#7FE0E0']].forEach(([x,y,c])=>dot(x,y,13,c)); D.no(128,-206,1.2); } else { D.mic(84,0,.8); kid(t,126,{s:.8,shirt:RED,b:60,bb:80,face:{open:.8,eyes:'shut',look:-3}}); [[36,-200],[70,-236]].forEach(([x,y],i)=>at(x,y,wave(t,.4,20,i*.3),1,()=>D.note(0,0,1.2,'#6C7A9C'))); } },
  cha3(t){ D.stars(t,-250,1); at(0,-60,-7,1.15,()=>{ box(-104,-44,208,24,5,WHITE); box(-104,-104,12,104,3,WOOD); at(92,-20,16,1,()=>box(-5,0,12,50,2,WOOD)); fill('M-60-44Q-20-80 60-50V-44z','#8A9A8B'); }); kid(t,112,{s:.001}); D.mum(t,-116,{s:.74,y:0,shirt:RED,a:40,ba:-100,b:40,bb:-100,face:{mouth:'sad',eyes:'tired',look:4}}); }
 }
});
