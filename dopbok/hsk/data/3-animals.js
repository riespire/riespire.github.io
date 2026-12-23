HSK.add({
 id:'3-animals',cover:'xiongmao',
 words:{
  xiongmao:{p:'dàxióngmāo',m:'giant panda',s:'大熊猫 非常 可爱 。',en:'Giant pandas are very cute.',see:'马 牛 鸡',
   gap:['[大熊猫] 喜欢 吃 竹子 。','鸡 马 牛','Giant pandas like eating bamboo.']},
  ma3:{p:'mǎ',m:'horse',s:'草地 上 有 一 匹 马 。',en:'There’s a horse on the grass.',see:'牛 羊 鸡',
   gap:['他 会 骑 [马] 。','鸡 羊 鱼','He can ride a horse.']},
  niu:{p:'niú',m:'cow',s:'农民 在 养 牛 。',en:'The farmer raises cows.',order:1,see:'马 羊 鸡',
   gap:['[牛] 给 我们 牛奶 。','鸡 马 大熊猫','Cows give us milk.']},
  yang2:{p:'yáng',m:'sheep, goat',s:'山 上 有 很多 羊 。',en:'There are many sheep on the hill.',see:'牛 马 鸡',
   gap:['这 件 大衣 是 用 [羊] 毛 做 的 。','鸡 牛 马','This coat is made of wool.']},
  xiaoji:{p:'jī',m:'chicken',s:'我 喜欢 吃 鸡肉 。',en:'I like eating chicken.',mk:['鸡肉'],order:1,see:'羊 马 牛',
   gap:['[鸡] 每天 早上 叫 大家 起床 。','牛 羊 大熊猫','The rooster wakes everyone up in the morning.']},
  yang3:{p:'yǎng',m:'raise, keep (a pet)',s:'我 家 养 了 一 只 猫 。',en:'We have a cat at home.',order:1,
   gap:['我 家 [养] 了 两 只~zhī 狗 。','骑 鸡 羊','We have two dogs at home.']},
  dongwu:{p:'dòngwù / dòngwùyuán',m:'animal / zoo',s:'周末 我们 带 孩子 去 动物园 。',en:'At the weekend we’re taking the kids to the zoo.',order:1,alt:['我们 周末 带 孩子 去 动物园'],
   gap:['猫 和 狗 都是 [动物] 。','牛 鸡 养','Cats and dogs are both animals.']}
 },
 match:'xiongmao ma3 niu yang2 xiaoji',
 story:{title:'叔叔的动物',en1:'My uncle’s animals',s:'叔叔 家 养 了 很多 动物 ： 两 头 牛 、 五 只~zhī 羊 和 十 只~zhī 鸡 。 早上 鸡 一 叫 ， 叔叔 就 起床 了 。 我 最 喜欢 的 是 那匹 白色 的 马 。 周末 ， 叔叔 带 我 去 动物园 看 大熊猫 。 大熊猫 一直 在 吃 东西 ， 不 走 也 不 跑 。 叔叔 说 ： 它 的 生活 真好 ！',
  en:'My uncle keeps many animals: two cows, five sheep and ten chickens. As soon as the rooster crows in the morning, he gets up. My favourite is the white horse. At the weekend my uncle took me to the zoo to see the giant panda. It kept eating and neither walked nor ran. My uncle said: what a great life it has!'},
 ask:{q:'大熊猫 在 做 什么 ？',a:'吃 东西',o:["睡觉", "跑步"],en:'What was the panda doing? Eating.'},
 scenes:{
  xiongmao(t){ at(-10,-6,wave(t,3,1.5),1.65,()=>D.panda(0,0,1,t)); [130,150].forEach((x,i)=>{ box(x-6,-270,12,270,3,'#3FAE5A'); [-200,-130,-60].forEach(y=>box(x-7,y,14,4,1,GREEN)); }); },
  ma3(t){ D.ground(GREEN,18); at(14,-14,0,1.5,()=>D.horse(0,0,1,t)); },
  niu(t){ D.ground(GREEN,18); at(14,-14,0,1.62,()=>D.cow(0,0,1,t)); },
  yang2(t){ D.ground(GREEN,18); at(30,-14,0,1.5,()=>D.sheep(0,0,1,t)); D.cloud(-120,-240,.6); },
  xiaoji(t){ D.ground('#E0B45C',14); at(-6,-10,0,2.1,()=>D.hen(0,0,1,t)); [[-128,0],[128,.4]].forEach(([x,q])=>at(x,-12-Math.abs(wave(t,.8,6,q)),0,1,()=>{ dot(0,-16,16,YEL); dot(x<0?8:-8,-34,11,YEL); dot(x<0?11:-11,-36,2.4,INK); fill(x<0?'M17-34L27-31L17-28z':'M-17-34L-27-31L-17-28z','#FF8A1F'); })); },
  yang3(t){ kid(t,-84,{shirt:RED,a:62,ba:0,face:{look:4,eyes:'happy'}}); D.cat(52,0,.98,t); at(-8,-4,0,1,()=>{ fill('M-26-18H26L18 0H-18z',BLUE); dot(0,-18,26,BROWN,6); }); heart(48,-160-Math.abs(wave(t,1.6,8)),.9,RED); },
  dongwu(t){ box(-180,-262,360,46,8,WOOD); txt('ZOO',0,-228,34,WHITE); [-166,166].forEach(x=>box(x-8,-222,16,222,2,WOOD)); D.ground(GREEN,14); at(-96,-10,0,.82,()=>D.panda(0,0,1,t)); at(46,-10,0,.72,()=>D.horse(0,0,1,t)); D.hen(128,-10,.7,t); }
 }
});
