import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// STALL STORYLINE DATABASE (摆摊致富线)
// ============================================================================

export const STALL_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 出摊 (THE VENDOR)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'STALL_START': {
    id: 'STALL_START',
    text: '你推着小推车，准备摆摊卖淀粉肠。第一个顾客问："这是肉吗？"你沉默了。',
    visualStyle: 'vendor',
    leftChoice: { 
      text: '诚实回答', 
      nextCardId: '', 
      effects: { reputation: +10, money: -5 } 
    },
    rightChoice: { 
      text: '含糊其辞', 
      nextCardId: '', 
      effects: { money: +10, reputation: -5 } 
    }
  },
  'STALL_S1_N_LOCATION': {
    id: 'STALL_S1_N_LOCATION',
    text: '你选了个"黄金位置"，结果发现旁边是公厕。香味和臭味在空气中打架。',
    visualStyle: 'street',
    leftChoice: { 
      text: '换个位置', 
      nextCardId: '', 
      effects: { money: -20, reputation: +10 } 
    },
    rightChoice: { 
      text: '忍了，位置好', 
      nextCardId: '', 
      effects: { money: +30, san: -10 } 
    }
  },
  'STALL_S1_N_SUPPLIER': {
    id: 'STALL_S1_N_SUPPLIER',
    text: '供应商说："这批淀粉肠是特价，就是有点绿。"你看着发绿的肠，它们像极了被甲方改过100遍的设计稿，散发着绝望的气息。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '退货', 
      nextCardId: '', 
      effects: { money: -50, reputation: +20 } 
    },
    rightChoice: { 
      text: '便宜就行', 
      nextCardId: '', 
      effects: { money: +100, reputation: -30, san: -10 } 
    }
  },
  'STALL_S1_N_FIRST_SALE': {
    id: 'STALL_S1_N_FIRST_SALE',
    text: '第一个顾客买了你的肠，咬了一口说："这口感...很抽象。"你感觉这是夸奖。毕竟，抽象是艺术的最高境界。',
    visualStyle: 'vendor',
    leftChoice: { 
      text: '虚心接受', 
      nextCardId: '', 
      effects: { reputation: +10, san: +5 } 
    },
    rightChoice: { 
      text: '解释工艺', 
      nextCardId: '', 
      effects: { reputation: +20, san: -5 } 
    }
  },
  'STALL_S1_N_COMPETITOR': {
    id: 'STALL_S1_N_COMPETITOR',
    text: '你发现隔壁摊主是你前公司的同事。你们对视了一眼，空气中弥漫着尴尬。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '打招呼', 
      nextCardId: '', 
      effects: { reputation: +5, san: +10 } 
    },
    rightChoice: { 
      text: '假装不认识', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },
  'STALL_S1_N_RAIN': {
    id: 'STALL_S1_N_RAIN',
    text: '突然下雨了。你的摊位变成了"水上乐园"，淀粉肠在水里游泳。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '抢救肠', 
      nextCardId: '', 
      effects: { money: -50, san: -10 } 
    },
    rightChoice: { 
      text: '收摊回家', 
      nextCardId: '', 
      effects: { money: -100, san: +10 } 
    }
  },
  'STALL_S1_N_CUSTOMER_COMPLAINT': {
    id: 'STALL_S1_N_CUSTOMER_COMPLAINT',
    text: '有个大妈说你的肠"太硬了，咬不动"。她满口假牙，像一排整齐的像素点。你意识到，你的肠可能真的有问题。',
    visualStyle: 'vendor',
    leftChoice: { 
      text: '退钱', 
      nextCardId: '', 
      effects: { money: -10, reputation: +10 } 
    },
    rightChoice: { 
      text: '解释是特色', 
      nextCardId: '', 
      effects: { reputation: -10, san: -5 } 
    }
  },
  'STALL_S1_N_EQUIPMENT': {
    id: 'STALL_S1_N_EQUIPMENT',
    text: '你的烤肠机冒烟了。黑烟像你被甲方拒绝的设计稿，一层层叠加，最终变成了谁也看不懂的样子。你的创业梦也在冒烟。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '修机器', 
      nextCardId: '', 
      effects: { money: -200, san: +10 } 
    },
    rightChoice: { 
      text: '用打火机烤', 
      nextCardId: '', 
      effects: { money: -50, reputation: -20, san: -20 } 
    }
  },
  'STALL_S1_N_PRICE': {
    id: 'STALL_S1_N_PRICE',
    text: '你发现隔壁摊的肠比你便宜1块。你看着自己的价格牌，感觉像在看自己的尊严。',
    visualStyle: 'street',
    leftChoice: { 
      text: '降价竞争', 
      nextCardId: '', 
      effects: { money: -20, reputation: +10 } 
    },
    rightChoice: { 
      text: '坚持品质', 
      nextCardId: '', 
      effects: { reputation: +5, money: +10 } 
    }
  },
  'STALL_S1_N_FIRST_PROFIT': {
    id: 'STALL_S1_N_FIRST_PROFIT',
    text: '第一天结束，你数了数钱：赚了23块。你看着这23块，感觉像在看自己的未来。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { san: +10, reputation: +5 } 
    },
    rightChoice: { 
      text: '考虑改行', 
      nextCardId: '', 
      effects: { san: -10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'STALL_S1_K_CITY_MANAGER': {
    id: 'STALL_S1_K_CITY_MANAGER',
    text: '城管来了。你们对视了三秒，空气中弥漫着"猫和老鼠"的BGM。你的推车成了这场追逐戏的道具。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '跑！', 
      nextCardId: 'STALL_S1_K_CITY_MANAGER_RUN', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        money: -50,
        san: -10
      } 
    },
    rightChoice: { 
      text: '讲道理', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -200,
        reputation: +20
      } 
    }
  },
  'STALL_S1_K_CITY_MANAGER_RUN': {
    id: 'STALL_S1_K_CITY_MANAGER_RUN',
    text: '你推着车狂奔，最后躲进了垃圾桶。你看着垃圾桶里的自己，感觉像在看《变形记》。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '继续躲', 
      nextCardId: '', 
      effects: { san: -20, money: -30 } 
    },
    rightChoice: { 
      text: '出来认罚', 
      nextCardId: '', 
      effects: { money: -100, san: +10 } 
    }
  },
  'STALL_S1_K_QUALITY': {
    id: 'STALL_S1_K_QUALITY',
    text: '有顾客说你的肠"是艺术品"。你看着自己烤焦的肠，不知道这是夸奖还是讽刺。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '提升品质', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -100,
        reputation: +30
      } 
    },
    rightChoice: { 
      text: '保持现状', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        money: +50,
        san: +10
      } 
    }
  },
  'STALL_S1_K_BUSINESS_PLAN': {
    id: 'STALL_S1_K_BUSINESS_PLAN',
    text: '你开始思考：是继续小本经营，还是扩大规模？你的小推车像你的设计作品，小而美，但可能永远成不了爆款。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '扩大规模', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -500,
        reputation: +20
      } 
    },
    rightChoice: { 
      text: '小本经营', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        san: +15,
        money: +50
      } 
    }
  },
  'STALL_S1_K_CUSTOMER_LOVE': {
    id: 'STALL_S1_K_CUSTOMER_LOVE',
    text: '有个老顾客每天来买你的肠，说"这是他的精神支柱"。你感觉自己的肠有了使命感。',
    visualStyle: 'love',
    leftChoice: { 
      text: '建立品牌', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        reputation: +50,
        money: -200
      } 
    },
    rightChoice: { 
      text: '保持初心', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        san: +20,
        reputation: +10
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 经营困境 (THE STRUGGLE)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'STALL_S2_N_COMPETITION': {
    id: 'STALL_S2_N_COMPETITION',
    text: '你发现整条街都是卖淀粉肠的。你看着竞争对手，感觉像在看自己的克隆体。',
    visualStyle: 'street',
    leftChoice: { 
      text: '差异化竞争', 
      nextCardId: '', 
      effects: { money: -100, reputation: +20 } 
    },
    rightChoice: { 
      text: '打价格战', 
      nextCardId: '', 
      effects: { money: -50, reputation: -10 } 
    }
  },
  'STALL_S2_N_WEATHER': {
    id: 'STALL_S2_N_WEATHER',
    text: '连续下雨一周。你的摊位变成了"湿地公园"，顾客都绕道走。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '搭棚子', 
      nextCardId: '', 
      effects: { money: -300, san: +10 } 
    },
    rightChoice: { 
      text: '等天晴', 
      nextCardId: '', 
      effects: { money: -200, san: -10 } 
    }
  },
  'STALL_S2_N_FOOD_SAFETY': {
    id: 'STALL_S2_N_FOOD_SAFETY',
    text: '有人举报你"无证经营"。你看着自己的小推车，感觉它像个"移动犯罪现场"。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '办证', 
      nextCardId: '', 
      effects: { money: -500, reputation: +30 } 
    },
    rightChoice: { 
      text: '换个地方', 
      nextCardId: '', 
      effects: { money: -100, reputation: -20 } 
    }
  },
  'STALL_S2_N_VIP_CUSTOMER': {
    id: 'STALL_S2_N_VIP_CUSTOMER',
    text: '有个顾客每天买10根肠，说是"给公司同事带的"。你感觉自己的肠成了"团建神器"。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '给折扣', 
      nextCardId: '', 
      effects: { money: +200, reputation: +30 } 
    },
    rightChoice: { 
      text: '正常价格', 
      nextCardId: '', 
      effects: { money: +100, reputation: +10 } 
    }
  },
  'STALL_S2_N_SUPPLY_CHAIN': {
    id: 'STALL_S2_N_SUPPLY_CHAIN',
    text: '供应商涨价了。你看着涨价通知，感觉自己的利润在蒸发。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '换供应商', 
      nextCardId: '', 
      effects: { money: -50, reputation: -10 } 
    },
    rightChoice: { 
      text: '涨价', 
      nextCardId: '', 
      effects: { money: +100, reputation: -20 } 
    }
  },
  'STALL_S2_N_INNOVATION': {
    id: 'STALL_S2_N_INNOVATION',
    text: '你突发奇想，给肠加了"芝士"。结果烤化了，你的摊位变成了"芝士瀑布"。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '继续创新', 
      nextCardId: '', 
      effects: { money: -50, reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '回归传统', 
      nextCardId: '', 
      effects: { money: +50, san: +10 } 
    }
  },
  'STALL_S2_N_SOCIAL_MEDIA': {
    id: 'STALL_S2_N_SOCIAL_MEDIA',
    text: '有人拍了你的摊位发到网上，配文"最抽象的淀粉肠"。你火了，但不知道是好事还是坏事。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '注册账号', 
      nextCardId: '', 
      effects: { reputation: +100, money: +200 } 
    },
    rightChoice: { 
      text: '无视', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'STALL_S2_N_HEALTH_INSPECTION': {
    id: 'STALL_S2_N_HEALTH_INSPECTION',
    text: '卫生局来检查。你看着自己的"操作台"，感觉像在看"犯罪现场"。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '整改', 
      nextCardId: '', 
      effects: { money: -300, reputation: +20 } 
    },
    rightChoice: { 
      text: '贿赂', 
      nextCardId: '', 
      effects: { money: -500, reputation: -50, san: -20 } 
    }
  },
  'STALL_S2_N_REPEAT_CUSTOMER': {
    id: 'STALL_S2_N_REPEAT_CUSTOMER',
    text: '那个每天买肠的老顾客没来了。你打听了一下，发现他"吃腻了"。你感觉自己的肠失恋了。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.STALL.SURVIVOR] },
    leftChoice: { 
      text: '开发新品', 
      nextCardId: '', 
      effects: { money: -100, reputation: +30 } 
    },
    rightChoice: { 
      text: '保持原味', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'STALL_S2_N_BREAK_EVEN': {
    id: 'STALL_S2_N_BREAK_EVEN',
    text: '你算了一下，终于回本了。你看着账本，感觉像在看自己的"人生里程碑"。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '庆祝一下', 
      nextCardId: '', 
      effects: { money: -100, san: +20 } 
    },
    rightChoice: { 
      text: '继续攒钱', 
      nextCardId: '', 
      effects: { money: +200, san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'STALL_S2_K_EXPANSION': {
    id: 'STALL_S2_K_EXPANSION',
    text: '你赚了点钱，想开第二个摊位。但资金只够买一个推车，或者雇一个帮手。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '开分店', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -500,
        reputation: +50
      } 
    },
    rightChoice: { 
      text: '稳扎稳打', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        money: +200,
        san: +10
      } 
    }
  },
  'STALL_S2_K_BRAND': {
    id: 'STALL_S2_K_BRAND',
    text: '有顾客建议你注册商标，说你的肠"有灵魂"。你看着自己的小推车，感觉像在看一个帝国。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '注册商标', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -300,
        reputation: +100
      } 
    },
    rightChoice: { 
      text: '小本经营', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        san: +15
      } 
    }
  },
  'STALL_S2_K_INVESTOR': {
    id: 'STALL_S2_K_INVESTOR',
    text: '有人要投资你，说要把你的肠做成"连锁品牌"。但要求你改配方，加"科技与狠活"。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '接受投资', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +2000,
        reputation: -50,
        san: -20
      } 
    },
    rightChoice: { 
      text: '拒绝，保持原味', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +50,
        san: +20
      } 
    }
  },
  'STALL_S2_K_CRISIS': {
    id: 'STALL_S2_K_CRISIS',
    text: '城管又来了，这次你跑慢了。他们没收了你的推车。你看着空荡荡的街角，感觉像失去了一个朋友。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '买新车，继续', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        money: -300,
        san: +10
      } 
    },
    rightChoice: { 
      text: '租固定摊位', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: -1000,
        reputation: +30
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 扩张转型 (THE EXPANSION)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'STALL_S3_N_CHAIN': {
    id: 'STALL_S3_N_CHAIN',
    text: '你开了三家分店。但发现管理比摆摊还累。你看着三个摊位的账本，感觉像在看三本天书。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.STALL.ENTREPRENEUR] },
    leftChoice: { 
      text: '雇人管理', 
      nextCardId: '', 
      effects: { money: -500, reputation: +50 } 
    },
    rightChoice: { 
      text: '亲自上阵', 
      nextCardId: '', 
      effects: { hair: -20, san: -30, money: +300 } 
    }
  },
  'STALL_S3_N_FRANCHISE': {
    id: 'STALL_S3_N_FRANCHISE',
    text: '有人想加盟你的品牌。你看着合同，发现"加盟费"比你的启动资金还多。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.STALL.ENTREPRENEUR] },
    leftChoice: { 
      text: '收加盟费', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +100 } 
    },
    rightChoice: { 
      text: '免费加盟', 
      nextCardId: '', 
      effects: { reputation: +150, money: -500 } 
    }
  },
  'STALL_S3_N_QUALITY_CONTROL': {
    id: 'STALL_S3_N_QUALITY_CONTROL',
    text: '分店的肠质量参差不齐。你尝了一口，发现味道像"淀粉肠的远房亲戚"。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.STALL.ENTREPRENEUR] },
    leftChoice: { 
      text: '统一标准', 
      nextCardId: '', 
      effects: { money: -300, reputation: +50 } 
    },
    rightChoice: { 
      text: '睁一只眼闭一只眼', 
      nextCardId: '', 
      effects: { money: +200, reputation: -30 } 
    }
  },
  'STALL_S3_N_LOYAL_CUSTOMER': {
    id: 'STALL_S3_N_LOYAL_CUSTOMER',
    text: '你的老顾客发现你开了分店，但味道变了。他们站在你的第一个摊位前，眼神里写满了"你变了"。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.STALL.SURVIVOR] },
    leftChoice: { 
      text: '恢复原味', 
      nextCardId: '', 
      effects: { reputation: +100, money: -200 } 
    },
    rightChoice: { 
      text: '解释成本问题', 
      nextCardId: '', 
      effects: { reputation: -20, san: -10 } 
    }
  },
  'STALL_S3_N_COMPETITOR_COPY': {
    id: 'STALL_S3_N_COMPETITOR_COPY',
    text: '隔壁摊主完全照抄了你的配方和招牌。你看着两个一模一样的摊位，感觉像在看镜子。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '告他侵权', 
      nextCardId: '', 
      effects: { money: -1000, reputation: +50 } 
    },
    rightChoice: { 
      text: '降价竞争', 
      nextCardId: '', 
      effects: { money: -200, reputation: +20 } 
    }
  },
  'STALL_S3_N_SOCIAL_MEDIA_VIRAL': {
    id: 'STALL_S3_N_SOCIAL_MEDIA_VIRAL',
    text: '你的摊位在短视频平台火了。每天都有网红来打卡，你的肠成了"网红肠"。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '涨价，割韭菜', 
      nextCardId: '', 
      effects: { money: +500, reputation: -30 } 
    },
    rightChoice: { 
      text: '保持原价', 
      nextCardId: '', 
      effects: { reputation: +100, money: +200 } 
    }
  },
  'STALL_S3_N_FOOD_CRITIC': {
    id: 'STALL_S3_N_FOOD_CRITIC',
    text: '美食博主来探店，说你的肠"有设计感"。你看着自己的肠，怀疑他说的"设计感"是字面意思。',
    visualStyle: 'event',
    leftChoice: { 
      text: '请他吃免费', 
      nextCardId: '', 
      effects: { reputation: +150, money: -50 } 
    },
    rightChoice: { 
      text: '正常收费', 
      nextCardId: '', 
      effects: { money: +20, reputation: +30 } 
    }
  },
  'STALL_S3_N_WEATHER_DISASTER': {
    id: 'STALL_S3_N_WEATHER_DISASTER',
    text: '台风来了，你的摊位被吹走了。你看着空荡荡的街角，感觉像失去了一个朋友。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '重建摊位', 
      nextCardId: '', 
      effects: { money: -500, san: -20 } 
    },
    rightChoice: { 
      text: '转线上', 
      nextCardId: '', 
      effects: { money: -200, reputation: +50 } 
    }
  },
  'STALL_S3_N_FAMILY_PRESSURE': {
    id: 'STALL_S3_N_FAMILY_PRESSURE',
    text: '家人说："你都摆摊一年了，什么时候找个正经工作？"你看着自己的摊位，感觉它比"正经工作"还正经。',
    visualStyle: 'home',
    leftChoice: { 
      text: '坚持摆摊', 
      nextCardId: '', 
      effects: { san: -20, reputation: +10 } 
    },
    rightChoice: { 
      text: '证明给他们看', 
      nextCardId: '', 
      effects: { money: +300, hair: -10 } 
    }
  },
  'STALL_S3_N_LEGEND': {
    id: 'STALL_S3_N_LEGEND',
    text: '你成了这条街的"肠王"。其他摊主看到你都点头致意，像在看一个传奇。',
    visualStyle: 'street',
    leftChoice: { 
      text: '保持谦逊', 
      nextCardId: '', 
      effects: { reputation: +50, san: +20 } 
    },
    rightChoice: { 
      text: '膨胀一下', 
      nextCardId: '', 
      effects: { reputation: -20, money: +100 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'STALL_S3_K_SCALE': {
    id: 'STALL_S3_K_SCALE',
    text: '你面临选择：继续扩张，还是保持小而美。你看着账本，感觉像在看人生的选择题。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +1000,
        reputation: +100,
        san: -30
      } 
    },
    rightChoice: { 
      text: '保持小而美', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +50,
        san: +30
      } 
    }
  },
  'STALL_S3_K_INNOVATION': {
    id: 'STALL_S3_K_INNOVATION',
    text: '你想开发新品，但老顾客说"不要改变"。你看着新配方，感觉像在背叛老朋友。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '推出新品', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +300,
        reputation: +50
      } 
    },
    rightChoice: { 
      text: '保持原味', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +30,
        san: +20
      } 
    }
  },
  'STALL_S3_K_PARTNERSHIP': {
    id: 'STALL_S3_K_PARTNERSHIP',
    text: '大公司要收购你的品牌，但要求你改名字，叫"科技肠"。你看着自己的小推车，感觉它不配。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '接受收购', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +5000,
        reputation: -100,
        san: -50
      } 
    },
    rightChoice: { 
      text: '拒绝，保持独立', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +200,
        san: +40
      } 
    }
  },
  'STALL_S3_K_LEGACY': {
    id: 'STALL_S3_K_LEGACY',
    text: '有人想学你的手艺，说要传承你的"肠道"。你看着自己的配方，感觉像在看一个传家宝。',
    visualStyle: 'love',
    leftChoice: { 
      text: '传授手艺', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +150,
        san: +30
      } 
    },
    rightChoice: { 
      text: '保密配方', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +500,
        reputation: -30
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (THE FINALE)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'STALL_S4_N_EMPIRE': {
    id: 'STALL_S4_N_EMPIRE',
    text: '你有了10个摊位，成了"肠王"。但你发现，你已经很久没亲自烤过肠了。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.STALL.ENTREPRENEUR] },
    leftChoice: { 
      text: '回去烤肠', 
      nextCardId: '', 
      effects: { san: +40, reputation: +50 } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { money: +2000, san: -20 } 
    }
  },
  'STALL_S4_N_ORIGINAL': {
    id: 'STALL_S4_N_ORIGINAL',
    text: '你还在原来的位置，用原来的推车，卖原来的肠。老顾客说："你还是你。"你哭了。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.STALL.SURVIVOR] },
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { reputation: +100, san: +50 } 
    },
    rightChoice: { 
      text: '考虑转型', 
      nextCardId: '', 
      effects: { money: +500, san: -10 } 
    }
  },
  'STALL_S4_N_MARKET_CHANGE': {
    id: 'STALL_S4_N_MARKET_CHANGE',
    text: '市场变了，年轻人不爱吃淀粉肠了。他们说要"健康"，你看着自己的肠，感觉它不健康。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '转型健康肠', 
      nextCardId: '', 
      effects: { money: -500, reputation: +50 } 
    },
    rightChoice: { 
      text: '坚持传统', 
      nextCardId: '', 
      effects: { reputation: -30, san: +20 } 
    }
  },
  'STALL_S4_N_CITY_RENOVATION': {
    id: 'STALL_S4_N_CITY_RENOVATION',
    text: '城市改造，你的摊位要被拆了。你看着推车，感觉像在看一个即将消失的文明。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '搬到新地方', 
      nextCardId: '', 
      effects: { money: -300, reputation: -50 } 
    },
    rightChoice: { 
      text: '抗争到底', 
      nextCardId: '', 
      effects: { money: -1000, reputation: +100 } 
    }
  },
  'STALL_S4_N_FAME': {
    id: 'STALL_S4_N_FAME',
    text: '你上了新闻，被称为"摆摊界的传奇"。你看着镜头，感觉像在看一个陌生人。',
    visualStyle: 'event',
    leftChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { reputation: +50, san: +20 } 
    },
    rightChoice: { 
      text: '趁机宣传', 
      nextCardId: '', 
      effects: { reputation: +100, money: +500, san: -10 } 
    }
  },
  'STALL_S4_N_LEGACY': {
    id: 'STALL_S4_N_LEGACY',
    text: '有人要买你的"秘方"。你看着那张纸，上面写着"淀粉+水+盐"。你沉默了。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '卖给他', 
      nextCardId: '', 
      effects: { money: +5000, reputation: -50 } 
    },
    rightChoice: { 
      text: '不卖，这是传承', 
      nextCardId: '', 
      effects: { reputation: +100, san: +30 } 
    }
  },
  'STALL_S4_N_COMPETITION': {
    id: 'STALL_S4_N_COMPETITION',
    text: '市面上出现了100个模仿你的摊位。你的"独门秘方"成了公开的秘密。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '起诉抄袭', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +50 } 
    },
    rightChoice: { 
      text: '继续创新', 
      nextCardId: '', 
      effects: { reputation: +80, hair: -10 } 
    }
  },
  'STALL_S4_N_RETIREMENT': {
    id: 'STALL_S4_N_RETIREMENT',
    text: '你老了，手开始抖。烤肠的时候，你感觉自己在和时间赛跑。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '传给徒弟', 
      nextCardId: '', 
      effects: { reputation: +150, san: +40 } 
    },
    rightChoice: { 
      text: '坚持到最后一刻', 
      nextCardId: '', 
      effects: { reputation: +100, hair: -20, san: -30 } 
    }
  },
  'STALL_S4_N_FINAL_DAY': {
    id: 'STALL_S4_N_FINAL_DAY',
    text: '最后一天出摊。老顾客们都来了，他们说："谢谢你，让我们的青春有了味道。"',
    visualStyle: 'love',
    leftChoice: { 
      text: '免费请大家吃', 
      nextCardId: '', 
      effects: { money: -500, reputation: +200, san: +50 } 
    },
    rightChoice: { 
      text: '正常营业', 
      nextCardId: '', 
      effects: { money: +300, reputation: +50 } 
    }
  },
  'STALL_S4_N_NEW_GENERATION': {
    id: 'STALL_S4_N_NEW_GENERATION',
    text: '有个年轻人想跟你学摆摊。你看着他，就像看到了20年前的自己。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '收他为徒', 
      nextCardId: '', 
      effects: { reputation: +150, san: +40 } 
    },
    rightChoice: { 
      text: '劝他别干这行', 
      nextCardId: '', 
      effects: { san: +20, reputation: -30 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'STALL_S4_K_FINAL_CHOICE': {
    id: 'STALL_S4_K_FINAL_CHOICE',
    text: '你站在人生的十字路口。是继续摆摊，还是彻底转型？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续摆摊', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +100,
        san: +30
      } 
    },
    rightChoice: { 
      text: '转型企业', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        money: +5000,
        reputation: -20
      } 
    }
  },
  'STALL_S4_K_LEGACY': {
    id: 'STALL_S4_K_LEGACY',
    text: '你意识到，你的摊位已经成了这个城市的记忆。这让你感到既骄傲又沉重。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '传承下去', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.SURVIVOR,
        reputation: +200,
        san: +50
      } 
    },
    rightChoice: { 
      text: '让它成为历史', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.STALL.ENTREPRENEUR,
        reputation: +150,
        san: +20
      } 
    }
  },
  'STALL_S4_K_EMPIRE': {
    id: 'STALL_S4_K_EMPIRE',
    text: '你有了100个摊位，成了真正的"肠王"。但你发现，你已经忘了最初的味道。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.STALL.ENTREPRENEUR] },
    leftChoice: { 
      text: '回去找初心', 
      nextCardId: '', 
      effects: { 
        reputation: +150,
        san: +40,
        money: -1000
      } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { 
        money: +10000,
        reputation: -50,
        san: -30
      } 
    }
  },
  'STALL_S4_K_ORIGINAL': {
    id: 'STALL_S4_K_ORIGINAL',
    text: '你还在原来的位置，用原来的推车，卖原来的肠。20年了，什么都没变。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.STALL.SURVIVOR] },
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { 
        reputation: +200,
        san: +60
      } 
    },
    rightChoice: { 
      text: '是时候改变了', 
      nextCardId: '', 
      effects: { 
        money: +2000,
        reputation: +50,
        san: -20
      } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_STALL_EMPIRE': {
    id: 'WIN_STALL_EMPIRE',
    text: '【结局：肠王帝国】\n你有了1000个摊位，成了真正的"肠王"。虽然你很久没亲自烤过肠了，但你真的很有钱。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_STALL_LEGEND': {
    id: 'WIN_STALL_LEGEND',
    text: '【结局：街头传奇】\n你成了这个城市的记忆。20年来，你一直在同一个位置，卖同样的肠。你成了传奇。',
    visualStyle: 'love',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_STALL_BURNOUT': {
    id: 'WIN_STALL_BURNOUT',
    text: '【结局：燃尽】\n你彻底燃尽了。你关了摊位，消失在城市的洪流中。没有人记得你，除了那些吃过你肠的人。',
    visualStyle: 'minimal',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_STALL_MEME': {
    id: 'WIN_STALL_MEME',
    text: '【结局：淀粉肠之王】\n你的肠没火，但你的人设火了。你成了互联网的活化石，成了"摆摊界的梗王"。',
    visualStyle: 'chaos',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};