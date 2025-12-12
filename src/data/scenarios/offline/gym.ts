import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// GYM STORYLINE DATABASE - 健身教练（2025狗血抽象版）
// ============================================================================

export const GYM_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 入职 (The Initiation)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'GYM_S1_N_INTRO': {
    id: 'GYM_S1_N_INTRO',
    text: '你穿上了紧身衣。镜子里的你，像被AI拉伸过的自己。这是艺术还是自恋？',
    visualStyle: 'gym',
    leftChoice: { 
      text: '接受，这就是我', 
      nextCardId: '', 
      effects: { money: +50, san: -5 } 
    },
    rightChoice: { 
      text: '怀疑，但继续', 
      nextCardId: '', 
      effects: { money: +30, san: +5 } 
    }
  },
  'GYM_S1_N_FIRST_CLIENT': {
    id: 'GYM_S1_N_FIRST_CLIENT',
    text: '你的第一个客户是个胖子。他看着你，眼神里写满了"救救我"。你看着他的肚子，想起了自己的过去。你突然意识到：也许你救的不是他，是过去的自己。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '认真教，帮他改变', 
      nextCardId: '', 
      effects: { money: +100, reputation: +10, san: +10 } 
    },
    rightChoice: { 
      text: '推销私教课，赚钱', 
      nextCardId: '', 
      effects: { money: +300, reputation: -5, san: -5 } 
    }
  },
  'GYM_S1_N_PROTEIN': {
    id: 'GYM_S1_N_PROTEIN',
    text: '你开始喝蛋白粉。杯子里的白色粉末，像可卡因，但这是合法的。你每天喝三杯，像在嗑药，但这是健身。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '大量喝，快速增肌', 
      nextCardId: '', 
      effects: { money: -200, hair: -5, san: -5 } 
    },
    rightChoice: { 
      text: '适量，保持健康', 
      nextCardId: '', 
      effects: { money: -50, san: +5 } 
    }
  },
  'GYM_S1_N_SELFIE': {
    id: 'GYM_S1_N_SELFIE',
    text: '你拍了张肌肉照，发朋友圈。点赞数破了记录，但你也破了底线。你看着那些点赞，突然意识到：也许在这个时代，展示和卖肉已经没有区别了。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '继续发，涨粉', 
      nextCardId: '', 
      effects: { reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '删除，保持低调', 
      nextCardId: '', 
      effects: { reputation: -5, san: +10 } 
    }
  },
  'GYM_S1_N_COACH': {
    id: 'GYM_S1_N_COACH',
    text: '老教练教你"销售话术"。"客户不是来健身的，是来买希望的。"你听着，像在传销现场。你突然意识到：也许健身房和传销窝点的区别，只是一个是合法的，一个是非法的。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '学习，成为销售机器', 
      nextCardId: '', 
      effects: { money: +200, san: -15 } 
    },
    rightChoice: { 
      text: '拒绝，保持初心', 
      nextCardId: '', 
      effects: { money: +50, san: +15 } 
    }
  },
  'GYM_S1_N_STEROID': {
    id: 'GYM_S1_N_STEROID',
    text: '有人偷偷给你推荐"增肌神器"。你看着那瓶药，知道是什么，但心动了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '拒绝，保持自然', 
      nextCardId: '', 
      effects: { money: -100, san: +20 } 
    },
    rightChoice: { 
      text: '试试，快速见效', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.STEROID_USER,
        money: -500,
        hair: -10,
        san: -20
      } 
    }
  },
  'GYM_S1_N_CLIENT_CRUSH': {
    id: 'GYM_S1_N_CLIENT_CRUSH',
    text: '有个女客户对你抛媚眼。她的眼神在你和你的肌肉之间游移，像在挑选商品。你突然意识到：在这个健身房，你可能是教练，也可能是商品。',
    visualStyle: 'love',
    leftChoice: { 
      text: '保持专业，拒绝', 
      nextCardId: '', 
      effects: { money: +100, reputation: +10, san: +10 } 
    },
    rightChoice: { 
      text: '暗示，搞点暧昧', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SEX_SYMBOL,
        money: +300,
        reputation: -10,
        san: -10
      } 
    }
  },
  'GYM_S1_N_PAIN': {
    id: 'GYM_S1_N_PAIN',
    text: '你练得太狠，肌肉拉伤了。你看着镜子里的自己，发现你的身体已经不像人类了。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '休息，恢复', 
      nextCardId: '', 
      effects: { money: -100, san: +15 } 
    },
    rightChoice: { 
      text: '继续练，硬撑', 
      nextCardId: '', 
      effects: { money: +50, san: -20, hair: -5 } 
    }
  },
  'GYM_S1_N_MUSCLE_TALK': {
    id: 'GYM_S1_N_MUSCLE_TALK',
    text: '你的肌肉开始说话了。你的手臂说："我要更大！"你的胸肌说："我要更硬！"你看着它们，突然意识到：也许这就是健身的终极形态——肌肉有了自己的声音。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '听肌肉的，继续练', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: -500,
        san: -30,
        hair: -10
      } 
    },
    rightChoice: { 
      text: '这是幻觉，去看医生', 
      nextCardId: '', 
      effects: { money: -300, san: +20 } 
    }
  },
  'GYM_S1_N_CLIENT_MARRIAGE': {
    id: 'GYM_S1_N_CLIENT_MARRIAGE',
    text: '有个女客户要和你结婚。她说："你的肌肉就是我的梦想。"你看着她，突然意识到：她爱的不是你，是你的肌肉。但在这个时代，也许这就是爱。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '答应，结婚', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SEX_SYMBOL,
        money: +5000,
        reputation: -20,
        san: -25
      } 
    },
    rightChoice: { 
      text: '拒绝，保持专业', 
      nextCardId: '', 
      effects: { money: +200, reputation: +20, san: +15 } 
    }
  },
  'GYM_S1_N_GHOST': {
    id: 'GYM_S1_N_GHOST',
    text: '健身房闹鬼了。你看到一个"鬼"在举铁，但它没有身体，只有肌肉。它看着你，你看着它。你突然想：也许这就是健身的终极形态——连身体都不需要了，只要肌肉。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '和鬼一起练', 
      nextCardId: '', 
      effects: { money: +300, reputation: +30, san: -35 } 
    },
    rightChoice: { 
      text: '跑路，太吓人了', 
      nextCardId: '', 
      effects: { money: -200, san: +25 } 
    }
  },
  'GYM_S1_N_AI_BODY': {
    id: 'GYM_S1_N_AI_BODY',
    text: '你发现你的身体是AI生成的。你看着自己的肌肉，发现它们都是代码。你突然意识到：也许在这个时代，连身体都可以用代码生成了。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '接受，我是AI', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +1000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '拒绝，我是人', 
      nextCardId: '', 
      effects: { money: -300, san: +30 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'GYM_S1_K_FIRST_SALE': {
    id: 'GYM_S1_K_FIRST_SALE',
    text: '你成功卖出了第一份私教课。客户付了5000块，但你心里不踏实。你问自己：我值这个价吗？',
    visualStyle: 'gym',
    leftChoice: { 
      text: '认真教，对得起钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +5000,
        reputation: +20,
        san: +10
      } 
    },
    rightChoice: { 
      text: '继续推销，多赚钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.MONEY_HUNTER,
        money: +8000,
        reputation: -10,
        san: -15
      } 
    }
  },
  'GYM_S1_K_BODYBUILDER': {
    id: 'GYM_S1_K_BODYBUILDER',
    text: '你看到健美比赛的海报。你看着那些肌肉怪物，突然想：我也要变成那样。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '开始备赛，追求极致', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: -1000,
        san: -20,
        hair: -10
      } 
    },
    rightChoice: { 
      text: '保持健康，不极端', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.NATURAL_KING,
        money: -200,
        san: +15
      } 
    }
  },
  'GYM_S1_K_CULT': {
    id: 'GYM_S1_K_CULT',
    text: '你发现健身房像个邪教。所有人都在喊口号，都在膜拜肌肉。你看着他们，发现他们已经被洗脑了。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '加入，成为教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +2000,
        reputation: +30,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持清醒，不盲从', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: +100,
        san: +20
      } 
    }
  },
  'GYM_S1_K_MOTIVATION': {
    id: 'GYM_S1_K_MOTIVATION',
    text: '你开始给客户打鸡血。你喊着"你可以的！"，但你知道，他们可能不行。你问自己：这是激励还是欺骗？',
    visualStyle: 'gym',
    leftChoice: { 
      text: '真诚激励，帮助改变', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.MOTIVATOR,
        money: +500,
        reputation: +15,
        san: +10
      } 
    },
    rightChoice: { 
      text: '画饼，让他们续费', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SCAMMER,
        money: +1500,
        reputation: -20,
        san: -20
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 抽象时代 (The Abstract Era)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'GYM_S2_N_FISHING': {
    id: 'GYM_S2_N_FISHING',
    text: '你刷到一个视频：健身博主在河里徒手抓鱼，配文"原始力量训练"。评论区有人问："这是返祖还是进化？"你看着屏幕，突然觉得这个世界有点不对劲。',
    visualStyle: 'farm',
    leftChoice: { 
      text: '模仿，拍抓鱼视频', 
      nextCardId: '', 
      effects: { money: +400, reputation: +25, san: -15 } 
    },
    rightChoice: { 
      text: '保持正常，不跟风', 
      nextCardId: '', 
      effects: { money: +100, san: +10 } 
    }
  },
  'GYM_S2_N_SPICY': {
    id: 'GYM_S2_N_SPICY',
    text: '你看到一个健身博主在直播吃变态辣，眼泪鼻涕一起流，还在喊"这是意志力训练！"弹幕刷着"自虐美学"和"抽象之王"。你突然意识到：也许健身的本质就是痛苦。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '挑战，吃辣涨粉', 
      nextCardId: '', 
      effects: { money: +500, reputation: +30, san: -20, hair: -5 } 
    },
    rightChoice: { 
      text: '拒绝，太抽象了', 
      nextCardId: '', 
      effects: { money: +50, san: +15 } 
    }
  },
  'GYM_S2_N_STEROID_EXPOSED': {
    id: 'GYM_S2_N_STEROID_EXPOSED',
    text: '有个健身博主被实锤打药了。他还在直播，粉丝还在刷"自然健身"。你看着这场荒诞剧，突然明白：在这个时代，真相已经不重要了，重要的是谁演得更好。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.GYM.STEROID_USER] },
    leftChoice: { 
      text: '承认，公开道歉', 
      nextCardId: '', 
      effects: { money: -500, reputation: -30, san: +20 } 
    },
    rightChoice: { 
      text: '否认，继续装', 
      nextCardId: '', 
      effects: { money: +1000, reputation: -50, san: -30 } 
    }
  },
  'GYM_S2_N_INSTAGRAM': {
    id: 'GYM_S2_N_INSTAGRAM',
    text: '你开了Instagram账号，发肌肉照。粉丝涨得比肌肉还快。你看着点赞数，突然意识到：在这个时代，也许卖色相就是最合法的生意。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '继续发，涨粉赚钱', 
      nextCardId: '', 
      effects: { money: +300, reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '减少，保持真实', 
      nextCardId: '', 
      effects: { money: +50, san: +10 } 
    }
  },
  'GYM_S2_N_CLIENT_LOVE': {
    id: 'GYM_S2_N_CLIENT_LOVE',
    text: '有个客户每天来健身房，只为了看你。她看着你的肌肉，眼神像在欣赏艺术品。你突然意识到：在这个时代，也许肌肉就是最好的艺术品。',
    visualStyle: 'love',
    leftChoice: { 
      text: '保持距离，专业', 
      nextCardId: '', 
      effects: { money: +200, reputation: +10, san: +10 } 
    },
    rightChoice: { 
      text: '利用，让她续费', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SEX_SYMBOL,
        money: +1000,
        reputation: -15,
        san: -15
      } 
    }
  },
  'GYM_S2_N_COMPETITION': {
    id: 'GYM_S2_N_COMPETITION',
    text: '你参加了健美比赛。你看着台上的肌肉怪物，突然想：我也要变成那样。你看着他们，突然意识到：也许这就是现代人的"艺术"——用身体作为画布，用痛苦作为颜料。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '继续备赛，追求极致', 
      nextCardId: '', 
      effects: { money: -500, reputation: +30, san: -25, hair: -10 } 
    },
    rightChoice: { 
      text: '退出，保持健康', 
      nextCardId: '', 
      effects: { money: +200, san: +20 } 
    }
  },
  'GYM_S2_N_STEROID_SIDE': {
    id: 'GYM_S2_N_STEROID_SIDE',
    text: '你开始出现副作用。你的头发在掉，你的脾气在变。你看着镜子，发现你已经不是你了。',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.GYM.STEROID_USER] },
    leftChoice: { 
      text: '停药，恢复', 
      nextCardId: '', 
      effects: { money: -300, san: +20, hair: +5 } 
    },
    rightChoice: { 
      text: '继续用，硬撑', 
      nextCardId: '', 
      effects: { money: +500, reputation: +20, san: -30, hair: -15 } 
    }
  },
  'GYM_S2_N_MUSCLE_INDEPENDENT': {
    id: 'GYM_S2_N_MUSCLE_INDEPENDENT',
    text: '你的肌肉开始独立行动了。你的手臂自己举起了哑铃，你的胸肌自己在做俯卧撑。你看着它们，突然意识到：也许这就是健身的终极形态——肌肉有了自己的意志。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '接受，肌肉是独立的', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +1000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '拒绝，去看医生', 
      nextCardId: '', 
      effects: { money: -500, san: +30 } 
    }
  },
  'GYM_S2_N_CLIENT_BUY_MUSCLE': {
    id: 'GYM_S2_N_CLIENT_BUY_MUSCLE',
    text: '有个客户要买你的肌肉。他说："我要你的胸肌，多少钱？"你看着他，突然意识到：在这个时代，肌肉已经成了可以交易的资产。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '卖给他，赚钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SCAMMER,
        money: +50000,
        reputation: -50,
        san: -50
      } 
    },
    rightChoice: { 
      text: '拒绝，太离谱了', 
      nextCardId: '', 
      effects: { money: +200, reputation: +30, san: +25 } 
    }
  },
  'GYM_S2_N_CULT_HEADQUARTERS': {
    id: 'GYM_S2_N_CULT_HEADQUARTERS',
    text: '你发现健身房是邪教总部。你看着那些"信徒"，他们都在膜拜肌肉。你看着教主，发现他就是你的老板。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '加入，成为副教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +5000,
        reputation: +40,
        san: -35
      } 
    },
    rightChoice: { 
      text: '举报，报警', 
      nextCardId: '', 
      effects: { money: -1000, reputation: +50, san: +40 } 
    }
  },
  'GYM_S2_N_MUSCLE_EYES': {
    id: 'GYM_S2_N_MUSCLE_EYES',
    text: '你的肌肉开始长眼睛了。你的手臂长了一只眼睛，你的胸肌长了两只眼睛。它们看着你，你看着它们。你突然意识到：也许这就是健身的终极形态——肌肉有了自己的眼睛。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '接受，肌肉有眼睛', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +2000,
        san: -50
      } 
    },
    rightChoice: { 
      text: '拒绝，去看医生', 
      nextCardId: '', 
      effects: { money: -800, san: +35 } 
    }
  },
  'GYM_S2_N_CLIENT_SWAP': {
    id: 'GYM_S2_N_CLIENT_SWAP',
    text: '有个客户要和你交换身体。他说："我要你的肌肉，你要我的钱。"你看着他，突然想：也许这就是现代人的交易——用身体换钱，用钱换身体。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '交换，赚钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SCAMMER,
        money: +100000,
        reputation: -100,
        san: -60
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险了', 
      nextCardId: '', 
      effects: { money: +300, reputation: +40, san: +40 } 
    }
  },
  // --- KEY POOL (4 Cards) ---
  'GYM_S2_K_ABSTRACT_KING': {
    id: 'GYM_S2_K_ABSTRACT_KING',
    text: '你发现抽象内容正在统治健身圈。抓鱼的、吃辣的、打药的，都在涨粉。你看着这些荒诞视频，突然想：也许这就是新时代的"健身"——不需要真的健身，只需要看起来像在健身。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '加入，拍抽象视频', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SCAMMER,
        money: +2000,
        reputation: +40,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持真实，不跟风', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +300,
        reputation: +10,
        san: +20
      } 
    }
  },
  'GYM_S2_K_SEX_SYMBOL': {
    id: 'GYM_S2_K_SEX_SYMBOL',
    text: '你发现你的肌肉成了性符号。客户不是为了健身来的，是为了看你来的。你看着他们的眼神，感觉像在卖色相。',
    visualStyle: 'love',
    leftChoice: { 
      text: '利用，多赚钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SEX_SYMBOL,
        money: +3000,
        reputation: -20,
        san: -25
      } 
    },
    rightChoice: { 
      text: '保持专业，拒绝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +500,
        reputation: +20,
        san: +20
      } 
    }
  },
  'GYM_S2_K_NATURAL_VS_CHEMICAL': {
    id: 'GYM_S2_K_NATURAL_VS_CHEMICAL',
    text: '你站在十字路口。左边是自然健身，右边是用药。你看着自己的肌肉，不知道哪个才是真的。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '保持自然，真实', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.NATURAL_KING,
        money: -200,
        san: +25
      } 
    },
    rightChoice: { 
      text: '继续用药，追求极致', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.STEROID_USER,
        money: -1000,
        reputation: +30,
        san: -30,
        hair: -15
      } 
    }
  },
  'GYM_S2_K_CULT_EXPANSION': {
    id: 'GYM_S2_K_CULT_EXPANSION',
    text: '你的"邪教"越来越大了。有人建议你开连锁，有人建议你写书。你看着他们，发现你已经成了他们的"老大哥"。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '扩张，成为教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +5000,
        reputation: +50,
        san: -40
      } 
    },
    rightChoice: { 
      text: '保持清醒，不极端', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: +500,
        san: +30
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 网络传说 (The Internet Legend)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'GYM_S3_N_VIRAL': {
    id: 'GYM_S3_N_VIRAL',
    text: '你的抓鱼视频爆了。百万播放，评论区在争论这是"行为艺术"还是"原始力量"。你看着数据，突然意识到：在这个时代，荒诞比真实更容易被接受。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.GYM.SCAMMER] },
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
  'GYM_S3_N_SPICY_CHALLENGE': {
    id: 'GYM_S3_N_SPICY_CHALLENGE',
    text: '你开始吃变态辣挑战。你的脸扭曲得像在受刑，但弹幕在刷"自虐美学"。你一边流泪一边想：也许这就是现代人的"意志力训练"——用痛苦换取关注。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.GYM.SCAMMER] },
    leftChoice: { 
      text: '继续，涨粉', 
      nextCardId: '', 
      effects: { money: +1200, reputation: +40, san: -30, hair: -10 } 
    },
    rightChoice: { 
      text: '停止，太抽象了', 
      nextCardId: '', 
      effects: { money: +100, san: +25 } 
    }
  },
  'GYM_S3_N_STEROID_REALITY': {
    id: 'GYM_S3_N_STEROID_REALITY',
    text: '你开始出现严重的副作用。你的身体在抗议，你的精神在崩溃。你看着镜子，发现你已经不是你了。',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.GYM.STEROID_USER] },
    leftChoice: { 
      text: '停药，恢复健康', 
      nextCardId: '', 
      effects: { money: -500, san: +30, hair: +10 } 
    },
    rightChoice: { 
      text: '继续用，硬撑', 
      nextCardId: '', 
      effects: { money: +1000, reputation: +30, san: -40, hair: -20 } 
    }
  },
  'GYM_S3_N_CLIENT_TRANSFORMATION': {
    id: 'GYM_S3_N_CLIENT_TRANSFORMATION',
    text: '你的客户变了。他从胖子变成了肌肉男。他看着你，眼神里写满了感谢。你看着他的变化，突然意识到：也许这就是健身的意义——改变一个人，改变一个生命。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '继续帮助，改变更多人', 
      nextCardId: '', 
      effects: { money: +500, reputation: +30, san: +25 } 
    },
    rightChoice: { 
      text: '继续推销，多赚钱', 
      nextCardId: '', 
      effects: { money: +1500, reputation: -10, san: -10 } 
    }
  },
  'GYM_S3_N_CLIENT_LOVE_AFFAIR': {
    id: 'GYM_S3_N_CLIENT_LOVE_AFFAIR',
    text: '你和客户发生了关系。在更衣室里，在器械上，在镜子里。你看着她的眼神，她看着你的肌肉。你突然意识到：也许这就是现代人的"爱"——不需要灵魂，只需要身体。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.GYM.SEX_SYMBOL] },
    leftChoice: { 
      text: '继续，利用关系', 
      nextCardId: '', 
      effects: { money: +2000, reputation: -30, san: -25 } 
    },
    rightChoice: { 
      text: '结束，保持专业', 
      nextCardId: '', 
      effects: { money: -500, reputation: +20, san: +20 } 
    }
  },
  'GYM_S3_N_CULT_RITUAL': {
    id: 'GYM_S3_N_CULT_RITUAL',
    text: '你的"信徒"开始举行仪式。他们围着镜子，喊着口号，膜拜肌肉。你看着他们，发现你已经成了他们的"老大哥"。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '继续，成为教主', 
      nextCardId: '', 
      effects: { money: +3000, reputation: +50, san: -35 } 
    },
    rightChoice: { 
      text: '停止，保持清醒', 
      nextCardId: '', 
      effects: { money: +500, san: +30 } 
    }
  },
  'GYM_S3_N_CLONE': {
    id: 'GYM_S3_N_CLONE',
    text: '你发现你是克隆人。你看着自己的肌肉，发现它们都是克隆的。你突然意识到：也许在这个时代，连肌肉都可以批量生产了。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '接受，我是克隆人', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +5000,
        san: -45
      } 
    },
    rightChoice: { 
      text: '拒绝，我是真人', 
      nextCardId: '', 
      effects: { money: -1000, san: +40 } 
    }
  },
  'GYM_S3_N_MUSCLE_CLONE': {
    id: 'GYM_S3_N_MUSCLE_CLONE',
    text: '你的肌肉开始克隆自己了。你的手臂克隆出了另一个手臂，你的胸肌克隆出了另一个胸肌。你看着它们，突然意识到：也许这就是健身的终极形态——肌肉可以无限复制。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '接受，肌肉会克隆', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +3000,
        san: -50
      } 
    },
    rightChoice: { 
      text: '拒绝，去看医生', 
      nextCardId: '', 
      effects: { money: -1500, san: +45 } 
    }
  },
  'GYM_S3_N_CLIENT_CULT': {
    id: 'GYM_S3_N_CLIENT_CULT',
    text: '你的客户要成立新邪教。他说："我们要膜拜你的肌肉。"你看着他，突然意识到：在这个时代，也许肌肉就是新的宗教。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '答应，当教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +10000,
        reputation: +60,
        san: -40
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险了', 
      nextCardId: '', 
      effects: { money: +500, reputation: +30, san: +35 } 
    }
  },
  'GYM_S3_N_MUSCLE_MARRIAGE': {
    id: 'GYM_S3_N_MUSCLE_MARRIAGE',
    text: '你的肌肉要和你结婚。它说："我要和你永远在一起。"你看着自己的肌肉，突然意识到：也许这就是健身的终极形态——你和你的肌肉融为一体，再也分不开了。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '答应，和肌肉结婚', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +2000,
        san: -60
      } 
    },
    rightChoice: { 
      text: '拒绝，太离谱了', 
      nextCardId: '', 
      effects: { money: -500, san: +50 } 
    }
  },
  'GYM_S3_N_CLIENT_AI': {
    id: 'GYM_S3_N_CLIENT_AI',
    text: '你的客户是AI。你看着他的肌肉，发现它们都是代码。你突然意识到：也许在这个时代，连肌肉都可以用代码生成了。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '接受，客户是AI', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SCAMMER,
        money: +5000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '拒绝，客户是人', 
      nextCardId: '', 
      effects: { money: -1000, san: +35 } 
    }
  },
  'GYM_S3_N_MUSCLE_REVOLT': {
    id: 'GYM_S3_N_MUSCLE_REVOLT',
    text: '你的肌肉开始反抗了。你的手臂说："我要自由！"你的胸肌说："我要独立！"你看着它们，突然意识到：也许这就是健身的终极形态——肌肉有了自己的思想。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '接受，让肌肉自由', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +4000,
        san: -55
      } 
    },
    rightChoice: { 
      text: '拒绝，控制肌肉', 
      nextCardId: '', 
      effects: { money: -2000, san: +50 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'GYM_S3_K_FINAL_IDENTITY': {
    id: 'GYM_S3_K_FINAL_IDENTITY',
    text: '你站在镜子前，开始思考：我还是我吗？你看着自己的肌肉怪物，发现你已经不认识自己了。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '接受，这就是我', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +500,
        reputation: +30,
        san: -20
      } 
    },
    rightChoice: { 
      text: '拒绝，找回自己', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: -500,
        san: +40
      } 
    }
  },
  'GYM_S3_K_CULT_FINAL': {
    id: 'GYM_S3_K_CULT_FINAL',
    text: '你的"邪教"已经成了气候。有人建议你开连锁，有人建议你写书。你看着他们，发现你已经成了他们的"老大哥"。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '扩张，成为教主', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +10000,
        reputation: +80,
        san: -50
      } 
    },
    rightChoice: { 
      text: '保持清醒，不极端', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: +1000,
        san: +40
      } 
    }
  },
  'GYM_S3_K_MONEY_OR_SOUL_FINAL': {
    id: 'GYM_S3_K_MONEY_OR_SOUL_FINAL',
    text: '你站在十字路口。左边是赚钱，右边是初心。你看着银行卡余额，不知道哪个才是对的。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续赚钱，积累', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.MONEY_HUNTER,
        money: +5000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持初心，帮助人', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +1000,
        reputation: +50,
        san: +40
      } 
    }
  },
  'GYM_S3_K_SEX_SYMBOL_FINAL': {
    id: 'GYM_S3_K_SEX_SYMBOL_FINAL',
    text: '你发现你的肌肉成了性符号。客户不是为了健身来的，是为了看你来的。你看着他们的眼神，感觉像在卖色相。',
    visualStyle: 'love',
    leftChoice: { 
      text: '利用，多赚钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.SEX_SYMBOL,
        money: +5000,
        reputation: -30,
        san: -35
      } 
    },
    rightChoice: { 
      text: '保持专业，拒绝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +1000,
        reputation: +40,
        san: +35
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (The Endgame)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'GYM_S4_N_LEGACY': {
    id: 'GYM_S4_N_LEGACY',
    text: '你听说有个健身教练开了自己的健身房。你看着他的成功，突然意识到：也许健身只是开始，不是结束。也许你也能开一个。也许你也能成为"教主"。',
    visualStyle: 'gym',
    leftChoice: { 
      text: '学习，准备创业', 
      nextCardId: '', 
      effects: { money: -2000, san: +20 } 
    },
    rightChoice: { 
      text: '继续，保持现状', 
      nextCardId: '', 
      effects: { money: +500, san: -5 } 
    }
  },
  'GYM_S4_N_CLIENT_LEGACY': {
    id: 'GYM_S4_N_CLIENT_LEGACY',
    text: '你的客户成了你的朋友。他看着你，眼神里写满了感谢。你看着他的变化，突然想：也许这就是意义。',
    visualStyle: 'gym',
    prerequisites: { requiredFlags: [FLAGS.GYM.TRUE_COACH] },
    leftChoice: { 
      text: '继续帮助，改变更多人', 
      nextCardId: '', 
      effects: { money: +1000, reputation: +40, san: +30 } 
    },
    rightChoice: { 
      text: '继续推销，多赚钱', 
      nextCardId: '', 
      effects: { money: +2000, reputation: -10, san: -10 } 
    }
  },
  'GYM_S4_N_STEROID_FINAL': {
    id: 'GYM_S4_N_STEROID_FINAL',
    text: '你的身体开始崩溃了。你看着镜子，发现你已经不是你了。值得吗？',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.GYM.STEROID_USER] },
    leftChoice: { 
      text: '停药，恢复健康', 
      nextCardId: '', 
      effects: { money: -1000, san: +40, hair: +15 } 
    },
    rightChoice: { 
      text: '继续用，硬撑', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +40, san: -50, hair: -25 } 
    }
  },
  'GYM_S4_N_CULT_FINAL': {
    id: 'GYM_S4_N_CULT_FINAL',
    text: '你的"邪教"已经成了气候。你看着你的"信徒"，发现你已经成了他们的"老大哥"。他们膜拜你，他们追随你，他们为你花钱。这是健身还是传销？',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '继续扩张，成为教主', 
      nextCardId: '', 
      effects: { money: +5000, reputation: +60, san: -40 } 
    },
    rightChoice: { 
      text: '保持清醒，不极端', 
      nextCardId: '', 
      effects: { money: +1000, san: +40 } 
    }
  },
  'GYM_S4_N_RETURN': {
    id: 'GYM_S4_N_RETURN',
    text: '你路过以前的设计公司。你看着大楼，突然想起自己曾经在那里画图。你看着自己的肌肉，突然意识到：也许这就是人生的选择——用画笔还是用肌肉，用设计还是用身体。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '进去看看，叙旧', 
      nextCardId: '', 
      effects: { money: -300, san: +20, reputation: +10 } 
    },
    rightChoice: { 
      text: '继续，不回头', 
      nextCardId: '', 
      effects: { money: +500, san: -5 } 
    }
  },
  'GYM_S4_N_MUSCLE_EMPIRE': {
    id: 'GYM_S4_N_MUSCLE_EMPIRE',
    text: '你的肌肉建立了帝国。你的手臂说："我是皇帝！"你的胸肌说："我是国王！"你看着它们，突然意识到：也许这就是健身的终极形态——肌肉统治一切。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.GYM.BODYBUILDER] },
    leftChoice: { 
      text: '接受，肌肉是皇帝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +10000,
        san: -70
      } 
    },
    rightChoice: { 
      text: '拒绝，我是人', 
      nextCardId: '', 
      effects: { money: -3000, san: +60 } 
    }
  },
  'GYM_S4_N_CLIENT_ARMY': {
    id: 'GYM_S4_N_CLIENT_ARMY',
    text: '你的客户组成了军队。他们说："我们要为你而战！"你看着他们，突然意识到：也许这就是健身的终极形态——用肌肉征服世界。',
    visualStyle: 'cult',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '接受，当将军', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +20000,
        reputation: +100,
        san: -60
      } 
    },
    rightChoice: { 
      text: '拒绝，太危险了', 
      nextCardId: '', 
      effects: { money: +1000, reputation: +50, san: +50 } 
    }
  },
  'GYM_S4_N_MUSCLE_WAR': {
    id: 'GYM_S4_N_MUSCLE_WAR',
    text: '你的肌肉开始打仗了。你的手臂说："我要征服世界！"你的胸肌说："我要统治宇宙！"你看着它们，突然意识到：也许这就是健身的终极形态——肌肉征服一切。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.GYM.BODYBUILDER] },
    leftChoice: { 
      text: '接受，让肌肉打仗', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +15000,
        san: -80
      } 
    },
    rightChoice: { 
      text: '拒绝，控制肌肉', 
      nextCardId: '', 
      effects: { money: -5000, san: +70 } 
    }
  },
  'GYM_S4_N_CLIENT_REVOLT': {
    id: 'GYM_S4_N_CLIENT_REVOLT',
    text: '你的客户开始反抗了。他们说："我们要自由！"你看着他们，突然意识到：也许这就是健身的终极形态——用肌肉反抗，用肌肉自由。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '镇压，保持统治', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: -5000,
        reputation: -50,
        san: -50
      } 
    },
    rightChoice: { 
      text: '和解，给他们自由', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +60, san: +60 } 
    }
  },
  'GYM_S4_N_MUSCLE_DEATH': {
    id: 'GYM_S4_N_MUSCLE_DEATH',
    text: '你的肌肉"死"了。你的手臂不动了，你的胸肌不跳了。你看着它们，突然意识到：也许这就是健身的终极形态——肌肉也会死亡。',
    visualStyle: 'hospital',
    prerequisites: { requiredFlags: [FLAGS.GYM.BODYBUILDER] },
    leftChoice: { 
      text: '复活，让肌肉活', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: -10000,
        san: -60
      } 
    },
    rightChoice: { 
      text: '接受，肌肉死了', 
      nextCardId: '', 
      effects: { money: +5000, san: +80 } 
    }
  },
  'GYM_S4_N_CLIENT_AI_ARMY': {
    id: 'GYM_S4_N_CLIENT_AI_ARMY',
    text: '你的客户是AI军队。你看着他们的肌肉，发现它们都是代码。你突然意识到：也许在这个时代，连军队都可以用代码和肌肉组成了。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.GYM.CULT_LEADER] },
    leftChoice: { 
      text: '接受，AI军队', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +30000,
        san: -70
      } 
    },
    rightChoice: { 
      text: '拒绝，客户是人', 
      nextCardId: '', 
      effects: { money: -5000, san: +70 } 
    }
  },
  'GYM_S4_N_MUSCLE_RESURRECTION': {
    id: 'GYM_S4_N_MUSCLE_RESURRECTION',
    text: '你的肌肉"复活"了。你的手臂又动了，你的胸肌又跳了。你看着它们，突然意识到：也许这就是健身的终极形态——肌肉可以死而复生。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.GYM.BODYBUILDER] },
    leftChoice: { 
      text: '接受，肌肉复活了', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +20000,
        san: -90
      } 
    },
    rightChoice: { 
      text: '拒绝，这是幻觉', 
      nextCardId: '', 
      effects: { money: -10000, san: +90 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'GYM_S4_K_FINAL_CHOICE': {
    id: 'GYM_S4_K_FINAL_CHOICE',
    text: '你站在十字路口。左边是肌肉，右边是灵魂。你看着自己的倒影，不知道哪个才是真的。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续，追求肌肉', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +2000,
        reputation: +40,
        san: -30
      } 
    },
    rightChoice: { 
      text: '停止，找回灵魂', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: -2000,
        san: +50
      } 
    }
  },
  'GYM_S4_K_ABSTRACT_LEGEND': {
    id: 'GYM_S4_K_ABSTRACT_LEGEND',
    text: '你成了"抽象健身"的传说。你抓鱼，你吃辣，你打药。这些视频荒诞得像科幻片，但这是真的。你看着自己的数据，突然意识到：也许这就是新时代的"健身"——不需要真的健身，只需要看起来像在健身。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.GYM.SCAMMER] },
    leftChoice: { 
      text: '接受，成为传奇', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.CULT_LEADER,
        money: +10000,
        reputation: +100,
        san: -60
      } 
    },
    rightChoice: { 
      text: '保持清醒，做自己', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: +2000,
        san: +50
      } 
    }
  },
  'GYM_S4_K_MONEY_LEGEND': {
    id: 'GYM_S4_K_MONEY_LEGEND',
    text: '你成了健身圈的"赚钱机器"。你看着银行卡余额，突然想：也许这就是成功。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.GYM.MONEY_HUNTER] },
    leftChoice: { 
      text: '继续赚钱，积累', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.MONEY_HUNTER,
        money: +10000,
        san: -40
      } 
    },
    rightChoice: { 
      text: '减少，保持平衡', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.TRUE_COACH,
        money: +2000,
        reputation: +50,
        san: +40
      } 
    }
  },
  'GYM_S4_K_EXIT': {
    id: 'GYM_S4_K_EXIT',
    text: '你决定退出健身行业了。你看着镜子，突然有点舍不得。你问自己：这一年，我得到了什么？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续，这是我的选择', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.BODYBUILDER,
        money: +3000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '退出，重新开始', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.GYM.PHILOSOPHER,
        money: -5000,
        san: +60
      } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_GYM_BODYBUILDER': {
    id: 'WIN_GYM_BODYBUILDER',
    text: '【结局：肌肉怪物】\n你成了健美冠军。你的肌肉成了传说，但你的身体也成了负担。你看着镜子，不知道这是成功还是失败。',
    visualStyle: 'gym',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_CULT_LEADER': {
    id: 'WIN_GYM_CULT_LEADER',
    text: '【结局：肌肉教主】\n你成了健身圈的"教主"。你的"信徒"膜拜你，你的肌肉成了传说。你看着他们，发现你已经成了他们的"老大哥"。',
    visualStyle: 'cult',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_PHILOSOPHER': {
    id: 'WIN_GYM_PHILOSOPHER',
    text: '【结局：肌肉哲学家】\n你写了本书，叫《肌肉与人生》。你成了哲学家，但你还是个健身教练。你看着自己的文字，突然想：也许这就是意义。',
    visualStyle: 'abstract',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_SEX_SYMBOL': {
    id: 'WIN_GYM_SEX_SYMBOL',
    text: '【结局：性符号】\n你成了健身圈的"性符号"。你的肌肉成了商品，你的身体成了工具。你看着镜子，不知道这是成功还是堕落。',
    visualStyle: 'love',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_NATURAL_KING': {
    id: 'WIN_GYM_NATURAL_KING',
    text: '【结局：自然健身王】\n你成了自然健身的传说。你没有用药，但你很强。你看着自己的肌肉，突然想：也许这才是对的。',
    visualStyle: 'gym',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_MONEY_KING': {
    id: 'WIN_GYM_MONEY_KING',
    text: '【结局：赚钱机器】\n你成了健身圈的"赚钱机器"。你很有钱，但你也失去了很多。你看着银行卡余额，不知道这是成功还是失败。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_TRUE_COACH': {
    id: 'WIN_GYM_TRUE_COACH',
    text: '【结局：真正教练】\n你成了真正的教练。你帮助了很多人，改变了很多人。你看着他们的变化，突然想：也许这就是意义。',
    visualStyle: 'gym',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_GYM_ABSTRACT_KING': {
    id: 'WIN_GYM_ABSTRACT_KING',
    text: '【结局：抽象之王】\n你成了抽象健身的传说。你抓鱼，你吃辣，你打药。这些视频荒诞得像科幻片，但这是真的。你看着自己的数据，突然意识到：也许这就是新时代的"健身"——不需要真的健身，只需要看起来像在健身。',
    visualStyle: 'livestream',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_GYM_STEROID': {
    id: 'GAME_OVER_GYM_STEROID',
    text: '【结局：药物终结】\n你因为用药过度，身体崩溃了。你看着镜子，发现你已经不是你了。你问自己：值得吗？',
    visualStyle: 'hospital',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};