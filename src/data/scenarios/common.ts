import { Scenario } from '../../../types';

export const COMMON_SCENARIOS: Record<string, Scenario> = {
  'START': {
    id: 'START',
    text: '【2025年 周五 23:59】\n你在公司熬了第40个小时。总监指着屏幕说："DeepSeek生成的方案都比你有灵性，要不你自己优化掉自己？"\n\n你看着屏幕上的第87版设计稿，又看了看手边那杯凉透的咖啡。',
    visualStyle: 'corporate',
    leftChoice: {
      text: '去TMD！老子不干了！',
      nextCardId: 'PROLOGUE_RESIGN_DRAMA', 
      effects: { 
        san: +30, 
        hair: +5, 
        reputation: -20, 
        setFlag: 'resigned_dramatically'
      }
    },
    rightChoice: {
      text: '好的收到...(微笑中透着疲惫)',
      nextCardId: '', 
      effects: { 
        san: -10, 
        money: +100,
        startStoryLine: 'CORPORATE'
      }
    }
  }
};
