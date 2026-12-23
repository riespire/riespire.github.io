HSK.add({
 id:'3-particles',han:1,cover:'ba',
 words:{
  dehua:{p:'dehuà',m:'if (at the end of the condition)',s:'明天 下雨 的话 ， 我 就 不 去 了 。',en:'If it rains tomorrow, I won’t go.',
   gap:[['有 问题 [的话] ， 可以 问 我 。','把 被 吗','If you have questions, you can ask me.'],['你 累 [的话] ， 就 早点儿 睡 。','把 被 比','If you’re tired, go to bed a little earlier.']],
   right:['你 有 时间 的话 ， 就 来 吧 。','的话 你 有 时间 ， 就 来 吧 。','If you have time, come along.','的话 goes at the end of the “if” part.']},
  ba:{p:'bǎ',m:'puts the object before the verb',s:'请 把 门 关上 。',en:'Please close the door.',order:1,
   gap:[['请 [把] 书 放 在 桌子 上 。','被 的话 比','Please put the book on the table.'],['他 [把] 蛋糕 吃完 了 。','被 的话 很','He finished the cake.']],
   right:[['请 把 门 关上 。','请 关上 把 门 。','Please close the door.','Say 把 + the thing first, then the verb.'],['我 把 作业 做完 了 。','我 把 作业 做 。','I’ve finished my homework.','After 把, the verb needs a result, such as 完.']]},
  bei:{p:'bèi',m:'by (someone); “was done to”',s:'我 的 手机 被 他 拿走 了 。',en:'My phone was taken by him.',order:1,
   gap:[['蛋糕 [被] 弟弟 吃完 了 。','把 的话 比','The cake was finished by my little brother.'],['他 的 自行车 [被] 朋友 借走 了 。','把 的话 很','His bicycle was borrowed by a friend.']],
   right:['蛋糕 被 他 吃 了 。','他 被 蛋糕 吃 了 。','The cake was eaten by him.','The thing it happened to comes first. Whoever did it comes after 被.']}
 },
 story:{title:'蛋糕不见了',en1:'The cake is gone',s:'今天 是 我 的 生日 。 妈妈 把 蛋糕 放 在 桌子 上 ， 说 ： 想 吃 的话 ， 要 等 爸爸 回来 。 我 去 洗手 。 回来 的时候 ， 蛋糕 不见 了 ！ 蛋糕 被 谁 吃 了 ？ 我 看看 弟弟 ， 他 的 嘴 上 有 蛋糕 ！ 弟弟 说 ： 对不起 ， 我 把 它 吃完 了 。',
  en:'Today is my birthday. Mum put the cake on the table and said: if you want to eat it, you have to wait until Dad comes back. I went to wash my hands. When I came back, the cake was gone! Who ate it? I looked at my little brother: there was cake on his mouth! He said: sorry, I finished it.'},
 ask:{q:'蛋糕 被 谁 吃 了 ？',a:'弟弟',o:['爸爸','妈妈'],en:'Who ate the cake? The little brother.'},
 scenes:{
  dehua(t){ const c=cyc(t,6), r=c>1.6; box(-160,-250,150,150,6,WOOD); box(-150,-240,130,130,2,'#8AD4FF'); g.save(); g.beginPath(); g.rect(-150,-240,130,130); g.clip(); if(!r) D.sun(-85,-190,20,t); else { D.cloud(-88,-216,.8,'#8A8FA8'); D.rain(t,-150,-20,-204,-104,18); } g.restore(); line([[-85,-240],[-85,-110]],5,WOOD); line([[-150,-175],[-20,-175]],5,WOOD); kid(t,76,{shirt:RED,a:r?20:120,ba:r?0:30,b:r?20:36,face:{look:-5,mouth:r?'sad':'smile'}}); const [x,y]=H(76); if(!r) dot(x,y-18,19,WHITE); else dot(136,-19,19,WHITE); },
  ba(t){ const c=cyc(t,5), u=soft((c-1)/1), o=1-u; D.door(54,o); const x=lerp(-92,-56,seg(c,.2,.7)); kid(t,x,{shirt:RED,a:lerp(66,84,u),ba:8,walk:blip(c,.2,.9)?c*8:null,face:{look:5,eyes:u>.95&&c<4?'happy':undefined}}); if(blip(c,2,2.7)) [[-1,-150],[1,-150]].forEach(([d,y])=>rays(54+d*54,y,10,.7,3,INK,d>0?-.6:Math.PI-.6,d>0?.6:Math.PI+.6)); },
  bei(t){ const c=cyc(t,6), gone=c>1.7, x=c<1.4?lerp(190,24,soft(c/1.2)):lerp(24,210,soft((c-1.7)/2.2)); kid(t,-92,{shirt:BLUE,a:gone?70:58,ba:gone?20:30,b:gone?70:14,face:{look:gone?5:3,mouth:gone?'sad':'smile',open:gone&&c<3?.6:0}}); if(!gone){ const [X,Y]=H(-92); D.phone(X+4,Y+8,.42); } kid(t,x,{shirt:INK,pants:RED,b:gone?120:78,bb:gone?20:0,walk:blip(c,.05,1.2)||c>1.7?c*9:null,face:{look:gone?3:-4,mouth:'flat'}}); if(gone){ const [X,Y]=H(x,1,'L'); D.phone(X,Y+8,.42); } }
 }
});
