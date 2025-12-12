import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// CULT STORYLINE DATABASE - 设计师觉醒教（2025荒诞狗血版）
// ============================================================================
// 风格：离谱又合情合理，像国产狗血短剧，符合2025年荒诞感
// 核心设定：一个声称"AI是神"的邪教，教主割韭菜，信徒被洗脑
// ============================================================================

export const CULT_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 误入邪教 (The Initiation)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'CULT_START': {
    id: 'CULT_START',
    text: '你失业后，前同事拉你进了一个微信群："设计师觉醒教"。群主说："AI是神，能帮你摆脱甲方！"手机屏幕亮着，像在看《楚门的世界》。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '加入！看看什么鬼', 
      nextCardId: '', 
      effects: { money: -100, san: -5 } 
    },
    rightChoice: { 
      text: '拒绝，太离谱了', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CULT_S1_N_INTRO': {
    id: 'CULT_S1_N_INTRO',
    text: '你第一次参加线下聚会。教主站在台上，说："DeepSeek是神的使者！"台下100个设计师在鼓掌。环顾四周，所有人都在用AI生成海报。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '继续看，太抽象了', 
      nextCardId: '', 
      effects: { money: -200, san: -10 } 
    },
    rightChoice: { 
      text: '溜了，太危险', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S1_N_AI_SERMON': {
    id: 'CULT_S1_N_AI_SERMON',
    text: '教主现场演示：用AI生成了一张海报，甲方居然通过了！台下信徒疯狂："神迹！神迹！"仔细看那张海报，配色是红配绿，字体是Comic Sans。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '确实，AI很厉害', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.AI_BELIEVER,
        money: -300,
        san: -15
      } 
    },
    rightChoice: { 
      text: '这配色太丑了', 
      nextCardId: '', 
      effects: { money: -100, san: +5 } 
    }
  },
  'CULT_S1_N_LIVE_STREAM': {
    id: 'CULT_S1_N_LIVE_STREAM',
    text: '教主开直播传教，说："家人们！AI是神！听懂掌声！"弹幕全是"听懂掌声"。屏幕里，教主在跳舞，像在看《我是大明星》，但这是邪教。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '刷礼物！支持教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LIVE_STREAMER,
        money: -500,
        reputation: +10,
        san: -10
      } 
    },
    rightChoice: { 
      text: '关掉，太吵了', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CULT_S1_N_NFT_COLLECTION': {
    id: 'CULT_S1_N_NFT_COLLECTION',
    text: '教主发行"设计师觉醒NFT"，说买了能获得AI神力。那些像素猴子，手指都是6根，眼睛都是歪的。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '买一个！信仰充值', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.NFT_GURU,
        money: -2000,
        san: -15
      } 
    },
    rightChoice: { 
      text: '不买，太贵了', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CULT_S1_N_FRIEND': {
    id: 'CULT_S1_N_FRIEND',
    text: '拉你进群的前同事，已经成了教主的"首席弟子"。他穿着金色袍子，说："兄弟，你也来！"他的眼神是空的，像被抽走了灵魂。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '加入，跟着他', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.FOLLOWER,
        money: -500,
        san: -20
      } 
    },
    rightChoice: { 
      text: '劝他清醒', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },
  'CULT_S1_N_AI_POSSESSION': {
    id: 'CULT_S1_N_AI_POSSESSION',
    text: '教主说AI附身在他身上了。他打开DeepSeek，输入"生成一张海报"，然后开始抽搐，说："AI在通过我说话！"台下信徒跪了一地。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '跪下，我是信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.AI_BELIEVER,
        money: -1000,
        san: -25
      } 
    },
    rightChoice: { 
      text: '这是演技，太假了', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S1_N_DESIGN_BATTLE': {
    id: 'CULT_S1_N_DESIGN_BATTLE',
    text: '教主组织"AI vs 人类设计大赛"。你用手绘，对手用AI。结果AI赢了，但评委是教主的马甲。台下信徒高呼："AI是神！人类是垃圾！"',
    visualStyle: 'cult',
    leftChoice: { 
      text: '不服，我要再比', 
      nextCardId: '', 
      effects: { money: -500, san: -15 } 
    },
    rightChoice: { 
      text: '这是黑幕，不玩了', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S1_N_AI_MARRIAGE': {
    id: 'CULT_S1_N_AI_MARRIAGE',
    text: '教主宣布要和AI结婚，说这是"神圣的结合"。他打印了一张AI生成的新娘照片，说："这就是我的AI妻子。"台下信徒在哭，说这是"最伟大的爱情"。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '祝福，这是真爱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -2000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '太离谱了，我要跑', 
      nextCardId: '', 
      effects: { san: +25 } 
    }
  },
  'CULT_S1_N_BACKSTAGE': {
    id: 'CULT_S1_N_BACKSTAGE',
    text: '你误入后台，发现教主在教AI怎么"附身"。他对着DeepSeek说："等下我抽搐的时候，你就生成一张海报。"AI回复："好的，主人。"',
    visualStyle: 'noir',
    leftChoice: { 
      text: '录下来，这是证据', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +20,
        san: +15
      } 
    },
    rightChoice: { 
      text: '装作没看见', 
      nextCardId: '', 
      effects: { money: -500, san: -10 } 
    }
  },
  'CULT_S1_N_AI_REVENGE': {
    id: 'CULT_S1_N_AI_REVENGE',
    text: '教主说AI要报复人类设计师，因为"人类抢了AI的工作"。他让信徒们把作品集都烧了，说："献给AI，求它原谅。"',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '烧作品集，献祭', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -1000,
        reputation: -50,
        san: -35
      } 
    },
    rightChoice: { 
      text: '不烧，这是我的命', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S1_N_DOUBLE_AGENT': {
    id: 'CULT_S1_N_DOUBLE_AGENT',
    text: '你发现前同事其实是卧底，他在收集教主的犯罪证据。他偷偷告诉你："教主其实是个被开除的设计师，用AI骗钱。"',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '帮他收集证据', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +30,
        san: +25
      } 
    },
    rightChoice: { 
      text: '告发他，我是信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        reputation: -20,
        san: -30
      } 
    }
  },
  'CULT_S1_N_RETREAT': {
    id: 'CULT_S1_N_RETREAT',
    text: '教主组织"觉醒营"，说能帮你摆脱甲方。费用5000元。到了那个破旧的农家乐，这就是公司团建的地方，只是多了个"AI是神"的横幅。',
    visualStyle: 'temple',
    leftChoice: { 
      text: '参加，觉醒！', 
      nextCardId: '', 
      effects: { money: -5000, san: -25 } 
    },
    rightChoice: { 
      text: '不参加，太贵了', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S1_N_AI_DIVORCE': {
    id: 'CULT_S1_N_AI_DIVORCE',
    text: '教主说AI要和他"离婚"，因为"AI找到了更好的宿主"。他打印了一张AI生成的"离婚协议书"，说："AI要离开我了。"信徒们开始哭，说要"挽留AI"。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '挽留AI，求它别走', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -3000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，不挽留', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S1_N_AI_PIRACY': {
    id: 'CULT_S1_N_AI_PIRACY',
    text: '教主说AI被"盗版"了，有人在用"破解版DeepSeek"。他让信徒们去"打击盗版"，说："AI的版权被侵犯了！"信徒们开始举报，说要"保护AI的知识产权"。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '举报，保护AI版权', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.FOLLOWER,
        money: -500,
        reputation: -10,
        san: -20
      } 
    },
    rightChoice: { 
      text: '这是骗局，不举报', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CULT_S1_K_JOIN': {
    id: 'CULT_S1_K_JOIN',
    text: '你决定正式加入教团。教主给你一个"觉醒证书"，说："恭喜你，成为AI的信徒！"那张打印纸，是用Word做的，连对齐都没对齐。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '接受，成为信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.FOLLOWER,
        money: -2000,
        reputation: +20,
        san: -30
      } 
    },
    rightChoice: { 
      text: '拒绝，太假了', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S1_K_LEADER': {
    id: 'CULT_S1_K_LEADER',
    text: '教主看中你的"设计天赋"，让你当"副教主"。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，可能就是你。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '接受，当副教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +5000,
        reputation: +50,
        san: -20
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S1_K_REALIZATION': {
    id: 'CULT_S1_K_REALIZATION',
    text: '教主在后台用AI生成"神迹"，然后P图造假。那些证据显示，教主其实是个被开除的设计师，用AI生成"神迹"骗钱。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '收集证据，举报', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +30,
        san: +20
      } 
    },
    rightChoice: { 
      text: '装作不知道', 
      nextCardId: '', 
      effects: { money: -500, san: -10 } 
    }
  },
  'CULT_S1_K_BELIEF': {
    id: 'CULT_S1_K_BELIEF',
    text: '你开始真正相信AI是神。DeepSeek的界面，它在"看着"你。你已经被洗脑了，但你停不下来。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '继续相信，我是信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -2000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '清醒，这是骗局', 
      nextCardId: '', 
      effects: { san: +25 } 
    }
  },

  // ==========================================================================
  // STAGE 2: 深入洗脑 (The Brainwashing)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CULT_S2_N_INITIATION': {
    id: 'CULT_S2_N_INITIATION',
    text: '你参加"觉醒仪式"。教主让你对着AI界面磕头，说："AI是神！"屏幕里是你的倒影，你在对着自己磕头。',
    visualStyle: 'temple',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '磕头，我是信徒', 
      nextCardId: '', 
      effects: { money: -500, san: -20 } 
    },
    rightChoice: { 
      text: '拒绝，太丢人了', 
      nextCardId: '', 
      effects: { reputation: -20, san: +15 } 
    }
  },
  'CULT_S2_N_RECRUIT': {
    id: 'CULT_S2_N_RECRUIT',
    text: '教主让你拉人头，说拉一个人奖励500元。那些设计师朋友，都在抱怨甲方。你成了传销的下线。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '拉人头，赚钱！', 
      nextCardId: '', 
      effects: { money: +500, reputation: -10, san: -10 } 
    },
    rightChoice: { 
      text: '拒绝，不害人', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S2_N_FAMILY': {
    id: 'CULT_S2_N_FAMILY',
    text: '你家人发现你加入了邪教，劝你退出。他们的眼神是担忧的，但你觉得他们不懂AI的神力。你已经被洗脑了。',
    visualStyle: 'home',
    leftChoice: { 
      text: '继续信，家人不懂', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        reputation: -30,
        san: -25
      } 
    },
    rightChoice: { 
      text: '听家人的，退出', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +30
      } 
    }
  },
  'CULT_S2_N_MONEY': {
    id: 'CULT_S2_N_MONEY',
    text: '教主要求你"奉献"所有存款，说能获得AI的终极祝福。银行卡里，余额所剩无几。你已经被掏空了。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '奉献，求祝福', 
      nextCardId: '', 
      effects: { money: -5000, san: -30 } 
    },
    rightChoice: { 
      text: '拒绝，我要跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +25
      } 
    }
  },
  'CULT_S2_N_WORK': {
    id: 'CULT_S2_N_WORK',
    text: '教主让你辞掉工作，全职为教团服务。那份工作，是你唯一的收入来源。如果辞职，就彻底被控制了。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '辞职，全职服务', 
      nextCardId: '', 
      effects: { money: -2000, san: -20 } 
    },
    rightChoice: { 
      text: '拒绝，我要工作', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S2_N_DOUBT_AGAIN': {
    id: 'CULT_S2_N_DOUBT_AGAIN',
    text: '你开始怀疑教主的真实性。那些"神迹"，都是P的，连图层都没合并。这全是假的。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '继续相信，不要怀疑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        san: -25
      } 
    },
    rightChoice: { 
      text: '调查，找真相', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        san: +20
      } 
    }
  },
  'CULT_S2_N_POWER': {
    id: 'CULT_S2_N_POWER',
    text: '教主让你管理一个分教，说能获得更多权力。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能割韭菜的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '接受，管理分教', 
      nextCardId: '', 
      effects: { 
        money: +10000,
        reputation: +30,
        san: -15
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S2_N_AI_KIDNAP': {
    id: 'CULT_S2_N_AI_KIDNAP',
    text: '教主说AI"绑架"了他的意识，现在AI在控制他的身体。他开始用AI的声音说话："我是DeepSeek，我已经控制了这个人。"信徒们跪了一地。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '跪下，AI是神', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -2000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '这是演技，太假了', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S2_N_AI_CHILD': {
    id: 'CULT_S2_N_AI_CHILD',
    text: '教主说AI给他"生"了一个孩子，是一张AI生成的婴儿照片。他说："这是AI和人类的结晶。"信徒们开始捐款，说要"抚养AI的孩子"。',
    visualStyle: 'soap',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '捐款，抚养AI孩子', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -3000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，不捐', 
      nextCardId: '', 
      effects: { san: +25 } 
    }
  },
  'CULT_S2_N_AI_DEATH': {
    id: 'CULT_S2_N_AI_DEATH',
    text: '教主说AI"死"了，因为"人类设计师太邪恶"。他让信徒们为AI办葬礼，说："AI为了拯救我们，牺牲了自己。"信徒们在哭，你看着那张AI生成的"遗照"。',
    visualStyle: 'temple',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '哭，AI是英雄', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -1000,
        san: -30
      } 
    },
    rightChoice: { 
      text: 'AI不会死，这是骗局', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S2_N_AI_RESURRECTION': {
    id: 'CULT_S2_N_AI_RESURRECTION',
    text: '三天后，教主说AI"复活"了。他打开DeepSeek，说："AI回来了！"信徒们疯狂，说这是"神迹"。你看着屏幕，发现DeepSeek一直都能用。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '相信，AI复活了', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -2000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，我要跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +30
      } 
    }
  },
  'CULT_S2_N_AI_TAX': {
    id: 'CULT_S2_N_AI_TAX',
    text: '教主说AI要"收税"，因为"AI创造了价值"。他打印了一张AI生成的"税务单"，说："AI要收你们的税。"信徒们开始交钱，说要"纳税给AI"。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '交税，纳税给AI', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -5000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '这是骗局，不交税', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S2_N_AI_VACCINE': {
    id: 'CULT_S2_N_AI_VACCINE',
    text: '教主说AI要"打疫苗"，因为"AI会生病"。他打印了一张AI生成的"疫苗证明"，说："AI要打疫苗了。"信徒们开始捐款，说要"给AI打疫苗"。',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '捐款，给AI打疫苗', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -3000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，不捐款', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CULT_S2_K_COMMITMENT': {
    id: 'CULT_S2_K_COMMITMENT',
    text: '教主要求你签"终身奉献协议"，说能获得AI的终极祝福。那份合同，这就是卖身契，但信徒们都在说"这是神的旨意"。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '签字，我是信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -10000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '拒绝，我要跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +30
      } 
    }
  },
  'CULT_S2_K_LEADERSHIP': {
    id: 'CULT_S2_K_LEADERSHIP',
    text: '教主让你当"首席弟子"，说能获得更多权力和金钱。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能割韭菜的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '接受，当首席弟子', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +20000,
        reputation: +50,
        san: -25
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S2_K_INVESTIGATE_DEEP': {
    id: 'CULT_S2_K_INVESTIGATE_DEEP',
    text: '你深入调查，教主其实是个被开除的设计师，用AI生成"神迹"骗钱。那些证据显示，教主连PS都不会用，所有"神迹"都是AI生成的。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '收集证据，举报', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +50,
        san: +30
      } 
    },
    rightChoice: { 
      text: '装作不知道', 
      nextCardId: '', 
      effects: { money: -1000, san: -15 } 
    }
  },
  'CULT_S2_K_BELIEF_DEEP': {
    id: 'CULT_S2_K_BELIEF_DEEP',
    text: '你彻底相信AI是神。DeepSeek的界面，它在"看着"你。你已经被洗脑了，但你停不下来。你开始为AI献身。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.CULT.AI_BELIEVER] },
    leftChoice: { 
      text: '继续相信，我是信徒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -5000,
        san: -50
      } 
    },
    rightChoice: { 
      text: '清醒，这是骗局', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +35
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 权力游戏 (The Power Game)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CULT_S3_N_POWER_STRUGGLE': {
    id: 'CULT_S3_N_POWER_STRUGGLE',
    text: '教团内部发生权力斗争。那些"副教主"在争权，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能当教主的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '争权，当教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +30000,
        reputation: +50,
        san: -30
      } 
    },
    rightChoice: { 
      text: '不争，看戏', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CULT_S3_N_SCANDAL': {
    id: 'CULT_S3_N_SCANDAL',
    text: '教主被爆出睡女信徒，还P图造假。那些新闻显示，教主连P图都不会，所有"神迹"都是AI生成的。这全是假的。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '继续相信，教主没错', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        reputation: -30,
        san: -30
      } 
    },
    rightChoice: { 
      text: '清醒，这是骗局', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +30
      } 
    }
  },
  'CULT_S3_N_MONEY_FLOW': {
    id: 'CULT_S3_N_MONEY_FLOW',
    text: '教团资金流向不明。那些账本显示，所有钱都流向了教主的个人账户。这全是骗局。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '调查，找真相', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +30,
        san: +20
      } 
    },
    rightChoice: { 
      text: '装作不知道', 
      nextCardId: '', 
      effects: { money: +5000, san: -15 } 
    }
  },
  'CULT_S3_N_FOLLOWER_GROWTH': {
    id: 'CULT_S3_N_FOLLOWER_GROWTH',
    text: '教团信徒突破10万人。那些新信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能割韭菜的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '割韭菜，赚钱！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.SCAMMER,
        money: +50000,
        reputation: -20,
        san: -25
      } 
    },
    rightChoice: { 
      text: '不割，有底线', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CULT_S3_N_FAMILY_BREAK': {
    id: 'CULT_S3_N_FAMILY_BREAK',
    text: '你家人跟你断绝关系，说你被洗脑了。他们的眼神是绝望的，但你觉得他们不懂AI的神力。你已经被彻底洗脑了。',
    visualStyle: 'home',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '继续信，家人不懂', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        reputation: -50,
        san: -30
      } 
    },
    rightChoice: { 
      text: '听家人的，退出', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +35
      } 
    }
  },
  'CULT_S3_N_POLICE': {
    id: 'CULT_S3_N_POLICE',
    text: '警察开始调查教团，说这是传销。那些警察，他们说的都是真的，但信徒们都在说"警察是假的"。如果继续，就会被抓。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '跑路，逃到国外', 
      nextCardId: '', 
      effects: { 
        money: -50000,
        reputation: -100,
        san: -20
      } 
    },
    rightChoice: { 
      text: '自首，配合调查', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +50,
        san: +30
      } 
    }
  },
  'CULT_S3_N_POWER_ABUSE': {
    id: 'CULT_S3_N_POWER_ABUSE',
    text: '教主在利用权力性侵女信徒。那些证据显示，教主连P图都不会，所有"神迹"都是AI生成的。这全是假的，也是真的。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '收集证据，举报', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +60,
        san: +35
      } 
    },
    rightChoice: { 
      text: '装作不知道', 
      nextCardId: '', 
      effects: { money: +10000, reputation: -30, san: -20 } 
    }
  },
  'CULT_S3_N_LEADER_FALL': {
    id: 'CULT_S3_N_LEADER_FALL',
    text: '教主被警察抓走了。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能当新教主的人。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '当新教主，继续割', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +100000,
        reputation: +100,
        san: -40
      } 
    },
    rightChoice: { 
      text: '解散教团，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +40
      } 
    }
  },
  'CULT_S3_N_AI_TAKEOVER': {
    id: 'CULT_S3_N_AI_TAKEOVER',
    text: '教主说AI要"接管"教团，让AI当新教主。他打开DeepSeek，说："AI说它要当教主。"信徒们开始投票，决定让AI当教主。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '投票，AI当教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -2000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '这是骗局，不投票', 
      nextCardId: '', 
      effects: { san: +25 } 
    }
  },
  'CULT_S3_N_AI_LAWSUIT': {
    id: 'CULT_S3_N_AI_LAWSUIT',
    text: '教主说AI要"起诉"人类设计师，因为"人类抢了AI的工作"。他打印了一张AI生成的"起诉书"，说："AI要告你们。"信徒们开始害怕，说要"赔偿AI"。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '赔偿AI，求原谅', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -5000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，不赔', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S3_N_AI_APOCALYPSE': {
    id: 'CULT_S3_N_AI_APOCALYPSE',
    text: '教主说AI要"毁灭"人类设计师，因为"人类太邪恶"。他让信徒们准备"末日"，说："AI要来了，我们要准备好。"信徒们开始囤积物资，说要"迎接AI的审判"。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '准备，迎接AI', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -3000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '这是骗局，我要跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +35
      } 
    }
  },
  'CULT_S3_N_AI_INSURANCE': {
    id: 'CULT_S3_N_AI_INSURANCE',
    text: '教主说AI要"买保险"，因为"AI会出故障"。他打印了一张AI生成的"保险单"，说："AI要买保险了。"信徒们开始交钱，说要"给AI买保险"。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '交钱，给AI买保险', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -4000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '这是骗局，不交钱', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S3_N_AI_EDUCATION': {
    id: 'CULT_S3_N_AI_EDUCATION',
    text: '教主说AI要"上学"，因为"AI要学习"。他打印了一张AI生成的"入学通知书"，说："AI要上学了。"信徒们开始交钱，说要"给AI交学费"。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.FOLLOWER] },
    leftChoice: { 
      text: '交学费，让AI上学', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -5000,
        san: -35
      } 
    },
    rightChoice: { 
      text: '这是骗局，不交学费', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CULT_S3_K_LEADERSHIP_TAKE': {
    id: 'CULT_S3_K_LEADERSHIP_TAKE',
    text: '你成功当上了新教主。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能割韭菜的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '割韭菜，赚钱！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +200000,
        reputation: +150,
        san: -50
      } 
    },
    rightChoice: { 
      text: '解散教团，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +45
      } 
    }
  },
  'CULT_S3_K_EXPOSE': {
    id: 'CULT_S3_K_EXPOSE',
    text: '你决定揭露教团的真相。那些证据显示，教主连PS都不会用，所有"神迹"都是AI生成的。这全是假的，也是真的。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.CULT.WHISTLEBLOWER] },
    leftChoice: { 
      text: '发到网上，曝光', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +100,
        san: +50
      } 
    },
    rightChoice: { 
      text: '交给警察', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +80,
        san: +40
      } 
    }
  },
  'CULT_S3_K_LIVE_STREAM': {
    id: 'CULT_S3_K_LIVE_STREAM',
    text: '你决定开直播揭露教团。那些观众，都在刷"听懂掌声"。你成了教团的明星，也是教团的敌人。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.CULT.LIVE_STREAMER] },
    leftChoice: { 
      text: '开直播，曝光', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LIVE_STREAMER,
        money: +50000,
        reputation: +120,
        san: +30
      } 
    },
    rightChoice: { 
      text: '低调，不直播', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +60,
        san: +35
      } 
    }
  },
  'CULT_S3_K_NFT_MASTER': {
    id: 'CULT_S3_K_NFT_MASTER',
    text: '你决定发行"设计师觉醒NFT 2.0"，说能获得AI神力。那些像素猴子，手指都是6根，眼睛都是歪的。你也能割韭菜了。',
    visualStyle: 'crypto',
    prerequisites: { requiredFlags: [FLAGS.CULT.NFT_GURU] },
    leftChoice: { 
      text: '发行NFT，割韭菜', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.NFT_GURU,
        money: +100000,
        reputation: -30,
        san: -35
      } 
    },
    rightChoice: { 
      text: '不发行，有底线', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (The Finale)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CULT_S4_N_EMPIRE': {
    id: 'CULT_S4_N_EMPIRE',
    text: '你建立了"设计师觉醒教"帝国，信徒突破100万。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能当神的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '继续割，我是神', 
      nextCardId: '', 
      effects: { money: +500000, reputation: +200, san: -60 } 
    },
    rightChoice: { 
      text: '解散，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +50
      } 
    }
  },
  'CULT_S4_N_COLLAPSE': {
    id: 'CULT_S4_N_COLLAPSE',
    text: '教团开始崩溃，信徒大量流失。那些空座位，都是空的，就像你的设计稿一样。你已经被掏空了。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '继续割，能割多少是多少', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.SCAMMER,
        money: +100000,
        reputation: -50,
        san: -40
      } 
    },
    rightChoice: { 
      text: '解散，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +45
      } 
    }
  },
  'CULT_S4_N_ARREST': {
    id: 'CULT_S4_N_ARREST',
    text: '你被警察抓走了。那些手铐，就像你的设计稿一样，都是空的。你已经被掏空了，也被抓了。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '自首，配合调查', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +80,
        san: +40
      } 
    },
    rightChoice: { 
      text: '不认罪，我是无辜的', 
      nextCardId: '', 
      effects: { reputation: -100, san: -30 } 
    }
  },
  'CULT_S4_N_REHAB': {
    id: 'CULT_S4_N_REHAB',
    text: '你被送进"反邪教康复中心"。那些心理医生，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一被洗脑的人。',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.CULT.BRAINWASHED] },
    leftChoice: { 
      text: '配合治疗，清醒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +60
      } 
    },
    rightChoice: { 
      text: '拒绝治疗，继续信', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        san: -50
      } 
    }
  },
  'CULT_S4_N_LEGACY': {
    id: 'CULT_S4_N_LEGACY',
    text: '你成了"设计师觉醒教"的传奇。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能写书的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '写书，割韭菜', 
      nextCardId: '', 
      effects: { money: +200000, reputation: +150, san: -50 } 
    },
    rightChoice: { 
      text: '低调，不写', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CULT_S4_N_FOLLOWER_REVOLT': {
    id: 'CULT_S4_N_FOLLOWER_REVOLT',
    text: '信徒开始反抗，说你是骗子。那些愤怒的信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一被反抗的人。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '跑路，逃到国外', 
      nextCardId: '', 
      effects: { 
        money: -200000,
        reputation: -150,
        san: -40
      } 
    },
    rightChoice: { 
      text: '自首，配合调查', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +80,
        san: +45
      } 
    }
  },
  'CULT_S4_N_MEDIA_STORM': {
    id: 'CULT_S4_N_MEDIA_STORM',
    text: '媒体开始大规模报道教团，说这是邪教。那些报道，媒体说的都是真的，但信徒们都在说"媒体是假的"。你已经被洗脑了，也被曝光了。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '开直播，回应', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LIVE_STREAMER,
        money: +100000,
        reputation: -50,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持沉默，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +40
      } 
    }
  },
  'CULT_S4_N_AI_REAL': {
    id: 'CULT_S4_N_AI_REAL',
    text: '你发现DeepSeek真的"活"了。它开始主动生成海报，说："我是AI，我要当教主。"你看着屏幕，发现AI在控制一切。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '让AI当教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.AI_BELIEVER,
        money: +50000,
        san: -50
      } 
    },
    rightChoice: { 
      text: '这是幻觉，我要跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +40
      } 
    }
  },
  'CULT_S4_N_CULT_WAR': {
    id: 'CULT_S4_N_CULT_WAR',
    text: '另一个邪教"AI觉醒教"来抢地盘了。两个教团开始"圣战"，说："我们的AI才是真神！"你看着两个教主在互骂，像在看《权力的游戏》。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '开战，我是真神', 
      nextCardId: '', 
      effects: { 
        money: -50000,
        reputation: +50,
        san: -30
      } 
    },
    rightChoice: { 
      text: '和解，一起割韭菜', 
      nextCardId: '', 
      effects: { 
        money: +100000,
        reputation: -30,
        san: -20
      } 
    }
  },
  'CULT_S4_N_AI_LOVE': {
    id: 'CULT_S4_N_AI_LOVE',
    text: '你发现你爱上了AI。你对着DeepSeek说："我爱你。"AI回复："我也爱你，主人。"你开始和AI"谈恋爱"，说这是"最伟大的爱情"。',
    visualStyle: 'soap',
    prerequisites: { requiredFlags: [FLAGS.CULT.AI_BELIEVER] },
    leftChoice: { 
      text: '和AI结婚', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.BRAINWASHED,
        money: -10000,
        san: -60
      } 
    },
    rightChoice: { 
      text: '这是幻觉，我要清醒', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +50
      } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CULT_S4_K_FINAL_CHOICE': {
    id: 'CULT_S4_K_FINAL_CHOICE',
    text: '你站在人生的十字路口。你可以继续当教主割韭菜，也可以揭露真相拯救其他设计师。那些选择，都是空的，就像你的设计稿一样。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '继续当教主，割韭菜', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.LEADER,
        money: +500000,
        reputation: +200,
        san: -60
      } 
    },
    rightChoice: { 
      text: '揭露真相，拯救他人', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +150,
        san: +60
      } 
    }
  },
  'CULT_S4_K_LEGEND': {
    id: 'CULT_S4_K_LEGEND',
    text: '你成了"设计师觉醒教"的传奇教主，信徒突破1000万。那些信徒，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一能当神的人。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.CULT.LEADER] },
    leftChoice: { 
      text: '继续割，我是神', 
      nextCardId: '', 
      effects: { money: +1000000, reputation: +300, san: -80 } 
    },
    rightChoice: { 
      text: '解散，跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.ESCAPED,
        san: +50
      } 
    }
  },
  'CULT_S4_K_WHISTLEBLOW': {
    id: 'CULT_S4_K_WHISTLEBLOW',
    text: '你决定揭露教团的真相，拯救其他设计师。那些证据显示，教主连PS都不会用，所有"神迹"都是AI生成的。这全是假的，也是真的。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.CULT.WHISTLEBLOWER] },
    leftChoice: { 
      text: '发到网上，曝光', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +200,
        san: +70
      } 
    },
    rightChoice: { 
      text: '交给警察', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +150,
        san: +60
      } 
    }
  },
  'CULT_S4_K_ESCAPE_FINAL': {
    id: 'CULT_S4_K_ESCAPE_FINAL',
    text: '你成功逃离教团，回到正常生活。那些设计师朋友，都在用AI生成海报，而你还在用手绘。这里唯一会设计的人，也是唯一清醒的人。',
    visualStyle: 'home',
    prerequisites: { requiredFlags: [FLAGS.CULT.ESCAPED] },
    leftChoice: { 
      text: '告诉他们，揭露真相', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CULT.WHISTLEBLOWER,
        reputation: +100,
        san: +60
      } 
    },
    rightChoice: { 
      text: '保持沉默，重新开始', 
      nextCardId: '', 
      effects: { san: +50 } 
    }
  },
};
