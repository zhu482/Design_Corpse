import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// SECURITY STORYLINE DATABASE - 保安大队线（2025抽象版）
// ============================================================================
// 风格：荒诞、有冲突、有反转、有梗、不流水账
// ============================================================================

export const SECURITY_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 上岗 (THE GUARD)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'SECURITY_START': {
    id: 'SECURITY_START',
    text: '队长叮嘱："这里的狗比你金贵，要敬礼。"那只穿着Gucci的泰迪对你翻了个白眼。你的尊严被一只狗按在地上摩擦。',
    visualStyle: 'security',
    leftChoice: { 
      text: '立正！敬礼！', 
      nextCardId: '', 
      effects: { san: -5, reputation: +5 } 
    },
    rightChoice: { 
      text: '装没看见', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'SEC_S1_N_UNIFORM': {
    id: 'SEC_S1_N_UNIFORM',
    text: '你穿上制服，镜子里的你变成了"被社会规训的AI"。领带像条上吊绳，但你必须系上。',
    visualStyle: 'security',
    leftChoice: { 
      text: '整理领带', 
      nextCardId: '', 
      effects: { reputation: +5, san: -3 } 
    },
    rightChoice: { 
      text: '松松垮垮', 
      nextCardId: '', 
      effects: { san: +5, reputation: -5 } 
    }
  },
  'SEC_S1_N_FIRST_SHIFT': {
    id: 'SEC_S1_N_FIRST_SHIFT',
    text: '第一次值夜班。监控屏幕上的16个画面同时播放"永远不会结束的默片"。你数像素点，数到第3840个时，你意识到自己可能真的疯了。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '认真盯着', 
      nextCardId: '', 
      effects: { reputation: +10, san: -10 } 
    },
    rightChoice: { 
      text: '偷偷睡觉', 
      nextCardId: '', 
      effects: { san: +10, reputation: -20 } 
    }
  },
  'SEC_S1_N_DOG': {
    id: 'SEC_S1_N_DOG',
    text: '业主的狗在电梯里拉屎。业主说："你负责清理。"那坨东西的形状像你的设计作品，它在嘲笑你。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '清理', 
      nextCardId: '', 
      effects: { reputation: +10, san: -15 } 
    },
    rightChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { reputation: -20, san: +10 } 
    }
  },
  'SEC_S1_N_PARKING': {
    id: 'SEC_S1_N_PARKING',
    text: '业主因为停车位吵架。两只争夺地盘的猴子，但猴子穿的是西装。你突然理解了为什么人类需要保安。',
    visualStyle: 'street',
    leftChoice: { 
      text: '调解', 
      nextCardId: '', 
      effects: { reputation: +15, san: -5 } 
    },
    rightChoice: { 
      text: '装没看见', 
      nextCardId: '', 
      effects: { san: +5, reputation: -10 } 
    }
  },
  'SEC_S1_N_DELIVERY': {
    id: 'SEC_S1_N_DELIVERY',
    text: '外卖员要进小区，但没带门禁卡。他焦急的脸，像曾经的你。你突然意识到：你成了你曾经讨厌的那种人。',
    visualStyle: 'delivery',
    leftChoice: { 
      text: '放他进去', 
      nextCardId: '', 
      effects: { reputation: +5, san: +10 } 
    },
    rightChoice: { 
      text: '按规定来', 
      nextCardId: '', 
      effects: { reputation: +10, san: -5 } 
    }
  },
  'SEC_S1_N_COMPLAINT': {
    id: 'SEC_S1_N_COMPLAINT',
    text: '业主投诉邻居太吵。你上去一看，发现是只鹦鹉在学人说话："救命！救命！"你仔细一听，发现它说的是："改稿！改稿！"',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '教育鹦鹉', 
      nextCardId: '', 
      effects: { reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '装没听见', 
      nextCardId: '', 
      effects: { san: +5, reputation: -10 } 
    }
  },
  'SEC_S1_N_CCTV': {
    id: 'SEC_S1_N_CCTV',
    text: '监控里有个黑影。放大一看，是只流浪猫在翻垃圾桶。你松了口气，又有点失望。至少今晚不会无聊了，你可以看猫翻垃圾。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '去抓猫', 
      nextCardId: '', 
      effects: { reputation: +10, san: +5 } 
    },
    rightChoice: { 
      text: '继续看监控', 
      nextCardId: '', 
      effects: { san: -5 } 
    }
  },
  'SEC_S1_N_WEATHER': {
    id: 'SEC_S1_N_WEATHER',
    text: '下大雨了。你站在岗亭里，像个"被关在玻璃盒子里的标本"。至少这里不会漏水，比之前租的房子强多了。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '坚守岗位', 
      nextCardId: '', 
      effects: { reputation: +10, san: -5 } 
    },
    rightChoice: { 
      text: '躲雨', 
      nextCardId: '', 
      effects: { san: +10, reputation: -10 } 
    }
  },
  'SEC_S1_N_COWORKER': {
    id: 'SEC_S1_N_COWORKER',
    text: '老保安告诉你："这里的水很深。"他神秘的表情，像在演悬疑剧。但你知道，他只是想让你帮他值夜班。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '追问', 
      nextCardId: '', 
      effects: { reputation: +5, san: -5 } 
    },
    rightChoice: { 
      text: '不感兴趣', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'SEC_S1_N_AI_REPLACE': {
    id: 'SEC_S1_N_AI_REPLACE',
    text: '物业说要引进AI保安。你看着那个机器人，它比你更"完美"。至少它不会因为看监控看到睡着而被扣工资。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '学习AI', 
      nextCardId: '', 
      effects: { money: +200, reputation: +15, san: -10 } 
    },
    rightChoice: { 
      text: '保持传统', 
      nextCardId: '', 
      effects: { reputation: +10, san: +10 } 
    }
  },
  'SEC_S1_N_ABSTRACT': {
    id: 'SEC_S1_N_ABSTRACT',
    text: '你发现有人直播"保安生活"。评论区说这是"行为艺术"。你看着屏幕，像在看《楚门的世界》，但楚门知道自己在演戏。你开始怀疑自己是不是也在某个直播间里。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '开始直播', 
      nextCardId: '', 
      effects: { money: +300, reputation: +20, san: -10 } 
    },
    rightChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'SEC_S1_K_RESPONSIBILITY': {
    id: 'SEC_S1_K_RESPONSIBILITY',
    text: '你抓到一个小偷。他看着你，说："我们都是打工人，何必呢？"你仔细一看，发现他偷的全是业主的快递。他哭着说："我本来是个设计师，但被甲方逼疯了。"',
    visualStyle: 'street',
    leftChoice: { 
      text: '送派出所', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +30,
        money: +200
      } 
    },
    rightChoice: { 
      text: '帮他改简历', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        san: +20,
        reputation: -10,
        money: +500
      } 
    }
  },
  'SEC_S1_K_EMERGENCY': {
    id: 'SEC_S1_K_EMERGENCY',
    text: '小区着火了。浓烟像甲方改过的设计稿，一层层叠加，最终变成了谁也看不懂的样子。你站在火场外，突然想起：你的灭火器培训证书是不是过期了？',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '冲进去救人', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +100,
        hair: -20,
        san: -30
      } 
    },
    rightChoice: { 
      text: '报警等消防', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        reputation: +20,
        san: +10
      } 
    }
  },
  'SEC_S1_K_RICH_LADY': {
    id: 'SEC_S1_K_RICH_LADY',
    text: '富婆穿着睡衣问你是不是有艺术家之心。她暗示你需要"资助"。你仔细一看，发现她睡衣上印着"设计稿"。她笑着说："我也是设计师，被甲方逼疯了。"',
    visualStyle: 'soap',
    leftChoice: { 
      text: '展示肌肉', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        money: +5000,
        reputation: -50
      } 
    },
    rightChoice: { 
      text: '我是正经保安', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +30,
        san: +10
      } 
    }
  },
  'SEC_S1_K_PHILOSOPHY': {
    id: 'SEC_S1_K_PHILOSOPHY',
    text: '你开始思考：保安的意义是什么？是守护，还是被守护？镜子不说话，但你的心在回答：至少现在有固定工资了，不用再担心下个月房租。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '认真工作', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +20,
        san: +10
      } 
    },
    rightChoice: { 
      text: '混日子', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        san: +20,
        reputation: -20
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 日常执勤 (THE ROUTINE)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'SEC_S2_N_BOREDOM': {
    id: 'SEC_S2_N_BOREDOM',
    text: '你开始数监控屏幕上的像素点。数到第3840个时，你意识到自己可能真的疯了。至少你学会了数数，这算不算技能提升？',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '继续数', 
      nextCardId: '', 
      effects: { san: -20, reputation: -5 } 
    },
    rightChoice: { 
      text: '找点事做', 
      nextCardId: '', 
      effects: { san: +10, reputation: +5 } 
    }
  },
  'SEC_S2_N_STRAY_CAT': {
    id: 'SEC_S2_N_STRAY_CAT',
    text: '你在岗亭里偷偷养了一窝流浪猫。它们会在你的制服上踩奶，留下爪印。至少现在你有了真正的"同事"，虽然它们不会帮你值夜班。',
    visualStyle: 'home',
    leftChoice: { 
      text: '买高级猫粮', 
      nextCardId: '', 
      effects: { money: -200, san: +30 } 
    },
    rightChoice: { 
      text: '送人', 
      nextCardId: '', 
      effects: { reputation: +10, san: -10 } 
    }
  },
  'SEC_S2_N_DRUNK': {
    id: 'SEC_S2_N_DRUNK',
    text: '醉酒业主哭诉赚了一个亿但不快乐。你想给他一拳，但你忍住了。你的拳头在口袋里握成了"忍耐的艺术"。至少你学会了控制情绪，这算不算成长？',
    visualStyle: 'soap',
    leftChoice: { 
      text: '安慰他', 
      nextCardId: '', 
      effects: { reputation: +20, money: +500, san: -10 } 
    },
    rightChoice: { 
      text: '偷拍发抖音', 
      nextCardId: '', 
      effects: { reputation: -30, money: +1000, san: -20 } 
    }
  },
  'SEC_S2_N_PIANO': {
    id: 'SEC_S2_N_PIANO',
    text: '业主投诉邻居弹钢琴难听。你听了一下，确实，音准全偏。你敲门一看，发现是个设计师在弹琴，他说："这是甲方让我改的稿，我把它弹出来了。"',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '拉闸断电', 
      nextCardId: '', 
      effects: { san: +20, money: -100, reputation: -10 } 
    },
    rightChoice: { 
      text: '帮他改回第1版', 
      nextCardId: '', 
      effects: { reputation: +30, san: -10, money: -200 } 
    }
  },
  'SEC_S2_N_PACKAGE_THIEF': {
    id: 'SEC_S2_N_PACKAGE_THIEF',
    text: '抓到偷快递的小偷，竟然是个流浪画家。他偷的全是化妆品。他哭着说："我在画口红系列，但甲方说太抽象了。我买不起，只能偷。"',
    visualStyle: 'street',
    leftChoice: { 
      text: '送派出所', 
      nextCardId: '', 
      effects: { reputation: +30, money: +200 } 
    },
    rightChoice: { 
      text: '帮他买口红', 
      nextCardId: '', 
      effects: { san: +20, reputation: -20, money: -500 } 
    }
  },
  'SEC_S2_N_TYPHOON': {
    id: 'SEC_S2_N_TYPHOON',
    text: '超级台风。物业经理让你用身体堵住大门。外面的风雨像甲方的修改意见，一波接一波，永不停歇。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '堵门', 
      nextCardId: '', 
      effects: { reputation: +100, hair: -20, san: -30 } 
    },
    rightChoice: { 
      text: '躲起来', 
      nextCardId: '', 
      effects: { reputation: -50, san: +20 } 
    }
  },
  'SEC_S2_N_PARKING_ART': {
    id: 'SEC_S2_N_PARKING_ART',
    text: '你强迫症发作，把车库的车按颜色排列。红的放左边，黑的放右边。你突然意识到：这可能就是你设计天赋的另一种体现方式。',
    visualStyle: 'security',
    leftChoice: { 
      text: '继续排列', 
      nextCardId: '', 
      effects: { reputation: +30, hair: -10, san: -10 } 
    },
    rightChoice: { 
      text: '太无聊了', 
      nextCardId: '', 
      effects: { san: +10, reputation: -10 } 
    }
  },
  'SEC_S2_N_MYSTERY': {
    id: 'SEC_S2_N_MYSTERY',
    text: '监控里有个和你长得一样的人进了13号楼。但13号楼根本不存在。你过去一看，发现是个设计师在拍视频，他说："我在拍一个关于\'不存在的工作\'的艺术作品，因为我的设计工作被AI替代了。"你看着他的脸，确实和你很像，因为你们都是被替代的设计师。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '配合拍摄', 
      nextCardId: '', 
      effects: { san: +10, reputation: +20, money: +200 } 
    },
    rightChoice: { 
      text: '赶他走', 
      nextCardId: '', 
      effects: { san: -10, reputation: -10 } 
    }
  },
  'SEC_S2_N_GHOST': {
    id: 'SEC_S2_N_GHOST',
    text: '半夜，监控显示地下配电房有人影。那个影子在对你招手。你过去一看，发现是个设计师在偷电，他说："我的设计稿被改得面目全非，我需要电来改回原版。"',
    visualStyle: 'noir',
    leftChoice: { 
      text: '帮他改回第1版', 
      nextCardId: '', 
      effects: { san: +20, reputation: +30, money: -100 } 
    },
    rightChoice: { 
      text: '报警', 
      nextCardId: '', 
      effects: { reputation: +20, san: -10 } 
    }
  },
  'SEC_S2_N_MEME': {
    id: 'SEC_S2_N_MEME',
    text: '你发现你成了网络梗。有人把你的保安生活做成了表情包。你的脸，成了表情包。你突然意识到：这可能就是你设计天赋的另一种体现方式，虽然表情包是别人做的。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '开始利用', 
      nextCardId: '', 
      effects: { money: +500, reputation: +40, san: -15 } 
    },
    rightChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { san: +10, reputation: -5 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'SEC_S2_K_HACKER': {
    id: 'SEC_S2_K_HACKER',
    text: '配电房里是个被通缉的黑客。他欣赏你的制服穿得整齐，说："你很有设计感。"你问他为什么在这里，他说："我在黑物业的服务器，改回我的停车位。"',
    visualStyle: 'cyber',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '帮他改回第1个', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        money: +2000,
        reputation: -50,
        san: -10
      } 
    },
    rightChoice: { 
      text: '上交国家', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +100,
        money: +5000
      } 
    }
  },
  'SEC_S2_K_PROMOTION': {
    id: 'SEC_S2_K_PROMOTION',
    text: '你被提拔为保安队长。队长说："你可以决定小区的风格。"这个权力，像"潘多拉魔盒"。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '完美对称', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +50,
        san: +30
      } 
    },
    rightChoice: { 
      text: '保持原样', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        san: +20,
        reputation: -10
      } 
    }
  },
  'SEC_S2_K_CRISIS': {
    id: 'SEC_S2_K_CRISIS',
    text: '小区发生重大安全事故。你站在现场，像站在一个巨大的错误提示框里。这次，你是主角，也是唯一的责任人。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '挺身而出', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +150,
        hair: -30,
        san: -40
      } 
    },
    rightChoice: { 
      text: '按流程处理', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        reputation: +30,
        san: +10
      } 
    }
  },
  'SEC_S2_K_LEGEND': {
    id: 'SEC_S2_K_LEGEND',
    text: '你成了小区的"传说"。业主们说："那个保安，他什么都管。"你听着，像在听别人的故事。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续认真', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +100,
        san: -20
      } 
    },
    rightChoice: { 
      text: '放松一点', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        san: +30,
        reputation: -30
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 职业发展 (THE CAPTAIN)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'SEC_S3_N_TEAM': {
    id: 'SEC_S3_N_TEAM',
    text: '你有了自己的团队。这些新来的保安，像"年轻时的自己"。你开始思考：是不是应该告诉他们，这里的水其实不深，只是老保安想让你帮他值夜班？',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '严格训练', 
      nextCardId: '', 
      effects: { reputation: +50, san: -10 } 
    },
    rightChoice: { 
      text: '宽松管理', 
      nextCardId: '', 
      effects: { san: +20, reputation: -20 } 
    }
  },
  'SEC_S3_N_SYSTEM': {
    id: 'SEC_S3_N_SYSTEM',
    text: '你设计了一套"完美对称"的管理系统。连流浪猫都要按方阵排队。你突然意识到：这可能就是你设计天赋的另一种体现方式，虽然猫们不太配合。',
    visualStyle: 'security',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '强制执行', 
      nextCardId: '', 
      effects: { reputation: +80, san: -30 } 
    },
    rightChoice: { 
      text: '灵活调整', 
      nextCardId: '', 
      effects: { reputation: +30, san: +10 } 
    }
  },
  'SEC_S3_N_COMPLAINT': {
    id: 'SEC_S3_N_COMPLAINT',
    text: '业主投诉你"管得太严"。投诉信，像"不理解艺术的人写的差评"。你仔细一看，发现投诉信是那个穿Gucci的泰迪的主人写的。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '坚持原则', 
      nextCardId: '', 
      effects: { reputation: -20, san: +10 } 
    },
    rightChoice: { 
      text: '适当放松', 
      nextCardId: '', 
      effects: { reputation: +20, san: -10 } 
    }
  },
  'SEC_S3_N_ABSTRACT_TREND': {
    id: 'SEC_S3_N_ABSTRACT_TREND',
    text: '你发现抽象内容很火。有人直播"什么都不做"，有人直播"呼吸"，有人直播"眨眼"。你看着这些视频，突然意识到：你每天看监控，其实也在做同样的事。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '加入，拍抽象视频', 
      nextCardId: '', 
      effects: { money: +600, reputation: +50, san: -25 } 
    },
    rightChoice: { 
      text: '保持真实', 
      nextCardId: '', 
      effects: { money: +100, san: +20 } 
    }
  },
  'SEC_S3_N_AI_REVOLUTION': {
    id: 'SEC_S3_N_AI_REVOLUTION',
    text: 'AI彻底替代了人类保安。新闻说：所有保安都失业了。你看着新闻，AI说：你被优化了。至少这次不是被甲方优化，而是被AI优化，听起来更高级一点。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '学习AI', 
      nextCardId: '', 
      effects: { money: +500, reputation: +30, san: -20 } 
    },
    rightChoice: { 
      text: '保持传统', 
      nextCardId: '', 
      effects: { reputation: +20, san: +15 } 
    }
  },
  'SEC_S3_N_CULT_START': {
    id: 'SEC_S3_N_CULT_START',
    text: '你发现有人开始追随你。他们说："你是保安教父！"你看着他们，突然意识到：你终于有信徒了，但信徒也在做保安。你仔细一看，发现他们全是之前被你抓过的小偷、黑客和画家。他们哭着说："我们想跟你学做保安，因为做设计太苦了。"你突然理解了。',
    visualStyle: 'cult',
    leftChoice: { 
      text: '开始传教', 
      nextCardId: '', 
      effects: { money: +1000, reputation: +60, san: -25 } 
    },
    rightChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { san: +20, reputation: -20 } 
    }
  },
  'SEC_S3_N_INNOVATION': {
    id: 'SEC_S3_N_INNOVATION',
    text: '你引入了AI监控系统。现在连猫都要刷脸才能进小区。你突然意识到：这可能就是你设计天赋的另一种体现方式，虽然猫们不太配合。',
    visualStyle: 'ai_lab',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '全面推广', 
      nextCardId: '', 
      effects: { reputation: +100, money: +2000, san: -20 } 
    },
    rightChoice: { 
      text: '保持传统', 
      nextCardId: '', 
      effects: { reputation: +30, san: +20 } 
    }
  },
  'SEC_S3_N_CONFLICT': {
    id: 'SEC_S3_N_CONFLICT',
    text: '你和物业经理发生了冲突。他说你"管得太宽"。你仔细一看，发现物业经理就是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '坚持己见', 
      nextCardId: '', 
      effects: { reputation: +50, money: -500 } 
    },
    rightChoice: { 
      text: '妥协', 
      nextCardId: '', 
      effects: { reputation: -30, money: +500, san: +10 } 
    }
  },
  'SEC_S3_N_FAME': {
    id: 'SEC_S3_N_FAME',
    text: '你上了新闻，被称为"最负责的保安"。你看着镜头，像在看"一个陌生人"。你仔细一看，发现记者就是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'event',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { reputation: +50, san: +20 } 
    },
    rightChoice: { 
      text: '趁机宣传', 
      nextCardId: '', 
      effects: { reputation: +150, money: +1000, san: -20 } 
    }
  },
  'SEC_S3_N_BURNOUT': {
    id: 'SEC_S3_N_BURNOUT',
    text: '你开始感到疲惫。每天重复的工作，像在演一部"永远不会结束的连续剧"。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '休息一下', 
      nextCardId: '', 
      effects: { san: +50, reputation: -30 } 
    },
    rightChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { reputation: +30, hair: -20, san: -40 } 
    }
  },
  'SEC_S3_N_COMPETITION': {
    id: 'SEC_S3_N_COMPETITION',
    text: '你发现有人开始和你竞争保安队长。他们说："我才是真正的保安队长！"你仔细一看，发现竞争者就是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '开始反击', 
      nextCardId: '', 
      effects: { money: +500, reputation: +40, san: -20 } 
    },
    rightChoice: { 
      text: '继续躺', 
      nextCardId: '', 
      effects: { san: +15, reputation: -15 } 
    }
  },
  'SEC_S3_N_EMPIRE': {
    id: 'SEC_S3_N_EMPIRE',
    text: '你管理了10个小区，成了"保安帝国"的皇帝。但你发现，你已经很久没亲自巡逻了。你开始想念那些看监控数像素点的日子。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '回去巡逻', 
      nextCardId: '', 
      effects: { reputation: +100, san: +50, money: -1000 } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { money: +10000, reputation: -50, san: -30 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'SEC_S3_K_EMPIRE': {
    id: 'SEC_S3_K_EMPIRE',
    text: '你管理了100个小区，成了真正的"保安皇帝"。但你发现，你已经忘了最初的意义。你突然想起：最初的意义就是给那只穿Gucci的泰迪敬礼。你开始思考：是不是应该给那只泰迪也办个门禁卡？',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '回去找初心', 
      nextCardId: '', 
      effects: { 
        reputation: +100,
        san: +50,
        money: -2000
      } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { 
        money: +20000,
        reputation: -100,
        san: -50
      } 
    }
  },
  'SEC_S3_K_PHILOSOPHY': {
    id: 'SEC_S3_K_PHILOSOPHY',
    text: '你开始思考：保安的意义是什么？是守护，还是被守护？镜子不说话，但你的心在回答：至少现在有固定工资了，不用再担心下个月房租。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '寻找答案', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +80,
        san: +40
      } 
    },
    rightChoice: { 
      text: '不想了', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        san: +30,
        reputation: -40
      } 
    }
  },
  'SEC_S3_K_LEGACY': {
    id: 'SEC_S3_K_LEGACY',
    text: '你意识到，你的工作已经成了这个城市的记忆。这让你感到既骄傲又沉重。你突然想起：那只穿Gucci的泰迪可能还记得你。你开始思考：是不是应该给那只泰迪也办个门禁卡，这样它就能永远记住你了？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '传承下去', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +150,
        san: +50
      } 
    },
    rightChoice: { 
      text: '让它成为历史', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        reputation: +100,
        san: +30
      } 
    }
  },
  'SEC_S3_K_CROSSROADS': {
    id: 'SEC_S3_K_CROSSROADS',
    text: '你站在人生的十字路口。是继续做保安，还是彻底转型？你仔细一看，发现十字路口站着那只穿Gucci的泰迪。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +100,
        san: +30
      } 
    },
    rightChoice: { 
      text: '考虑转型', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        money: +5000,
        reputation: -50
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (THE FINALE)
  // ==========================================================================
  
  // --- NORMAL POOL (12 Cards) ---
  'SEC_S4_N_LEGEND': {
    id: 'SEC_S4_N_LEGEND',
    text: '你成了这个城市的"传说"。20年来，你一直在同一个岗位，做同样的工作。你成了传奇。',
    visualStyle: 'love',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { reputation: +150, san: +40 } 
    },
    rightChoice: { 
      text: '考虑退休', 
      nextCardId: '', 
      effects: { san: +60, reputation: -30 } 
    }
  },
  'SEC_S4_N_ORIGINAL': {
    id: 'SEC_S4_N_ORIGINAL',
    text: '你还在原来的岗位，用原来的方式，做原来的工作。20年了，什么都没变。你突然意识到：这可能就是你设计天赋的另一种体现方式，虽然甲方不太配合。',
    visualStyle: 'minimal',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.LAZY] },
    leftChoice: { 
      text: '继续混日子', 
      nextCardId: '', 
      effects: { reputation: +50, san: +40 } 
    },
    rightChoice: { 
      text: '是时候改变了', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +30, san: -20 } 
    }
  },
  'SEC_S4_N_EMPIRE': {
    id: 'SEC_S4_N_EMPIRE',
    text: '你有了1000个小区，成了真正的"保安皇帝"。但你发现，你已经忘了最初的意义。你突然想起：最初的意义就是给那只穿Gucci的泰迪敬礼。你开始思考：是不是应该给那只泰迪也办个门禁卡，这样它就能永远记住你了？',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '回去找初心', 
      nextCardId: '', 
      effects: { reputation: +150, san: +50, money: -5000 } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { money: +50000, reputation: -150, san: -60 } 
    }
  },
  'SEC_S4_N_RETIREMENT': {
    id: 'SEC_S4_N_RETIREMENT',
    text: '你老了，手开始抖。巡逻的时候，你在和时间赛跑，但时间赢了。你突然想起：那只穿Gucci的泰迪可能也老了。你开始思考：是不是应该给那只泰迪也办个门禁卡，这样它就能永远记住你了？',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '传给徒弟', 
      nextCardId: '', 
      effects: { reputation: +200, san: +60 } 
    },
    rightChoice: { 
      text: '坚持到最后一刻', 
      nextCardId: '', 
      effects: { reputation: +150, hair: -30, san: -50 } 
    }
  },
  'SEC_S4_N_NEW_GENERATION': {
    id: 'SEC_S4_N_NEW_GENERATION',
    text: '有个年轻人想跟你学做保安。他，像20年前的你。你开始思考：是不是应该告诉他，这里的水其实不深，只是老保安想让你帮他值夜班？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '收他为徒', 
      nextCardId: '', 
      effects: { reputation: +150, san: +50 } 
    },
    rightChoice: { 
      text: '劝他别干这行', 
      nextCardId: '', 
      effects: { san: +30, reputation: -40 } 
    }
  },
  'SEC_S4_N_FINAL_DAY': {
    id: 'SEC_S4_N_FINAL_DAY',
    text: '最后一天上班。业主们都来了，他们说："谢谢你，让我们的家有了安全感。"你仔细一看，发现那只穿Gucci的泰迪也来了。',
    visualStyle: 'love',
    leftChoice: { 
      text: '免费巡逻', 
      nextCardId: '', 
      effects: { money: -500, reputation: +250, san: +60 } 
    },
    rightChoice: { 
      text: '正常下班', 
      nextCardId: '', 
      effects: { money: +300, reputation: +80 } 
    }
  },
  'SEC_S4_N_LEGACY': {
    id: 'SEC_S4_N_LEGACY',
    text: '有人要买你的"管理经验"。那张纸，上面写着"认真负责"。你仔细一看，发现买家就是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '卖给他', 
      nextCardId: '', 
      effects: { money: +10000, reputation: -100 } 
    },
    rightChoice: { 
      text: '不卖，这是传承', 
      nextCardId: '', 
      effects: { reputation: +200, san: +50 } 
    }
  },
  'SEC_S4_N_MARKET_CHANGE': {
    id: 'SEC_S4_N_MARKET_CHANGE',
    text: '市场变了，AI保安出现了。那些机器人，比你更"完美"。至少这次不是被甲方优化，而是被AI优化，听起来更高级一点。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '学习新技术', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +50, san: -20 } 
    },
    rightChoice: { 
      text: '坚持传统', 
      nextCardId: '', 
      effects: { reputation: +100, san: +30 } 
    }
  },
  'SEC_S4_N_COMPETITION': {
    id: 'SEC_S4_N_COMPETITION',
    text: '市面上出现了100个模仿你的保安公司。你的"独门经验"成了公开的秘密。你仔细一看，发现这些公司的老板全是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '起诉抄袭', 
      nextCardId: '', 
      effects: { money: -5000, reputation: +100 } 
    },
    rightChoice: { 
      text: '继续创新', 
      nextCardId: '', 
      effects: { reputation: +150, hair: -20 } 
    }
  },
  'SEC_S4_N_FAME': {
    id: 'SEC_S4_N_FAME',
    text: '你上了新闻，被称为"保安界的传奇"。你看着镜头，像在看"一个陌生人"。你仔细一看，发现记者就是之前那个穿Gucci的泰迪的主人。',
    visualStyle: 'event',
    leftChoice: { 
      text: '保持低调', 
      nextCardId: '', 
      effects: { reputation: +100, san: +40 } 
    },
    rightChoice: { 
      text: '趁机宣传', 
      nextCardId: '', 
      effects: { reputation: +200, money: +3000, san: -30 } 
    }
  },
  'SEC_S4_N_AI_FRIEND': {
    id: 'SEC_S4_N_AI_FRIEND',
    text: 'AI保安成了你的朋友。AI的脸，像你的脸。你仔细一看，发现AI的脸就是那只穿Gucci的泰迪的脸。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '开始依赖', 
      nextCardId: '', 
      effects: { money: -300, san: -30 } 
    },
    rightChoice: { 
      text: '保持距离', 
      nextCardId: '', 
      effects: { san: +35 } 
    }
  },
  'SEC_S4_N_WORLD_CHANGE': {
    id: 'SEC_S4_N_WORLD_CHANGE',
    text: '世界变了，所有人都用AI保安了。你看着那些机器人，它们比你更"完美"。你仔细一看，发现这些AI保安的脸全是那只穿Gucci的泰迪的脸。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '开始适应', 
      nextCardId: '', 
      effects: { money: +600, san: +25, reputation: +40 } 
    },
    rightChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { san: +15, reputation: -30 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'SEC_S4_K_FINAL_CHOICE': {
    id: 'SEC_S4_K_FINAL_CHOICE',
    text: '你站在人生的十字路口。是继续做保安，还是彻底转型？你仔细一看，发现十字路口站着那只穿Gucci的泰迪。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +150,
        san: +50
      } 
    },
    rightChoice: { 
      text: '转型企业', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        money: +10000,
        reputation: -50
      } 
    }
  },
  'SEC_S4_K_LEGACY': {
    id: 'SEC_S4_K_LEGACY',
    text: '你意识到，你的工作已经成了这个城市的记忆。这让你感到既骄傲又沉重。你突然想起：那只穿Gucci的泰迪可能还记得你。你开始思考：是不是应该给那只泰迪也办个门禁卡，这样它就能永远记住你了？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '传承下去', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.VIGILANT,
        reputation: +250,
        san: +60
      } 
    },
    rightChoice: { 
      text: '让它成为历史', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.SECURITY.LAZY,
        reputation: +150,
        san: +40
      } 
    }
  },
  'SEC_S4_K_EMPIRE': {
    id: 'SEC_S4_K_EMPIRE',
    text: '你有了1000个小区，成了真正的"保安皇帝"。但你发现，你已经忘了最初的意义。你突然想起：最初的意义就是给那只穿Gucci的泰迪敬礼。你开始思考：是不是应该给那只泰迪也办个门禁卡，这样它就能永远记住你了？',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.VIGILANT] },
    leftChoice: { 
      text: '回去找初心', 
      nextCardId: '', 
      effects: { 
        reputation: +200,
        san: +60,
        money: -5000
      } 
    },
    rightChoice: { 
      text: '继续扩张', 
      nextCardId: '', 
      effects: { 
        money: +50000,
        reputation: -150,
        san: -60
      } 
    }
  },
  'SEC_S4_K_ORIGINAL': {
    id: 'SEC_S4_K_ORIGINAL',
    text: '你还在原来的岗位，用原来的方式，做原来的工作。40年了，什么都没变。你突然意识到：这可能就是你设计天赋的另一种体现方式，虽然甲方不太配合。',
    visualStyle: 'minimal',
    prerequisites: { requiredFlags: [FLAGS.SECURITY.LAZY] },
    leftChoice: { 
      text: '继续混日子', 
      nextCardId: '', 
      effects: { 
        reputation: +100,
        san: +50
      } 
    },
    rightChoice: { 
      text: '是时候改变了', 
      nextCardId: '', 
      effects: { 
        money: +5000,
        reputation: +50,
        san: -20
      } 
    }
  },
};
