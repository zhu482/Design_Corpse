
import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { INITIAL_STATS, ENDING_COMMENTS } from './constants';
import { STORY_LINES } from './storyLines';
import { ALL_SCENARIOS } from './src/data/scenarios'; // Consolidated Import
import { Stats, Scenario, GameStatus, StoryLine, EndingRule } from './types';
import { StatusBar } from './components/StatusBar';

import { GameCard } from './components/GameCard';
import { Volume2, VolumeX, Play, RotateCcw, Share2, Check, Heart } from 'lucide-react';

// ============================================================================
// 工作选项配置
// ============================================================================
const ONLINE_JOBS = [
  { lineId: 'CRYPTO', name: 'Web3 炒币盘', description: '要画NFT，客户说\'要赛博朋克，但要有中国风\'', money: +500, san: -5 },
  { lineId: 'MICRO_DRAMA', name: '短剧海报', description: '甲方要求\'霸道总裁爱上我\'的既视感', money: +300, san: -3 },
  { lineId: 'MEGA_APP', name: '大厂外包', description: '还是那个味儿，但这次是外包', money: +400, san: -8 },
  { lineId: 'X_PLATFORM', name: '二创博主', description: '用爱发电，但可能真的能火', money: +200, reputation: +10 },
  { lineId: 'METAPHYSICS', name: '玄学大师', description: '摆摊算命，信则有不信则无', money: +250, san: +5 },
  { lineId: 'LIVE', name: '直播带货', description: '家人们上链接，流量就是钱', money: +350, reputation: +5 },
  { lineId: 'REMOTE', name: '数字游民', description: '在巴厘岛写代码，听起来很美好', money: +300, san: +10 },
  { lineId: 'FREELANCE', name: '自由职业', description: '从接单糊口到行业领袖，自由但不稳定', money: +200, san: +5 },
];

const OFFLINE_JOBS = [
  { lineId: 'DELIVERY', name: '送外卖', description: '月入过万不是梦，就是风吹日晒', money: +200, san: -5 },
  { lineId: 'STALL', name: '摆地摊', description: '城管来了就跑，但自由，可以卖文创', money: -100, san: +5 },
  { lineId: 'SECURITY', name: '保安大队', description: '少走四十年弯路，直接退休', money: +150, san: +10 },
  { lineId: 'CULT', name: '设计师觉醒教', description: 'AI是神！听懂掌声！', money: +300, san: -30 },
  { lineId: 'GYM', name: '健身教练', description: '游泳健身了解一下，肌肉就是商品', money: +250, reputation: +5 },
];

// SFX Removed as per request. Only BGM remains.

export default function App() {
  const [stats, setStats] = useState<Stats>(INITIAL_STATS);
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  // Track history to prevent repeats (Global history across stages if needed, or just for this run)
  const [playedCards, setPlayedCards] = useState<Set<string>>(new Set(['START']));
  
  // NEW STATE: Stage & Pool Logic
  const [currentLineId, setCurrentLineId] = useState<string>('CORPORATE');
  const [currentStageId, setCurrentStageId] = useState<number>(1);
  const [stageRound, setStageRound] = useState<number>(0);
  const [stagePool, setStagePool] = useState<string[]>([]);

  const [currentScenario, setCurrentScenario] = useState<Scenario>(ALL_SCENARIOS['START']);
  const [gameStatus, setGameStatus] = useState<GameStatus>('START_SCREEN');
  const [isMuted, setIsMuted] = useState(false);
  
  // 随机工作选项状态
  const [randomOnlineJobs, setRandomOnlineJobs] = useState<typeof ONLINE_JOBS>([]);
  const [randomOfflineJobs, setRandomOfflineJobs] = useState<typeof OFFLINE_JOBS>([]); 
  
  // Audio Refs - Only BGM
  const bgmRef = useRef<HTMLAudioElement | null>(null);

  const controls = useAnimation();
  const rightSwipeStreak = useRef(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize Audio
  useEffect(() => {
    // BGM
    const bgm = new Audio("https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3");
    bgm.loop = true;
    bgm.volume = 0.3;
    bgmRef.current = bgm;

    // Cleanup
    return () => {
      bgm.pause();
      bgm.src = "";
    };
  }, []);

  const toggleAudio = () => {
    if (bgmRef.current) {
      if (isMuted) {
        bgmRef.current.play().catch(() => {});
      } else {
        bgmRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const showToast = (msg: string) => {
      setToastMessage(msg);
      setTimeout(() => setToastMessage(null), 3000);
  };

  const startGame = () => {
    setGameStatus('PLAYING');
    if (bgmRef.current && !isMuted) {
        bgmRef.current.play().catch(() => {});
    }
    // Start with START scenario (not from any story line stage)
    setCurrentScenario(ALL_SCENARIOS['START']);
    setCurrentLineId('CORPORATE'); // Default line, will be changed by choices
    setStageRound(0);
    setStagePool([]);
    setCurrentStageId(1);
  };

  // Helper: Get Scenario from multiple sources
  const getScenario = (id: string): Scenario | undefined => {
      return ALL_SCENARIOS[id];
  };

  // Helper: Initialize Stage Pool
  const initStage = (stageId: number, lineIdOverride?: string) => {
      const line = STORY_LINES[lineIdOverride || currentLineId];
      if (!line) return;

      const stageConfig = line.stages.find(s => s.id === stageId);
      if (!stageConfig) return;

      // Filter candidates based on prerequisites
      const filterCandidates = (poolIds: string[]) => {
          return poolIds.filter(id => {
              const scenario = getScenario(id);
              if (!scenario) return false;
              if (!scenario.prerequisites) return true;
              
              const { condition } = { condition: scenario.prerequisites };
              // Check Flags
              if (condition.requiredFlags) {
                  if (!condition.requiredFlags.every(f => flags[f])) return false;
              }
              if (condition.forbiddenFlags) {
                  if (condition.forbiddenFlags.some(f => flags[f])) return false;
              }
              // Check Stats (Optional, but good for "Rich Only" events)
              if (condition.minMoney && stats.money < condition.minMoney) return false;
              // ... can add other stat checks if needed
              
              return true;
          });
      };

      // 1. Select 4 Normal Cards
      const validNormal = filterCandidates(stageConfig.normalPool);
      // Fallback: If no valid cards (too strict), use all (or just random subset of all)
      // Ideally we should have "Always Available" filler cards.
      const poolToUse = validNormal.length >= 4 ? validNormal : stageConfig.normalPool;
      
      const shuffledNormal = [...poolToUse].sort(() => 0.5 - Math.random());
      const selectedNormal = shuffledNormal.slice(0, 4);

      // 2. Select 1 Key Card
      const validKey = filterCandidates(stageConfig.keyPool);
      const keyPoolToUse = validKey.length >= 1 ? validKey : stageConfig.keyPool;
      
      const shuffledKey = [...keyPoolToUse].sort(() => 0.5 - Math.random());
      const selectedKey = shuffledKey.slice(0, 1);

      // 3. Combine
      const newPool = [...selectedNormal, ...selectedKey];
      
      // Safety: If pool is empty (e.g. data missing), fallback
      if (newPool.length === 0) {
          console.warn(`Stage ${stageId} pool empty!`);
          // Fallback to a generic card or end
          return;
      }

      setStagePool(newPool);
      setStageRound(0);
      setCurrentStageId(stageId);
      
      // Set first card
      const firstCardId = newPool[0];
      const scenario = getScenario(firstCardId);
      if (scenario) {
          setCurrentScenario(scenario);
      } else {
          console.warn(`Scenario ${firstCardId} not found`);
      }
  };

  const triggerShake = async () => {
    await controls.start({ 
        x: [0, -10, 10, -10, 10, 0],
        transition: { duration: 0.2, repeat: 3 } 
    });
  };

  // Logic to resolve complex branches
  const resolveBranch = (branchId: string, currentFlags: Record<string, boolean>, s: Stats): string => {
      switch (branchId) {
          case 'BRANCH_THIEF_RETURN':
              return currentFlags['thief_friend'] ? 'SEC_THIEF_RETURN_GOOD' : 'SEC_THIEF_RETURN_BAD';
          case 'BRANCH_FAMILY_RESULT':
              return currentFlags['refused_family'] ? 'FREE_FAMILY_WAR' : 'FREE_FAMILY_SLAVE';
          case 'BRANCH_CORP_FINAL':
             if (s.hair <= 10) return 'WIN_CORPORATE_RAT'; 
             if (s.san <= 20 && s.money > 5000) return 'WIN_DESIGN_GOD';
             return 'WIN_AGENCY_OWNER';
          case 'BRANCH_SEC_FINAL':
             if (s.san > 80) return 'WIN_FARMER';
             if (s.san < 30 && s.reputation > 50) return 'WIN_NOIR_DETECTIVE';
             return 'WIN_CITY_ARCHIVIST';
          case 'BRANCH_FREE_FINAL':
             if (s.money > 10000 && s.reputation < 0) return 'WIN_AGENCY_OWNER';
             if (s.reputation > 100) return 'WIN_BANKSY';
             return 'WIN_DESIGN_GOD';
          case 'BRANCH_LIVE_FINAL':
             if (s.money > 20000) return 'WIN_SUGAR_BABY';
             if (s.reputation > 150) return 'WIN_INFLUENCER';
             if (s.hair < 20) return 'GAME_OVER_BALD'; 
             return 'WIN_INFLUENCER';
          case 'BRANCH_RICH_PATH':
             if (s.reputation > 50) return 'WIN_CEO_HEIR'; 
             return 'WIN_SUGAR_BABY'; 
          case 'BRANCH_STALL_FINAL':
             if (s.money > 5000) return 'WIN_AGENCY_OWNER'; // Started a franchise
             if (s.reputation > 50) return 'WIN_INFLUENCER';
             return 'WIN_FARMER';
          default:
              return branchId;
      }
  };

  // 自动结局触发移除，避免强制跳转（例如高资产直接给特定结局）
  const checkAutoEndings = (_s: Stats, _currentId: string): string | null => {
      return null;
  };

  const determineEnding = (finalStats: Stats, finalFlags: Record<string, boolean>): string => {
      const line = STORY_LINES[currentLineId];
      if (!line) return 'GAME_OVER_POOR'; 

      const sortedEndings = [...line.endings].sort((a, b) => b.priority - a.priority);

      for (const rule of sortedEndings) {
          const { condition } = rule;
          let match = true;

          if (condition.requiredFlags) {
              const hasAllFlags = condition.requiredFlags.every(f => finalFlags[f]);
              if (!hasAllFlags) match = false;
          }

          if (match && condition.minMoney && finalStats.money < condition.minMoney) match = false;
          if (match && condition.maxMoney && finalStats.money > condition.maxMoney) match = false;
          if (match && condition.minSan && finalStats.san < condition.minSan) match = false;
          if (match && condition.maxSan && finalStats.san > condition.maxSan) match = false;
          if (match && condition.minReputation && finalStats.reputation < condition.minReputation) match = false;
          if (match && condition.maxReputation && finalStats.reputation > condition.maxReputation) match = false;

          if (match) return rule.endingId;
      }

      // 无匹配：如果该线路有结局池，则随机一个该线路结局，避免跨线路/通用强制兜底
      if (line.endings && line.endings.length > 0) {
          const randomIndex = Math.floor(Math.random() * line.endings.length);
          return line.endings[randomIndex].endingId;
      }

      // 仍然无法匹配且无结局池时，再使用通用兜底
      return 'GAME_OVER_POOR';
  };

  const handleSwipe = async (direction: 'left' | 'right') => {
    // SFX REMOVED

    const choice = direction === 'left' ? currentScenario.leftChoice : currentScenario.rightChoice;
    const effects = choice.effects;

    if (direction === 'right') {
        rightSwipeStreak.current += 1;
    } else {
        rightSwipeStreak.current = 0;
    }

    // 1. Logic for History
    const updatedPlayedCards = new Set(playedCards);
    updatedPlayedCards.add(currentScenario.id);
    setPlayedCards(updatedPlayedCards);

    // 2. Update Flags
    const newFlags = { ...flags };
    if (effects.setFlag) {
        newFlags[effects.setFlag] = true;
        setFlags(newFlags);
    }

    // NEW: Switch StoryLine
    if (effects.startStoryLine) {
        setCurrentLineId(effects.startStoryLine);
        setStageRound(0);
        setStagePool([]);
        initStage(1, effects.startStoryLine);
        
        // Also apply stats if any (optional, but usually switching lines implies a reset or carryover)
        // Here we apply stats effects (like money cost to switch)
        const newStats = {
            money: stats.money + (effects.money || 0),
            san: stats.san + (effects.san || 0),
            hair: stats.hair + (effects.hair || 0),
            reputation: stats.reputation + (effects.reputation || 0),
        };
        setStats(newStats);
        
        return;
    }

    // 3. Stats
    const newStats = {
      money: stats.money + (effects.money || 0),
      san: stats.san + (effects.san || 0),
      hair: stats.hair + (effects.hair || 0),
      reputation: stats.reputation + (effects.reputation || 0),
    };
    setStats(newStats);

    if ((effects.san || 0) <= -10 || (effects.money || 0) <= -500) triggerShake();

    // 4. Determine Next ID
    let nextId = choice.nextCardId;

    // Check for Auto Endings (only positive ones like high money)
    const autoEnding = checkAutoEndings(newStats, currentScenario.id);
    
    if (autoEnding) {
        nextId = autoEnding;
    } else if (!nextId && !gameStatus.startsWith('GAME_OVER') && !gameStatus.startsWith('WIN_')) {
        // Pool Logic
        const nextRound = stageRound + 1;
        
        if (nextRound < stagePool.length) {
            // Next card in current stage
            nextId = stagePool[nextRound];
            setStageRound(nextRound);
        } else {
            // Stage Complete
            if (currentStageId < 4) {
                // Next Stage
                initStage(currentStageId + 1);
                return; // initStage handles setting the scenario
            } else {
                // All Stages Done -> Ending
                const endingId = determineEnding(newStats, newFlags);
                setGameStatus(endingId as GameStatus);
                return;
            }
        }
    }

    // 5. End Game Check / Render Next
    if (nextId) {
        // Handle BRANCH_ logic (resolve dynamic branches)
        if (nextId.startsWith('BRANCH_')) {
            const resolvedId = resolveBranch(nextId, newFlags, newStats);
            nextId = resolvedId;
        }
        
        if (nextId.startsWith('GAME_OVER') || nextId.startsWith('WIN_')) {
             setGameStatus(nextId as GameStatus);
             return;
        }

        // 6. Handle dynamic job assignment scenarios
        if (nextId === 'JOB_ASSIGN_ONLINE') {
            // 随机选择2个线上工作
            const shuffled = [...ONLINE_JOBS].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 2);
            setRandomOnlineJobs(selected);
            
            const line1 = STORY_LINES[selected[0].lineId];
            const line2 = STORY_LINES[selected[1].lineId];
            const name1 = line1 ? line1.name : selected[0].name;
            const name2 = line2 ? line2.name : selected[1].name;
            
            const dynamicScenario: Scenario = {
                id: 'JOB_ASSIGN_ONLINE',
                text: `你刷着招聘软件，刷到两个机会：${name1}和${name2}。\n\n你看着这两个选项，感觉自己的设计生涯要变成Ctrl+Z了。`,
                visualStyle: 'cyber',
                leftChoice: {
                    text: `接${selected[0].name}`,
                    nextCardId: '',
                    effects: {
                        money: selected[0].money,
                        san: selected[0].san || 0,
                        reputation: selected[0].reputation || 0,
                        startStoryLine: selected[0].lineId
                    }
                },
                rightChoice: {
                    text: `接${selected[1].name}`,
                    nextCardId: '',
                    effects: {
                        money: selected[1].money,
                        san: selected[1].san || 0,
                        reputation: selected[1].reputation || 0,
                        startStoryLine: selected[1].lineId
                    }
                }
            };
            setCurrentScenario(dynamicScenario);
            return;
        }
        
        if (nextId === 'JOB_ASSIGN_OFFLINE') {
            // 随机选择2个线下工作
            const shuffled = [...OFFLINE_JOBS].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 2);
            setRandomOfflineJobs(selected);
            
            const line1 = STORY_LINES[selected[0].lineId];
            const line2 = STORY_LINES[selected[1].lineId];
            const name1 = line1 ? line1.name : selected[0].name;
            const name2 = line2 ? line2.name : selected[1].name;
            
            const dynamicScenario: Scenario = {
                id: 'JOB_ASSIGN_OFFLINE',
                text: `你四处逛了逛，看到两个选择：${name1}和${name2}。\n\n你看着自己的细胳膊细腿，又看了看银行卡余额。\n\n这双手曾经只会按Ctrl+S，现在要决定按点新的什么。`,
                visualStyle: 'street',
                leftChoice: {
                    text: `去${selected[0].name}`,
                    nextCardId: '',
                    effects: {
                        money: selected[0].money,
                        san: selected[0].san || 0,
                        reputation: selected[0].reputation || 0,
                        startStoryLine: selected[0].lineId
                    }
                },
                rightChoice: {
                    text: `去${selected[1].name}`,
                    nextCardId: '',
                    effects: {
                        money: selected[1].money,
                        san: selected[1].san || 0,
                        reputation: selected[1].reputation || 0,
                        startStoryLine: selected[1].lineId
                    }
                }
            };
            setCurrentScenario(dynamicScenario);
            return;
        }

        // 7. Render Next
        if (ALL_SCENARIOS[nextId]) {
            setCurrentScenario(ALL_SCENARIOS[nextId]);
        } else {
            console.warn(`Scenario ${nextId} missing. Available scenarios:`, Object.keys(ALL_SCENARIOS).filter(k => k.includes(nextId) || nextId.includes(k)).slice(0, 10));
            // Fallback: try to find a similar scenario or use START
            if (ALL_SCENARIOS['START']) {
                setCurrentScenario(ALL_SCENARIOS['START']);
            }
        }
    }
  };

  const resetGame = () => {
    setStats(INITIAL_STATS);
    setFlags({});
    setPlayedCards(new Set(['START']));
    setCurrentScenario(ALL_SCENARIOS['START']);
    setGameStatus('START_SCREEN'); // Go back to start screen to allow "Start Game" to trigger initStage
    rightSwipeStreak.current = 0;
    
    // Reset Stage Vars
    setCurrentStageId(1);
    setStageRound(0);
    setStagePool([]);
  };

  const handleShare = () => {
    let title = "设计师转行模拟器";
    if (gameStatus.startsWith('WIN_') || gameStatus.startsWith('GAME_OVER_')) {
        title = `我打出了结局：${getEndingTitle(gameStatus)}`;
    }
    
    // Get current URL
    const url = window.location.href;
    
    const text = `${title}\n💰存款: ${stats.money} | 🧠SAN值: ${stats.san}\n💇🏻‍♂️发量: ${stats.hair} | ⭐声望: ${stats.reputation}\n快来试试你能活几天？ #设计师转行模拟器\n${url}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast("战绩 & 链接已复制！");
    });
  };

  return (
    <div className={`h-screen w-screen flex flex-col items-center bg-pixel-pattern relative overflow-hidden font-[DotGothic16]`}>
        
        {/* CRT Overlay */}
        <div className="absolute inset-0 pointer-events-none z-[100] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat"></div>

        {/* Glitch Overlay */}
        {stats.san < 30 && (
            <div className="absolute inset-0 pointer-events-none opacity-30 z-[60] mix-blend-hard-light" style={{ animation: 'noise 0.2s infinite' }}>
                <div className="w-full h-full bg-red-900"></div>
            </div>
        )}

        {/* Toast */}
        <AnimatePresence>
            {toastMessage && (
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 20 }}
                    exit={{ opacity: 0, y: -50 }}
                    className="fixed top-12 left-1/2 transform -translate-x-1/2 z-[120] bg-green-500 text-black px-6 py-3 font-bold border-4 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] flex items-center gap-2 font-[ZCOOL KuaiLe] text-lg whitespace-nowrap"
                >
                    <Check size={20} /> {toastMessage}
                </motion.div>
            )}
        </AnimatePresence>

        {gameStatus !== 'START_SCREEN' && <StatusBar stats={stats} />}
        
        {/* Controls */}
        <div className="absolute top-4 right-4 z-[110] flex gap-2">
            {gameStatus === 'PLAYING' && (
                <button onClick={resetGame} className="control-btn" title="重玩"><RotateCcw size={20} /></button>
            )}
            <button onClick={handleShare} className="control-btn" title="分享战绩"><Share2 size={20} /></button>
            <button onClick={toggleAudio} className="control-btn" title="音效">
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
        </div>

        <motion.div animate={controls} className="flex-1 w-full max-w-md flex items-center justify-center relative p-4 pb-12">
            <AnimatePresence mode={gameStatus === 'PLAYING' ? undefined : 'wait'}>
                {gameStatus === 'START_SCREEN' && (
                    <StartScreen onStart={startGame} key="start-screen" />
                )}

                {gameStatus === 'PLAYING' && (
                    <div className="relative w-[85%] max-w-[320px] aspect-[3/5] max-h-[75vh] md:w-full md:max-w-sm md:aspect-auto md:h-[680px] md:max-h-none" key="game-container">
                        {/* Stack Decor */}
                         <div className="absolute top-3 left-3 w-full h-full bg-gray-900 border-4 border-gray-700 z-0 rounded-xl transform rotate-2"></div>
                         <div className="absolute top-1 left-1 w-full h-full bg-gray-800 border-4 border-gray-600 z-0 rounded-xl transform -rotate-1"></div>
                         
                        <AnimatePresence>
                             <GameCard 
                                key={currentScenario.id}
                                scenario={currentScenario}
                                onSwipe={handleSwipe}
                                frontCard={true}
                            />
                        </AnimatePresence>
                    </div>
                )}

                {gameStatus !== 'PLAYING' && gameStatus !== 'START_SCREEN' && (
                    <GameOverScreen status={gameStatus} onRestart={resetGame} finalStats={stats} key="game-over" />
                )}
            </AnimatePresence>
        </motion.div>

        {/* Creator Footer */}
        <CreatorFooter showToast={showToast} />
        
        <style>{`
            .control-btn {
                background: rgba(0,0,0,0.5);
                padding: 8px;
                border-radius: 9999px;
                border: 2px solid rgba(255,255,255,0.5);
                color: white;
                transition: all 0.2s;
            }
            .control-btn:hover {
                background: white;
                color: black;
                border-color: black;
                transform: scale(1.1);
            }
        `}</style>
    </div>
  );
}

// 从所有线路中查找结局信息
const findEndingInfo = (endingId: GameStatus): { title: string; description: string; color: string } | null => {
    for (const line of Object.values(STORY_LINES)) {
        const ending = line.endings.find(e => e.endingId === endingId);
        if (ending) {
            return {
                title: ending.title || endingId,
                description: ending.description || '',
                color: ending.color || 'text-red-500'
            };
        }
    }
    return null;
};

const getEndingTitle = (status: GameStatus) => {
    // 优先从 storyLines 查找
    const endingInfo = findEndingInfo(status);
    if (endingInfo) return endingInfo.title;
    
    // 兜底：使用 switch
    switch(status) {
        case 'GAME_OVER_POOR': return "流浪汉";
        case 'GAME_OVER_CRAZY': return "抽象派大师";
        case 'GAME_OVER_BALD': return "遁入空门";
        case 'GAME_OVER_JAIL': return "铁窗泪";
        case 'GAME_OVER_BANNED': return "全网封杀";
        case 'WIN_DESIGN_GOD': return "设计教父";
        case 'WIN_INFLUENCER': return "带货一哥";
        case 'WIN_FARMER': return "赛博农夫";
        case 'WIN_FULL_TIME_SON': return "全职儿女";
        case 'WIN_CORPORATE_RAT': return "公司合伙人";
        case 'WIN_WHISTLEBLOWER': return "吹哨人";
        case 'WIN_DIGITAL_GHOST': return "数字幽灵";
        case 'WIN_NOIR_DETECTIVE': return "赛博侦探";
        case 'WIN_CITY_ARCHIVIST': return "城市记录者";
        case 'WIN_BANKSY': return "像素幽灵";
        case 'WIN_AGENCY_OWNER': return "设计公司老板";
        case 'WIN_CEO_HEIR': return "天选之子";
        case 'WIN_SUGAR_BABY': return "软饭硬吃";
        case 'WIN_CULT_LEADER': return "像素先知";
        case 'WIN_PET_WHISPERER': return "狗语者";

        // Corporate
        case 'WIN_REFORM_LEADER': return "改革先锋";
        case 'WIN_INDEPENDENT': return "独立设计师";
        case 'WIN_MENTOR': return "行业导师";
        case 'WIN_BURNOUT_RECOVERY': return "涅槃重生";
        case 'WIN_LEGEND': return "行业传说";

        // Crypto
        case 'WIN_CRYPTO_WHALE': return "加密巨鲸";
        case 'WIN_CRYPTO_NFT_KING': return "NFT之王";
        case 'WIN_CRYPTO_SCAMMER': return "割韭菜大师";
        case 'WIN_CRYPTO_WISDOM': return "大彻大悟";
        case 'GAME_OVER_CRYPTO_BANKRUPTCY': return "破产清算";
        case 'GAME_OVER_CRYPTO_JAIL': return "链上铁窗泪";

        // Delivery
        case 'WIN_DELIVERY_HERO': return "外卖英雄";
        case 'WIN_DELIVERY_KING': return "外卖之王";
        case 'WIN_DELIVERY_PHILOSOPHER': return "外卖哲学家";
        case 'WIN_DELIVERY_MEME': return "外卖梗神";
        case 'WIN_DELIVERY_RAIN_MASTER': return "雨神骑手";
        case 'WIN_DELIVERY_GHOST': return "幽灵骑士";
        case 'WIN_DELIVERY_CUSTOMER_WHISPERER': return "客户低语者";
        case 'GAME_OVER_DELIVERY_ACCIDENT': return "事故终局";

        // Home / NEET
        case 'WIN_NEET_KING': return "躺平教父";
        case 'WIN_ABSTRACT_MASTER': return "抽象大师";
        case 'WIN_NEET_CULT': return "躺平教主";
        case 'WIN_AI_FRIEND': return "AI之友";
        case 'WIN_PHILOSOPHER': return "躺平哲学家";
        case 'WIN_FAMILY_CARE': return "家庭和解";
        case 'GAME_OVER_BANKRUPTCY': return "破产终局";
        case 'GAME_OVER_ISOLATION': return "彻底孤立";

        // Micro drama
        case 'WIN_DRAMA_GOD': return "短剧教父";
        case 'WIN_DRAMA_RICH': return "隐形富豪";
        case 'WIN_DRAMA_MEME': return "鬼畜全明星";

        // MEGA_APP
        case 'WIN_OFFICIAL_STAFF': return "新晋螺丝钉";
        case 'WIN_FREEDOM': return "自由解脱";
        case 'WIN_TECH_EXPERT': return "技术大牛";

        // X Platform
        case 'WIN_X_PLATFORM_VIRAL_GOD': return "流量之王";
        case 'WIN_X_PLATFORM_NICHE_LEGEND': return "小众传奇";
        case 'WIN_X_PLATFORM_BURNOUT': return "燃尽退场";
        case 'WIN_X_PLATFORM_MEME_KING': return "表情包之王";

        // Metaphysics
        case 'WIN_META_MASTER': return "国师";
        case 'WIN_HERMIT': return "终南捷径";

        // Live
        case 'WIN_LIVE_STAR': return "顶流巨星";
        case 'WIN_LIVE_TYCOON': return "商业大亨";
        case 'WIN_LIVE_NORMAL': return "体面退场";
        case 'WIN_LIVE_BANNED': return "全网封禁";
        case 'WIN_LIVE_DEBT': return "负债累累";

        // Freelance
        case 'WIN_FREELANCE_LEGEND': return "行业传说";
        case 'WIN_STUDIO_LISTED': return "工作室上市";
        case 'WIN_DIGITAL_NOMAD_KING': return "游民之王";
        case 'WIN_RETURN_OFFER': return "大厂招安";
        case 'WIN_INDUSTRY_TOXIC': return "行业毒瘤";
        case 'WIN_ARTIST_SOUL': return "贫穷艺术家";
        case 'WIN_COMMUNITY_LEADER': return "社群领袖";
        case 'WIN_PASSIVE_INCOME': return "睡后收入";

        // Remote
        case 'WIN_NOMAD_KING': return "游牧之王";
        case 'WIN_SETTLER': return "定居者";
        case 'WIN_REMOTE_SUCCESS': return "远程成功";
        case 'WIN_HOME_RETURN': return "归乡";
        case 'WIN_DIGITAL_NOMAD': return "数字游民";
        case 'WIN_REMOTE_LEGEND': return "远程传说";
        case 'GAME_OVER_LONELY': return "孤独终局";
        case 'GAME_OVER_VISA': return "签证终局";

        // Stall
        case 'WIN_STALL_EMPIRE': return "肠王帝国";
        case 'WIN_STALL_LEGEND': return "街头传奇";
        case 'WIN_STALL_BURNOUT': return "燃尽离场";
        case 'WIN_STALL_MEME': return "淀粉肠梗王";

        // Security
        case 'WIN_SECURITY_EMPIRE': return "保安皇帝";
        case 'WIN_SECURITY_LEGEND': return "城市守护者";
        case 'WIN_SECURITY_KING': return "小区话事人";
        case 'WIN_SECURITY_PHILOSOPHER': return "哲学保安";
        case 'WIN_SECURITY_SUGAR_BABY': return "钢丝球";
        case 'WIN_SECURITY_NOIR_DETECTIVE': return "赛博侦探";
        case 'WIN_SECURITY_BURNOUT': return "燃尽终局";
        case 'WIN_SECURITY_MEME': return "保安梗王";

        // Cult
        case 'WIN_CULT_AI_SERVANT': return "AI仆人";
        case 'WIN_CULT_AI_WIFE': return "AI新娘";
        case 'WIN_CULT_WHISTLEBLOWER': return "反邪教英雄";
        case 'WIN_CULT_ANTI_CULT_EXPERT': return "反邪教专家";
        case 'WIN_CULT_NEW_CULT': return "新邪教教主";
        case 'WIN_CULT_ESCAPED': return "清醒者";
        case 'WIN_CULT_LIVE_STREAMER': return "直播教主";
        case 'WIN_CULT_NFT_GURU': return "NFT割韭菜王";
        case 'WIN_CULT_AI_CONTROLLED': return "AI傀儡";
        case 'GAME_OVER_CULT_ARRESTED': return "被捕";
        case 'GAME_OVER_CULT_BRAINWASHED': return "彻底洗脑";
        case 'GAME_OVER_CULT_AI_TAKEOVER': return "AI接管";

        // Gym
        case 'WIN_GYM_BODYBUILDER': return "健美冠军";
        case 'WIN_GYM_CULT_LEADER': return "肌肉教主";
        case 'WIN_GYM_PHILOSOPHER': return "肌肉哲学家";
        case 'WIN_GYM_SEX_SYMBOL': return "性符号";
        case 'WIN_GYM_NATURAL_KING': return "自然健身王";
        case 'WIN_GYM_MONEY_KING': return "赚钱机器";
        case 'WIN_GYM_TRUE_COACH': return "真正教练";
        case 'WIN_GYM_ABSTRACT_KING': return "抽象之王";
        case 'GAME_OVER_GYM_STEROID': return "药物终局";

        default: return status; // 兜底显示结局 ID，避免“未知道路”
    }
}

const CreatorFooter: React.FC<{showToast: (msg: string) => void}> = ({ showToast }) => {
    const [popped, setPopped] = useState(false);

    const handleClick = () => {
        setPopped(true);
        showToast("欢迎搜索关注“贝塞尔砍刀”");
        setTimeout(() => setPopped(false), 1000);
    };

    return (
        <div className="absolute bottom-4 left-0 w-full flex justify-center items-center gap-2 z-[90] transition-all hover:scale-105 cursor-pointer pb-safe" onClick={handleClick}>
            <div className="relative">
                <div className="w-8 h-8 bg-black rounded-md border-2 border-white flex items-center justify-center p-1 shadow-md">
                    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                        <path d="M7 17L3 21" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M19 3L21 5L12 18H8V14L19 3Z" fill="white" stroke="white" strokeWidth="1" strokeLinejoin="round"/>
                        <circle cx="8" cy="18" r="1.5" fill="#EF4444" />
                    </svg>
                </div>
                {/* Heart Pop Animation */}
                <AnimatePresence>
                    {popped && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0, y: 0 }}
                            animate={{ opacity: 1, scale: 1.5, y: -30 }}
                            exit={{ opacity: 0 }}
                            className="absolute -top-4 left-0 right-0 mx-auto text-red-500 pointer-events-none"
                        >
                            <Heart fill="currentColor" size={24} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            <div className="flex flex-col items-start">
                <span className="text-sm text-white font-bold font-[ZCOOL KuaiLe] tracking-widest text-shadow-md">
                    制作者：贝塞尔砍刀
                </span>
                <span className="text-[10px] text-gray-400 font-mono scale-90 origin-left">
                    CLICK TO FOLLOW
                </span>
            </div>
        </div>
    );
};

// ... StartScreen and GameOverScreen components ...
// (Kept essentially same logic, just ensuring no extra SFX calls are passed down if not needed)

const StartScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
    const floatingTexts = [
        "五彩斑斓的黑", "再大一点", "LOGO放右边", "不要用PS做", 
        "Final_v2.psd", "Final_final.psd", "Final_absolute_final.psd", "死机了没保存",
        "打回重做", "感觉不对", "没预算", "帮忙P个图", 
        "要大气", "高端", "上档次", "字体太小", "换个颜色",
        "Crtl+Z", "404 Not Found", "内存不足"
    ];

    return (
        <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
             className="w-full h-full flex flex-col items-center justify-center text-center z-50 relative overflow-hidden"
        >
             {/* Chaos Background */}
             {floatingTexts.map((text, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: Math.random() * 300 - 150, 
                        y: Math.random() * 500 - 250, 
                        opacity: 0,
                        scale: 0.5
                    }}
                    animate={{ 
                        y: [null, (Math.random() - 0.5) * 200], 
                        x: [null, (Math.random() - 0.5) * 200],
                        opacity: [0, 0.4, 0],
                        rotate: [0, Math.random() * 45 - 22.5],
                        scale: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                        duration: 3 + Math.random() * 4, 
                        repeat: Infinity, 
                        delay: Math.random() * 2,
                        ease: "easeInOut"
                    }}
                    className="absolute font-black text-gray-500/30 pointer-events-none whitespace-nowrap z-0 select-none font-[ZCOOL KuaiLe]"
                    style={{ 
                        fontSize: 14 + Math.random() * 24,
                        textShadow: '1px 1px 0 #000'
                    }}
                >
                    {text}
                </motion.div>
            ))}

            <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="mb-8 relative group cursor-default z-10"
            >
                <div className="relative">
                    <motion.h1 
                        animate={{ 
                            x: [0, -2, 2, -1, 1, 0], 
                            color: ["#FACC15", "#EF4444", "#3B82F6", "#FACC15"] 
                        }}
                        transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                        className="text-6xl md:text-7xl font-black font-[ZCOOL KuaiLe] text-yellow-400 drop-shadow-[6px_6px_0_#000] leading-snug"
                    >
                        设计尸<br/><span className="text-white">转行</span>模拟器
                    </motion.h1>
                    
                    <div className="absolute inset-0 text-6xl md:text-7xl font-black font-[ZCOOL KuaiLe] text-red-500 opacity-70 translate-x-[4px] translate-y-[4px] -z-10 animate-pulse mix-blend-multiply">
                         设计尸<br/><span className="text-white">转行</span>模拟器
                    </div>
                </div>

                <motion.div 
                    animate={{ rotate: [0, -2, 2, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -right-4 -bottom-4 bg-red-600 text-white font-bold px-3 py-1 text-sm transform rotate-12 border-2 border-white shadow-[4px_4px_0_#000] z-20"
                >
                    禁止内卷!!
                </motion.div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="relative z-20 w-full flex flex-col items-center"
            >
                <div className="bg-black/80 backdrop-blur-sm p-4 border-2 border-gray-500 mb-8 w-64 shadow-[8px_8px_0_rgba(0,0,0,0.5)] transform -rotate-1">
                    <p className="text-green-400 font-mono text-xs mb-1 text-left">&gt; SYSTEM_CHECK...</p>
                    <p className="text-green-400 font-mono text-xs mb-1 text-left">&gt; SANITY: LOW</p>
                    <p className="text-green-400 font-mono text-xs mb-1 text-left">&gt; HAIR: CRITICAL</p>
                    <p className="text-red-500 font-black font-[DotGothic16] text-sm blink text-left mt-2 animate-pulse">
                        ⚠️ WARNING: 甲方 APPROACHING
                    </p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="group relative bg-indigo-600 text-white font-[ZCOOL KuaiLe] text-3xl px-10 py-5 border-4 border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-indigo-500 hover:shadow-[10px_10px_0px_0px_rgba(255,0,255,0.5)] transition-all overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-3">
                         <Play fill="currentColor" size={28} /> 
                         <span>提桶跑路</span>
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
                </motion.button>
            </motion.div>
            
            <div className="mt-12 text-[10px] text-gray-500 font-mono z-10 bg-black/20 p-1 rounded">
                <p>v1.0.0 | POWERED BY CAFFEINE & TEARS</p>
            </div>
        </motion.div>
    );
};

const GameOverScreen: React.FC<{ status: GameStatus, onRestart: () => void, finalStats: Stats }> = ({ status, onRestart, finalStats }) => {
    // 从 storyLines 统一获取结局信息
    const endingInfo = findEndingInfo(status);
    const title = endingInfo ? endingInfo.title : getEndingTitle(status);
    const desc = endingInfo ? endingInfo.description : ENDING_COMMENTS.default[Math.floor(Math.random() * ENDING_COMMENTS.default.length)];
    const color = endingInfo ? endingInfo.color : "text-red-500";
    
    // 动态评论逻辑保持不变
    const dynamicCommentary = useMemo(() => {
        const pool = [];
        const { money, san, hair, reputation } = finalStats;

        if (money < 0) pool.push(...ENDING_COMMENTS.money_low);
        if (money > 50000) pool.push(...ENDING_COMMENTS.money_high);
        if (san < 20) pool.push(...ENDING_COMMENTS.san_low);
        if (san > 80) pool.push(...ENDING_COMMENTS.san_high);
        if (hair < 20) pool.push(...ENDING_COMMENTS.hair_low);
        if (reputation < -20) pool.push(...ENDING_COMMENTS.reputation_low);
        if (reputation > 80) pool.push(...ENDING_COMMENTS.reputation_high);

        if (money > 50000 && hair < 20) pool.push(...ENDING_COMMENTS.mixed_rich_bald);
        if (money < 1000 && reputation > 50) pool.push(...ENDING_COMMENTS.mixed_poor_famous);
        if (money > 50000 && san < 20) pool.push(...ENDING_COMMENTS.mixed_crazy_rich);

        if (pool.length < 3) {
            pool.push(...ENDING_COMMENTS.default);
        }

        const shuffled = pool.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 2).join(" ");
    }, [finalStats]);

    return (
        <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-900 p-8 border-4 border-white text-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-sm z-50 overflow-y-auto max-h-[80vh] flex flex-col items-center"
        >
            <h1 className={`text-2xl font-bold mb-4 font-[ZCOOL KuaiLe] ${color} uppercase`}>{title}</h1>
            <p className="text-gray-300 mb-6 font-[DotGothic16] leading-6">{desc}</p>
            {/* Custom Suffix Section */}
            <div className="text-yellow-500 mb-4 font-mono text-xs border-t border-dashed border-gray-600 pt-4 w-full">
                <p className="opacity-70 mb-1 text-[10px] text-left">&gt;&gt; LIFE_REPORT.LOG</p>
                <p className="leading-relaxed text-justify">{dynamicCommentary}</p>
            </div>
            
            {/* Final Stats Grid */}
            <div className="grid grid-cols-2 gap-2 w-full mb-8 font-mono text-sm">
                <div className="bg-black/50 p-2 border border-gray-600 flex justify-between">
                    <span className="text-yellow-400">💰 存款</span>
                    <span className="text-white">{finalStats.money}</span>
                </div>
                <div className="bg-black/50 p-2 border border-gray-600 flex justify-between">
                    <span className="text-purple-400">🧠 SAN</span>
                    <span className="text-white">{finalStats.san}</span>
                </div>
                <div className="bg-black/50 p-2 border border-gray-600 flex justify-between">
                    <span className="text-blue-400">💇🏻‍♂️ 发量</span>
                    <span className="text-white">{finalStats.hair}</span>
                </div>
                <div className="bg-black/50 p-2 border border-gray-600 flex justify-between">
                    <span className="text-pink-400">⭐ 声望</span>
                    <span className="text-white">{finalStats.reputation}</span>
                </div>
            </div>

            <button 
                onClick={onRestart}
                className="bg-white text-black font-bold py-3 px-8 border-4 border-gray-400 hover:bg-gray-200 hover:border-white transition active:translate-y-1 font-[ZCOOL KuaiLe]"
            >
                重新投胎
            </button>
        </motion.div>
    )
}
