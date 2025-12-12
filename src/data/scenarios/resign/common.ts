import { Scenario } from '../../../../types';
import { FLAGS } from '../../flags';

export const RESIGN_SCENARIOS: Record<string, Scenario> = {
  // ==========================================================================
  // RESIGN LINE PROLOGUE
  // ==========================================================================
  'PROLOGUE_RESIGN_DRAMA': {
    id: 'PROLOGUE_RESIGN_DRAMA',
    text: '你把辞职信摔到了总监脸上。\n\n那一刻，你成为了整个园区的传奇。\n\n但代价是什么呢？',
    visualStyle: 'street',
    leftChoice: { 
      text: '去人才市场找活', 
      nextCardId: 'JOB_HUB', 
      effects: { san: +5, money: -20 } 
    },
    rightChoice: { 
      text: '先回家躺平几天', 
      nextCardId: '', 
      effects: { san: +10, startStoryLine: 'HOME' } 
    }
  },

  // ==========================================================================
  // JOB HUB (The Crossroads)
  // ==========================================================================
  'JOB_HUB': {
    id: 'JOB_HUB',
    text: '人才市场。左边是精神死亡，右边是身体死亡。\n\n你站在中间。',
    visualStyle: 'minimal',
    leftChoice: { 
      text: '看看招聘信息', 
      nextCardId: 'JOB_ASSIGN_ONLINE', 
      effects: { san: -5 } 
    },
    rightChoice: { 
      text: '四处逛逛', 
      nextCardId: 'JOB_ASSIGN_OFFLINE', 
      effects: { san: +5 } 
    }
  },

  // ==========================================================================
  // JOB ASSIGNMENT (Dynamic Dispatch)
  // ==========================================================================
  'JOB_ASSIGN_ONLINE': {
    id: 'JOB_ASSIGN_ONLINE',
    text: '你刷着招聘软件，刷到两个机会。\n\n你看着这两个选项，感觉自己的设计生涯要变成Ctrl+Z了。',
    visualStyle: 'cyber',
    leftChoice: { 
      text: '接Web3项目（搏一搏）', 
      nextCardId: '',
      effects: { 
        money: +500,
        startStoryLine: 'CRYPTO' 
      } 
    },
    rightChoice: { 
      text: '接短剧海报（至少能看懂）', 
      nextCardId: '',
      effects: { 
        money: +300,
        startStoryLine: 'MICRO_DRAMA' 
      } 
    }
  },

  'JOB_ASSIGN_OFFLINE': {
    id: 'JOB_ASSIGN_OFFLINE',
    text: '你四处逛了逛，看到两个选择。\n\n你看着自己的细胳膊细腿，又看了看银行卡余额。\n\n这双手曾经只会按Ctrl+S。',
    visualStyle: 'street',
    leftChoice: { 
      text: '去送外卖（稳定收入）', 
      nextCardId: '',
      effects: { 
        money: +200,
        startStoryLine: 'DELIVERY' 
      } 
    },
    rightChoice: { 
      text: '去摆地摊（自由创业）', 
      nextCardId: '',
      effects: { 
        money: -100,  // 需要进货成本
        startStoryLine: 'STALL' 
      } 
    }
  },

  'JOB_ASSIGN_WEIRD': {
    id: 'JOB_ASSIGN_WEIRD',
    text: '一个穿白袍的人走过来："兄弟，我看你印堂发黑，是被AI抢了工作吧？来我们\'设计师觉醒教\'，包你重新做人！"',
    visualStyle: 'cult',
    leftChoice: { 
      text: '听听看', 
      nextCardId: '',
      effects: { startStoryLine: 'CULT' } 
    },
    rightChoice: { 
      text: '滚开，传销', 
      nextCardId: '',
      effects: { san: +10 } 
    }
  }
};
