HSK.add({
 id:'3-sports-hobbies-2',cover:'xingqu',
 words:{
  xingqu:{p:'xìngqù',m:'interest',s:'你 有 什么 兴趣 ？',en:'What are your interests?',order:1,
   gap:['他 的 [兴趣] 很多 ， 比如 画画儿 和 唱歌 。','表演 声音 照片','He has many interests, for example drawing and singing.']},
  yinyue:{p:'yīnyuè',m:'music',s:'我 喜欢 一边 听 音乐 一边 做饭 。',en:'I like listening to music while cooking.',see:'照片 相机 故事',
   gap:['他 一边 跑步 一边 听 [音乐] 。','照片 相机 兴趣','He listens to music while running.']},
  shengyin:{p:'shēngyīn',m:'sound, voice',s:'请 说话 声音 大一点儿 。',en:'Please speak a bit louder.',order:1,
   gap:['外面 有 很 大 的 [声音] ， 我 睡不着 。','照片 相机 兴趣','There’s a loud noise outside and I can’t sleep.']},
  biaoyan:{p:'biǎoyǎn',m:'perform; performance',s:'她 的 表演 很 好看 。',en:'Her performance was great.',order:1,see:'相机 照片 故事',
   gap:['她 在 晚会 上 [表演] 唱歌 。','兴趣 声音 相机','She sings at the party.']},
  jiemu:{p:'jiémù',m:'programme, show',s:'这个 电视 节目 很 有意思 。',en:'This TV programme is really interesting.',order:1,
   gap:['这个 电视 [节目] 太 长 了 。','相机 兴趣 照片','This TV programme is too long.']},
  gushi:{p:'gùshi',m:'story',s:'妈妈 给 我 讲 了 一个 故事 。',en:'Mum told me a story.',order:1,see:'相机 照片 音乐',
   gap:['睡觉 以前 ， 妈妈 给 我 讲 [故事] 。','声音 相机 兴趣','Mum tells me a story before I go to sleep.']},
  paizhao:{p:'pāizhào / zhàoxiàng / zhào',m:'take a photo',s:'我们 在 这儿 拍照 吧 。',en:'Let’s take a photo here.',order:1,
   gap:['这里 很 漂亮 ， 我们 [拍照] 吧 。','照片 相机 声音','It’s beautiful here, let’s take a photo.'],
   right:['我 拍了 一 张 照片 。','我 拍照 了 一 张 照片 。','I took a photo.','拍照 already contains 照. Say 拍 + 一张照片.']},
  xiangji:{p:'xiàngjī',m:'camera',s:'我 买了 一个 新 相机 。',en:'I bought a new camera.',order:1,see:'照片 音乐 故事',
   gap:['我 用 新 [相机] 拍了 很多 照片 。','声音 兴趣 节目','I took many photos with my new camera.']},
  zhaopian:{p:'zhàopiàn',m:'photo',s:'这 张 照片 拍得 真好 。',en:'This photo is really good.',order:1,see:'相机 音乐 故事',
   gap:['墙上 有 一 张 [照片] 。','相机 声音 音乐','There’s a photo on the wall.']}
 },
 match:'yinyue biaoyan gushi xiangji zhaopian',
 story:{title:'我的新相机',en1:'My new camera',s:'我 的 兴趣 是 拍照 。 上个月 ， 我 买了 一个 新 相机 。 昨天 的 晚会 有 很多 节目 。 一个 女孩儿 表演 唱歌 ， 她 的 声音 很 好听 ， 音乐 也 很 美 。 我 拍了 一百 张 照片 ！ 回家 以后 ， 我 打开 相机 ： 每张 照片 上 都是 前面 那个 人 的 头 ！ 我 把 这个 故事 告诉 了 朋友 ， 他们 都 笑 了 。',
  en:'My hobby is taking photos. Last month I bought a new camera. There were many performances at the party yesterday. A girl sang. Her voice was lovely and the music was beautiful too. I took a hundred photos! At home I turned on the camera: every photo showed the head of the person in front of me! I told my friends this story and they all laughed.'},
 ask:{q:'照片 上 有 什么 ？',a:'前面 那个 人 的 头',o:["唱歌 的 女孩儿", "新 相机"],en:'What’s in the photos? The head of the person in front.'},
 scenes:{
  xingqu(t){ kid(t,0,{shirt:RED,a:96,ba:60,b:96,bb:60,face:{eyes:'happy'}}); const it=[()=>D.note(0,10,1.3,INK),()=>D.ball(0,0,17,'foot'),()=>D.cam(0,16,.34),()=>D.book(0,20,.44,BLUE),()=>fill('M-18-8Q0-30 18-8Q22 14 4 14Q-2 6-10 12Q-24 8-18-8z','#FF9FC0')]; it.forEach((f,i)=>{ const a=Math.PI+(i+.5)*Math.PI/5; at(Math.cos(a)*142,-128+Math.sin(a)*118+wave(t,2,5,i*.2),0,1,()=>{ dot(0,0,30,WHITE); f(); }); }); },
  yinyue(t){ for(let i=0;i<5;i++) line([[-170,-196+i*20],[170,-196+i*20]],3,INK); [[-120,-130],[-60,-160],[0,-140],[60,-180],[120,-150]].forEach(([x,y],i)=>D.note(x,y+Math.abs(wave(t,1.2,9,i*.2)),1.7,[RED,INK,BLUE,INK,RED][i])); box(-52,-74,104,60,8,INK); [-24,24].forEach(x=>{ dot(x,-44,19+Math.abs(wave(t,.6,2)),GREY); dot(x,-44,9,DARK); }); },
  shengyin(t){ at(-60,-130,0,1.5,()=>fill('M-34-18H-10L26-48V48L-10 18H-34z',INK)); [0,1,2].forEach(i=>fade(.35+.65*Math.max(0,Math.sin(t*5-i)),()=>arc(-20,-130,54+i*34,-.7,.7,11,RED))); },
  biaoyan(t){ box(-180,-24,360,24,0,WOOD); fill('M-180-290H-96Q-104-150-150-24H-180z',RED); fill('M180-290H96Q104-150 150-24H180z',RED); fade(.35,()=>fill('M-20-290H20L92-20H-92z',WHITE)); D.mum(t,0,{y:-20,s:.98,shirt:BLUE,pants:'#7C5BA8',a:100+wave(t,1.6,26),b:100-wave(t,1.6,26),face:{open:.4,eyes:'happy'}}); [-66,-22,24,68].forEach((x,i)=>dot(x,-2,13,HAIR)); },
  jiemu(t){ box(-150,-258,300,190,14,INK); box(-138,-246,276,166,4,'#8AD4FF'); D.behind(80,()=>{ kid(t,-56,{s:.8,y:-46,shirt:RED,a:80,ba:40+wave(t,.8,18),face:{open:.4,eyes:'happy'}}); D.mum(t,50,{s:.8,y:-46,shirt:YEL,b:80,bb:40,face:{open:.3*Math.abs(Math.sin(t*6))}}); }); box(-138,-102,276,22,0,RED); dot(-122,-91,6,WHITE); box(-70,-68,140,14,3,INK); box(-86,-12,172,10,3,INK); box(-10,-60,20,52,0,INK); },
  gushi(t){ D.open(0,-16,1.75); [[-86,-190,()=>D.house(0,0,.5,'#FFE7C2')],[0,-170,()=>D.dog(0,0,.72,t)],[86,-200,()=>D.moon(0,-20,22)]].forEach(([x,y,f],i)=>{ const u=pop(cyc(t,6),.3+i*.5); at(x,y+wave(t,2.4,5,i*.3),0,Math.max(.5,u),f); }); for(let i=0;i<5;i++) D.star(-110+i*56,-126+wave(t,1.8,7,i*.2),8,WHITE,i); },
  paizhao(t){ const f=cyc(t,2.4)>2.1; kid(t,-96,{shirt:BLUE,a:60,ba:92,b:30,bb:120,face:{look:4,eyes:'shut'}}); D.cam(-62,-134,.62,f); [[64,RED],[126,YEL]].forEach(([x,c],i)=>(i?D.mum:kid)(t,x,{s:.8,shirt:c,a:i?20:150,b:i?150:20,face:{eyes:'happy',look:-3}})); if(f) fade(.6,()=>{ g.fillStyle=WHITE; g.fillRect(-400,-500,800,520); }); },
  xiangji(t){ at(0,-40,wave(t,3,2),1.95,()=>D.cam(0,0,1,cyc(t,2.6)<.4)); },
  zhaopian(t){ D.photo(-62,-44,1.15,-9,()=>{ D.peak(-10,44,62); D.sun(34,-70,9,0); }); D.photo(64,-36,1.35,6+wave(t,2.8,2),()=>{ kid(t,-18,{s:.42,shirt:RED,face:{eyes:'happy'}}); D.mum(t,20,{s:.42,shirt:YEL,face:{eyes:'happy'}}); }); }
 }
});
