/* The index: every level, branch and topic of the HSK mind maps, with the number of words in each.
   To add a chapter: write data/<id>.js, put its clips in audio/<folder>/, then list it in CHAPTERS. */
const TOC={
1:{words:300,groups:{
 'Pronouns & question words':'Personal pronouns 13|This & that 12|Question words 11',
 'Numbers & measure words':'Numbers 16|Measure words 10|Amounts 7',
 'Grammar words':'Conjunctions 1|Prepositions 2|Adverbs 12|Particles 5|Modal verbs 5',
 'Verbs':'Being & having 3|Daily life 10|School & work 11|Going places 7|Talking 7|Seeing, hearing, knowing 8|Feelings 2|Doing & buying 4|Health & weather 3',
 'Nouns':'People & family 24|Time 25|Places 16|Directions 8|Food & drink 16|Things 17|Language & school 8|Weather, animals, health 6',
 'Adjectives':'Size, amount, time 7|Feeling & quality 11|好 + verb words 4',
 'Everyday phrases':'Greetings & goodbyes 4|Thanks & sorry 5'}},
2:{words:200,groups:{
 'Grammar words':'Particles 4|Conjunctions 6|Pronouns & question words 7|Prepositions 6|Adverbs 11|Measure words & numbers 6|Direction complements 13|Position words 12',
 'Vocabulary by topic':'Family & people 10|Body & health 9|Food & drink 7|Colours 5|Time & occasions 6|School & study 15|Places around town 12|Transport & travel 11|Sports & hobbies 13|Weather & nature 4|Everyday actions 23|Describing things 12|Things & handy phrases 5'}},
3:{words:500,groups:{
 'Grammar words':'Adverbs: time & frequency 18|Adverbs: degree 7|Adverbs & modals: certainty 16|Conjunctions 8|Particles & markers 3|Prepositions 6|Measure words 16|Pronouns & quantity words 9|Word parts & set phrases 7',
 'Daily life':'People & family 24|Body & health 18|Home & housework 21|Food & drink 22|Clothes, money & things 19|Travel & transport 24|Places & directions 16|Time & holidays 17|Sports & hobbies 18|Common verbs 18',
 'School & work':'School 17|Study & exams 18|Work & communication 12|Tech & media 10',
 'World & nature':'Society & change 17|Nature & weather 12|Animals 7',
 'Feelings & thinking':'Feelings 15|Traits & judgement 8|Thinking & deciding 19'}},
4:{words:1000,groups:{
 'Grammar words':'Pronouns 11|Measure words 17|Prepositions 13|Conjunctions 17|Adverbs 62|Particles, interjections & suffixes 8|Numbers 2|Position words 11',
 'People & feelings':'Family & people 26|Body & health 34|Feelings & personality 56',
 'Daily life':'Food & drink 38|Home, clothes & things 38|Time & dates 41|Money & shopping 38',
 'Study & work':'School & study 55|Work & jobs 49',
 'Out & about':'Travel & transport 41|Places & directions 30|Nature & weather 38',
 'Society & leisure':'Sports, shows & arts 48|Internet, media & tech 24|Social life & talking 55|Society & rules 19',
 'Abstract words':'Ideas & thinking 70|Common actions 63|Change & amount 46|Describing things 69'}}
};
const CHAPTERS=[
 {id:'3-body-health-1',level:3,topic:'Body & health',name:'The body',audio:'3-body-health',
  words:{ai:'矮',pang:'胖 / 瘦',shengao:'身高',erduo:'耳朵',lian:'脸',zui:'嘴',ya:'牙',toufa:'头发',jiao:'脚',tui:'腿'}},
 {id:'3-body-health-2',level:3,topic:'Body & health',name:'At the doctor',audio:'3-body-health',
  words:{ganmao:'感冒',fashao:'发烧',bingren:'病人',zhan:'站',jiancha:'检查',zhuyuan:'住院 / 出院',jiankang:'健康',duanlian:'锻炼'}},
 {id:'3-adverbs-degree',level:3,topic:'Adverbs: degree',name:'How much?',audio:'3-adverbs-degree',
  words:{geng:'更',ji:'极',ting:'挺',tebie:'特别',bijiao:'比较',jihu:'几乎',chabuduo:'差不多'}},
 {id:'3-conjunctions',level:3,topic:'Conjunctions',name:'If, but, or',audio:'3-conjunctions',
  words:{keshi:'可 / 可是',huozhe:'或 / 或者',biru:'比如',ruguo:'如果',budan:'不但…而且',yue:'越…越',zhiyao:'只要…就',zhiyou:'只有…才'}},
 {id:'3-particles',level:3,topic:'Particles & markers',name:'把, 被 and 的话',audio:'3-particles',
  words:{dehua:'的话',ba:'把',bei:'被'}},
 {id:'3-food-drink-1',level:3,topic:'Food & drink',name:'At the table',audio:'3-food-drink',
  words:{e:'饿 / 饱',ke:'渴',waimai:'外卖',caidan:'菜单',wan:'碗',kuaizi:'筷子',shaozi:'勺子',panzi:'盘子',pingzi:'瓶子',chang:'尝',qingke:'请客'}},
 {id:'3-food-drink-2',level:3,topic:'Food & drink',name:'Sweet and fresh',audio:'3-food-drink',
  words:{xigua:'西瓜',xiangjiao:'香蕉',xinxian:'新鲜',dangao:'蛋糕',tang:'糖',tian:'甜',bingjiling:'冰激凌',fangbianmian:'方便面',yinliao:'饮料',kuangquanshui:'矿泉水',pijiu:'啤酒 / 酒'}},
 {id:'3-home-housework-1',level:3,topic:'Home & housework',name:'Around the home',audio:'3-home-housework',
  words:{fangzi:'房子',xiaoqu:'小区',anjing:'安静',louti:'楼梯',dianti:'电梯',wuzi:'屋子',weishengjian:'卫生间',shafa:'沙发',shi:'室',banjia:'搬 / 搬家'}},
 {id:'3-home-housework-2',level:3,topic:'Home & housework',name:'Housework',audio:'3-home-housework',
  words:{ganjing:'干净 / 脏',dasao:'打扫',sao:'扫',xiyiji:'洗衣机',bingxiang:'冰箱',kongtiao:'空调',deng:'灯',dian:'电',yashua:'牙刷',shua:'刷',xizao:'洗澡'}},
 {id:'3-school-1',level:3,topic:'School',name:'School life',audio:'3-school',
  words:{xiaoyuan:'校园',chuzhong:'初中',nianji:'年级',banji:'班级',xueqi:'学期',xiaozhang:'校长',chidao:'迟到',fangxue:'放学',liuxue:'留学 / 留学生'}},
 {id:'3-school-2',level:3,topic:'School',name:'On the desk',audio:'3-school',
  words:{tushuguan:'图书馆',heiban:'黑板',qianbi:'铅笔',zhi:'纸',keben:'课本 / 课文',bijiben:'笔记本',cidian:'词典 / 字典',mingdan:'名单'}},
 {id:'3-work-communication',level:3,topic:'Work & communication',name:'At the office',audio:'3-work-communication',
  words:{bangongshi:'办公室',jingli:'经理',tongshi:'同事',huiyi:'会议 / 开会 / 会',gongzuori:'工作日',yaoqiu:'要求',ban:'办 / 干',wancheng:'完成',jihui:'机会',fuwu:'服务',qingjia:'请假',xiujia:'休假'}},
 {id:'3-tech-media',level:3,topic:'Tech & media',name:'Online and in print',audio:'3-tech-media',
  words:{kaiji:'开机 / 关机',haoma:'号码',erji:'耳机',xinwen:'新闻',baozhi:'报纸',dianzishu:'电子书',wangzhan:'网站',youjian:'邮件 / 邮箱',shoudao:'收到',xin:'信'}}
];
