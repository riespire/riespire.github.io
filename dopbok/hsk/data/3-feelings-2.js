HSK.add({
 id:'3-feelings-2',cover:'danxin',
 words:{
  danxin:{p:'dānxīn',m:'worry',s:'别 担心 ， 我 没事 。',en:'Don’t worry, I’m fine.',
   gap:['这么晚 了 ， 他 还 没 回家 ， 妈妈 很 [担心] 。','小心 哭 开心','It’s so late and he isn’t home yet. Mum is worried.']},
  haipa:{p:'hàipà / pà',m:'be afraid',s:'我 妹妹 怕 狗 。',en:'My younger sister is afraid of dogs.',order:1,see:'生气 开心 小心',
   gap:['我 [怕] 狗 ， 不敢 走过去 。','哭 生气 难过','I’m afraid of dogs and don’t dare to walk past.']},
  zhaoji:{p:'zháojí / jí',m:'anxious, in a hurry',s:'别 着急 ， 慢慢 说 。',en:'Don’t rush, take your time.',see:'开心 哭 难过',
   gap:['别 [着急] ， 还 有 时间 。','小心 开心 难过','Don’t rush, there’s still time.']},
  shengqi:{p:'shēngqì',m:'angry',s:'你 为什么 生气 ？',en:'Why are you angry?',see:'害怕 开心 哭',
   gap:['弟弟 把 我 的 书 弄坏 了 ， 我 很 [生气] 。','小心 害怕 开心','My little brother ruined my book. I’m very angry.']},
  nanguo:{p:'nánguò',m:'sad',s:'听到 这个 消息 ， 我 很 难过 。',en:'I was very sad to hear the news.',
   gap:['他 的 猫 死了 ， 他 很 [难过] 。','小心 开心 满意','His cat died. He is very sad.']},
  ku:{p:'kū',m:'cry',s:'孩子 饿 了 ， 一直 在 哭 。',en:'The child is hungry and keeps crying.',see:'笑 生气 小心',
   gap:['孩子 找不到 妈妈 ， [哭] 了 。','小心 开心 笑','The child couldn’t find his mum and cried.']},
  xiaoxin:{p:'xiǎoxīn',m:'be careful',s:'小心 ， 地 上 有 水 ！',en:'Careful, there’s water on the floor!',see:'生气 哭 难过',
   gap:['路上 有 冰 ， [小心] 一点儿 ！','难过 生气 害怕','There’s ice on the road, be careful!']}
 },
 match:'danxin haipa shengqi ku xiaoxin',
 story:{title:'弟弟的狗',en1:'My brother’s dog',s:'晚上 十点 ， 弟弟 还 没 回家 。 妈妈 很 担心 ， 爸爸 很 着急 ， 我 也 有点儿 害怕 。 十点半 ， 弟弟 回来 了 。 他 哭着 说 ： 我 的 狗 不见 了 ！ 大家 都 很 难过 ， 没有人 生气 。 突然 ， 我们 听见 门外 有 声音 。 爸爸 说 ： 小心 ！ 打开 门 一 看 ， 是 弟弟 的 狗 ！',
  en:'At ten at night my little brother still wasn’t home. Mum was worried, Dad was anxious, and I was a bit scared too. At half past ten he came back. Crying, he said: my dog is gone! Everyone was sad and nobody was angry. Suddenly we heard a noise outside the door. Dad said: careful! We opened the door, and there was my brother’s dog!'},
 ask:{q:'弟弟 为什么 哭 了 ？',a:'狗 不见 了',o:["爸爸 生气 了", "他 生病 了"],en:'Why did the brother cry? His dog was gone.'},
 scenes:{
  danxin(t){ D.clock(108,-222,46,10,(t*20)%60); const x=wave(t,5,50); D.mum(t,x-30,{shirt:RED,walk:t*6,a:48,ba:-104,b:48,bb:-104,face:{mouth:'sad',look:Math.cos(t*TAU/5)*5,eyes:'tired'}}); D.door(124,.001,52,120); },
  haipa(t){ D.dog(84,0,1.25,t); const s=wave(t,.11,2.4); kid(t,-84+s,{shirt:BLUE,lean:-9,a:112,ba:62,b:112,bb:62,face:{open:.55,mouth:'sad',look:5}}); D.drops(t,-84,-190,50); [[24,-126],[40,-92]].forEach(([x,y],i)=>arc(x,y,16+i*6,2.4,3.9,6,INK)); },
  zhaoji(t){ kid(t,-46,{shirt:RED,walk:t*15,a:70,ba:70,b:70,bb:70,face:{mouth:'sad',open:.3,eyes:'tired'}}); D.clock(86,-160,66,(t*2)%12,(t*160)%60); D.drops(t,-46,-196,52); [0,1].forEach(i=>arc(86,-160,76+i*12,-.4+t*3,.4+t*3,6,RED)); },
  shengqi(t){ at(0,-126,wave(t,.16,1.4),2.4,()=>{ head(t,{blush:.8,mouth:'sad',eyes:'open'}); [-1,1].forEach(d=>line([[d*24,-12],[d*7,-3]],4.5,INK)); }); [-1,1].forEach(d=>[0,.5].forEach(q=>{ const p=(t*.9+q)%1; fade(1-p,()=>dot(d*(108+p*50),-150-p*26,12+p*14,WHITE)); })); },
  nanguo(t){ D.cloud(0,-252,1.5,'#8A8FA8'); D.rain(t,-54,54,-218,-196,5); kid(t,0,{s:1.02,shirt:BLUE,lean:3,face:{mouth:'sad',eyes:'tired'}}); D.tears(t,0,-160,1); },
  ku(t){ at(0,-130,wave(t,.5,2),2.4,()=>head(t,{eyes:'shut',open:.8+.2*Math.sin(t*7),blush:.3})); at(0,-130,0,1,()=>[-1,1].forEach(d=>{ line([[d*37,18],[d*48,130]],15,'#5BB8FF'); })); D.tears(t,0,-110,2.3); fade(.8,()=>dot(0,-4,130,'#5BB8FF',12)); },
  xiaoxin(t){ const c=cyc(t,3.6), w=clamp(c/1.2); fade(.9,()=>dot(66,-6,70,'#5BB8FF',12)); kid(t,lerp(-150,-40,w),{shirt:RED,walk:w<1?t*9:null,a:w<1?20:100,b:w<1?20:110,lean:w<1?0:-7,face:{open:w<1?0:.6,look:4}}); at(72,-34,0,1.15,()=>{ fill('M0-146L78-10H-78z',INK); fill('M0-126L62-19H-62z',YEL); box(-6,-92,12,40,5,INK); dot(0,-36,7,INK); }); }
 }
});
