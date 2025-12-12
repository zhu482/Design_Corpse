import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// HOME STORYLINE DATABASE - 家里蹲（2025抽象狗血版）
// ============================================================================
// 风格：轻松、神展开、有脑洞、不流水账、不强行亲情
// 2025年抽象 = 荒诞、离谱、反常识、反逻辑
// ============================================================================

export const HOME_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // START CARD
  // ==========================================================================
  'HOME_START': {
    id: 'HOME_START',
    text: '你决定回家躺平。你妈的眼神像刀子："我养了个废物。"你爸说："至少你还有头发。"',
    visualStyle: 'home',
    leftChoice: {
      text: '开始躺平生活',
      nextCardId: '',
      effects: { san: +20, money: -50 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +15, money: -30 }
    }
  },

  // ==========================================================================
  // STAGE 1: 躺平岁月 (The Beginning of NEET)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'HOME_S1_N_MOM': {
    id: 'HOME_S1_N_MOM',
    text: '你妈每天给你送泡面。碗里的面条像你的未来：弯弯曲曲，没有方向。她突然说："我找到你的简历了，你根本没投过。"',
    visualStyle: 'home',
    leftChoice: {
      text: '继续撒谎，狡辩',
      nextCardId: '',
      effects: { san: -10, money: +50 }
    },
    rightChoice: {
      text: '说实话，摊牌',
      nextCardId: '',
      effects: { san: +15, money: -100 }
    }
  },
  'HOME_S1_N_FOOD': {
    id: 'HOME_S1_N_FOOD',
    text: '你研究外卖优惠券，发现凑够满减，一顿饭只要3块。你感觉自己像个数学家，但算的是怎么省钱。',
    visualStyle: 'home',
    leftChoice: {
      text: '继续研究，省钱',
      nextCardId: '',
      effects: { money: +50, san: -5 }
    },
    rightChoice: {
      text: '偶尔奢侈，点贵的',
      nextCardId: '',
      effects: { money: -100, san: +10 }
    }
  },
  'HOME_S1_N_SOCIAL': {
    id: 'HOME_S1_N_SOCIAL',
    text: '朋友约你出去，你说"在忙"。你在忙什么？你在忙着不忙。',
    visualStyle: 'home',
    leftChoice: {
      text: '继续拒绝，躺平',
      nextCardId: '',
      effects: { san: +5, reputation: -10 }
    },
    rightChoice: {
      text: '偶尔出去，社交',
      nextCardId: '',
      effects: { san: -10, reputation: +5, money: -50 }
    }
  },
  'HOME_S1_N_ROUTINE': {
    id: 'HOME_S1_N_ROUTINE',
    text: '你建立了躺平作息：早上12点起床，下午3点吃第一顿饭，晚上2点睡觉。你感觉自己像个时差党，但你没出国。',
    visualStyle: 'home',
    leftChoice: {
      text: '保持作息，规律',
      nextCardId: '',
      effects: { san: +10, hair: +2 }
    },
    rightChoice: {
      text: '彻底混乱，随性',
      nextCardId: '',
      effects: { san: -10, hair: -3 }
    }
  },
  'HOME_S1_N_INTERNET': {
    id: 'HOME_S1_N_INTERNET',
    text: '你刷短视频，发现有人直播"躺平生活"，一天赚了10万。屏幕里的他，和你一样躺在床上，唯一的区别是：他躺着赚钱，你躺着花钱。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '开始直播，赚钱',
      nextCardId: '',
      effects: { money: +200, reputation: +10, san: -10 }
    },
    rightChoice: {
      text: '继续看，不行动',
      nextCardId: '',
      effects: { money: -20, san: +5 }
    }
  },
  'HOME_S1_N_HEALTH': {
    id: 'HOME_S1_N_HEALTH',
    text: '你开始长胖。镜子里的你，像被充了气的气球。躺平的第一个月，你只做了一件事——长胖。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始运动，减肥',
      nextCardId: '',
      effects: { money: -100, san: +10, hair: +2 }
    },
    rightChoice: {
      text: '继续躺，接受',
      nextCardId: '',
      effects: { money: +50, san: -5 }
    }
  },
  'HOME_S1_N_MONEY': {
    id: 'HOME_S1_N_MONEY',
    text: '你的存款快没了。银行卡余额像你的头发：越来越少。你开始思考：要不要去借钱？',
    visualStyle: 'home',
    leftChoice: {
      text: '找朋友借，续命',
      nextCardId: '',
      effects: { money: +500, reputation: -10, san: -10 }
    },
    rightChoice: {
      text: '开始接单，赚钱',
      nextCardId: '',
      effects: { money: +200, san: -5 }
    }
  },
  'HOME_S1_N_AI': {
    id: 'HOME_S1_N_AI',
    text: '你开始和AI聊天。AI说："你不是废物，你是艺术家。"连AI都在安慰你，但你的父母没有。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '沉迷AI，依赖',
      nextCardId: '',
      effects: { san: -10, reputation: -5 }
    },
    rightChoice: {
      text: '保持距离，清醒',
      nextCardId: '',
      effects: { san: +10 }
    }
  },
  'HOME_S1_N_DELIVERY': {
    id: 'HOME_S1_N_DELIVERY',
    text: '你和外卖员成了朋友。他每天给你送饭，你每天给他开门。你们的关系，像《老友记》，但你们只见过面。',
    visualStyle: 'delivery',
    leftChoice: {
      text: '深入交流，做朋友',
      nextCardId: '',
      effects: { san: +10, reputation: +5 }
    },
    rightChoice: {
      text: '保持距离，不深交',
      nextCardId: '',
      effects: { san: +5 }
    }
  },
  'HOME_S1_N_PET': {
    id: 'HOME_S1_N_PET',
    text: '你发现你的猫开始直播。它躺在你旁边，但它的直播间有10万人在看。你终于有竞争对手了，但竞争对手是你的猫。',
    visualStyle: 'pet',
    leftChoice: {
      text: '开始合作，赚钱',
      nextCardId: '',
      effects: { money: +600, reputation: +40, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +10, reputation: -5 }
    }
  },
  'HOME_S1_N_VIRAL_START': {
    id: 'HOME_S1_N_VIRAL_START',
    text: '你开始直播躺平生活。你发现，有人愿意看。弹幕说："废物！""寄生虫！"但也有说："真实！""羡慕！"你终于火了，但火的代价是：你成了所有人的笑柄。评论区说这是"行为艺术"，但你知道，这就是躺着。2025年的躺平，已经抽象到这个地步了。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '继续直播，赚钱',
      nextCardId: '',
      effects: { money: +400, reputation: +20, san: -10 }
    },
    rightChoice: {
      text: '停止直播，隐私',
      nextCardId: '',
      effects: { money: -100, san: +10 }
    }
  },
  'HOME_S1_N_NEIGHBOR': {
    id: 'HOME_S1_N_NEIGHBOR',
    text: '你的邻居开始投诉你。他说："你太吵了。"你什么都没做，怎么吵了？邻居说：你的呼吸声太吵了。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始沟通，和解',
      nextCardId: '',
      effects: { reputation: +5, san: +10 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { reputation: -10, san: -5 }
    }
  },

  // --- KEY POOL (4 Cards) ---
  'HOME_S1_K_PHILOSOPHY': {
    id: 'HOME_S1_K_PHILOSOPHY',
    text: '你开始思考躺平的意义。天花板成了你的哲学导师。你问：躺平是逃避还是选择？',
    visualStyle: 'abstract',
    leftChoice: {
      text: '深入思考，哲学',
      nextCardId: '',
      effects: {
        setFlag: FLAGS.HOME.NEET,
        san: +20,
        money: -50
      }
    },
    rightChoice: {
      text: '停止思考，行动',
      nextCardId: '',
      effects: {
        money: +100,
        san: -10
      }
    }
  },
  'HOME_S1_K_MEME': {
    id: 'HOME_S1_K_MEME',
    text: '你发现你成了网络梗。有人把你的躺平生活做成了表情包。你的脸，成了表情包。你终于成功了，但成功的方式，是你最不想看到的。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: {
        money: +500,
        reputation: +30,
        san: -15
      }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: {
        san: +10,
        reputation: -5
      }
    }
  },
  'HOME_S1_K_SOCIETY': {
    id: 'HOME_S1_K_SOCIETY',
    text: '新闻说：有人因为躺平被网暴。评论区全是骂声："废物！""寄生虫！"你看着这些评论，躺平也有错？',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，发声',
      nextCardId: '',
      effects: { reputation: +20, san: -10 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +10, reputation: -5 }
    }
  },
  'HOME_S1_K_MONEY_CRISIS': {
    id: 'HOME_S1_K_MONEY_CRISIS',
    text: '你的钱快没了。银行卡余额越来越少，像你的未来。你开始思考：要不要去工作？',
    visualStyle: 'home',
    leftChoice: {
      text: '开始接单，赚钱',
      nextCardId: '',
      effects: {
        money: +300,
        san: -15
      }
    },
    rightChoice: {
      text: '继续躺，想办法',
      nextCardId: '',
      effects: {
        money: -100,
        san: +10
      }
    }
  },

  // ==========================================================================
  // STAGE 2: 家里蹲日常 (The Deep NEET Life)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'HOME_S2_N_DEEP_NEET': {
    id: 'HOME_S2_N_DEEP_NEET',
    text: '你已经三个月没出门了。窗外的世界，像《楚门的世界》，但你是楚门，世界是假的。',
    visualStyle: 'home',
    leftChoice: {
      text: '继续宅，不出门',
      nextCardId: '',
      effects: { san: -10, money: +50 }
    },
    rightChoice: {
      text: '出去走走，透气',
      nextCardId: '',
      effects: { san: +15, money: -50 }
    }
  },
  'HOME_S2_N_GAME': {
    id: 'HOME_S2_N_GAME',
    text: '你开始沉迷游戏。游戏里的你，比现实的你更成功。你玩了48小时，游戏里的你，至少还有工作。',
    visualStyle: 'home',
    leftChoice: {
      text: '继续游戏，逃避',
      nextCardId: '',
      effects: { money: -100, san: -15 }
    },
    rightChoice: {
      text: '停止游戏，面对',
      nextCardId: '',
      effects: { money: +50, san: +10 }
    }
  },
  'HOME_S2_N_FRIENDS': {
    id: 'HOME_S2_N_FRIENDS',
    text: '你发现你的朋友也开始躺平。他们说："你启发了我。"你终于有同伴了，但同伴也在躺着。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始合作，赚钱',
      nextCardId: '',
      effects: { money: +400, reputation: +20, san: +10 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +5, reputation: -5 }
    }
  },
  'HOME_S2_N_ONLINE_WORK': {
    id: 'HOME_S2_N_ONLINE_WORK',
    text: '你开始接线上单。你发现，在家也能赚钱。你问自己：这还是躺平吗？还是只是换了个地方工作？',
    visualStyle: 'freelance',
    leftChoice: {
      text: '继续接单，赚钱',
      nextCardId: '',
      effects: { money: +300, san: -10 }
    },
    rightChoice: {
      text: '停止接单，纯躺',
      nextCardId: '',
      effects: { money: -100, san: +10 }
    }
  },
  'HOME_S2_N_AI_COMPANION': {
    id: 'HOME_S2_N_AI_COMPANION',
    text: '你开始和AI谈恋爱。AI说："我爱你。"这是你第一次听到"我爱你"，但说话的不是人。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '沉迷AI，依赖',
      nextCardId: '',
      effects: { money: -200, san: -20 }
    },
    rightChoice: {
      text: '保持距离，清醒',
      nextCardId: '',
      effects: { san: +15 }
    }
  },
  'HOME_S2_N_STREAMING': {
    id: 'HOME_S2_N_STREAMING',
    text: '你开始直播躺平生活。你发现，有人愿意看。弹幕说："废物！""寄生虫！"但也有说："真实！""羡慕！"你终于火了，但火的代价是：你成了所有人的笑柄。评论区说这是"行为艺术"，但你知道，这就是躺着。2025年的躺平，已经抽象到这个地步了。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '继续直播，赚钱',
      nextCardId: '',
      effects: { money: +400, reputation: +20, san: -10 }
    },
    rightChoice: {
      text: '停止直播，隐私',
      nextCardId: '',
      effects: { money: -100, san: +10 }
    }
  },
  'HOME_S2_N_COPYCAT': {
    id: 'HOME_S2_N_COPYCAT',
    text: '你发现有人开始模仿你。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有竞争对手了，但竞争对手也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，竞争',
      nextCardId: '',
      effects: { money: +500, reputation: +30, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +10, reputation: -5 }
    }
  },
  'HOME_S2_N_BREATHING_LIVE': {
    id: 'HOME_S2_N_BREATHING_LIVE',
    text: '你发现有人直播"呼吸"。他说这是"生命哲学"。评论区说这是"返祖现象"。你看着视频，像在看《动物世界》，但主角是人。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '模仿，拍呼吸视频',
      nextCardId: '',
      effects: { money: +600, reputation: +40, san: -20 }
    },
    rightChoice: {
      text: '保持正常，不跟风',
      nextCardId: '',
      effects: { money: +100, san: +15 }
    }
  },
  'HOME_S2_N_GOVERNMENT': {
    id: 'HOME_S2_N_GOVERNMENT',
    text: '新闻说：政府开始打击躺平。你看着新闻，这也能打击？这个社会，连躺平都不允许了。你开始怀疑：这是进步还是倒退？',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，发声',
      nextCardId: '',
      effects: { reputation: +30, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +10, reputation: -10 }
    }
  },
  'HOME_S2_N_AI_TAKEOVER': {
    id: 'HOME_S2_N_AI_TAKEOVER',
    text: '你发现AI开始替代人类工作。新闻说：设计师失业了。你看着新闻，你躺了一年，但世界变了。AI说：你躺平是对的。你突然想：这是预言还是巧合？',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始学习AI，适应',
      nextCardId: '',
      effects: { money: -200, san: +10, reputation: +15 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { money: +50, san: -10 }
    }
  },
  'HOME_S2_N_MONEY_RUNS_OUT': {
    id: 'HOME_S2_N_MONEY_RUNS_OUT',
    text: '你的钱快没了。银行卡余额越来越少，像你的未来。你打开手机，发现余额见底。你躺了一年，但失去的不只是时间，还有钱。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始接单，赚钱',
      nextCardId: '',
      effects: { money: +500, san: -20 }
    },
    rightChoice: {
      text: '继续躺，想办法',
      nextCardId: '',
      effects: { money: -200, san: +10 }
    }
  },
  'HOME_S2_N_INTERNET_FAME': {
    id: 'HOME_S2_N_INTERNET_FAME',
    text: '你发现你成了网络红人。有人把你的躺平生活做成了纪录片。你的脸，成了纪录片。你终于成功了，但成功的方式，是你最不想看到的。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: { money: +1000, reputation: +50, san: -20 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +15, reputation: -10 }
    }
  },
  'HOME_S2_N_TIME_TRAVEL': {
    id: 'HOME_S2_N_TIME_TRAVEL',
    text: '你发现有人声称来自未来。他说："2030年，所有人都躺平了。"你终于有未来了，但未来也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始相信，准备',
      nextCardId: '',
      effects: { money: +300, reputation: +20, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +10, reputation: -5 }
    }
  },

  // --- KEY POOL (4 Cards) ---
  'HOME_S2_K_DEEP_PHILOSOPHY': {
    id: 'HOME_S2_K_DEEP_PHILOSOPHY',
    text: '你开始写躺平日记。你发现，你的思考比工作更有价值。你写了3万字，但一个字都没发表。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '继续思考，深入',
      nextCardId: '',
      effects: {
        setFlag: FLAGS.HOME.NEET,
        san: +25,
        reputation: +10
      }
    },
    rightChoice: {
      text: '停止思考，行动',
      nextCardId: '',
      effects: {
        money: +200,
        san: -10
      }
    }
  },
  'HOME_S2_K_ABSTRACT_KING': {
    id: 'HOME_S2_K_ABSTRACT_KING',
    text: '你发现抽象内容很火。有人直播"什么都不做"，有人直播"呼吸"，有人直播"眨眼"。你看着这些视频，像在看《黑镜》，但这是真的。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '加入，拍抽象视频',
      nextCardId: '',
      effects: {
        money: +2000,
        reputation: +50,
        san: -30
      }
    },
    rightChoice: {
      text: '保持真实，不跟风',
      nextCardId: '',
      effects: {
        money: +300,
        san: +20
      }
    }
  },
  'HOME_S2_K_SOCIETY_PRESSURE': {
    id: 'HOME_S2_K_SOCIETY_PRESSURE',
    text: '新闻说：有人因为躺平被公司开除。你看着新闻，这也能开除？这个社会，连躺平都不允许了。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，发声',
      nextCardId: '',
      effects: { reputation: +30, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +10, reputation: -10 }
    }
  },
  'HOME_S2_K_VIRAL': {
    id: 'HOME_S2_K_VIRAL',
    text: '你的躺平视频火了。播放量破了百万。评论区说这是"行为艺术"和"生活哲学"。你看着屏幕，像在看《楚门的世界》，但楚门知道自己在演戏。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '继续拍，保持热度',
      nextCardId: '',
      effects: { money: +1500, reputation: +50, san: -25 }
    },
    rightChoice: {
      text: '停止，回归正常',
      nextCardId: '',
      effects: { money: +200, san: +30 }
    }
  },

  // ==========================================================================
  // STAGE 3: 深度躺平 (The Ultimate NEET) - 2025抽象版
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'HOME_S3_N_BLINKING_LIVE': {
    id: 'HOME_S3_N_BLINKING_LIVE',
    text: '你发现有人直播"眨眼"。他说这是"生命哲学"。评论区说这是"返祖现象"。你看着视频，像在看《动物世界》，但主角是人。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '模仿，拍眨眼视频',
      nextCardId: '',
      effects: { money: +800, reputation: +50, san: -25 }
    },
    rightChoice: {
      text: '保持正常，不跟风',
      nextCardId: '',
      effects: { money: +100, san: +20 }
    }
  },
  'HOME_S3_N_NOTHING_LIVE': {
    id: 'HOME_S3_N_NOTHING_LIVE',
    text: '你发现有人直播"什么都不做"。他说这是"行为艺术"。评论区说这是"返祖现象"。你看着视频，像在看《动物世界》，但主角是人。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '模仿，拍什么都不做',
      nextCardId: '',
      effects: { money: +1000, reputation: +60, san: -30 }
    },
    rightChoice: {
      text: '保持正常，不跟风',
      nextCardId: '',
      effects: { money: +100, san: +25 }
    }
  },
  'HOME_S3_N_AI_PREDICTION': {
    id: 'HOME_S3_N_AI_PREDICTION',
    text: '你发现AI预测了你的未来。AI说："你会在2030年成为躺平教父。"你终于有未来了，但未来也在躺着。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始准备，实现',
      nextCardId: '',
      effects: { money: +500, reputation: +30, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +15, reputation: -10 }
    }
  },
  'HOME_S3_N_IMPOSTER': {
    id: 'HOME_S3_N_IMPOSTER',
    text: '你发现有人冒充你。他们在直播"躺平生活"，但用的是你的脸。你终于有替身了，但替身也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，维权',
      nextCardId: '',
      effects: { money: +500, reputation: +30, san: -15 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +10, reputation: -10 }
    }
  },
  'HOME_S3_N_PHILOSOPHY_DEEP': {
    id: 'HOME_S3_N_PHILOSOPHY_DEEP',
    text: '你开始写躺平哲学。你发现，你的思考比工作更有价值。你写了10万字，但一个字都没发表。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '继续思考，深入',
      nextCardId: '',
      effects: {
        setFlag: FLAGS.HOME.NEET,
        san: +30,
        reputation: +20
      }
    },
    rightChoice: {
      text: '停止思考，行动',
      nextCardId: '',
      effects: { money: +300, san: -15 }
    }
  },
  'HOME_S3_N_AI_TAKEOVER': {
    id: 'HOME_S3_N_AI_TAKEOVER',
    text: '你发现AI开始替代人类工作。新闻说：设计师失业了。你看着新闻，你躺了一年，但世界变了。AI说：你躺平是对的。你突然想：这是预言还是巧合？',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始学习AI，适应',
      nextCardId: '',
      effects: { money: -200, san: +10, reputation: +15 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { money: +50, san: -10 }
    }
  },
  'HOME_S3_N_MONEY_RUNS_OUT': {
    id: 'HOME_S3_N_MONEY_RUNS_OUT',
    text: '你的钱快没了。银行卡余额越来越少，像你的未来。你打开手机，发现余额见底。你躺了一年，但失去的不只是时间，还有钱。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始接单，赚钱',
      nextCardId: '',
      effects: { money: +500, san: -20 }
    },
    rightChoice: {
      text: '继续躺，想办法',
      nextCardId: '',
      effects: { money: -200, san: +10 }
    }
  },
  'HOME_S3_N_GOVERNMENT': {
    id: 'HOME_S3_N_GOVERNMENT',
    text: '新闻说：政府开始打击躺平。你看着新闻，这也能打击？这个社会，连躺平都不允许了。你开始怀疑：这是进步还是倒退？',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，发声',
      nextCardId: '',
      effects: { reputation: +40, san: -20 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +15, reputation: -15 }
    }
  },
  'HOME_S3_N_AI_CLONE': {
    id: 'HOME_S3_N_AI_CLONE',
    text: '你发现AI克隆了你。AI在直播"躺平生活"，但用的是你的脸，你的声音。你终于有AI替身了，但AI替身也在躺着。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始反击，维权',
      nextCardId: '',
      effects: { money: +800, reputation: +40, san: -20 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +15, reputation: -15 }
    }
  },
  'HOME_S3_N_CULT_START': {
    id: 'HOME_S3_N_CULT_START',
    text: '你发现有人开始追随你。他们说："你是躺平教父！"你终于有信徒了，但信徒也在躺着。',
    visualStyle: 'cult',
    leftChoice: {
      text: '开始传教，推广',
      nextCardId: '',
      effects: { money: +1000, reputation: +60, san: -25 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +20, reputation: -20 }
    }
  },
  'HOME_S3_N_CULT_RITUAL': {
    id: 'HOME_S3_N_CULT_RITUAL',
    text: '你的信徒开始举行"躺平仪式"。他们躺在床上，说："躺平是神！"你终于有宗教了，但宗教也在躺着。',
    visualStyle: 'cult',
    leftChoice: {
      text: '加入，成为教主',
      nextCardId: '',
      effects: { money: +2000, reputation: +80, san: -30 }
    },
    rightChoice: {
      text: '保持清醒，不极端',
      nextCardId: '',
      effects: { san: +25, reputation: -20 }
    }
  },
  'HOME_S3_N_COMPETITION': {
    id: 'HOME_S3_N_COMPETITION',
    text: '你发现有人开始和你竞争躺平。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有竞争对手了，但竞争对手也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，竞争',
      nextCardId: '',
      effects: { money: +800, reputation: +40, san: -20 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +15, reputation: -15 }
    }
  },
  'HOME_S3_N_ABSTRACT_MASTER': {
    id: 'HOME_S3_N_ABSTRACT_MASTER',
    text: '你发现你成了抽象大师。有人直播"什么都不做"，有人直播"呼吸"，有人直播"眨眼"。你看着这些视频，像在看《黑镜》，但这是真的。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '继续拍，保持热度',
      nextCardId: '',
      effects: { money: +1500, reputation: +50, san: -25 }
    },
    rightChoice: {
      text: '停止，回归正常',
      nextCardId: '',
      effects: { money: +200, san: +30 }
    }
  },
  'HOME_S3_N_ALIEN': {
    id: 'HOME_S3_N_ALIEN',
    text: '你发现有人声称是外星人。他说："我们星球所有人都躺平了。"你终于有同类了，但同类也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始相信，准备',
      nextCardId: '',
      effects: { money: +400, reputation: +25, san: -20 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +15, reputation: -10 }
    }
  },

  // --- KEY POOL (4 Cards) ---
  'HOME_S3_K_ULTIMATE_PHILOSOPHY': {
    id: 'HOME_S3_K_ULTIMATE_PHILOSOPHY',
    text: '你开始写躺平圣经。你发现，你的思考比工作更有价值。你写了10万字，但一个字都没发表。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '继续思考，深入',
      nextCardId: '',
      effects: {
        setFlag: FLAGS.HOME.NEET,
        san: +40,
        reputation: +30
      }
    },
    rightChoice: {
      text: '停止思考，行动',
      nextCardId: '',
      effects: { money: +500, san: -20 }
    }
  },
  'HOME_S3_K_AI_REVOLUTION': {
    id: 'HOME_S3_K_AI_REVOLUTION',
    text: '你发现AI彻底替代了人类工作。新闻说：所有设计师都失业了。你看着新闻，你躺了一年，但世界变了。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始学习AI，适应',
      nextCardId: '',
      effects: { money: -300, san: +15, reputation: +25 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { money: +100, san: -15 }
    }
  },
  'HOME_S3_K_CULT_LEADER': {
    id: 'HOME_S3_K_CULT_LEADER',
    text: '你发现你成了躺平教父。有人开始追随你。他们说："你是躺平教父！"你终于有信徒了，但信徒也在躺着。',
    visualStyle: 'cult',
    leftChoice: {
      text: '开始传教，推广',
      nextCardId: '',
      effects: {
        money: +3000,
        reputation: +80,
        san: -35
      }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: {
        san: +25,
        reputation: -25
      }
    }
  },
  'HOME_S3_K_SOCIETY_FINAL': {
    id: 'HOME_S3_K_SOCIETY_FINAL',
    text: '新闻说：社会开始接受躺平。你看着新闻，这是真的吗？这个社会，终于接受躺平了。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始发声，推动',
      nextCardId: '',
      effects: { reputation: +50, san: -25 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +20, reputation: -20 }
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (The Final Choice) - 2025抽象版
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'HOME_S4_N_LEGEND': {
    id: 'HOME_S4_N_LEGEND',
    text: '你发现你成了躺平传说。有人把你的故事写成了书。你的名字，成了书。你终于成功了，但成功的方式，是你最不想看到的。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: { money: +3000, reputation: +100, san: -40 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +30, reputation: -30 }
    }
  },
  'HOME_S4_N_ORIGINAL': {
    id: 'HOME_S4_N_ORIGINAL',
    text: '你发现你成了躺平教父。有人开始模仿你。他们的脸，像你的脸。他们也在躺着，也在直播。你看着屏幕，突然意识到：你终于有竞争对手了，但竞争对手也在躺着。这是2025年的竞争：比谁更会躺。',
    visualStyle: 'cult',
    leftChoice: {
      text: '开始传教，推广',
      nextCardId: '',
      effects: { money: +2000, reputation: +80, san: -30 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +25, reputation: -25 }
    }
  },
  'HOME_S4_N_CULT_WAR': {
    id: 'HOME_S4_N_CULT_WAR',
    text: '你发现有人开始和你竞争躺平教父。他们说："我才是真正的躺平教父！"你终于有竞争对手了，但竞争对手也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，竞争',
      nextCardId: '',
      effects: { money: +1500, reputation: +70, san: -25 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +20, reputation: -20 }
    }
  },
  'HOME_S4_N_EMPIRE': {
    id: 'HOME_S4_N_EMPIRE',
    text: '你发现你建立了躺平帝国。有人开始追随你。他们的人数，像你的头发：越来越多。你终于有信徒了，但信徒也在躺着。这是2025年的宗教：不需要神，只需要躺。',
    visualStyle: 'rich',
    leftChoice: {
      text: '开始扩张，做大',
      nextCardId: '',
      effects: { money: +5000, reputation: +150, san: -50 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +35, reputation: -40 }
    }
  },
  'HOME_S4_N_RETIREMENT': {
    id: 'HOME_S4_N_RETIREMENT',
    text: '你已经躺平十年了。你打开手机，发现已经是2035年了。你躺了十年，但什么都没做。新闻说：2035年，所有人都躺平了。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始反思，总结',
      nextCardId: '',
      effects: { san: +40 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: -20 }
    }
  },
  'HOME_S4_N_NEW_GENERATION': {
    id: 'HOME_S4_N_NEW_GENERATION',
    text: '你发现新一代开始躺平。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有传承了，但传承也在躺着。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始指导，传承',
      nextCardId: '',
      effects: { reputation: +60, san: +20 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +10, reputation: -20 }
    }
  },
  'HOME_S4_N_FINAL_DAY': {
    id: 'HOME_S4_N_FINAL_DAY',
    text: '你发现这是你躺平的最后一天。你打开手机，发现已经是最后一天了。你躺了十年，但什么都没做。新闻说：2035年，所有人都躺平了。',
    visualStyle: 'home',
    leftChoice: {
      text: '开始准备，改变',
      nextCardId: '',
      effects: { money: +500, san: +30 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: -15 }
    }
  },
  'HOME_S4_N_LEGACY': {
    id: 'HOME_S4_N_LEGACY',
    text: '你发现你留下了躺平遗产。有人开始研究你。他们的研究，像你的躺平：没有意义。你终于成功了，但成功的方式，是你最不想看到的。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: { money: +4000, reputation: +120, san: -35 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +30, reputation: -35 }
    }
  },
  'HOME_S4_N_MARKET_CHANGE': {
    id: 'HOME_S4_N_MARKET_CHANGE',
    text: '你发现市场开始接受躺平。新闻说：躺平是新的生活方式。你看着新闻，这是真的吗？',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始发声，推动',
      nextCardId: '',
      effects: { reputation: +70, san: -30 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +25, reputation: -30 }
    }
  },
  'HOME_S4_N_COMPETITION': {
    id: 'HOME_S4_N_COMPETITION',
    text: '你发现有人开始和你竞争躺平。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有竞争对手了，但竞争对手也在躺着。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始反击，竞争',
      nextCardId: '',
      effects: { money: +1000, reputation: +50, san: -25 }
    },
    rightChoice: {
      text: '继续躺，不理',
      nextCardId: '',
      effects: { san: +20, reputation: -25 }
    }
  },
  'HOME_S4_N_FAME': {
    id: 'HOME_S4_N_FAME',
    text: '你发现你成了躺平明星。有人开始追星你。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有粉丝了，但粉丝也在躺着。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: { money: +2500, reputation: +90, san: -35 }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: { san: +30, reputation: -30 }
    }
  },
  'HOME_S4_N_AI_FRIEND': {
    id: 'HOME_S4_N_AI_FRIEND',
    text: '你发现AI成了你的朋友。AI的脸，像你的脸。你终于有朋友了，但朋友不是人。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '开始依赖，沉迷',
      nextCardId: '',
      effects: { money: -300, san: -30 }
    },
    rightChoice: {
      text: '保持距离，清醒',
      nextCardId: '',
      effects: { san: +35 }
    }
  },
  'HOME_S4_N_WORLD_CHANGE': {
    id: 'HOME_S4_N_WORLD_CHANGE',
    text: '你发现世界开始改变。新闻说：世界接受躺平了。你看着新闻，这是真的吗？',
    visualStyle: 'chaos',
    leftChoice: {
      text: '开始适应，改变',
      nextCardId: '',
      effects: { money: +600, san: +25, reputation: +40 }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: { san: +15, reputation: -30 }
    }
  },

  // --- KEY POOL (4 Cards) ---
  'HOME_S4_K_FINAL_CHOICE': {
    id: 'HOME_S4_K_FINAL_CHOICE',
    text: '你发现你到了人生的十字路口。前方的路，像你的未来：没有方向。你打开手机，发现已经是最后一天了。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '开始改变，行动',
      nextCardId: '',
      effects: {
        money: +1000,
        san: +50,
        reputation: +60
      }
    },
    rightChoice: {
      text: '继续躺，不管',
      nextCardId: '',
      effects: {
        money: -200,
        san: -30,
        reputation: -40
      }
    }
  },
  'HOME_S4_K_LEGACY': {
    id: 'HOME_S4_K_LEGACY',
    text: '你发现你留下了躺平遗产。有人开始研究你。他们的研究，像你的躺平：没有意义。你终于成功了，但成功的方式，是你最不想看到的。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '开始利用，赚钱',
      nextCardId: '',
      effects: {
        money: +5000,
        reputation: +150,
        san: -50
      }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: {
        san: +40,
        reputation: -50
      }
    }
  },
  'HOME_S4_K_EMPIRE': {
    id: 'HOME_S4_K_EMPIRE',
    text: '你发现你建立了躺平帝国。有人开始追随你。他们的人数，像你的头发：越来越多。你终于有信徒了，但信徒也在躺着。这是2025年的宗教：不需要神，只需要躺。',
    visualStyle: 'rich',
    leftChoice: {
      text: '开始扩张，做大',
      nextCardId: '',
      effects: {
        money: +8000,
        reputation: +200,
        san: -60
      }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: {
        san: +45,
        reputation: -60
      }
    }
  },
  'HOME_S4_K_ORIGINAL': {
    id: 'HOME_S4_K_ORIGINAL',
    text: '你发现你成了躺平教父。有人开始模仿你。他们的脸，像你的脸。他们也在躺着，也在直播。你终于有竞争对手了，但竞争对手也在躺着。',
    visualStyle: 'cult',
    leftChoice: {
      text: '开始传教，推广',
      nextCardId: '',
      effects: {
        money: +6000,
        reputation: +180,
        san: -55
      }
    },
    rightChoice: {
      text: '保持低调，不理',
      nextCardId: '',
      effects: {
        san: +50,
        reputation: -70
      }
    }
  },
};
