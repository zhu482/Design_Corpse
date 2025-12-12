import React, { useEffect, useState, useRef } from 'react';
import { Stats } from '../types';
import { AnimatePresence, motion } from 'framer-motion';
import { Coins, Brain, User, Star } from 'lucide-react';

interface StatusBarProps {
  stats: Stats;
}

interface Floating {
  id: number;
  val: number;
  key: keyof Stats;
}

const StatItem = ({ 
  icon: Icon, 
  value, 
  label, 
  statKey,
  color
}: { 
  icon: any, 
  value: number, 
  label: string, 
  statKey: keyof Stats,
  color: string
}) => {
  const [diffs, setDiffs] = useState<Floating[]>([]);
  const prevValue = useRef(value);

  useEffect(() => {
    const diff = value - prevValue.current;
    if (diff !== 0) {
      const newFloating = { id: Date.now(), val: diff, key: statKey };
      setDiffs(prev => [...prev, newFloating]);
      setTimeout(() => setDiffs(prev => prev.filter(item => item.id !== newFloating.id)), 1500);
    }
    prevValue.current = value;
  }, [value, statKey]);

  return (
    <div className="flex flex-col items-center w-1/4 relative p-1">
      {/* Icon Circle */}
      <div className={`w-8 h-8 rounded-none border-2 border-black flex items-center justify-center mb-1 ${color} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
        <Icon size={16} strokeWidth={2} className="text-black" />
      </div>
      
      {/* Label */}
      <div className="text-[10px] font-bold text-gray-400 mb-1 pixel-font tracking-widest">{label}</div>
      
      {/* Value Bar (Retro Style) */}
      <div className="h-3 w-full bg-gray-900 border-2 border-gray-600 relative">
        <motion.div 
          className={`h-full ${value < 20 ? 'bg-red-600' : 'bg-gray-200'}`}
          initial={{ width: `${prevValue.current}%` }}
          animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          transition={{ type: "spring", bounce: 0, duration: 0.5 }}
        />
        {/* Scanlines on bar */}
        <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAABZJREFUeNpi2r9//38gYGAEESAAEGAAasgJOgzOKCoAAAAASUVORK5CYII=')] opacity-30"></div>
      </div>
      
      <div className="text-xs font-bold mt-1 text-white font-[DotGothic16]">{value}</div>

      <AnimatePresence>
        {diffs.map((d) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 1, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, y: -20, scale: 1.5 }}
            className={`absolute -top-4 z-50 font-black text-lg stroke-black text-outline ${d.val > 0 ? 'text-green-400' : 'text-red-500'}`}
            style={{ textShadow: '2px 2px 0px #000' }}
          >
            {d.val > 0 ? '+' : ''}{d.val}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const StatusBar: React.FC<StatusBarProps> = ({ stats }) => {
  return (
    <div className="w-full max-w-md bg-[#111] border-b-4 border-black p-3 flex justify-between z-50 shadow-lg select-none">
      <StatItem icon={Coins} value={stats.money} label="存款" statKey="money" color="bg-yellow-400" />
      <StatItem icon={Brain} value={stats.san} label="理智" statKey="san" color="bg-purple-400" />
      <StatItem icon={User} value={stats.hair} label="发量" statKey="hair" color="bg-blue-400" />
      <StatItem icon={Star} value={stats.reputation} label="声望" statKey="reputation" color="bg-pink-400" />
    </div>
  );
};