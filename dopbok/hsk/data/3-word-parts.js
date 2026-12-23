HSK.add({
 id:'3-word-parts',han:1,cover:'lao',
 words:{
  lao:{p:'lǎo',m:'old; also used before a surname',s:'老王 是 我 的 同事 。',en:'Lao Wang is my colleague.',mk:['老王'],order:1,
   gap:['[老] 李 ， 好久不见 ！','员 子 长','Lao Li, long time no see!']},
  yuan:{p:'yuán',m:'ending for a person’s job',s:'服务 员 ， 请 给 我 菜单 。',en:'Waiter, please give me the menu.',mk:['员'],
   gap:['他 是 一个 运动 [员] 。','子 长 老','He is an athlete.']},
  zi:{p:'zi',m:'ending for some nouns',s:'这个 房 子 很 大 。',en:'This house is very big.',mk:['子'],
   gap:['桌 [子] 上 有 一 本 书 。','员 长 老','There’s a book on the table.']},
  zhangs:{p:'zhǎng',m:'head of (a group)',s:'他 是 我们 学校 的 校 长~zhǎng 。',en:'He is the principal of our school.',mk:['长'],
   gap:['他 是 我们 班 的 班 [长~zhǎng] 。','子 员 老','He is our class monitor.']},
  butong:{p:'bùtóng',m:'different',s:'每个 国家 的 文化 都 不同 。',en:'Every country’s culture is different.',order:1,
   gap:['这 两 个 词 的 意思 [不同] 。','常用 感兴趣 努力','These two words have different meanings.']},
  changyong:{p:'chángjiàn / chángyòng',m:'common / commonly used',s:'这是 一个 常用 的 词 。',en:'This is a commonly used word.',order:1,
   gap:['这个 词 很 [常用] ， 每天 都 能 听到 。','不同 感兴趣 漂亮','This word is very common. You can hear it every day.']},
  ganxingqu:{p:'gǎn xìngqù',m:'be interested (对…感兴趣)',s:'我 对 历史 感兴趣 。',en:'I’m interested in history.',order:1,
   gap:['我 对 音乐 很 [感兴趣] 。','常见 不同 常用','I’m very interested in music.'],
   right:['我 对 历史 感兴趣 。','我 感兴趣 历史 。','I’m interested in history.','Say 对 + the thing + 感兴趣.']}
 },
 match:'butong changyong ganxingqu lao yuan',
 story:{title:'老王',en1:'Lao Wang',s:'老王 是 一 家 饭馆 的 服务员 。 他 对 做饭 很 感兴趣 。 每天 下班 以后 ， 他 都 在 家里 学 做 菜 。 他 家 的 桌子 上 总是 有 好多 盘子 。 他 会 做 很多 常见 的 中国菜 ， 也 会 做 不同 国家 的 菜 。 后来 ， 他 有了 自己 的 饭馆 。 现在 他 是 店长 了 ！',
  en:'Lao Wang was a waiter at a restaurant. He was very interested in cooking. Every day after work he learned to cook at home. There were always lots of plates on his table. He can cook many common Chinese dishes and dishes from different countries too. Later he got his own restaurant. Now he’s the manager!'},
 ask:{q:'老王 以前 做 什么 工作 ？',a:'服务员',o:["老师", "司机"],en:'What was Lao Wang’s job before? Waiter.'},
 scenes:{
  lao(t){ kid(t,-68,{shirt:BLUE,a:96,ba:20+wave(t,.7,14),face:{look:4,open:.3}}); D.old(t,68,{shirt:RED,b:70,bb:60,face:{look:-4,eyes:'happy',hair:'#6E6A70'}}); },
  yuan(t){ D.waiter(t,-112,{s:.84,a:60,ba:70}); kid(t,0,{s:.84,shirt:RED,pants:INK,walk:t*7,a:50,ba:60}); txt('7',0,-72,28,WHITE); kid(t,112,{s:.84,shirt:BLUE,pants:INK}); box(88,-166,48,14,5,INK); box(84,-154,56,6,2,INK); },
  zi(t){ D.house(-88,0,.86); D.table(56,110,60); box(116,-104,9,104,2,WOOD); box(116,-46,52,9,2,WOOD); box(158,-40,8,40,2,WOOD); D.cup(56,-60,.7,BLUE); },
  zhangs(t){ [-128,128,-78,78].forEach((x,i)=>kid(t,x,{s:.58,shirt:WHITE,face:{look:x<0?4:-4}})); kid(t,0,{s:1.08,shirt:RED,a:60,ba:84,face:{eyes:'happy'}}); D.star(0,-256+wave(t,2,3),20,'#FF8A1F'); },
  butong(t){ D.apple(-84,-40,2.6); at(84,-46,0,2.0,()=>D.banana(0,0,.8)); line([[-20,-128],[20,-128]],9,INK); line([[-20,-106],[20,-106]],9,INK); line([[-14,-90],[14,-144]],8,RED); },
  changyong(t){ D.stack(0,-14,3,2.2); for(let i=0;i<5;i++) line([[-110+i*20,-218],[-110+i*20,-172]],i===4?0:7,INK); line([[-122,-176],[-38,-214]],7,RED); for(let i=0;i<4;i++) line([[30+i*20,-218],[30+i*20,-172]],7,INK); line([[18,-176],[102,-214]],7,RED); },
  ganxingqu(t){ kid(t,-76,{shirt:BLUE,a:64,ba:60,b:64,bb:60,face:{look:4,open:.4}}); D.book(76,-24,1.3,RED); [-1,1].forEach(d=>D.star(-76+d*15,-154,13+wave(t,.8,2),'#FF8A1F')); [0,.5].forEach(q=>{ const p=(t*.5+q)%1; fade(1-p,()=>heart(8,-150-p*60,.8,RED)); }); }
 }
});
