import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// CRYPTO STORYLINE DATABASE - Web3 淘金者
// ============================================================================

export const CRYPTO_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 入圈 (The Entry)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CRYPTO_S1_N_INTRO': {
    id: 'CRYPTO_S1_N_INTRO',
    text: '你进入了Web3的世界。朋友拉你发一套"悲伤社畜"NFT，说这是下一个蓝筹。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '用AI生成10000个头', 
      nextCardId: '', 
      effects: { money: -100, reputation: -20 } 
    },
    rightChoice: { 
      text: '手绘像素风，讲究！', 
      nextCardId: '', 
      effects: { san: -20, reputation: +20, money: -200 } 
    }
  },
  'CRYPTO_S1_N_GAS_FEE': {
    id: 'CRYPTO_S1_N_GAS_FEE',
    text: '你发现每次交易都要付Gas费，比你的设计费还贵。钱包在燃烧，字面意思。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '咬牙付了，搏一搏', 
      nextCardId: '', 
      effects: { money: -500, san: -10 } 
    },
    rightChoice: { 
      text: '等Gas费降下来', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S1_N_DISCORD': {
    id: 'CRYPTO_S1_N_DISCORD',
    text: '你加入了项目Discord。里面全是"WAGMI"和"To the moon"，像传销现场。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '跟着喊口号', 
      nextCardId: '', 
      effects: { reputation: +10, san: -5 } 
    },
    rightChoice: { 
      text: '默默观察，不说话', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S1_N_WALLET': {
    id: 'CRYPTO_S1_N_WALLET',
    text: '你创建了第一个钱包。助记词写在了便利贴上，贴在了显示器上。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '这样方便，没问题', 
      nextCardId: '', 
      effects: { money: -100, san: -10 } 
    },
    rightChoice: { 
      text: '赶紧撕掉，存保险箱', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S1_N_FIRST_BUY': {
    id: 'CRYPTO_S1_N_FIRST_BUY',
    text: '你买了人生第一枚币。价格像心电图一样跳动，你的心跳也跟着跳。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '再买一点，摊平成本', 
      nextCardId: '', 
      effects: { money: -300, san: -5 } 
    },
    rightChoice: { 
      text: '先看看，不着急', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S1_N_WHITEPAPER': {
    id: 'CRYPTO_S1_N_WHITEPAPER',
    text: '项目方发了白皮书。你看了三页，全是"去中心化"和"生态"，像设计需求文档。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '看不懂，但很厉害', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    },
    rightChoice: { 
      text: '研究一下，再决定', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S1_N_KOL': {
    id: 'CRYPTO_S1_N_KOL',
    text: '你关注了一个KOL，他每天发"财富密码"。你发现他昨天还在卖保险。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '跟着他买，准没错', 
      nextCardId: '', 
      effects: { money: -200, reputation: -5 } 
    },
    rightChoice: { 
      text: '保持怀疑，自己研究', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S1_N_MEME': {
    id: 'CRYPTO_S1_N_MEME',
    text: '有人发了个土狗币，图标是只柴犬。社区说这是下一个狗狗币，你心动了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '买一点，就当买彩票', 
      nextCardId: '', 
      effects: { money: -100, san: -5 } 
    },
    rightChoice: { 
      text: '太土了，不买', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S1_N_NFT_MINT': {
    id: 'CRYPTO_S1_N_NFT_MINT',
    text: '你参与了一个NFT的Mint。抢购按钮点下去，页面卡住了。你刷新了十次。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续刷新，不放弃', 
      nextCardId: '', 
      effects: { money: -500, san: -15, hair: -2 } 
    },
    rightChoice: { 
      text: '算了，抢不到', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S1_N_LEARNING': {
    id: 'CRYPTO_S1_N_LEARNING',
    text: '你开始学习DeFi。看了三天教程，终于理解了什么是"流动性挖矿"，然后亏了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续学习，交学费', 
      nextCardId: '', 
      effects: { money: -200, san: -10 } 
    },
    rightChoice: { 
      text: '先模拟，不真金白银', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CRYPTO_S1_K_FIRST_DECISION': {
    id: 'CRYPTO_S1_K_FIRST_DECISION',
    text: '你的第一笔投资翻倍了。朋友说："现在不All In，更待何时？"你的手在颤抖。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '全仓梭哈！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.ALL_IN,
        money: +1000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '先提现一部分', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        money: +500,
        san: +10
      } 
    }
  },
  'CRYPTO_S1_K_NFT_PROJECT': {
    id: 'CRYPTO_S1_K_NFT_PROJECT',
    text: '有人找你设计NFT项目。他说："你负责画图，我负责割韭菜，五五分成。"',
    visualStyle: 'noir',
    leftChoice: { 
      text: '干！有钱不赚是傻子', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.SCAMMER,
        money: +2000,
        reputation: -30,
        san: -20
      } 
    },
    rightChoice: { 
      text: '拒绝，我有底线', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +20,
        reputation: +10
      } 
    }
  },
  'CRYPTO_S1_K_MEME_COIN': {
    id: 'CRYPTO_S1_K_MEME_COIN',
    text: '你发现了一个新土狗币，社区在喊"To the moon"。你犹豫要不要上车。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '冲！搏一搏单车变摩托', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.MEME_COIN_TRADER,
        money: -500,
        san: -15
      } 
    },
    rightChoice: { 
      text: '太危险，不碰', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +10
      } 
    }
  },
  'CRYPTO_S1_K_DEFI': {
    id: 'CRYPTO_S1_K_DEFI',
    text: '你接触了DeFi，年化收益率写着500%。你怀疑这是不是真的，但心动了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '投一点试试，高收益', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.DEFI_MASTER,
        money: -1000,
        san: -10
      } 
    },
    rightChoice: { 
      text: '太假了，不碰', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +15
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 暴富幻觉 (The Illusion)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CRYPTO_S2_N_PROFIT': {
    id: 'CRYPTO_S2_N_PROFIT',
    text: '你的持仓翻了三倍。你开始计算：再翻一倍就能买房子了。你失眠了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等翻倍', 
      nextCardId: '', 
      effects: { money: +500, san: -10 } 
    },
    rightChoice: { 
      text: '先卖一半，落袋为安', 
      nextCardId: '', 
      effects: { money: +300, san: +10 } 
    }
  },
  'CRYPTO_S2_N_FOMO': {
    id: 'CRYPTO_S2_N_FOMO',
    text: '你看到别人晒收益截图，一天赚了你一年的工资。你开始怀疑自己太保守。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '加大投入，不能落后', 
      nextCardId: '', 
      effects: { money: -500, san: -15 } 
    },
    rightChoice: { 
      text: '保持节奏，不跟风', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S2_N_NFT_FLOOR': {
    id: 'CRYPTO_S2_N_NFT_FLOOR',
    text: '你买的NFT地板价涨了。你看着数字，感觉自己在玩大富翁，但用的是真钱。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '再买几个，凑一套', 
      nextCardId: '', 
      effects: { money: -800, san: -5 } 
    },
    rightChoice: { 
      text: '先卖一个，回本', 
      nextCardId: '', 
      effects: { money: +400, san: +5 } 
    }
  },
  'CRYPTO_S2_N_LEVERAGE': {
    id: 'CRYPTO_S2_N_LEVERAGE',
    text: '有人教你用杠杆。他说："10倍杠杆，涨10%就翻倍。"你心动了，但害怕爆仓。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '试试杠杆，搏一搏', 
      nextCardId: '', 
      effects: { money: -1000, san: -20 } 
    },
    rightChoice: { 
      text: '太危险，不碰', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CRYPTO_S2_N_COMMUNITY': {
    id: 'CRYPTO_S2_N_COMMUNITY',
    text: '你加入了项目社区。里面全是"HODL"和"Diamond Hands"，像邪教现场。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '跟着喊，融入集体', 
      nextCardId: '', 
      effects: { reputation: +10, san: -10 } 
    },
    rightChoice: { 
      text: '保持理性，不盲从', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S2_N_AIRDROP': {
    id: 'CRYPTO_S2_N_AIRDROP',
    text: '你收到了一个空投。钱包里多了1000个代币，你查了价格，值5万块。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '赶紧卖掉，落袋为安', 
      nextCardId: '', 
      effects: { money: +5000, san: +10 } 
    },
    rightChoice: { 
      text: '先持有，等涨', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },
  'CRYPTO_S2_N_WHALE': {
    id: 'CRYPTO_S2_N_WHALE',
    text: '你发现有个巨鲸在大量买入。你跟着买了，价格果然涨了。你觉得自己很聪明。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续跟，跟紧巨鲸', 
      nextCardId: '', 
      effects: { money: +300, san: -10 } 
    },
    rightChoice: { 
      text: '见好就收，不贪', 
      nextCardId: '', 
      effects: { money: +200, san: +5 } 
    }
  },
  'CRYPTO_S2_N_STAKING': {
    id: 'CRYPTO_S2_N_STAKING',
    text: '你把币拿去质押，年化20%。你算了一下，比存银行强多了，但心里不踏实。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '质押，相信项目', 
      nextCardId: '', 
      effects: { money: +200, san: -5 } 
    },
    rightChoice: { 
      text: '不质押，保持灵活', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S2_N_NFT_ART': {
    id: 'CRYPTO_S2_N_NFT_ART',
    text: '你开始创作NFT。你画了一个像素风的表情包，挂上去卖，居然有人买。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续创作，量产', 
      nextCardId: '', 
      effects: { money: +300, san: -10, hair: -2 } 
    },
    rightChoice: { 
      text: '保持质量，不量产', 
      nextCardId: '', 
      effects: { reputation: +10, san: +5 } 
    }
  },
  'CRYPTO_S2_N_PUMP': {
    id: 'CRYPTO_S2_N_PUMP',
    text: '你买的币突然暴涨。你看着K线图，像看心电图，但这次是向上的。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等更高', 
      nextCardId: '', 
      effects: { money: +500, san: -10 } 
    },
    rightChoice: { 
      text: '先卖一部分，锁定利润', 
      nextCardId: '', 
      effects: { money: +300, san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CRYPTO_S2_K_WHALE_DECISION': {
    id: 'CRYPTO_S2_K_WHALE_DECISION',
    text: '你的资产达到了10万。朋友说："你现在是巨鲸了，可以影响市场。"你心动了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '加大投入，成为巨鲸', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.WHALE,
        money: -5000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '保持现状，不贪', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +15
      } 
    }
  },
  'CRYPTO_S2_K_NFT_KING': {
    id: 'CRYPTO_S2_K_NFT_KING',
    text: '你的NFT系列火了。有人出高价收购你的项目，说要把你打造成NFT之王。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '接受收购，成为NFT之王', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.NFT_KING,
        money: +5000,
        reputation: +30,
        san: -15
      } 
    },
    rightChoice: { 
      text: '保持独立，不卖', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +20,
        reputation: +10
      } 
    }
  },
  'CRYPTO_S2_K_PAPER_HANDS': {
    id: 'CRYPTO_S2_K_PAPER_HANDS',
    text: '市场开始波动。你看着浮盈在减少，心里开始慌。社区说："HODL！Diamond Hands！"',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '赶紧卖，落袋为安', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.PAPER_HANDS,
        money: +2000,
        san: +10
      } 
    },
    rightChoice: { 
      text: 'HODL！钻石手！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.DIAMOND_HANDS,
        san: -15
      } 
    }
  },
  'CRYPTO_S2_K_DEFI_RISK': {
    id: 'CRYPTO_S2_K_DEFI_RISK',
    text: '你参与的DeFi项目收益率降到了50%。你怀疑是不是要跑路了，但还在赚钱。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，相信项目', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.DEFI_MASTER,
        money: +1000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '先撤出，安全第一', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        money: +500,
        san: +15
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 泡沫破裂 (The Crash)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CRYPTO_S3_N_CRASH': {
    id: 'CRYPTO_S3_N_CRASH',
    text: '市场突然暴跌。你的资产缩水了一半。你看着K线图，像看心电图，但这次是向下的。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等反弹', 
      nextCardId: '', 
      effects: { money: -1000, san: -20 } 
    },
    rightChoice: { 
      text: '割肉离场，止损', 
      nextCardId: '', 
      effects: { money: -500, san: +10 } 
    }
  },
  'CRYPTO_S3_N_RUG_PULL': {
    id: 'CRYPTO_S3_N_RUG_PULL',
    text: '你投资的项目跑路了。官网404，Discord禁言，Telegram解散。你的钱没了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '报警，追回损失', 
      nextCardId: '', 
      effects: { money: -2000, san: -30, reputation: -10 } 
    },
    rightChoice: { 
      text: '认栽，当交学费', 
      nextCardId: '', 
      effects: { money: -2000, san: -10 } 
    }
  },
  'CRYPTO_S3_N_LIQUIDATION': {
    id: 'CRYPTO_S3_N_LIQUIDATION',
    text: '你的杠杆仓位被强制平仓了。你看着账户余额，从正数变成了负数。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '补仓，继续搏', 
      nextCardId: '', 
      effects: { money: -3000, san: -30 } 
    },
    rightChoice: { 
      text: '认输，不再杠杆', 
      nextCardId: '', 
      effects: { money: -1000, san: +10 } 
    }
  },
  'CRYPTO_S3_N_FUD': {
    id: 'CRYPTO_S3_N_FUD',
    text: '网上全是负面消息。有人说这是庞氏骗局，有人说要归零。你开始怀疑了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '不信，继续持有', 
      nextCardId: '', 
      effects: { san: -15 } 
    },
    rightChoice: { 
      text: '先卖一部分，避险', 
      nextCardId: '', 
      effects: { money: -500, san: +10 } 
    }
  },
  'CRYPTO_S3_N_NFT_FLOOR': {
    id: 'CRYPTO_S3_N_NFT_FLOOR',
    text: '你买的NFT地板价跌了90%。你看着那些像素头像，感觉像在看自己的存款。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等反弹', 
      nextCardId: '', 
      effects: { money: -800, san: -15 } 
    },
    rightChoice: { 
      text: '割肉，及时止损', 
      nextCardId: '', 
      effects: { money: -200, san: +5 } 
    }
  },
  'CRYPTO_S3_N_GAS_WAR': {
    id: 'CRYPTO_S3_N_GAS_WAR',
    text: 'Gas费涨到了天价。你发现交易一次的费用，比你的设计费还贵。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '咬牙付了，必须交易', 
      nextCardId: '', 
      effects: { money: -1000, san: -10 } 
    },
    rightChoice: { 
      text: '等Gas费降下来', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'CRYPTO_S3_N_DEFI_HACK': {
    id: 'CRYPTO_S3_N_DEFI_HACK',
    text: '你参与的DeFi项目被黑客攻击了。你的质押资金被锁定了，不知道能不能拿回来。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '等待项目方处理', 
      nextCardId: '', 
      effects: { money: -1500, san: -20 } 
    },
    rightChoice: { 
      text: '认栽，当交学费', 
      nextCardId: '', 
      effects: { money: -1500, san: -5 } 
    }
  },
  'CRYPTO_S3_N_MEME_DIE': {
    id: 'CRYPTO_S3_N_MEME_DIE',
    text: '你买的土狗币归零了。你看着那个柴犬图标，感觉它在嘲笑你。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '再买一个，搏反弹', 
      nextCardId: '', 
      effects: { money: -200, san: -20 } 
    },
    rightChoice: { 
      text: '不碰了，太危险', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S3_N_TAX': {
    id: 'CRYPTO_S3_N_TAX',
    text: '税务局找上门了。他们说你的交易要交税，但你亏了钱，还要交税。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '配合，如实申报', 
      nextCardId: '', 
      effects: { money: -500, san: -10 } 
    },
    rightChoice: { 
      text: '想办法避税', 
      nextCardId: '', 
      effects: { money: -200, san: -20, reputation: -10 } 
    }
  },
  'CRYPTO_S3_N_FRIENDS': {
    id: 'CRYPTO_S3_N_FRIENDS',
    text: '你发现当初拉你入圈的朋友，早就跑路了。你成了最后一个接盘的。',
    visualStyle: 'street',
    leftChoice: { 
      text: '找他算账', 
      nextCardId: '', 
      effects: { reputation: -10, san: -10 } 
    },
    rightChoice: { 
      text: '认栽，自己选的', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CRYPTO_S3_K_VICTIM': {
    id: 'CRYPTO_S3_K_VICTIM',
    text: '你被割了韭菜。项目方跑路，你的钱全没了。你看着空荡荡的钱包，欲哭无泪。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '报警，追回损失', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.VICTIM,
        money: -5000,
        san: -30,
        reputation: -10
      } 
    },
    rightChoice: { 
      text: '认栽，当交学费', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.VICTIM,
        money: -5000,
        san: -10
      } 
    }
  },
  'CRYPTO_S3_K_SCAMMER': {
    id: 'CRYPTO_S3_K_SCAMMER',
    text: '你参与的项目割了韭菜。你分到了钱，但良心不安。你看着那些被割的人，心里不是滋味。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '继续割，有钱不赚是傻子', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.SCAMMER,
        money: +5000,
        reputation: -50,
        san: -40
      } 
    },
    rightChoice: { 
      text: '退出，不干了', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +30,
        reputation: +20
      } 
    }
  },
  'CRYPTO_S3_K_DIAMOND_HANDS': {
    id: 'CRYPTO_S3_K_DIAMOND_HANDS',
    text: '市场暴跌，你的资产缩水了80%。社区说："HODL！Diamond Hands！"你犹豫了。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续HODL，钻石手', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.DIAMOND_HANDS,
        money: -3000,
        san: -30
      } 
    },
    rightChoice: { 
      text: '割肉离场，止损', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.PAPER_HANDS,
        money: -1000,
        san: +10
      } 
    }
  },
  'CRYPTO_S3_K_RUG_PULL': {
    id: 'CRYPTO_S3_K_RUG_PULL',
    text: '你发现项目方要跑路了。你提前知道了消息，可以提前跑，但其他人会被割。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '提前跑，保住自己', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.RUG_PULL,
        money: +2000,
        reputation: -30,
        san: -20
      } 
    },
    rightChoice: { 
      text: '提醒大家，一起跑', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        money: -500,
        reputation: +30,
        san: +20
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (The Endgame)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CRYPTO_S4_N_RECOVERY': {
    id: 'CRYPTO_S4_N_RECOVERY',
    text: '市场开始反弹了。你的资产慢慢回升，但你不知道这是真的反弹，还是回光返照。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等更高', 
      nextCardId: '', 
      effects: { money: +500, san: -10 } 
    },
    rightChoice: { 
      text: '先卖一部分，锁定利润', 
      nextCardId: '', 
      effects: { money: +300, san: +10 } 
    }
  },
  'CRYPTO_S4_N_REFLECTION': {
    id: 'CRYPTO_S4_N_REFLECTION',
    text: '你开始反思这段经历。你发现炒币比做设计还累，而且更不稳定。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续炒，已经上瘾', 
      nextCardId: '', 
      effects: { san: -15 } 
    },
    rightChoice: { 
      text: '退出，回归设计', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CRYPTO_S4_N_LEGACY': {
    id: 'CRYPTO_S4_N_LEGACY',
    text: '你留下的钱包地址成了传说。有人说是巨鲸，有人说是韭菜，但没人知道是你。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '保持神秘，不公开', 
      nextCardId: '', 
      effects: { reputation: +10, san: +5 } 
    },
    rightChoice: { 
      text: '公开身份，当KOL', 
      nextCardId: '', 
      effects: { reputation: +20, san: -10 } 
    }
  },
  'CRYPTO_S4_N_NEW_PROJECT': {
    id: 'CRYPTO_S4_N_NEW_PROJECT',
    text: '有人找你设计新的Web3项目。你看着白皮书，感觉似曾相识，但又有点不一样。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '接单，有钱就赚', 
      nextCardId: '', 
      effects: { money: +1000, san: -10 } 
    },
    rightChoice: { 
      text: '拒绝，不想再碰', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },
  'CRYPTO_S4_N_TAX': {
    id: 'CRYPTO_S4_N_TAX',
    text: '税务局找上门了。他们说你炒币赚的钱要交税，你算了一下，要交一半。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '老实交税，合法合规', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +10, san: +10 } 
    },
    rightChoice: { 
      text: '想办法避税', 
      nextCardId: '', 
      effects: { money: -500, reputation: -20, san: -20 } 
    }
  },
  'CRYPTO_S4_N_FRIENDS': {
    id: 'CRYPTO_S4_N_FRIENDS',
    text: '你发现朋友们都开始炒币了。他们问你建议，你看着他们，像看到了曾经的自己。',
    visualStyle: 'home',
    leftChoice: { 
      text: '劝他们别碰，太危险', 
      nextCardId: '', 
      effects: { reputation: +10, san: +10 } 
    },
    rightChoice: { 
      text: '分享经验，一起发财', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    }
  },
  'CRYPTO_S4_N_MARKET': {
    id: 'CRYPTO_S4_N_MARKET',
    text: '市场又一轮暴涨。你看着K线图，想起了之前的经历，心里五味杂陈。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '再试一次，这次小心', 
      nextCardId: '', 
      effects: { money: -500, san: -10 } 
    },
    rightChoice: { 
      text: '不碰了，看戏', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S4_N_WISDOM': {
    id: 'CRYPTO_S4_N_WISDOM',
    text: '你总结出了炒币的规律：涨的时候想卖，跌的时候想买，但总是做反。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续学习，改进策略', 
      nextCardId: '', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '放弃，承认不适合', 
      nextCardId: '', 
      effects: { san: +20 } 
    }
  },
  'CRYPTO_S4_N_NFT_COLLECTION': {
    id: 'CRYPTO_S4_N_NFT_COLLECTION',
    text: '你收藏的NFT价格归零了。你看着那些像素图，感觉它们比你的设计还值钱，曾经。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续持有，等升值', 
      nextCardId: '', 
      effects: { san: -10 } 
    },
    rightChoice: { 
      text: '删除，眼不见为净', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'CRYPTO_S4_N_REGRET': {
    id: 'CRYPTO_S4_N_REGRET',
    text: '你开始后悔。如果当初不炒币，专心做设计，现在可能已经是个小有名气的设计师了。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续炒，不甘心', 
      nextCardId: '', 
      effects: { san: -15 } 
    },
    rightChoice: { 
      text: '回归设计，重新开始', 
      nextCardId: '', 
      effects: { san: +25, reputation: +10 } 
    }
  },
  'CRYPTO_S4_N_FUTURE': {
    id: 'CRYPTO_S4_N_FUTURE',
    text: '你看着Web3的未来。有人说这是革命，有人说这是泡沫，你觉得都有道理。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续参与，相信未来', 
      nextCardId: '', 
      effects: { money: -300, san: -5 } 
    },
    rightChoice: { 
      text: '退出，等成熟再说', 
      nextCardId: '', 
      effects: { san: +15 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'CRYPTO_S4_K_FINAL_CHOICE': {
    id: 'CRYPTO_S4_K_FINAL_CHOICE',
    text: '你站在人生的十字路口。一边是继续在Web3里搏一搏，一边是回归传统设计。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续炒币，不回头', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.ALL_IN,
        money: -1000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '退出，回归设计', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        san: +30,
        reputation: +20
      } 
    }
  },
  'CRYPTO_S4_K_WHALE_MOMENT': {
    id: 'CRYPTO_S4_K_WHALE_MOMENT',
    text: '你的资产终于达到了巨鲸级别。你看着数字，感觉像在做梦，但钱包是真的。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '继续持有，成为巨鲸', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.WHALE,
        money: +5000,
        san: -10
      } 
    },
    rightChoice: { 
      text: '套现，落袋为安', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        money: +3000,
        san: +20
      } 
    }
  },
  'CRYPTO_S4_K_NFT_KING': {
    id: 'CRYPTO_S4_K_NFT_KING',
    text: '你创作的NFT系列火了。地板价涨到了天价，你成了NFT圈的名人。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续创作，扩大影响', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.NFT_KING,
        money: +2000,
        reputation: +30,
        san: -10
      } 
    },
    rightChoice: { 
      text: '见好就收，不贪心', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.CAUTIOUS,
        money: +1000,
        san: +15
      } 
    }
  },
  'CRYPTO_S4_K_EXIT_STRATEGY': {
    id: 'CRYPTO_S4_K_EXIT_STRATEGY',
    text: '市场再次暴跌。你看着账户，决定是割肉离场，还是继续HODL等待反弹。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '继续HODL，相信未来', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.DIAMOND_HANDS,
        money: -2000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '割肉离场，止损', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.CRYPTO.PAPER_HANDS,
        money: -1000,
        san: +15
      } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_CRYPTO_WHALE': {
    id: 'WIN_CRYPTO_WHALE',
    text: '【结局：加密巨鲸】\n你成为了Web3世界的巨鲸。你的钱包里装满了各种代币，但你发现，钱并不能买回你失去的时间和头发。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_CRYPTO_NFT_KING': {
    id: 'WIN_CRYPTO_NFT_KING',
    text: '【结局：NFT之王】\n你创作的NFT系列成为了蓝筹项目。你成了NFT圈的名人，但你知道，这一切都建立在泡沫之上。',
    visualStyle: 'crypto',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_CRYPTO_SCAMMER': {
    id: 'WIN_CRYPTO_SCAMMER',
    text: '【结局：割韭菜大师】\n你通过割韭菜赚得盆满钵满。你成了Web3世界的"成功人士"，但你知道，你的成功建立在别人的痛苦之上。',
    visualStyle: 'noir',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_CRYPTO_BANKRUPTCY': {
    id: 'GAME_OVER_CRYPTO_BANKRUPTCY',
    text: '【结局：破产清算】\n你因为炒币破产了。你欠了一屁股债，但你的钱包里只剩下几个归零的NFT。',
    visualStyle: 'chaos',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_CRYPTO_WISDOM': {
    id: 'WIN_CRYPTO_WISDOM',
    text: '【结局：大彻大悟】\n你从Web3的世界里全身而退。你带着赚到的钱和宝贵的经验，回归了设计行业。你发现，还是做设计更踏实。',
    visualStyle: 'abstract',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_CRYPTO_JAIL': {
    id: 'GAME_OVER_CRYPTO_JAIL',
    text: '【结局：铁窗泪】\n你因为非法集资进去了。在里面，你负责给狱友画纹身。你发现，即使在监狱里，你还是在做设计。',
    visualStyle: 'noir',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};