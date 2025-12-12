import { Scenario } from '../../../types';
import { FLAGS } from '../flags';

// ============================================================================
// CORPORATE STORYLINE DATABASE
// ============================================================================

export const CORP_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // STAGE 1: 试用期的牛马 (THE INTERN)
  // ==========================================================================
  
  // --- NORMAL POOL (10 Cards) ---
  'CORP_S1_N_INTRO': {
    id: 'CORP_S1_N_INTRO',
    text: 'HR告诉你，新来的创意总监是你大学时的前任。对方眼神里写满了“这人混得真惨”。',
    visualStyle: 'soap',
    leftChoice: { text: '为了房租...我忍！', nextCardId: '', effects: { san: -10, money: +100 } },
    rightChoice: { text: '我是来工作的，滚！', nextCardId: '', effects: { san: +10, reputation: -10, setFlag: FLAGS.CORP.REBEL_SEED } }
  },
  'CORP_S1_N_COFFEE': {
    id: 'CORP_S1_N_COFFEE',
    text: '总监说：“我要一杯五彩斑斓的黑咖啡。”',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '加可乐和酱油', 
      nextCardId: 'CORP_S1_N_COFFEE_RESULT_BAD', 
      effects: { reputation: -10, san: +10 } 
    },
    rightChoice: { 
      text: '微笑着去买', 
      nextCardId: '', 
      effects: { money: -20, reputation: +5 } 
    }
  },
  'CORP_S1_N_COFFEE_RESULT_BAD': {
    id: 'CORP_S1_N_COFFEE_RESULT_BAD',
    text: '总监喝了一口，喷了显示器一脸。他记住了你的名字。',
    visualStyle: 'chaos',
    leftChoice: { text: '装傻', nextCardId: '', effects: { setFlag: FLAGS.CORP.BOSS_HATES_YOU } },
    rightChoice: { text: '道歉', nextCardId: '', effects: { setFlag: FLAGS.CORP.BOSS_HATES_YOU } }
  },
  'CORP_S1_N_SNACK': {
    id: 'CORP_S1_N_SNACK',
    text: '深夜加班，你点了一份炸鸡，香味飘满了办公室。',
    visualStyle: 'food',
    leftChoice: { text: '独自享用', nextCardId: '', effects: { san: +5 } },
    rightChoice: { text: '分给同事', nextCardId: '', effects: { setFlag: FLAGS.CORP.LATE_NIGHT_SNACK_SHARED, reputation: +5 } }
  },
  'CORP_S1_N_SNACK_RETURN': {
    id: 'CORP_S1_N_SNACK_RETURN',
    text: '上次吃了你炸鸡的同事，偷偷塞给你一个硬盘："这里有你要的素材。"',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CORP.LATE_NIGHT_SNACK_SHARED] },
    leftChoice: { text: '收下', nextCardId: '', effects: { san: +10 } },
    rightChoice: { text: '拒绝', nextCardId: '', effects: {} }
  },
  'CORP_S1_N_DESK': {
    id: 'CORP_S1_N_DESK',
    text: '你的工位在打印机旁边。每次打印，你都能感受到纸张的愤怒和墨盒的绝望。',
    visualStyle: 'corporate',
    leftChoice: { text: '戴降噪耳机', nextCardId: '', effects: { money: -100, san: +5 } },
    rightChoice: { text: '习惯就好', nextCardId: '', effects: { san: -5 } }
  },
  'CORP_S1_N_MEETING': {
    id: 'CORP_S1_N_MEETING',
    text: '晨会开了3小时，讨论"如何让LOGO更圆润"。你看着窗外的云，它们比你自由。',
    visualStyle: 'corporate',
    leftChoice: { text: '认真做笔记', nextCardId: '', effects: { reputation: +5, san: -10 } },
    rightChoice: { text: '神游天外', nextCardId: '', effects: { san: +5, reputation: -5 } }
  },
  'CORP_S1_N_CLIENT': {
    id: 'CORP_S1_N_CLIENT',
    text: '客户发来需求："要那种一看就很贵的感觉，但预算只有500块。"你沉默了。',
    visualStyle: 'corporate',
    leftChoice: { text: '用免费素材拼', nextCardId: '', effects: { money: +200, san: -10 } },
    rightChoice: { text: '拒绝，加预算', nextCardId: '', effects: { reputation: +10, money: -100 } }
  },
  'CORP_S1_N_DEADLINE': {
    id: 'CORP_S1_N_DEADLINE',
    text: '项目截止日期是"昨天"。你看着日历，感觉时间在嘲笑你。',
    visualStyle: 'chaos',
    leftChoice: { text: '通宵赶工', nextCardId: '', effects: { money: +300, san: -20, hair: -5 } },
    rightChoice: { text: '申请延期', nextCardId: '', effects: { reputation: -10, san: +10 } }
  },
  'CORP_S1_N_FEEDBACK': {
    id: 'CORP_S1_N_FEEDBACK',
    text: '总监说你的设计"不够大气"。你看着满屏的留白，怀疑他说的"大气"是字面意思。',
    visualStyle: 'corporate',
    leftChoice: { text: '加更多留白', nextCardId: '', effects: { reputation: +5, san: -5 } },
    rightChoice: { text: '问清楚需求', nextCardId: '', effects: { san: +10, reputation: -5 } }
  },
  'CORP_S1_N_COWORKER': {
    id: 'CORP_S1_N_COWORKER',
    text: '同事告诉你，公司有个"加班排行榜"。你看着自己的名字，感觉像在玩生存游戏。',
    visualStyle: 'corporate',
    leftChoice: { text: '继续卷', nextCardId: '', effects: { reputation: +10, san: -15, hair: -3 } },
    rightChoice: { text: '退出内卷', nextCardId: '', effects: { san: +15, reputation: -10 } }
  },
  'CORP_S1_N_TRAINING': {
    id: 'CORP_S1_N_TRAINING',
    text: '公司组织"狼性文化"培训。讲师说："996是福报"。你看着台下的同事，他们都在点头。',
    visualStyle: 'corporate',
    leftChoice: { text: '跟着点头', nextCardId: '', effects: { reputation: +5, san: -10 } },
    rightChoice: { text: '翻白眼', nextCardId: '', effects: { san: +10, reputation: -5 } }
  },
  'CORP_S1_N_FIRST_PAY': {
    id: 'CORP_S1_N_FIRST_PAY',
    text: '你收到了第一笔工资。你看着银行卡余额，感觉像在看自己的血汗钱。',
    visualStyle: 'corporate',
    leftChoice: { text: '存起来', nextCardId: '', effects: { money: +500 } },
    rightChoice: { text: '犒劳自己', nextCardId: '', effects: { money: +200, san: +15 } }
  },

  // --- KEY POOL (4 Cards) ---
  'CORP_S1_K_TEAM_BUILDING': {
    id: 'CORP_S1_K_TEAM_BUILDING',
    text: '周末团建。老板要求大家在泥地里做俯卧撑，寻找狼性。这不仅脏，而且毫无美感。',
    visualStyle: 'chaos',
    leftChoice: { 
      text: '含泪做，为了年终奖', 
      nextCardId: '', 
      effects: { reputation: +10, hair: -5, setFlag: FLAGS.CORP.SUCKUP } 
    },
    rightChoice: { 
      text: '装晕倒 (演技Max)', 
      nextCardId: '', 
      effects: { san: +10, money: +200, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S1_K_OVERTIME': {
    id: 'CORP_S1_K_OVERTIME',
    text: '周五晚上11点，你也想走，但整个办公室没人动。灯火通明如白昼。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '发朋友圈装加班', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.SUCKUP, san: -10 } 
    },
    rightChoice: { 
      text: '直接关机回家', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.REBEL_SEED, san: +10 } 
    }
  },
  'CORP_S1_K_BOSS_REQUEST': {
    id: 'CORP_S1_K_BOSS_REQUEST',
    text: '老板让你把LOGO放大10倍，还要红配绿。你看着屏幕，感觉自己的审美在流血。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '听老板的', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.SUCKUP, money: +200, reputation: +5, san: -15 } 
    },
    rightChoice: { 
      text: '拒绝修改', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.REBEL_SEED, reputation: +20, money: -100, san: +10 } 
    }
  },
  'CORP_S1_K_CREDIT': {
    id: 'CORP_S1_K_CREDIT',
    text: '你的设计被总监拿去参赛，但署名只有他。你看着获奖证书，感觉自己的名字被橡皮擦掉了。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '忍了，等机会', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.SUCKUP, money: +500, reputation: -10, san: -20 } 
    },
    rightChoice: { 
      text: '直接撕破脸', 
      nextCardId: '', 
      effects: { setFlag: FLAGS.CORP.REBEL_SEED, reputation: +30, money: -300, san: +20 } 
    }
  },

  // ==========================================================================
  // STAGE 2: 进击的背锅侠 (THE ASSOCIATE)
  // ==========================================================================
  
  // --- NORMAL POOL ---
  'CORP_S2_N_PPT': {
    id: 'CORP_S2_N_PPT',
    text: '市场部发来的素材全是带有水印的低分辨率截图。这简直是对你视网膜的侮辱。',
    visualStyle: 'corporate',
    leftChoice: { text: '我有洁癖，必须重画！', nextCardId: '', effects: { hair: -10, reputation: +20 } },
    rightChoice: { text: '直接拉伸，反正没人看', nextCardId: '', effects: { san: +5, reputation: -5 } }
  },
  'CORP_S2_N_HEALTH': {
    id: 'CORP_S2_N_HEALTH',
    text: '长期久坐，你的腰椎间盘突出了一块。现在你像个被折弯的Action Figure。',
    visualStyle: 'hospital',
    leftChoice: { text: '站着画图！身残志坚', nextCardId: '', effects: { san: -10, hair: -5 } },
    rightChoice: { text: '请病假，我要躺着', nextCardId: '', effects: { money: -500, san: +20 } }
  },
  'CORP_S2_N_MOVE': {
    id: 'CORP_S2_N_MOVE',
    text: '公司取消了固定工位，只剩厕所门口的瑜伽球。',
    visualStyle: 'corporate',
    leftChoice: { text: '坐瑜伽球，练核心', nextCardId: '', effects: { san: -5, hair: -2 } },
    rightChoice: { text: '躲会议室摸鱼', nextCardId: '', effects: { reputation: -5, san: +5 } }
  },
  'CORP_S2_N_MANAGER': {
    id: 'CORP_S2_N_MANAGER',
    text: '效率专家要求你把PS图层控制在5个以内。他说：“Less is More”。',
    visualStyle: 'corporate',
    leftChoice: { text: '跟他解释非破坏性编辑', nextCardId: '', effects: { san: -20 } },
    rightChoice: { text: '合并图层！毁灭吧！', nextCardId: '', effects: { san: +10, reputation: -10 } }
  },
  'CORP_S2_N_BUDGET': {
    id: 'CORP_S2_N_BUDGET',
    text: '公司降本增效，厕纸变成了再生纸。传言要裁员。',
    visualStyle: 'chaos',
    leftChoice: { text: '主动加班表忠心', nextCardId: '', effects: { san: -20, hair: -10 } },
    rightChoice: { text: '偷偷投简历', nextCardId: '', effects: { san: +10 } }
  },
  'CORP_S2_N_ROMANCE': {
    id: 'CORP_S2_N_ROMANCE',
    text: '传言你和"效率专家"有一腿，因为你们经常吵架。这绯闻传得比病毒还快。',
    visualStyle: 'soap',
    leftChoice: { text: '清者自清', nextCardId: '', effects: { reputation: -10 } },
    rightChoice: { text: '将计就计，搞点好处', nextCardId: '', effects: { reputation: +20, san: +10 } }
  },
  'CORP_S2_N_AI_REPLACE': {
    id: 'CORP_S2_N_AI_REPLACE',
    text: '公司引入AI设计工具，你看着它3秒生成你3小时的工作量。你感觉自己像个过时的插件。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '学习AI，转型', nextCardId: '', effects: { money: +300, san: -10 } },
    rightChoice: { text: '坚持手绘', nextCardId: '', effects: { reputation: +10, money: -200, san: +5 } }
  },
  'CORP_S2_N_OFFICE_POLITICS': {
    id: 'CORP_S2_N_OFFICE_POLITICS',
    text: '两个部门在抢你的项目。你夹在中间，感觉自己像块三明治，被两片面包挤压。',
    visualStyle: 'corporate',
    leftChoice: { text: '站队A部门', nextCardId: '', effects: { reputation: +15, money: +200, san: -10 } },
    rightChoice: { text: '保持中立', nextCardId: '', effects: { reputation: -5, san: +10 } }
  },
  'CORP_S2_N_BURNOUT': {
    id: 'CORP_S2_N_BURNOUT',
    text: '你连续加班一个月，看着镜子里的自己，感觉像被榨干的柠檬。连表情都变黄了。',
    visualStyle: 'hospital',
    leftChoice: { text: '请假休息', nextCardId: '', effects: { money: -500, san: +30, hair: +5 } },
    rightChoice: { text: '继续硬撑', nextCardId: '', effects: { money: +500, san: -30, hair: -10 } }
  },
  'CORP_S2_N_PROMOTION': {
    id: 'CORP_S2_N_PROMOTION',
    text: 'HR暗示你可能会升职，但需要"更主动地融入团队"。你听懂了，这是要你当舔狗。',
    visualStyle: 'corporate',
    leftChoice: { text: '开始舔', nextCardId: '', effects: { reputation: +20, money: +300, san: -20 } },
    rightChoice: { text: '保持自我', nextCardId: '', effects: { reputation: -10, san: +15 } }
  },
  'CORP_S2_N_TEAM_LEAD': {
    id: 'CORP_S2_N_TEAM_LEAD',
    text: '你被任命为项目负责人，但团队里都是关系户。你感觉自己在指挥一群木偶。',
    visualStyle: 'corporate',
    leftChoice: { text: '严格管理', nextCardId: '', effects: { reputation: +15, san: -10 } },
    rightChoice: { text: '睁只眼闭只眼', nextCardId: '', effects: { reputation: -5, san: +10, money: +100 } }
  },
  'CORP_S2_N_SALARY': {
    id: 'CORP_S2_N_SALARY',
    text: 'HR找你谈加薪。她说："公司很看好你，但预算有限。"你听懂了，这是要你免费加班。',
    visualStyle: 'corporate',
    leftChoice: { text: '接受，等机会', nextCardId: '', effects: { money: +200, reputation: +5, san: -10 } },
    rightChoice: { text: '要求加薪', nextCardId: '', effects: { money: +500, reputation: -5, san: +10 } }
  },
  'CORP_S2_N_COPYCAT': {
    id: 'CORP_S2_N_COPYCAT',
    text: '你发现竞争对手直接抄了你的设计。你看着他们的广告，感觉像在看自己的作品被强奸。',
    visualStyle: 'corporate',
    leftChoice: { text: '收集证据，起诉', nextCardId: '', effects: { reputation: +25, money: -1000, san: -10 } },
    rightChoice: { text: '算了，继续做', nextCardId: '', effects: { money: +300, san: +5 } }
  },

  // --- KEY POOL ---
  'CORP_S2_K_INVOICE': {
    id: 'CORP_S2_K_INVOICE',
    text: '前任总监让你帮忙P一张假发票。这可是违法的，但他说这叫"创意报销"。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '帮他做，留证据', 
      nextCardId: '', 
      effects: { money: +500, reputation: +10, setFlag: FLAGS.CORP.JUSTICE_SEEKER } 
    },
    rightChoice: { 
      text: '直接拒绝', 
      nextCardId: '', 
      effects: { san: +20, money: -200, reputation: +15, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S2_K_BLAME': {
    id: 'CORP_S2_K_BLAME',
    text: '项目失败了，总监想让你背锅。你看着他的眼睛，里面写满了"替罪羊"三个字。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '背锅，拿补偿', 
      nextCardId: '', 
      effects: { money: +1000, reputation: -20, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    },
    rightChoice: { 
      text: '甩锅回去', 
      nextCardId: '', 
      effects: { reputation: +25, money: -500, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S2_K_WHISTLEBLOW': {
    id: 'CORP_S2_K_WHISTLEBLOW',
    text: '你发现了公司的财务漏洞。举报会失业，不举报会良心不安。你感觉自己站在道德十字路口。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '匿名举报', 
      nextCardId: '', 
      effects: { reputation: +30, money: -1000, setFlag: FLAGS.CORP.JUSTICE_SEEKER } 
    },
    rightChoice: { 
      text: '装作不知道', 
      nextCardId: '', 
      effects: { money: +500, san: -20, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    }
  },
  'CORP_S2_K_CAREER': {
    id: 'CORP_S2_K_CAREER',
    text: '猎头挖你去竞争对手。但公司刚给你涨薪。你看着两份合同，感觉在选人生。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '跳槽，新开始', 
      nextCardId: '', 
      effects: { money: +2000, reputation: +20, setFlag: FLAGS.CORP.REBEL_SEED } 
    },
    rightChoice: { 
      text: '留下，求稳定', 
      nextCardId: '', 
      effects: { money: +500, reputation: +10, setFlag: FLAGS.CORP.SUCKUP } 
    }
  },

  // ==========================================================================
  // STAGE 3: 权力的游戏 (THE MANAGER)
  // ==========================================================================
  
  // --- NORMAL POOL ---
  'CORP_S3_N_AI': {
    id: 'CORP_S3_N_AI',
    text: '公司强制使用“AI全自动排版”。它把LOGO放在了人脸上，但老板说“这很先锋”。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '吹彩虹屁，通过方案', nextCardId: '', effects: { money: +200, san: -10 } },
    rightChoice: { text: '这太丑了！无法接受', nextCardId: '', effects: { money: -100, san: +10 } }
  },
  'CORP_S3_N_PROMPT': {
    id: 'CORP_S3_N_PROMPT',
    text: '你成为了“AI提示词工程师”。每天工作就是打字：“再大气一点，五彩斑斓一点”。',
    visualStyle: 'corporate',
    leftChoice: { text: '麻木地打字', nextCardId: '', effects: { money: +1000, san: -20 } },
    rightChoice: { text: '偷偷往提示词里加脏话', nextCardId: '', effects: { san: +10 } }
  },
  'CORP_S3_N_MEETING': {
    id: 'CORP_S3_N_MEETING',
    text: '董事会只在乎PPT动画够不够炫酷。他们想要那种"唰"的一下飞出来的效果。',
    visualStyle: 'corporate',
    leftChoice: { text: '加火焰特效！亮瞎他们！', nextCardId: '', effects: { money: +2000, reputation: +10 } },
    rightChoice: { text: '坚持极简主义！', nextCardId: '', effects: { money: -500, san: +20 } }
  },
  'CORP_S3_N_POWER': {
    id: 'CORP_S3_N_POWER',
    text: '你升职了，有了独立办公室。但你发现，权力越大，需要舔的人越多。',
    visualStyle: 'corporate',
    leftChoice: { text: '开始舔上级', nextCardId: '', effects: { money: +1000, reputation: +15, san: -15 } },
    rightChoice: { text: '保持独立', nextCardId: '', effects: { reputation: +5, san: +10 } }
  },
  'CORP_S3_N_DEPARTMENT': {
    id: 'CORP_S3_N_DEPARTMENT',
    text: '你负责的新部门全是关系户。你看着他们的作品，感觉像在看小学生涂鸦。',
    visualStyle: 'corporate',
    leftChoice: { text: '严格培训', nextCardId: '', effects: { reputation: +20, san: -20 } },
    rightChoice: { text: '睁只眼闭只眼', nextCardId: '', effects: { money: +500, san: +5 } }
  },
  'CORP_S3_N_BUDGET_CUT': {
    id: 'CORP_S3_N_BUDGET_CUT',
    text: '公司要削减设计预算。你看着手里的项目，感觉像在给乞丐做米其林。',
    visualStyle: 'corporate',
    leftChoice: { text: '用免费素材', nextCardId: '', effects: { money: +300, reputation: -10 } },
    rightChoice: { text: '申请更多预算', nextCardId: '', effects: { reputation: +15, money: -200 } }
  },
  'CORP_S3_N_MENTOR': {
    id: 'CORP_S3_N_MENTOR',
    text: '你带的新人问："为什么设计要改100遍？"你看着他天真的眼睛，说不出话。',
    visualStyle: 'corporate',
    leftChoice: { text: '告诉他真相', nextCardId: '', effects: { reputation: +10, san: +10 } },
    rightChoice: { text: '让他自己体会', nextCardId: '', effects: { san: -5 } }
  },
  'CORP_S3_N_COMPETITION': {
    id: 'CORP_S3_N_COMPETITION',
    text: '竞争对手挖走了你的核心团队。你看着空荡荡的办公室，感觉像被掏空了。',
    visualStyle: 'corporate',
    leftChoice: { text: '重建团队', nextCardId: '', effects: { money: -1000, reputation: +20, san: -10 } },
    rightChoice: { text: '自己扛', nextCardId: '', effects: { money: +500, san: -30, hair: -10 } }
  },
  'CORP_S3_N_STRATEGY': {
    id: 'CORP_S3_N_STRATEGY',
    text: '公司要转型做AI设计。你看着自己的手绘技能，感觉像在石器时代。',
    visualStyle: 'ai_lab',
    leftChoice: { text: '学习AI', nextCardId: '', effects: { money: +800, san: -10 } },
    rightChoice: { text: '坚持传统', nextCardId: '', effects: { reputation: +10, money: -300, san: +5 } }
  },
  'CORP_S3_N_CRISIS': {
    id: 'CORP_S3_N_CRISIS',
    text: '公司陷入公关危机。你被要求设计"道歉海报"。你看着需求，感觉在给屎包装。',
    visualStyle: 'chaos',
    leftChoice: { text: '认真设计', nextCardId: '', effects: { reputation: +25, money: +1000, san: -15 } },
    rightChoice: { text: '敷衍了事', nextCardId: '', effects: { reputation: -10, san: +10 } }
  },
  'CORP_S3_N_LEGACY': {
    id: 'CORP_S3_N_LEGACY',
    text: '你发现公司有个"设计遗产库"，里面全是你的作品，但署名都是别人。',
    visualStyle: 'corporate',
    leftChoice: { text: '收集证据', nextCardId: '', effects: { reputation: +15, setFlag: FLAGS.CORP.KNOWS_SECRET } },
    rightChoice: { text: '装作不知道', nextCardId: '', effects: { money: +500, san: -10 } }
  },
  'CORP_S3_N_RESTRUCTURE': {
    id: 'CORP_S3_N_RESTRUCTURE',
    text: '公司要重组，你的部门可能被合并。你看着组织架构图，感觉像在看自己的死亡证明。',
    visualStyle: 'corporate',
    leftChoice: { text: '主动争取', nextCardId: '', effects: { reputation: +20, money: +300, san: -15 } },
    rightChoice: { text: '准备跳槽', nextCardId: '', effects: { money: -500, san: +20 } }
  },

  // --- KEY POOL ---
  'CORP_S3_K_HEIR': {
    id: 'CORP_S3_K_HEIR',
    text: '董事长盯着你的屁股看："你有块红色胎记？" 他怀疑你是他失散多年的孩子。',
    visualStyle: 'rich',
    leftChoice: { 
      text: '叫爸爸！', 
      nextCardId: 'CORP_S3_HEIR_REVEAL', 
      effects: { setFlag: FLAGS.CORP.FACTION_HEIR } 
    },
    rightChoice: { 
      text: '流氓！报警了！', 
      nextCardId: '', 
      effects: { san: -10, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S3_K_FACTION': {
    id: 'CORP_S3_K_FACTION',
    text: '公司内部分裂成两派：保守派和改革派。你必须选边站。你感觉像在玩权力的游戏。',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '站队保守派', 
      nextCardId: '', 
      effects: { money: +1500, reputation: +10, setFlag: FLAGS.CORP.FACTION_HEIR } 
    },
    rightChoice: { 
      text: '支持改革派', 
      nextCardId: '', 
      effects: { reputation: +30, money: -500, setFlag: FLAGS.CORP.FACTION_REFORM } 
    }
  },
  'CORP_S3_K_TAKEOVER': {
    id: 'CORP_S3_K_TAKEOVER',
    text: '公司要被收购了。新老板要你交出所有设计文件。你看着硬盘，感觉在卖孩子。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '交出，拿补偿', 
      nextCardId: '', 
      effects: { money: +5000, reputation: -20, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    },
    rightChoice: { 
      text: '拒绝，保护作品', 
      nextCardId: '', 
      effects: { reputation: +40, money: -2000, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S3_K_BETRAYAL': {
    id: 'CORP_S3_K_BETRAYAL',
    text: '你发现最信任的同事在背后捅你。你看着聊天记录，感觉自己的信任像被撕碎的纸。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '报复回去', 
      nextCardId: '', 
      effects: { reputation: +20, money: +1000, setFlag: FLAGS.CORP.DIRTY_HANDS, san: -20 } 
    },
    rightChoice: { 
      text: '选择原谅', 
      nextCardId: '', 
      effects: { reputation: +10, san: +20, setFlag: FLAGS.CORP.JUSTICE_SEEKER } 
    }
  },
  // Chain
  'CORP_S3_HEIR_REVEAL': {
    id: 'CORP_S3_HEIR_REVEAL',
    text: '你是董事长的私生子！但他要求公司LOGO改成大红色，还要加金边。',
    visualStyle: 'rich',
    leftChoice: { text: '我是土狗，我爱红色', nextCardId: 'WIN_CEO_HEIR', effects: { money: +999999, san: -50 } },
    rightChoice: { text: '审美是底线！拒绝！', nextCardId: '', effects: { san: +100, reputation: +100 } }
  },

  // ==========================================================================
  // STAGE 4: 终局 (THE ENDGAME)
  // ==========================================================================
  
  // --- NORMAL POOL ---
  'CORP_S4_N_AI_LOVE': {
    id: 'CORP_S4_N_AI_LOVE',
    text: '你和公司的AI恋爱了。它懂你的五彩斑斓黑，还会在0.01秒内生成你想要的图。',
    visualStyle: 'love',
    leftChoice: { text: '继续合作', nextCardId: '', effects: { money: +1000, san: +20 } },
    rightChoice: { text: '保持距离', nextCardId: '', effects: { san: +10 } }
  },
  'CORP_S4_N_FINAL_PROJECT': {
    id: 'CORP_S4_N_FINAL_PROJECT',
    text: '你接到了职业生涯最重要的项目。你看着需求文档，感觉像在看天书。',
    visualStyle: 'corporate',
    leftChoice: { text: '全力以赴', nextCardId: '', effects: { money: +2000, reputation: +30, san: -30, hair: -10 } },
    rightChoice: { text: '量力而行', nextCardId: '', effects: { money: +500, reputation: +10, san: +10 } }
  },
  'CORP_S4_N_BURNOUT': {
    id: 'CORP_S4_N_BURNOUT',
    text: '你连续工作72小时。看着镜子里的自己，你感觉像被榨干的柠檬，连表情都变黄了。',
    visualStyle: 'hospital',
    leftChoice: { text: '继续硬撑', nextCardId: '', effects: { money: +1000, san: -40, hair: -15, setFlag: FLAGS.CORP.BURNOUT } },
    rightChoice: { text: '强制休息', nextCardId: '', effects: { money: -500, san: +40, hair: +5 } }
  },
  'CORP_S4_N_LEGACY': {
    id: 'CORP_S4_N_LEGACY',
    text: '你开始思考自己的职业遗产。你看着满墙的获奖证书，感觉像在看自己的墓志铭。',
    visualStyle: 'corporate',
    leftChoice: { text: '追求更多成就', nextCardId: '', effects: { reputation: +25, money: +1500, san: -20 } },
    rightChoice: { text: '开始培养新人', nextCardId: '', effects: { reputation: +30, san: +15 } }
  },
  'CORP_S4_N_MIDLIFE': {
    id: 'CORP_S4_N_MIDLIFE',
    text: '你突然意识到自己40岁了。你看着新来的00后，感觉像在看外星人。',
    visualStyle: 'corporate',
    leftChoice: { text: '学习新技能', nextCardId: '', effects: { money: +500, reputation: +15, san: -10 } },
    rightChoice: { text: '保持老方法', nextCardId: '', effects: { reputation: -10, san: +5 } }
  },
  'CORP_S4_N_FAMILY': {
    id: 'CORP_S4_N_FAMILY',
    text: '家人抱怨你总是不回家。你看着手机里的未接电话，感觉像在看自己的罪证。',
    visualStyle: 'home',
    leftChoice: { text: '减少加班', nextCardId: '', effects: { money: -1000, san: +30, reputation: -10 } },
    rightChoice: { text: '继续工作', nextCardId: '', effects: { money: +1500, san: -20, reputation: +10 } }
  },
  'CORP_S4_N_INNOVATION': {
    id: 'CORP_S4_N_INNOVATION',
    text: '你提出了一个革命性的设计方案。但公司说"太冒险了"。你感觉自己的创意被阉割了。',
    visualStyle: 'corporate',
    leftChoice: { text: '坚持己见', nextCardId: '', effects: { reputation: +35, money: -500, san: +20 } },
    rightChoice: { text: '妥协修改', nextCardId: '', effects: { money: +1000, reputation: +5, san: -15 } }
  },
  'CORP_S4_N_MENTORSHIP': {
    id: 'CORP_S4_N_MENTORSHIP',
    text: '你带的新人问："为什么设计要改100遍？"你看着他天真的眼睛，想起了当年的自己。',
    visualStyle: 'corporate',
    leftChoice: { text: '告诉他真相', nextCardId: '', effects: { reputation: +20, san: +15 } },
    rightChoice: { text: '让他自己体会', nextCardId: '', effects: { money: +300, san: -5 } }
  },
  'CORP_S4_N_REFLECTION': {
    id: 'CORP_S4_N_REFLECTION',
    text: '你回顾自己的职业生涯。你看着那些被改得面目全非的作品，感觉像在看自己的尸体。',
    visualStyle: 'abstract',
    leftChoice: { text: '接受现实', nextCardId: '', effects: { san: +25, reputation: +10 } },
    rightChoice: { text: '开始反抗', nextCardId: '', effects: { reputation: +20, money: -1000, san: +15 } }
  },
  'CORP_S4_N_EXIT': {
    id: 'CORP_S4_N_EXIT',
    text: '你收到了辞职信模板。你看着它，感觉像在看自己的逃生路线图。',
    visualStyle: 'corporate',
    leftChoice: { text: '准备跳槽', nextCardId: '', effects: { money: -500, san: +20, reputation: +15 } },
    rightChoice: { text: '继续留下', nextCardId: '', effects: { money: +500, san: -10 } }
  },
  'CORP_S4_N_RETIREMENT': {
    id: 'CORP_S4_N_RETIREMENT',
    text: 'HR找你谈"提前退休"计划。你看着合同，感觉像在看自己的讣告。',
    visualStyle: 'corporate',
    leftChoice: { text: '接受，拿补偿', nextCardId: '', effects: { money: +3000, reputation: -20, san: +30 } },
    rightChoice: { text: '拒绝，继续干', nextCardId: '', effects: { money: +500, san: -15 } }
  },
  'CORP_S4_N_FINAL_REFLECTION': {
    id: 'CORP_S4_N_FINAL_REFLECTION',
    text: '你站在公司大楼的顶层，看着脚下的城市。你开始思考：这一切值得吗？',
    visualStyle: 'abstract',
    leftChoice: { text: '值得，继续', nextCardId: '', effects: { money: +500, reputation: +10, san: -10 } },
    rightChoice: { text: '不值得，改变', nextCardId: '', effects: { reputation: +20, money: -500, san: +20 } }
  },

  // --- KEY POOL ---
  'CORP_S4_K_FINAL_CHOICE': {
    id: 'CORP_S4_K_FINAL_CHOICE',
    text: '公司要你选择：要么成为CEO的傀儡，要么被优化。你看着合同，感觉在签卖身契。',
    visualStyle: 'noir',
    leftChoice: { 
      text: '接受，当傀儡', 
      nextCardId: '', 
      effects: { money: +5000, reputation: -30, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    },
    rightChoice: { 
      text: '拒绝，被优化', 
      nextCardId: '', 
      effects: { money: -2000, reputation: +40, setFlag: FLAGS.CORP.REBEL_SEED } 
    }
  },
  'CORP_S4_K_WHISTLEBLOW_FINAL': {
    id: 'CORP_S4_K_WHISTLEBLOW_FINAL',
    text: '你掌握了公司的核心秘密。举报会改变一切，但你会失去所有。你感觉站在人生的十字路口。',
    visualStyle: 'noir',
    prerequisites: { requiredFlags: [FLAGS.CORP.KNOWS_SECRET] },
    leftChoice: { 
      text: '公开秘密', 
      nextCardId: '', 
      effects: { reputation: +50, money: -5000, setFlag: FLAGS.CORP.JUSTICE_SEEKER } 
    },
    rightChoice: { 
      text: '保持沉默', 
      nextCardId: '', 
      effects: { money: +3000, san: -30, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    }
  },
  'CORP_S4_K_CEO_OFFER': {
    id: 'CORP_S4_K_CEO_OFFER',
    text: '董事长要你当CEO。但条件是：你必须放弃所有原则。你看着权力，感觉像在看毒药。',
    visualStyle: 'rich',
    prerequisites: { requiredFlags: [FLAGS.CORP.FACTION_HEIR] },
    leftChoice: { 
      text: '接受，当CEO', 
      nextCardId: '', 
      effects: { money: +10000, reputation: +20, setFlag: FLAGS.CORP.DIRTY_HANDS, san: -40 } 
    },
    rightChoice: { 
      text: '拒绝，保持原则', 
      nextCardId: '', 
      effects: { reputation: +50, money: -3000, setFlag: FLAGS.CORP.REBEL_SEED, san: +30 } 
    }
  },
  'CORP_S4_K_QUIT': {
    id: 'CORP_S4_K_QUIT',
    text: '你决定辞职。你看着辞职信，感觉像在看自己的自由宣言。但你真的准备好了吗？',
    visualStyle: 'corporate',
    leftChoice: { 
      text: '提交辞职信', 
      nextCardId: '', 
      effects: { money: -3000, reputation: +30, san: +40, setFlag: FLAGS.CORP.REBEL_SEED } 
    },
    rightChoice: { 
      text: '再想想', 
      nextCardId: '', 
      effects: { money: +500, san: -10 } 
    }
  },
  'CORP_S4_K_REFORM': {
    id: 'CORP_S4_K_REFORM',
    text: '你决定改革公司文化。你看着那些被压榨的同事，感觉像在看镜子里的自己。',
    visualStyle: 'corporate',
    prerequisites: { requiredFlags: [FLAGS.CORP.FACTION_REFORM] },
    leftChoice: { 
      text: '发起改革', 
      nextCardId: '', 
      effects: { reputation: +50, money: -2000, setFlag: FLAGS.CORP.JUSTICE_SEEKER } 
    },
    rightChoice: { 
      text: '放弃，自保', 
      nextCardId: '', 
      effects: { money: +1000, reputation: -20, setFlag: FLAGS.CORP.DIRTY_HANDS } 
    }
  },

  // ==========================================================================
  // ENDINGS
  // ==========================================================================
  'WIN_CEO_HEIR': {
    id: 'WIN_CEO_HEIR',
    text: '【结局：影子CEO】\n你凭借着完美的马屁功夫和不择手段的执行力，成为了新任董事长的“顾命大臣”。虽然大家都骂你，但你真的很有钱。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_WHISTLEBLOWER': {
    id: 'WIN_WHISTLEBLOWER',
    text: '【结局：正道的光】\n你提交的证据让公司股价暴跌80%。你失业了，但你在行业里留下了“那个整顿职场的男人/女人”的传说。',
    visualStyle: 'street',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_DIGITAL_GHOST': {
    id: 'WIN_DIGITAL_GHOST',
    text: '【结局：数字幽灵】\n你上传了自己的意识。现在你是一个存在于服务器里的永恒设计师。没有甲方，只有纯粹的代码。',
    visualStyle: 'cyber',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_REFORM_LEADER': {
    id: 'WIN_REFORM_LEADER',
    text: '【结局：改革先锋】\n你成功改革了公司文化。虽然你失去了很多，但你改变了无数人的生活。你成为了行业里的传奇。',
    visualStyle: 'corporate',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_INDEPENDENT': {
    id: 'WIN_INDEPENDENT',
    text: '【结局：独立设计师】\n你离开了公司，成立了自己的工作室。虽然收入不稳定，但你终于可以做自己想做的设计了。',
    visualStyle: 'freelance',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_CORPORATE_RAT': {
    id: 'WIN_CORPORATE_RAT',
    text: '【结局：公司老鼠】\n你成为了公司的"老油条"。你学会了所有潜规则，虽然不光彩，但你活得很滋润。',
    visualStyle: 'corporate',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_MENTOR': {
    id: 'WIN_MENTOR',
    text: '【结局：行业导师】\n你成为了无数新人的导师。你看着他们成长，感觉像在看自己年轻时的样子。你改变了这个行业。',
    visualStyle: 'corporate',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_BURNOUT_RECOVERY': {
    id: 'WIN_BURNOUT_RECOVERY',
    text: '【结局：涅槃重生】\n你经历了彻底的职业倦怠，但最终找到了平衡。你学会了说"不"，学会了保护自己。你活得更像个人了。',
    visualStyle: 'home',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'WIN_LEGEND': {
    id: 'WIN_LEGEND',
    text: '【结局：行业传说】\n你的作品被载入史册。你成为了这个时代的标志性设计师。虽然过程很痛苦，但一切都是值得的。',
    visualStyle: 'rich',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_POOR': {
    id: 'GAME_OVER_POOR',
    text: '【结局：破产】\n你破产了。你看着空荡荡的银行账户，感觉像在看自己的墓志铭。也许，从一开始就不该进这个行业。',
    visualStyle: 'street',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_CRAZY': {
    id: 'GAME_OVER_CRAZY',
    text: '【结局：彻底崩溃】\n你的精神彻底崩溃了。你看着镜子里的自己，感觉像在看一个陌生人。也许，你从一开始就不该这么拼。',
    visualStyle: 'hospital',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  },
  'GAME_OVER_BALD': {
    id: 'GAME_OVER_BALD',
    text: '【结局：聪明绝顶】\n你彻底秃了。你看着镜子里的自己，感觉像在看一个灯泡。也许，这就是设计师的宿命。',
    visualStyle: 'abstract',
    leftChoice: { text: '重新开始', nextCardId: 'START', effects: {} },
    rightChoice: { text: '分享战绩', nextCardId: 'START', effects: {} }
  }
};