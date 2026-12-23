HSK.add({
 id:'3-clothes-money-2',cover:'xiangzi',
 words:{
  xiangzi:{p:'xiāngzi',m:'box, suitcase',s:'这个 箱子 太 重 了 。',en:'This suitcase is too heavy.',order:1,see:'卡 银行 信用卡',
   gap:['我 把 衣服 放 在 [箱子] 里 。','银行 卡 大小','I put the clothes in the suitcase.']},
  duan3:{p:'duǎn',m:'short (length)',s:'这 条 裤子 太短 了 。',en:'These trousers are too short.',mk:['太短'],order:1,
   gap:['她 的 头发 很 [短] 。','旧 合适 远','Her hair is very short.']},
  jiu:{p:'jiù',m:'old, used (not new)',s:'我 的 手机 太 旧 了 。',en:'My phone is too old.',order:1,
   gap:['这 辆 车 太 [旧] 了 ， 我 想 买 新 的 。','短 合适 新','This car is too old, I want to buy a new one.']},
  daxiao:{p:'dàxiǎo',m:'size',s:'这 件 衣服 大小 合适 吗 ？',en:'Is this piece of clothing the right size?',order:1,
   gap:['这 两 双 鞋 [大小] 一样 。','合适 旧 卡','These two pairs of shoes are the same size.']},
  heshi:{p:'héshì',m:'suitable, fits',s:'这 双 鞋 你 穿 很 合适 。',en:'These shoes fit you well.',
   gap:['这 件 衣服 不 大 也 不 小 ， 很 [合适] 。','旧 短 大小','These clothes are neither too big nor too small. They fit well.'],
   right:['这 件 衣服 对 我 很 合适 。','这 件 衣服 很 合适 我 。','These clothes suit me well.','合适 is an adjective and takes no object. Say 对 + person + 很合适.']},
  huan:{p:'huàn',m:'change, exchange',s:'我 想 换 一 件 大一点儿 的 。',en:'I’d like to change it for a bigger one.',order:1,
   gap:['这 件 太 小 了 ， 我 想 [换] 一 件 大 的 。','旧 卡 合适','This one is too small, I’d like to change it for a bigger one.']},
  ka:{p:'kǎ',m:'card',s:'可以 用 卡 吗 ？',en:'Can I pay by card?',order:1,
   gap:['我 没 带 钱 ， 可以 用 [卡] 吗 ？','箱子 大小 鞋','I didn’t bring cash. Can I pay by card?']},
  yinhang:{p:'yínháng / yínhángkǎ',m:'bank / bank card',s:'我 去 银行 办 一 张 银行卡 。',en:'I’m going to the bank to get a bank card.',see:'箱子 饭馆 图书馆',
   gap:['我 去 [银行] 取钱 。','箱子 大小 饭馆','I’m going to the bank to withdraw money.']},
  xinyongka:{p:'xìnyòngkǎ',m:'credit card',s:'这里 可以 用 信用卡 吗 ？',en:'Can I use a credit card here?',
   gap:['他 用 [信用卡] 买了 一个 手机 。','箱子 大小 银行','He bought a phone with a credit card.']}
 },
 match:'xiangzi duan3 heshi huan yinhang',
 story:{title:'新箱子',en1:'The new suitcase',s:'我 的 箱子 太 旧 了 ， 我 想 换 一个 新 的 。 商店 里 有 两种 箱子 ， 大小 差不多 。 第一个 很 便宜 ， 可是 颜色 不 好看 。 第二个 很 合适 ， 可是 要 五百块 。 我 没 带 那么 多 钱 ， 就 问 ： 可以 用 信用卡 吗 ？ 服务员 说 ： 可以 ， 银行卡 也 行 。 回家 以后 我 发现 ， 新 箱子 有点儿 短 ， 我 的 大衣 放不下 ！',
  en:'My suitcase was too old and I wanted to change it for a new one. The shop had two kinds of suitcases, about the same size. The first was cheap, but the colour was ugly. The second was just right, but it cost five hundred yuan. I didn’t have that much money with me, so I asked: can I use a credit card? The assistant said: yes, a bank card is fine too. At home I found that the new suitcase was a bit short and my coat didn’t fit in!'},
 ask:{q:'他 买了 什么 ？',a:'箱子',o:["大衣", "手机"],en:'What did he buy? A suitcase.'},
 scenes:{
  xiangzi(t){ const c=cyc(t,4), j=c<2.4?Math.abs(Math.sin(t*12))*2:0; kid(t,-70,{shirt:RED,a:60,ba:-10,lean:c<2.4?-12:0,face:{eyes:c<2.4?'tired':undefined,mouth:'flat',look:4}}); D.bag(70,-6-j,1.35,BLUE); if(c<2.4) D.drops(t,-84,-184,44); },
  duan3(t){ const u=soft((cyc(t,4.5)-.8)/1)-soft((cyc(t,4.5)-3.9)/.5); kid(t,-40,{leg:66,shirt:WHITE,pants:SKIN2}); at(-40,0,0,1,()=>[-1,1].forEach(d=>line([[d*11,-70],[d*11.5,lerp(-14,-46,u)]],19,BLUE))); const y=lerp(-10,-44,u); line([[40,-84],[40,y]],5,INK); [-84,y].forEach(q=>line([[28,q],[52,q]],5,INK)); D.arrow(84,-8,84,y+2,6,RED); },
  jiu(t){ at(-62,-10,-4,1.55,()=>{ box(-34,-128,68,128,8,GREY); box(-28,-116,56,56,3,'#7D8A6A'); for(let i=0;i<9;i++) box(-24+(i%3)*17,-52+Math.floor(i/3)*15,13,10,2,WHITE); line([[10,-116],[-4,-92],[8,-80],[-8,-60]],3,INK); box(16,-146,8,20,2,INK); }); at(82,-10,3,1.45,()=>D.phone(0,0,1,()=>D.spark(0,-70,t,0),0,'#8AD4FF')); [[-120,-226],[-10,-214]].forEach(([x,y],i)=>{ arc(x,y,16,.3,2.8,3,WHITE); arc(x,y,9,.3,2.8,3,WHITE); }); },
  daxiao(t){ const k=Math.floor(cyc(t,3.6)/1.2); [['S',.52,-122],['M',.76,-28],['L',1.06,92]].forEach(([n,s,x],i)=>{ D.shirt(x,-24,s*1.05,i===k?RED:WHITE); txt(n,x,-24-62*s,34*s+8,i===k?WHITE:INK); }); },
  heshi(t){ box(18,-250,136,250,10,WOOD); box(28,-240,116,232,6,'#CFE8FF'); kid(t,-70,{s:.98,shirt:RED,a:40,ba:-96,b:40,bb:-96,face:{eyes:'happy'}}); D.behind(8,()=>kid(t,86,{s:.9,shirt:RED,a:40,ba:-96,b:40,bb:-96,face:{eyes:'happy'}})); D.tick(-10,-226,1.4); },
  huan(t){ const u=soft((cyc(t,4)-.8)/1.2); at(lerp(-92,92,u),-70-Math.sin(u*Math.PI)*70,0,.62,()=>D.shirt(0,0,1,BLUE)); at(lerp(92,-92,u),-70+Math.sin(u*Math.PI)*34,0,.98,()=>D.shirt(0,0,1,RED)); D.arrow(-40,-262,40,-262,8); D.arrow(40,-240,-40,-240,8); },
  ka(t){ const u=Math.abs(wave(t,2.4,1)); box(-10,-170,120,160,12,INK); box(6,-154,88,50,5,'#8AD4FF'); for(let i=0;i<9;i++) box(10+(i%3)*28,-94+Math.floor(i/3)*24,22,17,4,GREY); at(lerp(-120,-44,u),-88,-8,1,()=>D.card(0,30,0,.95,RED)); if(u>.9) D.tick(50,-129,.9); },
  yinhang(t){ D.bank(0,-8,1.62); [0,.5].forEach((q,i)=>{ const p=(t*.4+q)%1; fade(1-p,()=>D.coin((i?70:-70),-60-p*100,17)); }); },
  xinyongka(t){ at(-14,-70,-9+wave(t,2.6,3),1.9,()=>D.card(0,20,0,1,'#7C3AED')); at(90,-50,0,1,()=>{ dot(-12,0,22,RED); fade(.85,()=>dot(14,0,22,'#FF8A1F')); }); D.spark(-104,-206,t,0); D.spark(110,-190,t,2); }
 }
});
