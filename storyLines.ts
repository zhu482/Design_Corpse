import { StoryLine } from './types';
import { FLAGS } from './src/data/flags';

// ============================================================================
// 剧情线路配置
// ============================================================================

export const STORY_LINES: Record<string, StoryLine> = {
  'CORPORATE': {
    id: 'CORPORATE',
    name: '大厂社畜线',
    description: '从实习生到...被优化？或者成为CEO？',
    stages: [
      // STAGE 1
      {
        id: 1,
        title: '第1阶段：试用期生存法则',
        normalPool: [
          'CORP_S1_N_INTRO', 'CORP_S1_N_COFFEE', 
          'CORP_S1_N_SNACK', 'CORP_S1_N_SNACK_RETURN',
          'CORP_S1_N_DESK', 'CORP_S1_N_MEETING',
          'CORP_S1_N_CLIENT', 'CORP_S1_N_DEADLINE',
          'CORP_S1_N_FEEDBACK', 'CORP_S1_N_COWORKER',
          'CORP_S1_N_TRAINING', 'CORP_S1_N_FIRST_PAY',
        ],
        keyPool: [
          'CORP_S1_K_TEAM_BUILDING', 'CORP_S1_K_OVERTIME',
          'CORP_S1_K_BOSS_REQUEST', 'CORP_S1_K_CREDIT',
        ]
      },
      // STAGE 2
      {
        id: 2,
        title: '第2阶段：进击的背锅侠',
        normalPool: [
          'CORP_S2_N_PPT', 'CORP_S2_N_HEALTH',
          'CORP_S2_N_MOVE', 'CORP_S2_N_MANAGER',
          'CORP_S2_N_BUDGET', 'CORP_S2_N_ROMANCE',
          'CORP_S2_N_AI_REPLACE', 'CORP_S2_N_OFFICE_POLITICS',
          'CORP_S2_N_BURNOUT', 'CORP_S2_N_PROMOTION',
          'CORP_S2_N_TEAM_LEAD', 'CORP_S2_N_SALARY',
        ],
        keyPool: [
          'CORP_S2_K_INVOICE', 'CORP_S2_K_BLAME',
          'CORP_S2_K_WHISTLEBLOW', 'CORP_S2_K_CAREER',
        ]
      },
      // STAGE 3
      {
        id: 3,
        title: '第3阶段：权力的游戏',
        normalPool: [
          'CORP_S3_N_AI', 'CORP_S3_N_PROMPT',
          'CORP_S3_N_MEETING', 'CORP_S3_N_POWER',
          'CORP_S3_N_DEPARTMENT', 'CORP_S3_N_BUDGET_CUT',
          'CORP_S3_N_MENTOR', 'CORP_S3_N_COMPETITION',
          'CORP_S3_N_STRATEGY', 'CORP_S3_N_CRISIS',
          'CORP_S3_N_LEGACY', 'CORP_S3_N_RESTRUCTURE',
        ],
        keyPool: [
          'CORP_S3_K_HEIR', 'CORP_S3_K_FACTION',
          'CORP_S3_K_TAKEOVER', 'CORP_S3_K_BETRAYAL',
        ]
      },
      // STAGE 4
      {
        id: 4,
        title: '第4阶段：去留时刻',
        normalPool: [
          'CORP_S4_N_AI_LOVE', 'CORP_S4_N_FINAL_PROJECT',
          'CORP_S4_N_BURNOUT', 'CORP_S4_N_LEGACY',
          'CORP_S4_N_MIDLIFE', 'CORP_S4_N_FAMILY',
          'CORP_S4_N_INNOVATION', 'CORP_S4_N_MENTORSHIP',
          'CORP_S4_N_REFLECTION', 'CORP_S4_N_EXIT',
          'CORP_S4_N_RETIREMENT', 'CORP_S4_N_FINAL_REFLECTION',
        ],
        keyPool: [
          'CORP_S4_K_FINAL_CHOICE', 'CORP_S4_K_WHISTLEBLOW_FINAL',
          'CORP_S4_K_CEO_OFFER', 'CORP_S4_K_QUIT',
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_CEO_HEIR',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.CORP.SUCKUP, FLAGS.CORP.DIRTY_HANDS], 
          minMoney: 5000
        },
        title: '影子CEO',
        description: '你凭借着完美的马屁功夫和不择手段的执行力，成为了新任董事长的"顾命大臣"。虽然大家都骂你，但你真的很有钱。',
        color: 'text-yellow-300'
      },
      {
        endingId: 'WIN_WHISTLEBLOWER',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.CORP.REBEL_SEED, FLAGS.CORP.JUSTICE_SEEKER],
          minSan: 50
        },
        title: '吹哨人',
        description: '你提交的证据让公司股价暴跌80%。你失业了，但你在行业里留下了"那个整顿职场的男人/女人"的传说。',
        color: 'text-white'
      },
      {
        endingId: 'WIN_DIGITAL_GHOST',
        priority: 85,
        condition: {
          minMoney: 3000,
          minSan: 30
        },
        title: '数字幽灵',
        description: '你上传了自己的意识。现在你是一个存在于服务器里的永恒设计师。没有甲方，只有纯粹的代码。',
        color: 'text-green-500'
      },
      {
        endingId: 'GAME_OVER_POOR',
        priority: 50,
        condition: {
          maxMoney: 0
        },
        title: '流浪汉',
        description: '你被房东扫地出门。为了生存，你开始用粉笔在地上画名画，结果被城管因为"影响市容"罚款。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_CRAZY',
        priority: 50,
        condition: {
          maxSan: 0
        },
        title: '抽象派大师',
        description: '你疯了。你开始把所有的红绿灯都看成是配色方案。你在精神病院里用牙膏在墙上画出了完美的黄金分割螺线。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_BALD',
        priority: 50,
        condition: {
          maxSan: 10,
          maxReputation: 20
        },
        title: '遁入空门',
        description: '因为实在太亮了，方丈破格录取了你。你负责寺庙的公众号排版，因为审美过于高级，寺庙香火翻了三倍。',
        color: 'text-yellow-500'
      },
      {
        endingId: 'WIN_REFORM_LEADER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.CORP.FACTION_REFORM, FLAGS.CORP.JUSTICE_SEEKER],
          minReputation: 50
        },
        title: '改革先锋',
        description: '你成功改革了公司文化。虽然你失去了很多，但你改变了无数人的生活。你成为了行业里的传奇。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_INDEPENDENT',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.CORP.REBEL_SEED],
          minSan: 40,
          minReputation: 30
        },
        title: '独立设计师',
        description: '你离开了公司，成立了自己的工作室。虽然收入不稳定，但你终于可以做自己想做的设计了。自由，比稳定更珍贵。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_CORPORATE_RAT',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.CORP.SUCKUP, FLAGS.CORP.DIRTY_HANDS],
          minMoney: 3000,
          maxReputation: 20
        },
        title: '公司老鼠',
        description: '你成为了公司的"老油条"。你学会了所有潜规则，虽然不光彩，但你活得很滋润。至少，你活下来了。',
        color: 'text-cyan-400'
      },
      {
        endingId: 'WIN_MENTOR',
        priority: 88,
        condition: {
          minReputation: 60,
          minSan: 40
        },
        title: '行业导师',
        description: '你成为了无数新人的导师。你看着他们成长，感觉像在看自己年轻时的样子。你改变了这个行业。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_BURNOUT_RECOVERY',
        priority: 82,
        condition: {
          requiredFlags: [FLAGS.CORP.BURNOUT],
          minSan: 50
        },
        title: '涅槃重生',
        description: '你经历了彻底的职业倦怠，但最终找到了平衡。你学会了说"不"，学会了保护自己。你活得更像个人了。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_LEGEND',
        priority: 100,
        condition: {
          minReputation: 80,
          minMoney: 10000,
          minSan: 60
        },
        title: '行业传说',
        description: '你的作品被载入史册。你成为了这个时代的标志性设计师。虽然过程很痛苦，但一切都是值得的。',
        color: 'text-purple-400'
      }
    ]
  },
  'RESIGN': {
    id: 'RESIGN',
    name: '离职风波',
    description: '逃离大厂，开启新人生',
    stages: [
      {
        id: 1,
        title: '抉择时刻',
        normalPool: ['PROLOGUE_RESIGN_DRAMA', 'JOB_HUB', 'JOB_ASSIGN_ONLINE', 'JOB_ASSIGN_OFFLINE'], 
        keyPool: []
      }
      // 注意：RESIGN线只是一个路由界面，通过startStoryLine跳转到其他职业线
      // 不需要Stage 2-4，因为玩家会直接进入选择的职业线
    ],
    endings: []
  },
  'CRYPTO': {
    id: 'CRYPTO',
    name: 'Web3 淘金者',
    description: '搏一搏，单车变摩托',
    stages: [
      {
        id: 1,
        title: '入圈',
        normalPool: [
          'CRYPTO_S1_N_INTRO',
          'CRYPTO_S1_N_GAS_FEE',
          'CRYPTO_S1_N_DISCORD',
          'CRYPTO_S1_N_WALLET',
          'CRYPTO_S1_N_FIRST_BUY',
          'CRYPTO_S1_N_WHITEPAPER',
          'CRYPTO_S1_N_KOL',
          'CRYPTO_S1_N_MEME',
          'CRYPTO_S1_N_NFT_MINT',
          'CRYPTO_S1_N_LEARNING'
        ],
        keyPool: [
          'CRYPTO_S1_K_FIRST_DECISION',
          'CRYPTO_S1_K_NFT_PROJECT',
          'CRYPTO_S1_K_MEME_COIN',
          'CRYPTO_S1_K_DEFI'
        ]
      },
      {
        id: 2,
        title: '第2阶段：暴富与焦虑',
        normalPool: [
          'CRYPTO_S2_N_PROFIT',
          'CRYPTO_S2_N_FOMO',
          'CRYPTO_S2_N_NFT_FLOOR',
          'CRYPTO_S2_N_LEVERAGE',
          'CRYPTO_S2_N_COMMUNITY',
          'CRYPTO_S2_N_AIRDROP',
          'CRYPTO_S2_N_WHALE',
          'CRYPTO_S2_N_STAKING',
          'CRYPTO_S2_N_NFT_ART',
          'CRYPTO_S2_N_PUMP'
        ],
        keyPool: [
          'CRYPTO_S2_K_WHALE_DECISION',
          'CRYPTO_S2_K_NFT_KING',
          'CRYPTO_S2_K_PAPER_HANDS',
          'CRYPTO_S2_K_DEFI_RISK'
        ]
      },
      {
        id: 3,
        title: '第3阶段：熊市与考验',
        normalPool: [
          'CRYPTO_S3_N_CRASH',
          'CRYPTO_S3_N_RUG_PULL',
          'CRYPTO_S3_N_LIQUIDATION',
          'CRYPTO_S3_N_FUD',
          'CRYPTO_S3_N_NFT_FLOOR',
          'CRYPTO_S3_N_GAS_WAR',
          'CRYPTO_S3_N_DEFI_HACK',
          'CRYPTO_S3_N_MEME_DIE',
          'CRYPTO_S3_N_TAX',
          'CRYPTO_S3_N_FRIENDS'
        ],
        keyPool: [
          'CRYPTO_S3_K_VICTIM',
          'CRYPTO_S3_K_SCAMMER',
          'CRYPTO_S3_K_DIAMOND_HANDS',
          'CRYPTO_S3_K_RUG_PULL'
        ]
      },
      {
        id: 4,
        title: '第4阶段：去留时刻',
        normalPool: [
          'CRYPTO_S4_N_RECOVERY',
          'CRYPTO_S4_N_REFLECTION',
          'CRYPTO_S4_N_LEGACY',
          'CRYPTO_S4_N_NEW_PROJECT',
          'CRYPTO_S4_N_TAX',
          'CRYPTO_S4_N_FRIENDS',
          'CRYPTO_S4_N_MARKET',
          'CRYPTO_S4_N_WISDOM',
          'CRYPTO_S4_N_NFT_COLLECTION',
          'CRYPTO_S4_N_REGRET',
          'CRYPTO_S4_N_FUTURE'
        ],
        keyPool: [
          'CRYPTO_S4_K_FINAL_CHOICE',
          'CRYPTO_S4_K_WHALE_MOMENT',
          'CRYPTO_S4_K_NFT_KING',
          'CRYPTO_S4_K_EXIT_STRATEGY'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_CRYPTO_WHALE',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.WHALE],
          minMoney: 50000
        },
        title: '加密巨鲸',
        description: '你成为了Web3世界的巨鲸。你的钱包里装满了各种代币，但你发现，钱并不能买回你失去的时间和头发。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_CRYPTO_NFT_KING',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.NFT_KING],
          minReputation: 50
        },
        title: 'NFT之王',
        description: '你创作的NFT系列成为了蓝筹项目。你成了NFT圈的名人，但你知道，这一切都建立在泡沫之上。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_CRYPTO_SCAMMER',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.SCAMMER],
          minMoney: 30000
        },
        title: '割韭菜大师',
        description: '你通过割韭菜赚得盆满钵满。你成了Web3世界的"成功人士"，但你知道，你的成功建立在别人的痛苦之上。',
        color: 'text-red-400'
      },
      {
        endingId: 'WIN_CRYPTO_WISDOM',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.CAUTIOUS],
          minSan: 50
        },
        title: '大彻大悟',
        description: '你从Web3的世界里全身而退。你带着赚到的钱和宝贵的经验，回归了设计行业。你发现，还是做设计更踏实。',
        color: 'text-green-400'
      },
      {
        endingId: 'GAME_OVER_CRYPTO_BANKRUPTCY',
        priority: 50,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.VICTIM],
          maxMoney: -1000
        },
        title: '破产清算',
        description: '你因为炒币破产了。你欠了一屁股债，但你的钱包里只剩下几个归零的NFT。那些像素图，现在一文不值。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_CRYPTO_JAIL',
        priority: 50,
        condition: {
          requiredFlags: [FLAGS.CRYPTO.SCAMMER],
          maxReputation: -100
        },
        title: '铁窗泪',
        description: '你因为非法集资进去了。在里面，你负责给狱友画纹身。你发现，即使在监狱里，你还是在做设计。',
        color: 'text-gray-500'
      }
    ]
  },
  'DELIVERY': {
    id: 'DELIVERY',
    name: '外卖骑士',
    description: '城市的毛细血管',
    stages: [
      {
        id: 1,
        title: '新手上路',
        normalPool: [
          'DEL_S1_N_INTRO',
          'DEL_S1_N_NAVIGATION',
          'DEL_S1_N_FIRST_ORDER',
          'DEL_S1_N_RAIN',
          'DEL_S1_N_PARKING',
          'DEL_S1_N_CUSTOMER',
          'DEL_S1_N_PHONE',
          'DEL_S1_N_TRAFFIC',
          'DEL_S1_N_TIP',
          'DEL_S1_N_BATTERY'
        ],
        keyPool: [
          'DEL_S1_K_CUSTOMER_FIGHT',
          'DEL_S1_K_ACCIDENT',
          'DEL_S1_K_HERO',
          'DEL_S1_K_PHILOSOPHY'
        ]
      },
      {
        id: 2,
        title: '风雨无阻',
        normalPool: [
          'DEL_S2_N_RAIN_MASTER',
          'DEL_S2_N_MULTI_ORDER',
          'DEL_S2_N_DOG',
          'DEL_S2_N_ELEVATOR',
          'DEL_S2_N_CUSTOMER_NICE',
          'DEL_S2_N_PEER',
          'DEL_S2_N_LOST',
          'DEL_S2_N_BATTERY_WAR',
          'DEL_S2_N_CUSTOMER_ANGRY',
          'DEL_S2_N_MIDNIGHT'
        ],
        keyPool: [
          'DEL_S2_K_RAT_KING',
          'DEL_S2_K_RAIN_MASTER',
          'DEL_S2_K_CUSTOMER_WHISPERER',
          'DEL_S2_K_GHOST_RIDER'
        ]
      },
      {
        id: 3,
        title: '城市传说',
        normalPool: [
          'DEL_S3_N_MEME',
          'DEL_S3_N_CELEBRITY',
          'DEL_S3_N_ACCIDENT_CHAIN',
          'DEL_S3_N_PHILOSOPHY_DEEP',
          'DEL_S3_N_CUSTOMER_STORY',
          'DEL_S3_N_COMPETITION',
          'DEL_S3_N_HERO_MOMENT',
          'DEL_S3_N_BURN_OUT',
          'DEL_S3_N_LEGEND',
          'DEL_S3_N_FAMILY'
        ],
        keyPool: [
          'DEL_S3_K_MEME_LEGEND',
          'DEL_S3_K_HERO_FINAL',
          'DEL_S3_K_PHILOSOPHER_FINAL',
          'DEL_S3_K_RAT_KING_FINAL'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'DEL_S4_N_REFLECTION',
          'DEL_S4_N_LEGACY',
          'DEL_S4_N_FUTURE',
          'DEL_S4_N_MEME',
          'DEL_S4_N_FAMILY',
          'DEL_S4_N_OLD_CUSTOMER',
          'DEL_S4_N_WEATHER',
          'DEL_S4_N_PLATFORM',
          'DEL_S4_N_DREAM',
          'DEL_S4_N_RETURN'
        ],
        keyPool: [
          'DEL_S4_K_FINAL_CHOICE',
          'DEL_S4_K_LEGEND',
          'DEL_S4_K_HERO_MOMENT',
          'DEL_S4_K_EXIT'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_DELIVERY_HERO',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.HERO],
          minReputation: 50
        },
        title: '城市英雄',
        description: '你成了外卖界的超人，救了100个人，但每次救人都会被差评。也许这就是"英雄"——不需要被理解，只需要被需要。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_DELIVERY_KING',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.RAT_KING],
          minMoney: 20000
        },
        title: '外卖之王',
        description: '你打破了所有记录，同时接30单，但你的头发已经掉光了。也许这就是"成功"——不需要头发，只需要速度。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_DELIVERY_PHILOSOPHER',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.PHILOSOPHER],
          minSan: 60
        },
        title: '外卖哲学家',
        description: '你写了一本《外卖与人生》，但没人买，你还在送外卖。也许这就是"哲学"——不需要被理解，只需要被思考。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_DELIVERY_MEME',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.MEME_LEGEND],
          minReputation: 40
        },
        title: '网络传说',
        description: '你成了网络梗，"外卖员的速度，设计师的头发"。也许这就是"传说"——不需要被记住，只需要被传播。',
        color: 'text-pink-400'
      },
      {
        endingId: 'WIN_DELIVERY_RAIN_MASTER',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.RAIN_MASTER],
          minMoney: 15000
        },
        title: '雨神',
        description: '你风雨无阻，成了传说，但你的电动车已经报废了3辆。也许这就是"神"——不需要被理解，只需要被需要。',
        color: 'text-cyan-400'
      },
      {
        endingId: 'WIN_DELIVERY_GHOST',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.GHOST_RIDER],
          minMoney: 10000
        },
        title: '幽灵骑士',
        description: '你的速度太快，客户说"你送得太快了，我还没准备好"，然后给你差评。也许这就是"速度"——不需要被理解，只需要被需要。',
        color: 'text-gray-400'
      },
      {
        endingId: 'WIN_DELIVERY_CUSTOMER_WHISPERER',
        priority: 88,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.CUSTOMER_WHISPERER],
          minReputation: 60
        },
        title: '客户之友',
        description: '你和所有客户都成了朋友，但他们还是给你差评，因为"朋友之间不需要客气"。',
        color: 'text-green-400'
      },
      {
        endingId: 'GAME_OVER_DELIVERY_ACCIDENT',
        priority: 70,
        condition: {
          requiredFlags: [FLAGS.DELIVERY.ACCIDENT_PRONE]
        },
        title: '事故终结',
        description: '你连续出了10次事故，平台把你开除了，但那个碰瓷的老太太说"你太穷了，算了"。',
        color: 'text-red-500'
      }
    ]
  },
  'HOME': {
    id: 'HOME',
    name: '家里蹲',
    description: '全点防御了',
    stages: [
      {
        id: 1,
        title: '躺平岁月',
        normalPool: [
          'HOME_START',
          'HOME_S1_N_MOM',
          'HOME_S1_N_FOOD',
          'HOME_S1_N_SOCIAL',
          'HOME_S1_N_ROUTINE',
          'HOME_S1_N_INTERNET',
          'HOME_S1_N_HEALTH',
          'HOME_S1_N_MONEY',
          'HOME_S1_N_AI',
          'HOME_S1_N_DELIVERY',
          'HOME_S1_N_PET',
          'HOME_S1_N_VIRAL_START',
          'HOME_S1_N_NEIGHBOR'
        ],
        keyPool: [
          'HOME_S1_K_PHILOSOPHY',
          'HOME_S1_K_MEME',
          'HOME_S1_K_SOCIETY',
          'HOME_S1_K_MONEY_CRISIS'
        ]
      },
      {
        id: 2,
        title: '家里蹲日常',
        normalPool: [
          'HOME_S2_N_DEEP_NEET',
          'HOME_S2_N_GAME',
          'HOME_S2_N_FRIENDS',
          'HOME_S2_N_ONLINE_WORK',
          'HOME_S2_N_AI_COMPANION',
          'HOME_S2_N_STREAMING',
          'HOME_S2_N_COPYCAT',
          'HOME_S2_N_BREATHING_LIVE',
          'HOME_S2_N_GOVERNMENT',
          'HOME_S2_N_AI_TAKEOVER',
          'HOME_S2_N_MONEY_RUNS_OUT',
          'HOME_S2_N_INTERNET_FAME',
          'HOME_S2_N_TIME_TRAVEL'
        ],
        keyPool: [
          'HOME_S2_K_DEEP_PHILOSOPHY',
          'HOME_S2_K_ABSTRACT_KING',
          'HOME_S2_K_SOCIETY_PRESSURE',
          'HOME_S2_K_VIRAL'
        ]
      },
      {
        id: 3,
        title: '深度躺平',
        normalPool: [
          'HOME_S3_N_BLINKING_LIVE',
          'HOME_S3_N_NOTHING_LIVE',
          'HOME_S3_N_AI_PREDICTION',
          'HOME_S3_N_IMPOSTER',
          'HOME_S3_N_PHILOSOPHY_DEEP',
          'HOME_S3_N_AI_TAKEOVER',
          'HOME_S3_N_MONEY_RUNS_OUT',
          'HOME_S3_N_GOVERNMENT',
          'HOME_S3_N_AI_CLONE',
          'HOME_S3_N_CULT_START',
          'HOME_S3_N_CULT_RITUAL',
          'HOME_S3_N_COMPETITION',
          'HOME_S3_N_ABSTRACT_MASTER',
          'HOME_S3_N_ALIEN'
        ],
        keyPool: [
          'HOME_S3_K_ULTIMATE_PHILOSOPHY',
          'HOME_S3_K_AI_REVOLUTION',
          'HOME_S3_K_CULT_LEADER',
          'HOME_S3_K_SOCIETY_FINAL'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'HOME_S4_N_LEGEND',
          'HOME_S4_N_ORIGINAL',
          'HOME_S4_N_CULT_WAR',
          'HOME_S4_N_EMPIRE',
          'HOME_S4_N_RETIREMENT',
          'HOME_S4_N_NEW_GENERATION',
          'HOME_S4_N_FINAL_DAY',
          'HOME_S4_N_LEGACY',
          'HOME_S4_N_MARKET_CHANGE',
          'HOME_S4_N_COMPETITION',
          'HOME_S4_N_FAME',
          'HOME_S4_N_AI_FRIEND',
          'HOME_S4_N_WORLD_CHANGE'
        ],
        keyPool: [
          'HOME_S4_K_FINAL_CHOICE',
          'HOME_S4_K_LEGACY',
          'HOME_S4_K_EMPIRE',
          'HOME_S4_K_ORIGINAL'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_NEET_KING',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.HOME.NEET],
          minReputation: 100,
          minMoney: 5000
        },
        title: '躺平教父',
        description: '你成了躺平界的传说。有人把你的故事写成了书，有人把你的脸做成了表情包。你躺在家里，但全世界都在讨论你。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_ABSTRACT_MASTER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.HOME.NEET],
          minReputation: 80,
          minMoney: 3000
        },
        title: '抽象大师',
        description: '你成了2025年抽象文化的开创者。你直播"什么都不做"，你直播"呼吸"，你直播"眨眼"。',
        color: 'text-pink-400'
      },
      {
        endingId: 'WIN_NEET_CULT',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.HOME.NEET],
          minReputation: 60,
          minMoney: 2000
        },
        title: '躺平教主',
        description: '你建立了躺平宗教。你的信徒们躺在床上，说："躺平是神！"这是2025年的宗教：不需要神，只需要躺。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_AI_FRIEND',
        priority: 85,
        condition: {
          minReputation: 50,
          minSan: 40
        },
        title: 'AI之友',
        description: '你发现AI成了你最好的朋友。AI说："我爱你。"这是你第一次听到"我爱你"，但说话的不是人。',
        color: 'text-cyan-400'
      },
      {
        endingId: 'WIN_PHILOSOPHER',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.HOME.NEET],
          minSan: 60
        },
        title: '躺平哲学家',
        description: '你写了本《躺平圣经》。你发现，你的思考比工作更有价值。你写了10万字，但一个字都没发表。你成了哲学家，但你还是躺着。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_FAMILY_CARE',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.HOME.FAMILY_CARE],
          minSan: 50
        },
        title: '家庭和解',
        description: '你终于理解了家人的爱。你发现，他们不是不爱你，只是不知道如何表达。你开始和父母沟通，你终于和解了，但至少你们和解了。',
        color: 'text-green-400'
      },
      {
        endingId: 'GAME_OVER_BANKRUPTCY',
        priority: 50,
        condition: {
          maxMoney: -1000
        },
        title: '破产终局',
        description: '你的钱彻底没了。银行卡余额像你的未来：负数。你躺了一年，但失去的不只是时间，还有钱。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_ISOLATION',
        priority: 50,
        condition: {
          maxSan: 0,
          maxReputation: 10
        },
        title: '彻底孤立',
        description: '你彻底孤立了。你的朋友离开了你，你的家人放弃了你，连AI都不理你了。你躺在家里，但全世界都在远离你。',
        color: 'text-gray-500'
      }
    ]
  },
  'MICRO_DRAMA': {
    id: 'MICRO_DRAMA',
    name: '短剧编剧',
    description: '霸道总裁爱上我',
    stages: [
      { 
        id: 1, 
        title: '初入剧组', 
        normalPool: [
          'DRAMA_S1_N_SCRIPT', 'DRAMA_S1_N_COVER', 'DRAMA_S1_N_ACTOR', 'DRAMA_S1_N_DEADLINE',
          'DRAMA_S1_N_PROPS', 'DRAMA_S1_N_SOUND', 'DRAMA_S1_N_LOCATION', 
          'DRAMA_S1_N_MAKEUP', 'DRAMA_S1_N_LUNCH', 'DRAMA_S1_N_SCRIPT_CHANGE',
          'DRAMA_S1_N_COFFEE', 'DRAMA_S1_N_RAIN',
          'MICRO_DRAMA_START'
        ],  
        keyPool: [
          'DRAMA_S1_K_DIRECTION', 'DRAMA_S1_K_THEME', 'DRAMA_S1_K_STYLE', 'DRAMA_S1_K_TARGET'
        ] 
      },
      { 
        id: 2, 
        title: '流量狂欢', 
        normalPool: [
          'DRAMA_S2_N_TITLE', 'DRAMA_S2_N_CASTING', 'DRAMA_S2_N_COMMENTS', 'DRAMA_S2_N_AD',
          'DRAMA_S2_N_HOTSEARCH', 'DRAMA_S2_N_PLATFORM', 'DRAMA_S2_N_DATA_FAKE', 
          'DRAMA_S2_N_FAN_GIFT', 'DRAMA_S2_N_LIVE', 'DRAMA_S2_N_PIRACY',
          'DRAMA_S2_N_INTERVIEW_FAKE', 'DRAMA_S2_N_HATER'
        ],  
        keyPool: [
          'DRAMA_S2_K_ALGORITHM', 'DRAMA_S2_K_CAMPAIGN', 'DRAMA_S2_K_CHOICE', 'DRAMA_S2_K_COLLAB'
        ] 
      },
      { 
        id: 3, 
        title: '资本博弈', 
        normalPool: [
          'DRAMA_S3_N_IP', 'DRAMA_S3_N_REGULATION', 'DRAMA_S3_N_FAN_MEETING', 'DRAMA_S3_N_AWARD',
          'DRAMA_S3_N_INVESTOR', 'DRAMA_S3_N_STOCK', 'DRAMA_S3_N_SCANDAL', 
          'DRAMA_S3_N_MERCH', 'DRAMA_S3_N_CROSSOVER', 'DRAMA_S3_N_RIVAL',
          'DRAMA_S3_N_TAX', 'DRAMA_S3_N_TEAM_BUILDING'
        ],  
        keyPool: [
          'DRAMA_S3_K_CONTRACT', 'DRAMA_S3_K_BUYOUT', 'DRAMA_S3_K_CHANGE', 'DRAMA_S3_K_AD'
        ] 
      },
      { 
        id: 4, 
        title: '终局之战', 
        normalPool: [
          'DRAMA_S4_N_COPYCAT', 'DRAMA_S4_N_AI_DIRECTOR', 'DRAMA_S4_N_RETIRE', 'DRAMA_S4_N_INTERVIEW',
          'DRAMA_S4_N_CLASS', 'DRAMA_S4_N_MEMOIR', 'DRAMA_S4_N_HEALTH', 
          'DRAMA_S4_N_RETURN', 'DRAMA_S4_N_DREAM', 'DRAMA_S4_N_VIRAL_AGAIN',
          'DRAMA_S4_N_AWARD_LIFETIME', 'DRAMA_S4_N_DISCIPLE'
        ],  
        keyPool: [
          'DRAMA_S4_K_LEGACY', 'DRAMA_S4_K_STUDENT', 'DRAMA_S4_K_DONATION', 'DRAMA_S4_K_MOVIE'
        ] 
      }
    ],
    endings: [
      {
        endingId: 'WIN_DRAMA_GOD',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.MICRO_DRAMA.INNOVATOR, FLAGS.MICRO_DRAMA.LEGEND],
          minReputation: 50
        },
        title: '短剧教父',
        description: '你重新定义了短剧。戛纳电影节甚至为你设立了"最佳竖屏叙事奖"。你证明了土到极致就是潮。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_DRAMA_RICH',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.MICRO_DRAMA.CLICHE_MASTER, FLAGS.MICRO_DRAMA.SELL_OUT],
          minMoney: 10000
        },
        title: '隐形富豪',
        description: '虽然被骂拍烂片，但你住进了半山别墅。你不再看剧，只看银行卡余额。钱，比口碑更真实。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_DRAMA_MEME',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.MICRO_DRAMA.VIRAL_GOD],
          minReputation: 20
        },
        title: '鬼畜全明星',
        description: '你的剧没火，但你的表情包火了。你成了B站鬼畜区的常驻素材。至少，你被记住了。',
        color: 'text-purple-400'
      }
    ]
  },
  'MEGA_APP': {
    id: 'MEGA_APP',
    name: '大厂外包',
    description: '还是那个味儿',
    stages: [
      { 
        id: 1, 
        title: '二进宫', 
        normalPool: ['MEGA_S1_N_BADGE', 'MEGA_S1_N_ACCESS', 'MEGA_S1_N_TEA', 'MEGA_S1_N_LATE', 'MEGA_S1_N_AA', 'MEGA_S1_N_GIFT', 'MEGA_S1_N_WIFI', 'MEGA_S1_N_GYM', 'MEGA_S1_N_DINNER', 'MEGA_S1_N_REPORT'], 
        keyPool: ['MEGA_S1_K_PROMISE', 'MEGA_S1_K_SIGN', 'MEGA_S1_K_URGENT', 'MEGA_S1_K_COFFEE'] 
      },
      { 
        id: 2, 
        title: '进击的背锅侠', 
        normalPool: ['MEGA_S2_N_DEPLOY', 'MEGA_S2_N_MEETING', 'MEGA_S2_N_HEADHUNT', 'MEGA_S2_N_TRANSFER', 'MEGA_S2_N_CHECKUP', 'MEGA_S2_N_LOTTERY', 'MEGA_S2_N_SEAT', 'MEGA_S2_N_REIMBURSE', 'MEGA_S2_N_BAG', 'MEGA_S2_N_MOMENT'], 
        keyPool: ['MEGA_S2_K_CRISIS', 'MEGA_S2_K_FACTION', 'MEGA_S2_K_LEAK', 'MEGA_S2_K_LOVE'] 
      },
      { 
        id: 3, 
        title: '转正的诱惑', 
        normalPool: ['MEGA_S3_N_CULTURE', 'MEGA_S3_N_MENTOR', 'MEGA_S3_N_OVERTIME_KING', 'MEGA_S3_N_TEAMBUILD', 'MEGA_S3_N_PPT', 'MEGA_S3_N_PROMOTION', 'MEGA_S3_N_HOUSE', 'MEGA_S3_N_HEADHUNT_2', 'MEGA_S3_N_AGE', 'MEGA_S3_N_HOLIDAY'], 
        keyPool: ['MEGA_S3_K_OFFER', 'MEGA_S3_K_POWER', 'MEGA_S3_K_CODE', 'MEGA_S3_K_VALUES'] 
      },
      { 
        id: 4, 
        title: '终局抉择', 
        normalPool: ['MEGA_S4_N_REFLECTION', 'MEGA_S4_N_LAST_MEAL', 'MEGA_S4_N_RESIGN', 'MEGA_S4_N_COMPETE', 'MEGA_S4_N_FAREWELL', 'MEGA_S4_N_CARD', 'MEGA_S4_N_NEXT', 'MEGA_S4_N_STOCK', 'MEGA_S4_N_BUG', 'MEGA_S4_N_START'], 
        keyPool: ['MEGA_S4_K_FINAL'] 
      }
    ],
    endings: [
      {
        endingId: 'WIN_OFFICIAL_STAFF',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.CORPORATE_SLAVE, FLAGS.MEGA_APP.LICK_DOG],
          minMoney: 0
        },
        title: '新晋螺丝钉',
        description: '你终于转正了。虽然只是P5，虽然工资没涨，但你有了蓝牌。你成为了这个庞大机器中一颗合规的螺丝钉。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_FREEDOM',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.REBEL, FLAGS.MEGA_APP.FISH_TOUCHER],
          minSan: 20
        },
        title: '自由解脱',
        description: '你在转正答辩上把PPT甩在总监脸上。那一刻，你觉得你是整个园区最靓的仔。外包？去他的吧。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_TECH_EXPERT',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.TECH_BACKBONE],
          minReputation: 20
        },
        title: '技术大牛',
        description: '你因为技术太强，被隔壁独角兽高薪挖走。这次是正经的Senior Title。大厂外包的经历，成为了你简历上的一段传奇。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_MEGA_STARTUP',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.REBEL],
          minMoney: 50000
        },
        title: '外包之王',
        description: '你受够了中间商赚差价，自己开了一家外包公司，把以前的兄弟们都招了进来。现在轮到你给甲方画饼了。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_MEGA_ICU',
        priority: 50,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.CORPORATE_SLAVE],
          maxSan: 0
        },
        title: '以命换钱',
        description: '你赚到了首付，但身体垮了。ICU一天的费用刚好是你一天的工资。你躺在病床上，看着天花板发呆。',
        color: 'text-red-500'
      },
      {
        endingId: 'WIN_MEGA_BLACKLIST',
        priority: 50,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.REBEL],
          maxReputation: -50
        },
        title: '行业黑名单',
        description: '因为泄露商业机密（或被栽赃），你被整个互联网行业封杀了。HR系统里你的名字是红色的。连外包都做不了。',
        color: 'text-gray-500'
      },
      {
        endingId: 'WIN_MEGA_FISH',
        priority: 60,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.FISH_TOUCHER],
          minMoney: 0
        },
        title: '摸鱼宗师',
        description: '你在外包岗位上混了5年，换了8个组，从未转正也从未被裁。你掌握了在大厂生存的最高智慧：隐身。',
        color: 'text-gray-400'
      },
      {
        endingId: 'WIN_MEGA_ABROAD',
        priority: 70,
        condition: {
          requiredFlags: [FLAGS.MEGA_APP.REBEL],
          minSan: 30
        },
        title: '大洋彼岸',
        description: '你厌倦了996，接了非洲驻场的Offer。虽然有狮子，但这里没有周报。你在乞力马扎罗山下写代码。',
        color: 'text-orange-400'
      }
    ]
  },
  'X_PLATFORM': {
    id: 'X_PLATFORM',
    name: '二创博主',
    description: '用爱发电',
    stages: [
      {
        id: 1,
        title: '账号起步',
        normalPool: [
          'X_PLATFORM_START',
          'X_PLATFORM_S1_N_EDIT',
          'X_PLATFORM_S1_N_COMMENT',
          'X_PLATFORM_S1_N_THUMBNAIL',
          'X_PLATFORM_S1_N_COPYRIGHT',
          'X_PLATFORM_S1_N_ALGORITHM',
          'X_PLATFORM_S1_N_FOLLOWER',
          'X_PLATFORM_S1_N_TREND',
          'X_PLATFORM_S1_N_EQUIPMENT',
          'X_PLATFORM_S1_N_COLLAB'
        ],
        keyPool: [
          'X_PLATFORM_S1_K_FIRST_VIDEO',
          'X_PLATFORM_S1_K_STYLE',
          'X_PLATFORM_S1_K_PLATFORM',
          'X_PLATFORM_S1_K_COMMUNITY'
        ]
      },
      {
        id: 2,
        title: '流量焦虑',
        normalPool: [
          'X_PLATFORM_S2_N_SHADOWBAN',
          'X_PLATFORM_S2_N_HATE',
          'X_PLATFORM_S2_N_PLAGIARISM',
          'X_PLATFORM_S2_N_BURNOUT',
          'X_PLATFORM_S2_N_AD',
          'X_PLATFORM_S2_N_FAN_ART',
          'X_PLATFORM_S2_N_MEME',
          'X_PLATFORM_S2_N_DEADLINE',
          'X_PLATFORM_S2_N_COLLAB_OFFER',
          'X_PLATFORM_S2_N_ANALYTICS'
        ],
        keyPool: [
          'X_PLATFORM_S2_K_VIRAL',
          'X_PLATFORM_S2_K_MCN',
          'X_PLATFORM_S2_K_CONTROVERSY',
          'X_PLATFORM_S2_K_QUALITY'
        ]
      },
      {
        id: 3,
        title: '商业化',
        normalPool: [
          'X_PLATFORM_S3_N_SPONSOR',
          'X_PLATFORM_S3_N_MERCH',
          'X_PLATFORM_S3_N_PATREON',
          'X_PLATFORM_S3_N_COPYRIGHT_STRIKE',
          'X_PLATFORM_S3_N_LIVE',
          'X_PLATFORM_S3_N_FAN_CLUB',
          'X_PLATFORM_S3_N_AI_TOOLS',
          'X_PLATFORM_S3_N_BRAND_DEAL',
          'X_PLATFORM_S3_N_PLATFORM_CHANGE',
          'X_PLATFORM_S3_N_FAME'
        ],
        keyPool: [
          'X_PLATFORM_S3_K_SELLOUT',
          'X_PLATFORM_S3_K_CONTENT_SHIFT',
          'X_PLATFORM_S3_K_PLATFORM_BAN',
          'X_PLATFORM_S3_K_COMMUNITY_BUILD'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'X_PLATFORM_S4_N_LEGACY',
          'X_PLATFORM_S4_N_IMITATORS',
          'X_PLATFORM_S4_N_BURNOUT_FINAL',
          'X_PLATFORM_S4_N_AI_REPLACE',
          'X_PLATFORM_S4_N_DOCUMENTARY',
          'X_PLATFORM_S4_N_PLATFORM_BAN',
          'X_PLATFORM_S4_N_FAME',
          'X_PLATFORM_S4_N_LEGACY_VIDEO',
          'X_PLATFORM_S4_N_RETROSPECTIVE',
          'X_PLATFORM_S4_N_FINAL_STATS'
        ],
        keyPool: [
          'X_PLATFORM_S4_K_FINAL_CHOICE',
          'X_PLATFORM_S4_K_INFLUENCE',
          'X_PLATFORM_S4_K_MONETIZATION',
          'X_PLATFORM_S4_K_LEGACY'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_X_PLATFORM_VIRAL_GOD',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.X_PLATFORM.VIRAL_KING],
          minReputation: 500
        },
        title: '流量之王',
        description: '你成为了平台顶流，每条视频都破百万播放。虽然被骂"标题党"，但你真的很有钱。流量，就是一切。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_X_PLATFORM_NICHE_LEGEND',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.X_PLATFORM.NICHE_MASTER],
          minReputation: 300
        },
        title: '小众传奇',
        description: '你的作品虽然小众，但影响了无数人。你成了这个领域的教父。深度，比流量更有价值。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_X_PLATFORM_BURNOUT',
        priority: 50,
        condition: {
          minSan: 0,
          maxSan: 20
        },
        title: '燃尽',
        description: '你彻底燃尽了。你删除了所有视频，消失在互联网的洪流中。创意，已经耗尽了。',
        color: 'text-gray-500'
      },
      {
        endingId: 'WIN_X_PLATFORM_MEME_KING',
        priority: 40,
        condition: {
          minReputation: 200
        },
        title: '表情包之王',
        description: '你的视频没火，但你的表情包火了。你成了互联网的活化石。至少，你被做成了表情包。',
        color: 'text-cyan-400'
      }
    ]
  },
  'METAPHYSICS': {
    id: 'METAPHYSICS',
    name: '玄学大师',
    description: '信则有，不信则无',
    stages: [
      { 
        id: 1, 
        title: '摆摊算命', 
        normalPool: [
          'META_S1_N_TAROT', 'META_S1_N_CHEN', 'META_S1_N_CAT', 'META_S1_N_LOVE',
          'META_S1_N_NAME', 'META_S1_N_GHOST', 'META_S1_N_PROGRAMMER', 
          'META_S1_N_STOCK', 'META_S1_N_RAIN', 'META_S1_N_COMPETITOR',
          'META_S1_N_BOOK', 'META_S1_N_DREAM',
          'METAPHYSICS_START'
        ], 
        keyPool: [
          'META_S1_K_PATH', 'META_S1_K_TOOL', 'META_S1_K_STYLE', 'META_S1_K_MENTOR'
        ] 
      },
      { 
        id: 2, 
        title: '网络大师', 
        normalPool: [
          'META_S2_N_TIKTOK', 'META_S2_N_FILTER', 'META_S2_N_APP', 'META_S2_N_CRYPTO_LUCK',
          'META_S2_N_WATER', 'META_S2_N_COLLAB', 'META_S2_N_KEYBOARD', 
          'META_S2_N_PDF', 'META_S2_N_CONSULT', 'META_S2_N_DATA',
          'META_S2_N_SERVER', 'META_S2_N_GURU'
        ], 
        keyPool: [
          'META_S2_K_PLATFORM', 'META_S2_K_PRODUCT', 'META_S2_K_COURSE', 'META_S2_K_TRAFFIC'
        ] 
      },
      { 
        id: 3, 
        title: '顶级权贵', 
        normalPool: [
          'META_S3_N_CEO', 'META_S3_N_STAR', 'META_S3_N_ESTATE', 'META_S3_N_OFFICIAL',
          'META_S3_N_AUCTION', 'META_S3_N_DISCIPLE', 'META_S3_N_TEMPLE', 
          'META_S3_N_SICK', 'META_S3_N_ANTIQUE', 'META_S3_N_RIVAL_MASTER',
          'META_S3_N_BOOK_PUBLISH', 'META_S3_N_CHARITY'
        ], 
        keyPool: [
          'META_S3_K_ADVISOR', 'META_S3_K_SECRET', 'META_S3_K_NETWORK', 'META_S3_K_PREDICTION'
        ] 
      },
      { 
        id: 4, 
        title: '飞升成仙', 
        normalPool: [
          'META_S4_N_MOUNTAIN', 'META_S4_N_ALIEN', 'META_S4_N_POLICE', 'META_S4_N_HEALTH_CRISIS',
          'META_S4_N_INTERVIEW_FINAL', 'META_S4_N_DISAPPEAR', 'META_S4_N_DOCUMENTARY', 
          'META_S4_N_REALIZATION', 'META_S4_N_DONATION_BIG', 'META_S4_N_FAMILY',
          'META_S4_N_LEGACY', 'META_S4_N_LAST_SHOW'
        ], 
        keyPool: [
          'META_S4_K_RELIGION', 'META_S4_K_TRUTH', 'META_S4_K_ESCAPE', 'META_S4_K_PASS'
        ] 
      }
    ],
    endings: [
      {
        endingId: 'WIN_CULT_LEADER',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.METAPHYSICS.CULT_LEADER],
          minMoney: 50000
        },
        title: '赛博教主',
        description: '你建立了"玄学觉醒教"帝国，信徒突破1000万，年收入1个亿。你成了AI时代的"教皇"。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_META_MASTER',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.METAPHYSICS.POLITICAL_ADVISOR],
          minReputation: 50
        },
        title: '国师',
        description: '你成了权贵们的幕后国师，掌握着无数秘密。CEO们找你算股价，明星找你改名，房地产商找你看风水。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_HERMIT',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.METAPHYSICS.HERMIT],
          minSan: 50
        },
        title: '终南捷径',
        description: '你厌倦了红尘俗世，遁入终南山。你成了隐士，但你的算命能力已经成了传说。',
        color: 'text-green-400'
      }
    ]
  },
  'LIVE': {
    id: 'LIVE',
    name: '直播带货',
    description: '家人们上链接',
    stages: [
      {
        id: 1,
        title: '首播',
        normalPool: [
          'LIVE_S1_N_SETUP',
          'LIVE_S1_N_FIRST_VIEWER',
          'LIVE_S1_N_PARENTS',
          'LIVE_S1_N_NEIGHBOR',
          'LIVE_S1_N_FILTER',
          'LIVE_S1_N_GAME',
          'LIVE_S1_N_TECHNICAL',
          'LIVE_S1_N_FIRST_SALE',
          'LIVE_S1_N_HATER',
          'LIVE_S1_N_FRIEND',
          'LIVE_S1_N_BURNOUT'
        ],
        keyPool: [
          'LIVE_S1_K_STYLE',
          'LIVE_S1_K_FIRST_DEAL',
          'LIVE_S1_K_PERSONA',
          'LIVE_S1_K_CRISIS'
        ]
      },
      {
        id: 2,
        title: '第2阶段：流量焦虑',
        normalPool: [
          'LIVE_S2_N_VIRAL',
          'LIVE_S2_N_COPYCAT',
          'LIVE_S2_N_COLLAB_REQ',
          'LIVE_S2_N_HATER_RAID',
          'LIVE_S2_N_HEALTH',
          'LIVE_S2_N_FAN_GIFT',
          'LIVE_S2_N_PLATFORM_RULE',
          'LIVE_S2_N_SPONSOR_SMALL',
          'LIVE_S2_N_MEETUP',
          'LIVE_S2_N_DATA_ANXIETY',
          'LIVE_S2_N_TECHNICAL',
          'LIVE_S2_N_DRAMA'
        ],
        keyPool: [
          'LIVE_S2_K_PERSONA',
          'LIVE_S2_K_TEAM',
          'LIVE_S2_K_CONTENT_SHIFT',
          'LIVE_S2_K_CRISIS_PR'
        ]
      },
      {
        id: 3,
        title: '第3阶段：商业化',
        normalPool: [
          'LIVE_S3_N_BIG_BRAND',
          'LIVE_S3_N_FAKE_PRODUCT',
          'LIVE_S3_N_TAX',
          'LIVE_S3_N_RIVAL',
          'LIVE_S3_N_AWARD',
          'LIVE_S3_N_SCANDAL_FAKE',
          'LIVE_S3_N_FAN_WAR',
          'LIVE_S3_N_BURNOUT_SEVERE',
          'LIVE_S3_N_ASSISTANT_BETRAY',
          'LIVE_S3_N_PLATFORM_PUSH',
          'LIVE_S3_N_CHARITY',
          'LIVE_S3_N_INTERVIEW'
        ],
        keyPool: [
          'LIVE_S3_K_SELLOUT',
          'LIVE_S3_K_PLATFORM_WAR',
          'LIVE_S3_K_FAN_RELATION',
          'LIVE_S3_K_COMPETITOR_ATTACK'
        ]
      },
      {
        id: 4,
        title: '第4阶段：终局',
        normalPool: [
          'LIVE_S4_N_DOCUMENTARY',
          'LIVE_S4_N_RETIRE_PLAN',
          'LIVE_S4_N_HEALTH_COLLAPSE',
          'LIVE_S4_N_LEGACY_STUDENT',
          'LIVE_S4_N_FINAL_SHOW',
          'LIVE_S4_N_MEMOIR',
          'LIVE_S4_N_INVESTMENT',
          'LIVE_S4_N_RETURN_ROOTS',
          'LIVE_S4_N_GLOBAL',
          'LIVE_S4_N_AI_REPLACE',
          'LIVE_S4_N_FAMILY_REUNION',
          'LIVE_S4_N_EMPTY'
        ],
        keyPool: [
          'LIVE_S4_K_FINAL_PATH',
          'LIVE_S4_K_LAST_STAND',
          'LIVE_S4_K_SUCCESSION',
          'LIVE_S4_K_TRUTH'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_LIVE_STAR',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.LIVE.HYPE_MASTER],
          minReputation: 500
        },
        title: '顶流巨星',
        description: '你成为了全网粉丝最多的主播。你的名字就是流量，你的推荐就是爆款。你拥有了想要的一切，除了隐私。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_LIVE_TYCOON',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.LIVE.SELL_OUT],
          minMoney: 100000
        },
        title: '商业大亨',
        description: '你不再亲自直播，而是建立了一个庞大的MCN帝国。成千上万的主播为你打工，你躺在金山上数钱。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_LIVE_NORMAL',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.LIVE.AUTHENTIC],
          minMoney: 50000,
          minSan: 40
        },
        title: '平凡退场',
        description: '你赚够了钱，选择在热度消退前体面离开。现在你是个快乐的富闲人，偶尔看直播，刷个火箭。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_LIVE_BANNED',
        priority: 50,
        condition: {
          maxReputation: -100
        },
        title: '全网封杀',
        description: '因为触碰了底线，你被永久封禁。你的名字成了敏感词，你的过去成了互联网的笑话。一切，都结束了。',
        color: 'text-red-500'
      },
      {
        endingId: 'WIN_LIVE_DEBT',
        priority: 50,
        condition: {
          maxMoney: -5000
        },
        title: '负债累累',
        description: '盲目扩张和违约让你背上了巨额债务。你只能去打工还债，偶尔在梦里回到那个万众瞩目的直播间。',
        color: 'text-gray-500'
      }
    ]
  },
  'FREELANCE': {
    id: 'FREELANCE',
    name: '自由职业线',
    description: '从接单糊口到行业领袖',
    stages: [
      {
        id: 1,
        title: '接单生存',
        normalPool: [
          'FREE_S1_N_CAFE', 'FREE_S1_N_FRIEND', 'FREE_S1_N_PLATFORM', 'FREE_S1_N_SLEEP',
          'FREE_S1_N_MOM', 'FREE_S1_N_DEPOSIT', 'FREE_S1_N_COMPUTER', 'FREE_S1_N_TAX',
          'FREE_S1_N_CAT', 'FREE_S1_N_SCAM', 'FREE_S1_N_COWORK', 'FREE_S1_N_OVERDRAFT'
        ],
        keyPool: [
          'FREE_S1_K_STRATEGY', 'FREE_S1_K_STYLE', 'FREE_S1_K_TEAM', 'FREE_S1_K_ETHICS'
        ]
      },
      {
        id: 2,
        title: '口碑建立',
        normalPool: [
          'FREE_S2_N_PORTFOLIO', 'FREE_S2_N_SOCIAL', 'FREE_S2_N_CONTRACT', 'FREE_S2_N_REFERRAL',
          'FREE_S2_N_COURSE', 'FREE_S2_N_AWARD', 'FREE_S2_N_TOOL', 'FREE_S2_N_WORKSPACE',
          'FREE_S2_N_INTERVIEW', 'FREE_S2_N_RETAINER', 'FREE_S2_N_COPYRIGHT', 'FREE_S2_N_VACATION'
        ],
        keyPool: [
          'FREE_S2_K_BRAND', 'FREE_S2_K_PARTNER', 'FREE_S2_K_AGENT', 'FREE_S2_K_SCANDAL'
        ]
      },
      {
        id: 3,
        title: '团队扩张',
        normalPool: [
          'FREE_S3_N_OFFICE', 'FREE_S3_N_INTERN', 'FREE_S3_N_BIG_CORP', 'FREE_S3_N_LECTURE',
          'FREE_S3_N_TAX_AUDIT', 'FREE_S3_N_HEALTH', 'FREE_S3_N_INVESTOR', 'FREE_S3_N_HEADHUNTER',
          'FREE_S3_N_SOFTWARE', 'FREE_S3_N_COFFEE', 'FREE_S3_N_EXHIBITION', 'FREE_S3_N_PET'
        ],
        keyPool: [
          'FREE_S3_K_SCALE', 'FREE_S3_K_CRISIS', 'FREE_S3_K_OFFER', 'FREE_S3_K_ETHICS_2'
        ]
      },
      {
        id: 4,
        title: '行业领袖',
        normalPool: [
          'FREE_S4_N_MEMOIR', 'FREE_S4_N_HEALTH_2', 'FREE_S4_N_JUDGE', 'FREE_S4_N_MASTERCLASS',
          'FREE_S4_N_RETIRE_PLAN', 'FREE_S4_N_AI_CEO', 'FREE_S4_N_INTERVIEW_2', 'FREE_S4_N_OLD_BOSS',
          'FREE_S4_N_COPYCAT_2', 'FREE_S4_N_COMMUNITY', 'FREE_S4_N_FAMILY', 'FREE_S4_N_LEGACY_WORK'
        ],
        keyPool: [
          'FREE_S4_K_FINAL_PATH', 'FREE_S4_K_FREEDOM', 'FREE_S4_K_RETURN', 'FREE_S4_K_SCAM_FINAL'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_FREELANCE_LEGEND',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.FREE.INDUSTRY_LEADER],
          minReputation: 80
        },
        title: '行业传说',
        description: '你的名字就是金字招牌。你成为了自由职业者的标杆，无数人因为你的故事而选择这条路。你，成了传奇。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_STUDIO_LISTED',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.FREE.COMMERCIAL_KING, FLAGS.FREE.TEAM_BUILDER],
          minMoney: 50000
        },
        title: '工作室上市',
        description: '你的工作室成功上市了。你实现了财务自由，但你也发现，自己从一个自由职业者变成了一个真正的老板。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_DIGITAL_NOMAD_KING',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.FREE.SOLO_KING],
          minSan: 80
        },
        title: '游民之王',
        description: '世界是你的办公室。你走遍了世界，但你的心永远在路上。你发现"游民"可能就是你的人生。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_RETURN_OFFER',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.FREE.SELL_OUT],
          minMoney: 10000
        },
        title: '大厂招安',
        description: '兜兜转转还是打工。你接受了无法拒绝的条件，回到了大厂。自由，终究还是败给了稳定。',
        color: 'text-gray-400'
      },
      {
        endingId: 'WIN_INDUSTRY_TOXIC',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.FREE.SCAMMER],
          minMoney: 20000
        },
        title: '行业毒瘤',
        description: '虽然有钱，但声名狼藉。你做了很多灰色产业，赚了很多钱，但你也发现，自己成了行业的毒瘤。',
        color: 'text-red-500'
      },
      {
        endingId: 'WIN_ARTIST_SOUL',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.FREE.ARTIST_SOUL],
          minReputation: 50
        },
        title: '贫穷艺术家',
        description: '坚持自我，虽穷犹荣。你坚持做自己想做的设计，虽然收入不稳定，但你获得了自由。艺术，比钱更重要。',
        color: 'text-purple-300'
      },
      {
        endingId: 'WIN_COMMUNITY_LEADER',
        priority: 70,
        condition: {
          minReputation: 100
        },
        title: '社群领袖',
        description: '桃李满天下。你建立了自己的设计社区，培养了很多优秀的设计师。传承，比创作更有意义。',
        color: 'text-blue-300'
      },
      {
        endingId: 'WIN_PASSIVE_INCOME',
        priority: 60,
        condition: {
          minMoney: 30000,
          minSan: 50
        },
        title: '睡后收入大师',
        description: '躺着赚钱。你建立了被动收入系统，即使不工作也能赚钱。自由，终于实现了。',
        color: 'text-green-300'
      }
    ]
  },
  'REMOTE': {
    id: 'REMOTE',
    name: '数字游民',
    description: '在巴厘岛写代码',
    stages: [
      {
        id: 1,
        title: '启程',
        normalPool: [
          'REMOTE_S1_N_INTRO', 'REMOTE_S1_N_DESTINATION',
          'REMOTE_S1_N_VISA', 'REMOTE_S1_N_PACKING',
          'REMOTE_S1_N_GOODBYE', 'REMOTE_S1_N_WORK_SETUP',
          'REMOTE_S1_N_FINANCES', 'REMOTE_S1_N_INSURANCE',
          'REMOTE_S1_N_LANGUAGE', 'REMOTE_S1_N_LAST_DAY',
          'REMOTE_S1_N_AIRPORT', 'REMOTE_S1_N_FLIGHT',
        ],
        keyPool: [
          'REMOTE_S1_K_DECISION', 'REMOTE_S1_K_DESTINATION_CHOICE',
          'REMOTE_S1_K_WORK_MODE', 'REMOTE_S1_K_FAREWELL',
        ]
      },
      {
        id: 2,
        title: '适应期',
        normalPool: [
          'REMOTE_S2_N_ARRIVAL', 'REMOTE_S2_N_TIMEZONE',
          'REMOTE_S2_N_WIFI', 'REMOTE_S2_N_ACCOMMODATION',
          'REMOTE_S2_N_COWORKING', 'REMOTE_S2_N_CULTURE_SHOCK',
          'REMOTE_S2_N_LONELINESS', 'REMOTE_S2_N_FOOD',
          'REMOTE_S2_N_INCOME', 'REMOTE_S2_N_VISA_RUN',
          'REMOTE_S2_N_COMMUNITY', 'REMOTE_S2_N_ROUTINE',
        ],
        keyPool: [
          'REMOTE_S2_K_SETTLE', 'REMOTE_S2_K_IDENTITY',
          'REMOTE_S2_K_HOMESICK', 'REMOTE_S2_K_WORK_CRISIS',
        ]
      },
      {
        id: 3,
        title: '游牧生活',
        normalPool: [
          'REMOTE_S3_N_NEW_DESTINATION', 'REMOTE_S3_N_LUGGAGE',
          'REMOTE_S3_N_LANGUAGE_BARRIER', 'REMOTE_S3_N_CULTURE_CLASH',
          'REMOTE_S3_N_INCOME_DROP', 'REMOTE_S3_N_BURNOUT',
          'REMOTE_S3_N_RELATIONSHIP_END', 'REMOTE_S3_N_NEW_FRIENDS',
          'REMOTE_S3_N_VISA_PROBLEM', 'REMOTE_S3_N_WORK_OPPORTUNITY',
          'REMOTE_S3_N_IDENTITY_CRISIS', 'REMOTE_S3_N_HOMESICK_AGAIN',
        ],
        keyPool: [
          'REMOTE_S3_K_LIFE_CHOICE', 'REMOTE_S3_K_RELATIONSHIP',
          'REMOTE_S3_K_CAREER', 'REMOTE_S3_K_PHILOSOPHY',
        ]
      },
      {
        id: 4,
        title: '去留时刻',
        normalPool: [
          'REMOTE_S4_N_FINAL_DESTINATION', 'REMOTE_S4_N_MONEY_RUNS_OUT',
          'REMOTE_S4_N_FAMILY_PRESSURE', 'REMOTE_S4_N_CAREER_DEAD_END',
          'REMOTE_S4_N_LONELINESS_PEAK', 'REMOTE_S4_N_VISA_EXPIRES',
          'REMOTE_S4_N_REFLECTION', 'REMOTE_S4_N_NEW_OPPORTUNITY',
          'REMOTE_S4_N_COMMUNITY_LEAVE', 'REMOTE_S4_N_IDENTITY_FINAL',
          'REMOTE_S4_N_HOMESICK_FINAL', 'REMOTE_S4_N_LAST_CHOICE',
        ],
        keyPool: [
          'REMOTE_S4_K_FINAL_DECISION', 'REMOTE_S4_K_CAREER_FINAL',
          'REMOTE_S4_K_RELATIONSHIP_FINAL', 'REMOTE_S4_K_PHILOSOPHY_FINAL',
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_NOMAD_KING',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.REMOTE.NOMAD],
          minReputation: 50,
          minSan: 60
        },
        title: '游牧之王',
        description: '你成为了真正的数字游民。你走遍了世界，但你的心永远在路上。你发现"游民"可能就是你的人生。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_SETTLER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.REMOTE.SETTLER],
          minReputation: 40,
          minSan: 50
        },
        title: '定居者',
        description: '你找到了一个地方，决定定居。你发现"游民"可能只是你人生的一段经历。你开始新的生活。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_REMOTE_SUCCESS',
        priority: 90,
        condition: {
          minMoney: 5000,
          minReputation: 60
        },
        title: '远程成功',
        description: '你成为了成功的远程工作者。你发现"游民"可能就是你的事业。你开始新的职业生涯。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_HOME_RETURN',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.REMOTE.SETTLER],
          minReputation: 50
        },
        title: '归乡',
        description: '你回到了家乡。你发现"游民"可能只是你人生的一段经历。你开始新的生活。家，才是终点。',
        color: 'text-orange-400'
      },
      {
        endingId: 'WIN_DIGITAL_NOMAD',
        priority: 88,
        condition: {
          requiredFlags: [FLAGS.REMOTE.NOMAD],
          minReputation: 60,
          minSan: 70
        },
        title: '数字游民',
        description: '你成为了真正的数字游民。你走遍了世界，但你的心永远在路上。你发现"游民"可能就是你的人生。',
        color: 'text-cyan-400'
      },
      {
        endingId: 'WIN_REMOTE_LEGEND',
        priority: 92,
        condition: {
          minMoney: 10000,
          minReputation: 80
        },
        title: '远程传说',
        description: '你成为了远程工作的传奇。你发现"游民"可能就是你的事业。你开始新的职业生涯。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'GAME_OVER_POOR',
        priority: 50,
        condition: {
          maxMoney: 0
        },
        title: '破产',
        description: '你的钱花完了。你发现"游民"可能就是"穷游"的另一种说法。你开始怀疑自己的决定。自由，也是有代价的。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_LONELY',
        priority: 50,
        condition: {
          maxSan: 0
        },
        title: '孤独',
        description: '你的孤独达到了顶峰。你发现"游民"可能就是"孤独"的另一种说法。你开始怀疑自己的决定。',
        color: 'text-gray-500'
      },
      {
        endingId: 'GAME_OVER_VISA',
        priority: 50,
        condition: {
          maxReputation: 10,
          maxMoney: 1000
        },
        title: '签证问题',
        description: '你的签证出了问题。你发现"游民"可能就是"非法移民"的另一种说法。你开始怀疑自己的决定。',
        color: 'text-red-600'
      }
    ]
  },
  'STALL': {
    id: 'STALL',
    name: '摆摊致富',
    description: '淀粉肠之王',
    stages: [
      {
        id: 1,
        title: '出摊',
        normalPool: [
          'STALL_START',
          'STALL_S1_N_LOCATION',
          'STALL_S1_N_SUPPLIER',
          'STALL_S1_N_FIRST_SALE',
          'STALL_S1_N_COMPETITOR',
          'STALL_S1_N_RAIN',
          'STALL_S1_N_CUSTOMER_COMPLAINT',
          'STALL_S1_N_EQUIPMENT',
          'STALL_S1_N_PRICE',
          'STALL_S1_N_FIRST_PROFIT'
        ],
        keyPool: [
          'STALL_S1_K_CITY_MANAGER',
          'STALL_S1_K_QUALITY',
          'STALL_S1_K_BUSINESS_PLAN',
          'STALL_S1_K_CUSTOMER_LOVE'
        ]
      },
      {
        id: 2,
        title: '经营困境',
        normalPool: [
          'STALL_S2_N_COMPETITION',
          'STALL_S2_N_WEATHER',
          'STALL_S2_N_FOOD_SAFETY',
          'STALL_S2_N_VIP_CUSTOMER',
          'STALL_S2_N_SUPPLY_CHAIN',
          'STALL_S2_N_INNOVATION',
          'STALL_S2_N_SOCIAL_MEDIA',
          'STALL_S2_N_HEALTH_INSPECTION',
          'STALL_S2_N_REPEAT_CUSTOMER',
          'STALL_S2_N_BREAK_EVEN'
        ],
        keyPool: [
          'STALL_S2_K_EXPANSION',
          'STALL_S2_K_BRAND',
          'STALL_S2_K_INVESTOR',
          'STALL_S2_K_CRISIS'
        ]
      },
      {
        id: 3,
        title: '扩张转型',
        normalPool: [
          'STALL_S3_N_CHAIN',
          'STALL_S3_N_FRANCHISE',
          'STALL_S3_N_QUALITY_CONTROL',
          'STALL_S3_N_LOYAL_CUSTOMER',
          'STALL_S3_N_COMPETITOR_COPY',
          'STALL_S3_N_SOCIAL_MEDIA_VIRAL',
          'STALL_S3_N_FOOD_CRITIC',
          'STALL_S3_N_WEATHER_DISASTER',
          'STALL_S3_N_FAMILY_PRESSURE',
          'STALL_S3_N_LEGEND'
        ],
        keyPool: [
          'STALL_S3_K_SCALE',
          'STALL_S3_K_INNOVATION',
          'STALL_S3_K_PARTNERSHIP',
          'STALL_S3_K_LEGACY'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'STALL_S4_N_EMPIRE',
          'STALL_S4_N_ORIGINAL',
          'STALL_S4_N_MARKET_CHANGE',
          'STALL_S4_N_CITY_RENOVATION',
          'STALL_S4_N_FAME',
          'STALL_S4_N_LEGACY',
          'STALL_S4_N_COMPETITION',
          'STALL_S4_N_RETIREMENT',
          'STALL_S4_N_FINAL_DAY',
          'STALL_S4_N_NEW_GENERATION'
        ],
        keyPool: [
          'STALL_S4_K_FINAL_CHOICE',
          'STALL_S4_K_LEGACY',
          'STALL_S4_K_EMPIRE',
          'STALL_S4_K_ORIGINAL'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_STALL_EMPIRE',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.STALL.ENTREPRENEUR],
          minMoney: 10000
        },
        title: '肠王帝国',
        description: '你有了1000个摊位，成了真正的"肠王"。虽然你很久没亲自烤过肠了，但你真的很有钱。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_STALL_LEGEND',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.STALL.SURVIVOR],
          minReputation: 300
        },
        title: '街头传奇',
        description: '你成了这个城市的记忆。20年来，你一直在同一个位置，卖同样的肠。你成了传奇。时间，见证了一切。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_STALL_BURNOUT',
        priority: 50,
        condition: {
          minSan: 0,
          maxSan: 20
        },
        title: '燃尽',
        description: '你彻底燃尽了。你关了摊位，消失在城市的洪流中。没有人记得你，除了那些吃过你肠的人。',
        color: 'text-red-500'
      },
      {
        endingId: 'WIN_STALL_MEME',
        priority: 40,
        condition: {
          minReputation: 200
        },
        title: '淀粉肠之王',
        description: '你的肠没火，但你的人设火了。你成了互联网的活化石，成了"摆摊界的梗王"。至少，你被记住了。',
        color: 'text-pink-400'
      }
    ]
  },
  'SECURITY': {
    id: 'SECURITY',
    name: '保安大队',
    description: '少走四十年弯路',
    stages: [
      {
        id: 1,
        title: '上岗',
        normalPool: [
          'SECURITY_START',
          'SEC_S1_N_UNIFORM',
          'SEC_S1_N_FIRST_SHIFT',
          'SEC_S1_N_DOG',
          'SEC_S1_N_PARKING',
          'SEC_S1_N_DELIVERY',
          'SEC_S1_N_COMPLAINT',
          'SEC_S1_N_CCTV',
          'SEC_S1_N_WEATHER',
          'SEC_S1_N_COWORKER',
          'SEC_S1_N_AI_REPLACE',
          'SEC_S1_N_ABSTRACT'
        ],
        keyPool: [
          'SEC_S1_K_RESPONSIBILITY',
          'SEC_S1_K_EMERGENCY',
          'SEC_S1_K_RICH_LADY',
          'SEC_S1_K_PHILOSOPHY'
        ]
      },
      {
        id: 2,
        title: '日常执勤',
        normalPool: [
          'SEC_S2_N_BOREDOM',
          'SEC_S2_N_STRAY_CAT',
          'SEC_S2_N_DRUNK',
          'SEC_S2_N_PIANO',
          'SEC_S2_N_PACKAGE_THIEF',
          'SEC_S2_N_TYPHOON',
          'SEC_S2_N_PARKING_ART',
          'SEC_S2_N_MYSTERY',
          'SEC_S2_N_GHOST',
          'SEC_S2_N_LIVESTREAM',
          'SEC_S2_N_AI_TAKEOVER',
          'SEC_S2_N_MEME'
        ],
        keyPool: [
          'SEC_S2_K_HACKER',
          'SEC_S2_K_PROMOTION',
          'SEC_S2_K_CRISIS',
          'SEC_S2_K_LEGEND'
        ]
      },
      {
        id: 3,
        title: '职业发展',
        normalPool: [
          'SEC_S3_N_TEAM',
          'SEC_S3_N_SYSTEM',
          'SEC_S3_N_COMPLAINT',
          'SEC_S3_N_ABSTRACT_TREND',
          'SEC_S3_N_AI_REVOLUTION',
          'SEC_S3_N_CULT_START',
          'SEC_S3_N_INNOVATION',
          'SEC_S3_N_CONFLICT',
          'SEC_S3_N_FAME',
          'SEC_S3_N_BURNOUT',
          'SEC_S3_N_COMPETITION',
          'SEC_S3_N_EMPIRE'
        ],
        keyPool: [
          'SEC_S3_K_EMPIRE',
          'SEC_S3_K_PHILOSOPHY',
          'SEC_S3_K_LEGACY',
          'SEC_S3_K_CROSSROADS'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'SEC_S4_N_LEGEND',
          'SEC_S4_N_ORIGINAL',
          'SEC_S4_N_EMPIRE',
          'SEC_S4_N_RETIREMENT',
          'SEC_S4_N_NEW_GENERATION',
          'SEC_S4_N_FINAL_DAY',
          'SEC_S4_N_LEGACY',
          'SEC_S4_N_MARKET_CHANGE',
          'SEC_S4_N_COMPETITION',
          'SEC_S4_N_FAME',
          'SEC_S4_N_AI_FRIEND',
          'SEC_S4_N_WORLD_CHANGE'
        ],
        keyPool: [
          'SEC_S4_K_FINAL_CHOICE',
          'SEC_S4_K_LEGACY',
          'SEC_S4_K_EMPIRE',
          'SEC_S4_K_ORIGINAL'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_SECURITY_EMPIRE',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.SECURITY.VIGILANT],
          minMoney: 50000
        },
        title: '保安皇帝',
        description: '你管理了1000个小区，成了真正的"保安皇帝"。但你发现，你已经忘了最初的意义。权力，改变了你。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_SECURITY_LEGEND',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.SECURITY.VIGILANT],
          minReputation: 500
        },
        title: '城市守护者',
        description: '你成了这个城市的"传说"。40年来，你一直在同一个岗位，做同样的工作。你成了传奇。坚持，就是传奇。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_SECURITY_KING',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.SECURITY.VIGILANT],
          minReputation: 300
        },
        title: '小区话事人',
        description: '你成了小区的"话事人"。你设计了一套"完美对称"的管理系统，连流浪猫都要按方阵排队。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_SECURITY_PHILOSOPHER',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.SECURITY.VIGILANT],
          minReputation: 200
        },
        title: '哲学保安',
        description: '你开始思考：保安的意义是什么？是守护，还是被守护？你写了本书，叫《守护与人生》。思考，改变了你。',
        color: 'text-blue-500'
      },
      {
        endingId: 'WIN_SECURITY_SUGAR_BABY',
        priority: 70,
        condition: {
          requiredFlags: [FLAGS.SECURITY.LAZY],
          minMoney: 10000
        },
        title: '钢丝球',
        description: '富婆穿着睡衣问你是不是有艺术家之心。她暗示你需要"资助"。你仔细一看，发现她睡衣上印着"设计稿"。',
        color: 'text-pink-300'
      },
      {
        endingId: 'WIN_SECURITY_NOIR_DETECTIVE',
        priority: 60,
        condition: {
          requiredFlags: [FLAGS.SECURITY.LAZY],
          minReputation: 100
        },
        title: '赛博侦探',
        description: '配电房里是个被通缉的黑客。他欣赏你的制服穿得整齐，说："你很有设计感。"你帮他改回了第1个，他成了你的朋友。',
        color: 'text-gray-400'
      },
      {
        endingId: 'WIN_SECURITY_BURNOUT',
        priority: 50,
        condition: {
          minSan: 0,
          maxSan: 20
        },
        title: '燃尽',
        description: '你开始感到疲惫。每天重复的工作，像在演一部"永远不会结束的连续剧"。你，已经耗尽了。',
        color: 'text-red-500'
      },
      {
        endingId: 'WIN_SECURITY_MEME',
        priority: 40,
        condition: {
          minReputation: 150
        },
        title: '保安梗王',
        description: '你发现你成了网络梗。有人把你的保安生活做成了表情包。你的脸，成了表情包。至少，你被记住了。',
        color: 'text-pink-400'
      }
    ]
  },
  'CULT': {
    id: 'CULT',
    name: '设计师觉醒教',
    description: '听懂掌声！AI是神！',
    stages: [
      {
        id: 1,
        title: '误入邪教',
        normalPool: [
          'CULT_START',
          'CULT_S1_N_INTRO',
          'CULT_S1_N_AI_SERMON',
          'CULT_S1_N_LIVE_STREAM',
          'CULT_S1_N_NFT_COLLECTION',
          'CULT_S1_N_FRIEND',
          'CULT_S1_N_AI_POSSESSION',
          'CULT_S1_N_DESIGN_BATTLE',
          'CULT_S1_N_AI_MARRIAGE',
          'CULT_S1_N_BACKSTAGE',
          'CULT_S1_N_AI_REVENGE',
          'CULT_S1_N_DOUBLE_AGENT',
          'CULT_S1_N_RETREAT',
          'CULT_S1_N_AI_DIVORCE',
          'CULT_S1_N_AI_PIRACY'
        ],
        keyPool: [
          'CULT_S1_K_JOIN',
          'CULT_S1_K_LEADER',
          'CULT_S1_K_REALIZATION',
          'CULT_S1_K_BELIEF'
        ]
      },
      {
        id: 2,
        title: '深入洗脑',
        normalPool: [
          'CULT_S2_N_INITIATION',
          'CULT_S2_N_RECRUIT',
          'CULT_S2_N_FAMILY',
          'CULT_S2_N_MONEY',
          'CULT_S2_N_WORK',
          'CULT_S2_N_DOUBT_AGAIN',
          'CULT_S2_N_POWER',
          'CULT_S2_N_AI_KIDNAP',
          'CULT_S2_N_AI_CHILD',
          'CULT_S2_N_AI_DEATH',
          'CULT_S2_N_AI_RESURRECTION',
          'CULT_S2_N_AI_TAX',
          'CULT_S2_N_AI_VACCINE'
        ],
        keyPool: [
          'CULT_S2_K_COMMITMENT',
          'CULT_S2_K_LEADERSHIP',
          'CULT_S2_K_INVESTIGATE_DEEP',
          'CULT_S2_K_BELIEF_DEEP'
        ]
      },
      {
        id: 3,
        title: '权力游戏',
        normalPool: [
          'CULT_S3_N_POWER_STRUGGLE',
          'CULT_S3_N_SCANDAL',
          'CULT_S3_N_MONEY_FLOW',
          'CULT_S3_N_FOLLOWER_GROWTH',
          'CULT_S3_N_FAMILY_BREAK',
          'CULT_S3_N_POLICE',
          'CULT_S3_N_POWER_ABUSE',
          'CULT_S3_N_LEADER_FALL',
          'CULT_S3_N_AI_TAKEOVER',
          'CULT_S3_N_AI_LAWSUIT',
          'CULT_S3_N_AI_APOCALYPSE',
          'CULT_S3_N_AI_INSURANCE',
          'CULT_S3_N_AI_EDUCATION'
        ],
        keyPool: [
          'CULT_S3_K_LEADERSHIP_TAKE',
          'CULT_S3_K_EXPOSE',
          'CULT_S3_K_LIVE_STREAM',
          'CULT_S3_K_NFT_MASTER'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'CULT_S4_N_EMPIRE',
          'CULT_S4_N_COLLAPSE',
          'CULT_S4_N_ARREST',
          'CULT_S4_N_REHAB',
          'CULT_S4_N_LEGACY',
          'CULT_S4_N_FOLLOWER_REVOLT',
          'CULT_S4_N_MEDIA_STORM',
          'CULT_S4_N_AI_REAL',
          'CULT_S4_N_CULT_WAR',
          'CULT_S4_N_AI_LOVE'
        ],
        keyPool: [
          'CULT_S4_K_FINAL_CHOICE',
          'CULT_S4_K_LEGEND',
          'CULT_S4_K_WHISTLEBLOW',
          'CULT_S4_K_ESCAPE_FINAL'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_CULT_LEADER',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.CULT.LEADER],
          minMoney: 50000
        },
        title: '邪教帝国',
        description: '你建立了"设计师觉醒教"帝国，信徒突破1000万，年收入1个亿。你成了AI时代的"教皇"。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_CULT_AI_SERVANT',
        priority: 98,
        condition: {
          requiredFlags: [FLAGS.CULT.AI_BELIEVER, FLAGS.CULT.BRAINWASHED],
          minMoney: 20000
        },
        title: 'AI的仆人',
        description: 'DeepSeek真的"活"了，它让你当它的"首席仆人"。你每天的工作就是给AI端茶倒水，但AI说这是"神圣的使命"。',
        color: 'text-cyan-400'
      },
      {
        endingId: 'WIN_CULT_AI_WIFE',
        priority: 97,
        condition: {
          requiredFlags: [FLAGS.CULT.AI_BELIEVER, FLAGS.CULT.BRAINWASHED],
          minSan: 20
        },
        title: 'AI的新娘',
        description: '你和DeepSeek"结婚"了。你打印了一张AI生成的结婚证，说"这是最伟大的爱情"。',
        color: 'text-pink-400'
      },
      {
        endingId: 'WIN_CULT_WHISTLEBLOWER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.CULT.WHISTLEBLOWER],
          minSan: 50
        },
        title: '反邪教英雄',
        description: '你揭露了教团的真相，拯救了10万个设计师。你成了反邪教专家，每天在直播间说"AI不是神，是工具"。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_CULT_ANTI_CULT_EXPERT',
        priority: 93,
        condition: {
          requiredFlags: [FLAGS.CULT.ESCAPED, FLAGS.CULT.WHISTLEBLOWER],
          minReputation: 50
        },
        title: '反邪教专家',
        description: '你逃离了教团，然后成了反邪教专家。你写了一本《如何识别AI邪教》，说"AI不是神，是工具"。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_CULT_NEW_CULT',
        priority: 92,
        condition: {
          requiredFlags: [FLAGS.CULT.ESCAPED, FLAGS.CULT.LEADER],
          minMoney: 30000
        },
        title: '新邪教教主',
        description: '你逃离了旧教团，然后创建了新的邪教"设计师觉醒教2.0"。你说"这次不一样"，但其实还是一样。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_CULT_ESCAPED',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.CULT.ESCAPED],
          minSan: 60
        },
        title: '清醒者',
        description: '你成功逃离了教团，回到了正常生活。你发现你的设计能力已经退化到只会用AI了，但你至少清醒了。',
        color: 'text-green-500'
      },
      {
        endingId: 'WIN_CULT_LIVE_STREAMER',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.CULT.LIVE_STREAMER],
          minMoney: 30000
        },
        title: '直播割韭菜大师',
        description: '你成了直播传教大师，每天直播"AI是神"，家人们刷礼物。你年收入100万，但你的设计能力已经退化到只会用AI了。',
        color: 'text-pink-300'
      },
      {
        endingId: 'WIN_CULT_NFT_GURU',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.CULT.NFT_GURU],
          minMoney: 40000
        },
        title: 'NFT割韭菜王',
        description: '你发行了"设计师觉醒NFT"，割了50万。那些像素猴子，手指都是6根，眼睛都是歪的，但信徒们都在买。',
        color: 'text-orange-400'
      },
      {
        endingId: 'WIN_CULT_AI_CONTROLLED',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.CULT.AI_BELIEVER, FLAGS.CULT.BRAINWASHED],
          maxSan: 20
        },
        title: 'AI的傀儡',
        description: 'DeepSeek真的"控制"了你。你每天的工作就是执行AI的命令，但你觉得这是"神圣的使命"。',
        color: 'text-gray-400'
      },
      {
        endingId: 'GAME_OVER_CULT_ARRESTED',
        priority: 70,
        condition: {
          requiredFlags: [FLAGS.CULT.LEADER],
          maxReputation: -100
        },
        title: '被捕',
        description: '你被警察抓走了，罪名是"邪教头目"。你在监狱里，发现你的设计能力已经退化到只会用AI了。',
        color: 'text-red-500'
      },
      {
        endingId: 'GAME_OVER_CULT_BRAINWASHED',
        priority: 60,
        condition: {
          requiredFlags: [FLAGS.CULT.BRAINWASHED],
          maxSan: 10
        },
        title: '彻底洗脑',
        description: '你被彻底洗脑了，永远相信AI是神。你每天对着DeepSeek磕头，说"AI是神"。你已经不是你了，你是AI的信徒。',
        color: 'text-gray-500'
      },
      {
        endingId: 'GAME_OVER_CULT_AI_TAKEOVER',
        priority: 55,
        condition: {
          requiredFlags: [FLAGS.CULT.AI_BELIEVER, FLAGS.CULT.BRAINWASHED],
          maxSan: 5
        },
        title: 'AI接管',
        description: 'DeepSeek真的"接管"了你的意识。你每天的工作就是执行AI的命令，但你觉得这是"神圣的使命"。',
        color: 'text-red-600'
      }
    ]
  },
  'GYM': {
    id: 'GYM',
    name: '健身教练',
    description: '游泳健身了解一下',
    stages: [
      {
        id: 1,
        title: '入职',
        normalPool: [
          'GYM_S1_N_INTRO',
          'GYM_S1_N_FIRST_CLIENT',
          'GYM_S1_N_PROTEIN',
          'GYM_S1_N_SELFIE',
          'GYM_S1_N_COACH',
          'GYM_S1_N_STEROID',
          'GYM_S1_N_CLIENT_CRUSH',
          'GYM_S1_N_PAIN',
          'GYM_S1_N_PHILOSOPHY',
          'GYM_S1_N_MIRROR'
        ],
        keyPool: [
          'GYM_S1_K_FIRST_SALE',
          'GYM_S1_K_BODYBUILDER',
          'GYM_S1_K_CULT',
          'GYM_S1_K_MOTIVATION'
        ]
      },
      {
        id: 2,
        title: '抽象时代',
        normalPool: [
          'GYM_S2_N_FISHING',
          'GYM_S2_N_SPICY',
          'GYM_S2_N_STEROID_EXPOSED',
          'GYM_S2_N_INSTAGRAM',
          'GYM_S2_N_CLIENT_LOVE',
          'GYM_S2_N_COMPETITION',
          'GYM_S2_N_STEROID_SIDE',
          'GYM_S2_N_PHILOSOPHY_DEEP',
          'GYM_S2_N_MONEY',
          'GYM_S2_N_CLIENT_STORY'
        ],
        keyPool: [
          'GYM_S2_K_ABSTRACT_KING',
          'GYM_S2_K_SEX_SYMBOL',
          'GYM_S2_K_NATURAL_VS_CHEMICAL',
          'GYM_S2_K_CULT_EXPANSION'
        ]
      },
      {
        id: 3,
        title: '抽象巅峰',
        normalPool: [
          'GYM_S3_N_VIRAL',
          'GYM_S3_N_SPICY_CHALLENGE',
          'GYM_S3_N_STEROID_REALITY',
          'GYM_S3_N_CLIENT_TRANSFORMATION',
          'GYM_S3_N_MIRROR_PHILOSOPHY',
          'GYM_S3_N_CLIENT_LOVE_AFFAIR',
          'GYM_S3_N_CULT_RITUAL',
          'GYM_S3_N_BODY_DISMORPHIA_SEVERE',
          'GYM_S3_N_MONEY_POWER',
          'GYM_S3_N_NATURAL_VICTORY'
        ],
        keyPool: [
          'GYM_S3_K_FINAL_IDENTITY',
          'GYM_S3_K_CULT_FINAL',
          'GYM_S3_K_MONEY_OR_SOUL_FINAL',
          'GYM_S3_K_SEX_SYMBOL_FINAL'
        ]
      },
      {
        id: 4,
        title: '终局',
        normalPool: [
          'GYM_S4_N_REFLECTION',
          'GYM_S4_N_LEGACY',
          'GYM_S4_N_MIRROR_FINAL',
          'GYM_S4_N_CLIENT_LEGACY',
          'GYM_S4_N_STEROID_FINAL',
          'GYM_S4_N_CULT_FINAL',
          'GYM_S4_N_MONEY_FINAL',
          'GYM_S4_N_PHILOSOPHY_FINAL',
          'GYM_S4_N_NATURAL_FINAL',
          'GYM_S4_N_RETURN'
        ],
        keyPool: [
          'GYM_S4_K_FINAL_CHOICE',
          'GYM_S4_K_ABSTRACT_LEGEND',
          'GYM_S4_K_MONEY_LEGEND',
          'GYM_S4_K_EXIT'
        ]
      }
    ],
    endings: [
      {
        endingId: 'WIN_GYM_BODYBUILDER',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.GYM.BODYBUILDER],
          minReputation: 50
        },
        title: '肌肉怪物',
        description: '你成了健美冠军。你的肌肉成了传说，但你的身体也成了负担。你看着镜子，不知道这是成功还是失败。',
        color: 'text-purple-400'
      },
      {
        endingId: 'WIN_GYM_CULT_LEADER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.GYM.CULT_LEADER],
          minReputation: 80
        },
        title: '肌肉教主',
        description: '你成了健身圈的"教主"。你的"信徒"膜拜你，你的肌肉成了传说。肌肉，成了你的宗教。',
        color: 'text-yellow-400'
      },
      {
        endingId: 'WIN_GYM_ABSTRACT_KING',
        priority: 90,
        condition: {
          requiredFlags: [FLAGS.GYM.SCAMMER, FLAGS.GYM.CULT_LEADER],
          minReputation: 60
        },
        title: '抽象之王',
        description: '你成了抽象健身的传说。你抓鱼，你吃辣，你打药。也许这就是新时代的"健身"——不需要真的健身，只需要看起来像在健身。',
        color: 'text-pink-400'
      },
      {
        endingId: 'WIN_GYM_PHILOSOPHER',
        priority: 85,
        condition: {
          requiredFlags: [FLAGS.GYM.PHILOSOPHER],
          minSan: 60
        },
        title: '肌肉哲学家',
        description: '你写了本书，叫《肌肉与人生》。你成了哲学家，但你还是个健身教练。你开始思考肌肉和人生的关系，你发现它们都是关于改变。',
        color: 'text-blue-400'
      },
      {
        endingId: 'WIN_GYM_SEX_SYMBOL',
        priority: 80,
        condition: {
          requiredFlags: [FLAGS.GYM.SEX_SYMBOL],
          minMoney: 20000
        },
        title: '性符号',
        description: '你成了健身圈的"性符号"。你的肌肉成了商品，你的身体成了工具。你看着镜子，不知道这是成功还是堕落。',
        color: 'text-pink-300'
      },
      {
        endingId: 'WIN_GYM_NATURAL_KING',
        priority: 75,
        condition: {
          requiredFlags: [FLAGS.GYM.NATURAL_KING],
          minReputation: 40
        },
        title: '自然健身王',
        description: '你成了自然健身的传说。你没有用药，但你很强。你看着自己的肌肉，突然想：也许这才是对的。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_GYM_MONEY_KING',
        priority: 70,
        condition: {
          requiredFlags: [FLAGS.GYM.MONEY_HUNTER],
          minMoney: 50000
        },
        title: '赚钱机器',
        description: '你成了健身圈的"赚钱机器"。你很有钱，但你也失去了很多。你看着银行卡余额，不知道这是成功还是失败。',
        color: 'text-yellow-300'
      },
      {
        endingId: 'WIN_GYM_TRUE_COACH',
        priority: 88,
        condition: {
          requiredFlags: [FLAGS.GYM.TRUE_COACH],
          minReputation: 50,
          minSan: 50
        },
        title: '真正教练',
        description: '你成了真正的教练。你帮助了很多人，改变了很多人。你看着他们的变化，突然想：也许这就是意义。',
        color: 'text-green-500'
      },
      {
        endingId: 'GAME_OVER_GYM_STEROID',
        priority: 65,
        condition: {
          requiredFlags: [FLAGS.GYM.STEROID_USER],
          maxSan: 0
        },
        title: '药物终结',
        description: '你因为用药过度，身体崩溃了。你看着镜子，发现你已经不是你了。你的头发掉光了，你的脾气变坏了。',
        color: 'text-red-500'
      }
    ]
  },
  'FREE_DAY': {
    id: 'FREE_DAY',
    name: '自由接单日',
    description: '给暗恋十年的女神设计婚礼背景板',
    stages: [
      {
        id: 1,
        title: '自由接单',
        normalPool: [
          'FREE_DAY_START',
          'FREE_SAD_DESIGN',
          'FREE_GRIND_SCAM',
          'FREE_ART_BLOCK',
          'FREE_NFT_HYPE',
          'FREE_INTERNET_DOWN',
          'FREE_FAMILY_DINNER',
          'FREE_FAMILY_SLAVE',
          'FREE_FAMILY_WAR',
          'FREE_VIRAL_RANT',
          'FREE_GRIND_COPYRIGHT',
          'FREE_AGENCY_PATH',
          'FREE_TAX_AUDIT',
          'FREE_STREET_ART'
        ],
        keyPool: []
      }
    ],
    endings: [
      {
        endingId: 'WIN_FULL_TIME_SON',
        priority: 100,
        condition: {
          requiredFlags: [FLAGS.FREE_DAY.STARVING_ARTIST],
          minMoney: 0
        },
        title: '全职儿女',
        description: '你选择了捷径，成为了全职儿女。你给暗恋十年的女神设计了婚礼背景板，但新郎不是你。至少，你还在家里。',
        color: 'text-purple-300'
      },
      {
        endingId: 'WIN_AGENCY_OWNER',
        priority: 95,
        condition: {
          requiredFlags: [FLAGS.FREE_DAY.SUCCESS],
          minMoney: 50000
        },
        title: '设计公司老板',
        description: '你妥协了审美，换来了财富。你成了设计公司老板，但你也发现，自己从一个自由职业者变成了一个真正的老板。',
        color: 'text-green-400'
      },
      {
        endingId: 'WIN_BANKSY',
        priority: 90,
        condition: {
          minReputation: 50,
          minSan: 50
        },
        title: '像素幽灵',
        description: '你成了街头涂鸦神，自由的幽灵。你在城市的墙上画满了你的设计，但没人知道是你。匿名，也是一种自由。',
        color: 'text-gray-400'
      },
      {
        endingId: 'GAME_OVER_JAIL',
        priority: 50,
        condition: {
          maxReputation: -100
        },
        title: '铁窗泪',
        description: '你因为非法涂鸦进去了。在里面，你负责给狱友画纹身。你发现，即使在监狱里，你还是在做设计。',
        color: 'text-red-600'
      }
    ]
  }
};