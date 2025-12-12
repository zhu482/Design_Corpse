import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

// ============================================================================
// X_PLATFORM STORYLINE DATABASE (二创博主线)
// ============================================================================

export const X_PLATFORM_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 账号起步 (THE BEGINNING)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'X_PLATFORM_START': {
    id: 'X_PLATFORM_START',
    text: '你注册了账号，准备做二创博主。第一个视频剪了三天，播放量是7。',
    visualStyle: 'street',
    leftChoice: { 
      text: '继续坚持', 
      nextCardId: '', 
      effects: { san: +5, reputation: +5 } 
    },
    rightChoice: { 
      text: '买点流量', 
      nextCardId: '', 
      effects: { money: -50, reputation: +20 } 
    }
  },
  'X_PLATFORM_S1_N_EDIT': {
    id: 'X_PLATFORM_S1_N_EDIT',
    text: '你花了一整夜剪视频，最后发现素材全是带水印的。',
    visualStyle: 'pixel',
    leftChoice: { 
      text: '硬着头皮发', 
      nextCardId: '', 
      effects: { reputation: -10, san: -5 } 
    },
    rightChoice: { 
      text: '重剪一遍', 
      nextCardId: '', 
      effects: { hair: -5, reputation: +10 } 
    }
  },
  'X_PLATFORM_S1_N_COMMENT': {
    id: 'X_PLATFORM_S1_N_COMMENT',
    text: '第一个评论说："这什么垃圾？" 你盯着屏幕看了半小时。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '删评拉黑', 
      nextCardId: '', 
      effects: { san: +5 } 
    },
    rightChoice: { 
      text: '虚心接受', 
      nextCardId: '', 
      effects: { san: -10, reputation: +5 } 
    }
  },
  'X_PLATFORM_S1_N_THUMBNAIL': {
    id: 'X_PLATFORM_S1_N_THUMBNAIL',
    text: '你发现封面图决定了80%的点击率。你开始研究"震惊体"标题。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '加入震惊体', 
      nextCardId: '', 
      effects: { reputation: +30, san: -5 } 
    },
    rightChoice: { 
      text: '保持简洁', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },
  'X_PLATFORM_S1_N_COPYRIGHT': {
    id: 'X_PLATFORM_S1_N_COPYRIGHT',
    text: '平台提示你侵权了。原UP主要求你删除视频，否则律师函警告。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '赶紧删除', 
      nextCardId: '', 
      effects: { reputation: -20, san: -10 } 
    },
    rightChoice: { 
      text: '打码重发', 
      nextCardId: '', 
      effects: { reputation: -30, money: -100 } 
    }
  },
  'X_PLATFORM_S1_N_ALGORITHM': {
    id: 'X_PLATFORM_S1_N_ALGORITHM',
    text: '你研究了三天算法，发现"黄金发布时间"是凌晨3点。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '熬夜发视频', 
      nextCardId: '', 
      effects: { reputation: +20, hair: -5, san: -10 } 
    },
    rightChoice: { 
      text: '正常作息', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },
  'X_PLATFORM_S1_N_FOLLOWER': {
    id: 'X_PLATFORM_S1_N_FOLLOWER',
    text: '你有了第一个粉丝。点开一看，是卖茶叶的机器人。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '拉黑', 
      nextCardId: '', 
      effects: { san: +5 } 
    },
    rightChoice: { 
      text: '聊两句', 
      nextCardId: '', 
      effects: { san: -20, money: -200 } 
    }
  },
  'X_PLATFORM_S1_N_TREND': {
    id: 'X_PLATFORM_S1_N_TREND',
    text: '你追了一个热点，结果视频发出去时热点已经凉了。',
    visualStyle: 'street',
    leftChoice: { 
      text: '删了重做', 
      nextCardId: '', 
      effects: { hair: -5, reputation: -5 } 
    },
    rightChoice: { 
      text: '留着当黑历史', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'X_PLATFORM_S1_N_EQUIPMENT': {
    id: 'X_PLATFORM_S1_N_EQUIPMENT',
    text: '你的电脑太卡了，渲染一个5分钟视频要8小时。',
    visualStyle: 'pixel',
    leftChoice: { 
      text: '换新电脑', 
      nextCardId: '', 
      effects: { money: -5000, san: +20 } 
    },
    rightChoice: { 
      text: '继续忍耐', 
      nextCardId: '', 
      effects: { hair: -10, san: -20 } 
    }
  },
  'X_PLATFORM_S1_N_COLLAB': {
    id: 'X_PLATFORM_S1_N_COLLAB',
    text: '有个10万粉的UP主想和你联动，但要求你帮他刷数据。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { reputation: +10, san: +5 } 
    },
    rightChoice: { 
      text: '互刷一波', 
      nextCardId: '', 
      effects: { reputation: +50, money: -100 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'X_PLATFORM_S1_K_FIRST_VIDEO': {
    id: 'X_PLATFORM_S1_K_FIRST_VIDEO',
    text: '你的第一个爆款视频出现了。播放量破万，但评论区全是骂你的。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '继续做爆款', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +100,
        money: +200,
        san: -10
      } 
    },
    rightChoice: { 
      text: '专注质量', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +20,
        san: +10
      } 
    }
  },
  'X_PLATFORM_S1_K_STYLE': {
    id: 'X_PLATFORM_S1_K_STYLE',
    text: '你发现有两种路线：追热点做爆款，或者做深度内容。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '追热点', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +50,
        money: +100
      } 
    },
    rightChoice: { 
      text: '做深度', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +10,
        san: +10
      } 
    }
  },
  'X_PLATFORM_S1_K_PLATFORM': {
    id: 'X_PLATFORM_S1_K_PLATFORM',
    text: '平台限流了你的视频，理由是"内容质量不佳"。你怀疑是算法问题。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '研究算法漏洞', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +30,
        san: -10
      } 
    },
    rightChoice: { 
      text: '提升内容质量', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +5,
        san: +10
      } 
    }
  },
  'X_PLATFORM_S1_K_COMMUNITY': {
    id: 'X_PLATFORM_S1_K_COMMUNITY',
    text: '你加入了一个UP主群，发现大家都在讨论"如何刷数据"。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '加入刷数据', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +80,
        money: -200
      } 
    },
    rightChoice: { 
      text: '退出群聊', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +5,
        san: +15
      } 
    }
  },

  // ==========================================================================
  // STAGE 2: 流量焦虑 (THE VIRAL ANXIETY)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'X_PLATFORM_S2_N_SHADOWBAN': {
    id: 'X_PLATFORM_S2_N_SHADOWBAN',
    text: '你发现自己的视频被限流了。搜索自己的ID，根本找不到。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '申诉', 
      nextCardId: '', 
      effects: { san: -10, reputation: -20 } 
    },
    rightChoice: { 
      text: '换号重来', 
      nextCardId: '', 
      effects: { reputation: -50, san: +5 } 
    }
  },
  'X_PLATFORM_S2_N_HATE': {
    id: 'X_PLATFORM_S2_N_HATE',
    text: '你收到了第一条私信："你做的视频都是垃圾，去死吧。"',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '拉黑举报', 
      nextCardId: '', 
      effects: { san: +5 } 
    },
    rightChoice: { 
      text: '回骂', 
      nextCardId: '', 
      effects: { san: -20, reputation: -10 } 
    }
  },
  'X_PLATFORM_S2_N_PLAGIARISM': {
    id: 'X_PLATFORM_S2_N_PLAGIARISM',
    text: '你发现有人完全照抄了你的视频，播放量是你的10倍。',
    visualStyle: 'street',
    leftChoice: { 
      text: '举报抄袭', 
      nextCardId: '', 
      effects: { san: -10, reputation: +10 } 
    },
    rightChoice: { 
      text: '算了，继续做', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'X_PLATFORM_S2_N_BURNOUT': {
    id: 'X_PLATFORM_S2_N_BURNOUT',
    text: '你连续更新了30天，每天只睡4小时。你的眼睛像两个血窟窿。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '休息一周', 
      nextCardId: '', 
      effects: { san: +30, reputation: -20 } 
    },
    rightChoice: { 
      text: '继续肝', 
      nextCardId: '', 
      effects: { reputation: +30, hair: -10, san: -20 } 
    }
  },
  'X_PLATFORM_S2_N_AD': {
    id: 'X_PLATFORM_S2_N_AD',
    text: '平台开始给你推广告。你点开一看，是"如何快速涨粉"的课程。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '买课程', 
      nextCardId: '', 
      effects: { money: -500, reputation: +50 } 
    },
    rightChoice: { 
      text: '无视', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'X_PLATFORM_S2_N_FAN_ART': {
    id: 'X_PLATFORM_S2_N_FAN_ART',
    text: '有粉丝给你画了同人图。你看着画，感觉自己的作品被理解了。',
    visualStyle: 'love',
    leftChoice: { 
      text: '转发感谢', 
      nextCardId: '', 
      effects: { san: +20, reputation: +10 } 
    },
    rightChoice: { 
      text: '私信要原图', 
      nextCardId: '', 
      effects: { san: +10, reputation: +5 } 
    }
  },
  'X_PLATFORM_S2_N_MEME': {
    id: 'X_PLATFORM_S2_N_MEME',
    text: '你的视频被做成了表情包，在群里疯狂传播。你火了，但没人知道是你。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '声明版权', 
      nextCardId: '', 
      effects: { reputation: +30, san: -5 } 
    },
    rightChoice: { 
      text: '默默开心', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'X_PLATFORM_S2_N_DEADLINE': {
    id: 'X_PLATFORM_S2_N_DEADLINE',
    text: '你承诺粉丝每周更新，但你已经拖更两周了。评论区全是催更。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '熬夜补更', 
      nextCardId: '', 
      effects: { reputation: +20, hair: -10, san: -15 } 
    },
    rightChoice: { 
      text: '发个道歉视频', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },
  'X_PLATFORM_S2_N_COLLAB_OFFER': {
    id: 'X_PLATFORM_S2_N_COLLAB_OFFER',
    text: '有个大UP主想和你合作，但要求你改风格，做"更大众"的内容。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '接受合作', 
      nextCardId: '', 
      effects: { reputation: +100, money: +500, san: -10 } 
    },
    rightChoice: { 
      text: '保持风格', 
      nextCardId: '', 
      effects: { reputation: -20, san: +15 } 
    }
  },
  'X_PLATFORM_S2_N_ANALYTICS': {
    id: 'X_PLATFORM_S2_N_ANALYTICS',
    text: '你开始研究数据。发现"完播率"和"互动率"决定了推荐量。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '优化数据', 
      nextCardId: '', 
      effects: { reputation: +40, san: -10 } 
    },
    rightChoice: { 
      text: '随缘', 
      nextCardId: '', 
      effects: { san: +10, reputation: -10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'X_PLATFORM_S2_K_VIRAL': {
    id: 'X_PLATFORM_S2_K_VIRAL',
    text: '你的视频突然爆了，播放量破百万。但你发现是因为标题党。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '继续标题党', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +200,
        money: +1000,
        san: -20
      } 
    },
    rightChoice: { 
      text: '回归内容', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +50,
        san: +15
      } 
    }
  },
  'X_PLATFORM_S2_K_MCN': {
    id: 'X_PLATFORM_S2_K_MCN',
    text: 'MCN机构找上门，要签你。合同里写着"所有收益分成7:3"。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '签！有资源', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        money: +2000,
        reputation: +150,
        san: -15
      } 
    },
    rightChoice: { 
      text: '保持独立', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +30,
        san: +20
      } 
    }
  },
  'X_PLATFORM_S2_K_CONTROVERSY': {
    id: 'X_PLATFORM_S2_K_CONTROVERSY',
    text: '你做了个争议性视频，评论区炸了。有人要人肉你。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '继续争议', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +300,
        money: +500,
        san: -30
      } 
    },
    rightChoice: { 
      text: '道歉删视频', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: -50,
        san: +20
      } 
    }
  },
  'X_PLATFORM_S2_K_QUALITY': {
    id: 'X_PLATFORM_S2_K_QUALITY',
    text: '你花了一个月做深度内容，播放量只有500。你开始怀疑自己。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '转做爆款', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +100,
        money: +300,
        san: -10
      } 
    },
    rightChoice: { 
      text: '坚持深度', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +20,
        san: +25
      } 
    }
  },

  // ==========================================================================
  // STAGE 3: 商业化 (THE MONETIZATION)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'X_PLATFORM_S3_N_SPONSOR': {
    id: 'X_PLATFORM_S3_N_SPONSOR',
    text: '第一个广告找上门了。是"如何快速涨粉"的课程，你明知道是割韭菜。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '接！恰饭', 
      nextCardId: '', 
      effects: { money: +1000, reputation: -30, san: -10 } 
    },
    rightChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { reputation: +20, san: +10 } 
    }
  },
  'X_PLATFORM_S3_N_MERCH': {
    id: 'X_PLATFORM_S3_N_MERCH',
    text: '粉丝催你出周边。你设计了一个T恤，印着"用爱发电"。',
    visualStyle: 'street',
    leftChoice: { 
      text: '批量生产', 
      nextCardId: '', 
      effects: { money: +3000, reputation: +50 } 
    },
    rightChoice: { 
      text: '限量发售', 
      nextCardId: '', 
      effects: { money: -500, reputation: +100 } 
    }
  },
  'X_PLATFORM_S3_N_PATREON': {
    id: 'X_PLATFORM_S3_N_PATREON',
    text: '你开了打赏功能。第一个月收到了50块，来自你妈。',
    visualStyle: 'home',
    leftChoice: { 
      text: '继续做', 
      nextCardId: '', 
      effects: { money: +100, san: +5 } 
    },
    rightChoice: { 
      text: '关闭打赏', 
      nextCardId: '', 
      effects: { reputation: +10, san: +10 } 
    }
  },
  'X_PLATFORM_S3_N_COPYRIGHT_STRIKE': {
    id: 'X_PLATFORM_S3_N_COPYRIGHT_STRIKE',
    text: '你收到了版权警告。原UP主说你的二创"损害了原作形象"。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '删除视频', 
      nextCardId: '', 
      effects: { reputation: -50, san: -15 } 
    },
    rightChoice: { 
      text: '打官司', 
      nextCardId: '', 
      effects: { money: -5000, reputation: +100, san: -30 } 
    }
  },
  'X_PLATFORM_S3_N_LIVE': {
    id: 'X_PLATFORM_S3_N_LIVE',
    text: '你开了第一次直播。来了3个人，其中2个是机器人。',
    visualStyle: 'livestream',
    leftChoice: { 
      text: '继续直播', 
      nextCardId: '', 
      effects: { reputation: +10, san: -5 } 
    },
    rightChoice: { 
      text: '专注视频', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },
  'X_PLATFORM_S3_N_FAN_CLUB': {
    id: 'X_PLATFORM_S3_N_FAN_CLUB',
    text: '粉丝给你建了粉丝群。你点进去一看，里面在讨论你的黑历史。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '潜水观察', 
      nextCardId: '', 
      effects: { san: -10, reputation: +20 } 
    },
    rightChoice: { 
      text: '解散群', 
      nextCardId: '', 
      effects: { reputation: -30, san: +5 } 
    }
  },
  'X_PLATFORM_S3_N_AI_TOOLS': {
    id: 'X_PLATFORM_S3_N_AI_TOOLS',
    text: '你开始用AI生成视频。效率提升了10倍，但感觉失去了灵魂。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '继续用AI', 
      nextCardId: '', 
      effects: { reputation: +100, money: +500, san: -20 } 
    },
    rightChoice: { 
      text: '回归手工', 
      nextCardId: '', 
      effects: { reputation: -20, san: +20 } 
    }
  },
  'X_PLATFORM_S3_N_BRAND_DEAL': {
    id: 'X_PLATFORM_S3_N_BRAND_DEAL',
    text: '品牌方找你合作，要求你在视频里植入广告。报价是5万。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '接！', 
      nextCardId: '', 
      effects: { money: +5000, reputation: -20, san: -10 } 
    },
    rightChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { reputation: +30, san: +15 } 
    }
  },
  'X_PLATFORM_S3_N_PLATFORM_CHANGE': {
    id: 'X_PLATFORM_S3_N_PLATFORM_CHANGE',
    text: '平台改版了，你的视频推荐量暴跌。你开始考虑转平台。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '多平台分发', 
      nextCardId: '', 
      effects: { reputation: +50, hair: -10, san: -15 } 
    },
    rightChoice: { 
      text: '专注一个', 
      nextCardId: '', 
      effects: { reputation: -10, san: +10 } 
    }
  },
  'X_PLATFORM_S3_N_FAME': {
    id: 'X_PLATFORM_S3_N_FAME',
    text: '你被认出来了。在地铁上，有人指着你说"你就是那个UP主"。',
    visualStyle: 'street',
    leftChoice: { 
      text: '承认', 
      nextCardId: '', 
      effects: { reputation: +30, san: -5 } 
    },
    rightChoice: { 
      text: '装不认识', 
      nextCardId: '', 
      effects: { san: +10 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'X_PLATFORM_S3_K_SELLOUT': {
    id: 'X_PLATFORM_S3_K_SELLOUT',
    text: '你接了一个明显是割韭菜的广告。粉丝在评论区骂你"恰烂钱"。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '继续恰', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        money: +3000,
        reputation: -100,
        san: -20
      } 
    },
    rightChoice: { 
      text: '道歉退款', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        money: -3000,
        reputation: +50,
        san: +25
      } 
    }
  },
  'X_PLATFORM_S3_K_CONTENT_SHIFT': {
    id: 'X_PLATFORM_S3_K_CONTENT_SHIFT',
    text: '你发现做"深度内容"不赚钱，做"娱乐内容"才能变现。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '转做娱乐', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        money: +2000,
        reputation: +150,
        san: -15
      } 
    },
    rightChoice: { 
      text: '坚持深度', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +30,
        san: +20
      } 
    }
  },
  'X_PLATFORM_S3_K_PLATFORM_BAN': {
    id: 'X_PLATFORM_S3_K_PLATFORM_BAN',
    text: '你的账号被封了，理由是"违规内容"。你申诉无门。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '换号重来', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: -200,
        san: -30
      } 
    },
    rightChoice: { 
      text: '转做原创', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +50,
        san: +30
      } 
    }
  },
  'X_PLATFORM_S3_K_COMMUNITY_BUILD': {
    id: 'X_PLATFORM_S3_K_COMMUNITY_BUILD',
    text: '你决定建立一个真正的社区，而不是只追求流量。',
    visualStyle: 'love',
    leftChoice: { 
      text: '专注流量', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +200,
        money: +1000
      } 
    },
    rightChoice: { 
      text: '建设社区', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +100,
        san: +30
      } 
    }
  },

  // ==========================================================================
  // STAGE 4: 终局 (THE FINALE)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'X_PLATFORM_S4_N_LEGACY': {
    id: 'X_PLATFORM_S4_N_LEGACY',
    text: '你的视频被收录进了"互联网考古"博物馆。你成了历史。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续创作', 
      nextCardId: '', 
      effects: { reputation: +100, san: +20 } 
    },
    rightChoice: { 
      text: '封山', 
      nextCardId: '', 
      effects: { reputation: +200, san: +50 } 
    }
  },
  'X_PLATFORM_S4_N_IMITATORS': {
    id: 'X_PLATFORM_S4_N_IMITATORS',
    text: '市面上出现了100个模仿你的UP主。你的风格被稀释了。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '起诉抄袭', 
      nextCardId: '', 
      effects: { money: -5000, reputation: +50, san: -20 } 
    },
    rightChoice: { 
      text: '创新风格', 
      nextCardId: '', 
      effects: { reputation: +100, hair: -10, san: -10 } 
    }
  },
  'X_PLATFORM_S4_N_BURNOUT_FINAL': {
    id: 'X_PLATFORM_S4_N_BURNOUT_FINAL',
    text: '你彻底燃尽了。看着屏幕，你再也想不出任何创意。',
    visualStyle: 'hospital',
    leftChoice: { 
      text: '休息一年', 
      nextCardId: '', 
      effects: { san: +50, reputation: -50 } 
    },
    rightChoice: { 
      text: '硬着头皮做', 
      nextCardId: '', 
      effects: { reputation: +20, hair: -20, san: -30 } 
    }
  },
  'X_PLATFORM_S4_N_AI_REPLACE': {
    id: 'X_PLATFORM_S4_N_AI_REPLACE',
    text: 'AI视频工具发布了，输入文字就能生成视频。你感觉要失业了。',
    visualStyle: 'ai_lab',
    leftChoice: { 
      text: '转型AI工具', 
      nextCardId: '', 
      effects: { money: +500, reputation: -30, san: -10 } 
    },
    rightChoice: { 
      text: '坚持手工', 
      nextCardId: '', 
      effects: { reputation: +50, money: -200 } 
    }
  },
  'X_PLATFORM_S4_N_DOCUMENTARY': {
    id: 'X_PLATFORM_S4_N_DOCUMENTARY',
    text: '有纪录片团队要拍你的故事。你看着镜头，突然不知道说什么。',
    visualStyle: 'event',
    leftChoice: { 
      text: '真实表达', 
      nextCardId: '', 
      effects: { reputation: +100, san: +20 } 
    },
    rightChoice: { 
      text: '包装人设', 
      nextCardId: '', 
      effects: { reputation: +50, san: -10 } 
    }
  },
  'X_PLATFORM_S4_N_PLATFORM_BAN': {
    id: 'X_PLATFORM_S4_N_PLATFORM_BAN',
    text: '平台突然封了你的号，理由是"违规"。你申诉了三个月，无果。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '换平台', 
      nextCardId: '', 
      effects: { reputation: -100, san: -20 } 
    },
    rightChoice: { 
      text: '起诉平台', 
      nextCardId: '', 
      effects: { money: -10000, reputation: +200 } 
    }
  },
  'X_PLATFORM_S4_N_FAME': {
    id: 'X_PLATFORM_S4_N_FAME',
    text: '你走在街上，有人认出了你："你就是那个做二创的！"',
    visualStyle: 'street',
    leftChoice: { 
      text: '签名合影', 
      nextCardId: '', 
      effects: { reputation: +30, san: +10 } 
    },
    rightChoice: { 
      text: '否认三连', 
      nextCardId: '', 
      effects: { san: +5 } 
    }
  },
  'X_PLATFORM_S4_N_LEGACY_VIDEO': {
    id: 'X_PLATFORM_S4_N_LEGACY_VIDEO',
    text: '你决定做最后一个视频，回顾自己的创作历程。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '真情实感', 
      nextCardId: '', 
      effects: { reputation: +150, san: +30 } 
    },
    rightChoice: { 
      text: '商业告别', 
      nextCardId: '', 
      effects: { money: +2000, reputation: -20 } 
    }
  },
  'X_PLATFORM_S4_N_RETROSPECTIVE': {
    id: 'X_PLATFORM_S4_N_RETROSPECTIVE',
    text: '你翻看自己早期的视频，发现那时候的你还很青涩，但很有热情。',
    visualStyle: 'love',
    leftChoice: { 
      text: '重新找回初心', 
      nextCardId: '', 
      effects: { san: +30, reputation: +50 } 
    },
    rightChoice: { 
      text: '删除黑历史', 
      nextCardId: '', 
      effects: { reputation: -20, san: +10 } 
    }
  },
  'X_PLATFORM_S4_N_FINAL_STATS': {
    id: 'X_PLATFORM_S4_N_FINAL_STATS',
    text: '你查看自己的数据：总播放量破亿，粉丝数50万。但你感觉空虚。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '继续追求数据', 
      nextCardId: '', 
      effects: { reputation: +100, money: +1000, san: -20 } 
    },
    rightChoice: { 
      text: '寻找意义', 
      nextCardId: '', 
      effects: { san: +40, reputation: +30 } 
    }
  },

  // --- KEY POOL (4 Cards) ---
  'X_PLATFORM_S4_K_FINAL_CHOICE': {
    id: 'X_PLATFORM_S4_K_FINAL_CHOICE',
    text: '你站在人生的十字路口。是继续做内容，还是彻底转型？',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续创作', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +100,
        san: +20
      } 
    },
    rightChoice: { 
      text: '转型商业化', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        money: +5000,
        reputation: -50
      } 
    }
  },
  'X_PLATFORM_S4_K_INFLUENCE': {
    id: 'X_PLATFORM_S4_K_INFLUENCE',
    text: '你的视频影响了整整一代人。有人因为你改变了职业选择。',
    visualStyle: 'love',
    leftChoice: { 
      text: '承担责任', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +200,
        san: +30
      } 
    },
    rightChoice: { 
      text: '我只是做视频', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        san: +10
      } 
    }
  },
  'X_PLATFORM_S4_K_MONETIZATION': {
    id: 'X_PLATFORM_S4_K_MONETIZATION',
    text: '有品牌方出天价要你带货。但产品你根本没用过。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '接！为了钱', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        money: +10000,
        reputation: -100
      } 
    },
    rightChoice: { 
      text: '拒绝', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +100,
        san: +20
      } 
    }
  },
  'X_PLATFORM_S4_K_LEGACY': {
    id: 'X_PLATFORM_S4_K_LEGACY',
    text: '你意识到，你的作品会比你活得更久。这让你感到既骄傲又恐惧。',
    visualStyle: 'abstract',
    leftChoice: { 
      text: '继续创作', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.NICHE_MASTER,
        reputation: +150,
        san: +40
      } 
    },
    rightChoice: { 
      text: '封山退隐', 
      nextCardId: '', 
      effects: { 
        setFlag: FLAGS.X_PLATFORM.VIRAL_KING,
        reputation: +200,
        san: +50
      } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_X_PLATFORM_VIRAL_GOD': {
    id: 'WIN_X_PLATFORM_VIRAL_GOD',
    text: '【结局：流量之王】\n你成为了平台顶流，每条视频都破百万播放。虽然被骂"标题党"，但你真的很有钱。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_X_PLATFORM_NICHE_LEGEND': {
    id: 'WIN_X_PLATFORM_NICHE_LEGEND',
    text: '【结局：小众传奇】\n你的作品虽然小众，但影响了无数人。你成了这个领域的教父。',
    visualStyle: 'abstract',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_X_PLATFORM_BURNOUT': {
    id: 'WIN_X_PLATFORM_BURNOUT',
    text: '【结局：燃尽】\n你彻底燃尽了。你删除了所有视频，消失在互联网的洪流中。',
    visualStyle: 'minimal',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_X_PLATFORM_MEME_KING': {
    id: 'WIN_X_PLATFORM_MEME_KING',
    text: '【结局：表情包之王】\n你的视频没火，但你的表情包火了。你成了互联网的活化石。',
    visualStyle: 'chaos',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};