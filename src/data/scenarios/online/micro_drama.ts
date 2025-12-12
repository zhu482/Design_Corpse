import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

export const MICRO_DRAMA_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 初入剧组 (THE SET)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'DRAMA_S1_N_SCRIPT': {
    id: 'DRAMA_S1_N_SCRIPT',
    text: '拿到剧本《重生之我在霸总床上醒来》。每一页都写着“狠狠地”。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '加大尺度！', 
      nextCardId: '', 
      effects: { money: +50, reputation: -5 } 
    },
    rightChoice: { 
      text: '试图讲逻辑', 
      nextCardId: '', 
      effects: { san: -10, reputation: -5 } 
    }
  },
  'DRAMA_S1_N_COVER': {
    id: 'DRAMA_S1_N_COVER',
    text: '甲方要求海报要“出血红色的效果”，字体要比Logo还大。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '加特效！够大！', 
      nextCardId: '', 
      effects: { money: +100, san: -10 } 
    },
    rightChoice: { 
      text: '莫兰迪色系', 
      nextCardId: '', 
      effects: { money: -50, reputation: -5, san: +5 } 
    }
  },
  'DRAMA_S1_N_ACTOR': {
    id: 'DRAMA_S1_N_ACTOR',
    text: '男主是带资进组的，演技像个AI，但要求必须把他P成吴彦祖。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '一键换脸', 
      nextCardId: '', 
      effects: { reputation: -10, money: +50 } 
    },
    rightChoice: { 
      text: '手动精修', 
      nextCardId: '', 
      effects: { hair: -5, reputation: +10 } 
    }
  },
  'DRAMA_S1_N_DEADLINE': {
    id: 'DRAMA_S1_N_DEADLINE',
    text: '还有3小时上线，剪辑师跑路了。导演问你会不会剪辑。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '我会！加钱！', 
      nextCardId: '', 
      effects: { money: +200, hair: -10 } 
    },
    rightChoice: { 
      text: '装死', 
      nextCardId: '', 
      effects: { reputation: -10, san: +5 } 
    }
  },
  'DRAMA_S1_N_PROPS': {
    id: 'DRAMA_S1_N_PROPS',
    text: '剧组经费不足，豪门盛宴的道具是一堆泡面和塑料花。',
    visualStyle: 'minimal',
    leftChoice: { text: '加滤镜遮丑', nextCardId: '', effects: { money: +50, reputation: -5 } },
    rightChoice: { text: '自费买道具', nextCardId: '', effects: { money: -100, reputation: +10 } }
  },
  'DRAMA_S1_N_SOUND': {
    id: 'DRAMA_S1_N_SOUND',
    text: '录音师忘了开麦，全片只有画面没有声音。',
    visualStyle: 'chaos',
    leftChoice: { text: '全程后期配音', nextCardId: '', effects: { hair: -10, money: +50 } },
    rightChoice: { text: '当默片发', nextCardId: '', effects: { reputation: -20, san: +10 } }
  },
  'DRAMA_S1_N_LOCATION': {
    id: 'DRAMA_S1_N_LOCATION',
    text: '霸总的别墅其实是借来的样板房，保安正在赶人。',
    visualStyle: 'street',
    leftChoice: { text: '偷拍几条', nextCardId: '', effects: { san: -10, money: +50 } },
    rightChoice: { text: '换个公园拍', nextCardId: '', effects: { reputation: -5 } }
  },
  'DRAMA_S1_N_MAKEUP': {
    id: 'DRAMA_S1_N_MAKEUP',
    text: '化妆师把女主化成了唱戏的，女主正在哭。',
    visualStyle: 'soap',
    leftChoice: { text: '后期美颜挽救', nextCardId: '', effects: { hair: -5, reputation: +5 } },
    rightChoice: { text: '说这是时尚', nextCardId: '', effects: { reputation: -10, san: +5 } }
  },
  'DRAMA_S1_N_LUNCH': {
    id: 'DRAMA_S1_N_LUNCH',
    text: '剧组盒饭只有咸菜，群演要罢工。',
    visualStyle: 'food',
    leftChoice: { text: '画饼充饥', nextCardId: '', effects: { reputation: -10, money: +50 } },
    rightChoice: { text: '请大家喝奶茶', nextCardId: '', effects: { money: -100, reputation: +20 } }
  },
  'DRAMA_S1_N_SCRIPT_CHANGE': {
    id: 'DRAMA_S1_N_SCRIPT_CHANGE',
    text: '编剧半夜改剧本，把“复仇”改成了“婆媳大战”。',
    visualStyle: 'soap',
    leftChoice: { text: '改就改吧', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '据理力争', nextCardId: '', effects: { san: -10, reputation: +5 } }
  },
  'DRAMA_S1_N_COFFEE': {
    id: 'DRAMA_S1_N_COFFEE',
    text: '导演想喝星巴克，但预算只够买速溶咖啡。',
    visualStyle: 'food',
    leftChoice: { text: '速溶冲泡', nextCardId: '', effects: { reputation: -5, money: +10 } },
    rightChoice: { text: '自掏腰包', nextCardId: '', effects: { money: -30, reputation: +5 } }
  },
  'DRAMA_S1_N_RAIN': {
    id: 'DRAMA_S1_N_RAIN',
    text: '拍外景突然下暴雨，器材都没遮。',
    visualStyle: 'rain',
    leftChoice: { text: '抢救器材', nextCardId: '', effects: { hair: -5, money: +50 } },
    rightChoice: { text: '躲雨', nextCardId: '', effects: { money: -100, san: +5 } }
  },

  // --- KEY POOL (4 Cards) ---
  'DRAMA_S1_K_DIRECTION': {
    id: 'DRAMA_S1_K_DIRECTION',
    text: '投资人觉得现在的剧情不够劲爆，要加一段“扇巴掌”的戏。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '扇得响亮！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.CLICHE_MASTER,
        money: +100,
        reputation: -10
      } 
    },
    rightChoice: { 
      text: '拒绝低俗', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.INNOVATOR,
        san: +10,
        money: -50
      } 
    }
  },
  'DRAMA_S1_K_THEME': {
    id: 'DRAMA_S1_K_THEME',
    text: '你可以决定这部剧的核心卖点。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '极致的狗血', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.CLICHE_MASTER,
        money: +200,
        reputation: -20 
      } 
    },
    rightChoice: { 
      text: '反转的剧情', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.INNOVATOR,
        reputation: +20,
        money: -50
      } 
    }
  },
  'DRAMA_S1_K_STYLE': {
    id: 'DRAMA_S1_K_STYLE',
    text: '后期风格定调：是要“高饱和度多巴胺”还是“电影感黑白”？',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '多巴胺！亮瞎眼！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.CLICHE_MASTER,
        money: +100
      } 
    },
    rightChoice: { 
      text: '黑白高级灰', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.INNOVATOR,
        san: +10,
        reputation: +10
      } 
    }
  },
  'DRAMA_S1_K_TARGET': {
    id: 'DRAMA_S1_K_TARGET',
    text: '目标受众是谁？',
    visualStyle: 'chart',
    leftChoice: { 
      text: '下沉市场', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.CLICHE_MASTER,
        money: +150
      } 
    },
    rightChoice: { 
      text: '文艺青年', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.INNOVATOR,
        reputation: +20
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 流量狂欢 (THE VIRAL LOOP)
  // ==========================================================================

  // --- NORMAL POOL (10 Cards) ---
  'DRAMA_S2_N_TITLE': {
    id: 'DRAMA_S2_N_TITLE',
    text: '数据分析师说标题必须包含“复仇、下跪、百亿”。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '起名鬼才', nextCardId: '', effects: { money: +100, san: -5 } },
    rightChoice: { text: '坚持文艺', nextCardId: '', effects: { money: -50, reputation: +10 } }
  },
  'DRAMA_S2_N_CASTING': {
    id: 'DRAMA_S2_N_CASTING',
    text: '选角现场，全是整容脸。导演说这叫“标准化美学”。',
    visualStyle: 'soap',
    leftChoice: { text: '脸盲了', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '推荐素人', nextCardId: '', effects: { reputation: +10, money: -20 } }
  },
  'DRAMA_S2_N_COMMENTS': {
    id: 'DRAMA_S2_N_COMMENTS',
    text: '评论区吵翻了，有人骂剧情弱智，有人说“我是土狗我爱看”。',
    visualStyle: 'chaos',
    leftChoice: { text: '下场对线', nextCardId: '', effects: { san: -20, reputation: -10 } },
    rightChoice: { text: '雇水军控评', nextCardId: '', effects: { money: -100, reputation: +20 } }
  },
  'DRAMA_S2_N_AD': {
    id: 'DRAMA_S2_N_AD',
    text: '赞助商要求在“分手戏”里强行植入“壮阳药”广告。',
    visualStyle: 'money',
    leftChoice: { text: '为了恰饭', nextCardId: '', effects: { money: +500, reputation: -50 } },
    rightChoice: { text: '誓死不从', nextCardId: '', effects: { money: -200, reputation: +20 } }
  },
  'DRAMA_S2_N_HOTSEARCH': {
    id: 'DRAMA_S2_N_HOTSEARCH',
    text: '你的剧上了热搜，但话题是#现在的短剧有多弱智#。',
    visualStyle: 'chaos',
    leftChoice: { text: '黑红也是红', nextCardId: '', effects: { money: +200, reputation: -20 } },
    rightChoice: { text: '发文道歉', nextCardId: '', effects: { reputation: +10, san: -10 } }
  },
  'DRAMA_S2_N_PLATFORM': {
    id: 'DRAMA_S2_N_PLATFORM',
    text: '平台审核说这一集太暴力，建议打码。',
    visualStyle: 'security',
    leftChoice: { text: '全屏马赛克', nextCardId: '', effects: { reputation: -10, money: +50 } },
    rightChoice: { text: '删减片段', nextCardId: '', effects: { san: -5 } }
  },
  'DRAMA_S2_N_DATA_FAKE': {
    id: 'DRAMA_S2_N_DATA_FAKE',
    text: '运营建议刷点播放量，说“大家都这么干”。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '刷！', nextCardId: '', effects: { money: -200, reputation: -10 } },
    rightChoice: { text: '真实数据', nextCardId: '', effects: { reputation: +10 } }
  },
  'DRAMA_S2_N_FAN_GIFT': {
    id: 'DRAMA_S2_N_FAN_GIFT',
    text: '粉丝寄来了礼物，是一箱刀片。',
    visualStyle: 'delivery',
    leftChoice: { text: '卖废铁', nextCardId: '', effects: { money: +10 } },
    rightChoice: { text: '反思剧情', nextCardId: '', effects: { san: -10 } }
  },
  'DRAMA_S2_N_LIVE': {
    id: 'DRAMA_S2_N_LIVE',
    text: '主演开直播带货，让你去帮忙举灯牌。',
    visualStyle: 'livestream',
    leftChoice: { text: '去！蹭流量', nextCardId: '', effects: { reputation: -5, money: +50 } },
    rightChoice: { text: '不去，丢人', nextCardId: '', effects: { reputation: +5 } }
  },
  'DRAMA_S2_N_PIRACY': {
    id: 'DRAMA_S2_N_PIRACY',
    text: '盗版资源满天飞，大家都在网盘里看你的剧。',
    visualStyle: 'cyber',
    leftChoice: { text: '网盘见', nextCardId: '', effects: { reputation: +20, money: -100 } },
    rightChoice: { text: '维权！', nextCardId: '', effects: { san: -20, money: -50 } }
  },
  'DRAMA_S2_N_INTERVIEW_FAKE': {
    id: 'DRAMA_S2_N_INTERVIEW_FAKE',
    text: '记者想采访你，但要求你按他们写好的稿子念。',
    visualStyle: 'interview',
    leftChoice: { text: '配合演出', nextCardId: '', effects: { money: +50, reputation: -5 } },
    rightChoice: { text: '拒绝采访', nextCardId: '', effects: { reputation: +5 } }
  },
  'DRAMA_S2_N_HATER': {
    id: 'DRAMA_S2_N_HATER',
    text: '黑粉P了你的遗照发给你。',
    visualStyle: 'chaos',
    leftChoice: { text: '报警', nextCardId: '', effects: { san: -20 } },
    rightChoice: { text: 'P回去', nextCardId: '', effects: { san: +10, reputation: -10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'DRAMA_S2_K_ALGORITHM': {
    id: 'DRAMA_S2_K_ALGORITHM',
    text: '平台算法更新了，现在“擦边球”内容流量给得最多。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '拥抱算法', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.VIRAL_GOD,
        money: +300,
        reputation: -20
      } 
    },
    rightChoice: { 
      text: '研究用户心理', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.DATA_SLAVE,
        san: -20,
        money: +100
      } 
    }
  },
  'DRAMA_S2_K_CAMPAIGN': {
    id: 'DRAMA_S2_K_CAMPAIGN',
    text: '有一笔预算做推广。',
    visualStyle: 'money',
    leftChoice: { 
      text: '全投给营销号', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.VIRAL_GOD,
        money: -500,
        reputation: -10 
      } 
    },
    rightChoice: { 
      text: '精准投放', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.DATA_SLAVE,
        money: -200,
        san: -10 
      } 
    }
  },
  'DRAMA_S2_K_CHOICE': {
    id: 'DRAMA_S2_K_CHOICE',
    text: '下一部剧的主题选择：',
    visualStyle: 'chart',
    leftChoice: { 
      text: '跟风热点', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.VIRAL_GOD,
        reputation: -10 
      } 
    },
    rightChoice: { 
      text: '分析数据痛点', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.DATA_SLAVE,
        san: -10 
      } 
    }
  },
  'DRAMA_S2_K_COLLAB': {
    id: 'DRAMA_S2_K_COLLAB',
    text: '有个网红想客串，自带千万粉丝，但演技为零。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '要流量！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.VIRAL_GOD,
        money: +200 
      } 
    },
    rightChoice: { 
      text: '看数据匹配度', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.DATA_SLAVE,
        san: -5 
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 资本博弈 (THE CAPITAL)
  // ==========================================================================

  // --- NORMAL POOL (10 Cards) ---
  'DRAMA_S3_N_IP': {
    id: 'DRAMA_S3_N_IP',
    text: '公司想买下你的剧本IP，开发“元宇宙短剧”。',
    visualStyle: 'rich',
    leftChoice: { text: '卖！', nextCardId: '', effects: { money: +1000, reputation: -10 } },
    rightChoice: { text: '自己开发', nextCardId: '', effects: { money: -500, san: -20 } }
  },
  'DRAMA_S3_N_REGULATION': {
    id: 'DRAMA_S3_N_REGULATION',
    text: '广电新规出台，禁止“炫富”和“重生”。你的剧全中枪了。',
    visualStyle: 'noir',
    leftChoice: { text: '连夜整改', nextCardId: '', effects: { hair: -20, san: -10 } },
    rightChoice: { text: '转战海外版', nextCardId: '', effects: { money: +200, reputation: +10 } }
  },
  'DRAMA_S3_N_FAN_MEETING': {
    id: 'DRAMA_S3_N_FAN_MEETING',
    text: '粉丝见面会，来了三个大妈和一个大爷。他们问你“男主到底爱不爱女主”。',
    visualStyle: 'soap',
    leftChoice: { text: '陪聊一小时', nextCardId: '', effects: { san: +10, reputation: +20 } },
    rightChoice: { text: '推销周边', nextCardId: '', effects: { money: +50, reputation: -10 } }
  },
  'DRAMA_S3_N_AWARD': {
    id: 'DRAMA_S3_N_AWARD',
    text: '你被提名“年度最佳土味短剧奖”。颁奖典礼在洗脚城举行。',
    visualStyle: 'chaos',
    leftChoice: { text: '盛装出席', nextCardId: '', effects: { san: +20, reputation: +10 } },
    rightChoice: { text: '太丢人了', nextCardId: '', effects: { reputation: -10 } }
  },
  'DRAMA_S3_N_INVESTOR': {
    id: 'DRAMA_S3_N_INVESTOR',
    text: '煤老板想投资，唯一要求是让他女儿演女一号。',
    visualStyle: 'rich',
    leftChoice: { text: '没问题！', nextCardId: '', effects: { money: +1000, reputation: -50 } },
    rightChoice: { text: '这不行', nextCardId: '', effects: { reputation: +20, money: -100 } }
  },
  'DRAMA_S3_N_STOCK': {
    id: 'DRAMA_S3_N_STOCK',
    text: '公司准备上市，给你发了期权，但锁定期10年。',
    visualStyle: 'corporate',
    leftChoice: { text: '画大饼？', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '相信未来', nextCardId: '', effects: { san: +5 } }
  },
  'DRAMA_S3_N_SCANDAL': {
    id: 'DRAMA_S3_N_SCANDAL',
    text: '男主被爆出轨，剧组面临停摆。',
    visualStyle: 'chaos',
    leftChoice: { text: '换人重拍', nextCardId: '', effects: { money: -500, hair: -10 } },
    rightChoice: { text: 'AI换脸', nextCardId: '', effects: { reputation: -20, money: -100 } }
  },
  'DRAMA_S3_N_MERCH': {
    id: 'DRAMA_S3_N_MERCH',
    text: '开发周边产品，是做“霸总同款西装”还是“女主同款泪痣贴”？',
    visualStyle: 'shop',
    leftChoice: { text: '西装', nextCardId: '', effects: { money: +200 } },
    rightChoice: { text: '泪痣贴', nextCardId: '', effects: { money: +50, reputation: +10 } }
  },
  'DRAMA_S3_N_CROSSOVER': {
    id: 'DRAMA_S3_N_CROSSOVER',
    text: '和某大牌联名，要拍“奢侈品短剧”。',
    visualStyle: 'rich',
    leftChoice: { text: '提升逼格', nextCardId: '', effects: { reputation: +50, san: -10 } },
    rightChoice: { text: '不接地气', nextCardId: '', effects: { reputation: -10 } }
  },
  'DRAMA_S3_N_RIVAL': {
    id: 'DRAMA_S3_N_RIVAL',
    text: '竞争对手挖你墙角，开价双倍。',
    visualStyle: 'noir',
    leftChoice: { text: '心动了', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '忠诚！', nextCardId: '', effects: { reputation: +20 } }
  },
  'DRAMA_S3_N_TAX': {
    id: 'DRAMA_S3_N_TAX',
    text: '税务局发来通知，让你补缴税款。',
    visualStyle: 'security',
    leftChoice: { text: '老实补缴', nextCardId: '', effects: { money: -500 } },
    rightChoice: { text: '找会计避税', nextCardId: '', effects: { money: -100, reputation: -10 } }
  },
  'DRAMA_S3_N_TEAM_BUILDING': {
    id: 'DRAMA_S3_N_TEAM_BUILDING',
    text: '公司团建去KTV，老板让你唱《感恩的心》。',
    visualStyle: 'corporate',
    leftChoice: { text: '深情演唱', nextCardId: '', effects: { reputation: +10, san: -20 } },
    rightChoice: { text: '装醉', nextCardId: '', effects: { reputation: -5 } }
  },

  // --- KEY POOL (4 Cards) ---
  'DRAMA_S3_K_CONTRACT': {
    id: 'DRAMA_S3_K_CONTRACT',
    text: '头部MCN机构要签你，年薪百万，但要签“竞业协议”，离职赔一千万。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '签卖身契', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.SELL_OUT,
        money: +5000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持独立', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.ARTISTIC_SOUL,
        money: -100,
        reputation: +50
      } 
    }
  },
  'DRAMA_S3_K_BUYOUT': {
    id: 'DRAMA_S3_K_BUYOUT',
    text: '平台想买断你的所有作品版权。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '拿钱走人', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.SELL_OUT,
        money: +3000,
        reputation: -20
      } 
    },
    rightChoice: { 
      text: '版权在手', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.ARTISTIC_SOUL,
        money: -500
      } 
    }
  },
  'DRAMA_S3_K_CHANGE': {
    id: 'DRAMA_S3_K_CHANGE',
    text: '资方要求把悲剧结局改成大团圆，方便拍续集。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '听资方的', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.SELL_OUT,
        money: +500
      } 
    },
    rightChoice: { 
      text: '坚持原版', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.ARTISTIC_SOUL,
        reputation: +30,
        money: -200
      } 
    }
  },
  'DRAMA_S3_K_AD': {
    id: 'DRAMA_S3_K_AD',
    text: '要把剧本改成“定制广告剧”，全程都在卖面膜。',
    visualStyle: 'money',
    leftChoice: { 
      text: '恰烂钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.SELL_OUT,
        money: +1000,
        reputation: -50
      } 
    },
    rightChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.ARTISTIC_SOUL,
        san: +10
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局之战 (THE FINALE)
  // ==========================================================================

  // --- NORMAL POOL (10 Cards) ---
  'DRAMA_S4_N_COPYCAT': {
    id: 'DRAMA_S4_N_COPYCAT',
    text: '市面上出现了100部模仿你的剧，连台词都一样。',
    visualStyle: 'chaos',
    leftChoice: { text: '告他们！', nextCardId: '', effects: { money: -200, san: -20 } },
    rightChoice: { text: '我是鼻祖', nextCardId: '', effects: { reputation: +50 } }
  },
  'DRAMA_S4_N_AI_DIRECTOR': {
    id: 'DRAMA_S4_N_AI_DIRECTOR',
    text: 'Sora 2.0 发布了，输入剧本直接生成4K视频。演员和摄像都失业了。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '转型AI导演', nextCardId: '', effects: { money: +500, hair: -10 } },
    rightChoice: { text: '坚持实拍', nextCardId: '', effects: { money: -500, reputation: +50 } }
  },
  'DRAMA_S4_N_RETIRE': {
    id: 'DRAMA_S4_N_RETIRE',
    text: '赚够了，身体也垮了。医生建议你去云南大理疗养。',
    visualStyle: 'nature',
    leftChoice: { text: '去大理', nextCardId: '', effects: { san: +50, money: -1000 } },
    rightChoice: { text: '死在工位上', nextCardId: '', effects: { money: +2000, san: -50 } }
  },
  'DRAMA_S4_N_INTERVIEW': {
    id: 'DRAMA_S4_N_INTERVIEW',
    text: '《GQ》杂志采访你：“如何评价现在的短剧市场？”',
    visualStyle: 'interview',
    leftChoice: { text: '全是垃圾', nextCardId: '', effects: { reputation: +100, money: -100 } },
    rightChoice: { text: '未来可期', nextCardId: '', effects: { reputation: -20, money: +100 } }
  },
  'DRAMA_S4_N_CLASS': {
    id: 'DRAMA_S4_N_CLASS',
    text: '有人请你去开课，“教大家如何月入十万”。',
    visualStyle: 'lecture',
    leftChoice: { text: '割韭菜！', nextCardId: '', effects: { money: +500, reputation: -20 } },
    rightChoice: { text: '劝退', nextCardId: '', effects: { reputation: +20 } }
  },
  'DRAMA_S4_N_MEMOIR': {
    id: 'DRAMA_S4_N_MEMOIR',
    text: '出版社找你写回忆录《我的狗血人生》。',
    visualStyle: 'book',
    leftChoice: { text: '写！', nextCardId: '', effects: { money: +100, reputation: +10 } },
    rightChoice: { text: '没空', nextCardId: '', effects: { san: +5 } }
  },
  'DRAMA_S4_N_HEALTH': {
    id: 'DRAMA_S4_N_HEALTH',
    text: '体检报告出来了，除了发量，其他指标都在报警。',
    visualStyle: 'hospital',
    leftChoice: { text: '住院调理', nextCardId: '', effects: { money: -500, san: +20 } },
    rightChoice: { text: '吃药硬扛', nextCardId: '', effects: { san: -20 } }
  },
  'DRAMA_S4_N_RETURN': {
    id: 'DRAMA_S4_N_RETURN',
    text: '前公司老板破产了，来找你借钱。',
    visualStyle: 'street',
    leftChoice: { text: '借给他', nextCardId: '', effects: { money: -500, reputation: +10 } },
    rightChoice: { text: '嘲笑他', nextCardId: '', effects: { san: +10, reputation: -10 } }
  },
  'DRAMA_S4_N_DREAM': {
    id: 'DRAMA_S4_N_DREAM',
    text: '做梦梦到自己还在做第一张海报，被甲方骂醒了。',
    visualStyle: 'sleep',
    leftChoice: { text: '继续睡', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '起来工作', nextCardId: '', effects: { san: -10 } }
  },
  'DRAMA_S4_N_VIRAL_AGAIN': {
    id: 'DRAMA_S4_N_VIRAL_AGAIN',
    text: '随便拍的生活Vlog突然火了。',
    visualStyle: 'livestream',
    leftChoice: { text: '转型博主', nextCardId: '', effects: { money: +200 } },
    rightChoice: { text: '无视', nextCardId: '', effects: { reputation: +10 } }
  },
  'DRAMA_S4_N_AWARD_LIFETIME': {
    id: 'DRAMA_S4_N_AWARD_LIFETIME',
    text: '获得了“终身成就奖”，奖杯是纯金的土味情话大全。',
    visualStyle: 'rich',
    leftChoice: { text: '欣然接受', nextCardId: '', effects: { reputation: +50 } },
    rightChoice: { text: '拒领', nextCardId: '', effects: { reputation: +20, san: +10 } }
  },
  'DRAMA_S4_N_DISCIPLE': {
    id: 'DRAMA_S4_N_DISCIPLE',
    text: '你的徒弟拍了一部爆款，并在获奖感言里感谢你。',
    visualStyle: 'school',
    leftChoice: { text: '欣慰', nextCardId: '', effects: { san: +10 } },
    rightChoice: { text: '嫉妒', nextCardId: '', effects: { san: -10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'DRAMA_S4_K_LEGACY': {
    id: 'DRAMA_S4_K_LEGACY',
    text: '你最后一部剧本写完了。这是你的封山之作。',
    visualStyle: 'sunset',
    leftChoice: { 
      text: '拍成艺术片', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.LEGEND,
        reputation: +100,
        money: -2000
      } 
    },
    rightChoice: { 
      text: '拍成爽剧', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.BURNOUT,
        money: +5000,
        san: -50
      } 
    }
  },
  'DRAMA_S4_K_STUDENT': {
    id: 'DRAMA_S4_K_STUDENT',
    text: '有个天才新人想拜你为师，他眼里有光。',
    visualStyle: 'school',
    leftChoice: { 
      text: '倾囊相授', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.LEGEND,
        reputation: +50
      } 
    },
    rightChoice: { 
      text: '教会徒弟饿死师傅', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.BURNOUT,
        money: +100
      } 
    }
  },
  'DRAMA_S4_K_DONATION': {
    id: 'DRAMA_S4_K_DONATION',
    text: '赚了这么多钱，要不要捐给电影学院设立奖学金？',
    visualStyle: 'money',
    leftChoice: { 
      text: '捐！留名青史', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.LEGEND,
        money: -5000,
        reputation: +100
      } 
    },
    rightChoice: { 
      text: '留着自己花', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.BURNOUT,
        money: +100
      } 
    }
  },
  'DRAMA_S4_K_MOVIE': {
    id: 'DRAMA_S4_K_MOVIE',
    text: '有人邀请你执导一部真正的院线电影。',
    visualStyle: 'cinema',
    leftChoice: { 
      text: '追逐梦想', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.LEGEND,
        san: -50,
        reputation: +50
      } 
    },
    rightChoice: { 
      text: '太累了，不去', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MICRO_DRAMA.BURNOUT,
        san: +50
      } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_DRAMA_GOD': {
    id: 'WIN_DRAMA_GOD',
    text: '【结局：短剧教父】\n你重新定义了短剧。戛纳电影节甚至为你设立了“最佳竖屏叙事奖”。你证明了土到极致就是潮。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_DRAMA_RICH': {
    id: 'WIN_DRAMA_RICH',
    text: '【结局：隐形富豪】\n虽然被骂拍烂片，但你住进了半山别墅。你不再看剧，只看银行卡余额。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_DRAMA_MEME': {
    id: 'WIN_DRAMA_MEME',
    text: '【结局：鬼畜全明星】\n你的剧没火，但你的表情包火了。你成了B站鬼畜区的常驻素材。',
    visualStyle: 'chaos',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
};
