import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

export const METAPHYSICS_SCENARIOS: Record<string, Scenario> = {
  'METAPHYSICS_START': {
    id: 'METAPHYSICS_START',
    text: '你决定投身玄学事业。这年头，只有玄学才是最确定的未来。',
    visualStyle: 'temple',
    leftChoice: { text: '摆摊算命', nextCardId: 'META_S1_N_TAROT', effects: { money: -500, san: +10 } },
    rightChoice: { text: '网络占卜', nextCardId: 'META_S1_N_TAROT', effects: { money: -200, san: +5 } }
  },

  // ==========================================================================
  // STAGE 1: 摆摊算命 (Street Fortune Teller)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'META_S1_N_TAROT': {
    id: 'META_S1_N_TAROT',
    text: '第一位客人是个失恋的女生，想算算前任会不会回头。',
    visualStyle: 'street',
    leftChoice: { text: '安慰她（心理疏导）', nextCardId: '', effects: { money: +50, reputation: +5 } },
    rightChoice: { text: '吓唬她（有血光之灾）', nextCardId: '', effects: { money: +200, san: -5 } }
  },
  'META_S1_N_CHEN': {
    id: 'META_S1_N_CHEN',
    text: '城管来了！你的摊位摆在了盲道上。',
    visualStyle: 'street',
    leftChoice: { text: '提桶跑路', nextCardId: '', effects: { hair: -5, money: 0 } },
    rightChoice: { text: '给城管算一卦', nextCardId: '', effects: { money: -100, reputation: +10 } }
  },
  'META_S1_N_CAT': {
    id: 'META_S1_N_CAT',
    text: '一只黑猫跳到了你的摊位上，不肯走。',
    visualStyle: 'pet',
    leftChoice: { text: '这是灵宠！收养', nextCardId: '', effects: { money: -100, san: +20 } },
    rightChoice: { text: '赶走', nextCardId: '', effects: { san: -5 } }
  },
  'META_S1_N_LOVE': {
    id: 'META_S1_N_LOVE',
    text: '有人问你：“大师，我什么时候能发财？”',
    visualStyle: 'street',
    leftChoice: { text: '看你面相（说好话）', nextCardId: '', effects: { money: +20, reputation: +2 } },
    rightChoice: { text: '推荐转运珠', nextCardId: '', effects: { money: +500, reputation: -5 } }
  },
  'META_S1_N_NAME': {
    id: 'META_S1_N_NAME',
    text: '新手父母想给孩子起个名字，要求“五行缺金”。',
    visualStyle: 'book',
    leftChoice: { text: '翻字典查', nextCardId: '', effects: { money: +100, hair: -2 } },
    rightChoice: { text: '叫“鑫鑫”', nextCardId: '', effects: { money: +50, reputation: -2 } }
  },
  'META_S1_N_GHOST': {
    id: 'META_S1_N_GHOST',
    text: '路人说看到你背后有东西，你心里发毛。',
    visualStyle: 'noir',
    leftChoice: { text: '自己给自己算一卦', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '相信科学', nextCardId: '', effects: { san: +5 } }
  },
  'META_S1_N_PROGRAMMER': {
    id: 'META_S1_N_PROGRAMMER',
    text: '一个秃头程序员来问：“大师，我的代码为什么老有Bug？”',
    visualStyle: 'tech',
    leftChoice: { text: '这是风水问题（开光服务器）', nextCardId: '', effects: { money: +1000, reputation: +5 } },
    rightChoice: { text: '建议重构', nextCardId: '', effects: { money: 0, reputation: -5 } }
  },
  'META_S1_N_STOCK': {
    id: 'META_S1_N_STOCK',
    text: '大妈问你明天股市涨跌。',
    visualStyle: 'street',
    leftChoice: { text: '红！绝对红！', nextCardId: '', effects: { money: +50, reputation: -10 } },
    rightChoice: { text: '天机不可泄露', nextCardId: '', effects: { reputation: +5 } }
  },
  'META_S1_N_RAIN': {
    id: 'META_S1_N_RAIN',
    text: '突然下起大雨，你的摊位要被淹了。',
    visualStyle: 'street',
    leftChoice: { text: '雨中坚守（诚意）', nextCardId: '', effects: { hair: -5, reputation: +10 } },
    rightChoice: { text: '收摊回家', nextCardId: '', effects: { san: +5, money: 0 } }
  },
  'META_S1_N_COMPETITOR': {
    id: 'META_S1_N_COMPETITOR',
    text: '隔壁摊位的瞎子大师说你抢了他生意。',
    visualStyle: 'street',
    leftChoice: { text: '斗法！', nextCardId: '', effects: { san: -10, reputation: +5 } },
    rightChoice: { text: '讲道理', nextCardId: '', effects: { san: +5 } }
  },
  'META_S1_N_BOOK': {
    id: 'META_S1_N_BOOK',
    text: '在地摊上看到一本《周易》残卷。',
    visualStyle: 'book',
    leftChoice: { text: '买下来研读', nextCardId: '', effects: { money: -50, san: +10 } },
    rightChoice: { text: '我不信书', nextCardId: '', effects: { san: -2 } }
  },
  'META_S1_N_DREAM': {
    id: 'META_S1_N_DREAM',
    text: '昨晚梦见彩票号码，要不要买？',
    visualStyle: 'home',
    leftChoice: { text: '买！相信直觉', nextCardId: '', effects: { money: -10, san: +5 } },
    rightChoice: { text: '梦是反的', nextCardId: '', effects: { san: +2 } }
  },

  // --- KEY POOL (4 Cards) ---
  'META_S1_K_PATH': {
    id: 'META_S1_K_PATH',
    text: '你发现单纯算命赚不到大钱，必须确立自己的“道”。',
    visualStyle: 'temple',
    leftChoice: { 
      text: '心理咨询路线', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.PSYCHOLOGY_MASTER, money: +200, reputation: +10 } 
    },
    rightChoice: { 
      text: '神秘主义路线', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.MYSTIC_BELIEVER, san: -10, reputation: +20 } 
    }
  },
  'META_S1_K_TOOL': {
    id: 'META_S1_K_TOOL',
    text: '工欲善其事，必先利其器。你需要一件镇摊之宝。',
    visualStyle: 'antique',
    leftChoice: { 
      text: '淘宝批发的八卦镜', 
      nextCardId: '', 
      effects: { money: -50, reputation: -5 } 
    },
    rightChoice: { 
      text: '祖传（旧货市场）罗盘', 
      nextCardId: '', 
      effects: { money: -500, reputation: +15 } 
    }
  },
  'META_S1_K_STYLE': {
    id: 'META_S1_K_STYLE',
    text: '怎么包装自己？形象很重要。',
    visualStyle: 'street',
    leftChoice: { 
      text: '仙风道骨（道袍）', 
      nextCardId: '', 
      effects: { money: -200, reputation: +10 } 
    },
    rightChoice: { 
      text: '平易近人（便装）', 
      nextCardId: '', 
      effects: { reputation: +5 } 
    }
  },
  'META_S1_K_MENTOR': {
    id: 'META_S1_K_MENTOR',
    text: '有个老头说你看上去骨骼惊奇，想收你为徒。',
    visualStyle: 'temple',
    leftChoice: { 
      text: '拜师学艺', 
      nextCardId: '', 
      effects: { san: +10, money: -1000 } 
    },
    rightChoice: { 
      text: '我是自学成才', 
      nextCardId: '', 
      effects: { reputation: +10 } 
    }
  },

  // ==========================================================================
  // STAGE 2: 网络大师 (Cyber Guru)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'META_S2_N_TIKTOK': {
    id: 'META_S2_N_TIKTOK',
    text: '你在抖音发了第一条视频：“这三种面相的人不能交”。',
    visualStyle: 'mobile',
    leftChoice: { text: '买流量推广', nextCardId: '', effects: { money: -500, reputation: +50 } },
    rightChoice: { text: '自然发酵', nextCardId: '', effects: { reputation: +5 } }
  },
  'META_S2_N_FILTER': {
    id: 'META_S2_N_FILTER',
    text: '直播时滤镜掉了，露出了你的黑眼圈。',
    visualStyle: 'mobile',
    leftChoice: { text: '说是通灵通的', nextCardId: '', effects: { reputation: +10, san: -5 } },
    rightChoice: { text: '尴尬下播', nextCardId: '', effects: { reputation: -10 } }
  },
  'META_S2_N_APP': {
    id: 'META_S2_N_APP',
    text: '开发一个“AI算命”小程序？',
    visualStyle: 'tech',
    leftChoice: { text: '开发！躺赚', nextCardId: '', effects: { money: -5000, reputation: +20 } },
    rightChoice: { text: '人工才准', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S2_N_CRYPTO_LUCK': {
    id: 'META_S2_N_CRYPTO_LUCK',
    text: '币圈大佬找你算比特币走势。',
    visualStyle: 'crypto',
    leftChoice: { text: '看涨（蒙一个）', nextCardId: '', effects: { money: +10000, reputation: -20 } },
    rightChoice: { text: '不碰那个', nextCardId: '', effects: { reputation: +5 } }
  },
  'META_S2_N_WATER': {
    id: 'META_S2_N_WATER',
    text: '粉丝想买你的“转运圣水”（其实是矿泉水）。',
    visualStyle: 'water',
    leftChoice: { text: '99元一瓶卖给他', nextCardId: '', effects: { money: +99, san: -10 } },
    rightChoice: { text: '劝他多喝热水', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S2_N_COLLAB': {
    id: 'META_S2_N_COLLAB',
    text: '美妆博主想和你联动：“开运妆容”。',
    visualStyle: 'beauty',
    leftChoice: { text: '接！', nextCardId: '', effects: { money: +2000, reputation: +20 } },
    rightChoice: { text: '太Low了', nextCardId: '', effects: { reputation: -5 } }
  },
  'META_S2_N_KEYBOARD': {
    id: 'META_S2_N_KEYBOARD',
    text: '网上有人扒你的黑历史，说你是骗子。',
    visualStyle: 'chaos',
    leftChoice: { text: '发律师函', nextCardId: '', effects: { money: -1000, san: -5 } },
    rightChoice: { text: '说是渡劫', nextCardId: '', effects: { reputation: +10, san: +5 } }
  },
  'META_S2_N_PDF': {
    id: 'META_S2_N_PDF',
    text: '把你的算命心得整理成PDF卖课？',
    visualStyle: 'book',
    leftChoice: { text: '卖！知识付费', nextCardId: '', effects: { money: +5000, reputation: -5 } },
    rightChoice: { text: '免费分享', nextCardId: '', effects: { reputation: +20 } }
  },
  'META_S2_N_CONSULT': {
    id: 'META_S2_N_CONSULT',
    text: '深夜连麦，对面传来诡异的声音。',
    visualStyle: 'noir',
    leftChoice: { text: '挂断保平安', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '探究到底', nextCardId: '', effects: { san: -20, reputation: +50 } }
  },
  'META_S2_N_DATA': {
    id: 'META_S2_N_DATA',
    text: '后台数据显示，你的粉丝主要是00后。',
    visualStyle: 'tech',
    leftChoice: { text: '搞星座塔罗', nextCardId: '', effects: { money: +1000 } },
    rightChoice: { text: '坚持传统八字', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S2_N_SERVER': {
    id: 'META_S2_N_SERVER',
    text: '算命网站流量太大，服务器崩了。',
    visualStyle: 'tech',
    leftChoice: { text: '扩容服务器', nextCardId: '', effects: { money: -2000 } },
    rightChoice: { text: '说是天意', nextCardId: '', effects: { reputation: -10 } }
  },
  'META_S2_N_GURU': {
    id: 'META_S2_N_GURU',
    text: '有个MCN机构想签你，把你包装成“国学男神”。',
    visualStyle: 'corporate',
    leftChoice: { text: '签约', nextCardId: '', effects: { money: +50000, san: -20 } },
    rightChoice: { text: '拒绝', nextCardId: '', effects: { san: +10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'META_S2_K_PLATFORM': {
    id: 'META_S2_K_PLATFORM',
    text: '在这个流量时代，你需要选择你的主战场。',
    visualStyle: 'mobile',
    leftChoice: { 
      text: '短视频平台', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.CYBER_GURU, money: +5000, reputation: +20 } 
    },
    rightChoice: { 
      text: '私域社群', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.TRADITIONALIST, money: +2000, reputation: +10 } 
    }
  },
  'META_S2_K_PRODUCT': {
    id: 'META_S2_K_PRODUCT',
    text: '粉丝变现的时候到了，卖什么好？',
    visualStyle: 'money',
    leftChoice: { 
      text: '开光法器（高利润）', 
      nextCardId: '', 
      effects: { money: +10000, reputation: -10 } 
    },
    rightChoice: { 
      text: '知识课程（稳健）', 
      nextCardId: '', 
      effects: { money: +3000, reputation: +10 } 
    }
  },
  'META_S2_K_COURSE': {
    id: 'META_S2_K_COURSE',
    text: '要不要开设线下研修班？',
    visualStyle: 'school',
    leftChoice: { 
      text: '开！收割韭菜', 
      nextCardId: '', 
      effects: { money: +20000, san: -10 } 
    },
    rightChoice: { 
      text: '线上就好', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'META_S2_K_TRAFFIC': {
    id: 'META_S2_K_TRAFFIC',
    text: '有人质疑你的能力，要求公开PK。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '应战（炒作）', 
      nextCardId: '', 
      effects: { reputation: +30, san: -10 } 
    },
    rightChoice: { 
      text: '清者自清', 
      nextCardId: '', 
      effects: { reputation: +5 } 
    }
  },

  // ==========================================================================
  // STAGE 3: 顶级权贵 (Elite Advisor)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'META_S3_N_CEO': {
    id: 'META_S3_N_CEO',
    text: '某上市公司CEO想请你做私人顾问。',
    visualStyle: 'corporate',
    leftChoice: { text: '接受（签保密协议）', nextCardId: '', effects: { money: +50000, san: -10 } },
    rightChoice: { text: '闲云野鹤', nextCardId: '', effects: { reputation: +20 } }
  },
  'META_S3_N_STAR': {
    id: 'META_S3_N_STAR',
    text: '顶流明星想改名转运，但名字很难听。',
    visualStyle: 'star',
    leftChoice: { text: '只要给钱就行', nextCardId: '', effects: { money: +20000, reputation: -5 } },
    rightChoice: { text: '拒绝改名', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S3_N_ESTATE': {
    id: 'META_S3_N_ESTATE',
    text: '房地产商请你看楼盘风水。',
    visualStyle: 'city',
    leftChoice: { text: '说是一块宝地', nextCardId: '', effects: { money: +30000, reputation: -10 } },
    rightChoice: { text: '指出问题', nextCardId: '', effects: { money: +5000, reputation: +10 } }
  },
  'META_S3_N_OFFICIAL': {
    id: 'META_S3_N_OFFICIAL',
    text: '神秘部门的人找你喝茶，问国运。',
    visualStyle: 'security',
    leftChoice: { text: '谨言慎行', nextCardId: '', effects: { san: -20 } },
    rightChoice: { text: '大谈特谈', nextCardId: '', effects: { san: -50 } } // Risk
  },
  'META_S3_N_AUCTION': {
    id: 'META_S3_N_AUCTION',
    text: '慈善晚宴拍卖你的“书法作品”。',
    visualStyle: 'art',
    leftChoice: { text: '找托儿抬价', nextCardId: '', effects: { money: +100000, reputation: -20 } },
    rightChoice: { text: '随缘', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S3_N_DISCIPLE': {
    id: 'META_S3_N_DISCIPLE',
    text: '你的大弟子打着你的名号招摇撞骗。',
    visualStyle: 'chaos',
    leftChoice: { text: '清理门户', nextCardId: '', effects: { reputation: +20, money: -5000 } },
    rightChoice: { text: '分一杯羹', nextCardId: '', effects: { money: +20000, reputation: -30 } }
  },
  'META_S3_N_TEMPLE': {
    id: 'META_S3_N_TEMPLE',
    text: '有人想捐一座庙给你住持。',
    visualStyle: 'temple',
    leftChoice: { text: '笑纳', nextCardId: '', effects: { money: +500000, san: +20 } },
    rightChoice: { text: '我是俗人', nextCardId: '', effects: { san: +5 } }
  },
  'META_S3_N_SICK': {
    id: 'META_S3_N_SICK',
    text: '绝症富豪求你续命。',
    visualStyle: 'hospital',
    leftChoice: { text: '给安慰剂', nextCardId: '', effects: { money: +100000, san: -20 } },
    rightChoice: { text: '劝他看医生', nextCardId: '', effects: { reputation: +10 } }
  },
  'META_S3_N_ANTIQUE': {
    id: 'META_S3_N_ANTIQUE',
    text: '有人送来出土文物让你掌眼。',
    visualStyle: 'antique',
    leftChoice: { text: '真刑啊', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '看不准', nextCardId: '', effects: { reputation: -5 } }
  },
  'META_S3_N_RIVAL_MASTER': {
    id: 'META_S3_N_RIVAL_MASTER',
    text: '另一位大师向你下战书：赌上身家性命。',
    visualStyle: 'chaos',
    leftChoice: { text: '不敢应战', nextCardId: '', effects: { reputation: -50 } },
    rightChoice: { text: '生死局！', nextCardId: '', effects: { san: -30, reputation: +50 } }
  },
  'META_S3_N_BOOK_PUBLISH': {
    id: 'META_S3_N_BOOK_PUBLISH',
    text: '你的自传《道》要出版了。',
    visualStyle: 'book',
    leftChoice: { text: '找枪手写', nextCardId: '', effects: { money: +50000 } },
    rightChoice: { text: '亲自撰写', nextCardId: '', effects: { san: -20, reputation: +20 } }
  },
  'META_S3_N_CHARITY': {
    id: 'META_S3_N_CHARITY',
    text: '为了避税，你需要做慈善。',
    visualStyle: 'money',
    leftChoice: { text: '捐希望小学', nextCardId: '', effects: { money: -100000, reputation: +50 } },
    rightChoice: { text: '放生矿泉水', nextCardId: '', effects: { money: -1000, reputation: -20 } }
  },

  // --- KEY POOL (4 Cards) ---
  'META_S3_K_ADVISOR': {
    id: 'META_S3_K_ADVISOR',
    text: '你已经接触到了权力的核心。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '成为幕后国师', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.POLITICAL_ADVISOR, reputation: +100, san: -30 } 
    },
    rightChoice: { 
      text: '疯狂敛财', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.WEALTH_HARVESTER, money: +500000, reputation: -50 } 
    }
  },
  'META_S3_K_SECRET': {
    id: 'META_S3_K_SECRET',
    text: '你知道了太多不该知道的秘密。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '利用秘密交换利益', 
      nextCardId: '', 
      effects: { money: +200000, san: -40 } 
    },
    rightChoice: { 
      text: '装傻充愣', 
      nextCardId: '', 
      effects: { san: -10 } 
    }
  },
  'META_S3_K_NETWORK': {
    id: 'META_S3_K_NETWORK',
    text: '组建你的顶级人脉圈子“共济会”？',
    visualStyle: 'people',
    leftChoice: { 
      text: '组建！', 
      nextCardId: '', 
      effects: { reputation: +50, money: +100000 } 
    },
    rightChoice: { 
      text: '低调做人', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'META_S3_K_PREDICTION': {
    id: 'META_S3_K_PREDICTION',
    text: '你预感到了明年会有大灾难。',
    visualStyle: 'dark',
    leftChoice: { 
      text: '公开预警', 
      nextCardId: '', 
      effects: { reputation: +100, san: -50 } 
    },
    rightChoice: { 
      text: '只告诉VIP客户', 
      nextCardId: '', 
      effects: { money: +100000, san: -10 } 
    }
  },

  // ==========================================================================
  // STAGE 4: 飞升成仙 (Ascension)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'META_S4_N_MOUNTAIN': {
    id: 'META_S4_N_MOUNTAIN',
    text: '你觉得城市太喧嚣，想搬去终南山。',
    visualStyle: 'nature',
    leftChoice: { text: '隐居', nextCardId: '', effects: { san: +50, money: -10000 } },
    rightChoice: { text: '还在红尘', nextCardId: '', effects: { san: -10 } }
  },
  'META_S4_N_ALIEN': {
    id: 'META_S4_N_ALIEN',
    text: '你在打坐时似乎接收到了外星信号。',
    visualStyle: 'space',
    leftChoice: { text: '回应信号', nextCardId: '', effects: { san: -30 } },
    rightChoice: { text: '是幻觉', nextCardId: '', effects: { san: +10 } }
  },
  'META_S4_N_POLICE': {
    id: 'META_S4_N_POLICE',
    text: '警察开始调查你的“迷信活动”。',
    visualStyle: 'security',
    leftChoice: { text: '相信正义', nextCardId: '', effects: { reputation: -20 } },
    rightChoice: { text: '找关系疏通', nextCardId: '', effects: { money: -100000 } }
  },
  'META_S4_N_HEALTH_CRISIS': {
    id: 'META_S4_N_HEALTH_CRISIS',
    text: '泄露天机太多，身体垮了。',
    visualStyle: 'hospital',
    leftChoice: { text: '散尽家财保命', nextCardId: '', effects: { money: -500000, health: +20 } },
    rightChoice: { text: '听天由命', nextCardId: '', effects: { san: +20 } }
  },
  'META_S4_N_INTERVIEW_FINAL': {
    id: 'META_S4_N_INTERVIEW_FINAL',
    text: '《时代周刊》想把你作为封面人物。',
    visualStyle: 'award',
    leftChoice: { text: '接受', nextCardId: '', effects: { reputation: +100 } },
    rightChoice: { text: '拒绝', nextCardId: '', effects: { reputation: +50 } }
  },
  'META_S4_N_DISAPPEAR': {
    id: 'META_S4_N_DISAPPEAR',
    text: '你想不想就这样消失，成为一个传说？',
    visualStyle: 'minimal',
    leftChoice: { text: '消失', nextCardId: '', effects: { san: +50 } },
    rightChoice: { text: '继续捞钱', nextCardId: '', effects: { money: +100000 } }
  },
  'META_S4_N_DOCUMENTARY': {
    id: 'META_S4_N_DOCUMENTARY',
    text: '有人要拍你的纪录片。',
    visualStyle: 'movie',
    leftChoice: { text: '配合拍摄', nextCardId: '', effects: { reputation: +20 } },
    rightChoice: { text: '保持神秘', nextCardId: '', effects: { reputation: +30 } }
  },
  'META_S4_N_REALIZATION': {
    id: 'META_S4_N_REALIZATION',
    text: '你突然悟到了宇宙的终极真理。',
    visualStyle: 'space',
    leftChoice: { text: '42', nextCardId: '', effects: { san: +100 } },
    rightChoice: { text: '无', nextCardId: '', effects: { san: +100 } }
  },
  'META_S4_N_DONATION_BIG': {
    id: 'META_S4_N_DONATION_BIG',
    text: '临走前，要不要把钱都捐了？',
    visualStyle: 'money',
    leftChoice: { text: '裸捐', nextCardId: '', effects: { money: -999999, reputation: +200 } },
    rightChoice: { text: '留给孩子', nextCardId: '', effects: { san: -10 } }
  },
  'META_S4_N_FAMILY': {
    id: 'META_S4_N_FAMILY',
    text: '家人希望能见你最后一面。',
    visualStyle: 'home',
    leftChoice: { text: '见面', nextCardId: '', effects: { san: +20 } },
    rightChoice: { text: '断绝尘缘', nextCardId: '', effects: { san: -20 } }
  },
  'META_S4_N_LEGACY': {
    id: 'META_S4_N_LEGACY',
    text: '后人会怎么评价你？',
    visualStyle: 'book',
    leftChoice: { text: '骗子', nextCardId: '', effects: { reputation: -50 } },
    rightChoice: { text: '大师', nextCardId: '', effects: { reputation: +50 } }
  },
  'META_S4_N_LAST_SHOW': {
    id: 'META_S4_N_LAST_SHOW',
    text: '最后一场法事，你要表演什么？',
    visualStyle: 'fire',
    leftChoice: { text: '白日飞升（魔术）', nextCardId: '', effects: { reputation: +100, san: -20 } },
    rightChoice: { text: '静坐圆寂', nextCardId: '', effects: { san: +50 } }
  },

  // --- KEY POOL (4 Cards) ---
  'META_S4_K_RELIGION': {
    id: 'META_S4_K_RELIGION',
    text: '你的信徒已经把你当成了神。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '建立新宗教', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.CULT_LEADER, reputation: +200, san: -50 } 
    },
    rightChoice: { 
      text: '解散信徒', 
      nextCardId: '', 
      effects: { san: +50 } 
    }
  },
  'META_S4_K_TRUTH': {
    id: 'META_S4_K_TRUTH',
    text: '你发现这个世界其实是一个巨大的模拟程序。',
    visualStyle: 'glitch',
    leftChoice: { 
      text: '试图醒来', 
      nextCardId: '', 
      effects: { san: -100 } 
    },
    rightChoice: { 
      text: '享受游戏', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'META_S4_K_ESCAPE': {
    id: 'META_S4_K_ESCAPE',
    text: '俗世的法律已经容不下你了。',
    visualStyle: 'run',
    leftChoice: { 
      text: '逃亡海外', 
      nextCardId: '', 
      effects: { money: -500000, reputation: -100 } 
    },
    rightChoice: { 
      text: '遁入空门', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.METAPHYSICS.HERMIT, san: +50 } 
    }
  },
  'META_S4_K_PASS': {
    id: 'META_S4_K_PASS',
    text: '终点就在眼前。',
    visualStyle: 'light',
    leftChoice: { 
      text: '飞升', 
      nextCardId: '', 
      effects: { san: +100 } 
    },
    rightChoice: { 
      text: '轮回', 
      nextCardId: '', 
      effects: { san: +100 } 
    }
  }
};
