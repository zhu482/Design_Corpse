import { Scenario } from '@/types';
import { FLAGS } from '../../flags';

export const MEGA_APP_SCENARIOS: Record<string, Scenario> = {
  // ============================================================================
  // STAGE 1: 二进宫 (外包生涯开始)
  // ============================================================================
  
  // 普通卡 1: 工牌歧视
  'MEGA_S1_N_BADGE': {
    id: 'MEGA_S1_N_BADGE',
    text: '入职第一天。HR发给你一张绿色的工牌，而正式员工是蓝色的。保安大哥盯着你的绿牌，眼神像在看贼。',
    visualStyle: 'street', // 暂时用 street 或 corporate
    leftChoice: { 
      text: '低头快速通过', 
      nextCardId: '', 
      effects: { san: -5, reputation: -2 } 
    },
    rightChoice: { 
      text: '昂首挺胸', 
      nextCardId: '', 
      effects: { san: +2, reputation: -5 } // 可能会被保安拦下尴尬
    }
  },

  // 普通卡 2: 权限不足
  'MEGA_S1_N_ACCESS': {
    id: 'MEGA_S1_N_ACCESS',
    text: '你需要查阅设计规范，但Wiki权限申请卡在“外包接口人”那里三天了。进度条纹丝不动。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '借正式员工账号', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } // 风险操作
    },
    rightChoice: { 
      text: '凭感觉瞎做', 
      nextCardId: '', 
      effects: { money: +0, reputation: -10 } 
    }
  },

  // 普通卡 3: 下午茶
  'MEGA_S1_N_TEA': {
    id: 'MEGA_S1_N_TEA',
    text: '行政推着满载蛋糕的车经过。你刚伸出手，阿姨微笑着说：“同学，这是正式员工福利哦。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '假装伸懒腰', 
      nextCardId: '', 
      effects: { san: -10, hair: -1 } // 尴尬癌犯了
    },
    rightChoice: { 
      text: '自己买泡面', 
      nextCardId: '', 
      effects: { money: -5, san: +5 } 
    }
  },

  // 普通卡 4: 没报销
  'MEGA_S1_N_LATE': {
    id: 'MEGA_S1_N_LATE',
    text: '加班到凌晨1点。正式员工都在用企业滴滴，你打开打车软件，看着预估费120元陷入沉思。',
    visualStyle: 'street',
    leftChoice: { 
      text: '咬牙打车', 
      nextCardId: '', 
      effects: { money: -120, san: +5 } 
    },
    rightChoice: { 
      text: '睡公司折叠床', 
      nextCardId: '', 
      effects: { money: +0, san: -15, hair: -5 } 
    }
  },

  // 普通卡 5: 团建AA
  'MEGA_S1_N_AA': {
    id: 'MEGA_S1_N_AA',
    text: '部门去吃日料，人均800。结账时行政在群里发了收款码：“外包同学记得转账哦”。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '含泪转账', 
      nextCardId: '', 
      effects: { money: -800, san: -10 } 
    },
    rightChoice: { 
      text: '装网卡没看见', 
      nextCardId: '', 
      effects: { reputation: -10, san: +5 } 
    }
  },

  // 普通卡 6: 节日礼盒
  'MEGA_S1_N_GIFT': {
    id: 'MEGA_S1_N_GIFT',
    text: '中秋节，正式员工人手一个精致的月饼礼盒。HR路过你：“哎呀，外包的预算没批下来，给你个苹果吧”。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '笑着接下', 
      nextCardId: '', 
      effects: { san: -5, reputation: +2 } 
    },
    rightChoice: { 
      text: '我不吃苹果', 
      nextCardId: '', 
      effects: { reputation: -5, san: +5 } 
    }
  },

  // 普通卡 7: 内网权限
  'MEGA_S1_N_WIFI': {
    id: 'MEGA_S1_N_WIFI',
    text: '你想上StackOverflow查个报错，发现外包WiFi屏蔽了所有技术论坛，只能上百度。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '用手机热点', 
      nextCardId: '', 
      effects: { money: -50, san: +5 } 
    },
    rightChoice: { 
      text: '百度就百度吧', 
      nextCardId: '', 
      effects: { san: -10, hair: -2 } 
    }
  },

  // 普通卡 8: 健身房
  'MEGA_S1_N_GYM': {
    id: 'MEGA_S1_N_GYM',
    text: '下班路过公司健身房，里面器械高档。保安拦住你：“工牌刷不开吧？这只对内开放。”',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '公园夜跑', 
      nextCardId: '', 
      effects: { san: +5, money: +0 } 
    },
    rightChoice: { 
      text: '办张卡去隔壁', 
      nextCardId: '', 
      effects: { money: -200, san: +10 } 
    }
  },

  // 普通卡 9: 免费晚餐
  'MEGA_S1_N_DINNER': {
    id: 'MEGA_S1_N_DINNER',
    text: '公司食堂8点后免费。你7:59去排队，阿姨说：“外包不享受餐补，要刷卡20元。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '吃泡面', 
      nextCardId: '', 
      effects: { money: -5, san: -5 } 
    },
    rightChoice: { 
      text: '怒刷20元', 
      nextCardId: '', 
      effects: { money: -20, san: +5 } 
    }
  },

  // 普通卡 10: 周报焦虑
  'MEGA_S1_N_REPORT': {
    id: 'MEGA_S1_N_REPORT',
    text: '周五写周报，发现没干什么实质性的活，全是帮正式员工找素材、扣图、排版。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '润色一下(编)', 
      nextCardId: '', 
      effects: { hair: -5, reputation: +5 } 
    },
    rightChoice: { 
      text: '实话实说', 
      nextCardId: '', 
      effects: { reputation: -10, san: +5 } 
    }
  },

  // 关键卡: 画饼
  'MEGA_S1_K_PROMISE': {
    id: 'MEGA_S1_K_PROMISE',
    text: 'P7组长拍着你的肩膀，眼神诚恳：“只要这项目上线没问题，明年HC下来，我第一个推荐你转正。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '老大我信你！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.LICK_DOG,
        san: +10,
        money: +0 
      } 
    },
    rightChoice: { 
      text: '呵呵(敷衍)', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.FISH_TOUCHER,
        san: +5,
        reputation: -5
      } 
    }
  },

  // 关键卡: 背锅侠初现
  'MEGA_S1_K_SIGN': {
    id: 'MEGA_S1_K_SIGN',
    text: '项目上线前，组长让你在风险承诺书上签字。他说：“流程需要，我级别太高不方便签。”',
    visualStyle: 'noir',
    leftChoice: { 
      text: '听话签字', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.LICK_DOG,
        reputation: +5,
        san: -10
      } 
    },
    rightChoice: { 
      text: '找理由推脱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.FISH_TOUCHER,
        reputation: -10,
        san: +5
      } 
    }
  },

  // 关键卡: 紧急加班 (Stage 1 Key Card 3)
  'MEGA_S1_K_URGENT': {
    id: 'MEGA_S1_K_URGENT',
    text: '周日凌晨3点，服务器崩了。正式员工电话打不通，CTO直接打给了你。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '立刻响应', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.LICK_DOG,
        hair: -10,
        reputation: +10
      } 
    },
    rightChoice: { 
      text: '假装没听见', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.FISH_TOUCHER,
        san: +10,
        money: -100 // 可能会被扣绩效
      } 
    }
  },

  // 关键卡: 咖啡跑腿 (Stage 1 Key Card 4)
  'MEGA_S1_K_COFFEE': {
    id: 'MEGA_S1_K_COFFEE',
    text: '部门开会，所有人都有咖啡，除了你。总监让你去星巴克帮大家买，没提钱的事。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '垫钱买', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.LICK_DOG,
        money: -300,
        reputation: +5
      } 
    },
    rightChoice: { 
      text: '我要写代码', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.FISH_TOUCHER,
        reputation: -10,
        san: +5
      } 
    }
  },

  // ============================================================================
  // STAGE 2: 进击的背锅侠 (外包的进阶修养)
  // ============================================================================

  // 普通卡 1: 独自上线
  'MEGA_S2_N_DEPLOY': {
    id: 'MEGA_S2_N_DEPLOY',
    text: '周五晚上上线，正式员工都去团建吃海底捞了，留你一个人守着监控。突然报警群红了一片。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '电话轰炸组长', 
      nextCardId: '', 
      effects: { reputation: -5, san: -5 } // 扫兴
    },
    rightChoice: { 
      text: '手动回滚代码', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.TECH_BACKBONE,
        reputation: +10, 
        hair: -5 
      } 
    }
  },

  // 普通卡 2: 甩锅大会
  'MEGA_S2_N_MEETING': {
    id: 'MEGA_S2_N_MEETING',
    text: '复盘会上，P8总监质问进度为何延期。你的P7组长沉默不语，并不经意地瞥了你一眼。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '主动认错背锅', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.POT_HOLDER,
        money: +20, // 可能会给点辛苦费
        san: -10 
      } 
    },
    rightChoice: { 
      text: '拿出排期表对质', 
      nextCardId: '', 
      effects: { reputation: -20, san: +10 } // 得罪领导
    }
  },

  // 普通卡 3: 猎头电话
  'MEGA_S2_N_HEADHUNT': {
    id: 'MEGA_S2_N_HEADHUNT',
    text: '猎头兴奋地推荐“大厂正式编制”机会。你一问JD描述，发现就是你现在的职位，而且薪资更低。',
    visualStyle: 'street',
    leftChoice: { 
      text: '挂断拉黑', 
      nextCardId: '', 
      effects: { san: -2 } 
    },
    rightChoice: { 
      text: '问问能给多少', 
      nextCardId: '', 
      effects: { san: -10 } // 受到暴击
    }
  },

  // 普通卡 4: 挖墙脚
  'MEGA_S2_N_TRANSFER': {
    id: 'MEGA_S2_N_TRANSFER',
    text: '隔壁组Leader私下找你：“我看你活好话少，不如转到我们组的外包公司？每人头多给500。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '有奶便是娘', 
      nextCardId: '', 
      effects: { money: +5, reputation: -5 } 
    },
    rightChoice: { 
      text: '忠诚！(懒得动)', 
      nextCardId: '', 
      effects: { san: +2 } 
    }
  },

  // 普通卡 5: 年度体检
  'MEGA_S2_N_CHECKUP': {
    id: 'MEGA_S2_N_CHECKUP',
    text: '公司组织年度体检，正式员工去私立高端诊所，你拿着单子走进了社区卫生服务中心。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '自费加项', 
      nextCardId: '', 
      effects: { money: -200, san: +5 } 
    },
    rightChoice: { 
      text: '随便测测', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },

  // 普通卡 6: 年会抽奖
  'MEGA_S2_N_LOTTERY': {
    id: 'MEGA_S2_N_LOTTERY',
    text: '年会大屏幕上滚到了你的名字！特等奖！HR跑来尴尬地说：“系统Bug，外包数据没剔除干净...”',
    visualStyle: 'event',
    leftChoice: { 
      text: '当场掀桌子', 
      nextCardId: '', 
      effects: { reputation: -20, san: +20 } 
    },
    rightChoice: { 
      text: '强颜欢笑', 
      nextCardId: '', 
      effects: { san: -20, reputation: +5 } 
    }
  },

  // 普通卡 7: 工位调整
  'MEGA_S2_N_SEAT': {
    id: 'MEGA_S2_N_SEAT',
    text: '新来了一批校招生，工位不够了。行政指了指厕所旁边的过道：“你先坐这儿过渡一下。”',
    visualStyle: 'street',
    leftChoice: { 
      text: '自带香薰', 
      nextCardId: '', 
      effects: { money: -50, san: -5 } 
    },
    rightChoice: { 
      text: '天天去会议室', 
      nextCardId: '', 
      effects: { reputation: -5, san: +5 } 
    }
  },

  // 普通卡 8: 报销单退回
  'MEGA_S2_N_REIMBURSE': {
    id: 'MEGA_S2_N_REIMBURSE',
    text: '财务退回了你所有的报销单，理由是“发票抬头写了母公司，外包应该写人力公司”。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '重开一遍', 
      nextCardId: '', 
      effects: { san: -10, money: -20 } // 手续费
    },
    rightChoice: { 
      text: '撕了不要了', 
      nextCardId: '', 
      effects: { money: -500, san: +5 } 
    }
  },

  // 普通卡 9: 团建看包
  'MEGA_S2_N_BAG': {
    id: 'MEGA_S2_N_BAG',
    text: '部门去玩密室逃脱，大家进去了，让你在门口看包。',
    visualStyle: 'street',
    leftChoice: { 
      text: '尽职看包', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    },
    rightChoice: { 
      text: '偷吃零食', 
      nextCardId: '', 
      effects: { san: +10, money: +0 } 
    }
  },

  // 普通卡 10: 朋友圈屏蔽
  'MEGA_S2_N_MOMENT': {
    id: 'MEGA_S2_N_MOMENT',
    text: '你发现带你的师兄发朋友圈屏蔽了你，但他忘了屏蔽另一个外包，被你看到了。',
    visualStyle: 'street',
    leftChoice: { 
      text: '装不知道', 
      nextCardId: '', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '点赞提醒他', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },

  // 关键卡: 裁员潮
  'MEGA_S2_K_CRISIS': {
    id: 'MEGA_S2_K_CRISIS',
    text: '寒气传递到了每个人。虽然传言“先裁外包”，但因为你性价比极高，组长暗示你要承担离职同事的活。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '卷王之王！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CORPORATE_SLAVE,
        hair: -10,
        money: +50
      } 
    },
    rightChoice: { 
      text: '准备提桶跑路', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        san: +10,
        reputation: -10
      } 
    }
  },

  // 关键卡: 站队时刻
  'MEGA_S2_K_FACTION': {
    id: 'MEGA_S2_K_FACTION',
    text: '两个P8总监在会议室吵翻了，都想拉你这个“好用的工具人”做炮灰。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '投靠强势方', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.POT_HOLDER,
        reputation: -5,
        money: +20
      } 
    },
    rightChoice: { 
      text: '保持中立', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.TECH_BACKBONE,
        reputation: +5,
        san: -5
      } 
    }
  },

  // 关键卡: 秘密泄露 (Stage 2 Key Card 3)
  'MEGA_S2_K_LEAK': {
    id: 'MEGA_S2_K_LEAK',
    text: '你在打印机里发现了P9的工资条，月薪是你的一年工资。旁边还有个碎纸机。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '拍照发匿名区', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        reputation: -20,
        san: +20
      } 
    },
    rightChoice: { 
      text: '碎掉它', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CORPORATE_SLAVE,
        san: -5,
        reputation: +5
      } 
    }
  },

  // 关键卡: 恋爱绯闻 (Stage 2 Key Card 4)
  'MEGA_S2_K_LOVE': {
    id: 'MEGA_S2_K_LOVE',
    text: '隔壁组的实习生对你有好感，经常给你带早餐。但公司规定“外包和正式员工禁止恋爱”。',
    visualStyle: 'love',
    leftChoice: { 
      text: '地下恋情', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        san: +20,
        money: -50
      } 
    },
    rightChoice: { 
      text: '拒绝(我是外包)', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CORPORATE_SLAVE,
        san: -10,
        hair: -2
      } 
    }
  },

  // ============================================================================
  // STAGE 3: 转正的诱惑 (The Promise)
  // ============================================================================

  // 普通卡 1: 阿里味儿
  'MEGA_S3_N_CULTURE': {
    id: 'MEGA_S3_N_CULTURE',
    text: 'HR找你谈话，说你的“大厂味儿”不够。需要多在周报里写“赋能、抓手、沉淀、闭环”。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '开始写八股文', 
      nextCardId: '', 
      effects: { 
        san: -10, 
        reputation: +5,
        setFlag: FLAGS.MEGA_APP.CULTURE_FIT 
      } 
    },
    rightChoice: { 
      text: '坚持写人话', 
      nextCardId: '', 
      effects: { reputation: -10, san: +5 } 
    }
  },

  // 普通卡 2: 导师跑路
  'MEGA_S3_N_MENTOR': {
    id: 'MEGA_S3_N_MENTOR',
    text: '一直带你的师兄离职去卖保险了。临走前他悄悄告诉你：“转正名额是假的，快跑。”',
    visualStyle: 'street',
    leftChoice: { 
      text: '不信谣不传谣', 
      nextCardId: '', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '动摇了...', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 3: 卷王之王
  'MEGA_S3_N_OVERTIME_KING': {
    id: 'MEGA_S3_N_OVERTIME_KING',
    text: '为了表现，你连续一个月住在公司。保安都认识你了，给你留了最好的折叠床位。',
    visualStyle: 'street',
    leftChoice: { 
      text: '继续卷！', 
      nextCardId: '', 
      effects: { hair: -20, money: +0 } 
    },
    rightChoice: { 
      text: '休息一天', 
      nextCardId: '', 
      effects: { reputation: -5, san: +5 } 
    }
  },

  // 普通卡 4: 远程团建
  'MEGA_S3_N_TEAMBUILD': {
    id: 'MEGA_S3_N_TEAMBUILD',
    text: '组内正式员工去日本团建，外包不去。但你需要帮他们做攻略，还要远程支持紧急需求。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '边哭边做', 
      nextCardId: '', 
      effects: { san: -20 } 
    },
    rightChoice: { 
      text: '假装断网', 
      nextCardId: '', 
      effects: { reputation: -20, san: +20 } 
    }
  },

  // 普通卡 5: 汇报PPT
  'MEGA_S3_N_PPT': {
    id: 'MEGA_S3_N_PPT',
    text: '你的方案被P8总监拿去向P9汇报，署名只有他自己。他在会上说：“这是我昨晚通宵想出来的。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '忍了，我是影子', 
      nextCardId: '', 
      effects: { san: -10, money: +50 } // 私下发红包
    },
    rightChoice: { 
      text: '匿名邮件举报', 
      nextCardId: '', 
      effects: { reputation: -20, san: +10 } 
    }
  },

  // 普通卡 6: 晋升答辩
  'MEGA_S3_N_PROMOTION': {
    id: 'MEGA_S3_N_PROMOTION',
    text: '虽然你是外包，但也可以参加“外包晋升答辩”，涨薪200块。评委是三个不认识的P6。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '精心准备', 
      nextCardId: '', 
      effects: { hair: -5, money: +200 } 
    },
    rightChoice: { 
      text: '糊弄一下', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 7: 团购房
  'MEGA_S3_N_HOUSE': {
    id: 'MEGA_S3_N_HOUSE',
    text: '公司推出了“人才房”福利，首付只需一成。细则第一行：仅限正式员工P6及以上。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '看一眼就删', 
      nextCardId: '', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '转发给爸妈看', 
      nextCardId: '', 
      effects: { san: -20 } 
    }
  },

  // 普通卡 8: 猎头再临
  'MEGA_S3_N_HEADHUNT_2': {
    id: 'MEGA_S3_N_HEADHUNT_2',
    text: '这次猎头推荐的是“某独角兽公司的正式员工”，但要去非洲驻场开发。',
    visualStyle: 'street',
    leftChoice: { 
      text: '去！富贵险中求', 
      nextCardId: '', 
      effects: { money: +2000, san: -20 } 
    },
    rightChoice: { 
      text: '不去，怕狮子', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 9: 35岁危机
  'MEGA_S3_N_AGE': {
    id: 'MEGA_S3_N_AGE',
    text: '隔壁工位的大哥35岁生日当天被劝退了。你看着自己30岁的身份证发呆。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '开始存钱', 
      nextCardId: '', 
      effects: { money: -100, san: +5 } 
    },
    rightChoice: { 
      text: '及时行乐', 
      nextCardId: '', 
      effects: { money: -500, san: +10 } 
    }
  },

  // 普通卡 10: 节日加班
  'MEGA_S3_N_HOLIDAY': {
    id: 'MEGA_S3_N_HOLIDAY',
    text: '除夕夜，服务器扩容。你一个人在空荡荡的工区吃饺子，只有保安陪你。',
    visualStyle: 'street',
    leftChoice: { 
      text: '给妈打个电话', 
      nextCardId: '', 
      effects: { san: +10 } 
    },
    rightChoice: { 
      text: '发朋友圈卖惨', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    }
  },

  // 关键卡: 侮辱性Offer
  'MEGA_S3_K_OFFER': {
    id: 'MEGA_S3_K_OFFER',
    text: '经过两年的“考察”，HR终于给了你转正Offer。薪资涨幅0%，职级P5（应届生水平）。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '感恩戴德接受', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CORPORATE_SLAVE,
        san: -20,
        money: +5 // 象征性涨一点
      } 
    },
    rightChoice: { 
      text: '这是羞辱！拒了！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        san: +50,
        reputation: +10
      } 
    }
  },

  // 关键卡: 高层斗争 (Stage 3 Key Card 2)
  'MEGA_S3_K_POWER': {
    id: 'MEGA_S3_K_POWER',
    text: '你的P8总监被架空了，新来的空降兵要清洗旧部。你是P8的人。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '赶紧表忠心', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.LICK_DOG,
        reputation: -20,
        san: -10
      } 
    },
    rightChoice: { 
      text: '陪总监离职', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        reputation: +20,
        money: -200 // 离职空窗期
      } 
    }
  },

  // 关键卡: 核心代码 (Stage 3 Key Card 3)
  'MEGA_S3_K_CODE': {
    id: 'MEGA_S3_K_CODE',
    text: '正式员工写的核心模块全是Bug，只有你能修。但修好了功劳是他的，修不好锅是你的。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '帮他修好', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.TECH_BACKBONE,
        reputation: +10,
        hair: -10
      } 
    },
    rightChoice: { 
      text: '留个后门', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        san: +20,
        reputation: -10
      } 
    }
  },

  // 关键卡: 价值观培训 (Stage 3 Key Card 4)
  'MEGA_S3_K_VALUES': {
    id: 'MEGA_S3_K_VALUES',
    text: '全员价值观培训，要对着创始人照片宣誓“客户第一”。你看到有人感动哭了。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '我也哭！(演技)', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CULTURE_FIT,
        money: +50, // 优秀学员奖
        san: -10
      } 
    },
    rightChoice: { 
      text: '面无表情', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        reputation: -5
      } 
    }
  },

  // ============================================================================
  // STAGE 4: 终局 (The Final Choice)
  // ============================================================================

  // 普通卡: 镜中人
  'MEGA_S4_N_REFLECTION': {
    id: 'MEGA_S4_N_REFLECTION',
    text: '你看着镜子里的自己：发际线后移，黑眼圈浓重，但胸前挂着蓝色的工牌（或者还是绿的）。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '值得吗？', 
      nextCardId: '', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '这就是成功！', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 2: 最后的晚餐
  'MEGA_S4_N_LAST_MEAL': {
    id: 'MEGA_S4_N_LAST_MEAL',
    text: '这可能是你在公司的最后一顿饭。食堂今天居然有龙虾，但你吃不出味道。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '打包带走', 
      nextCardId: '', 
      effects: { money: +50, reputation: -5 } 
    },
    rightChoice: { 
      text: '慢慢吃', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 3: 离职流程
  'MEGA_S4_N_RESIGN': {
    id: 'MEGA_S4_N_RESIGN',
    text: 'HR发来离职流程，要盖12个章。每个部门的人都在踢皮球。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '发飙投诉', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    },
    rightChoice: { 
      text: '卑微求人', 
      nextCardId: '', 
      effects: { san: -10 } 
    }
  },

  // 普通卡 4: 竞业协议
  'MEGA_S4_N_COMPETE': {
    id: 'MEGA_S4_N_COMPETE',
    text: '离职面谈，HR拿出一份竞业协议：“签了这个，每月给你发2000，两年内不能去互联网公司。”',
    visualStyle: 'noir',
    leftChoice: { 
      text: '签！带薪休假', 
      nextCardId: '', 
      effects: { money: +2000, san: +20 } 
    },
    rightChoice: { 
      text: '不签！我要工作', 
      nextCardId: '', 
      effects: { reputation: +5 } 
    }
  },

  // 普通卡 5: 同事告别
  'MEGA_S4_N_FAREWELL': {
    id: 'MEGA_S4_N_FAREWELL',
    text: '你在群里发了告别红包，只有几个人领了，没人说话。那个经常让你带咖啡的总监秒抢。',
    visualStyle: 'street',
    leftChoice: { 
      text: '退群拉黑', 
      nextCardId: '', 
      effects: { san: +10 } 
    },
    rightChoice: { 
      text: '默默退群', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },

  // 普通卡 6: 工卡回收
  'MEGA_S4_N_CARD': {
    id: 'MEGA_S4_N_CARD',
    text: '行政收回了你的工卡。那张塑料卡片是你在这里唯一的证明。',
    visualStyle: 'street',
    leftChoice: { 
      text: '拍照留念', 
      nextCardId: '', 
      effects: { san: +5 } 
    },
    rightChoice: { 
      text: '扔给TA', 
      nextCardId: '', 
      effects: { reputation: -5, san: +5 } 
    }
  },

  // 普通卡 7: 下一站
  'MEGA_S4_N_NEXT': {
    id: 'MEGA_S4_N_NEXT',
    text: '站在公司楼下，看着依然灯火通明的写字楼。你该去哪里？',
    visualStyle: 'street',
    leftChoice: { 
      text: '回家睡觉', 
      nextCardId: '', 
      effects: { san: +10 } 
    },
    rightChoice: { 
      text: '去酒吧买醉', 
      nextCardId: '', 
      effects: { money: -500, san: +5 } 
    }
  },

  // 普通卡 8: 股票解禁
  'MEGA_S4_N_STOCK': {
    id: 'MEGA_S4_N_STOCK',
    text: '听说公司股票解禁了，但股价跌了90%。还好你没有期权。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '幸灾乐祸', 
      nextCardId: '', 
      effects: { san: +10 } 
    },
    rightChoice: { 
      text: '替老板心疼', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    }
  },

  // 普通卡 9: 以前的Bug
  'MEGA_S4_N_BUG': {
    id: 'MEGA_S4_N_BUG',
    text: '离职群里有人@你：“以前那个Bug又出现了，你能不能回来修一下？”',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '按天收费！', 
      nextCardId: '', 
      effects: { money: +1000, reputation: -5 } 
    },
    rightChoice: { 
      text: '拉黑勿扰', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },

  // 普通卡 10: 新的开始
  'MEGA_S4_N_START': {
    id: 'MEGA_S4_N_START',
    text: '阳光洒在脸上。没有打卡机，没有周报，没有Pua。你是自由的。',
    visualStyle: 'street',
    leftChoice: { 
      text: '深呼吸', 
      nextCardId: '', 
      effects: { san: +20 } 
    },
    rightChoice: { 
      text: '有些不习惯', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },

  // 关键卡: 最终抉择 (触发结局)
  'MEGA_S4_K_FINAL': {
    id: 'MEGA_S4_K_FINAL',
    text: '这就是大厂外包的终点吗？你在电梯里看着不断跳动的数字。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '继续苟着', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.MEGA_APP.AWAKENED } 
    },
    rightChoice: { 
      text: '彻底爆发', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.MEGA_APP.AWAKENED } 
    }
  },

  // 关键卡: 续约谈判 (Stage 4 Key Card 2)
  'MEGA_S4_K_RENEW': {
    id: 'MEGA_S4_K_RENEW',
    text: '合同到期了，HR说：“今年形势不好，续约只能降薪10%，或者转去更边缘的部门。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '降薪留任', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.CORPORATE_SLAVE,
        money: -100,
        san: -20
      } 
    },
    rightChoice: { 
      text: '不续了！', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        san: +20,
        money: -500
      } 
    }
  },

  // 关键卡: 致命Bug (Stage 4 Key Card 3)
  'MEGA_S4_K_CRASH': {
    id: 'MEGA_S4_K_CRASH',
    text: '你在核心代码里发现了一个逻辑炸弹，如果不修，双11当天会瘫痪。修了可能背锅。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '默默修好', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.TECH_BACKBONE,
        hair: -20,
        reputation: +10
      } 
    },
    rightChoice: { 
      text: '假装没看见', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.FISH_TOUCHER,
        san: +10
      } 
    }
  },

  // 关键卡: 猎头诱惑 (Stage 4 Key Card 4)
  'MEGA_S4_K_HUNT': {
    id: 'MEGA_S4_K_HUNT',
    text: '竞品公司开出三倍薪资挖你，条件是带走这边的核心数据。这是犯罪。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '富贵险中求', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.REBEL,
        money: +5000,
        reputation: -50
      } 
    },
    rightChoice: { 
      text: '严词拒绝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.MEGA_APP.TECH_BACKBONE,
        reputation: +20,
        san: +5
      } 
    }
  },

  // ============================================================================
  // ENDINGS
  // ============================================================================
  
  'WIN_OFFICIAL_STAFF': {
    id: 'WIN_OFFICIAL_STAFF',
    text: '【结局：新晋螺丝钉】\n你终于转正了。虽然只是P5，虽然工资没涨，但你有了蓝牌。你成为了这个庞大机器中一颗合规的螺丝钉。',
    visualStyle: 'corporate',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_FREEDOM': {
    id: 'WIN_FREEDOM',
    text: '【结局：自由解脱】\n你在转正答辩上把PPT甩在总监脸上。那一刻，你觉得你是整个园区最靓的仔。外包？去他的吧。',
    visualStyle: 'street',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_TECH_EXPERT': {
    id: 'WIN_TECH_EXPERT',
    text: '【结局：技术大牛】\n你因为技术太强，被隔壁独角兽高薪挖走。这次是正经的Senior Title。大厂外包的经历，成为了你简历上的一段传奇。',
    visualStyle: 'cyber',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_MEGA_STARTUP': {
    id: 'WIN_MEGA_STARTUP',
    text: '【结局：外包之王】\n你受够了中间商赚差价，自己开了一家外包公司，把以前的兄弟们都招了进来。现在轮到你给甲方画饼了。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_MEGA_ICU': {
    id: 'WIN_MEGA_ICU',
    text: '【结局：以命换钱】\n你赚到了首付，但身体垮了。ICU一天的费用刚好是你一天的工资。你躺在病床上，看着天花板发呆。',
    visualStyle: 'hospital',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_MEGA_BLACKLIST': {
    id: 'WIN_MEGA_BLACKLIST',
    text: '【结局：行业黑名单】\n因为泄露商业机密（或被栽赃），你被整个互联网行业封杀了。HR系统里你的名字是红色的。',
    visualStyle: 'noir',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_MEGA_FISH': {
    id: 'WIN_MEGA_FISH',
    text: '【结局：摸鱼宗师】\n你在外包岗位上混了5年，换了8个组，从未转正也从未被裁。你掌握了在大厂生存的最高智慧：隐身。',
    visualStyle: 'minimal',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },

  'WIN_MEGA_ABROAD': {
    id: 'WIN_MEGA_ABROAD',
    text: '【结局：大洋彼岸】\n你厌倦了996，接了非洲驻场的Offer。虽然有狮子，但这里没有周报。你在乞力马扎罗山下写代码。',
    visualStyle: 'street',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};
