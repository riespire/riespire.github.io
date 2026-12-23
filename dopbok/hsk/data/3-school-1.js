HSK.add({
 id:'3-school-1',cover:'xiaoyuan',
 words:{
  xiaoyuan:{p:'xiàoyuán',m:'campus, school grounds',s:'我们 的 校园 很 漂亮 。',en:'Our campus is very beautiful.',see:'校长 学期 迟到',order:1,
   gap:['[校园] 里 有 很多 树 和 花 。','学期 年级 校长','There are many trees and flowers on the campus.']},
  chuzhong:{p:'chūzhōng',m:'junior high school',s:'我 弟弟 在 上 初中 。',en:'My younger brother is in junior high school.',order:1,
   gap:['我 弟弟 十三 岁 ， 在 上 [初中] 。','年级 学期 校长','My younger brother is thirteen and goes to junior high school.']},
  nianji:{p:'niánjí',m:'grade, year',s:'你 上 几 年级 ？',en:'What year are you in?',order:1,
   gap:['我 女儿 七 岁 ， 上 一 [年级] 。','初中 学期 校长','My daughter is seven and in first grade.']},
  banji:{p:'bānjí',m:'class (a group of students)',s:'我们 班级 有 三十 个 学生 。',en:'There are thirty students in our class.',see:'迟到 留学 学期',order:1,
   gap:['我们 [班级] 有 二十 个 男生 ， 十五 个 女生 。','学期 校长 留学','Our class has twenty boys and fifteen girls.']},
  xueqi:{p:'xuéqī',m:'semester, term',s:'这个 学期 我 有 五 门 课 。',en:'I have five courses this semester.',see:'校长 班级 校园',order:1,alt:['我 这个 学期 有 五 门 课'],
   gap:['一 年 有 两 个 [学期] 。','校园 年级 校长','There are two semesters in a year.']},
  xiaozhang:{p:'xiàozhǎng',m:'principal, head teacher',s:'校长 在 开会 。',en:'The principal is in a meeting.',see:'留学生 学期 校园',order:1,
   gap:['我们 学校 的 [校长] 是 一 位 女 老师 。','校园 学期 年级','The principal of our school is a woman teacher.']},
  chidao:{p:'chídào',m:'to be late',s:'对不起 ， 我 迟到 了 。',en:'Sorry, I’m late.',see:'放学 留学 校长',
   gap:['八点 上课 ， 他 八点十分 才 来 ， 他 [迟到] 了 。','放学 留学 休息','Class starts at eight and he only came at ten past eight. He was late.'],
   right:['我 迟到 了 十分钟 。','我 十分钟 迟到 了 。','I was ten minutes late.','How long something lasts goes after the verb.']},
  fangxue:{p:'fàngxué',m:'school finishes for the day',s:'放学 以后 我们 去 打球 。',en:'After school we’re going to play ball.',see:'迟到 留学 学期',order:1,alt:['我们 放学 以后 去 打球'],
   gap:['我们 下午 四点 [放学] ， 然后 回家 。','迟到 留学 年级','School finishes at four in the afternoon, then we go home.']},
  liuxue:{p:'liúxué / liúxuéshēng',m:'to study abroad / international student',s:'我 想 去 中国 留学 。',en:'I want to study in China.',see:'放学 迟到 班级',order:1,
   gap:['他 是 [留学生] ， 从 美国 来 中国 学习 。','校园 初中 班级','He is an international student who came from America to study in China.']}
 },
 match:'xiaoyuan xueqi xiaozhang chidao banji',
 story:{title:'新同学大卫',en1:'David, the new student',s:'我 上 初中 二 年级 。 我们 班级 有 四十 个 学生 。 这个 学期 来了 一 位 留学生 ， 他 叫 大卫 。 第一天 ， 他 不 认识 路 ， 在 校园 里 走了 半 个 小时 ， 所以 迟到 了 。 他 在 门口 看见 一 位 老人 ， 问 ： 你好 ， 你 也 是 学生 吗 ？ 老人 笑 了 ： 不 ， 我 是 校长 。 放学 以后 ， 大卫 告诉 了 我 这 件 事 。',
  en:'I’m in the second year of junior high school. There are forty students in our class. This semester an international student came. His name is David. On the first day he didn’t know the way and walked around the campus for half an hour, so he was late. At the entrance he saw an old man and asked: hello, are you a student too? The old man laughed: no, I’m the principal. After school David told me about it.'},
 ask:{q:'大卫 为什么 迟到 了 ？',a:'他 不 认识 路',o:['他 起床 太 晚 了','他 在 开会'],en:'Why was David late? He didn’t know the way.'},
 scenes:{
  xiaoyuan(t){ box(-180,-20,360,20,0,GREEN); D.block(0,-20,196,150,WHITE,.4); fill('M-62-170L0-212L62-170z',RED); D.clock(0,-184,15,9,20); box(-18,-72,36,52,2,WOOD); D.tree(-138,-14,1.15); D.tree(138,-14,1.15); line([[0,-212],[0,-262]],4,INK); fill(`M2-262Q18-${268+wave(t,1.3,4)} 40-258V-238Q18-${246+wave(t,1.3,4)} 2-240z`,BLUE); [-74,-46,58,88].forEach((x,i)=>{ dot(x,-24+wave(t,2,1,i*.3),7,i%2?'#FF9FC0':YEL); }); kid(t,wave(t,14,120),{s:.42,walk:t*7,shirt:RED}); },
  chuzhong(t){ [[-112,.56,BLUE],[-8,.84,RED],[108,1.06,BLUE]].forEach(([x,s,c],i)=>kid(t,x,{s:s*.92,shirt:i===1?RED:WHITE,pants:i===1?INK:BLUE,a:i===1?150+wave(t,.8,10):14,face:{look:i<1?3:i>1?-3:0,mouth:'smile',eyes:i===1?'happy':undefined}})); const y=-234+wave(t,1.4,6); D.arrow(-8,y-26,-8,y,8,INK); txt('13',-60,-196,38); },
  nianji(t){ const k=Math.floor(cyc(t,6)); for(let i=0;i<6;i++){ const on=i===k, h=34+i*26; box(-168+i*56,-h,52,h,3,on?RED:WHITE); txt(String(i+1),-142+i*56,-h+26,24,on?WHITE:INK); } const i=k,u=Math.abs(Math.sin(cyc(t,1)*Math.PI)); kid(t,-142+i*56,{s:.5,y:-(34+i*26)-u*14,shirt:BLUE,face:{eyes:'happy'}}); },
  banji(t){ D.board(0,-168,210,96); [[-112,-50],[-38,-50],[38,-50],[112,-50],[-76,0],[0,0],[76,0]].forEach(([x,y],i)=>{ const up=i===2||i===4; kid(t,x,{s:.58,y:y-8,leg:18,shirt:[RED,BLUE,YEL,WHITE][i%4],pants:INK,a:up?168:16,b:16,face:{long:i%2?.34:0,look:wave(t,3,2,i*.2)}}); }); },
  xueqi(t){ const c=cyc(t,5), k=Math.min(4,Math.floor(c/.9)); for(let i=0;i<5;i++){ const x=(i%3-1)*108+(i>2?54:0), y=i<3?-140:-22; at(x,y,0,i===k?1.12:1,()=>{ D.cal(0,0,1,String(['9','10','11','12','1'][i]),i<=k?RED:GREY); }); if(i<k) D.tick(x+38,y-6,.7); } D.arrow(-150,-260,lerp(-150,150,clamp(c/4.4)),-260,8,INK); },
  xiaozhang(t){ D.old(t,-34,{s:1.1,shirt:INK,pants:INK,a:64,ba:42+wave(t,1.6,8),face:{open:.2+.2*Math.max(0,Math.sin(t*6))}}); at(-34,0,0,1.1,()=>{ fill('M-6-124H6L9-94L0-84L-9-94z',RED); }); D.block(122,0,84,150,WHITE,.4); fill('M76-150L122-186L168-150z',RED); [-15,15].forEach(d=>arc(-34+d*1.1,-176,12,0,TAU,3,INK)); },
  chidao(t){ const c=cyc(t,4.2), x=lerp(-150,70,clamp(c/3)); D.clock(108,-212,48,8,10); D.door(128,.0,70,140); kid(t,x,{s:.94,lean:9,walk:c<3?c*13:null,shirt:RED,a:60+Math.sin(c*13)*30,ba:60,b:-50+Math.sin(c*13)*30,bb:-50,face:{open:.6,look:4}}); [0,1,2].forEach(i=>c<3&&line([[x-60-i*8,-60-i*34],[x-100-i*8,-60-i*34]],5,INK)); [0,.5].forEach(q=>{ const p=(t*1.2+q)%1; fade(1-p,()=>at(x-46-p*20,-176+p*30,20,.7,()=>fill('M0-12C9 2 8 11 0 11C-8 11-9 2 0-12z',WHITE))); }); },
  fangxue(t){ D.block(-104,0,140,176,WHITE,.3); D.clock(-104,-150,21,4,0); box(-122,-58,36,58,2,DARK); [[0,RED],[1.1,BLUE],[2.2,WHITE]].forEach(([q,c],i)=>{ const p=((t+q+.8)/3.3)%1, x=lerp(-96,190,p); kid(t,x,{s:.62,walk:t*10+i,y:-Math.abs(Math.sin(t*5+i))*7,shirt:c,pants:INK,a:150,b:30,face:{eyes:'happy',open:.4,long:i===1?.36:0}}); }); D.sun(120,-240,20,t); },
  liuxue(t){ dot(20,-96,88,BLUE); g.save(); g.beginPath(); g.arc(20,-96,88,0,TAU); g.clip(); const m=wave(t,16,16); fill(`M${-66+m}-150Q${-30+m}-190 ${10+m}-160Q${24+m}-120 ${-14+m}-108Q${-40+m}-90 ${-56+m}-110z`,GREEN); fill(`M${28+m}-104Q${70+m}-140 ${110+m}-110Q${116+m}-60 ${70+m}-44Q${40+m}-60 ${28+m}-104z`,GREEN); fill(`M${-40+m}-60Q${-10+m}-80 ${4+m}-46Q${-8+m}-14 ${-30+m}-24z`,GREEN); g.restore(); const a=-2.1+cyc(t,5)/5*1.9, r=122; at(20+Math.cos(a)*r,-96+Math.sin(a)*r,a*180/Math.PI+90,1.05,()=>{ fill('M-34-4Q-34-13-20-13H22Q38-10 38-3Q36 4 22 4H-24z',WHITE); fill('M-6-6L-22 20H-10L14-4z',GREY); fill('M-34-6L-42-24H-32L-20-10z',RED); }); kid(t,-122,{s:.74,shirt:RED,a:110,ba:50+wave(t,1,12),face:{eyes:'happy'}}); }
 }
});
