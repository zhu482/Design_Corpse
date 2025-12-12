import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

export const LIVE_SCENARIOS: Record<string, Scenario> = {
  // ============================================================================
  // STAGE 1: 起步 (Starting Out)
  // ============================================================================
  // Normal Pool (12 Cards)
  'LIVE_S1_N_SETUP': {
    id: 'LIVE_S1_N_SETUP',
    text: '刚开始直播，房间乱得像猪窝。观众：“主播是住垃圾堆吗？”',
    visualStyle: 'livestream',
    leftChoice: { text: '挂个绿幕遮一下', nextCardId: '', effects: { money: -50, reputation: +5 } },
    rightChoice: { text: '这就是废土风！', nextCardId: '', effects: { reputation: -5, san: +5 } }
  },
  'LIVE_S1_N_FIRST_VIEWER': {
    id: 'LIVE_S1_N_FIRST_VIEWER',
    text: '终于进来了第一个活人！但他问：“主播能倒立吃面吗？”',
    visualStyle: 'livestream',
    leftChoice: { text: '为了流量，吃！', nextCardId: '', effects: { san: -10, reputation: +10 } },
    rightChoice: { text: '滚！我是才艺主播', nextCardId: '', effects: { san: +5, reputation: -5 } }
  },
  'LIVE_S1_N_PARENTS': {
    id: 'LIVE_S1_N_PARENTS',
    text: '老妈突然闯进直播间：“还不起床找工作？天天对着电脑说话！”',
    visualStyle: 'home',
    leftChoice: { text: '尴尬解释', nextCardId: '', effects: { san: -5, reputation: +5 } },
    rightChoice: { text: '把老妈拉进镜', nextCardId: '', effects: { reputation: +20, san: -10 } }
  },
  'LIVE_S1_N_NEIGHBOR': {
    id: 'LIVE_S1_N_NEIGHBOR',
    text: '隔壁装修钻头声震天响。弹幕：“主播在工地直播？”',
    visualStyle: 'chaos',
    leftChoice: { text: '带耳机硬播', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '跟钻头声B-BOX', nextCardId: '', effects: { reputation: +15, san: +5 } }
  },
  'LIVE_S1_N_FILTER': {
    id: 'LIVE_S1_N_FILTER',
    text: '美颜滤镜突然失效，露出了你的黑眼圈和痘痘。',
    visualStyle: 'livestream',
    leftChoice: { text: '光速下播', nextCardId: '', effects: { reputation: -10, san: -5 } },
    rightChoice: { text: '自嘲素颜抗打', nextCardId: '', effects: { reputation: +5, san: +5 } }
  },
  'LIVE_S1_N_GAME': {
    id: 'LIVE_S1_N_GAME',
    text: '试着播了会儿当下最火的游戏，结果落地成盒。',
    visualStyle: 'livestream',
    leftChoice: { text: '我是技术主播（确信）', nextCardId: '', effects: { reputation: -5 } },
    rightChoice: { text: '我是搞笑主播', nextCardId: '', effects: { reputation: +10 } }
  },
  'LIVE_S1_N_DRAWING': {
    id: 'LIVE_S1_N_DRAWING',
    text: '直播画画，画了三个小时，观众走了大半。',
    visualStyle: 'livestream',
    leftChoice: { text: '画点擦边的', nextCardId: '', effects: { reputation: +10, san: -5 } },
    rightChoice: { text: '坚持艺术', nextCardId: '', effects: { san: +10, money: -10 } }
  },
  'LIVE_S1_N_EATING': {
    id: 'LIVE_S1_N_EATING',
    text: '深夜放毒吃夜宵，弹幕都在刷“饿了”。',
    visualStyle: 'livestream',
    leftChoice: { text: '大口咀嚼', nextCardId: '', effects: { reputation: +5, money: -20 } },
    rightChoice: { text: '聊聊人生', nextCardId: '', effects: { san: +5 } }
  },
  'LIVE_S1_N_SLEEP': {
    id: 'LIVE_S1_N_SLEEP',
    text: '太累了，直播时睡着了。醒来发现打赏多了几百块。',
    visualStyle: 'livestream',
    leftChoice: { text: '感谢老铁', nextCardId: '', effects: { money: +300, san: +10 } },
    rightChoice: { text: '以后改睡觉主播', nextCardId: '', effects: { reputation: -5, san: +5 } }
  },
  'LIVE_S1_N_NO_VIEWERS': {
    id: 'LIVE_S1_N_NO_VIEWERS',
    text: '直播间在线人数：0。已经保持半小时了。',
    visualStyle: 'minimal',
    leftChoice: { text: '坚持就是胜利', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '发红包引流', nextCardId: '', effects: { money: -100, reputation: +5 } }
  },
  'LIVE_S1_N_TROLL': {
    id: 'LIVE_S1_N_TROLL',
    text: '进来个杠精，把你从头喷到脚。',
    visualStyle: 'chaos',
    leftChoice: { text: '禁言拉黑', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '跟他对线', nextCardId: '', effects: { reputation: +10, san: -10 } }
  },
  'LIVE_S1_N_MCN_CONTACT': {
    id: 'LIVE_S1_N_MCN_CONTACT',
    text: '有个小公会发私信：“亲，有兴趣签约吗？保底薪资2000。”',
    visualStyle: 'corporate',
    leftChoice: { text: '那是卖身契！', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '聊聊看', nextCardId: '', effects: { money: +100, reputation: -5 } }
  },

  // Key Pool (4 Cards)
  'LIVE_S1_K_STYLE_CHOICE': {
    id: 'LIVE_S1_K_STYLE_CHOICE',
    text: '直播一个月了，依然不温不火。你决定确立一个风格。',
    visualStyle: 'mirror',
    leftChoice: { 
      text: '抽象整活，哗众取宠', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.HYPE_MASTER, reputation: +10, san: -10 } 
    },
    rightChoice: { 
      text: '技术教学，真实硬核', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +5, money: -50 } 
    }
  },
  'LIVE_S1_K_SIGN_MCN': {
    id: 'LIVE_S1_K_SIGN_MCN',
    text: '一家知名MCN看中了你，承诺捧红你，但要签5年长约，违约金天价。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '签约！我要红！', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.PLATFORM_PET, money: +5000, reputation: +20 } 
    },
    rightChoice: { 
      text: '拒绝，我要自由', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.INDEPENDENT, san: +20, money: -100 } 
    }
  },
  'LIVE_S1_K_INVEST': {
    id: 'LIVE_S1_K_INVEST',
    text: '手头有点闲钱，是升级设备还是买流量推广？',
    visualStyle: 'tech',
    leftChoice: { 
      text: '顶级设备，画质拉满', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +10 } 
    },
    rightChoice: { 
      text: '买流量，要的是人', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +30, san: -5 } 
    }
  },
  'LIVE_S1_K_FIRST_POT': {
    id: 'LIVE_S1_K_FIRST_POT',
    text: '有个三无微商产品找你带货，给的实在太多了。',
    visualStyle: 'money',
    leftChoice: { 
      text: '接！恰烂钱不寒碜', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.SELL_OUT, money: +3000, reputation: -20 } 
    },
    rightChoice: { 
      text: '拒绝，爱惜羽毛', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +10, san: +10 } 
    }
  },

  // ============================================================================
  // STAGE 2: 风格 (Style Definition)
  // ============================================================================
  // Normal Pool (12 Cards)
  'LIVE_S2_N_VIRAL': {
    id: 'LIVE_S2_N_VIRAL',
    text: '你的一条切片视频突然火了！粉丝暴涨。',
    visualStyle: 'livestream',
    leftChoice: { text: '趁热打铁开播', nextCardId: '', effects: { reputation: +20, san: -10 } },
    rightChoice: { text: '冷静分析数据', nextCardId: '', effects: { san: +5 } }
  },
  'LIVE_S2_N_COPYCAT': {
    id: 'LIVE_S2_N_COPYCAT',
    text: '发现有人完全照搬你的直播风格，甚至连台词都一样。',
    visualStyle: 'chaos',
    leftChoice: { text: '挂他！', nextCardId: '', effects: { reputation: +10, san: -10 } },
    rightChoice: { text: '被模仿是我的荣幸', nextCardId: '', effects: { reputation: +5, san: +10 } }
  },
  'LIVE_S2_N_COLLAB_REQ': {
    id: 'LIVE_S2_N_COLLAB_REQ',
    text: '同城的主播邀请你一起连麦PK。',
    visualStyle: 'livestream',
    leftChoice: { text: '来啊！互相引流', nextCardId: '', effects: { reputation: +10 } },
    rightChoice: { text: '社恐，婉拒', nextCardId: '', effects: { san: +5 } }
  },
  'LIVE_S2_N_HATER_RAID': {
    id: 'LIVE_S2_N_HATER_RAID',
    text: '直播间突然涌入大量黑粉刷屏辱骂。',
    visualStyle: 'chaos',
    leftChoice: { text: '开启粉丝可见', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '跟他们对喷一小时', nextCardId: '', effects: { reputation: +10, san: -20 } }
  },
  'LIVE_S2_N_HEALTH': {
    id: 'LIVE_S2_N_HEALTH',
    text: '长期熬夜直播，嗓子哑了，腰也疼。',
    visualStyle: 'hospital',
    leftChoice: { text: '停播休息几天', nextCardId: '', effects: { money: -500, san: +10 } },
    rightChoice: { text: '轻伤不下火线', nextCardId: '', effects: { san: -10, hair: -5 } }
  },
  'LIVE_S2_N_FAN_GIFT': {
    id: 'LIVE_S2_N_FAN_GIFT',
    text: '粉丝寄来一箱“土特产”，打开全是砖头。',
    visualStyle: 'delivery',
    leftChoice: { text: '报警', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '直播开箱做效果', nextCardId: '', effects: { reputation: +10, san: +5 } }
  },
  'LIVE_S2_N_PLATFORM_RULE': {
    id: 'LIVE_S2_N_PLATFORM_RULE',
    text: '平台新规：严禁直播间出现任何纹身和烟酒。你刚贴了个纹身贴。',
    visualStyle: 'security',
    leftChoice: { text: '赶紧洗掉', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '穿长袖遮住', nextCardId: '', effects: { reputation: -5 } }
  },
  'LIVE_S2_N_SPONSOR_SMALL': {
    id: 'LIVE_S2_N_SPONSOR_SMALL',
    text: '有个小游戏厂商想找你推广，游戏看着像骗氪的。',
    visualStyle: 'money',
    leftChoice: { text: '给钱就干', nextCardId: '', effects: { money: +1000, reputation: -10 } },
    rightChoice: { text: '婉拒', nextCardId: '', effects: { reputation: +5 } }
  },
  'LIVE_S2_N_MEETUP': {
    id: 'LIVE_S2_N_MEETUP',
    text: '粉丝提议搞个线下聚会。',
    visualStyle: 'street',
    leftChoice: { text: 'AA制聚餐', nextCardId: '', effects: { money: -200, reputation: +10 } },
    rightChoice: { text: '我请客！', nextCardId: '', effects: { money: -2000, reputation: +30 } }
  },
  'LIVE_S2_N_DATA_ANXIETY': {
    id: 'LIVE_S2_N_DATA_ANXIETY',
    text: '这两天数据下滑严重，你焦虑得睡不着。',
    visualStyle: 'noir',
    leftChoice: { text: '买点假数据撑场面', nextCardId: '', effects: { money: -500, reputation: -10 } },
    rightChoice: { text: '调整内容', nextCardId: '', effects: { san: -10, reputation: +5 } }
  },
  'LIVE_S2_N_TECHNICAL': {
    id: 'LIVE_S2_N_TECHNICAL',
    text: '直播软件突然崩溃，怎么都修不好。',
    visualStyle: 'tech',
    leftChoice: { text: '手机顶上', nextCardId: '', effects: { reputation: -5 } },
    rightChoice: { text: '请假一天', nextCardId: '', effects: { money: -200 } }
  },
  'LIVE_S2_N_DRAMA': {
    id: 'LIVE_S2_N_DRAMA',
    text: '圈内两个大主播吵架，粉丝让你站队。',
    visualStyle: 'chaos',
    leftChoice: { text: '谁火蹭谁', nextCardId: '', effects: { reputation: -5, money: +200 } },
    rightChoice: { text: '独善其身', nextCardId: '', effects: { reputation: +5 } }
  },

  // Key Pool (4 Cards)
  'LIVE_S2_K_PERSONA': {
    id: 'LIVE_S2_K_PERSONA',
    text: '你的人设有点崩了，需要重新定位。',
    visualStyle: 'mirror',
    leftChoice: { 
      text: '转型技术流主播', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.TECH_STREAMER, reputation: +10 } 
    },
    rightChoice: { 
      text: '转型纯娱乐主播', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.ENTERTAINER, money: +500 } 
    }
  },
  'LIVE_S2_K_TEAM': {
    id: 'LIVE_S2_K_TEAM',
    text: '一个人实在忙不过来，是否组建团队？',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '招助理和运营', 
      nextCardId: '', 
      effects: { money: -3000, reputation: +20 } 
    },
    rightChoice: { 
      text: '还是自己干放心', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.INDEPENDENT, san: -20, money: +1000 } 
    }
  },
  'LIVE_S2_K_CONTENT_SHIFT': {
    id: 'LIVE_S2_K_CONTENT_SHIFT',
    text: '观众似乎看腻了现在的内容，数据在掉。',
    visualStyle: 'chart',
    leftChoice: { 
      text: '彻底转型新赛道', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    },
    rightChoice: { 
      text: '坚持深耕原领域', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +20, money: -500 } 
    }
  },
  'LIVE_S2_K_CRISIS_PR': {
    id: 'LIVE_S2_K_CRISIS_PR',
    text: '你在直播中说错了一句话，被截屏传播，引发争议。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '诚恳道歉', 
      nextCardId: '', 
      effects: { reputation: +5, money: -200 } 
    },
    rightChoice: { 
      text: '硬刚！我是对的', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.HYPE_MASTER, reputation: -20, money: +1000 } 
    }
  },

  // ============================================================================
  // STAGE 3: 变现 (Monetization)
  // ============================================================================
  // Normal Pool (12 Cards)
  'LIVE_S3_N_BIG_BRAND': {
    id: 'LIVE_S3_N_BIG_BRAND',
    text: '国际大牌找你合作，但要求你必须穿他们的衣服直播一周。',
    visualStyle: 'rich',
    leftChoice: { text: '接！', nextCardId: '', effects: { money: +5000, reputation: +10 } },
    rightChoice: { text: '太丑了，不穿', nextCardId: '', effects: { reputation: +5, money: -1000 } }
  },
  'LIVE_S3_N_FAKE_PRODUCT': {
    id: 'LIVE_S3_N_FAKE_PRODUCT',
    text: '之前带货的产品被爆出是假货，消费者找上门了。',
    visualStyle: 'chaos',
    leftChoice: { text: '甩锅给商家', nextCardId: '', effects: { reputation: -20 } },
    rightChoice: { text: '自掏腰包赔偿', nextCardId: '', effects: { money: -5000, reputation: +20 } }
  },
  'LIVE_S3_N_TAX': {
    id: 'LIVE_S3_N_TAX',
    text: '税务局发来通知，提醒你自查税务问题。',
    visualStyle: 'security',
    leftChoice: { text: '赶紧补缴', nextCardId: '', effects: { money: -10000, san: +10 } },
    rightChoice: { text: '找会计“优化”', nextCardId: '', effects: { money: -2000, san: -20 } }
  },
  'LIVE_S3_N_RIVAL': {
    id: 'LIVE_S3_N_RIVAL',
    text: '竞争对手买水军在你直播间刷屏捣乱。',
    visualStyle: 'chaos',
    leftChoice: { text: '无视', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '反击回去', nextCardId: '', effects: { money: -1000, reputation: -5 } }
  },
  'LIVE_S3_N_AWARD': {
    id: 'LIVE_S3_N_AWARD',
    text: '平台年度盛典，邀请你去走红毯。',
    visualStyle: 'event',
    leftChoice: { text: '盛装出席', nextCardId: '', effects: { money: -2000, reputation: +20 } },
    rightChoice: { text: '不去，家里蹲', nextCardId: '', effects: { san: +10 } }
  },
  'LIVE_S3_N_SCANDAL_FAKE': {
    id: 'LIVE_S3_N_SCANDAL_FAKE',
    text: '有人造谣你私生活混乱，甚至P了图。',
    visualStyle: 'noir',
    leftChoice: { text: '律师函警告', nextCardId: '', effects: { money: -1000, reputation: +5 } },
    rightChoice: { text: '清者自清', nextCardId: '', effects: { san: -10 } }
  },
  'LIVE_S3_N_FAN_WAR': {
    id: 'LIVE_S3_N_FAN_WAR',
    text: '你的粉丝和另一个主播的粉丝打起来了，屠版了论坛。',
    visualStyle: 'chaos',
    leftChoice: { text: '呼吁理智', nextCardId: '', effects: { reputation: +10 } },
    rightChoice: { text: '暗中鼓励', nextCardId: '', effects: { setFlag: FLAGS.LIVE.LOVE_ARMY, reputation: -10, money: +500 } }
  },
  'LIVE_S3_N_BURNOUT_SEVERE': {
    id: 'LIVE_S3_N_BURNOUT_SEVERE',
    text: '每天直播8小时，感觉身体被掏空，出现幻觉。',
    visualStyle: 'hospital',
    leftChoice: { text: '必须休息了', nextCardId: '', effects: { money: -2000, san: +20 } },
    rightChoice: { text: '嗑咖啡继续', nextCardId: '', effects: { san: -20, hair: -10 } }
  },
  'LIVE_S3_N_ASSISTANT_BETRAY': {
    id: 'LIVE_S3_N_ASSISTANT_BETRAY',
    text: '你的助理离职了，还带走了一批核心数据。',
    visualStyle: 'noir',
    leftChoice: { text: '起诉他', nextCardId: '', effects: { money: -1000, san: -10 } },
    rightChoice: { text: '好聚好散', nextCardId: '', effects: { reputation: +5, san: +5 } }
  },
  'LIVE_S3_N_PLATFORM_PUSH': {
    id: 'LIVE_S3_N_PLATFORM_PUSH',
    text: '平台给你推了一波超级流量，但也要求你签独家协议。',
    visualStyle: 'tech',
    leftChoice: { text: '签！抱大腿', nextCardId: '', effects: { setFlag: FLAGS.LIVE.PLATFORM_PET, money: +5000 } },
    rightChoice: { text: '不签，要自由', nextCardId: '', effects: { reputation: +10, money: -2000 } }
  },
  'LIVE_S3_N_CHARITY': {
    id: 'LIVE_S3_N_CHARITY',
    text: '发生灾情，同行都在捐款。',
    visualStyle: 'money',
    leftChoice: { text: '捐！大额捐！', nextCardId: '', effects: { money: -5000, reputation: +30 } },
    rightChoice: { text: '意思一下', nextCardId: '', effects: { money: -500, reputation: -5 } }
  },
  'LIVE_S3_N_INTERVIEW': {
    id: 'LIVE_S3_N_INTERVIEW',
    text: '主流媒体想采访你，探讨“网红经济”。',
    visualStyle: 'corporate',
    leftChoice: { text: '高谈阔论', nextCardId: '', effects: { reputation: +10 } },
    rightChoice: { text: '谨言慎行', nextCardId: '', effects: { reputation: +5 } }
  },

  // Key Pool (4 Cards)
  'LIVE_S3_K_SELLOUT': {
    id: 'LIVE_S3_K_SELLOUT',
    text: '商家给了一笔巨款，让你带一款明显有问题的减肥药。',
    visualStyle: 'money',
    leftChoice: { 
      text: '富贵险中求，接！', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.SELL_OUT, money: +20000, reputation: -50 } 
    },
    rightChoice: { 
      text: '绝不害人', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +30, san: +10 } 
    }
  },
  'LIVE_S3_K_PLATFORM_WAR': {
    id: 'LIVE_S3_K_PLATFORM_WAR',
    text: '对家平台高薪挖你跳槽，违约金他们付。',
    visualStyle: 'tech',
    leftChoice: { 
      text: '跳槽！谁给钱多去谁那', 
      nextCardId: '', 
      effects: { money: +10000, reputation: -20 } 
    },
    rightChoice: { 
      text: '留守老东家', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.PLATFORM_PET, reputation: +20 } 
    }
  },
  'LIVE_S3_K_FAN_RELATION': {
    id: 'LIVE_S3_K_FAN_RELATION',
    text: '有土豪粉丝想和你私下见面，暗示可以给你刷几百万。',
    visualStyle: 'love',
    leftChoice: { 
      text: '为了榜一，去！', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.SELL_OUT, money: +50000, san: -30 } 
    },
    rightChoice: { 
      text: '严词拒绝', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +20 } 
    }
  },
  'LIVE_S3_K_COMPETITOR_ATTACK': {
    id: 'LIVE_S3_K_COMPETITOR_ATTACK',
    text: '竞争对手被爆出丑闻，你有实锤证据，要不要落井下石？',
    visualStyle: 'noir',
    leftChoice: { 
      text: '放锤！干死他', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.HYPE_MASTER, reputation: +10, san: -10 } 
    },
    rightChoice: { 
      text: '不做这种事', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC, reputation: +10 } 
    }
  },

  // ============================================================================
  // STAGE 4: 终局 (Endgame)
  // ============================================================================
  // Normal Pool (12 Cards)
  'LIVE_S4_N_DOCUMENTARY': {
    id: 'LIVE_S4_N_DOCUMENTARY',
    text: '电视台为你拍纪录片，回顾你的直播生涯。',
    visualStyle: 'camera',
    leftChoice: { text: '展现光鲜一面', nextCardId: '', effects: { reputation: +10 } },
    rightChoice: { text: '展现辛酸泪水', nextCardId: '', effects: { reputation: +20 } }
  },
  'LIVE_S4_N_RETIRE_PLAN': {
    id: 'LIVE_S4_N_RETIRE_PLAN',
    text: '赚的钱够花了，是否考虑退休？',
    visualStyle: 'home',
    leftChoice: { text: '再赚点！', nextCardId: '', effects: { money: +5000, san: -10 } },
    rightChoice: { text: '准备养老', nextCardId: '', effects: { san: +20 } }
  },
  'LIVE_S4_N_HEALTH_COLLAPSE': {
    id: 'LIVE_S4_N_HEALTH_COLLAPSE',
    text: '体检报告全是红灯，医生警告必须停止高强度工作。',
    visualStyle: 'hospital',
    leftChoice: { text: '听医生的', nextCardId: '', effects: { san: +10 } },
    rightChoice: { text: '不管了，播！', nextCardId: '', effects: { san: -50, hair: -20 } }
  },
  'LIVE_S4_N_LEGACY_STUDENT': {
    id: 'LIVE_S4_N_LEGACY_STUDENT',
    text: '你带的徒弟现在比你还火，对你态度开始傲慢。',
    visualStyle: 'corporate',
    leftChoice: { text: '清理门户', nextCardId: '', effects: { reputation: -10 } },
    rightChoice: { text: '欣慰，青出于蓝', nextCardId: '', effects: { reputation: +20, san: +10 } }
  },
  'LIVE_S4_N_FINAL_SHOW': {
    id: 'LIVE_S4_N_FINAL_SHOW',
    text: '策划最后一场告别直播。',
    visualStyle: 'event',
    leftChoice: { text: '搞个大场面', nextCardId: '', effects: { money: -5000, reputation: +50 } },
    rightChoice: { text: '安静聊聊天', nextCardId: '', effects: { san: +20 } }
  },
  'LIVE_S4_N_MEMOIR': {
    id: 'LIVE_S4_N_MEMOIR',
    text: '出版社想出你的自传：《从草根到顶流》。',
    visualStyle: 'book',
    leftChoice: { text: '找人代笔', nextCardId: '', effects: { money: -500, reputation: +10 } },
    rightChoice: { text: '自己写', nextCardId: '', effects: { san: -10, reputation: +20 } }
  },
  'LIVE_S4_N_INVESTMENT': {
    id: 'LIVE_S4_N_INVESTMENT',
    text: '有人拉你做MCN机构的老板。',
    visualStyle: 'corporate',
    leftChoice: { text: '转型资本家', nextCardId: '', effects: { money: -10000, reputation: +10 } },
    rightChoice: { text: '不想管人', nextCardId: '', effects: { san: +10 } }
  },
  'LIVE_S4_N_RETURN_ROOTS': {
    id: 'LIVE_S4_N_RETURN_ROOTS',
    text: '回到最初直播的那个小房间，感慨万千。',
    visualStyle: 'home',
    leftChoice: { text: '发个朋友圈', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '默默流泪', nextCardId: '', effects: { san: +10 } }
  },
  'LIVE_S4_N_GLOBAL': {
    id: 'LIVE_S4_N_GLOBAL',
    text: 'TikTok邀请你去海外发展。',
    visualStyle: 'travel',
    leftChoice: { text: '去！赚刀乐', nextCardId: '', effects: { money: +5000, san: -10 } },
    rightChoice: { text: '语言不通，算了', nextCardId: '', effects: { san: +5 } }
  },
  'LIVE_S4_N_AI_REPLACE': {
    id: 'LIVE_S4_N_AI_REPLACE',
    text: 'AI主播开始抢占市场，24小时不休。',
    visualStyle: 'tech',
    leftChoice: { text: '我也搞个数字人', nextCardId: '', effects: { money: -2000, reputation: +10 } },
    rightChoice: { text: '强调真人情感', nextCardId: '', effects: { reputation: +20 } }
  },
  'LIVE_S4_N_FAMILY_REUNION': {
    id: 'LIVE_S4_N_FAMILY_REUNION',
    text: '过年回家，亲戚们都围着你问东问西。',
    visualStyle: 'home',
    leftChoice: { text: '发红包打发', nextCardId: '', effects: { money: -2000 } },
    rightChoice: { text: '耐心解答', nextCardId: '', effects: { san: -10, reputation: +10 } }
  },
  'LIVE_S4_N_EMPTY': {
    id: 'LIVE_S4_N_EMPTY',
    text: '喧嚣过后，看着空荡荡的房间，感到一阵空虚。',
    visualStyle: 'minimal',
    leftChoice: { text: '数钱缓解痛苦', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '给老友打电话', nextCardId: '', effects: { san: +20 } }
  },

  // Key Pool (4 Cards)
  'LIVE_S4_K_FINAL_PATH': {
    id: 'LIVE_S4_K_FINAL_PATH',
    text: '【终局抉择】你的直播生涯即将迎来终点，你希望如何被记住？',
    visualStyle: 'star',
    leftChoice: { 
      text: '带货之王，商业传奇', 
      nextCardId: 'WIN_LIVE_TYCOON', 
      effects: { setFlag: FLAGS.LIVE.SELL_OUT } 
    },
    rightChoice: { 
      text: '给大家带来快乐的人', 
      nextCardId: 'WIN_LIVE_STAR', 
      effects: { setFlag: FLAGS.LIVE.AUTHENTIC } 
    }
  },
  'LIVE_S4_K_LAST_STAND': {
    id: 'LIVE_S4_K_LAST_STAND',
    text: '【终局抉择】由于之前的违规操作，你面临全网封杀的风险。',
    visualStyle: 'security',
    leftChoice: { 
      text: '卷款跑路', 
      nextCardId: 'WIN_LIVE_BANNED', 
      effects: { money: +100000, reputation: -100 } 
    },
    rightChoice: { 
      text: '散尽家财赔偿', 
      nextCardId: 'WIN_LIVE_NORMAL', 
      effects: { money: -50000, reputation: +50 } 
    }
  },
  'LIVE_S4_K_SUCCESSION': {
    id: 'LIVE_S4_K_SUCCESSION',
    text: '【终局抉择】是否将你的账号和IP传给下一代？',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '打造家族企业', 
      nextCardId: 'WIN_LIVE_TYCOON', 
      effects: { money: +10000 } 
    },
    rightChoice: { 
      text: '让它随我而去', 
      nextCardId: 'WIN_LIVE_NORMAL', 
      effects: { san: +20 } 
    }
  },
  'LIVE_S4_K_TRUTH': {
    id: 'LIVE_S4_K_TRUTH',
    text: '【终局抉择】有人要出书曝光行业的黑幕，找你做线人。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '揭露一切！', 
      nextCardId: 'WIN_WHISTLEBLOWER', 
      effects: { reputation: +100, money: -5000 } 
    },
    rightChoice: { 
      text: '明哲保身', 
      nextCardId: 'WIN_LIVE_NORMAL', 
      effects: { san: +10 } 
    }
  },

  // ============================================================================
  // ENDINGS
  // ============================================================================
  'WIN_LIVE_STAR': { 
    id: 'WIN_LIVE_STAR', 
    text: '【结局：顶流巨星】\n你成为了全网粉丝最多的主播。你的名字就是流量，你的推荐就是爆款。你拥有了想要的一切，除了隐私。', 
    visualStyle: 'rich', 
    leftChoice: { text: '重来', nextCardId: 'START', effects: {} }, 
    rightChoice: { text: '炫耀', nextCardId: 'START', effects: {} } 
  },
  'WIN_LIVE_TYCOON': { 
    id: 'WIN_LIVE_TYCOON', 
    text: '【结局：商业大亨】\n你不再亲自直播，而是建立了一个庞大的MCN帝国。成千上万的主播为你打工，你躺在金山上数钱。', 
    visualStyle: 'rich', 
    leftChoice: { text: '重来', nextCardId: 'START', effects: {} }, 
    rightChoice: { text: '炫耀', nextCardId: 'START', effects: {} } 
  },
  'WIN_LIVE_BANNED': { 
    id: 'WIN_LIVE_BANNED', 
    text: '【结局：全网封杀】\n因为触碰了底线，你被永久封禁。你的名字成了敏感词，你的过去成了互联网的笑话。', 
    visualStyle: 'noir', 
    leftChoice: { text: '重来', nextCardId: 'START', effects: {} }, 
    rightChoice: { text: '炫耀', nextCardId: 'START', effects: {} } 
  },
  'WIN_LIVE_NORMAL': { 
    id: 'WIN_LIVE_NORMAL', 
    text: '【结局：平凡退场】\n你赚够了钱，选择在热度消退前体面离开。现在你是个快乐的富闲人，偶尔看直播，刷个火箭。', 
    visualStyle: 'home', 
    leftChoice: { text: '重来', nextCardId: 'START', effects: {} }, 
    rightChoice: { text: '炫耀', nextCardId: 'START', effects: {} } 
  },
  'WIN_LIVE_DEBT': { 
    id: 'WIN_LIVE_DEBT', 
    text: '【结局：负债累累】\n盲目扩张和违约让你背上了巨额债务。你只能去打工还债，偶尔在梦里回到那个万众瞩目的直播间。', 
    visualStyle: 'noir', 
    leftChoice: { text: '重来', nextCardId: 'START', effects: {} }, 
    rightChoice: { text: '炫耀', nextCardId: 'START', effects: {} } 
  },
};
