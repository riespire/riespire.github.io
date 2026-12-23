HSK.add({
 id:'3-thinking-deciding-2',cover:'tingshuo',
 words:{
  tingshuo:{p:'tīngshuō',m:'hear that',s:'听说 你 要 结婚 了 ？',en:'I hear you’re getting married?',order:1,
   gap:['我 [听说] 他 去 留学 了 ， 是 真的 吗 ？','选择 解决 注意','I heard he went to study abroad. Is it true?']},
  dasuan:{p:'dǎsuàn',m:'plan to',s:'你 打算 什么时候 回国 ？',en:'When do you plan to go back to your country?',
   gap:['你 周末 [打算] 做 什么 ？','听说 同意 注意','What do you plan to do at the weekend?']},
  xuyao:{p:'xūyào',m:'need',s:'你 需要 帮助 吗 ？',en:'Do you need help?',order:1,
   gap:['我 太 累 了 ， [需要] 休息 一下 。','听说 同意 注意','I’m too tired, I need a little rest.']},
  xuan3:{p:'xuǎn / xuǎnzé',m:'choose',s:'你 选 哪一个 ？',en:'Which one do you choose?',
   gap:['这 两 件 衣服 ， 你 [选] 哪一件 ？','听说 解决 打算','Which of these two do you choose?']},
  jueding:{p:'juédìng',m:'decide',s:'我 决定 去 中国 留学 。',en:'I’ve decided to study in China.',order:1,
   gap:['想 了 很 久 ， 我 [决定] 不 去了 。','注意 解决 需要','After thinking for a long time, I decided not to go.']},
  tongyi:{p:'tóngyì',m:'agree',s:'我 同意 你 的 看法 。',en:'I agree with you.',order:1,
   gap:['你 说得对 ， 我 [同意] 。','注意 打算 需要','You’re right, I agree.']},
  zhuyi:{p:'zhùyì',m:'pay attention',s:'请 注意 安全 。',en:'Please be careful.',see:'同意 决定 选择',
   gap:['过马路 要 [注意] 安全 。','打算 同意 听说','Watch out when you cross the road.']},
  banfa:{p:'bànfǎ / fāngfǎ',m:'way, method',s:'这是 学 汉字 的 好 方法 。',en:'This is a good way to learn characters.',order:1,
   gap:['别 着急 ， 我们 一起 想 [办法] 。','打算 决定 需要','Don’t worry, let’s think of a way together.']},
  jiejue:{p:'jiějué',m:'solve',s:'这个 问题 很 容易 解决 。',en:'This problem is easy to solve.',order:1,
   gap:['这个 问题 已经 [解决] 了 。','打算 注意 同意','This problem has already been solved.']}
 },
 match:'dasuan xuyao tongyi zhuyi jiejue',
 story:{title:'送什么礼物？',en1:'What present?',s:'听说 小王 要 结婚 了 ， 我们 打算 送 他 一个 礼物 。 送 什么 呢 ？ 大家 都 没有 好 办法 。 有人 说 送书 ， 有人 说 送花 。 最后 ， 经理 决定 ： 让 小王 自己 选 ！ 我们 都 同意 ， 问题 解决 了 。 小王 说 ： 我 不 需要 礼物 ， 我 需要 三天 假 ！ 经理 说 ： 注意 ， 只有 两天 ！',
  en:'We heard that Xiao Wang is getting married and planned to give him a present. But what? Nobody had a good idea. Some said books, some said flowers. Finally the manager decided: let Xiao Wang choose himself! We all agreed, and the problem was solved. Xiao Wang said: I don’t need a present, I need three days off! The manager said: attention, only two days!'},
 ask:{q:'小王 需要 什么 ？',a:'三天 假',o:["礼物", "花"],en:'What does Xiao Wang need? Three days off.'},
 scenes:{
  tingshuo(t){ kid(t,-52,{shirt:RED,a:112,ba:66,face:{look:4,open:.2+.2*Math.abs(Math.sin(t*8))}}); kid(t,64,{shirt:BLUE,b:118,bb:62,face:{look:-5,open:.3,ear:1.3}}); [0,1,2].forEach(i=>fade(Math.max(0,Math.sin(t*4-i)),()=>arc(-8,-164,12+i*10,-.6,.6,5,INK))); D.bubble(-60,-232,110,50,.6); [-90,-62,-34].forEach(x=>dot(x,-256,6,RED)); },
  dasuan(t){ D.say(t,()=>{ box(-84,-140,168,132,8,PALE); [0,1,2].forEach(i=>{ const y=-114+i*42; g.strokeStyle=INK; g.lineWidth=4; g.strokeRect(-70,y-9,18,18); [()=>D.plane(20,y,.42),()=>D.ball(10,y,14,'foot'),()=>D.book(10,y+16,.38,RED)][i](); if(cyc(t,4)>.6+i*.8) line([[-68,y-1],[-61,y+7],[-48,y-11]],5,GREEN); }); },{think:1,k:{shirt:GREEN}}); },
  xuyao(t){ kid(t,-70,{shirt:RED,a:150,ba:wave(t,.5,18),b:150,bb:-wave(t,.5,18),face:{open:.6,mouth:'sad'}}); at(76,-140,0,1+Math.abs(wave(t,1.2,.08)),()=>{ dot(0,0,62,RED); dot(0,0,34,BG||'#FFFFFF00'); [0,1,2,3].forEach(i=>at(0,0,i*90+45,1,()=>box(32,-12,32,24,2,WHITE))); dot(0,0,32,WHITE); }); },
  xuan3(t){ const k=t%3<1.5?-1:1; D.shirt(-108,-104,.8,k<0?RED:WHITE); D.shirt(108,-104,.8,k>0?BLUE:WHITE); kid(t,0,{s:.86,shirt:YEL,a:k>0?84:20,b:k<0?84:20,face:{look:k*5,mouth:'flat'}}); D.arrow(k*108,-20,k*108,-84,8,RED); },
  jueding(t){ const c=cyc(t,5), d=c>2; line([[0,0],[0,-120]],12,GREY); [[-1,WHITE],[1,d?GREEN:WHITE]].forEach(([s,col])=>{ line([[0,-110],[s*110,-200]],12,GREY); D.arrow(s*80,-176,s*128,-214,12,s>0&&d?GREEN:GREY); }); kid(t,d?lerp(0,86,soft((c-2)/2)):0,{s:.8,y:d?-lerp(0,130,soft((c-2)/2)):0,shirt:RED,walk:d?t*8:null,face:{look:d?4:wave(t,1.2,6),mouth:d?'smile':'flat'}}); if(d) D.tick(-100,-60,1.5); else txt('?',-100,-46,54); },
  tongyi(t){ [[-108,RED],[0,YEL],[108,BLUE]].forEach(([x,c],i)=>(i===1?D.mum:kid)(t,x,{s:.9,shirt:i===1?WHITE:c,a:166,ba:0,face:{eyes:'happy',...(i===1?{long:.38}:{})}})); [-76,32,140].forEach((x,i)=>D.tick(x-10,-236+wave(t,1.2,5,i*.2),.9)); },
  zhuyi(t){ at(0,-20,0,1.5+Math.abs(wave(t,1,.05)),()=>{ fill('M0-158L92-4H-92z',INK); fill('M0-136L74-14H-74z',YEL); box(-7,-100,14,48,6,INK); dot(0,-34,8.5,INK); }); },
  banfa(t){ const it=['1','2','3']; kid(t,-110,{s:.86,shirt:RED,a:112,ba:54,face:{look:4,eyes:'happy'}}); D.bulb(-110,-190,1.1,1); it.forEach((n,i)=>{ const u=Math.max(.75,pop(cyc(t,5),.3+i*.6)); at(66,-216+i*80,0,u,()=>{ box(-84,-30,170,60,12,WHITE); dot(-56,0,20,[RED,BLUE,GREEN][i]); txt(n,-56,9,25,WHITE); line([[-22,0],[62-i*16,0]],9,GREY); }); }); },
  jiejue(t){ const u=soft((cyc(t,4.6)-.8)/1.1); const pc=(x,y,c,tab)=>at(x,y,0,1,()=>{ box(-54,-54,108,108,6,c); if(tab) dot(54,0,19,c); else dot(-54,0,20,mixc('#8AD4FF','#FFFFFF',.0)); }); const d=lerp(56,0,u); at(-54-d,-150,0,1,()=>{ box(-54,-54,108,108,6,RED); dot(56,0,20,RED); }); g.save(); at(56+d,-150,0,1,()=>{ g.fillStyle=BLUE; g.beginPath(); g.rect(-54,-54,108,108); g.arc(-52,0,21,0,TAU,true); g.fill('evenodd'); }); g.restore(); if(u>=1) D.tick(0,-54,1.5); else txt('?',0,-36,50); }
 }
});
