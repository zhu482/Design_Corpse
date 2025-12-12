import { Scenario } from '../../../types';
import { FLAGS } from '../flags';

// ============================================================================
// FREELANCE STORYLINE (自由职业线)
// ============================================================================
// Stage 1: 接单生存 (Survival)
// Stage 2: 口碑建立 (Reputation)
// Stage 3: 团队扩张 (Expansion)
// Stage 4: 行业领袖 (Legacy)
// ============================================================================

export const FREELANCE_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 接单生存 (Survival)
  // ==========================================================================
  // 目标：活下来，积累第一桶金，决定是走量还是走质
  // --------------------------------------------------------------------------
  
  // --- NORMAL POOL (12 Cards) ---
  'FREE_S1_N_CAFE': {
    id: 'FREE_S1_N_CAFE',
    text: '星巴克成了你的移动办公室，但店员看你的眼神越来越不对劲了。',
    visualStyle: 'freelance',
    leftChoice: { text: '点最便宜的', nextCardId: '', effects: { money: -30, san: +5 } },
    rightChoice: { text: '厚脸皮蹭网', nextCardId: '', effects: { reputation: -5, money: 0 } }
  },
  'FREE_S1_N_FRIEND': {
    id: 'FREE_S1_N_FRIEND',
    text: '多年未见的老同学突然联系你：“听说你现在自己干？正好有个Logo设计...”',
    visualStyle: 'freelance',
    leftChoice: { text: '给个友情价', nextCardId: '', effects: { money: +200, san: -5 } },
    rightChoice: { text: '按市场价算', nextCardId: '', effects: { money: +1000, reputation: -5 } }
  },
  'FREE_S1_N_PLATFORM': {
    id: 'FREE_S1_N_PLATFORM',
    text: '你在猪八戒网上注册了账号，满屏都是“50元设计高端LOGO”。',
    visualStyle: 'freelance',
    leftChoice: { text: '加入价格战', nextCardId: '', effects: { money: +50, reputation: -5 } },
    rightChoice: { text: '坚持不降价', nextCardId: '', effects: { money: 0, san: +5 } }
  },
  'FREE_S1_N_SLEEP': {
    id: 'FREE_S1_N_SLEEP',
    text: '自由职业就是：想几点睡就几点睡（指早上5点）。',
    visualStyle: 'home',
    leftChoice: { text: '补觉要紧', nextCardId: '', effects: { san: +10, money: -50 } },
    rightChoice: { text: '继续肝图', nextCardId: '', effects: { hair: -10, money: +100 } }
  },
  'FREE_S1_N_MOM': {
    id: 'FREE_S1_N_MOM',
    text: '妈妈打电话问你：“什么时候找个正经工作？”',
    visualStyle: 'home',
    leftChoice: { text: '解释这是创业', nextCardId: '', effects: { san: -10 } },
    rightChoice: { text: '敷衍过去', nextCardId: '', effects: { san: +5 } }
  },
  'FREE_S1_N_DEPOSIT': {
    id: 'FREE_S1_N_DEPOSIT',
    text: '客户说：“先做个样稿看看，满意了再付定金。”',
    visualStyle: 'freelance',
    leftChoice: { text: '为了机会，做！', nextCardId: '', effects: { money: 0, san: -10, reputation: +5 } },
    rightChoice: { text: '不付定金免谈', nextCardId: '', effects: { san: +10, money: 0 } }
  },
  'FREE_S1_N_COMPUTER': {
    id: 'FREE_S1_N_COMPUTER',
    text: '你的老旧笔记本在渲染时发出了直升机起飞的声音。',
    visualStyle: 'tech',
    leftChoice: { text: '物理降温（冰袋）', nextCardId: '', effects: { money: -10, san: -5 } },
    rightChoice: { text: '祈祷别炸', nextCardId: '', effects: { san: -10 } }
  },
  'FREE_S1_N_TAX': {
    id: 'FREE_S1_N_TAX',
    text: '突然想起来，自由职业也要自己交社保。',
    visualStyle: 'bill',
    leftChoice: { text: '含泪缴纳', nextCardId: '', effects: { money: -500, san: +5 } },
    rightChoice: { text: '先裸奔一阵', nextCardId: '', effects: { money: 0, san: -5 } }
  },
  'FREE_S1_N_CAT': {
    id: 'FREE_S1_N_CAT',
    text: '你在家办公太寂寞，楼下的流浪猫似乎在诱惑你。',
    visualStyle: 'pet',
    leftChoice: { text: '收养主子', nextCardId: '', effects: { money: -200, san: +20 } },
    rightChoice: { text: '云吸猫就好', nextCardId: '', effects: { san: +5 } }
  },
  'FREE_S1_N_SCAM': {
    id: 'FREE_S1_N_SCAM',
    text: '有人找你做“博彩网站”的UI，报价是平时的三倍。',
    visualStyle: 'cyber',
    leftChoice: { text: '接！富贵险中求', nextCardId: '', effects: { money: +3000, reputation: -20 } },
    rightChoice: { text: '遵纪守法', nextCardId: '', effects: { san: +5, reputation: +10 } }
  },
  'FREE_S1_N_COWORK': {
    id: 'FREE_S1_N_COWORK',
    text: '去共享办公空间体验了一天，全是创业公司的CEO。',
    visualStyle: 'office',
    leftChoice: { text: '交换名片', nextCardId: '', effects: { reputation: +5, money: -50 } },
    rightChoice: { text: '还是家里舒服', nextCardId: '', effects: { san: +5 } }
  },
  'FREE_S1_N_OVERDRAFT': {
    id: 'FREE_S1_N_OVERDRAFT',
    text: '花呗还款日到了，余额不足。',
    visualStyle: 'bill',
    leftChoice: { text: '接个急单', nextCardId: '', effects: { money: +500, hair: -10 } },
    rightChoice: { text: '找朋友借', nextCardId: '', effects: { reputation: -10, money: +500 } }
  },

  // --- KEY POOL (4 Cards) ---
  'FREE_S1_K_STRATEGY': {
    id: 'FREE_S1_K_STRATEGY',
    text: '接单接到手软，但都是低价琐碎的活。你决定调整策略。',
    visualStyle: 'freelance',
    leftChoice: { 
      text: '薄利多销，走量', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.CHEAP_CLIENTS, money: +1000, hair: -20 } 
    },
    rightChoice: { 
      text: '涨价，筛选客户', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.QUALITY_CLIENTS, money: -500, reputation: +20 } 
    }
  },
  'FREE_S1_K_STYLE': {
    id: 'FREE_S1_K_STYLE',
    text: '是做一个什么都会的“万金油”，还是专注某个细分领域？',
    visualStyle: 'art',
    leftChoice: { 
      text: '什么都接！', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.GENERALIST, money: +500 } 
    },
    rightChoice: { 
      text: '专注做PPT美化', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.NICHE_EXPERT, reputation: +10 } 
    }
  },
  'FREE_S1_K_TEAM': {
    id: 'FREE_S1_K_TEAM',
    text: '一个大单子一个人做不完，要不要找人合作？',
    visualStyle: 'people',
    leftChoice: { 
      text: '找人分包', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.TEAM_PLAYER, money: +2000, reputation: +10 } 
    },
    rightChoice: { 
      text: '熬夜死磕', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SOLO_KING, money: +3000, hair: -30, san: -20 } 
    }
  },
  'FREE_S1_K_ETHICS': {
    id: 'FREE_S1_K_ETHICS',
    text: '有个“洗稿”的单子，把别人的作品改改就能赚大钱。',
    visualStyle: 'dark',
    leftChoice: { 
      text: '赚钱嘛，不寒碜', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SCAMMER, money: +5000, reputation: -50 } 
    },
    rightChoice: { 
      text: '拒绝抄袭', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.ARTIST_SOUL, san: +20, reputation: +20 } 
    }
  },

  // ==========================================================================
  // STAGE 2: 口碑建立 (Reputation)
  // ==========================================================================
  // 目标：建立个人品牌，在这个阶段容易分化出“营销派”和“实力派”
  // --------------------------------------------------------------------------
  
  // --- NORMAL POOL (12 Cards) ---
  'FREE_S2_N_PORTFOLIO': {
    id: 'FREE_S2_N_PORTFOLIO',
    text: '整理作品集时，发现自己做的都是些什么垃圾...需要重新包装。',
    visualStyle: 'art',
    leftChoice: { text: '过度包装', nextCardId: '', effects: { reputation: +10, san: -5 } },
    rightChoice: { text: '诚实展示', nextCardId: '', effects: { reputation: +5, san: +5 } }
  },
  'FREE_S2_N_SOCIAL': {
    id: 'FREE_S2_N_SOCIAL',
    text: '要在小红书上发作品引流吗？大家都在发。',
    visualStyle: 'mobile',
    leftChoice: { text: '发！经营人设', nextCardId: '', effects: { reputation: +20, san: -10 } },
    rightChoice: { text: '只想安静画画', nextCardId: '', effects: { san: +10, money: -50 } }
  },
  'FREE_S2_N_CONTRACT': {
    id: 'FREE_S2_N_CONTRACT',
    text: '客户发来的合同里有坑，要求“无限次修改直到满意”。',
    visualStyle: 'bill',
    leftChoice: { text: '硬着头皮签', nextCardId: '', effects: { money: +2000, san: -20 } },
    rightChoice: { text: '据理力争', nextCardId: '', effects: { reputation: +10, money: -500 } }
  },
  'FREE_S2_N_REFERRAL': {
    id: 'FREE_S2_N_REFERRAL',
    text: '老客户给你介绍了一个新客户，但这个新客户很挑剔。',
    visualStyle: 'people',
    leftChoice: { text: '给老客户面子', nextCardId: '', effects: { reputation: +10, san: -10 } },
    rightChoice: { text: '婉拒', nextCardId: '', effects: { san: +10, reputation: -5 } }
  },
  'FREE_S2_N_COURSE': {
    id: 'FREE_S2_N_COURSE',
    text: '有人邀请你出个“零基础学设计”的课程，割韭菜吗？',
    visualStyle: 'tech',
    leftChoice: { text: '含泪赚学费', nextCardId: '', effects: { money: +3000, reputation: -10 } },
    rightChoice: { text: '专注于作品', nextCardId: '', effects: { reputation: +10 } }
  },
  'FREE_S2_N_AWARD': {
    id: 'FREE_S2_N_AWARD',
    text: '有一个野鸡设计奖项联系你，交钱就能拿奖。',
    visualStyle: 'award',
    leftChoice: { text: '买个名头', nextCardId: '', effects: { money: -2000, reputation: +30 } },
    rightChoice: { text: '不屑一顾', nextCardId: '', effects: { san: +10 } }
  },
  'FREE_S2_N_TOOL': {
    id: 'FREE_S2_N_TOOL',
    text: '新的AI工具出来了，效率提升10倍，但也让你的技能贬值了。',
    visualStyle: 'tech',
    leftChoice: { text: '拥抱AI', nextCardId: '', effects: { money: +500, san: -5 } },
    rightChoice: { text: '坚持手作', nextCardId: '', effects: { reputation: +10, money: -200 } }
  },
  'FREE_S2_N_WORKSPACE': {
    id: 'FREE_S2_N_WORKSPACE',
    text: '家里的椅子坐得腰疼，想换一套人体工学桌椅。',
    visualStyle: 'home',
    leftChoice: { text: '赫曼米勒！', nextCardId: '', effects: { money: -10000, san: +20 } },
    rightChoice: { text: '淘宝爆款', nextCardId: '', effects: { money: -500, san: +5 } }
  },
  'FREE_S2_N_INTERVIEW': {
    id: 'FREE_S2_N_INTERVIEW',
    text: '一家设计媒体想采访你：“谈谈自由职业的松弛感”。',
    visualStyle: 'mic',
    leftChoice: { text: '配合演戏', nextCardId: '', effects: { reputation: +20, san: -5 } },
    rightChoice: { text: '吐槽真相', nextCardId: '', effects: { reputation: +5, san: +10 } }
  },
  'FREE_S2_N_RETAINER': {
    id: 'FREE_S2_N_RETAINER',
    text: '有个客户想包月，每个月固定给钱，随时待命。',
    visualStyle: 'bill',
    leftChoice: { text: '求之不得', nextCardId: '', effects: { money: +5000, san: -20 } },
    rightChoice: { text: '我爱自由', nextCardId: '', effects: { san: +10, money: -2000 } }
  },
  'FREE_S2_N_COPYRIGHT': {
    id: 'FREE_S2_N_COPYRIGHT',
    text: '发现有人盗用你的图做商用，维权很麻烦。',
    visualStyle: 'law',
    leftChoice: { text: '发律师函', nextCardId: '', effects: { money: -1000, reputation: +20 } },
    rightChoice: { text: '算了，忍了', nextCardId: '', effects: { san: -20 } }
  },
  'FREE_S2_N_VACATION': {
    id: 'FREE_S2_N_VACATION',
    text: '想去大理旅居一个月，但怕客户流失。',
    visualStyle: 'travel',
    leftChoice: { text: '走！数字游民', nextCardId: '', effects: { money: -5000, san: +30 } },
    rightChoice: { text: '就在家呆着', nextCardId: '', effects: { money: +2000, san: -10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'FREE_S2_K_BRAND': {
    id: 'FREE_S2_K_BRAND',
    text: '你的知名度提高了，现在需要确立你的核心竞争力。',
    visualStyle: 'star',
    leftChoice: { 
      text: '靠作品说话', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.WORD_OF_MOUTH, reputation: +20, money: -1000 } 
    },
    rightChoice: { 
      text: '靠营销炒作', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.MARKETING_GURU, reputation: +50, money: -5000 } 
    }
  },
  'FREE_S2_K_PARTNER': {
    id: 'FREE_S2_K_PARTNER',
    text: '一个志同道合的朋友想和你合伙开工作室。',
    visualStyle: 'people',
    leftChoice: { 
      text: '合伙！做大！', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.TEAM_BUILDER, money: -5000, reputation: +20 } 
    },
    rightChoice: { 
      text: '习惯一个人', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SOLO_STUDIO, san: +10 } 
    }
  },
  'FREE_S2_K_AGENT': {
    id: 'FREE_S2_K_AGENT',
    text: '有经纪公司想签你，承诺给你最好的资源，但要抽成50%。',
    visualStyle: 'contract',
    leftChoice: { 
      text: '签约卖身', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SELL_OUT, money: +10000, san: -20 } 
    },
    rightChoice: { 
      text: '保持独立', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.ARTIST_SOUL, reputation: +10 } 
    }
  },
  'FREE_S2_K_SCANDAL': {
    id: 'FREE_S2_K_SCANDAL',
    text: '你在网上被挂了，说你的设计涉嫌抄袭（其实是撞车）。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '硬刚回去', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.BURNOUT_WARNING, reputation: -20, san: -20 } 
    },
    rightChoice: { 
      text: '冷处理', 
      nextCardId: '', 
      effects: { san: +10, reputation: -10 } 
    }
  },

  // ==========================================================================
  // STAGE 3: 团队扩张 (Expansion)
  // ==========================================================================
  // 目标：管理、规模化，或者在个人路线上做到极致
  // --------------------------------------------------------------------------
  
  // --- NORMAL POOL (12 Cards) ---
  'FREE_S3_N_OFFICE': {
    id: 'FREE_S3_N_OFFICE',
    text: '家里的猫已经不够用了，你要不要租个正经办公室？',
    visualStyle: 'office',
    leftChoice: { text: '租！CBD！', nextCardId: '', effects: { money: -20000, reputation: +20 } },
    rightChoice: { text: '继续在家', nextCardId: '', effects: { money: 0, san: +5 } }
  },
  'FREE_S3_N_INTERN': {
    id: 'FREE_S3_N_INTERN',
    text: '招了个00后实习生，第一天就问能不能不加班。',
    visualStyle: 'people',
    leftChoice: { text: '整顿职场', nextCardId: '', effects: { san: -20, money: +1000 } },
    rightChoice: { text: '好好哄着', nextCardId: '', effects: { san: -10, money: -500 } }
  },
  'FREE_S3_N_BIG_CORP': {
    id: 'FREE_S3_N_BIG_CORP',
    text: '以前的大厂找你做外包供应商，账期6个月。',
    visualStyle: 'corporate',
    leftChoice: { text: '接！背书好', nextCardId: '', effects: { reputation: +30, money: 0 } },
    rightChoice: { text: '现金为王', nextCardId: '', effects: { money: +5000, reputation: -5 } }
  },
  'FREE_S3_N_LECTURE': {
    id: 'FREE_S3_N_LECTURE',
    text: '美院邀请你回去做客座讲师。',
    visualStyle: 'school',
    leftChoice: { text: '衣锦还乡', nextCardId: '', effects: { reputation: +50, money: +2000 } },
    rightChoice: { text: '太忙不去', nextCardId: '', effects: { money: +5000 } }
  },
  'FREE_S3_N_TAX_AUDIT': {
    id: 'FREE_S3_N_TAX_AUDIT',
    text: '税务局给你发来了亲切的问候。',
    visualStyle: 'bill',
    leftChoice: { text: '补税...', nextCardId: '', effects: { money: -10000, san: -10 } },
    rightChoice: { text: '请专业会计', nextCardId: '', effects: { money: -2000, san: +10 } }
  },
  'FREE_S3_N_HEALTH': {
    id: 'FREE_S3_N_HEALTH',
    text: '体检报告下来了，颈椎病、腰椎间盘突出、干眼症...',
    visualStyle: 'hospital',
    leftChoice: { text: '办健身卡', nextCardId: '', effects: { money: -3000, san: +10 } },
    rightChoice: { text: '买保险', nextCardId: '', effects: { money: -5000, san: +5 } }
  },
  'FREE_S3_N_INVESTOR': {
    id: 'FREE_S3_N_INVESTOR',
    text: '有投资人看中你的工作室，想投天使轮。',
    visualStyle: 'money',
    leftChoice: { text: '拿钱扩张', nextCardId: '', effects: { money: +100000, san: -30 } },
    rightChoice: { text: '不忘初心', nextCardId: '', effects: { san: +20 } }
  },
  'FREE_S3_N_HEADHUNTER': {
    id: 'FREE_S3_N_HEADHUNTER',
    text: '猎头问你想不想回大厂做设计总监，年薪百万。',
    visualStyle: 'corporate',
    leftChoice: { text: '有点心动', nextCardId: '', effects: { san: -5 } },
    rightChoice: { text: '滚！', nextCardId: '', effects: { san: +10 } }
  },
  'FREE_S3_N_SOFTWARE': {
    id: 'FREE_S3_N_SOFTWARE',
    text: '正版软件公司发函警告你还在用破解版。',
    visualStyle: 'tech',
    leftChoice: { text: '买正版', nextCardId: '', effects: { money: -5000, reputation: +5 } },
    rightChoice: { text: '换开源软件', nextCardId: '', effects: { san: -10 } }
  },
  'FREE_S3_N_COFFEE': {
    id: 'FREE_S3_N_COFFEE',
    text: '你甚至开始考虑要不要自己开个咖啡店，顺便接单。',
    visualStyle: 'cafe',
    leftChoice: { text: '斜杠青年', nextCardId: '', effects: { money: -50000, reputation: +20 } },
    rightChoice: { text: '专心设计', nextCardId: '', effects: { money: +10000 } }
  },
  'FREE_S3_N_EXHIBITION': {
    id: 'FREE_S3_N_EXHIBITION',
    text: '办个人画展的机会来了，但是场地费很贵。',
    visualStyle: 'art',
    leftChoice: { text: '办！', nextCardId: '', effects: { money: -20000, reputation: +50 } },
    rightChoice: { text: '网上办展', nextCardId: '', effects: { money: -1000, reputation: +10 } }
  },
  'FREE_S3_N_PET': {
    id: 'FREE_S3_N_PET',
    text: '你的猫成了网红，接广告比你赚钱还多。',
    visualStyle: 'pet',
    leftChoice: { text: '啃猫族', nextCardId: '', effects: { money: +20000, reputation: -10 } },
    rightChoice: { text: '它是它我是我', nextCardId: '', effects: { san: +10 } }
  },

  // --- KEY POOL (4 Cards) ---
  'FREE_S3_K_SCALE': {
    id: 'FREE_S3_K_SCALE',
    text: '业务量爆炸，必须做出选择：变成外包公司还是精品工作室？',
    visualStyle: 'office',
    leftChoice: { 
      text: '大规模外包', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.OUTSOURCE_MASTER, money: +50000, reputation: -20 } 
    },
    rightChoice: { 
      text: '精品高价', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.STRICT_CONTROL, money: +10000, reputation: +50 } 
    }
  },
  'FREE_S3_K_CRISIS': {
    id: 'FREE_S3_K_CRISIS',
    text: '行业寒冬来了，大客户砍预算，小客户跑路。',
    visualStyle: 'rain',
    leftChoice: { 
      text: '裁员/降价', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.CHEAP_CLIENTS, money: +5000, san: -30 } 
    },
    rightChoice: { 
      text: '苦练内功', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.ARTIST_SOUL, money: -10000, san: +10 } 
    }
  },
  'FREE_S3_K_OFFER': {
    id: 'FREE_S3_K_OFFER',
    text: '之前的甲方爸爸想收购你的团队，让你做内部设计部门。',
    visualStyle: 'handshake',
    leftChoice: { 
      text: '接受招安', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SELL_OUT, money: +200000 } 
    },
    rightChoice: { 
      text: '宁死不屈', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SOLO_KING, reputation: +30 } 
    }
  },
  'FREE_S3_K_ETHICS_2': {
    id: 'FREE_S3_K_ETHICS_2',
    text: '有人出高价让你做一套“擦边”的NFT项目。',
    visualStyle: 'crypto',
    leftChoice: { 
      text: '这就去画', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SCAMMER, money: +100000, reputation: -50 } 
    },
    rightChoice: { 
      text: '爱惜羽毛', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.ARTIST_SOUL, reputation: +20 } 
    }
  },

  // ==========================================================================
  // STAGE 4: 行业领袖 (Legacy)
  // ==========================================================================
  // 目标：决定最后的归宿，是成为传说、富豪、还是回归生活
  // --------------------------------------------------------------------------
  
  // --- NORMAL POOL (12 Cards) ---
  'FREE_S4_N_MEMOIR': {
    id: 'FREE_S4_N_MEMOIR',
    text: '出版社找你写书：《从辞职到年入百万》。',
    visualStyle: 'book',
    leftChoice: { text: '写！', nextCardId: '', effects: { money: +50000, reputation: +20 } },
    rightChoice: { text: '没空', nextCardId: '', effects: { san: +10 } }
  },
  'FREE_S4_N_HEALTH_2': {
    id: 'FREE_S4_N_HEALTH_2',
    text: '医生警告你：再熬夜真的会死。',
    visualStyle: 'hospital',
    leftChoice: { text: '养生模式', nextCardId: '', effects: { money: -20000, san: +20 } },
    rightChoice: { text: '为了艺术', nextCardId: '', effects: { san: -20, hair: -20 } }
  },
  'FREE_S4_N_JUDGE': {
    id: 'FREE_S4_N_JUDGE',
    text: '受邀担任国际设计大奖的评委。',
    visualStyle: 'award',
    leftChoice: { text: '毒舌点评', nextCardId: '', effects: { reputation: +50, san: +10 } },
    rightChoice: { text: '慈祥长者', nextCardId: '', effects: { reputation: +20 } }
  },
  'FREE_S4_N_MASTERCLASS': {
    id: 'FREE_S4_N_MASTERCLASS',
    text: '你要开设大师班吗？学费19999一位。',
    visualStyle: 'school',
    leftChoice: { text: '开班收徒', nextCardId: '', effects: { money: +200000, reputation: -10 } },
    rightChoice: { text: '只带精英', nextCardId: '', effects: { money: +50000, reputation: +30 } }
  },
  'FREE_S4_N_RETIRE_PLAN': {
    id: 'FREE_S4_N_RETIRE_PLAN',
    text: '看着银行卡余额，你在想是不是可以退休了。',
    visualStyle: 'beach',
    leftChoice: { text: '环游世界', nextCardId: '', effects: { money: -100000, san: +50 } },
    rightChoice: { text: '建立基金会', nextCardId: '', effects: { money: -500000, reputation: +100 } }
  },
  'FREE_S4_N_AI_CEO': {
    id: 'FREE_S4_N_AI_CEO',
    text: 'AI已经能自动生成90%的设计，你的公司需要转型。',
    visualStyle: 'tech',
    leftChoice: { text: '裁掉设计师', nextCardId: '', effects: { money: +50000, reputation: -30 } },
    rightChoice: { text: '转型做创意', nextCardId: '', effects: { money: -20000, reputation: +20 } }
  },
  'FREE_S4_N_INTERVIEW_2': {
    id: 'FREE_S4_N_INTERVIEW_2',
    text: '央视《面对面》邀请你做专访。',
    visualStyle: 'mic',
    leftChoice: { text: '谈笑风生', nextCardId: '', effects: { reputation: +100 } },
    rightChoice: { text: '社恐拒绝', nextCardId: '', effects: { reputation: -20, san: +10 } }
  },
  'FREE_S4_N_OLD_BOSS': {
    id: 'FREE_S4_N_OLD_BOSS',
    text: '当年的老板现在失业了，来你公司求职。',
    visualStyle: 'corporate',
    leftChoice: { text: '录用他', nextCardId: '', effects: { reputation: +50, san: +20 } },
    rightChoice: { text: '羞辱他', nextCardId: '', effects: { san: +50, reputation: -20 } }
  },
  'FREE_S4_N_COPYCAT_2': {
    id: 'FREE_S4_N_COPYCAT_2',
    text: '市面上出现了无数模仿你风格的设计师。',
    visualStyle: 'chaos',
    leftChoice: { text: '我是开创者', nextCardId: '', effects: { reputation: +50 } },
    rightChoice: { text: '告到底', nextCardId: '', effects: { money: -50000, san: -20 } }
  },
  'FREE_S4_N_COMMUNITY': {
    id: 'FREE_S4_N_COMMUNITY',
    text: '你的粉丝为你建立了一个设计社区。',
    visualStyle: 'people',
    leftChoice: { text: '亲自运营', nextCardId: '', effects: { san: -20, reputation: +50 } },
    rightChoice: { text: '不管不问', nextCardId: '', effects: { san: +10 } }
  },
  'FREE_S4_N_FAMILY': {
    id: 'FREE_S4_N_FAMILY',
    text: '这么多年忙于工作，家人说你像个住客。',
    visualStyle: 'home',
    leftChoice: { text: '回归家庭', nextCardId: '', effects: { money: -50000, san: +30 } },
    rightChoice: { text: '给钱弥补', nextCardId: '', effects: { money: -100000, san: -10 } }
  },
  'FREE_S4_N_LEGACY_WORK': {
    id: 'FREE_S4_N_LEGACY_WORK',
    text: '你想做一件能流传百年的作品，不计成本。',
    visualStyle: 'art',
    leftChoice: { text: '做！', nextCardId: '', effects: { money: -500000, reputation: +200 } },
    rightChoice: { text: '还是赚钱吧', nextCardId: '', effects: { money: +100000, san: -20 } }
  },

  // --- KEY POOL (4 Cards) ---
  'FREE_S4_K_FINAL_PATH': {
    id: 'FREE_S4_K_FINAL_PATH',
    text: '到了最后时刻，你希望后人如何记住你？',
    visualStyle: 'star',
    leftChoice: { 
      text: '设计大师', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.INDUSTRY_LEADER, reputation: +100 } 
    },
    rightChoice: { 
      text: '商业巨子', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.COMMERCIAL_KING, money: +500000 } 
    }
  },
  'FREE_S4_K_FREEDOM': {
    id: 'FREE_S4_K_FREEDOM',
    text: '你赚够了钱，但你还感到自由吗？',
    visualStyle: 'sky',
    leftChoice: { 
      text: '彻底退休', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SOLO_KING, san: +100 } 
    },
    rightChoice: { 
      text: '永不退休', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.BURNOUT, reputation: +50 } 
    }
  },
  'FREE_S4_K_RETURN': {
    id: 'FREE_S4_K_RETURN',
    text: '大厂给你开出了无法拒绝的条件，邀请你回去做合伙人。',
    visualStyle: 'handshake',
    leftChoice: { 
      text: '回去吧', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SELL_OUT, money: +1000000 } 
    },
    rightChoice: { 
      text: '自由无价', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.ARTIST_SOUL, san: +50 } 
    }
  },
  'FREE_S4_K_SCAM_FINAL': {
    id: 'FREE_S4_K_SCAM_FINAL',
    text: '你的“灰色产业”越做越大，但也越来越危险。',
    visualStyle: 'dark',
    leftChoice: { 
      text: '收手洗白', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.COMMERCIAL_KING, money: -500000 } 
    },
    rightChoice: { 
      text: '干票大的', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.FREE.SCAMMER, money: +2000000, reputation: -100 } 
    }
  }
};
