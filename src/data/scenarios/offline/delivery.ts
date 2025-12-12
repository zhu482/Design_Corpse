import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// DELIVERY STORYLINE DATABASE - 外卖骑士（2025荒诞狗血版）
// ============================================================================
// 风格：离谱又合情合理，像国产狗血短剧，符合2025年荒诞感
// ============================================================================

export const DELIVERY_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 新手上路 (The Initiation)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'DEL_S1_N_INTRO': {
    id: 'DEL_S1_N_INTRO',
    text: '注册外卖平台。系统提示："恭喜成为城市毛细血管！"你的头像被自动P成了外卖员的模样，还加了滤镜。算法已经把你标记了，你成了数据的一部分。',
    visualStyle: 'delivery',
    leftChoice: { 
      text: '开始接单！搞钱！', 
      nextCardId: '', 
      effects: { money: +50, san: -5 } 
    },
    rightChoice: { 
      text: '先看看规则...', 
      nextCardId: '', 
      effects: { money: +20, san: +5 } 
    }
  },
  'DEL_S1_N_NAVIGATION': {
    id: 'DEL_S1_N_NAVIGATION',
    text: '导航说"前方200米右转"，面前是一堵墙。你盯着那堵墙，墙裂开了一条缝。导航在PUA你，但墙在帮你。你钻了过去，墙又合上了。',
    visualStyle: 'street',
    leftChoice: { 
      text: '翻墙！抄近道！', 
      nextCardId: '', 
      effects: { money: +30, san: -10, hair: -2 } 
    },
    rightChoice: { 
      text: '绕路，安全第一', 
      nextCardId: '', 
      effects: { money: -20, san: +5 } 
    }
  },
  'DEL_S1_N_FIRST_ORDER': {
    id: 'DEL_S1_N_FIRST_ORDER',
    text: '第一单送到"幸福小区3号楼404"。到了发现，整栋楼只有3层。你按了404的门铃，门开了，里面走出来一个程序员。"404 Not Found。"他说完，门又关上了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '把外卖给他', 
      nextCardId: '', 
      effects: { money: +50, reputation: +5 } 
    },
    rightChoice: { 
      text: '把外卖放楼下，拍照走人', 
      nextCardId: '', 
      effects: { money: +30, reputation: -10, san: -5 } 
    }
  },
  'DEL_S1_N_RAIN': {
    id: 'DEL_S1_N_RAIN',
    text: '暴雨。电动车在积水里熄火了。外卖箱开始在水里漂，像一艘小船。你看着它漂走，追了上去。外卖箱会游泳，但你的电动车不会。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '扛着外卖箱跑！', 
      nextCardId: '', 
      effects: { money: +40, hair: -3, san: -5 } 
    },
    rightChoice: { 
      text: '等雨停，申请超时', 
      nextCardId: '', 
      effects: { money: -30, san: +10 } 
    }
  },
  'DEL_S1_N_PARKING': {
    id: 'DEL_S1_N_PARKING',
    text: '写字楼停车位被劳斯莱斯占了。你拿出马克笔，想画个"禁止停车"，但发现车上已经画满了。有人比你先到了。你看着那些涂鸦，都是外卖员画的。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '画个涂鸦！艺术！', 
      nextCardId: '', 
      effects: { money: -200, reputation: -20, san: +10 } 
    },
    rightChoice: { 
      text: '停路边，快速送完', 
      nextCardId: '', 
      effects: { money: +50, san: -5 } 
    }
  },
  'DEL_S1_N_CUSTOMER': {
    id: 'DEL_S1_N_CUSTOMER',
    text: '客户开门，是前公司的HR。她看着你，你看着她。她的眼神里写满了"你混得真惨"，你的眼神里写满了"我自由了"。你们对视了3秒，然后她笑了。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '保持微笑，职业素养', 
      nextCardId: '', 
      effects: { money: +50, reputation: +10, san: -10 } 
    },
    rightChoice: { 
      text: '转身就走，不送了', 
      nextCardId: '', 
      effects: { money: -50, reputation: -20, san: +20 } 
    }
  },
  'DEL_S1_N_PHONE': {
    id: 'DEL_S1_N_PHONE',
    text: '手机没电了。黑屏。你失去了和世界的唯一连接。你站在路口，像一只迷路的蚂蚁。但蚂蚁有同伴，你没有。你开始问路人，但他们都戴着耳机。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '问路人，靠嘴导航', 
      nextCardId: '', 
      effects: { money: +30, reputation: +5, san: +5 } 
    },
    rightChoice: { 
      text: '凭记忆，硬着头皮送', 
      nextCardId: '', 
      effects: { money: +50, san: -15 } 
    }
  },
  'DEL_S1_N_TRAFFIC': {
    id: 'DEL_S1_N_TRAFFIC',
    text: '堵车。前面有辆跑车在慢悠悠地开。你超过了它，它按了喇叭。你回头看了一眼，发现司机在玩手机。你送外卖的速度，比它开车的速度还快。',
    visualStyle: 'street',
    leftChoice: { 
      text: '绕道，走人行道', 
      nextCardId: '', 
      effects: { money: +40, san: +5 } 
    },
    rightChoice: { 
      text: '按喇叭，催他！', 
      nextCardId: '', 
      effects: { money: +30, reputation: -5, san: -5 } 
    }
  },
  'DEL_S1_N_TIP': {
    id: 'DEL_S1_N_TIP',
    text: '客户给了10块小费。你看着那10块钱，想起以前设计一个logo，客户也只给10块。现在送外卖，也是10块。你的价值，一直是10块。你把钱收下，说谢谢。',
    visualStyle: 'money',
    leftChoice: { 
      text: '收下，说谢谢', 
      nextCardId: '', 
      effects: { money: +60, reputation: +5, san: +5 } 
    },
    rightChoice: { 
      text: '拒绝，我有尊严', 
      nextCardId: '', 
      effects: { money: +50, reputation: +10, san: +10 } 
    }
  },
  'DEL_S1_N_BATTERY': {
    id: 'DEL_S1_N_BATTERY',
    text: '电动车没电了。推着车走了3公里。路过的人都在看你，像在看一个行为艺术家。你推的不是车，是艺术。但艺术不能当饭吃，外卖可以。',
    visualStyle: 'street',
    leftChoice: { 
      text: '继续推，送到为止', 
      nextCardId: '', 
      effects: { money: +50, hair: -5, san: -10 } 
    },
    rightChoice: { 
      text: '打电话道歉，取消订单', 
      nextCardId: '', 
      effects: { money: -50, reputation: -10, san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'DEL_S1_K_CUSTOMER_FIGHT': {
    id: 'DEL_S1_K_CUSTOMER_FIGHT',
    text: '送餐到一户人家，里面在吵架。"你出轨！""我没有！"你站在门口，手里拿着外卖。你按了门铃，门开了，里面走出来两个人。他们看着你，你看着他们。你们对视了3秒，然后他们继续吵架。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '放下外卖，快速离开', 
      nextCardId: '', 
      effects: { 
        money: +50,
        reputation: +5,
        san: +5
      } 
    },
    rightChoice: { 
      text: '劝架！我是正义使者', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.HERO,
        money: +100,
        reputation: +20,
        san: +10
      } 
    }
  },
  'DEL_S1_K_ACCIDENT': {
    id: 'DEL_S1_K_ACCIDENT',
    text: '被一辆迈巴赫撞了。车主是霸总。"你引起了我注意。"他说。你看着他，他看着你。你们对视了3秒，然后他递给你一张名片。"来我公司上班。"你看着那张名片，上面写着"外卖公司CEO"。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '碰瓷！赔钱！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.ACCIDENT_PRONE,
        money: +2000,
        reputation: -10,
        san: -5
      } 
    },
    rightChoice: { 
      text: '没事，继续送餐', 
      nextCardId: '', 
      effects: { 
        money: +50,
        reputation: +15,
        san: +10
      } 
    }
  },
  'DEL_S1_K_HERO': {
    id: 'DEL_S1_K_HERO',
    text: '送餐路过，发现有个老太太被抢包。你看着那个小偷，他跑得很快。你看着手里的外卖，它很重。你放下外卖，追了上去。你跑得比他快，因为你每天都在跑。',
    visualStyle: 'street',
    leftChoice: { 
      text: '放下外卖，追小偷！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.HERO,
        money: -50,
        reputation: +30,
        san: +15
      } 
    },
    rightChoice: { 
      text: '报警，继续送餐', 
      nextCardId: '', 
      effects: { 
        money: +50,
        reputation: +5,
        san: -5
      } 
    }
  },
  'DEL_S1_K_PHILOSOPHY': {
    id: 'DEL_S1_K_PHILOSOPHY',
    text: '送餐到一栋老楼。电梯坏了，爬了20层。你站在楼梯间，看着那扇门。你按了门铃，门开了，里面走出来一个哲学家。"你为什么要送外卖？"他问。你看着他，他看着你。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续思考，找答案', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.PHILOSOPHER,
        money: +50,
        san: +20
      } 
    },
    rightChoice: { 
      text: '停止思考，专注送餐', 
      nextCardId: '', 
      effects: { 
        money: +100,
        san: -5
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 风雨无阻 (The Grind)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'DEL_S2_N_RAIN_MASTER': {
    id: 'DEL_S2_N_RAIN_MASTER',
    text: '下雨天单子特别多。你站在雨里，开始跳舞。有人拍了视频，你火了。2025年的外卖，已经抽象到这个地步了。你成了雨中的舞者，也成了外卖员。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '拍视频！涨粉！', 
      nextCardId: '', 
      effects: { money: +200, reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '正常送，不搞花活', 
      nextCardId: '', 
      effects: { money: +100, san: +5 } 
    }
  },
  'DEL_S2_N_MULTI_ORDER': {
    id: 'DEL_S2_N_MULTI_ORDER',
    text: '同时接了10单。10个订单像10个定时炸弹，每个都在倒计时。你看着手机屏幕，成了拆弹专家。你拆了一个又一个，但炸弹还在增加。',
    visualStyle: 'delivery',
    leftChoice: { 
      text: '继续接！我是卷王！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.RAT_KING,
        money: +300,
        hair: -10,
        san: -20
      } 
    },
    rightChoice: { 
      text: '取消几单，保证质量', 
      nextCardId: '', 
      effects: { money: +150, reputation: +10, san: +10 } 
    }
  },
  'DEL_S2_N_DOG': {
    id: 'DEL_S2_N_DOG',
    text: '送餐到一户人家，门口有只大狗。它看着你，你看着它。你们对视了3秒，然后它突然开始摇尾巴。你赢了。但你知道，下次可能不会这么幸运。你慢慢靠近，它舔了你的手。',
    visualStyle: 'street',
    leftChoice: { 
      text: '慢慢靠近，保持冷静', 
      nextCardId: '', 
      effects: { money: +50, reputation: +5, san: +5 } 
    },
    rightChoice: { 
      text: '把外卖扔过去，跑！', 
      nextCardId: '', 
      effects: { money: +30, reputation: -10, san: -10 } 
    }
  },
  'DEL_S2_N_ELEVATOR': {
    id: 'DEL_S2_N_ELEVATOR',
    text: '进了电梯，里面有个AI语音助手。"欢迎使用智能电梯，请问您要去几楼？"你按了按钮，它又说："好的，正在为您服务。"你和AI聊了起来，它比你见过的所有客户都友好。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '跟AI聊天，解闷', 
      nextCardId: '', 
      effects: { money: +50, san: -5 } 
    },
    rightChoice: { 
      text: '按按钮，不说话', 
      nextCardId: '', 
      effects: { money: +50, san: +5 } 
    }
  },
  'DEL_S2_N_CUSTOMER_NICE': {
    id: 'DEL_S2_N_CUSTOMER_NICE',
    text: '送餐到一个老奶奶家。"孩子，你辛苦了。"她说。你看着她，她看着你。她的眼神里写满了关心，你的眼神里写满了疲惫。她给了你一杯水，你喝了。',
    visualStyle: 'home',
    leftChoice: { 
      text: '跟她聊天，多待一会', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.CUSTOMER_WHISPERER,
        money: +50,
        reputation: +15,
        san: +20
      } 
    },
    rightChoice: { 
      text: '快速离开，继续接单', 
      nextCardId: '', 
      effects: { money: +100, san: -5 } 
    }
  },
  'DEL_S2_N_PEER': {
    id: 'DEL_S2_N_PEER',
    text: '遇到另一个外卖员。"兄弟，你一天送多少单？"他问。你看着他，他看着你。你们对视了一眼，突然都笑了。你们是竞争对手，也是同类。你们交换了微信，成了朋友。',
    visualStyle: 'street',
    leftChoice: { 
      text: '说实话，交流经验', 
      nextCardId: '', 
      effects: { money: +50, reputation: +5, san: +5 } 
    },
    rightChoice: { 
      text: '吹牛，说送100单', 
      nextCardId: '', 
      effects: { money: +30, reputation: -5, san: -5 } 
    }
  },
  'DEL_S2_N_LOST': {
    id: 'DEL_S2_N_LOST',
    text: '又迷路了。导航把你带到了一个废弃工厂。你走进去，里面走出来一个客户。"你终于来了。"他说。你看着他，他看着你。你们对视了3秒，然后他笑了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '进去看看，说不定是客户', 
      nextCardId: '', 
      effects: { money: +50, san: -15 } 
    },
    rightChoice: { 
      text: '打电话问客户，确认地址', 
      nextCardId: '', 
      effects: { money: +50, reputation: +5, san: +5 } 
    }
  },
  'DEL_S2_N_BATTERY_WAR': {
    id: 'DEL_S2_N_BATTERY_WAR',
    text: '充电站被其他外卖员占了。你看着那排电动车，这是2025年的"加油站战争"。你们在争夺的不是电，是时间。你排了队，但前面有10个人。你等了1小时，终于轮到你。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '排队等，保持礼貌', 
      nextCardId: '', 
      effects: { money: +50, reputation: +10, san: +5 } 
    },
    rightChoice: { 
      text: '去另一个充电站', 
      nextCardId: '', 
      effects: { money: +30, san: -5 } 
    }
  },
  'DEL_S2_N_CUSTOMER_ANGRY': {
    id: 'DEL_S2_N_CUSTOMER_ANGRY',
    text: '客户因为超时给了差评。"你送得太慢了！"他说。你看着他，他看着你。他的眼神里写满了愤怒，你的眼神里写满了无奈。你们对视了3秒，然后他关上了门。',
    visualStyle: 'soap',
    leftChoice: { 
      text: '道歉，解释原因', 
      nextCardId: '', 
      effects: { money: +50, reputation: +5, san: -10 } 
    },
    rightChoice: { 
      text: '怼回去，我有尊严', 
      nextCardId: '', 
      effects: { money: -50, reputation: -20, san: +20 } 
    }
  },
  'DEL_S2_N_MIDNIGHT': {
    id: 'DEL_S2_N_MIDNIGHT',
    text: '半夜送餐到一栋楼。整栋楼只有一户亮着灯。你按了门铃，门开了，里面走出来一个孤独的人。你送的不是外卖，是深夜的陪伴。他看着你，你看着他。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '快速送完，赶紧离开', 
      nextCardId: '', 
      effects: { money: +100, san: -5 } 
    },
    rightChoice: { 
      text: '慢慢送，观察周围', 
      nextCardId: '', 
      effects: { money: +50, san: -15 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'DEL_S2_K_RAT_KING': {
    id: 'DEL_S2_K_RAT_KING',
    text: '可以同时接20单。20个订单像20个任务，每个都在催你。你看着手机屏幕，成了送餐机器。但机器不会累，你会。你继续接单，但你的手在抖。',
    visualStyle: 'delivery',
    leftChoice: { 
      text: '继续接！我是卷王！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.RAT_KING,
        money: +500,
        hair: -15,
        san: -25
      } 
    },
    rightChoice: { 
      text: '保持理智，不贪心', 
      nextCardId: '', 
      effects: { 
        money: +200,
        san: +15
      } 
    }
  },
  'DEL_S2_K_RAIN_MASTER': {
    id: 'DEL_S2_K_RAIN_MASTER',
    text: '在雨里送餐的速度比平时还快。你站在雨里，成了雨神。2025年的外卖，已经抽象到这个地步了。你继续在雨里送，但你的头发开始掉了。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '继续在雨里送，我是雨神！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.RAIN_MASTER,
        money: +400,
        hair: -10,
        san: -10
      } 
    },
    rightChoice: { 
      text: '正常送，不搞玄学', 
      nextCardId: '', 
      effects: { 
        money: +150,
        san: +10
      } 
    }
  },
  'DEL_S2_K_CUSTOMER_WHISPERER': {
    id: 'DEL_S2_K_CUSTOMER_WHISPERER',
    text: '和所有客户都成了朋友。他们给你小费，给你好评，甚至邀请你吃饭。你看着那些客户，你太受欢迎了。但这是友谊，还是交易？你开始怀疑。',
    visualStyle: 'home',
    leftChoice: { 
      text: '继续交朋友，建立关系', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.CUSTOMER_WHISPERER,
        money: +300,
        reputation: +30,
        san: +20
      } 
    },
    rightChoice: { 
      text: '保持距离，专业送餐', 
      nextCardId: '', 
      effects: { 
        money: +150,
        reputation: +5,
        san: +5
      } 
    }
  },
  'DEL_S2_K_GHOST_RIDER': {
    id: 'DEL_S2_K_GHOST_RIDER',
    text: '速度太快了，客户说"你送得太快了，我还没准备好"。你看着他，他看着你。他的眼神里写满了惊讶，你的眼神里写满了速度。你们对视了3秒，然后他笑了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '继续加速，我是幽灵！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.GHOST_RIDER,
        money: +400,
        hair: -10,
        san: -15
      } 
    },
    rightChoice: { 
      text: '放慢速度，正常送', 
      nextCardId: '', 
      effects: { 
        money: +150,
        san: +10
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 城市传说 (The Legend)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'DEL_S3_N_MEME': {
    id: 'DEL_S3_N_MEME',
    text: '成了网络梗。有人拍了你送餐的视频，配文"外卖员的速度，设计师的头发"。你看着那个视频，你火了。但火的不是你，是那个梗。你成了梗的一部分。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '利用热度，开直播！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.MEME_LEGEND,
        money: +500,
        reputation: +40,
        san: -10
      } 
    },
    rightChoice: { 
      text: '无视，继续送餐', 
      nextCardId: '', 
      effects: { 
        money: +100,
        san: +10
      } 
    }
  },
  'DEL_S3_N_CELEBRITY': {
    id: 'DEL_S3_N_CELEBRITY',
    text: '送餐到一个明星家。"你是那个网络梗的外卖员？"他问。你看着他，他看着你。他的眼神里写满了好奇，你的眼神里写满了无奈。你们对视了3秒，然后他笑了。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '要签名，合影！', 
      nextCardId: '', 
      effects: { money: +100, reputation: +20, san: -5 } 
    },
    rightChoice: { 
      text: '保持专业，快速送完', 
      nextCardId: '', 
      effects: { money: +100, reputation: +10, san: +5 } 
    }
  },
  'DEL_S3_N_ACCIDENT_CHAIN': {
    id: 'DEL_S3_N_ACCIDENT_CHAIN',
    text: '连续出了3次事故。第一次被车撞，第二次被狗追，第三次被客户投诉。你看着镜子里的自己，你可能真的是事故体质。你开始怀疑，是不是有人在整你。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.ACCIDENT_PRONE] },
    leftChoice: { 
      text: '继续送，我不信邪', 
      nextCardId: '', 
      effects: { money: +100, san: -20 } 
    },
    rightChoice: { 
      text: '休息几天，避避风头', 
      nextCardId: '', 
      effects: { money: -200, san: +20 } 
    }
  },
  'DEL_S3_N_PHILOSOPHY_DEEP': {
    id: 'DEL_S3_N_PHILOSOPHY_DEEP',
    text: '送餐路过一个公园。那些老人在下棋，在聊天，在晒太阳。你看着他们，你老了，可能还在送外卖。但至少，你还有外卖可以送。你继续送，但你的速度慢了。',
    visualStyle: 'abstract',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.PHILOSOPHER] },
    leftChoice: { 
      text: '继续思考，写本书', 
      nextCardId: '', 
      effects: { money: -100, san: +25 } 
    },
    rightChoice: { 
      text: '停止思考，专注送餐', 
      nextCardId: '', 
      effects: { money: +200, san: -10 } 
    }
  },
  'DEL_S3_N_CUSTOMER_STORY': {
    id: 'DEL_S3_N_CUSTOMER_STORY',
    text: '送餐到一个客户家。他告诉你他的故事：他曾经是设计师，现在在送外卖。你看着他，他看着你。他的眼神里写满了故事，你的眼神里写满了未来。你们对视了3秒，然后他哭了。',
    visualStyle: 'home',
    leftChoice: { 
      text: '跟他聊天，交流经验', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.CUSTOMER_WHISPERER,
        money: +100,
        reputation: +15,
        san: +15
      } 
    },
    rightChoice: { 
      text: '快速离开，不想听', 
      nextCardId: '', 
      effects: { money: +100, san: -10 } 
    }
  },
  'DEL_S3_N_COMPETITION': {
    id: 'DEL_S3_N_COMPETITION',
    text: '有个外卖员在跟你竞争。"我要比你送得快！"他说。你看着他，他看着你。你们对视了一眼，然后同时加速。这不是送外卖，这是赛车。你们在路上飙车，但你们骑的是电动车。',
    visualStyle: 'street',
    leftChoice: { 
      text: '接受挑战，比速度！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.SPEED_DEMON,
        money: +300,
        hair: -10,
        san: -15
      } 
    },
    rightChoice: { 
      text: '无视，各送各的', 
      nextCardId: '', 
      effects: { money: +150, san: +10 } 
    }
  },
  'DEL_S3_N_HERO_MOMENT': {
    id: 'DEL_S3_N_HERO_MOMENT',
    text: '送餐路过，发现有个小孩被卡在栏杆里。你看着那个小孩，他哭得很厉害。你看着手里的外卖，它很重。你放下外卖，走了过去。你把他救了出来，但他还在哭。',
    visualStyle: 'street',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.HERO] },
    leftChoice: { 
      text: '放下外卖，救小孩！', 
      nextCardId: '', 
      effects: { money: -100, reputation: +50, san: +20 } 
    },
    rightChoice: { 
      text: '报警，继续送餐', 
      nextCardId: '', 
      effects: { money: +100, reputation: +10, san: -5 } 
    }
  },
  'DEL_S3_N_BURN_OUT': {
    id: 'DEL_S3_N_BURN_OUT',
    text: '连续送了30天，每天16小时。你看着镜子里的自己，你已经不是你了。你是一台送餐机器。但机器不会累，你会。你继续送，但你的手在抖。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '休息几天，恢复', 
      nextCardId: '', 
      effects: { money: -300, san: +30 } 
    },
    rightChoice: { 
      text: '继续送，不能停', 
      nextCardId: '', 
      effects: { money: +300, hair: -15, san: -30 } 
    }
  },
  'DEL_S3_N_LEGEND': {
    id: 'DEL_S3_N_LEGEND',
    text: '成了外卖界的传说。其他外卖员都在传你的故事："那个送餐超快的外卖员"。你听着那些故事，你可能真的成神了。但神不会累，你会。你继续送，但你的速度慢了。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '享受，我是传说！', 
      nextCardId: '', 
      effects: { money: +200, reputation: +30, san: -10 } 
    },
    rightChoice: { 
      text: '保持低调，继续送餐', 
      nextCardId: '', 
      effects: { money: +150, reputation: +10, san: +10 } 
    }
  },
  'DEL_S3_N_FAMILY': {
    id: 'DEL_S3_N_FAMILY',
    text: '送餐路过你家。那扇窗还亮着灯。你按了门铃，门开了，里面走出来你的家人。你送的不是外卖，是回家的路。你看着他们，他们看着你。',
    visualStyle: 'home',
    leftChoice: { 
      text: '回家看看，休息一下', 
      nextCardId: '', 
      effects: { money: -200, san: +25 } 
    },
    rightChoice: { 
      text: '继续送，赚钱要紧', 
      nextCardId: '', 
      effects: { money: +200, san: -10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'DEL_S3_K_MEME_LEGEND': {
    id: 'DEL_S3_K_MEME_LEGEND',
    text: '成了网络传说。有人把你P成了各种表情包，配文"外卖员的速度，设计师的头发"。你看着那些表情包，你成神了。但火的不是你，是那个梗。你成了梗的一部分，也成了传说。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '利用热度，开直播带货！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.DELIVERY.MEME_LEGEND,
        money: +2000,
        reputation: +50,
        san: -20
      } 
    },
    rightChoice: { 
      text: '保持低调，继续送餐', 
      nextCardId: '', 
      effects: { 
        money: +200,
        reputation: +10,
        san: +15
      } 
    }
  },
  'DEL_S3_K_HERO_FINAL': {
    id: 'DEL_S3_K_HERO_FINAL',
    text: '成了城市英雄。救了10个人，但每次救人都会被差评。你看着那些差评，你可能真的做错了。但救人，是对的吗？你开始怀疑，但你还是继续救人。',
    visualStyle: 'street',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.HERO] },
    leftChoice: { 
      text: '继续救人，差评无所谓', 
      nextCardId: '', 
      effects: { 
        money: -200,
        reputation: +100,
        san: +30
      } 
    },
    rightChoice: { 
      text: '停止救人，专注送餐', 
      nextCardId: '', 
      effects: { 
        money: +300,
        reputation: -20,
        san: -10
      } 
    }
  },
  'DEL_S3_K_PHILOSOPHER_FINAL': {
    id: 'DEL_S3_K_PHILOSOPHER_FINAL',
    text: '写了一本书《外卖与人生》。出版社说："这书没人买，但你可以自费出版。"你看着那本书，你可能真的疯了。但疯了的，是你，还是这个世界？你自费出版了，但没人买。',
    visualStyle: 'abstract',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.PHILOSOPHER] },
    leftChoice: { 
      text: '自费出版，我是哲学家！', 
      nextCardId: '', 
      effects: { 
        money: -5000,
        reputation: +20,
        san: +30
      } 
    },
    rightChoice: { 
      text: '放弃，继续送餐', 
      nextCardId: '', 
      effects: { 
        money: +200,
        san: -10
      } 
    }
  },
  'DEL_S3_K_RAT_KING_FINAL': {
    id: 'DEL_S3_K_RAT_KING_FINAL',
    text: '打破了所有记录，同时接30单。30个订单像30个诅咒，每个都在消耗你的生命。你看着手机屏幕，你可能真的在自杀。但自杀的，是你，还是这个系统？你继续接单，但你的手在抖。',
    visualStyle: 'delivery',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.RAT_KING] },
    leftChoice: { 
      text: '继续接！我是卷王！', 
      nextCardId: '', 
      effects: { 
        money: +1000,
        hair: -20,
        san: -30
      } 
    },
    rightChoice: { 
      text: '停止，我累了', 
      nextCardId: '', 
      effects: { 
        money: +300,
        san: +30
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (The End)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'DEL_S4_N_REFLECTION': {
    id: 'DEL_S4_N_REFLECTION',
    text: '站在城市的高处，下面的车流。你看着那些车，你送了多少单？你走了多少路？你还是你吗？你看着镜子里的自己，你可能已经不是你了。你成了数据的一部分，也成了城市的一部分。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续思考，找答案', 
      nextCardId: '', 
      effects: { money: +100, san: +20 } 
    },
    rightChoice: { 
      text: '停止思考，继续送餐', 
      nextCardId: '', 
      effects: { money: +200, san: -5 } 
    }
  },
  'DEL_S4_N_LEGACY': {
    id: 'DEL_S4_N_LEGACY',
    text: '成了外卖界的传说。新来的外卖员都在学你。你看着他们，你可能害了他们。但害了他们的，是你，还是这个系统？你开始怀疑，但你还是继续教他们。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '教他们，传承经验', 
      nextCardId: '', 
      effects: { money: +200, reputation: +30, san: +15 } 
    },
    rightChoice: { 
      text: '保持距离，各送各的', 
      nextCardId: '', 
      effects: { money: +200, san: +5 } 
    }
  },
  'DEL_S4_N_FUTURE': {
    id: 'DEL_S4_N_FUTURE',
    text: '未来。你看着镜子里的自己，你可能永远都在送外卖，直到你送不动为止。但至少，你还有外卖可以送。你继续送，但你的速度慢了。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '继续送，这是我的路', 
      nextCardId: '', 
      effects: { money: +200, san: +10 } 
    },
    rightChoice: { 
      text: '寻找新路，改变人生', 
      nextCardId: '', 
      effects: { money: -200, san: +20 } 
    }
  },
  'DEL_S4_N_MEME': {
    id: 'DEL_S4_N_MEME',
    text: '成了网络梗的永恒传说。有人把你P成了各种表情包，配文"外卖员的速度，设计师的头发"。你看着那些表情包，你成神了。但火的不是你，是那个梗。你成了梗的一部分，也成了永恒。',
    visualStyle: 'livestream',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.MEME_LEGEND] },
    leftChoice: { 
      text: '享受，我是传说！', 
      nextCardId: '', 
      effects: { money: +300, reputation: +20, san: -5 } 
    },
    rightChoice: { 
      text: '保持低调，继续送餐', 
      nextCardId: '', 
      effects: { money: +200, san: +10 } 
    }
  },
  'DEL_S4_N_FAMILY': {
    id: 'DEL_S4_N_FAMILY',
    text: '回家，发现家人都在等你。"你辛苦了。"他们说。你看着他们，他们看着你。他们的眼神里写满了关心，你的眼神里写满了疲惫。你们对视了3秒，然后你哭了。',
    visualStyle: 'home',
    leftChoice: { 
      text: '跟家人聊天，多待一会', 
      nextCardId: '', 
      effects: { money: -200, san: +30 } 
    },
    rightChoice: { 
      text: '快速离开，继续送餐', 
      nextCardId: '', 
      effects: { money: +300, san: -10 } 
    }
  },
  'DEL_S4_N_OLD_CUSTOMER': {
    id: 'DEL_S4_N_OLD_CUSTOMER',
    text: '送餐到一个老客户家。"你还记得我吗？"他问。你看着他，他看着你。他的眼神里写满了期待，你的眼神里写满了迷茫。你们对视了3秒，然后你笑了。',
    visualStyle: 'home',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.CUSTOMER_WHISPERER] },
    leftChoice: { 
      text: '跟他聊天，回忆过去', 
      nextCardId: '', 
      effects: { money: +100, reputation: +15, san: +20 } 
    },
    rightChoice: { 
      text: '快速送完，继续接单', 
      nextCardId: '', 
      effects: { money: +200, san: -5 } 
    }
  },
  'DEL_S4_N_WEATHER': {
    id: 'DEL_S4_N_WEATHER',
    text: '天气。你看着天空，你和天气已经成了朋友，因为你们每天都在见面。你看着那朵云，它看着你。你们对视了3秒，然后它开始下雨。你继续在雨里送，但你的头发开始掉了。',
    visualStyle: 'chaos',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.RAIN_MASTER] },
    leftChoice: { 
      text: '继续在雨里送，我是雨神！', 
      nextCardId: '', 
      effects: { money: +300, hair: -5, san: -5 } 
    },
    rightChoice: { 
      text: '正常送，不搞玄学', 
      nextCardId: '', 
      effects: { money: +200, san: +10 } 
    }
  },
  'DEL_S4_N_PLATFORM': {
    id: 'DEL_S4_N_PLATFORM',
    text: '平台改了算法。新算法要求你"无视物理定律"抄近道。你看着那个提示，算法可能真的疯了。但疯了的，是算法，还是你？你开始寻找虫洞，但你没找到。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '寻找虫洞！', 
      nextCardId: '', 
      effects: { money: +200, san: -15 } 
    },
    rightChoice: { 
      text: '老实跑，超时就超时', 
      nextCardId: '', 
      effects: { money: -100, san: +15 } 
    }
  },
  'DEL_S4_N_DREAM': {
    id: 'DEL_S4_N_DREAM',
    text: '做了个梦，梦见自己还在送外卖。醒来，发现你还在送外卖。你看着镜子里的自己，你可能真的在梦里。但梦里的，是你，还是这个世界？你继续送，但你的速度慢了。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续送，这是现实', 
      nextCardId: '', 
      effects: { money: +200, san: -10 } 
    },
    rightChoice: { 
      text: '停止，我要醒来', 
      nextCardId: '', 
      effects: { money: -200, san: +25 } 
    }
  },
  'DEL_S4_N_RETURN': {
    id: 'DEL_S4_N_RETURN',
    text: '送餐路过你以前的公司。那栋楼还在那里。你看着那扇窗，里面走出来一个设计师。你看着他们，他们看着你。你已经自由了，但也失去了所有。你们对视了3秒，然后你走了。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '进去看看，回忆过去', 
      nextCardId: '', 
      effects: { money: -100, san: +15 } 
    },
    rightChoice: { 
      text: '快速离开，不想回忆', 
      nextCardId: '', 
      effects: { money: +200, san: -5 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'DEL_S4_K_FINAL_CHOICE': {
    id: 'DEL_S4_K_FINAL_CHOICE',
    text: '站在人生的十字路口。左边是继续送外卖，右边是寻找新路。你看着那两条路，这是你的选择。但选择的，是你，还是命运？你开始怀疑，但你还是选择了。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续送外卖，这是我的路', 
      nextCardId: '', 
      effects: { money: +300, san: +10 } 
    },
    rightChoice: { 
      text: '寻找新路，改变人生', 
      nextCardId: '', 
      effects: { money: -300, san: +30 } 
    }
  },
  'DEL_S4_K_LEGEND': {
    id: 'DEL_S4_K_LEGEND',
    text: '成了外卖界的永恒传说。新来的外卖员都在传你的故事："那个送餐超快的外卖员"。你听着那些故事，你可能真的成神了。但神的，是你，还是那个传说？你继续送，但你的速度慢了。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '享受，我是传说！', 
      nextCardId: '', 
      effects: { money: +500, reputation: +50, san: -10 } 
    },
    rightChoice: { 
      text: '保持低调，继续送餐', 
      nextCardId: '', 
      effects: { money: +300, reputation: +10, san: +15 } 
    }
  },
  'DEL_S4_K_HERO_MOMENT': {
    id: 'DEL_S4_K_HERO_MOMENT',
    text: '成了城市英雄。救了100个人，但每次救人都会被差评。你看着那些差评，你可能真的做错了。但错的，是你，还是这个系统？你开始怀疑，但你还是继续救人。',
    visualStyle: 'street',
    prerequisites: { requiredFlags: [FLAGS.DELIVERY.HERO] },
    leftChoice: { 
      text: '继续救人，差评无所谓', 
      nextCardId: '', 
      effects: { 
        money: -500,
        reputation: +200,
        san: +50
      } 
    },
    rightChoice: { 
      text: '停止救人，专注送餐', 
      nextCardId: '', 
      effects: { 
        money: +500,
        reputation: -50,
        san: -20
      } 
    }
  },
  'DEL_S4_K_EXIT': {
    id: 'DEL_S4_K_EXIT',
    text: '决定退出外卖行业。你看着那个外卖箱，你送了多少单？你走了多少路？你还是你吗？你看着镜子里的自己，你可能已经不是你了。你成了数据的一部分，也成了过去的一部分。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '把外卖箱捐给博物馆', 
      nextCardId: '', 
      effects: { money: -100, reputation: +30, san: +30 } 
    },
    rightChoice: { 
      text: '把外卖箱卖掉，换钱', 
      nextCardId: '', 
      effects: { money: +200, san: -10 } 
    }
  },
};
