// ============================================================================
// GLOBAL FLAGS DICTIONARY
// ============================================================================
// 统一管理所有剧情标签，防止拼写错误。
// 命名规范: LINE_CATEGORY_NAME
// ============================================================================

export const FLAGS = {
  // ------------------------------------------------------------------
  // CORPORATE LINE (公司线标签)
  // ------------------------------------------------------------------
  CORP: {
    // Stage 1: 入职姿态
    SUCKUP: 'corp_suckup',          // 舔狗/马屁精
    REBEL_SEED: 'corp_rebel_seed',  // 刺头种子

    // Stage 2: 道德抉择
    DIRTY_HANDS: 'corp_dirty_hands', // 脏手/同流合污
    JUSTICE_SEEKER: 'corp_justice',  // 正义使者
    // Narrative Flags (Chained Events)
    LATE_NIGHT_SNACK_SHARED: 'corp_snack_shared',
    BOSS_HATES_YOU: 'corp_boss_hates_you',

    // Stage 3: 权力站队
    FACTION_HEIR: 'corp_faction_heir',     // 站队继承人
    FACTION_REFORM: 'corp_faction_reform', // 站队改革派
    
    // Stage 4: 特殊状态
    KNOWS_SECRET: 'corp_knows_secret',     // 掌握核心秘密
    BURNOUT: 'corp_burnout',               // 彻底燃尽
  },

  // ------------------------------------------------------------------
  // FREELANCE LINE (自由职业线标签)
  // ------------------------------------------------------------------
  FREE: {
    // Stage 1: Survival (生存)
    CHEAP_CLIENTS: 'free_cheap_clients', // 接低价单 (为了生存)
    QUALITY_CLIENTS: 'free_quality_clients', // 坚持品质 (宁缺毋滥)
    SOLO_KING: 'free_solo_king', // 独行侠
    TEAM_PLAYER: 'free_team_player', // 团队合作

    // Stage 2: Reputation (口碑)
    NICHE_EXPERT: 'free_niche_expert', // 垂直领域专家
    GENERALIST: 'free_generalist', // 什么都接 (万金油)
    WORD_OF_MOUTH: 'free_word_of_mouth', // 口碑传播
    MARKETING_GURU: 'free_marketing_guru', // 营销鬼才

    // Stage 3: Expansion (扩张)
    SOLO_STUDIO: 'free_solo_studio', // 个人工作室 (小而美)
    TEAM_BUILDER: 'free_team_builder', // 组建团队 (做大做强)
    OUTSOURCE_MASTER: 'free_outsource_master', // 外包大师
    STRICT_CONTROL: 'free_strict_control', // 把控细节

    // Stage 4: Legacy (传奇)
    INDUSTRY_LEADER: 'free_industry_leader', // 行业领袖
    COMMERCIAL_KING: 'free_commercial_king', // 商业巨头
    ARTIST_SOUL: 'free_artist_soul', // 艺术灵魂
    SELL_OUT: 'free_sell_out', // 彻底卖身
    
    // Special / Bad Endings
    SCAMMER: 'free_scammer', // 骗子
    BURNOUT: 'free_burnout', // 燃尽
  },

  // ------------------------------------------------------------------
  // RESIGN LINE (辞职线标签)
  // ------------------------------------------------------------------
  RESIGN: {
    DRAMATIC_EXIT: 'resign_dramatic_exit',
    QUIET_LEAVE: 'resign_quiet_leave',
  },

  // ------------------------------------------------------------------
  // ONLINE LINES (线上职业标签)
  // ------------------------------------------------------------------
  CRYPTO: {
    ALL_IN: 'crypto_all_in',           // 全仓梭哈
    CAUTIOUS: 'crypto_cautious',       // 谨慎保守
    RUG_PULL: 'crypto_rug_pull',       // 跑路/被割
    NFT_KING: 'crypto_nft_king',       // NFT之王
    DEFI_MASTER: 'crypto_defi_master', // DeFi大师
    MEME_COIN_TRADER: 'crypto_meme_trader', // 土狗币交易员
    WHALE: 'crypto_whale',             // 巨鲸
    PAPER_HANDS: 'crypto_paper_hands', // 纸手（拿不住）
    DIAMOND_HANDS: 'crypto_diamond_hands', // 钻石手（死拿）
    SCAMMER: 'crypto_scammer',         // 割韭菜的
    VICTIM: 'crypto_victim',           // 被割的
  },
  MICRO_DRAMA: {
    // Stage 1: 风格确立
    CLICHE_MASTER: 'drama_cliche_master', // 狗血大师
    INNOVATOR: 'drama_innovator',         // 创新者
    
    // Stage 2: 流量密码
    VIRAL_GOD: 'drama_viral_god',         // 爆款制造机
    DATA_SLAVE: 'drama_data_slave',       // 数据奴隶

    // Stage 3: 资本博弈
    SELL_OUT: 'drama_sell_out',           // 彻底卖身
    ARTISTIC_SOUL: 'drama_artistic_soul', // 艺术坚持

    // Stage 4: 终局抉择
    LEGEND: 'drama_legend',               // 行业传奇
    BURNOUT: 'drama_burnout',             // 燃尽退圈
  },
  MEGA_APP: {
    CORPORATE_SLAVE: 'mega_corporate_slave',
    REBEL: 'mega_rebel',
    // Stage 1
    LICK_DOG: 'mega_lick_dog',
    FISH_TOUCHER: 'mega_fish_toucher',
    // Stage 2
    TECH_BACKBONE: 'mega_tech_backbone', // 技术骨干
    POT_HOLDER: 'mega_pot_holder', // 背锅侠
    // Stage 3
    CULTURE_FIT: 'mega_culture_fit', // 阿里味儿
    // Stage 4
    AWAKENED: 'mega_awakened', // 觉醒
  },
  X_PLATFORM: {
    VIRAL_KING: 'x_viral_king',
    NICHE_MASTER: 'x_niche_master',
  },
  METAPHYSICS: {
    // Stage 1: 摆摊算命
    PSYCHOLOGY_MASTER: 'meta_psychology_master', // 心理学大师
    MYSTIC_BELIEVER: 'meta_mystic_believer',     // 真正信徒

    // Stage 2: 网络大师
    CYBER_GURU: 'meta_cyber_guru',               // 赛博神棍
    TRADITIONALIST: 'meta_traditionalist',       // 传统卫道士

    // Stage 3: 顶级权贵
    POLITICAL_ADVISOR: 'meta_political_advisor', // 国师
    WEALTH_HARVESTER: 'meta_wealth_harvester',   // 敛财机器

    // Stage 4: 飞升成仙
    CULT_LEADER: 'meta_cult_leader',             // 邪教教主
    HERMIT: 'meta_hermit',                       // 隐士高人
  },
  LIVE: {
    // Stage 1: 起步
    HYPE_MASTER: 'live_hype_master',       // 哗众取宠
    AUTHENTIC: 'live_authentic',           // 真实硬核
    
    // Stage 2: 风格
    TECH_STREAMER: 'live_tech',            // 技术流
    ENTERTAINER: 'live_entertainer',       // 娱乐主播
    
    // Stage 3: 变现
    SELL_OUT: 'live_sell_out',             // 恰烂钱
    LOVE_ARMY: 'live_love_army',           // 死忠粉
    
    // Stage 4: 抉择
    PLATFORM_PET: 'live_platform_pet',     // 平台亲儿子
    INDEPENDENT: 'live_independent',       // 独立寒秋
  },
  REMOTE: {
    NOMAD: 'remote_nomad',
    SETTLER: 'remote_settler',
  },

  // ------------------------------------------------------------------
  // OFFLINE LINES (线下职业标签)
  // ------------------------------------------------------------------
  DELIVERY: {
    SPEED_DEMON: 'del_speed_demon',      // 速度恶魔
    CAREFUL: 'del_careful',              // 小心谨慎
    HERO: 'del_hero',                    // 城市英雄
    RAT_KING: 'del_rat_king',            // 外卖之王（卷王）
    PHILOSOPHER: 'del_philosopher',      // 哲学家（思考人生）
    ACCIDENT_PRONE: 'del_accident_prone', // 事故体质
    CUSTOMER_WHISPERER: 'del_customer_whisperer', // 客户之友
    GHOST_RIDER: 'del_ghost_rider',      // 幽灵骑士（神出鬼没）
    RAIN_MASTER: 'del_rain_master',      // 雨神（风雨无阻）
    MEME_LEGEND: 'del_meme_legend',      // 网络传说
  },
  STALL: {
    ENTREPRENEUR: 'stall_entrepreneur',
    SURVIVOR: 'stall_survivor',
  },
  SECURITY: {
    VIGILANT: 'sec_vigilant',
    LAZY: 'sec_lazy',
  },
  CULT: {
    LEADER: 'cult_leader',                    // 成为教主
    FOLLOWER: 'cult_follower',                // 成为信徒
    AI_BELIEVER: 'cult_ai_believer',          // 相信AI是神
    SCAMMER: 'cult_scammer',                  // 发现是骗局但继续割韭菜
    WHISTLEBLOWER: 'cult_whistleblower',       // 揭露真相
    LIVE_STREAMER: 'cult_live_streamer',       // 直播传教
    NFT_GURU: 'cult_nft_guru',                // NFT大师
    ESCAPED: 'cult_escaped',                  // 成功逃离
    BRAINWASHED: 'cult_brainwashed',          // 被彻底洗脑
  },
  GYM: {
    MOTIVATOR: 'gym_motivator',          // 激励大师
    SCAMMER: 'gym_scammer',              // 割韭菜教练
    BODYBUILDER: 'gym_bodybuilder',      // 健美狂人
    PHILOSOPHER: 'gym_philosopher',      // 健身哲学家
    CULT_LEADER: 'gym_cult_leader',      // 邪教教主
    SEX_SYMBOL: 'gym_sex_symbol',        // 性符号
    STEROID_USER: 'gym_steroid_user',    // 用药者
    NATURAL_KING: 'gym_natural_king',     // 自然健身王
    MONEY_HUNTER: 'gym_money_hunter',     // 金钱猎手
    TRUE_COACH: 'gym_true_coach',        // 真正教练
  },

  // ------------------------------------------------------------------
  // HOME LINE (家里蹲标签)
  // ------------------------------------------------------------------
  HOME: {
    NEET: 'home_neet',
    FAMILY_CARE: 'home_family_care',
  },

  // ------------------------------------------------------------------
  // FREE_DAY LINE (自由接单日标签)
  // ------------------------------------------------------------------
  FREE_DAY: {
    STARVING_ARTIST: 'free_day_starving_artist',  // 穷困艺术家
    SUCCESS: 'free_day_success',                   // 成功
  },
};
