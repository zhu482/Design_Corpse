import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// REMOTE (数字游民) STORYLINE DATABASE
// ============================================================================

export const REMOTE_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 启程 (THE DEPARTURE)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'REMOTE_S1_N_INTRO': {
    id: 'REMOTE_S1_N_INTRO',
    text: '你刷到一条视频：一个程序员在巴厘岛的海边敲代码，背景是夕阳。你关掉视频，打开机票网站。',
    visualStyle: 'freelance',
    leftChoice: { text: '立刻订机票', nextCardId: '', effects: { money: -2000, san: +15 } },
    rightChoice: { text: '先研究一下', nextCardId: '', effects: { money: -100, san: +5 } }
  },
  'REMOTE_S1_N_DESTINATION': {
    id: 'REMOTE_S1_N_DESTINATION',
    text: '你打开地图，发现巴厘岛的机票比清迈贵一倍。但攻略说巴厘岛有"数字游民社区"，全是和你一样的人。你开始怀疑这是不是传销。',
    visualStyle: 'freelance',
    leftChoice: { text: '选巴厘岛', nextCardId: '', effects: { money: -1500, reputation: +10 } },
    rightChoice: { text: '选清迈', nextCardId: '', effects: { money: -800, san: +10 } }
  },
  'REMOTE_S1_N_VISA': {
    id: 'REMOTE_S1_N_VISA',
    text: '你发现旅游签只能待30天。中介说："可以办商务签，但要5000块，而且不能工作。"你看着钱包，突然意识到"数字游民"可能是违法的。',
    visualStyle: 'freelance',
    leftChoice: { text: '办商务签', nextCardId: '', effects: { money: -5000, san: +10 } },
    rightChoice: { text: '先旅游签', nextCardId: '', effects: { money: -300, san: -5 } }
  },
  'REMOTE_S1_N_PACKING': {
    id: 'REMOTE_S1_N_PACKING',
    text: '你开始打包。你发现自己的东西比想象中多：3个显示器、机械键盘、人体工学椅...你开始怀疑"游民"的定义。最后你只带了一个背包。',
    visualStyle: 'home',
    leftChoice: { text: '精简到一箱', nextCardId: '', effects: { money: -200, san: +15 } },
    rightChoice: { text: '全带上', nextCardId: '', effects: { money: -800, san: -10 } }
  },
  'REMOTE_S1_N_GOODBYE': {
    id: 'REMOTE_S1_N_GOODBYE',
    text: '你告诉朋友你要去当数字游民。他们说："记得发朋友圈，让我们羡慕一下。"你突然意识到，这可能就是你的新工作：表演"自由"。',
    visualStyle: 'home',
    leftChoice: { text: '认真告别', nextCardId: '', effects: { reputation: +15, san: +10 } },
    rightChoice: { text: '发个朋友圈', nextCardId: '', effects: { reputation: +20, san: +5 } }
  },
  'REMOTE_S1_N_WORK_SETUP': {
    id: 'REMOTE_S1_N_WORK_SETUP',
    text: '你的笔记本用了3年，风扇声音像拖拉机。你看着那些"数字游民必备装备"的广告，突然觉得自己的设备配不上这个身份。你开始怀疑"游民"是不是就是"有钱人"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '升级设备', nextCardId: '', effects: { money: -3000, san: +15 } },
    rightChoice: { text: '凑合用', nextCardId: '', effects: { money: -500, san: -5 } }
  },
  'REMOTE_S1_N_FINANCES': {
    id: 'REMOTE_S1_N_FINANCES',
    text: '你计算了一下：机票3000，住宿每月2000，生活费3000...你看着银行卡余额，突然觉得"游民"这个词很讽刺。你开始怀疑自己是不是在"流浪"。',
    visualStyle: 'freelance',
    leftChoice: { text: '多存点钱', nextCardId: '', effects: { money: +3000, san: -15 } },
    rightChoice: { text: '边走边赚', nextCardId: '', effects: { money: -1000, san: +10 } }
  },
  'REMOTE_S1_N_INSURANCE': {
    id: 'REMOTE_S1_N_INSURANCE',
    text: '保险公司的客服说："数字游民保险？我们只有旅游险。"你看着条款，发现"工作"不在保障范围内。你开始怀疑自己是不是在违法。你决定不买了。',
    visualStyle: 'freelance',
    leftChoice: { text: '买旅游险', nextCardId: '', effects: { money: -800, san: -5 } },
    rightChoice: { text: '不买', nextCardId: '', effects: { money: +500, san: -15 } }
  },
  'REMOTE_S1_N_LANGUAGE': {
    id: 'REMOTE_S1_N_LANGUAGE',
    text: '你下载了语言学习APP。你发现"你好"和"谢谢"的发音完全不一样。你开始怀疑自己能不能在当地生存。你决定用翻译软件。',
    visualStyle: 'freelance',
    leftChoice: { text: '认真学', nextCardId: '', effects: { money: -300, reputation: +15, san: +10 } },
    rightChoice: { text: '用翻译软件', nextCardId: '', effects: { money: -50, san: -5 } }
  },
  'REMOTE_S1_N_LAST_DAY': {
    id: 'REMOTE_S1_N_LAST_DAY',
    text: '这是你在家的最后一天。你看着满墙的设计稿，突然意识到这些可能就是你最后的作品。你开始怀疑自己的决定。你拍了一张照片。',
    visualStyle: 'home',
    leftChoice: { text: '拍照留念', nextCardId: '', effects: { san: +20 } },
    rightChoice: { text: '直接走', nextCardId: '', effects: { san: +5 } }
  },
  'REMOTE_S1_N_AIRPORT': {
    id: 'REMOTE_S1_N_AIRPORT',
    text: '你在机场。你看着那些拖着行李箱的人，突然意识到自己也是他们中的一员。你开始怀疑"游民"和"流浪"的区别。你发了一条朋友圈。',
    visualStyle: 'freelance',
    leftChoice: { text: '发朋友圈', nextCardId: '', effects: { reputation: +25, san: +15 } },
    rightChoice: { text: '安静等待', nextCardId: '', effects: { san: +10 } }
  },
  'REMOTE_S1_N_FLIGHT': {
    id: 'REMOTE_S1_N_FLIGHT',
    text: '你在飞机上。你看着窗外的云，突然意识到自己正在离开熟悉的一切。你开始怀疑"自由"是不是就是"孤独"的另一种说法。你睡着了。',
    visualStyle: 'freelance',
    leftChoice: { text: '睡觉', nextCardId: '', effects: { san: +15 } },
    rightChoice: { text: '看攻略', nextCardId: '', effects: { reputation: +10, san: +10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'REMOTE_S1_K_DECISION': {
    id: 'REMOTE_S1_K_DECISION',
    text: '你的老板说："远程工作可以，但工资减半。"你看着合同，突然意识到"自由"的代价可能是"贫穷"。你开始怀疑自己是不是选错了。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '接受，走人', 
      nextCardId: '', 
      effects: { money: -2000, san: +25, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '拒绝，辞职', 
      nextCardId: '', 
      effects: { money: -3000, san: +30, setFlag: FLAGS.REMOTE.NOMAD } 
    }
  },
  'REMOTE_S1_K_DESTINATION_CHOICE': {
    id: 'REMOTE_S1_K_DESTINATION_CHOICE',
    text: '你必须在两个目的地中选择：巴厘岛（便宜但全是游客）或清迈（贵但安静）。你看着攻略，发现两个地方的评价都很极端。你开始怀疑这是不是营销。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '选巴厘岛', 
      nextCardId: '', 
      effects: { money: -1200, reputation: +15, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '选清迈', 
      nextCardId: '', 
      effects: { money: -2500, san: +20, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S1_K_WORK_MODE': {
    id: 'REMOTE_S1_K_WORK_MODE',
    text: '你必须决定工作模式：接单（自由但不稳定）还是远程全职（稳定但束缚）。你看着两个选项，突然意识到自己可能选错了人生。你开始怀疑"自由"是不是就是"不稳定"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '接单，自由', 
      nextCardId: '', 
      effects: { money: -800, san: +25, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '远程全职', 
      nextCardId: '', 
      effects: { money: +1500, san: -15, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S1_K_FAREWELL': {
    id: 'REMOTE_S1_K_FAREWELL',
    text: '你的家人说："你这是在逃避现实。"你看着他们，突然意识到他们可能说得对。但你还是要走。你开始怀疑"自由"是不是就是"逃避"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { 
      text: '坚持离开', 
      nextCardId: '', 
      effects: { reputation: -25, san: +20, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '放弃，留下', 
      nextCardId: '', 
      effects: { money: +1500, reputation: +25, san: -25 } 
    }
  },

  // ==========================================================================
  // STAGE 2: 适应期 (THE ADAPTATION)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'REMOTE_S2_N_ARRIVAL': {
    id: 'REMOTE_S2_N_ARRIVAL',
    text: '你到达了目的地。你看着那些"数字游民友好"的招牌，突然意识到这里可能比你想象的更商业化。你开始怀疑"游民"是不是就是"游客"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '兴奋探索', nextCardId: '', effects: { san: +20, money: -300 } },
    rightChoice: { text: '先休息', nextCardId: '', effects: { san: +15, money: -150 } }
  },
  'REMOTE_S2_N_TIMEZONE': {
    id: 'REMOTE_S2_N_TIMEZONE',
    text: '时差让你崩溃。你看着凌晨3点的会议邀请，突然意识到"远程工作"可能比"坐班"更累。你的生物钟开始怀疑人生。你决定调整作息。',
    visualStyle: 'freelance',
    leftChoice: { text: '调整作息', nextCardId: '', effects: { san: -15, reputation: +15 } },
    rightChoice: { text: '拒绝会议', nextCardId: '', effects: { san: +15, reputation: -15 } }
  },
  'REMOTE_S2_N_WIFI': {
    id: 'REMOTE_S2_N_WIFI',
    text: '酒店的WiFi断了。你看着加载中的页面，突然意识到自己的职业生涯可能就卡在这个加载圈里。你开始怀疑"游民"是不是就是"无家可归"的另一种说法。你决定找咖啡厅。',
    visualStyle: 'freelance',
    leftChoice: { text: '找咖啡厅', nextCardId: '', effects: { money: -100, san: -10 } },
    rightChoice: { text: '用手机热点', nextCardId: '', effects: { money: -300, san: -15 } }
  },
  'REMOTE_S2_N_ACCOMMODATION': {
    id: 'REMOTE_S2_N_ACCOMMODATION',
    text: '你找住处。你发现那些"数字游民友好"的公寓，价格比国内还贵。你开始怀疑"游民"是不是就是"有钱人"的另一种说法。你决定住青旅。',
    visualStyle: 'home',
    leftChoice: { text: '租公寓', nextCardId: '', effects: { money: -1200, san: +20 } },
    rightChoice: { text: '住青旅', nextCardId: '', effects: { money: -300, san: -10 } }
  },
  'REMOTE_S2_N_COWORKING': {
    id: 'REMOTE_S2_N_COWORKING',
    text: '你找到了联合办公空间。你看着那些同样在敲代码的人，突然意识到这里可能比办公室更卷。大家都在比谁更"自由"。你决定办月卡。',
    visualStyle: 'freelance',
    leftChoice: { text: '办月卡', nextCardId: '', effects: { money: -500, reputation: +20, san: +15 } },
    rightChoice: { text: '偶尔去', nextCardId: '', effects: { money: -200, san: +10 } }
  },
  'REMOTE_S2_N_CULTURE_SHOCK': {
    id: 'REMOTE_S2_N_CULTURE_SHOCK',
    text: '你遇到了文化冲击。你看着那些你不懂的风俗，突然意识到自己可能永远无法融入这里。你开始怀疑"游民"是不是就是"局外人"的另一种说法。你决定努力适应。',
    visualStyle: 'freelance',
    leftChoice: { text: '努力适应', nextCardId: '', effects: { reputation: +15, san: -15 } },
    rightChoice: { text: '保持距离', nextCardId: '', effects: { san: +10 } }
  },
  'REMOTE_S2_N_LONELINESS': {
    id: 'REMOTE_S2_N_LONELINESS',
    text: '你开始感到孤独。你看着空荡荡的房间，突然意识到"自由"可能就是用"孤独"换来的。你开始怀疑自己是不是选错了。你决定找朋友。',
    visualStyle: 'home',
    leftChoice: { text: '找朋友', nextCardId: '', effects: { reputation: +20, san: +20, money: -300 } },
    rightChoice: { text: '享受孤独', nextCardId: '', effects: { san: -15 } }
  },
  'REMOTE_S2_N_FOOD': {
    id: 'REMOTE_S2_N_FOOD',
    text: '你尝试当地食物。你看着那些奇怪的食材，突然意识到自己的胃可能比想象中更保守。你开始怀念家乡的泡面。你决定勇敢尝试。',
    visualStyle: 'freelance',
    leftChoice: { text: '勇敢尝试', nextCardId: '', effects: { money: -80, reputation: +15, san: +10 } },
    rightChoice: { text: '吃熟悉的', nextCardId: '', effects: { money: -150, san: +5 } }
  },
  'REMOTE_S2_N_INCOME': {
    id: 'REMOTE_S2_N_INCOME',
    text: '你的收入不稳定。你看着银行余额，发现它比你的头发还少。你开始怀疑"游民"是不是就是"穷游"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '多接单', nextCardId: '', effects: { money: +1200, san: -20, hair: -5 } },
    rightChoice: { text: '节省开支', nextCardId: '', effects: { money: -600, san: +15 } }
  },
  'REMOTE_S2_N_VISA_RUN': {
    id: 'REMOTE_S2_N_VISA_RUN',
    text: '你的签证快到期了。你必须"签证跑"——出境再入境。你看着边境，突然意识到自己可能是个"非法移民"。你开始怀疑"游民"是不是就是"逃犯"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '去邻国', nextCardId: '', effects: { money: -600, san: -15 } },
    rightChoice: { text: '找中介', nextCardId: '', effects: { money: -1200, san: +5 } }
  },
  'REMOTE_S2_N_COMMUNITY': {
    id: 'REMOTE_S2_N_COMMUNITY',
    text: '你加入了数字游民社区。你看着那些分享经验的人，发现他们都在卖课程。你开始怀疑"游民"是不是就是"传销"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '积极参与', nextCardId: '', effects: { reputation: +25, san: +20, money: -200 } },
    rightChoice: { text: '默默观察', nextCardId: '', effects: { san: +10 } }
  },
  'REMOTE_S2_N_ROUTINE': {
    id: 'REMOTE_S2_N_ROUTINE',
    text: '你开始建立工作流程。你看着时间表，发现它比你的生活还规律。你开始怀疑"游民"是不是就是"上班族"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '严格作息', nextCardId: '', effects: { money: +600, san: +15 } },
    rightChoice: { text: '随性工作', nextCardId: '', effects: { san: +20, money: -300 } }
  },
  'REMOTE_S2_N_SCAM': {
    id: 'REMOTE_S2_N_SCAM',
    text: '你遇到了一个"数字游民导师"，他说可以教你如何月入10万。你看着他的朋友圈，发现全是豪车和美女。你开始怀疑这是不是传销。',
    visualStyle: 'freelance',
    leftChoice: { text: '交钱学习', nextCardId: 'REMOTE_S2_N_SCAM_RESULT', effects: { money: -3000, reputation: -20 } },
    rightChoice: { text: '拒绝，走人', nextCardId: '', effects: { san: +15 } }
  },
  'REMOTE_S2_N_SCAM_RESULT': {
    id: 'REMOTE_S2_N_SCAM_RESULT',
    text: '你交了钱，发现课程全是废话。你看着那些"成功案例"，发现都是托。你开始怀疑"游民"是不是就是"韭菜"的另一种说法。',
    visualStyle: 'chaos',
    leftChoice: { text: '报警', nextCardId: '', effects: { reputation: +10, san: -10 } },
    rightChoice: { text: '算了，认栽', nextCardId: '', effects: { san: -20 } }
  },
  'REMOTE_S2_N_RELATIONSHIP': {
    id: 'REMOTE_S2_N_RELATIONSHIP',
    text: '你在联合办公空间遇到了一个同样来自中国的设计师。你们聊得很投机，但你知道这只是暂时的。你开始怀疑"游民"是不是就是"过客"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '深入交往', nextCardId: '', effects: { reputation: +20, san: +25, money: -200 } },
    rightChoice: { text: '保持距离', nextCardId: '', effects: { san: +5 } }
  },

  // --- KEY POOL (4 Cards) ---
  'REMOTE_S2_K_SETTLE': {
    id: 'REMOTE_S2_K_SETTLE',
    text: '你开始考虑是否要在这里定居。你看着这个城市，发现它比你想象中更贵。你开始怀疑"游民"是不是就是"移民"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { 
      text: '决定定居', 
      nextCardId: '', 
      effects: { money: -2500, reputation: +25, setFlag: FLAGS.REMOTE.SETTLER } 
    },
    rightChoice: { 
      text: '继续游牧', 
      nextCardId: '', 
      effects: { money: -600, san: +20, setFlag: FLAGS.REMOTE.NOMAD } 
    }
  },
  'REMOTE_S2_K_IDENTITY': {
    id: 'REMOTE_S2_K_IDENTITY',
    text: '你开始怀疑自己的身份。你看着那些"数字游民"的标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '接受身份', 
      nextCardId: '', 
      effects: { reputation: +20, san: +15, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '拒绝标签', 
      nextCardId: '', 
      effects: { san: +25, reputation: -10, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S2_K_HOMESICK': {
    id: 'REMOTE_S2_K_HOMESICK',
    text: '你开始想家。你看着那些家乡的照片，发现它们可能就是你最后的回忆。你开始怀疑"游民"是不是就是"流放"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { 
      text: '买机票回家', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +30, san: +30, setFlag: FLAGS.REMOTE.SETTLER } 
    },
    rightChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { san: -20, setFlag: FLAGS.REMOTE.NOMAD } 
    }
  },
  'REMOTE_S2_K_WORK_CRISIS': {
    id: 'REMOTE_S2_K_WORK_CRISIS',
    text: '你的客户突然取消了订单。你看着空荡荡的邮箱，发现自己的收入可能就卡在这里。你开始怀疑"游民"是不是就是"失业"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '找新客户', 
      nextCardId: '', 
      effects: { money: +800, reputation: +15, san: -10, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '考虑回国', 
      nextCardId: '', 
      effects: { money: -1500, reputation: -10, san: +20, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },

  // ==========================================================================
  // STAGE 3: 游牧生活 (THE NOMADIC LIFE)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'REMOTE_S3_N_NEW_DESTINATION': {
    id: 'REMOTE_S3_N_NEW_DESTINATION',
    text: '你决定换个地方。你看着地图，发现每个地方都写着"数字游民友好"。你开始怀疑这是不是营销。你选了一个最便宜的。',
    visualStyle: 'freelance',
    leftChoice: { text: '选便宜的', nextCardId: '', effects: { money: -800, san: +10 } },
    rightChoice: { text: '选贵的', nextCardId: '', effects: { money: -2000, san: +20 } }
  },
  'REMOTE_S3_N_LUGGAGE': {
    id: 'REMOTE_S3_N_LUGGAGE',
    text: '你的行李在机场丢了。你看着空荡荡的传送带，发现自己的"游民生活"可能就卡在这里。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'chaos',
    leftChoice: { text: '报警', nextCardId: '', effects: { money: -500, reputation: +10, san: -15 } },
    rightChoice: { text: '算了，重新买', nextCardId: '', effects: { money: -2000, san: -20 } }
  },
  'REMOTE_S3_N_LANGUAGE_BARRIER': {
    id: 'REMOTE_S3_N_LANGUAGE_BARRIER',
    text: '你遇到了语言障碍。你看着那些你不懂的文字，发现自己的"游民生活"可能就卡在这里。你开始怀疑"游民"是不是就是"文盲"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '学语言', nextCardId: '', effects: { money: -400, reputation: +20, san: +15 } },
    rightChoice: { text: '用翻译软件', nextCardId: '', effects: { money: -100, san: -5 } }
  },
  'REMOTE_S3_N_CULTURE_CLASH': {
    id: 'REMOTE_S3_N_CULTURE_CLASH',
    text: '你遇到了文化冲突。你看着那些你不懂的风俗，发现自己的"游民生活"可能就卡在这里。你开始怀疑"游民"是不是就是"局外人"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '努力适应', nextCardId: '', effects: { reputation: +20, san: -20 } },
    rightChoice: { text: '保持距离', nextCardId: '', effects: { san: +10 } }
  },
  'REMOTE_S3_N_INCOME_DROP': {
    id: 'REMOTE_S3_N_INCOME_DROP',
    text: '你的收入下降了。你看着银行余额，发现它比你的头发还少。你开始怀疑"游民"是不是就是"穷游"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '多接单', nextCardId: '', effects: { money: +1000, san: -25, hair: -8 } },
    rightChoice: { text: '节省开支', nextCardId: '', effects: { money: -800, san: +20 } }
  },
  'REMOTE_S3_N_BURNOUT': {
    id: 'REMOTE_S3_N_BURNOUT',
    text: '你开始感到倦怠。你看着那些"数字游民"的照片，发现它们可能都是假的。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '休息一下', nextCardId: '', effects: { money: -500, san: +30 } },
    rightChoice: { text: '继续工作', nextCardId: '', effects: { money: +600, san: -25 } }
  },
  'REMOTE_S3_N_RELATIONSHIP_END': {
    id: 'REMOTE_S3_N_RELATIONSHIP_END',
    text: '你的异地恋结束了。你看着那些聊天记录，发现它们可能就是你最后的回忆。你开始怀疑"游民"是不是就是"孤独"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '买机票回去', nextCardId: '', effects: { money: -2000, reputation: +25, san: +25 } },
    rightChoice: { text: '继续坚持', nextCardId: '', effects: { san: -20 } }
  },
  'REMOTE_S3_N_NEW_FRIENDS': {
    id: 'REMOTE_S3_N_NEW_FRIENDS',
    text: '你交到了新朋友。你看着那些同样"游民"的人，发现他们可能都是过客。你开始怀疑"游民"是不是就是"过客"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '深入交往', nextCardId: '', effects: { reputation: +25, san: +30, money: -300 } },
    rightChoice: { text: '保持距离', nextCardId: '', effects: { san: +10 } }
  },
  'REMOTE_S3_N_VISA_PROBLEM': {
    id: 'REMOTE_S3_N_VISA_PROBLEM',
    text: '你的签证出了问题。你看着那些文件，发现自己的"游民生活"可能就卡在这里。你开始怀疑"游民"是不是就是"非法移民"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '找中介', nextCardId: '', effects: { money: -2000, san: +10 } },
    rightChoice: { text: '自己处理', nextCardId: '', effects: { money: -500, san: -15 } }
  },
  'REMOTE_S3_N_WORK_OPPORTUNITY': {
    id: 'REMOTE_S3_N_WORK_OPPORTUNITY',
    text: '你收到了一个工作机会，但需要回国。你看着那些条件，发现它们可能就是你最后的希望。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '接受，回国', nextCardId: '', effects: { money: +2000, reputation: +30, san: +20 } },
    rightChoice: { text: '拒绝，继续', nextCardId: '', effects: { san: -15 } }
  },
  'REMOTE_S3_N_IDENTITY_CRISIS': {
    id: 'REMOTE_S3_N_IDENTITY_CRISIS',
    text: '你开始怀疑自己的身份。你看着那些"数字游民"的标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { text: '接受身份', nextCardId: '', effects: { reputation: +15, san: +20 } },
    rightChoice: { text: '拒绝标签', nextCardId: '', effects: { san: +25, reputation: -15 } }
  },
  'REMOTE_S3_N_HOMESICK_AGAIN': {
    id: 'REMOTE_S3_N_HOMESICK_AGAIN',
    text: '你又开始想家了。你看着那些家乡的照片，发现它们可能就是你最后的回忆。你开始怀疑"游民"是不是就是"流放"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '买机票回家', nextCardId: '', effects: { money: -2000, reputation: +30, san: +30 } },
    rightChoice: { text: '继续坚持', nextCardId: '', effects: { san: -25 } }
  },

  // --- KEY POOL (4 Cards) ---
  'REMOTE_S3_K_LIFE_CHOICE': {
    id: 'REMOTE_S3_K_LIFE_CHOICE',
    text: '你必须决定：继续游牧还是回国？你看着两个选项，发现它们可能都是错的。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续游牧', 
      nextCardId: '', 
      effects: { money: -1000, san: +25, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '回国', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +35, san: +30, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S3_K_RELATIONSHIP': {
    id: 'REMOTE_S3_K_RELATIONSHIP',
    text: '你遇到了一个同样"游民"的人，你们相爱了。但你知道这只是暂时的。你开始怀疑"游民"是不是就是"过客"的另一种说法。',
    visualStyle: 'love',
    leftChoice: { 
      text: '深入交往', 
      nextCardId: '', 
      effects: { reputation: +30, san: +35, money: -500, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '保持距离', 
      nextCardId: '', 
      effects: { san: +15, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S3_K_CAREER': {
    id: 'REMOTE_S3_K_CAREER',
    text: '你收到了一个工作机会，但需要定居。你看着那些条件，发现它们可能就是你最后的希望。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '接受，定居', 
      nextCardId: '', 
      effects: { money: +3000, reputation: +40, san: +25, setFlag: FLAGS.REMOTE.SETTLER } 
    },
    rightChoice: { 
      text: '拒绝，继续', 
      nextCardId: '', 
      effects: { san: -20, setFlag: FLAGS.REMOTE.NOMAD } 
    }
  },
  'REMOTE_S3_K_PHILOSOPHY': {
    id: 'REMOTE_S3_K_PHILOSOPHY',
    text: '你开始思考"游民"的意义。你看着那些标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '接受意义', 
      nextCardId: '', 
      effects: { reputation: +25, san: +30, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '拒绝标签', 
      nextCardId: '', 
      effects: { san: +35, reputation: -20, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },

  // ==========================================================================
  // STAGE 4: 去留时刻 (THE CROSSROADS)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'REMOTE_S4_N_FINAL_DESTINATION': {
    id: 'REMOTE_S4_N_FINAL_DESTINATION',
    text: '你来到了最后一个目的地。你看着那些"数字游民"的广告，发现它们可能都是营销。你开始怀疑"游民"是不是就是"游客"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '继续游牧', nextCardId: '', effects: { money: -800, san: +15 } },
    rightChoice: { text: '考虑定居', nextCardId: '', effects: { money: -2000, reputation: +20, san: +20 } }
  },
  'REMOTE_S4_N_MONEY_RUNS_OUT': {
    id: 'REMOTE_S4_N_MONEY_RUNS_OUT',
    text: '你的钱快花完了。你看着银行余额，发现它比你的头发还少。你开始怀疑"游民"是不是就是"穷游"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '借钱继续', nextCardId: '', effects: { money: +2000, reputation: -20, san: -15 } },
    rightChoice: { text: '准备回国', nextCardId: '', effects: { money: -1500, reputation: +25, san: +25 } }
  },
  'REMOTE_S4_N_FAMILY_PRESSURE': {
    id: 'REMOTE_S4_N_FAMILY_PRESSURE',
    text: '你的家人开始施压。他们说："你这是在逃避现实。"你看着那些消息，发现它们可能都是对的。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '坚持游牧', nextCardId: '', effects: { reputation: -30, san: +20 } },
    rightChoice: { text: '考虑回国', nextCardId: '', effects: { reputation: +30, san: +25 } }
  },
  'REMOTE_S4_N_CAREER_DEAD_END': {
    id: 'REMOTE_S4_N_CAREER_DEAD_END',
    text: '你的职业生涯陷入了瓶颈。你看着那些简历，发现它们可能都是空的。你开始怀疑"游民"是不是就是"失业"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '继续接单', nextCardId: '', effects: { money: +800, san: -20 } },
    rightChoice: { text: '考虑转型', nextCardId: '', effects: { money: -1000, reputation: +20, san: +15 } }
  },
  'REMOTE_S4_N_LONELINESS_PEAK': {
    id: 'REMOTE_S4_N_LONELINESS_PEAK',
    text: '你的孤独达到了顶峰。你看着那些"数字游民"的照片，发现它们可能都是假的。你开始怀疑"游民"是不是就是"孤独"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '找朋友', nextCardId: '', effects: { reputation: +25, san: +30, money: -400 } },
    rightChoice: { text: '享受孤独', nextCardId: '', effects: { san: -25 } }
  },
  'REMOTE_S4_N_VISA_EXPIRES': {
    id: 'REMOTE_S4_N_VISA_EXPIRES',
    text: '你的签证又到期了。你看着那些文件，发现自己的"游民生活"可能就卡在这里。你开始怀疑"游民"是不是就是"非法移民"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '再跑一次', nextCardId: '', effects: { money: -800, san: -15 } },
    rightChoice: { text: '考虑回国', nextCardId: '', effects: { money: -2000, reputation: +20, san: +20 } }
  },
  'REMOTE_S4_N_REFLECTION': {
    id: 'REMOTE_S4_N_REFLECTION',
    text: '你开始反思这段经历。你看着那些"数字游民"的标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { text: '接受经历', nextCardId: '', effects: { reputation: +20, san: +25 } },
    rightChoice: { text: '否定一切', nextCardId: '', effects: { san: -20 } }
  },
  'REMOTE_S4_N_NEW_OPPORTUNITY': {
    id: 'REMOTE_S4_N_NEW_OPPORTUNITY',
    text: '你收到了一个新的工作机会，但需要回国。你看着那些条件，发现它们可能就是你最后的希望。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '接受，回国', nextCardId: '', effects: { money: +2500, reputation: +35, san: +30 } },
    rightChoice: { text: '拒绝，继续', nextCardId: '', effects: { san: -20 } }
  },
  'REMOTE_S4_N_COMMUNITY_LEAVE': {
    id: 'REMOTE_S4_N_COMMUNITY_LEAVE',
    text: '你发现数字游民社区里的人都在离开。你看着那些告别消息，发现它们可能都是真的。你开始怀疑"游民"是不是就是"过客"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { text: '也离开', nextCardId: '', effects: { reputation: +15, san: +20 } },
    rightChoice: { text: '继续坚持', nextCardId: '', effects: { san: -15 } }
  },
  'REMOTE_S4_N_IDENTITY_FINAL': {
    id: 'REMOTE_S4_N_IDENTITY_FINAL',
    text: '你开始怀疑自己的身份。你看着那些"数字游民"的标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { text: '接受身份', nextCardId: '', effects: { reputation: +20, san: +25 } },
    rightChoice: { text: '拒绝标签', nextCardId: '', effects: { san: +30, reputation: -20 } }
  },
  'REMOTE_S4_N_HOMESICK_FINAL': {
    id: 'REMOTE_S4_N_HOMESICK_FINAL',
    text: '你最后一次想家。你看着那些家乡的照片，发现它们可能就是你最后的回忆。你开始怀疑"游民"是不是就是"流放"的另一种说法。',
    visualStyle: 'home',
    leftChoice: { text: '买机票回家', nextCardId: '', effects: { money: -2000, reputation: +35, san: +35 } },
    rightChoice: { text: '继续坚持', nextCardId: '', effects: { san: -30 } }
  },
  'REMOTE_S4_N_LAST_CHOICE': {
    id: 'REMOTE_S4_N_LAST_CHOICE',
    text: '你必须做出最后的决定。你看着两个选项，发现它们可能都是错的。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { text: '继续游牧', nextCardId: '', effects: { money: -1000, san: +20 } },
    rightChoice: { text: '准备回国', nextCardId: '', effects: { money: -2000, reputation: +30, san: +30 } }
  },

  // --- KEY POOL (4 Cards) ---
  'REMOTE_S4_K_FINAL_DECISION': {
    id: 'REMOTE_S4_K_FINAL_DECISION',
    text: '你必须决定：继续游牧还是回国？你看着两个选项，发现它们可能都是错的。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续游牧', 
      nextCardId: '', 
      effects: { money: -1500, san: +30, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '回国', 
      nextCardId: '', 
      effects: { money: -2500, reputation: +40, san: +35, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S4_K_CAREER_FINAL': {
    id: 'REMOTE_S4_K_CAREER_FINAL',
    text: '你收到了一个工作机会，但需要定居。你看着那些条件，发现它们可能就是你最后的希望。你开始怀疑"游民"是不是就是"逃避"的另一种说法。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '接受，定居', 
      nextCardId: '', 
      effects: { money: +4000, reputation: +45, san: +30, setFlag: FLAGS.REMOTE.SETTLER } 
    },
    rightChoice: { 
      text: '拒绝，继续', 
      nextCardId: '', 
      effects: { san: -25, setFlag: FLAGS.REMOTE.NOMAD } 
    }
  },
  'REMOTE_S4_K_RELATIONSHIP_FINAL': {
    id: 'REMOTE_S4_K_RELATIONSHIP_FINAL',
    text: '你遇到了一个同样"游民"的人，你们相爱了。但你知道这只是暂时的。你开始怀疑"游民"是不是就是"过客"的另一种说法。',
    visualStyle: 'love',
    leftChoice: { 
      text: '深入交往', 
      nextCardId: '', 
      effects: { reputation: +35, san: +40, money: -600, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '保持距离', 
      nextCardId: '', 
      effects: { san: +20, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },
  'REMOTE_S4_K_PHILOSOPHY_FINAL': {
    id: 'REMOTE_S4_K_PHILOSOPHY_FINAL',
    text: '你开始思考"游民"的意义。你看着那些标签，发现它们可能都是营销。你开始怀疑"游民"是不是就是"流浪汉"的另一种说法。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '接受意义', 
      nextCardId: '', 
      effects: { reputation: +30, san: +35, setFlag: FLAGS.REMOTE.NOMAD } 
    },
    rightChoice: { 
      text: '拒绝标签', 
      nextCardId: '', 
      effects: { san: +40, reputation: -25, setFlag: FLAGS.REMOTE.SETTLER } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_NOMAD_KING': {
    id: 'WIN_NOMAD_KING',
    text: '【结局：游牧之王】\n你成为了真正的数字游民。你走遍了世界，但你的心永远在路上。你发现"游民"可能就是你的人生。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_SETTLER': {
    id: 'WIN_SETTLER',
    text: '【结局：定居者】\n你找到了一个地方，决定定居。你发现"游民"可能只是你人生的一段经历。你开始新的生活。',
    visualStyle: 'home',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_REMOTE_SUCCESS': {
    id: 'WIN_REMOTE_SUCCESS',
    text: '【结局：远程成功】\n你成为了成功的远程工作者。你发现"游民"可能就是你的事业。你开始新的职业生涯。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_HOME_RETURN': {
    id: 'WIN_HOME_RETURN',
    text: '【结局：归乡】\n你回到了家乡。你发现"游民"可能只是你人生的一段经历。你开始新的生活。',
    visualStyle: 'home',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_DIGITAL_NOMAD': {
    id: 'WIN_DIGITAL_NOMAD',
    text: '【结局：数字游民】\n你成为了真正的数字游民。你走遍了世界，但你的心永远在路上。你发现"游民"可能就是你的人生。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_REMOTE_LEGEND': {
    id: 'WIN_REMOTE_LEGEND',
    text: '【结局：远程传说】\n你成为了远程工作的传奇。你发现"游民"可能就是你的事业。你开始新的职业生涯。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_POOR': {
    id: 'GAME_OVER_POOR',
    text: '【结局：破产】\n你的钱花完了。你发现"游民"可能就是"穷游"的另一种说法。你开始怀疑自己的决定。',
    visualStyle: 'street',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_LONELY': {
    id: 'GAME_OVER_LONELY',
    text: '【结局：孤独】\n你的孤独达到了顶峰。你发现"游民"可能就是"孤独"的另一种说法。你开始怀疑自己的决定。',
    visualStyle: 'home',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_VISA': {
    id: 'GAME_OVER_VISA',
    text: '【结局：签证问题】\n你的签证出了问题。你发现"游民"可能就是"非法移民"的另一种说法。你开始怀疑自己的决定。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};