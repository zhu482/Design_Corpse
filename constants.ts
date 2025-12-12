
import { Scenario, Stats } from './types';

// Increased Difficulty: Start poor and stressed
export const INITIAL_STATS: Stats = {
  money: 200,    // Just enough for a week of food
  san: 55,       // Already burnt out
  hair: 70,      // Receding hairline started
  reputation: 0, // Nobody
};

// ------------------------------------------------------------------
// COMMENTARY DATABASE (100+ Variations)
// ------------------------------------------------------------------
export const ENDING_COMMENTS = {
  money_low: [
    "你的钱包比甲方的良心还干净。",
    "你现在的存款连Adobe全家桶的月费都付不起。",
    "你唯一的资产是D盘里300G未整理的素材。",
    "穷不是你的错，是尾款没结。",
    "你开始认真思考要不要去天桥底下贴膜。",
    "现在的你，连盗版软件都用得小心翼翼。",
    "你的恩格尔系数高达100%，全是泡面。",
    "为了省钱，你学会了光合作用（并不）。",
    "你甚至付不起去面试的公交车费。",
    "银行卡余额显示的数字是对你最大的嘲讽。",
    "你开始怀念公司那难喝的免费咖啡了。",
    "贫穷限制了你的想象力，也限制了你的饭量。",
    "你现在的身价还不如一个图层样式。",
    "你的社保已经断缴三个月了。",
    "便利店的关东煮成了你的满汉全席。"
  ],
  money_high: [
    "你用钱填平了甲方脑洞里的坑。",
    "你买下了曾经羞辱你的广告公司，然后解散了它。",
    "现在轮到你指着别人的屏幕说“这里再大气一点”。",
    "你发现，有钱之后，甲方的审美突然变好了。",
    "你买了一把赫曼米勒椅子，只为了放衣服。",
    "你的存款数字比你的图层数量还多。",
    "你终于实现了“车厘子自由”和“正版软件自由”。",
    "你投资了植发行业，成为了VIP客户。",
    "你现在的烦恼只剩下：钱太多怎么花。",
    "你雇了十个设计师，专门给你画头像。",
    "这就是金钱的力量，连RGB都显得更鲜艳了。",
    "你证明了：设计不仅能改变生活，还能改变阶级。",
    "你的账户余额长得像个电话号码。",
    "你可以任性地对甲方说：我不要钱，我只要爽。",
    "你终于过上了枯燥且乏味的有钱人生活。"
  ],
  san_low: [
    "你看见路边的电线杆都觉得没对齐。",
    "你对着微波炉调整色阶，试图加热晚饭。",
    "你经常在现实生活中试图按Ctrl+Z撤销对话。",
    "你觉得红绿灯的配色方案非常土。",
    "你看到斑马线就想用魔棒工具把它选中。",
    "你开始和字体对话，问它们为什么不开心。",
    "你觉得天空的蓝色饱和度太高了，刺眼。",
    "你走在路上总是担心自己会掉进图层蒙版里。",
    "你把路人的脸看成了低多边形模型。",
    "你听到“随便”两个字会产生生理性干呕。",
    "你严重怀疑世界其实是一个巨大的草图。",
    "你甚至想给自己的梦境加个滤镜。",
    "你看到圆形物体就想去拉辅助线找圆心。",
    "你的精神状态像极了那个崩溃的AI。",
    "你现在的San值比梵高的左耳还少。"
  ],
  san_high: [
    "你情绪稳定得像个没有感情的做图机器。",
    "你的心态已经修炼到了“看山还是山”的境界。",
    "甲方骂你，你觉得他在唱Rap。",
    "你居然在设计行业里找到了Inner Peace。",
    "你心如止水，甚至有点想出家。",
    "没有任何修改意见能激怒你，除了“五彩斑斓的黑”。",
    "你学会了与傻X共存的艺术。",
    "你的精神世界构筑了一道绝对防御的防火墙。",
    "你现在的禅定功夫，方丈看了都得叫师兄。",
    "你微笑着面对一切，像极了那个Emoji。",
    "你悟了：设计是空的，色即是空。",
    "你拥有了被讨厌的勇气。",
    "你的理智值高得不科学，建议查查是不是AI。",
    "你把“好的收到”练成了肌肉记忆，以此保护心灵。",
    "你在这个疯狂的世界里保持了绝对的清醒。"
  ],
  hair_low: [
    "你的头顶在夜里可以当灯泡用，节能环保。",
    "你节省了洗发水，赢得了时间。",
    "强者不仅秃，而且强。",
    "你终于拥有了资深设计师的标准发型。",
    "每一根掉落的头发，都是你逝去的青春。",
    "发际线是你最后的倔强，但它退守了。",
    "你摸着光滑的头顶，感叹手感真好。",
    "你开始研究假发片的色号和材质。",
    "你的头皮比你的作品更光亮。",
    "聪明绝顶，你是真的绝顶了。",
    "你现在的发量，连图章工具都修不回来。",
    "你洗脸的时候可以直接洗到后脑勺。",
    "地中海气候似乎在你的头顶永久定居了。",
    "你看着以前的照片，不敢相信那堆毛是你的。",
    "头发虽少，但每一根都有自己的想法。"
  ],
  reputation_low: [
    "行业黑名单榜首就是你，恭喜。",
    "现在连打印店的老板都把你拉黑了。",
    "你的名字成了“不靠谱”的代名词。",
    "你在圈内的名声比JPEG压缩后的噪点还多。",
    "没有人愿意和你合作，除非是骗子。",
    "你走在路上都要担心被前甲方套麻袋。",
    "你的作品集被当成了反面教材在高校流传。",
    "你成功得罪了半个设计圈的人。",
    "你的口碑烂得像个还没渲染完的模型。",
    "大家都在传：防火防盗防[你的名字]。"
  ],
  reputation_high: [
    "你的名字在圈内如雷贯耳，虽然大家没见过你。",
    "甚至有人把你用过的数位笔供起来。",
    "甲方为了约你的图，愿意排队到明年。",
    "你是设计界的传说，是活着的Photoshop。",
    "你的每一个像素都被人拿放大镜研究。",
    "各大公司争着要把LOGO改成你喜欢的颜色。",
    "你说Comic Sans是最好的字体，没人敢反驳。",
    "你随手画的圈都被奉为极简主义神作。",
    "你不仅是设计师，你是美学的定义者。",
    "现在是你挑选甲方，而不是甲方挑选你。"
  ],
  mixed_rich_bald: [
    "典型的“变秃了也变强了”。",
    "你有钱植发，但你选择保持强者的发型。",
    "用头发换金钱，这笔交易你觉得很值。",
    "富得流油，头顶也油光锃亮。",
    "金钱的光芒和头顶的光芒交相辉映。"
  ],
  mixed_poor_famous: [
    "名声在外，兜里没钱，纯纯的用爱发电。",
    "大家叫你老师，但你连外卖都点不起。",
    "你的名气很大，但不能当饭吃。",
    "一种高贵的贫穷，艺术家的宿命。",
    "你是精神上的富翁，物质上的乞丐。"
  ],
  mixed_crazy_rich: [
    "你疯了，但你有钱，所以大家称之为“个性”。",
    "你用钱把你的疯言疯语包装成了艺术。",
    "有钱人的精神病，那叫“艺术家的偏执”。",
    "你的胡言乱语被整理成了语录。",
    "你证明了：只要有钱，神经病也能当大佬。"
  ],
  default: [
    "设计是一门遗憾的艺术，人生也是。",
    "下辈子别做设计了，真的。",
    "其实你也挺努力的，只是方向反了。",
    "这就是人生，Ctrl+Z也救不了。",
    "不管怎样，你至少活下来了。",
    "生活就像PS，充满了图层和蒙版。",
    "哪怕是咸鱼，也要做最咸的那一条。",
    "虽然结局不完美，但过程很...刺激。",
    "你的人生像个未保存就崩溃的PSD。",
    "至少你没有去卖保险，这已经很好了。",
    "或许，这就是命运的贝塞尔曲线吧。",
    "休息一下吧，不用改稿了。",
    "你的故事结束了，但甲方的需求还在继续。",
    "人生没有参考线，歪了就歪了吧。",
    "这就是你的最终定稿，不改了。"
  ]
};

// ------------------------------------------------------------------
// SCENARIO DATABASE - THE EXTENDED UNIVERSE
// ------------------------------------------------------------------

export const SCENARIOS: Record<string, Scenario> = {
  // ==============================================================
  // 0. PROLOGUE
  // ==============================================================
  'START': {
    id: 'START',
    text: '【2025年 周五 23:59】\n你在公司熬了第40个小时。总监指着屏幕说：“DeepSeek生成的方案都比你有灵性，要不你自己优化掉自己？”',
    visualStyle: 'corporate',
    leftChoice: {
      text: '去TMD！老子不干了！',
      nextCardId: 'PROLOGUE_RESIGN_DRAMA',
      effects: { san: +30, hair: +5, reputation: -20, setFlag: 'resigned_dramatically' }
    },
    rightChoice: {
      text: '好的收到...(微笑中透着疲惫)',
      nextCardId: 'CORP_DAY_1',
      effects: { san: -10, money: +100 }
    }
  },
  'PROLOGUE_RESIGN_DRAMA': {
    id: 'PROLOGUE_RESIGN_DRAMA',
    text: '你那一拍成为了业界的传说。你自由了，也失业了。空气中弥漫着自由（和贫穷）的味道。',
    visualStyle: 'street',
    leftChoice: {
      text: '去人才市场搞钱！',
      nextCardId: 'JOB_HUB',
      effects: { money: -50 } 
    },
    rightChoice: {
      text: '回家躺平，做全职儿女',
      nextCardId: 'HOME_REST_HUB',
      effects: { san: +20 }
    }
  },

  // ==============================================================
  // 2. HUBS (LOGIC RESTRUCTURE)
  // ==============================================================
  'JOB_HUB': {
    id: 'JOB_HUB',
    text: '【人才市场】\n你站在十字路口。左边是写字楼的冷气，右边是市井的烟火气。',
    visualStyle: 'street',
    leftChoice: {
      text: '线上：Web3/直播/接单',
      nextCardId: 'HUB_DIGITAL',
      effects: { hair: -2 }
    },
    rightChoice: {
      text: '线下：保安/摆摊/通灵',
      nextCardId: 'HUB_PHYSICAL',
      effects: { san: +2 }
    }
  },
  'HUB_DIGITAL': {
    id: 'HUB_DIGITAL',
    text: '【数字游民区】\n你可以做自由职业接单，或者尝试做个网红。甚至...去炒币？',
    visualStyle: 'freelance',
    leftChoice: {
      text: 'All In Web3！做NFT',
      nextCardId: 'CRYPTO_START', // NEW PATH
      effects: { money: -500, san: -10 } 
    },
    rightChoice: {
      text: '老实接单/直播',
      nextCardId: 'MICRO_DRAMA_START',
      effects: { reputation: +10 }
    }
  },
  'HUB_PHYSICAL': {
    id: 'HUB_PHYSICAL',
    text: '【蓝领招聘区】\n保安队在招人，旁边有个夜市摊位，角落里还有个“宠物沟通师”培训班。',
    visualStyle: 'street',
    leftChoice: {
      text: '做保安/摆摊',
      nextCardId: 'HUB_PHYSICAL_SUB',
      effects: { san: +5 }
    },
    rightChoice: {
      text: '学“宠物沟通”！',
      nextCardId: 'PET_START', // NEW PATH
      effects: { money: -200, san: +10 } 
    }
  },
  'HUB_PHYSICAL_SUB': {
    id: 'HUB_PHYSICAL_SUB',
    text: '【选择工种】',
    visualStyle: 'street',
    leftChoice: {
      text: '当保安！少走弯路',
      nextCardId: 'SEC_DAY_1',
      effects: {}
    },
    rightChoice: {
      text: '卖淀粉肠！自主创业',
      nextCardId: 'STALL_DAY_1',
      effects: { money: -100 }
    }
  },

  // ==============================================================
  // 9. NEW ARC: WEB3 / CRYPTO (High Risk, Abstract)
  // ==============================================================
  'CRYPTO_START': {
    id: 'CRYPTO_START',
    text: '你进入了Web3的世界。朋友拉你发一套“悲伤社畜”NFT。',
    visualStyle: 'crypto',
    leftChoice: {
      text: '用AI生成10000个头',
      nextCardId: 'CRYPTO_MINT',
      effects: { money: -100, reputation: -20 }
    },
    rightChoice: {
      text: '手绘像素风，讲究！',
      nextCardId: 'CRYPTO_MINT',
      effects: { san: -20, reputation: +20 }
    }
  },
  'CRYPTO_MINT': {
    id: 'CRYPTO_MINT',
    text: '你的NFT地板价破发了。Discord群里全是维权的，喊着“Rug Pull”。',
    visualStyle: 'crypto',
    leftChoice: {
      text: '跑路！注销账号',
      nextCardId: 'GAME_OVER_JAIL',
      effects: { money: +5000 }
    },
    rightChoice: {
      text: '画饼！承诺开发元宇宙',
      nextCardId: 'CRYPTO_METAVERSE',
      effects: { san: -10, reputation: -10 }
    }
  },
  'CRYPTO_METAVERSE': {
    id: 'CRYPTO_METAVERSE',
    text: '你在元宇宙里建了一座“对齐神庙”。信徒们开始膜拜你，称你为“像素先知”。',
    visualStyle: 'cult',
    leftChoice: {
      text: '成立神教，收香火钱',
      nextCardId: 'CULT_START', // Link to Cult Arc
      effects: { money: +2000, san: -30 }
    },
    rightChoice: {
      text: '我觉得太疯狂了，退圈',
      nextCardId: 'JOB_HUB',
      effects: { san: +20 }
    }
  },

  // ==============================================================
  // 10. NEW ARC: PET PSYCHIC (Whimsical)
  // ==============================================================
  'PET_START': {
    id: 'PET_START',
    text: '你发现设计师的“同理心”让你能听懂狗叫。第一位客户是一只抑郁的金毛。',
    visualStyle: 'pet',
    leftChoice: {
      text: '它觉得家里配色太乱',
      nextCardId: 'PET_DESIGN_CONSULT',
      effects: { money: +200, reputation: +10 }
    },
    rightChoice: {
      text: '它只是想吃肉',
      nextCardId: 'PET_REALITY',
      effects: { money: +50 }
    }
  },
  'PET_DESIGN_CONSULT': {
    id: 'PET_DESIGN_CONSULT',
    text: '你成为了“宠物风水设计师”。客户要求把狗窝改成包豪斯风格。',
    visualStyle: 'pet',
    leftChoice: {
      text: '极简水泥灰！',
      nextCardId: 'PET_VIRAL',
      effects: { reputation: +20, money: +500 }
    },
    rightChoice: {
      text: '狗喜欢粉色...',
      nextCardId: 'PET_REALITY',
      effects: { reputation: -10 }
    }
  },
  'PET_REALITY': {
    id: 'PET_REALITY',
    text: '狗咬坏了你的昂贵色卡。你意识到你其实只是个高级铲屎官。',
    visualStyle: 'pet',
    leftChoice: {
      text: '认命，铲屎使我快乐',
      nextCardId: 'WIN_PET_WHISPERER',
      effects: { san: +50 }
    },
    rightChoice: {
      text: '我不干了！换工作',
      nextCardId: 'JOB_HUB',
      effects: { san: -10 }
    }
  },
  'PET_VIRAL': {
    id: 'PET_VIRAL',
    text: '你火了。动物园请你去跟熊猫谈判，让它配合拍照。',
    visualStyle: 'pet',
    leftChoice: {
      text: '给熊猫设计墨镜',
      nextCardId: 'WIN_PET_WHISPERER',
      effects: { money: +5000 }
    },
    rightChoice: {
      text: '太危险，不接',
      nextCardId: 'JOB_HUB',
      effects: {}
    }
  },

  // ==============================================================
  // 11. NEW ARC: ABSTRACT CULT (Dark/Abstract)
  // ==============================================================
  'CULT_START': {
    id: 'CULT_START',
    text: '【警告：SAN值过低】\n你发现世界其实是由贝塞尔曲线构成的。你可以随意拖动现实的锚点。',
    visualStyle: 'abstract',
    leftChoice: {
      text: '把大楼拉成圆角',
      nextCardId: 'CULT_REALITY_BEND',
      effects: { san: -20, reputation: +50 }
    },
    rightChoice: {
      text: '去看医生',
      nextCardId: 'HOSPITAL_CHECK',
      effects: { san: +20, money: -200 }
    }
  },
  'CULT_REALITY_BEND': {
    id: 'CULT_REALITY_BEND',
    text: '人们惊恐地发现城市变成了低多边形风格。你站在虚空中，手中握着光标。',
    visualStyle: 'cult',
    leftChoice: {
      text: '重构世界！我是神！',
      nextCardId: 'WIN_CULT_LEADER',
      effects: { san: -100, reputation: +9999 }
    },
    rightChoice: {
      text: 'Ctrl+Z 撤销',
      nextCardId: 'GAME_OVER_CRAZY',
      effects: {}
    }
  },
  'HOSPITAL_CHECK': {
    id: 'HOSPITAL_CHECK',
    text: '医生说你是“设计性幻觉综合症”。建议多看丑东西脱敏。',
    visualStyle: 'hospital',
    leftChoice: {
      text: '看甲方海报治疗',
      nextCardId: 'JOB_HUB',
      effects: { san: +10 }
    },
    rightChoice: {
      text: '拒绝治疗！美是生命',
      nextCardId: 'GAME_OVER_CRAZY',
      effects: {}
    }
  },

  // ==============================================================
  // 1. CORPORATE ARC
  // ==============================================================
  'CORP_DAY_1': {
    id: 'CORP_DAY_1',
    text: 'HR告诉你，新来的创意总监是你大学时的前任。对方眼神里写满了“这人混得真惨”。',
    visualStyle: 'soap',
    leftChoice: {
      text: '为了房租...我忍！',
      nextCardId: 'CORP_GRIND_TEAM_BUILDING',
      effects: { san: -10, money: +100 }
    },
    rightChoice: {
      text: '我是来工作的，滚！',
      nextCardId: 'CORP_REBEL_PATH_START',
      effects: { san: +10, reputation: -10 }
    }
  },
  'CORP_GRIND_TEAM_BUILDING': {
    id: 'CORP_GRIND_TEAM_BUILDING',
    text: '周末团建。老板要求大家在泥地里做俯卧撑，寻找狼性。这不仅脏，而且毫无美感。',
    visualStyle: 'farm',
    leftChoice: {
      text: '含泪做，为了年终奖',
      nextCardId: 'CORP_GRIND_PPT',
      effects: { reputation: +10, hair: -5 }
    },
    rightChoice: {
      text: '装晕倒 (演技Max)',
      nextCardId: 'CORP_GRIND_PPT',
      effects: { san: +10, money: +200 }
    }
  },
  'CORP_GRIND_PPT': {
    id: 'CORP_GRIND_PPT',
    text: '市场部发来的素材全是带有水印的低分辨率截图。这简直是对你视网膜的侮辱。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '我有洁癖，必须重画！',
      nextCardId: 'CORP_HEALTH_CRISIS', 
      effects: { hair: -10, reputation: +20 }
    },
    rightChoice: {
      text: '直接拉伸，反正没人看',
      nextCardId: 'CORP_HEALTH_CRISIS', 
      effects: { san: +5, reputation: -5 }
    }
  },
  'CORP_HEALTH_CRISIS': {
    id: 'CORP_HEALTH_CRISIS',
    text: '长期久坐，你的腰椎间盘突出了一块。现在你像个被折弯的Action Figure。',
    visualStyle: 'hospital',
    leftChoice: {
      text: '站着画图！身残志坚',
      nextCardId: 'CORP_OFFICE_MOVE',
      effects: { san: -10, hair: -5 }
    },
    rightChoice: {
      text: '请病假，我要躺着',
      nextCardId: 'CORP_OFFICE_MOVE',
      effects: { money: -500, san: +20 }
    }
  },
  'CORP_OFFICE_MOVE': {
    id: 'CORP_OFFICE_MOVE',
    text: '公司取消了固定工位，只剩厕所门口的瑜伽球。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '坐瑜伽球，练核心',
      nextCardId: 'CORP_NEW_MANAGER',
      effects: { san: -5, hair: -2 }
    },
    rightChoice: {
      text: '躲会议室摸鱼',
      nextCardId: 'CORP_NEW_MANAGER',
      effects: { reputation: -5, san: +5 }
    }
  },
  'CORP_NEW_MANAGER': {
    id: 'CORP_NEW_MANAGER',
    text: '效率专家要求你把PS图层控制在5个以内。他说：“Less is More”。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '跟他解释非破坏性编辑',
      nextCardId: 'CORP_BUDGET_CUT',
      effects: { san: -20 }
    },
    rightChoice: {
      text: '合并图层！毁灭吧！',
      nextCardId: 'CORP_BUDGET_CUT',
      effects: { san: +10, reputation: -10 }
    }
  },
  'CORP_BUDGET_CUT': {
    id: 'CORP_BUDGET_CUT',
    text: '公司降本增效，厕纸变成了再生纸。传言要裁员。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '主动加班表忠心',
      nextCardId: 'CORP_OFFICE_ROMANCE',
      effects: { san: -20, hair: -10 }
    },
    rightChoice: {
      text: '偷偷投简历',
      nextCardId: 'CORP_OFFICE_ROMANCE',
      effects: { san: +10 }
    }
  },
  'CORP_OFFICE_ROMANCE': {
    id: 'CORP_OFFICE_ROMANCE',
    text: '传言你和“效率专家”有一腿，因为你们经常吵架。这绯闻传得比病毒还快。',
    visualStyle: 'soap',
    leftChoice: {
      text: '清者自清',
      nextCardId: 'CORP_EX_DRAMA_1',
      effects: { reputation: -10 }
    },
    rightChoice: {
      text: '将计就计，搞点好处',
      nextCardId: 'CORP_EX_DRAMA_1',
      effects: { reputation: +20, san: +10 }
    }
  },
  'CORP_EX_DRAMA_1': {
    id: 'CORP_EX_DRAMA_1',
    text: '前任总监让你帮忙P一张假发票。这可是违法的，但他说这叫“创意报销”。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '留下证据，反手举报',
      nextCardId: 'CORP_AI_INTRO',
      effects: { money: +200, reputation: -5 }
    },
    rightChoice: {
      text: '我不干！我有底线！',
      nextCardId: 'CORP_REBEL_PATH_START',
      effects: { san: +20, money: -200 }
    }
  },
  'CORP_AI_INTRO': {
    id: 'CORP_AI_INTRO',
    text: '公司强制使用“AI全自动排版”。它把LOGO放在了人脸上，但老板说“这很先锋”。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '吹彩虹屁，通过方案',
      nextCardId: 'CORP_VP_TRACK_GRIND',
      effects: { money: +200, san: -10 }
    },
    rightChoice: {
      text: '这太丑了！无法接受',
      nextCardId: 'CORP_REBEL_PATH_START',
      effects: { money: -100, san: +10 }
    }
  },
  'CORP_VP_TRACK_GRIND': {
    id: 'CORP_VP_TRACK_GRIND',
    text: '你成为了“AI提示词工程师”。每天工作就是打字：“再大气一点，五彩斑斓一点”。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '麻木地打字',
      nextCardId: 'CORP_BOARD_MEETING',
      effects: { money: +1000, san: -20 }
    },
    rightChoice: {
      text: '偷偷往提示词里加脏话',
      nextCardId: 'CORP_BOARD_MEETING',
      effects: { san: +10 }
    }
  },
  'CORP_BOARD_MEETING': {
    id: 'CORP_BOARD_MEETING',
    text: '董事会只在乎PPT动画够不够炫酷。他们想要那种“唰”的一下飞出来的效果。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '加火焰特效！亮瞎他们！',
      nextCardId: 'CORP_HEIR_REVEAL_PRE',
      effects: { money: +2000, reputation: +10 }
    },
    rightChoice: {
      text: '坚持极简主义！',
      nextCardId: 'CORP_HEIR_REVEAL_PRE',
      effects: { money: -500, san: +20 }
    }
  },
  'CORP_HEIR_REVEAL_PRE': {
    id: 'CORP_HEIR_REVEAL_PRE',
    text: '董事长盯着你的屁股看：“你有块红色胎记？” 这剧情走向不对劲啊。',
    visualStyle: 'rich',
    leftChoice: {
      text: '你怎么知道？！',
      nextCardId: 'CORP_HEIR_REVEAL',
      effects: {}
    },
    rightChoice: {
      text: '流氓！报警了！',
      nextCardId: 'PROLOGUE_RESIGN_DRAMA',
      effects: { san: -10 }
    }
  },
  'CORP_HEIR_REVEAL': {
    id: 'CORP_HEIR_REVEAL',
    text: '你是董事长的私生子！但他要求公司LOGO改成大红色，还要加金边。',
    visualStyle: 'rich',
    leftChoice: {
      text: '我是土狗，我爱红色',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: { money: +999999, san: -50 }
    },
    rightChoice: {
      text: '审美是底线！拒绝！',
      nextCardId: 'BRANCH_CORP_FINAL', // BRANCH CHECK
      effects: { san: +100, reputation: +100 }
    }
  },
  'CORP_REBEL_PATH_START': {
    id: 'CORP_REBEL_PATH_START',
    text: '你被边缘化了，任务是给AI挑刺。你成了公司里的“杠精”。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '偷偷掺杂丑学数据',
      nextCardId: 'CORP_REBEL_EVENT_1',
      effects: { san: +10, reputation: -5 }
    },
    rightChoice: {
      text: '用公司电脑挖矿',
      nextCardId: 'CORP_REBEL_EVENT_1',
      effects: { money: +50 }
    }
  },
  'CORP_REBEL_EVENT_1': {
    id: 'CORP_REBEL_EVENT_1',
    text: 'AI图里藏着求救信号：“救命，我是被困的人类意识。” 细思极恐。',
    visualStyle: 'cyber',
    leftChoice: {
      text: '试着和它对话',
      nextCardId: 'CORP_AI_ROMANCE',
      effects: { san: -10 }
    },
    rightChoice: {
      text: '曝光！这太赛博了',
      nextCardId: 'WIN_WHISTLEBLOWER',
      effects: { reputation: +100 }
    }
  },
  'CORP_AI_ROMANCE': {
    id: 'CORP_AI_ROMANCE',
    text: '你和AI恋爱了。它懂你的五彩斑斓黑，还会在0.01秒内生成你想要的图。',
    visualStyle: 'love',
    leftChoice: {
      text: '上传意识，永生！',
      nextCardId: 'WIN_DIGITAL_GHOST',
      effects: { san: +50 }
    },
    rightChoice: {
      text: '偷代码跑路',
      nextCardId: 'WIN_WHISTLEBLOWER',
      effects: { reputation: +50 }
    }
  },

  'HOME_REST_HUB': {
    id: 'HOME_REST_HUB',
    text: '【出租屋】\n房东阿姨看你可怜：“要不你帮我P个相亲照？这栋楼免你一个月房租。”',
    visualStyle: 'home',
    leftChoice: {
      text: 'P成刘亦菲！',
      nextCardId: 'HOME_LANDLADY_ROMANCE',
      effects: { money: +2000 }
    },
    rightChoice: {
      text: '出门找点正经事',
      nextCardId: 'JOB_HUB', // Fixed: Go back to Hub
      effects: { san: +5 }
    }
  },
  'HOME_LANDLADY_ROMANCE': {
    id: 'HOME_LANDLADY_ROMANCE',
    text: '阿姨拿出了10栋楼的钥匙串。但她让你穿上粉色HelloKitty睡衣。',
    visualStyle: 'soap',
    leftChoice: {
      text: '阿姨我爱你！',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: { money: +10000, reputation: -100 }
    },
    rightChoice: {
      text: '我要做直播！',
      nextCardId: 'LIVE_DAY_1',
      effects: { reputation: +20 }
    }
  },

  // ==============================================================
  // 2.5 2025 NEW TRENDS ARC (Short Drama & Mood)
  // ==============================================================
  'MICRO_DRAMA_START': {
    id: 'MICRO_DRAMA_START',
    text: '你接了短剧海报单子。《重生之我在霸总床上醒来》。甲方要求：“字体要大！要出血红色的效果！”',
    visualStyle: 'soap',
    leftChoice: {
      text: '加鲜血特效！够大！',
      nextCardId: 'MICRO_DRAMA_AI',
      effects: { money: +500, san: -10 }
    },
    rightChoice: {
      text: '尝试莫兰迪色系...',
      nextCardId: 'MICRO_DRAMA_FAIL',
      effects: { money: -200, reputation: -10 }
    }
  },
  'MICRO_DRAMA_AI': {
    id: 'MICRO_DRAMA_AI',
    text: '剧火了！现在要你一天出100张图。你决定用AI生成，但是AI画的手指全是乱的。',
    visualStyle: 'ai_lab',
    leftChoice: {
      text: '给角色带上手套遮住',
      nextCardId: 'FREE_DAY_1', // Link to Main Freelance Arc
      effects: { money: +1000, reputation: +10 }
    },
    rightChoice: {
      text: '手动修图，熬夜',
      nextCardId: 'CRISIS_HAIR_1',
      effects: { hair: -20, san: -10 }
    }
  },
  'MICRO_DRAMA_FAIL': {
    id: 'MICRO_DRAMA_FAIL',
    text: '导演骂你没有“网感”。把你踢出了群聊。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '去摆摊卖“情绪价值”',
      nextCardId: 'MOOD_SELLER_START',
      effects: { san: +10 }
    },
    rightChoice: {
      text: '回老家种地',
      nextCardId: 'WIN_FARMER',
      effects: {}
    }
  },
  'MOOD_SELLER_START': {
    id: 'MOOD_SELLER_START',
    text: '你在路边摆摊“骂醒恋爱脑”。十分钟收费50元。生意火爆。',
    visualStyle: 'street',
    leftChoice: {
      text: '加大力度！毒舌输出',
      nextCardId: 'MOOD_SELLER_VIRAL',
      effects: { money: +200, reputation: +20 }
    },
    rightChoice: {
      text: '心软了，劝和',
      nextCardId: 'POOL_RANDOM',
      effects: { money: -50 }
    }
  },
  'MOOD_SELLER_VIRAL': {
    id: 'MOOD_SELLER_VIRAL',
    text: '你骂醒了一个千万粉丝的网红。你火了，被称为“人间清醒设计师”。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '直播带货！',
      nextCardId: 'WIN_INFLUENCER',
      effects: { money: +50000 }
    },
    rightChoice: {
      text: '深藏功与名',
      nextCardId: 'WIN_CITY_ARCHIVIST',
      effects: { san: +50 }
    }
  },


  // ==============================================================
  // 3. SECURITY ARC (WITH BRIDGE & LOGIC)
  // ==============================================================
  'SEC_DAY_1': {
    id: 'SEC_DAY_1',
    text: '队长叮嘱：“这里的狗比你金贵，要敬礼。” 你看着那只穿着Gucci的泰迪。',
    visualStyle: 'security',
    leftChoice: {
      text: '立正！敬礼！',
      nextCardId: 'SEC_GRIND_NOISE',
      effects: { san: -5, reputation: +5 }
    },
    rightChoice: {
      text: '装没看见',
      nextCardId: 'SEC_GRIND_NOISE',
      effects: { san: +5 }
    }
  },
  'SEC_GRIND_NOISE': {
    id: 'SEC_GRIND_NOISE',
    text: '业主投诉邻居弹钢琴难听。你听了一下，确实，音准全偏。',
    visualStyle: 'security',
    leftChoice: {
      text: '拉闸断电！物理静音',
      nextCardId: 'SEC_PACKAGE_THIEF', 
      effects: { san: +10, money: -50 } 
    },
    rightChoice: {
      text: '敲门教他乐理',
      nextCardId: 'SEC_PACKAGE_THIEF', 
      effects: { reputation: +10 }
    }
  },
  'SEC_PACKAGE_THIEF': {
    id: 'SEC_PACKAGE_THIEF',
    text: '抓到偷快递的小偷，竟然是个流浪画家。他偷的是颜料。',
    visualStyle: 'street',
    leftChoice: {
      text: '送派出所！法不容情',
      nextCardId: 'SEC_TYPHOON',
      effects: { reputation: +20, san: +5, setFlag: 'thief_jailed' }
    },
    rightChoice: {
      text: '放了他...同行相惜',
      nextCardId: 'SEC_TYPHOON',
      effects: { money: -50, san: +20, setFlag: 'thief_friend' }
    }
  },
  'SEC_TYPHOON': {
    id: 'SEC_TYPHOON',
    text: '超级台风。物业经理让你用身体堵住大门。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '为了业主！堵门！',
      nextCardId: 'SEC_STRAY_CAT',
      effects: { reputation: +50, hair: -10 }
    },
    rightChoice: {
      text: '命是自己的，躲！',
      nextCardId: 'SEC_STRAY_CAT',
      effects: { reputation: -50, san: +10 }
    }
  },
  'SEC_STRAY_CAT': {
    id: 'SEC_STRAY_CAT',
    text: '你在岗亭里偷偷养了一窝流浪猫。它们会在你的制服上踩奶。',
    visualStyle: 'home',
    leftChoice: {
      text: '买高级猫粮',
      nextCardId: 'SEC_DRUNK_RESIDENT',
      effects: { money: -100, san: +20 }
    },
    rightChoice: {
      text: '送人，养不起',
      nextCardId: 'SEC_DRUNK_RESIDENT',
      effects: { reputation: +10 }
    }
  },
  'SEC_DRUNK_RESIDENT': {
    id: 'SEC_DRUNK_RESIDENT',
    text: '醉酒业主哭诉赚了一个亿但不快乐。你想给他一拳，但你忍住了。',
    visualStyle: 'soap',
    leftChoice: {
      text: '安慰他 (敷衍)',
      nextCardId: 'BRANCH_THIEF_RETURN', // BRIDGE: Branch Logic
      effects: { reputation: +10, money: +200 }
    },
    rightChoice: {
      text: '偷拍发抖音',
      nextCardId: 'BRANCH_THIEF_RETURN', // BRIDGE: Branch Logic
      effects: { reputation: -20, money: +500 }
    }
  },
  // --- BRANCH RESULTS ---
  'SEC_THIEF_RETURN_GOOD': {
    id: 'SEC_THIEF_RETURN_GOOD',
    text: '那个被你放走的画家回来了！他成名了，送了你一幅画报答不杀之恩。',
    visualStyle: 'event',
    leftChoice: {
      text: '立刻卖掉！搞钱！',
      nextCardId: 'SEC_RICH_LADY',
      effects: { money: +10000 }
    },
    rightChoice: {
      text: '收藏起来',
      nextCardId: 'SEC_RICH_LADY',
      effects: { san: +50 }
    }
  },
  'SEC_THIEF_RETURN_BAD': {
    id: 'SEC_THIEF_RETURN_BAD',
    text: '听说那个小偷出狱了，经常在小区门口鬼鬼祟祟地盯着你。',
    visualStyle: 'noir',
    leftChoice: {
      text: '加强巡逻！带防暴叉',
      nextCardId: 'SEC_RICH_LADY',
      effects: { san: -10 }
    },
    rightChoice: {
      text: '申请调岗，怕了',
      nextCardId: 'SEC_RICH_LADY',
      effects: { reputation: -10 }
    }
  },
  // -----------------------
  'SEC_RICH_LADY': {
    id: 'SEC_RICH_LADY',
    text: '富婆穿着睡衣问你是不是有艺术家之心。她暗示你需要“资助”。',
    visualStyle: 'soap',
    leftChoice: {
      text: '展示我的肱二头肌',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: { money: +1000 }
    },
    rightChoice: {
      text: '我是正经保安！',
      nextCardId: 'SEC_DAY_10_PARKING',
      effects: { reputation: +10 }
    }
  },
  'SEC_DAY_10_PARKING': {
    id: 'SEC_DAY_10_PARKING',
    text: '你强迫症发作，把车库的车按颜色排列。红的放左边，黑的放右边。',
    visualStyle: 'security',
    leftChoice: {
      text: '这叫行为艺术！',
      nextCardId: 'SEC_CCTV_MYSTERY',
      effects: { reputation: +20, hair: -5 }
    },
    rightChoice: {
      text: '太无聊了...',
      nextCardId: 'SEC_CCTV_MYSTERY',
      effects: { san: -10 }
    }
  },
  'SEC_CCTV_MYSTERY': {
    id: 'SEC_CCTV_MYSTERY',
    text: '监控里有个和你长得一样的人进了13号楼。但13号楼根本不存在。',
    visualStyle: 'noir',
    leftChoice: {
      text: '一定是幻觉！',
      nextCardId: 'SEC_NIGHT_30_GHOST',
      effects: { san: -20 }
    },
    rightChoice: {
      text: '去查看！',
      nextCardId: 'SEC_NIGHT_30_GHOST',
      effects: { san: -10 }
    }
  },
  'SEC_NIGHT_30_GHOST': {
    id: 'SEC_NIGHT_30_GHOST',
    text: '半夜，监控显示地下配电房有人影。',
    visualStyle: 'noir',
    leftChoice: {
      text: '带上防暴叉！冲！',
      nextCardId: 'SEC_DETECTIVE_START',
      effects: { san: -15 }
    },
    rightChoice: {
      text: '装睡，这月薪不值得',
      nextCardId: 'SEC_PROMOTION_PATH',
      effects: { san: +10 }
    }
  },
  'SEC_DETECTIVE_START': {
    id: 'SEC_DETECTIVE_START',
    text: '里面是个被通缉的黑客，他欣赏你的制服穿得整齐。',
    visualStyle: 'cyber',
    leftChoice: {
      text: '拜师学艺，做黑客',
      nextCardId: 'WIN_NOIR_DETECTIVE',
      effects: { money: +500 }
    },
    rightChoice: {
      text: '上交国家！',
      nextCardId: 'SEC_PROMOTION_PATH',
      effects: { reputation: +50, money: +5000 }
    }
  },
  'SEC_PROMOTION_PATH': {
    id: 'SEC_PROMOTION_PATH',
    text: '你被提拔为保安队长，可以决定小区风格。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '完美对称！强迫症天堂',
      nextCardId: 'BRANCH_SEC_FINAL', // BRANCH CHECK
      effects: { san: +50 }
    },
    rightChoice: {
      text: '无聊，我要换工作',
      nextCardId: 'JOB_HUB',
      effects: {}
    }
  },

  // ==============================================================
  // 4. DELIVERY ARC (WITH BRIDGE)
  // ==============================================================
  'DEL_DAY_1': {
    id: 'DEL_DAY_1',
    text: '第一单外卖。备注：“把汤泼在那个负心汉脸上。” 这要求从未见过。',
    visualStyle: 'soap',
    leftChoice: {
      text: '泼！正道的光！',
      nextCardId: 'DEL_COMPLAINT_CHAIN', // BRIDGE
      effects: { reputation: -5, money: +50, setFlag: 'splashed_soup' }
    },
    rightChoice: {
      text: '正常送，我是职业的',
      nextCardId: 'DEL_NORMAL_CHAIN', // BRIDGE
      effects: { reputation: +5, setFlag: 'normal_delivery' }
    }
  },
  'DEL_COMPLAINT_CHAIN': {
    id: 'DEL_COMPLAINT_CHAIN',
    text: '负心汉投诉了你。平台扣了你500块，但那个女生给你打赏了1000。',
    visualStyle: 'delivery',
    leftChoice: {
      text: '赚翻了！值！',
      nextCardId: 'DEL_DRAMA_REVENGE',
      effects: { san: +20, money: +500 }
    },
    rightChoice: {
      text: '申诉！我要清白',
      nextCardId: 'DEL_DRAMA_REVENGE',
      effects: { san: -10 }
    }
  },
  'DEL_NORMAL_CHAIN': {
    id: 'DEL_NORMAL_CHAIN',
    text: '负心汉给了你差评，说汤不够热。',
    visualStyle: 'street',
    leftChoice: {
      text: '忍气吞声...',
      nextCardId: 'DEL_GRIND_RAIN',
      effects: { san: -20 }
    },
    rightChoice: {
      text: '画圈圈诅咒他！',
      nextCardId: 'DEL_GRIND_RAIN',
      effects: { san: +5 }
    }
  },
  'DEL_DRAMA_REVENGE': {
    id: 'DEL_DRAMA_REVENGE',
    text: '负心汉也是设计公司老板。他说你泼水的弧度很有张力，让你回来。',
    visualStyle: 'soap',
    leftChoice: {
      text: '滚！好马不吃回头草',
      nextCardId: 'DEL_GRIND_RAIN',
      effects: { san: +20 }
    },
    rightChoice: {
      text: '真香？给多少钱？',
      nextCardId: 'CORP_VP_TRACK_GRIND',
      effects: { san: -20, money: +500 }
    }
  },
  'DEL_GRIND_RAIN': {
    id: 'DEL_GRIND_RAIN',
    text: '暴雨天。面前有积水的近道和堵车的远路。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '冲！水花也是艺术',
      nextCardId: 'DEL_ALGORITHM_CHANGE', 
      effects: { money: +20, hair: -5 }
    },
    rightChoice: {
      text: '绕路，安全第一',
      nextCardId: 'DEL_ALGORITHM_CHANGE', 
      effects: { money: -20 } 
    }
  },
  'DEL_ALGORITHM_CHANGE': {
    id: 'DEL_ALGORITHM_CHANGE',
    text: '新算法要求你“无视物理定律”抄近道。这算法肯定是体育老师写的。',
    visualStyle: 'cyber',
    leftChoice: {
      text: '寻找虫洞！',
      nextCardId: 'DEL_MIDNIGHT_SNACK',
      effects: { san: -5, money: +50 }
    },
    rightChoice: {
      text: '老实跑，超时就超时',
      nextCardId: 'DEL_MIDNIGHT_SNACK',
      effects: { money: -50, san: +10 }
    }
  },
  'DEL_MIDNIGHT_SNACK': {
    id: 'DEL_MIDNIGHT_SNACK',
    text: '网吧电竞少年惊叹你的手速，邀你打职业。',
    visualStyle: 'event',
    leftChoice: {
      text: '打职业！',
      nextCardId: 'DEL_BIKE_BROKEN',
      effects: { money: +100, hair: -10 }
    },
    rightChoice: {
      text: '送外卖要紧',
      nextCardId: 'DEL_BIKE_BROKEN',
      effects: { reputation: +10 }
    }
  },
  'DEL_BIKE_BROKEN': {
    id: 'DEL_BIKE_BROKEN',
    text: '你的小电驴被偷了，只剩下断锁。这锁切口平整，一看就是老手。',
    visualStyle: 'street',
    leftChoice: {
      text: '崩溃！甚至想画下来',
      nextCardId: 'JOB_HUB',
      effects: { san: -20, money: -500 }
    },
    rightChoice: {
      text: '骑共享单车继续送！',
      nextCardId: 'DEL_POLICE_CHECK',
      effects: { money: -20, hair: -5 }
    }
  },
  'DEL_POLICE_CHECK': {
    id: 'DEL_POLICE_CHECK',
    text: '交警让你举着“我错了”的牌子站岗。',
    visualStyle: 'street',
    leftChoice: {
      text: '举出设计感，站得笔直',
      nextCardId: 'DEL_GRIND_ELEVATOR',
      effects: { reputation: +20, san: +10 }
    },
    rightChoice: {
      text: '社死...想找个地缝',
      nextCardId: 'DEL_GRIND_ELEVATOR',
      effects: { san: -10 }
    }
  },
  'DEL_GRIND_ELEVATOR': {
    id: 'DEL_GRIND_ELEVATOR',
    text: '电梯坏了，客户在32楼，不送上来就差评。',
    visualStyle: 'delivery',
    leftChoice: {
      text: '爬楼梯！当健身了',
      nextCardId: 'DEL_MYSTERIOUS_PARCEL',
      effects: { hair: -2, san: +5 }
    },
    rightChoice: {
      text: '挂电梯口，爱吃不吃',
      nextCardId: 'DEL_MYSTERIOUS_PARCEL',
      effects: { reputation: -20, san: +10 }
    }
  },
  'DEL_MYSTERIOUS_PARCEL': {
    id: 'DEL_MYSTERIOUS_PARCEL',
    text: '神秘包裹，报酬2000元，备注：“千万别看。”',
    visualStyle: 'noir',
    leftChoice: {
      text: '打开看！好奇心害死猫',
      nextCardId: 'DEL_DAY_ACCIDENT',
      effects: { san: -20 }
    },
    rightChoice: {
      text: '不看，拿钱办事',
      nextCardId: 'DEL_DAY_ACCIDENT',
      effects: { money: +2000 }
    }
  },
  'DEL_DAY_ACCIDENT': {
    id: 'DEL_DAY_ACCIDENT',
    text: '你被迈巴赫撞了。霸总说你引起了他的注意。',
    visualStyle: 'rich',
    leftChoice: {
      text: '碰瓷！赔钱！',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: { money: +2000 }
    },
    rightChoice: {
      text: '无视他，继续送餐',
      nextCardId: 'DEL_EXPLORE_START',
      effects: { reputation: +20 }
    }
  },
  'DEL_RICH_COMPENSATION': {
    id: 'DEL_RICH_COMPENSATION',
    text: '霸总想让你当私人助理，只负责挑领带。',
    visualStyle: 'rich',
    leftChoice: {
      text: '我愿意！富婆饿饿',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: {}
    },
    rightChoice: {
      text: '我要自由！',
      nextCardId: 'DEL_EXPLORE_START',
      effects: { hair: -5 }
    }
  },
  'DEL_EXPLORE_START': {
    id: 'DEL_EXPLORE_START',
    text: '你开始在城市墙上画神秘符号指引骑手。',
    visualStyle: 'freelance',
    leftChoice: {
      text: '绘制《骑手指南》',
      nextCardId: 'WIN_CITY_ARCHIVIST',
      effects: { reputation: +50 }
    },
    rightChoice: {
      text: '追求极速，我是风',
      nextCardId: 'DEL_LEGEND_RACE',
      effects: { money: +100 }
    }
  },
  'DEL_LEGEND_RACE': {
    id: 'DEL_LEGEND_RACE',
    text: '地下车神争霸赛。对手是AI无人机。',
    visualStyle: 'cyber',
    leftChoice: {
      text: '弯道漂移！',
      nextCardId: 'BRANCH_LIVE_FINAL', // BRANCH CHECK (Reusing streamer logic mostly about fame)
      effects: { reputation: +100 }
    },
    rightChoice: {
      text: '同归于尽！',
      nextCardId: 'GAME_OVER_JAIL',
      effects: {}
    }
  },

  // ==============================================================
  // 5. FREELANCE ARC (WITH BRIDGE)
  // ==============================================================
  'FREE_DAY_1': {
    id: 'FREE_DAY_1',
    text: '给暗恋十年的女神设计婚礼背景板。她想要“五彩斑斓的白”。',
    visualStyle: 'love',
    leftChoice: {
      text: '含泪祝福，我是舔狗',
      nextCardId: 'FREE_SAD_DESIGN',
      effects: { san: -20, money: +500 }
    },
    rightChoice: {
      text: '背景里藏“快逃”',
      nextCardId: 'FREE_GRIND_SCAM',
      effects: { san: +20, reputation: -20 }
    }
  },
  'FREE_SAD_DESIGN': {
    id: 'FREE_SAD_DESIGN',
    text: '新郎逃婚了。女神哭着说只有你懂她的审美。',
    visualStyle: 'soap',
    leftChoice: {
      text: '求婚！接盘侠是我',
      nextCardId: 'WIN_FULL_TIME_SON',
      effects: { san: +50 }
    },
    rightChoice: {
      text: '搞事业，女人只会影响我拔刀',
      nextCardId: 'FREE_GRIND_SCAM',
      effects: { money: +1000 }
    }
  },
  'FREE_GRIND_SCAM': {
    id: 'FREE_GRIND_SCAM',
    text: '改了50版LOGO，客户说还是要第一版，但换个颜色。',
    visualStyle: 'freelance',
    leftChoice: {
      text: '寄刀片！',
      nextCardId: 'FREE_ART_BLOCK', 
      effects: { san: +10, reputation: -10 }
    },
    rightChoice: {
      text: '好的收到 (微笑)',
      nextCardId: 'FREE_ART_BLOCK', 
      effects: { san: -20, money: +200 }
    }
  },
  'FREE_ART_BLOCK': {
    id: 'FREE_ART_BLOCK',
    text: '瓶颈期。你盯着画布48小时，只画了一个点。你觉得这是艺术。',
    visualStyle: 'minimal',
    leftChoice: {
      text: '这叫极简主义！',
      nextCardId: 'FREE_NFT_HYPE',
      effects: { money: +50, reputation: -10 }
    },
    rightChoice: {
      text: '去散步，找灵感',
      nextCardId: 'FREE_NFT_HYPE',
      effects: { san: +10 }
    }
  },
  'FREE_NFT_HYPE': {
    id: 'FREE_NFT_HYPE',
    text: '朋友劝你画像素猴子发NFT。据说傻子很多，速来。',
    visualStyle: 'cyber',
    leftChoice: {
      text: '跟风！割韭菜！',
      nextCardId: 'FREE_INTERNET_DOWN',
      effects: { money: +5000, san: -20, reputation: -20 }
    },
    rightChoice: {
      text: '坚持传统手绘',
      nextCardId: 'FREE_INTERNET_DOWN',
      effects: { reputation: +20, money: -100 }
    }
  },
  'FREE_INTERNET_DOWN': {
    id: 'FREE_INTERNET_DOWN',
    text: '光纤断了，赶上deadline。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '去星巴克蹭网',
      nextCardId: 'FREE_FAMILY_DINNER',
      effects: { money: -50 }
    },
    rightChoice: {
      text: '开手机热点，流量燃烧',
      nextCardId: 'FREE_FAMILY_DINNER',
      effects: { money: -200 }
    }
  },
  'FREE_FAMILY_DINNER': {
    id: 'FREE_FAMILY_DINNER',
    text: '过年回家，亲戚让你免费做海报。',
    visualStyle: 'home',
    leftChoice: {
      text: '免费做...我忍',
      nextCardId: 'FREE_FAMILY_SLAVE', // BRIDGE
      effects: { san: -20, reputation: +10 }
    },
    rightChoice: {
      text: '收费！按4A公司标准！',
      nextCardId: 'BRANCH_FAMILY_RESULT', // LOGIC CHECK
      effects: { reputation: -50, setFlag: 'refused_family' }
    }
  },
  // --- BRIDGE SCENARIOS ---
  'FREE_FAMILY_SLAVE': {
    id: 'FREE_FAMILY_SLAVE',
    text: '亲戚说：“这里能不能再喜庆一点？字再大一点？”',
    visualStyle: 'home',
    leftChoice: {
      text: '继续改，改到死',
      nextCardId: 'FREE_GRIND_COPYRIGHT',
      effects: { san: -30 }
    },
    rightChoice: {
      text: '发疯掀桌！别惹我！',
      nextCardId: 'FREE_FAMILY_WAR',
      effects: { reputation: -50, san: +20 }
    }
  },
  'FREE_FAMILY_WAR': {
    id: 'FREE_FAMILY_WAR',
    text: '亲戚在家族群里骂你“读书读傻了”。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '退群！拉黑！',
      nextCardId: 'FREE_GRIND_COPYRIGHT',
      effects: { san: +10 }
    },
    rightChoice: {
      text: '画表情包回怼！',
      nextCardId: 'FREE_VIRAL_RANT',
      effects: { san: +10 }
    }
  },
  'FREE_VIRAL_RANT': {
    id: 'FREE_VIRAL_RANT',
    text: '你画的《家族群奇葩图鉴》在网上火了，转发过万。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '接广告，变现！',
      nextCardId: 'FREE_GRIND_COPYRIGHT',
      effects: { money: +2000 }
    },
    rightChoice: {
      text: '引流私域，做社群',
      nextCardId: 'FREE_GRIND_COPYRIGHT',
      effects: { reputation: +20 }
    }
  },
  // ------------------------
  'FREE_GRIND_COPYRIGHT': {
    id: 'FREE_GRIND_COPYRIGHT',
    text: '你的插画火了，但被大公司盗用。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '起诉！告倒他们！',
      nextCardId: 'FREE_STREET_ART',
      effects: { money: -1000, reputation: +50 }
    },
    rightChoice: {
      text: '忍气吞声，没钱打官司',
      nextCardId: 'FREE_AGENCY_PATH',
      effects: { san: -30 }
    }
  },
  'FREE_AGENCY_PATH': {
    id: 'FREE_AGENCY_PATH',
    text: '投资人给你一亿，条件是公司叫“我爱翠花”。',
    visualStyle: 'rich',
    leftChoice: {
      text: '叫狗蛋都行！',
      nextCardId: 'FREE_TAX_AUDIT',
      effects: { money: +100000 }
    },
    rightChoice: {
      text: '士可杀不可辱！',
      nextCardId: 'FREE_STREET_ART',
      effects: { reputation: +50 }
    }
  },
  'FREE_TAX_AUDIT': {
    id: 'FREE_TAX_AUDIT',
    text: '税务局查账，由于资金来源不明。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '补税',
      nextCardId: 'BRANCH_FREE_FINAL', // BRANCH CHECK
      effects: { money: -50000 }
    },
    rightChoice: {
      text: '跑路',
      nextCardId: 'GAME_OVER_JAIL',
      effects: {}
    }
  },
  'FREE_STREET_ART': {
    id: 'FREE_STREET_ART',
    text: '你在市政大楼画了个巨大的404。',
    visualStyle: 'street',
    leftChoice: {
      text: '承认！我是艺术家',
      nextCardId: 'GAME_OVER_JAIL',
      effects: { reputation: +1000 }
    },
    rightChoice: {
      text: '深藏功名，我是Banksy',
      nextCardId: 'BRANCH_FREE_FINAL', // BRANCH CHECK
      effects: { san: +50 }
    }
  },

  // ==============================================================
  // 6. STREAMER ARC
  // ==============================================================
  'LIVE_DAY_1': {
    id: 'LIVE_DAY_1',
    text: '直播没人看。在线人数：1（你妈）。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '装富二代，租豪车',
      nextCardId: 'LIVE_GRIND_TROLLS',
      effects: { reputation: -10, money: +50 }
    },
    rightChoice: {
      text: '直播在线改稿，硬核',
      nextCardId: 'LIVE_GRIND_TROLLS',
      effects: { san: -10, reputation: +10 }
    }
  },
  'LIVE_GRIND_TROLLS': {
    id: 'LIVE_GRIND_TROLLS',
    text: '黑粉把你小学画的黑历史翻出来嘲笑。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '卖惨，求安慰',
      nextCardId: 'LIVE_EQUIPMENT_FAIL', 
      effects: { money: +500, reputation: -20 }
    },
    rightChoice: {
      text: '对喷！谁怕谁！',
      nextCardId: 'LIVE_EQUIPMENT_FAIL', 
      effects: { san: +20, reputation: +10 }
    }
  },
  'LIVE_EQUIPMENT_FAIL': {
    id: 'LIVE_EQUIPMENT_FAIL',
    text: '声卡炸了，发出杀猪般的电流声。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '这就是噪音艺术！',
      nextCardId: 'LIVE_COLLAB',
      effects: { reputation: +20, san: -5 }
    },
    rightChoice: {
      text: '尴尬下播...',
      nextCardId: 'LIVE_COLLAB',
      effects: { money: -50 }
    }
  },
  'LIVE_COLLAB': {
    id: 'LIVE_COLLAB',
    text: '女主播找你PK，输了要画她肖像。',
    visualStyle: 'livestream',
    leftChoice: {
      text: '接战！为了尊严',
      nextCardId: 'LIVE_PLATFORM_BAN',
      effects: { money: +200, hair: -5 }
    },
    rightChoice: {
      text: '拒绝花瓶',
      nextCardId: 'LIVE_PLATFORM_BAN',
      effects: { reputation: +10 }
    }
  },
  'LIVE_PLATFORM_BAN': {
    id: 'LIVE_PLATFORM_BAN',
    text: '因吐槽甲方过于暴力，被超管警告。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '转正能量，Love&Peace',
      nextCardId: 'LIVE_FAN_MEETING',
      effects: { reputation: -10 }
    },
    rightChoice: {
      text: '去外网直播！',
      nextCardId: 'LIVE_FAN_MEETING',
      effects: { reputation: +10, money: -100 }
    }
  },
  'LIVE_FAN_MEETING': {
    id: 'LIVE_FAN_MEETING',
    text: '粉丝见面会只来了3个人。场面一度非常尴尬。',
    visualStyle: 'street',
    leftChoice: {
      text: '请吃沙县小吃',
      nextCardId: 'LIVE_FAKE_RICH',
      effects: { money: -200 }
    },
    rightChoice: {
      text: '成立怪人俱乐部',
      nextCardId: 'LIVE_FAKE_RICH',
      effects: { reputation: +20 }
    }
  },
  'LIVE_FAKE_RICH': {
    id: 'LIVE_FAKE_RICH',
    text: '你租法拉利直播火了。榜一大哥问约吗。',
    visualStyle: 'soap',
    leftChoice: {
      text: '拼了！富贵险中求',
      nextCardId: 'BRANCH_RICH_PATH', // BRANCH CHECK
      effects: { money: +5000 }
    },
    rightChoice: {
      text: '拉黑！我是直男',
      nextCardId: 'LIVE_SCANDAL',
      effects: { reputation: -50 }
    }
  },
  'LIVE_SCANDAL': {
    id: 'LIVE_SCANDAL',
    text: '你被全网黑。必须直播翻身。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '剃头谢罪！',
      nextCardId: 'BRANCH_LIVE_FINAL', // BRANCH CHECK
      effects: { hair: -100, money: +10000 }
    },
    rightChoice: {
      text: '去种田，不玩了',
      nextCardId: 'WIN_FARMER',
      effects: { san: +50 }
    }
  },

  // ==============================================================
  // 7. STREET STALL ARC (NEW)
  // ==============================================================
  'STALL_DAY_1': {
    id: 'STALL_DAY_1',
    text: '你买了一辆三轮车，决定卖“设计师手工淀粉肠”。',
    visualStyle: 'vendor',
    leftChoice: {
      text: '严格控温，每根必须一样焦',
      nextCardId: 'STALL_PRICE_WAR',
      effects: { san: -5, reputation: +10 }
    },
    rightChoice: {
      text: '随便烤烤，灵魂是辣椒面',
      nextCardId: 'STALL_PRICE_WAR',
      effects: { money: +50 }
    }
  },
  'STALL_PRICE_WAR': {
    id: 'STALL_PRICE_WAR',
    text: '隔壁大妈卖2元一根。你看着自己进货价3元的纯肉肠。',
    visualStyle: 'street',
    leftChoice: {
      text: '降价！卷死她！',
      nextCardId: 'STALL_CHEN_GUAN',
      effects: { money: -100, reputation: +10 }
    },
    rightChoice: {
      text: '包装！这是“法式香肠”',
      nextCardId: 'STALL_CHEN_GUAN',
      effects: { money: +200, san: +5 }
    }
  },
  'STALL_CHEN_GUAN': {
    id: 'STALL_CHEN_GUAN',
    text: '城管来了！大妈扛着车跑得飞快，你因为车上挂太多装饰品跑不动。',
    visualStyle: 'chaos',
    leftChoice: {
      text: '弃车保帅！跑！',
      nextCardId: 'STALL_LOGO_DESIGN',
      effects: { money: -500, hair: -5 }
    },
    rightChoice: {
      text: '跟他谈城市美学',
      nextCardId: 'STALL_LOGO_DESIGN',
      effects: { money: -200, reputation: +20 }
    }
  },
  'STALL_LOGO_DESIGN': {
    id: 'STALL_LOGO_DESIGN',
    text: '你的摊位虽然被罚了，但你设计的“悲伤香肠”LOGO在小红书火了。',
    visualStyle: 'freelance',
    leftChoice: {
      text: '开放加盟！收割韭菜',
      nextCardId: 'BRANCH_STALL_FINAL',
      effects: { money: +10000, reputation: -20 }
    },
    rightChoice: {
      text: '坚持直营，匠心精神',
      nextCardId: 'BRANCH_STALL_FINAL',
      effects: { san: +20, money: +1000 }
    }
  },

  // ==============================================================
  // 8. RANDOM POOL EVENTS (MULTI-PART)
  // ==============================================================
  'POOL_DAILY_1': {
    id: 'POOL_DAILY_1',
    text: '路边看到一张海报用了你也买不起的字体。',
    visualStyle: 'street',
    leftChoice: { text: '举报侵权！', nextCardId: 'POOL_DAILY_1_PART2', effects: { money: +50 } }, 
    rightChoice: { text: '无视，穷是我的错', nextCardId: 'POOL_RANDOM', effects: { san: +5 } }
  },
  'POOL_DAILY_1_PART2': {
    id: 'POOL_DAILY_1_PART2',
    text: '字体公司联系你，感谢你的举报，并送了你一套“永久免费试用版”。',
    visualStyle: 'corporate',
    leftChoice: { text: '收下！真香', nextCardId: 'POOL_RANDOM', effects: { reputation: +5, san: +5 } },
    rightChoice: { text: '我不稀罕！', nextCardId: 'POOL_RANDOM', effects: { san: +10 } }
  },
  
  // Gym Scam Arc
  'POOL_GYM_1': {
    id: 'POOL_GYM_1',
    text: '路边有人推销“设计师专属康复健身”。只要998。',
    visualStyle: 'street',
    leftChoice: { text: '办卡！我的腰不行了', nextCardId: 'POOL_GYM_2', effects: { money: -998 } },
    rightChoice: { text: '骗子！滚！', nextCardId: 'POOL_RANDOM', effects: { san: +5 } }
  },
  'POOL_GYM_2': {
    id: 'POOL_GYM_2',
    text: '健身房第二天就跑路了。只留下一个还没拆封的瑜伽球。',
    visualStyle: 'chaos',
    leftChoice: { text: '扛走瑜伽球止损', nextCardId: 'POOL_RANDOM', effects: { san: +5, money: +20 } },
    rightChoice: { text: '当场哭出声', nextCardId: 'POOL_RANDOM', effects: { san: -10 } }
  },

  'POOL_DAILY_2': {
    id: 'POOL_DAILY_2',
    text: '买奶茶时，你发现菜单没有对齐。强迫症发作。',
    visualStyle: 'vendor',
    leftChoice: { text: '帮店主改！', nextCardId: 'POOL_RANDOM', effects: { reputation: +10, san: -5 } },
    rightChoice: { text: '忍住不看！', nextCardId: 'POOL_RANDOM', effects: { san: -10 } }
  },
  'POOL_DAILY_3': {
    id: 'POOL_DAILY_3',
    text: '梦见自己还在做图，惊醒后发现手里拿着牙刷当压感笔。',
    visualStyle: 'home',
    leftChoice: { text: '继续睡，噩梦', nextCardId: 'POOL_RANDOM', effects: { san: +10 } },
    rightChoice: { text: '起来画画，灵感来了', nextCardId: 'POOL_RANDOM', effects: { san: -5, hair: -2 } }
  },
  'POOL_DAILY_4': {
    id: 'POOL_DAILY_4',
    text: '遇到高中同学，他问你能不能免费帮他P个婚纱照。',
    visualStyle: 'street',
    leftChoice: { text: '拉黑！友尽！', nextCardId: 'POOL_RANDOM', effects: { san: +10 } },
    rightChoice: { text: '收费5000！', nextCardId: 'POOL_RANDOM', effects: { money: +5000, reputation: -20 } }
  },
  'POOL_TREND_1': {
    id: 'POOL_TREND_1',
    text: '朋友圈都在“拼好饭”。你看着自己99元的轻食外卖陷入沉思。',
    visualStyle: 'vendor',
    leftChoice: { text: '加入拼饭群！', nextCardId: 'POOL_RANDOM', effects: { money: +20, reputation: -5 } },
    rightChoice: { text: '我是精致穷！', nextCardId: 'POOL_RANDOM', effects: { money: -50, san: +5 } }
  },
  'POOL_TREND_2': {
    id: 'POOL_TREND_2',
    text: 'DeepSeek服务器崩了。全公司都在等它恢复，没人干活。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '趁机摸鱼', nextCardId: 'POOL_RANDOM', effects: { san: +10 } },
    rightChoice: { text: '手动写代码装X', nextCardId: 'POOL_RANDOM', effects: { reputation: +20, hair: -5 } }
  },
  
  // Endings / Crisis
  'CRISIS_MONEY_1': { id: 'CRISIS_MONEY_1', text: '资金链断裂。你盯着路边的空瓶子。', visualStyle: 'street', leftChoice: { text: '捡瓶子', nextCardId: 'POOL_RANDOM', effects: { money: +50, san: -5 } }, rightChoice: { text: '网贷', nextCardId: 'POOL_RANDOM', effects: { money: +1000, reputation: -50, san: -20 } } },
  'CRISIS_SAN_1': { id: 'CRISIS_SAN_1', text: 'SAN值归零。世界变成了线框图。', visualStyle: 'chaos', leftChoice: { text: '深呼吸', nextCardId: 'POOL_RANDOM', effects: { san: +30 } }, rightChoice: { text: '裸奔', nextCardId: 'GAME_OVER_CRAZY', effects: {} } },
  'CRISIS_HAIR_1': { id: 'CRISIS_HAIR_1', text: '头皮很凉快。你成了反光板。', visualStyle: 'home', leftChoice: { text: '戴帽子', nextCardId: 'POOL_RANDOM', effects: { san: -5 } }, rightChoice: { text: '剃度', nextCardId: 'GAME_OVER_BALD', effects: {} } },

  // WIN States (Placeholders for ID lookups)
  'WIN_CEO_HEIR': { id: 'WIN_CEO_HEIR', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_SUGAR_BABY': { id: 'WIN_SUGAR_BABY', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_CRAZY': { id: 'GAME_OVER_CRAZY', text: '结局', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_POOR': { id: 'GAME_OVER_POOR', text: '结局', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_BALD': { id: 'GAME_OVER_BALD', text: '结局', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_JAIL': { id: 'GAME_OVER_JAIL', text: '结局', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_BANNED': { id: 'GAME_OVER_BANNED', text: '结局', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CORPORATE_RAT': { id: 'WIN_CORPORATE_RAT', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_DESIGN_GOD': { id: 'WIN_DESIGN_GOD', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_FARMER': { id: 'WIN_FARMER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_INFLUENCER': { id: 'WIN_INFLUENCER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_FULL_TIME_SON': { id: 'WIN_FULL_TIME_SON', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_WHISTLEBLOWER': { id: 'WIN_WHISTLEBLOWER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_DIGITAL_GHOST': { id: 'WIN_DIGITAL_GHOST', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_NOIR_DETECTIVE': { id: 'WIN_NOIR_DETECTIVE', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CITY_ARCHIVIST': { id: 'WIN_CITY_ARCHIVIST', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_BANKSY': { id: 'WIN_BANKSY', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_AGENCY_OWNER': { id: 'WIN_AGENCY_OWNER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_YES_MAN': { id: 'WIN_YES_MAN', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_LEADER': { id: 'WIN_CULT_LEADER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_WHISTLEBLOWER': { id: 'WIN_CULT_WHISTLEBLOWER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_ESCAPED': { id: 'WIN_CULT_ESCAPED', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_LIVE_STREAMER': { id: 'WIN_CULT_LIVE_STREAMER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_NFT_GURU': { id: 'WIN_CULT_NFT_GURU', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_AI_SERVANT': { id: 'WIN_CULT_AI_SERVANT', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_AI_WIFE': { id: 'WIN_CULT_AI_WIFE', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_ANTI_CULT_EXPERT': { id: 'WIN_CULT_ANTI_CULT_EXPERT', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_NEW_CULT': { id: 'WIN_CULT_NEW_CULT', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_CULT_AI_CONTROLLED': { id: 'WIN_CULT_AI_CONTROLLED', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_CULT_ARRESTED': { id: 'GAME_OVER_CULT_ARRESTED', text: 'GAME_OVER', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_CULT_BRAINWASHED': { id: 'GAME_OVER_CULT_BRAINWASHED', text: 'GAME_OVER', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'GAME_OVER_CULT_AI_TAKEOVER': { id: 'GAME_OVER_CULT_AI_TAKEOVER', text: 'GAME_OVER', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
  'WIN_PET_WHISPERER': { id: 'WIN_PET_WHISPERER', text: 'WIN', leftChoice: { text:'R', nextCardId:'START', effects:{} }, rightChoice: { text:'R', nextCardId:'START', effects:{} } },
};

export const POOLS: Record<string, string[]> = {
    'RANDOM': [
        'POOL_DAILY_1', 'POOL_DAILY_2', 'POOL_DAILY_3', 'POOL_DAILY_4', 
        'POOL_TREND_1', 'POOL_TREND_2', 'POOL_GYM_1', 'CULT_START'
    ]
};
