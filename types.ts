
export interface Stats {
  money: number;
  san: number;
  hair: number;
  reputation: number;
}

export interface Effects {
  money?: number;
  san?: number;
  hair?: number;
  reputation?: number;
  setFlag?: string; // Tracks narrative choices (e.g., "saved_thief")
  startStoryLine?: string; // Jumps to a new StoryLine (e.g., "RESIGN" -> "DELIVERY")
}

export interface Choice {
  text: string;
  nextCardId: string;
  effects: Effects;
  narrativePrompt?: string; 
}

export interface Scenario {
  id: string;
  text: string;
  imageUrl?: string;
  visualStyle?: 'minimal' | 'chaos' | 'security' | 'vendor' | 'delivery' | 'pixel' | 'corporate' | 'street' | 'event' | 'home' | 'love' | 'hospital' | 'freelance' | 'livestream' | 'farm' | 'ai_lab' | 'temple' | 'noir' | 'cyber' | 'soap' | 'rich' | 'crypto' | 'pet' | 'cult' | 'abstract'; 
  leftChoice: Choice;
  rightChoice: Choice;
  generated?: boolean;
  prerequisites?: Condition; // New: Logic for when this card can appear
}

export type GameStatus = 
  | 'START_SCREEN'
  | 'PLAYING' 
  | 'GAME_OVER_POOR' 
  | 'GAME_OVER_CRAZY' 
  | 'GAME_OVER_BALD' 
  | 'GAME_OVER_JAIL' 
  | 'GAME_OVER_BANNED'
  | 'WIN_DESIGN_GOD'
  | 'WIN_INFLUENCER'
  | 'WIN_FARMER'
  | 'WIN_FULL_TIME_SON'
  | 'WIN_CORPORATE_RAT'
  | 'WIN_WHISTLEBLOWER'
  | 'WIN_DIGITAL_GHOST'
  | 'WIN_NOIR_DETECTIVE'
  | 'WIN_CITY_ARCHIVIST'
  | 'WIN_BANKSY'
  | 'WIN_AGENCY_OWNER'
  | 'WIN_CEO_HEIR'
  | 'WIN_SUGAR_BABY'
  | 'WIN_CULT_LEADER' // New Ending
  | 'WIN_PET_WHISPERER' // New Ending
  | 'WIN_DELIVERY_HERO' // Delivery Endings
  | 'WIN_DELIVERY_KING'
  | 'WIN_DELIVERY_PHILOSOPHER'
  | 'WIN_DELIVERY_MEME'
  | 'WIN_DELIVERY_RAIN_MASTER'
  | 'WIN_DELIVERY_GHOST'
  | 'WIN_DELIVERY_CUSTOMER_WHISPERER'
  | 'GAME_OVER_DELIVERY_ACCIDENT'
  | 'WIN_CRYPTO_WHALE' // Crypto Endings
  | 'WIN_CRYPTO_NFT_KING'
  | 'WIN_CRYPTO_SCAMMER'
  | 'WIN_CRYPTO_WISDOM'
  | 'GAME_OVER_CRYPTO_BANKRUPTCY'
  | 'GAME_OVER_CRYPTO_JAIL'
  | 'WIN_FREELANCE_LEGEND' // Freelance Ending: 行业传说
  | 'WIN_STUDIO_LISTED' // Freelance Ending: 工作室上市
  | 'WIN_DIGITAL_NOMAD_KING' // Freelance Ending: 游民之王
  | 'WIN_PASSIVE_INCOME' // Freelance Ending: 睡后收入
  | 'WIN_ARTIST_SOUL' // Freelance Ending: 贫穷艺术家
  | 'WIN_INDUSTRY_TOXIC' // Freelance Ending: 行业毒瘤
  | 'WIN_REFORM_LEADER' // Corporate Ending: 改革先锋
  | 'WIN_INDEPENDENT' // Corporate Ending: 独立设计师
  | 'WIN_MENTOR' // Corporate Ending: 行业导师
  | 'WIN_BURNOUT_RECOVERY' // Corporate Ending: 涅槃重生
  | 'WIN_LEGEND' // Corporate Ending: 行业传说
  | 'WIN_NOMAD_KING' // Remote Ending: 游牧之王
  | 'WIN_SETTLER' // Remote Ending: 定居者
  | 'WIN_REMOTE_SUCCESS' // Remote Ending: 远程成功
  | 'WIN_HOME_RETURN' // Remote Ending: 归乡
  | 'WIN_DIGITAL_NOMAD' // Remote Ending: 数字游民
  | 'WIN_REMOTE_LEGEND' // Remote Ending: 远程传说
  | 'GAME_OVER_LONELY' // Remote Ending: 孤独
  | 'GAME_OVER_VISA' // Remote Ending: 签证问题
  | 'WIN_X_PLATFORM_VIRAL_GOD' // X Platform Ending
  | 'WIN_X_PLATFORM_NICHE_LEGEND' // X Platform Ending
  | 'WIN_X_PLATFORM_BURNOUT' // X Platform Ending
  | 'WIN_X_PLATFORM_MEME_KING' // X Platform Ending
  | 'WIN_STALL_EMPIRE' // Stall Ending
  | 'WIN_STALL_LEGEND' // Stall Ending
  | 'WIN_STALL_BURNOUT' // Stall Ending
  | 'WIN_STALL_MEME' // Stall Ending
  | 'WIN_SECURITY_EMPIRE' // Security Ending
  | 'WIN_SECURITY_LEGEND' // Security Ending
  | 'WIN_SECURITY_KING' // Security Ending
  | 'WIN_SECURITY_PHILOSOPHER' // Security Ending
  | 'WIN_SECURITY_SUGAR_BABY' // Security Ending
  | 'WIN_SECURITY_NOIR_DETECTIVE' // Security Ending
  | 'WIN_SECURITY_BURNOUT' // Security Ending
  | 'WIN_SECURITY_MEME' // Security Ending
  | 'WIN_RETURN_OFFER' // Freelance Ending: 招安
  | 'WIN_COMMUNITY_LEADER' // Freelance Ending: 领袖
  | 'WIN_OFFICIAL_STAFF' // MEGA_APP Ending
  | 'WIN_FREEDOM' // MEGA_APP Ending
  | 'WIN_TECH_EXPERT' // MEGA_APP Ending
  | 'WIN_MEGA_STARTUP' // MEGA_APP Ending
  | 'WIN_MEGA_ICU' // MEGA_APP Ending
  | 'WIN_MEGA_BLACKLIST' // MEGA_APP Ending
  | 'WIN_MEGA_FISH' // MEGA_APP Ending
  | 'WIN_MEGA_ABROAD' // MEGA_APP Ending
  | 'WIN_LIVE_STAR' // LIVE Ending
  | 'WIN_LIVE_TYCOON' // LIVE Ending
  | 'WIN_LIVE_BANNED' // LIVE Ending
  | 'WIN_LIVE_NORMAL' // LIVE Ending
  | 'WIN_LIVE_DEBT' // LIVE Ending
  | 'WIN_DRAMA_GOD'
  | 'WIN_DRAMA_RICH'
  | 'WIN_DRAMA_MEME'
  | 'WIN_META_MASTER' // New Ending for Metaphysics
  | 'WIN_HERMIT' // New Ending for Metaphysics
  | 'WIN_CULT_WHISTLEBLOWER' // Cult Ending: 吹哨人
  | 'WIN_CULT_ESCAPED' // Cult Ending: 成功逃离
  | 'WIN_CULT_LIVE_STREAMER' // Cult Ending: 直播教主
  | 'WIN_CULT_NFT_GURU' // Cult Ending: NFT大师
  | 'WIN_CULT_AI_SERVANT' // Cult Ending: AI的仆人
  | 'WIN_CULT_AI_WIFE' // Cult Ending: 和AI结婚
  | 'WIN_CULT_ANTI_CULT_EXPERT' // Cult Ending: 反邪教专家
  | 'WIN_CULT_NEW_CULT' // Cult Ending: 创建新邪教
  | 'WIN_CULT_AI_CONTROLLED' // Cult Ending: 被AI控制
  | 'GAME_OVER_CULT_ARRESTED' // Cult Ending: 被捕
  | 'GAME_OVER_CULT_BRAINWASHED' // Cult Ending: 彻底洗脑
  | 'GAME_OVER_CULT_AI_TAKEOVER' // Cult Ending: AI接管
  | 'WIN_NEET_KING' // HOME Ending: 躺平教父
  | 'WIN_ABSTRACT_MASTER' // HOME Ending: 抽象大师
  | 'WIN_NEET_CULT' // HOME Ending: 躺平教主
  | 'WIN_AI_FRIEND' // HOME Ending: AI之友
  | 'WIN_PHILOSOPHER' // HOME Ending: 躺平哲学家
  | 'WIN_FAMILY_CARE' // HOME Ending: 家庭和解
  | 'GAME_OVER_BANKRUPTCY' // HOME Ending: 破产
  | 'GAME_OVER_ISOLATION' // HOME Ending: 彻底孤立
  | 'WIN_GYM_BODYBUILDER' // Gym Ending
  | 'WIN_GYM_CULT_LEADER' // Gym Ending
  | 'WIN_GYM_PHILOSOPHER' // Gym Ending
  | 'WIN_GYM_SEX_SYMBOL' // Gym Ending
  | 'WIN_GYM_NATURAL_KING' // Gym Ending
  | 'WIN_GYM_MONEY_KING' // Gym Ending
  | 'WIN_GYM_TRUE_COACH' // Gym Ending
  | 'WIN_GYM_ABSTRACT_KING' // Gym Ending
  | 'GAME_OVER_GYM_STEROID'; // Gym Ending

export interface FloatingText {
  id: number;
  value: number;
  type: keyof Stats;
  x: number;
  y: number;
}

// ==========================================
// NEW NARRATIVE STRUCTURE (ROGUELIKE MODE)
// ==========================================

export interface Condition {
  minMoney?: number;
  maxMoney?: number;
  minSan?: number;
  maxSan?: number;
  minReputation?: number;
  maxReputation?: number;
  requiredFlags?: string[]; // ALL flags required (AND logic)
  forbiddenFlags?: string[]; // NONE of these flags allowed
}

export interface EndingRule {
  endingId: GameStatus;
  priority: number; // Higher priority checks first (e.g., True Ending > Normal Ending)
  condition: Condition;
  title: string; // 结局标题（显示用）
  description: string; // 结局描述（显示用）
  color?: string; // 可选的颜色类名，如 "text-red-500"
}

export interface StageConfig {
  id: number; // 1, 2, 3, 4
  title: string;
  normalPool: string[]; // IDs of normal scenarios (20+ cards)
  keyPool: string[];    // IDs of key choice scenarios (4 cards)
}

export interface StoryLine {
  id: string; // e.g., 'CORPORATE', 'FREELANCE'
  name: string;
  description: string;
  stages: StageConfig[];
  endings: EndingRule[];
}

