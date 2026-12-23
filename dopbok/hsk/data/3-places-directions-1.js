HSK.add({
 id:'3-places-directions-1',cover:'dongxi',
 words:{
  dongxi:{p:'dōng / nán / xī / běi',m:'east / south / west / north',s:'太阳 从 东边 出来 。',en:'The sun rises in the east.',mk:['东边'],
   gap:['太阳 从 [东] 边 出来 。','北 西 南','The sun rises in the east.']},
  dongbei:{p:'dōngběi / dōngnán / xīběi / xīnán',m:'northeast / southeast / northwest / southwest',s:'我 的 老家 在 中国 东北 。',en:'My hometown is in northeast China.',order:1,
   gap:['东 和 北 的 中间 是 [东北] 。','西南 东南 西北','Between east and north is northeast.'],
   right:['我 家 在 城市 的 东北边 。','我 家 在 城市 的 北东边 。','My home is in the northeast of the city.','Chinese says 东 or 西 first: 东北, not 北东.']},
  dongfang:{p:'dōngfāng / xīfāng',m:'the East / the West',s:'东方 和 西方 的 文化 很 不同 。',en:'Eastern and Western cultures are very different.',order:1,alt:['西方 和 东方 的 文化 很 不同'],
   gap:['中国 和 日本 都是 [东方] 国家 。','西方 方向 南方','China and Japan are both Eastern countries.']},
  nanfang:{p:'nánfāng / běifāng',m:'the south / the north',s:'北方 的 冬天 很 冷 。',en:'Winters in the north are very cold.',order:1,
   gap:['中国 [南方] 的 冬天 不太 冷 。','北方 西方 方向','Winters in southern China aren’t very cold.']},
  fangxiang:{p:'fāngxiàng',m:'direction',s:'我们 走错 方向 了 。',en:'We’re going the wrong way.',order:1,see:'公园 城市 西方',
   gap:['我们 走错 [方向] 了 ， 应该 往北 走 。','城市 公园 地点','We’re going the wrong way. We should go north.']},
  chengshi:{p:'chéngshì / shì',m:'city',s:'上海 是 一个 大 城市 。',en:'Shanghai is a big city.',order:1,see:'公园 方向 南方',
   gap:['北京 是 一个 很 大 的 [城市] 。','方向 公园 地点','Beijing is a big city.']},
  didian:{p:'dìdiǎn / dìfang',m:'location / place',s:'这是 一个 很 好玩 的 地方 。',en:'This is a really fun place.',order:1,
   gap:['你 知道 考试 的 [地点] 吗 ？','城市 方向 公园','Do you know the location of the exam?']},
  gongyuan:{p:'gōngyuán / yuán',m:'park / garden',s:'我们 去 公园 散步 吧 。',en:'Let’s go for a walk in the park.',order:1,see:'方向 城市 地点',
   gap:['早上 很多 老人 在 [公园] 里 锻炼 。','方向 地点 南方','In the morning many old people exercise in the park.']}
 },
 match:'dongxi fangxiang chengshi didian gongyuan',
 story:{title:'走错方向',en1:'The wrong way',s:'我 住 在 一个 很 大 的 城市 ， 在 中国 的 南方 。 我 家 东边 有 一个 公园 ， 西边 有 一 条 河 。 昨天 ， 朋友 从 北方 来 看 我 。 我 告诉 他 见面 的 地点 是 公园 门口 。 可是 他 走错 了 方向 ， 往 东南 走了 半 个 小时 ！ 他 说 ： 这个 地方 太 大 了 ！ 晚上 ， 我们 看了 一个 关于 东方 文化 的 电影 。',
  en:'I live in a big city in southern China. East of my home is a park, and to the west is a river. Yesterday a friend came from the north to see me. I told him to meet at the park entrance. But he went the wrong way and walked southeast for half an hour! He said: this place is too big! In the evening we watched a film about Eastern culture.'},
 ask:{q:'见面 的 地点 是 哪儿 ？',a:'公园 门口',o:["河边", "电影院"],en:'Where was the meeting place? The park entrance.'},
 scenes:{
  dongxi(t){ const k=Math.floor(cyc(t,4.8)/1.2); D.compass(0,-140,122,k*90,k); },
  dongbei(t){ const k=Math.floor(cyc(t,4.8)/1.2), a=45+k*90; D.compass(0,-140,122,a,-1); ['NE','SE','SW','NW'].forEach((s,i)=>{ const r=(45+i*90)*Math.PI/180; txt(s,Math.sin(r)*78,-140-Math.cos(r)*78+9,i===k?30:20,i===k?RED:GREY); }); },
  dongfang(t){ D.globe(0,-140,110,0); [[-1,RED,-150],[1,BLUE,150]].forEach(([d,c,x],i)=>{ const on=Math.floor(cyc(t,3)/1.5)===i; D.arrow(d*40,-262,x*.95,-262,on?13:7,on?c:INK); }); at(60,-150,0,.4,()=>{ [0,1,2].forEach(i=>fill(`M${-60+i*8}-${i*36}H${60-i*8}L${44-i*8}-${20+i*36}H${-44+i*8}z`,RED)); }); at(-60,-150,0,.42,()=>{ box(-20,-80,40,80,2,WHITE); fill('M-26-80H26L0-120z',INK); }); },
  nanfang(t){ box(-180,-290,360,140,0,PALE); D.peak(-90,70,90,'#8FA2C8'); at(0,-150,0,1,()=>{ D.peak(-90,70,100); }); for(let i=0;i<12;i++){ const p=(t*.15+hash(i))%1; dot(-170+hash(i+3)*340,-290+p*136,4,WHITE); } box(-180,-150,360,150,0,'#FFE7A8'); D.sun(116,-92,20,t); line([[-90,0],[-80,-90]],9,WOOD); [-150,-100,-50,0].forEach(a=>at(-80,-90,a,1,()=>fill('M0 0Q26-20 60 6Q30 0 0 0z',GREEN))); D.arrow(20,-160,20,-240,10,BLUE); D.arrow(20,-140,20,-50,10,RED); },
  fangxiang(t){ line([[0,0],[0,-230]],10,WOOD); fill('M-20-226H90L118-198L90-170H-20z',WHITE); D.arrow(-4,-198,82,-198,8,RED); fill('M20-156H-90L-118-128L-90-100H20z',YEL); D.arrow(4,-128,-82,-128,8,INK); kid(t,86,{s:.7,shirt:RED,b:130,bb:50+wave(t,1,14),face:{look:wave(t,2,5),mouth:'flat'}}); },
  chengshi(t){ D.night('#1D204455'); [[-150,120,WHITE],[-92,200,PALE],[-30,262,WHITE],[36,176,'#FFE7C2'],[96,230,PALE],[152,140,WHITE]].forEach(([x,h,c],i)=>D.block(x,-24,58,h-30,c,.5+.3*Math.sin(t*.7+i))); D.road(-4,t,24); },
  didian(t){ at(0,-20,0,1.7,()=>D.mapp(0,0,1,0)); const y=-Math.abs(Math.sin(t*2.6))*22; dot(14,-104,18,'#0003',6); at(14,-108+y,0,2.3,()=>{ fill('M0 0C-22-24-18-46 0-46C18-46 22-24 0 0z',RED); dot(0,-28,8,WHITE); }); },
  gongyuan(t){ D.ground(GREEN,40); D.tree(-126,-30,1.5); D.tree(132,-30,1.3); box(-46,-74,110,9,3,WOOD); box(-46,-96,110,9,3,WOOD); [-36,48].forEach(x=>box(x,-74,8,44,2,INK)); D.dog(20+wave(t,8,60),-6,.7,t); [-78,96].forEach((x,i)=>D.flower(x,-8,.8,i?YEL:'#FF9FC0',t)); D.sun(20,-236,24,t); }
 }
});
