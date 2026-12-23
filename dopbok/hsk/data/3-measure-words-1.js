HSK.add({
 id:'3-measure-words-1',han:1,cover:'zhang',
 words:{
  zhang:{p:'zhāng',m:'measure word for flat things',s:'请 给 我 一 张 纸 。',en:'Please give me a sheet of paper.',order:1,
   gap:['桌子 上 有 一 [张] 地图 。','双 辆 封','There’s a map on the table.'],
   right:['我 要 一 张 纸 。','我 要 一 本 纸 。','I want a sheet of paper.','张 is for flat things. 本 is for books.']},
  shuang:{p:'shuāng',m:'pair',s:'我 想 买 一 双 新 鞋 。',en:'I want to buy a new pair of shoes.',order:1,
   gap:['请 给 我 一 [双] 筷子 。','张 辆 封','Please give me a pair of chopsticks.']},
  liang:{p:'liàng',m:'measure word for vehicles',s:'门口 有 一 辆 车 。',en:'There’s a car at the door.',order:1,
   gap:['路边 停 着 三 [辆] 自行车 。','双 封 层','There are three bicycles parked at the roadside.']},
  feng1:{p:'fēng',m:'measure word for letters',s:'我 给 妈妈 写了 一 封 信 。',en:'I wrote a letter to my mum.',order:1,
   gap:['我 收到了 一 [封] 信 。','辆 双 层','I received a letter.']},
  ye:{p:'yè',m:'page',s:'请 看 第十 页 。',en:'Please look at page ten.',order:1,
   gap:['这 本 书 有 三百 [页] 。','辆 双 封','This book has three hundred pages.']},
  zhong:{p:'zhǒng',m:'kind, type',s:'这种 水果 很 好吃 。',en:'This kind of fruit is delicious.',mk:['这种'],order:1,
   gap:['我 喜欢 吃 这 [种] 水果 。','辆 页 层','I like eating this kind of fruit.']},
  ceng:{p:'céng',m:'floor, storey',s:'我 住 在 五 层 。',en:'I live on the fifth floor.',order:1,
   gap:['我 家 在 八 [层] ， 要 坐 电梯 。','页 封 辆','My home is on the eighth floor. You have to take the lift.']},
  mi:{p:'mǐ',m:'metre',s:'他 一分钟 能 跑 四百 米 。',en:'He can run 400 metres in a minute.',
   gap:['他 一 [米] 八 ， 很 高 。','层 页 封','He is 1.80 metres. Very tall.']}
 },
 match:'zhang shuang liang ye ceng',
 story:{title:'生日礼物',en1:'Birthday presents',s:'我 家 住 在 五 层 。 今天 是 我 的 生日 ， 邮箱 里 有 三 封 信 和 一 张 画 。 妈妈 送给 我 一 双 新 鞋 ， 爸爸 送给 我 一 本 三百 页 的 书 。 奶奶 做了 三种 菜 。 最后 ， 我 看见 门口 有 一 辆 新 自行车 ！ 我 骑 了 五百 米 ， 高兴 极了 ！',
  en:'My home is on the fifth floor. Today is my birthday, and there were three letters and a drawing in the mailbox. Mum gave me a new pair of shoes and Dad gave me a book of three hundred pages. Grandma cooked three kinds of dishes. Finally I saw a new bicycle at the door! I rode it for five hundred metres and was extremely happy!'},
 ask:{q:'门口 有 什么 ？',a:'一 辆 自行车',o:["一 双 鞋", "三 封 信"],en:'What was at the door? A bicycle.'},
 scenes:{
  zhang(t){ D.sheet(-50,-30,130,180,-7,4); D.sheet(64,-24,110,140,9,0,'#FFE7C2'); at(64,-60,9,1,()=>D.peak(0,34,56)); txt('1',-120,-226,48,RED); },
  shuang(t){ const j=Math.abs(Math.sin(t*3))*8; D.shoe(-56,-20-j,1.35,RED); D.shoe(76,-20-(8-j),1.35,RED); },
  liang(t){ D.road(-10,t,64); D.wheels(-84,-30,1.05); D.wheels(80,-30,1.05); [0,1].forEach(i=>dot((i?14:-150)-((t*40)%20),-44,6,WHITE)); },
  feng1(t){ [[-46,-70,-10],[40,-40,6]].forEach(([x,y,r],i)=>D.env(x,y+wave(t,2.4,4,i*.4),1.9,r,i?WHITE:'#FFE7C2')); heart(40,-104,.8,RED); },
  ye(t){ D.open(0,-20,2.1); txt('10',-88,-36,20,RED); txt('11',88,-36,20); const p=clamp(cyc(t,3)/1); if(p<1){ const a=Math.cos(p*Math.PI); at(0,-20,0,2.1,()=>fill(`M0-62Q${a*32}-${82+18*Math.sin(p*Math.PI)} ${a*66}-70V-14Q${a*32}-24 0-8z`,PALE)); } },
  zhong(t){ [[-112,()=>D.apple(0,0,1.5)],[0,()=>D.banana(0,0,1.0)],[112,()=>D.melon(0,0,.74)]].forEach(([x,f],i)=>{ const u=pop(cyc(t,5),.2+i*.5); box(x-52,-150,104,120,14,WHITE); at(x,-62,0,Math.max(.6,u),f); txt('ABC'[i],x,-166,30); }); },
  ceng(t){ const k=4-Math.floor(cyc(t,5)); for(let i=0;i<5;i++){ const y=-14-i*52; box(-70,y-50,150,50,2,i===4?'#FFE7C2':WHITE); [-40,0,40].forEach(x=>box(x-8,y-38,24,26,2,i===4?YEL:STEEL)); txt(String(i+1),-100,y-14,28,i===4?RED:INK); } fill('M-84-274H94L70-292H-60z',RED); const u=clamp(cyc(t,5)/3.5); D.arrow(124,-30,124,lerp(-40,-250,u),8,RED); },
  mi(t){ const x=lerp(-140,130,clamp(cyc(t,4)/3)); box(-160,-34,320,30,3,WHITE); for(let i=0;i<=16;i++) line([[-156+i*19.5,-34],[-156+i*19.5,-34+(i%4?9:17)]],3,INK); [0,1,2,3,4].forEach(i=>txt(i*100,-150+i*75,-48,17)); kid(t,x,{y:-62,s:.72,shirt:RED,walk:t*13,lean:8,a:60,ba:60}); }
 }
});
