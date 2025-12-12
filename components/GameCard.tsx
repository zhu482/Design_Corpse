
import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Scenario } from '../types';

interface GameCardProps {
  scenario: Scenario;
  onSwipe: (direction: 'left' | 'right') => void;
  frontCard: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ scenario, onSwipe, frontCard }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isRainbow, setIsRainbow] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const exitX = useRef(0); // Stores the intended exit direction to prevent "wrong way" flying

  // Circular Gesture Tracking
  const totalRotation = useRef(0);
  const lastAngle = useRef<number | null>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // --- Physics & Juice ---
  
  // 1. Rotation (Planar spin) - Mobile: 12度 max (with 2度 damping at 10度), Desktop: 30度 max (with 2度 damping at 28度)
  const maxRotation = isMobile ? 12 : 30;
  // Mobile: 10度对应 x ≈ 44 (预留2度阻尼感), Desktop: 28度对应 x ≈ 124 (预留2度阻尼感)
  const maxDragX = isMobile ? 44 : 124;
  const rotateZ = useTransform(x, [-200, 200], [-maxRotation, maxRotation], {
    clamp: true
  }); 
  
  // 2. Scale & Lift - Simulate picking up the card (3D feel)
  // When dragging far, it shrinks slightly to indicate distance/tension
  const scale = useTransform(
    [x, y], 
    ([latestX, latestY]: any) => {
        if (latestX === undefined || latestY === undefined) return 1;
        const distance = Math.sqrt(latestX**2 + latestY**2);
        // Subtle shrink at edges, 1.05 boost on hover (handled by whileTap)
        return 1 - Math.min(distance / 1500, 0.05); 
    }
  );

  // 3. Stamp Opacity - Visual feedback (5度以上完全显示)
  const opacityLeft = useTransform(x, [0, -25], [0, 1]); 
  const opacityRight = useTransform(x, [0, 25], [0, 1]);
  
  // 4. Dynamic Background/Border
  const bg = useTransform(x, [-150, 0, 150], ["#7f1d1d", "#1f2937", "#14532d"]);
  const border = useTransform(x, [-150, 0, 150], ["#ef4444", "#000000", "#22c55e"]);

  const handleDrag = (_: any, info: PanInfo) => {
    // --- Easter Egg: Circular Spin Detection ---
    // Calculate the angle of the drag vector relative to the start point
    // This allows the user to "spin" the card around the center of the screen
    const currentAngle = Math.atan2(info.offset.y, info.offset.x) * (180 / Math.PI);
    
    if (lastAngle.current !== null) {
        let delta = currentAngle - lastAngle.current;
        // Fix angle wrap-around (e.g. going from 179 to -179 should be a small delta, not huge)
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        
        totalRotation.current += delta;
        
        // Trigger condition: 5 Full Rotations (5 * 360 = 1800 degrees)
        // User can keep dragging the flashing card without reset
        if (Math.abs(totalRotation.current) > 1800 && !isRainbow) {
            setIsRainbow(true);
        }
    }
    lastAngle.current = currentAngle;
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    // Reset gesture tracking
    totalRotation.current = 0;
    lastAngle.current = null;
    
    const threshold = 80; // Reduced for mobile sensitivity
    
    if (info.offset.x > threshold) {
      exitX.current = 1000; // Explicitly set exit target to Right
      onSwipe('right');
    } else if (info.offset.x < -threshold) {
      exitX.current = -1000; // Explicitly set exit target to Left
      onSwipe('left');
    } else {
        // If released in the middle, the card snaps back (via dragSnapToOrigin)
        // We do NOT reset isRainbow here, allowing the user to play with the glowing card
    }
  };

  if (!frontCard) return null;

  return (
    <motion.div
      style={{ 
          x, 
          y, 
          rotate: rotateZ, 
          scale, 
          backgroundColor: bg, 
          borderColor: border 
      }}
      drag
      dragConstraints={{ left: -maxDragX, right: maxDragX, top: 0, bottom: 0 }}
      dragElastic={0.2} // 强烈阻尼感（手机端和桌面端都有）
      dragSnapToOrigin // Snaps back if not thrown
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }} // Snappy elastic return
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 1.05, cursor: "grabbing" }} // "Pop" up when grabbed
      className={`absolute top-0 w-full h-full border-[6px] bg-gray-800 flex flex-col cursor-grab active:cursor-grabbing shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.7)] rounded-xl overflow-hidden z-20 origin-bottom transform-gpu ${isRainbow ? 'rainbow-mode' : ''}`}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ 
        x: exitX.current !== 0 ? exitX.current : 0, // Use the captured exit direction
        opacity: 0, 
        rotate: exitX.current > 0 ? 45 : -45, // Rotate towards the throw direction
        transition: { duration: 0.2, ease: "easeIn" } // Fast, satisfying exit
      }}
    >
        {/* Rainbow Overlay Effect */}
        {isRainbow && (
            <div className="absolute inset-0 z-50 pointer-events-none mix-blend-color-dodge opacity-50 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 animate-pulse"></div>
        )}

        {/* CRT Scanline Overlay */}
        <div className="absolute inset-0 bg-[url('https://media.istockphoto.com/id/175425624/photo/abstract-motion-blur-city-lights.jpg?s=612x612&w=0&k=20&c=6aGZ1D1G9kYy3e7y_i6L-2_o_3_3_3_3')] opacity-5 pointer-events-none mix-blend-overlay z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-black/20 pointer-events-none z-10"></div>

      {/* Header Bar */}
      <div className="bg-black/80 backdrop-blur text-white px-4 py-3 flex justify-between items-center border-b-4 border-black/50 z-20 shrink-0">
        <span className="font-[DotGothic16] text-sm text-yellow-400 tracking-wider">NO. {scenario.id.split('_')[1] || '001'}</span>
        <div className="flex gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full border border-black/50"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full border border-black/50"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full border border-black/50"></div>
        </div>
      </div>

      {/* Image Area - Responsive Height */}
      <div className="h-[45%] w-full relative bg-[#111] flex items-center justify-center overflow-hidden border-b-4 border-black group shrink-0">
         <PixelPlaceholder type={scenario.visualStyle} id={scenario.id} />

        {/* STAMP - Right Swipe (Choice appears on Left - Top Area) */}
        <motion.div style={{ opacity: opacityRight }} className="absolute top-[20%] left-1/2 -translate-x-1/2 z-30 pointer-events-none origin-center w-auto">
             <div className="border-[3px] md:border-[4px] border-green-500 text-green-500 px-4 py-2 md:px-6 md:py-3 font-black text-lg md:text-xl shadow-[0px_0px_20px_rgba(34,197,94,0.6)] font-[ZCOOL KuaiLe] text-center bg-black/80 backdrop-blur-sm rounded-lg uppercase tracking-normal leading-tight stamp-animation whitespace-nowrap inline-block">
                {scenario.rightChoice.text}
             </div>
        </motion.div>

        {/* STAMP - Left Swipe (Choice appears on Right - Top Area) */}
        <motion.div style={{ opacity: opacityLeft }} className="absolute top-[20%] left-1/2 -translate-x-1/2 z-30 pointer-events-none origin-center w-auto">
             <div className="border-[3px] md:border-[4px] border-red-500 text-red-500 px-4 py-2 md:px-6 md:py-3 font-black text-lg md:text-xl shadow-[0px_0px_20px_rgba(239,68,68,0.6)] font-[ZCOOL KuaiLe] text-center bg-black/80 backdrop-blur-sm rounded-lg uppercase tracking-normal leading-tight stamp-animation whitespace-nowrap inline-block">
                {scenario.leftChoice.text}
             </div>
        </motion.div>
      </div>

      {/* Text Area */}
      <div className="flex-1 px-5 py-3 pb-3 flex flex-col justify-between bg-gray-900/95 text-gray-100 relative z-20 min-h-0">
        <div className="bg-transparent h-full relative overflow-y-auto custom-scrollbar">
            <p className="text-lg md:text-xl leading-relaxed tracking-wide font-medium font-[ZCOOL KuaiLe] drop-shadow-md">
            {scenario.text}
            </p>
        </div>
        
        <div className="mt-1 mb-0.5 flex justify-center items-center gap-8 text-xs text-gray-500 font-mono uppercase font-bold tracking-widest opacity-60 shrink-0">
             <span className="flex items-center gap-1"><span className="text-red-500 text-lg">←</span> REJECT</span>
             <span className="flex items-center gap-1">ACCEPT <span className="text-green-500 text-lg">→</span></span>
        </div>
      </div>
      
      {/* Rainbow Mode CSS */}
      <style>{`
        .rainbow-mode {
            animation: rainbow-glow 0.5s linear infinite, shake-wild 0.2s linear infinite;
            border-color: #fff !important;
            box-shadow: 0 0 30px rgba(255,255,255,0.8);
        }
        @keyframes rainbow-glow {
            0% { filter: hue-rotate(0deg) contrast(1.2) brightness(1.2); }
            100% { filter: hue-rotate(360deg) contrast(1.2) brightness(1.2); }
        }
        @keyframes shake-wild {
            0% { transform: translate(1px, 1px) rotate(0deg); }
            50% { transform: translate(-1px, -2px) rotate(-1deg); }
            100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
      `}</style>
    </motion.div>
  );
};

const PixelPlaceholder = ({ id, type }: { id: string, type?: string }) => {
    let bgColor = "bg-gray-800";
    let icon = "👾";
    let pattern = "";
    
    switch (type) {
        case 'corporate':
            bgColor = "bg-blue-950";
            icon = "🏢";
            pattern = "linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.05) 50%)";
            break;
        case 'security':
            bgColor = "bg-slate-800";
            icon = "👮‍♂️";
            pattern = "radial-gradient(circle, transparent 20%, rgba(0,0,0,0.4) 20%, rgba(0,0,0,0.4) 80%, transparent 80%, transparent)";
            break;
        case 'vendor':
            bgColor = "bg-orange-900";
            icon = "🍜";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,0,0.1) 10px, rgba(255,255,0,0.1) 20px)";
            break;
        case 'delivery':
            bgColor = "bg-yellow-800";
            icon = "🛵";
            pattern = "linear-gradient(135deg, #000000 25%, transparent 25%) -50px 0, linear-gradient(225deg, #000000 25%, transparent 25%) -50px 0, linear-gradient(315deg, #000000 25%, transparent 25%), linear-gradient(45deg, #000000 25%, transparent 25%)";
            break;
        case 'event':
            bgColor = "bg-purple-950";
            icon = "🎁";
            pattern = "conic-gradient(from 0deg, transparent 0deg 30deg, rgba(255,255,255,0.1) 30deg 60deg)";
            break;
        case 'street':
            bgColor = "bg-gray-700";
            icon = "📄";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 49px, #fff 50px, #fff 60px)";
            break;
        case 'cyber':
            bgColor = "bg-indigo-950";
            icon = "💻";
            pattern = "repeating-linear-gradient(90deg, rgba(0,255,255,0.1) 0px, rgba(0,255,255,0.1) 1px, transparent 1px, transparent 20px)";
            break;
        case 'minimal':
            bgColor = "bg-gray-800";
            icon = "👥";
            pattern = "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)";
            break;
        case 'home':
            bgColor = "bg-emerald-950";
            icon = "🏠";
            pattern = "radial-gradient(#ffffff33 1px, transparent 1px)";
            break;
        case 'love':
            bgColor = "bg-pink-950";
            icon = "💌";
            pattern = "radial-gradient(circle, rgba(255,0,0,0.2) 20%, transparent 20%)";
            break;
        case 'soap':
            bgColor = "bg-rose-900";
            icon = "🎭";
            pattern = "repeating-linear-gradient(45deg, #ff0055 0px, #ff0055 10px, transparent 10px, transparent 20px)";
            break;
        case 'rich':
            bgColor = "bg-amber-700";
            icon = "💎";
            pattern = "radial-gradient(circle, #fff 2px, transparent 2.5px)";
            break;
        case 'hospital':
            bgColor = "bg-slate-900";
            icon = "🏥";
            pattern = "linear-gradient(45deg, #ff0000 12.5%, transparent 12.5%, transparent 50%, #ff0000 50%, #ff0000 62.5%, transparent 62.5%, transparent 100%)";
            break;
        case 'freelance':
            bgColor = "bg-indigo-950";
            icon = "💻";
            pattern = "linear-gradient(0deg, #333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)";
            break;
        case 'livestream':
            bgColor = "bg-fuchsia-950";
            icon = "📹";
            pattern = "repeating-radial-gradient(circle at 0 0, transparent 0, #1a1a1a 10px), repeating-linear-gradient(#ff00ff55, #ff00ff55)";
            break;
        case 'farm':
            bgColor = "bg-green-900";
            icon = "🌱";
            pattern = "linear-gradient(45deg, #3e2723 25%, transparent 25%, transparent 75%, #3e2723 75%, #3e2723), linear-gradient(45deg, #3e2723 25%, transparent 25%, transparent 75%, #3e2723 75%, #3e2723)";
            break;
        case 'ai_lab':
            bgColor = "bg-cyan-950";
            icon = "🤖";
            pattern = "linear-gradient(0deg, rgba(0,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)";
            break;
        case 'temple':
            bgColor = "bg-yellow-900";
            icon = "📿";
            pattern = "radial-gradient(circle, #ffd70033 10%, transparent 10.5%)";
            break;
        case 'chaos':
            bgColor = "bg-red-950";
            icon = "🌀";
            pattern = "repeating-linear-gradient(45deg, #000 0, #000 10px, #f00 10px, #f00 20px)";
            break;
        // NEW STYLES
        case 'crypto':
            bgColor = "bg-violet-950";
            icon = "🚀";
            pattern = "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 20px), repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 20px)";
            break;
        case 'pet':
            bgColor = "bg-orange-800";
            icon = "🐾";
            pattern = "radial-gradient(circle, rgba(255,255,255,0.2) 10%, transparent 10%)"; // Dots like paw prints
            break;
        case 'cult':
            bgColor = "bg-red-950";
            icon = "👁️";
            pattern = "conic-gradient(from 180deg at 50% 50%, #000000 0deg, #330000 120deg, #000000 240deg, #000000 360deg)";
            break;
        case 'abstract':
            bgColor = "bg-black";
            icon = "📐";
            pattern = "repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)";
            break;
        case 'noir':
            bgColor = "bg-gray-950";
            icon = "🕵️";
            pattern = "linear-gradient(to right, #000 50%, #333 50%)"; // Jail bars or blinds shadow
            break;
        case 'food':
            bgColor = "bg-orange-950";
            icon = "🍽️";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,165,0,0.1) 10px, rgba(255,165,0,0.1) 20px)";
            break;
        case 'rain':
            bgColor = "bg-slate-700";
            icon = "🌧️";
            pattern = "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)";
            break;
        case 'chart':
            bgColor = "bg-green-950";
            icon = "📊";
            pattern = "linear-gradient(0deg, rgba(0,255,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,0,0.1) 1px, transparent 1px)";
            break;
        case 'money':
            bgColor = "bg-yellow-900";
            icon = "💰";
            pattern = "radial-gradient(circle, rgba(255,215,0,0.2) 2px, transparent 2px)";
            break;
        case 'interview':
            bgColor = "bg-blue-900";
            icon = "🎤";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255,255,255,0.05) 5px, rgba(255,255,255,0.05) 10px)";
            break;
        case 'shop':
            bgColor = "bg-pink-900";
            icon = "🛍️";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,192,203,0.1) 20px, rgba(255,192,203,0.1) 40px)";
            break;
        case 'nature':
            bgColor = "bg-green-800";
            icon = "🌲";
            pattern = "radial-gradient(circle, rgba(34,139,34,0.2) 1px, transparent 1px)";
            break;
        case 'book':
            bgColor = "bg-amber-950";
            icon = "📚";
            pattern = "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.05) 8px, rgba(255,255,255,0.05) 16px)";
            break;
        case 'sleep':
            bgColor = "bg-indigo-950";
            icon = "😴";
            pattern = "radial-gradient(circle, rgba(75,0,130,0.3) 10%, transparent 10.5%)";
            break;
        case 'school':
            bgColor = "bg-blue-800";
            icon = "🎓";
            pattern = "linear-gradient(0deg, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)";
            break;
        case 'sunset':
            bgColor = "bg-orange-800";
            icon = "🌅";
            pattern = "linear-gradient(to bottom, rgba(255,140,0,0.3), transparent)";
            break;
        case 'cinema':
            bgColor = "bg-purple-900";
            icon = "🎬";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(255,255,255,0.1) 30px, rgba(255,255,255,0.1) 60px)";
            break;
        case 'tech':
            bgColor = "bg-cyan-900";
            icon = "💾";
            pattern = "repeating-linear-gradient(90deg, rgba(0,255,255,0.1) 0px, rgba(0,255,255,0.1) 1px, transparent 1px, transparent 20px)";
            break;
        case 'antique':
            bgColor = "bg-amber-900";
            icon = "🏺";
            pattern = "radial-gradient(circle, rgba(184,134,11,0.3) 1px, transparent 1px)";
            break;
        case 'mobile':
            bgColor = "bg-slate-800";
            icon = "📱";
            pattern = "linear-gradient(0deg, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)";
            break;
        case 'water':
            bgColor = "bg-blue-700";
            icon = "💧";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,191,255,0.2) 10px, rgba(0,191,255,0.2) 20px)";
            break;
        case 'beauty':
            bgColor = "bg-pink-800";
            icon = "💄";
            pattern = "radial-gradient(circle, rgba(255,20,147,0.2) 2px, transparent 2px)";
            break;
        case 'star':
            bgColor = "bg-yellow-950";
            icon = "⭐";
            pattern = "radial-gradient(circle, rgba(255,255,0,0.3) 1px, transparent 1px)";
            break;
        case 'city':
            bgColor = "bg-gray-600";
            icon = "🏙️";
            pattern = "repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 40px)";
            break;
        case 'art':
            bgColor = "bg-purple-800";
            icon = "🎨";
            pattern = "repeating-linear-gradient(45deg, rgba(138,43,226,0.2) 0px, rgba(138,43,226,0.2) 10px, transparent 10px, transparent 20px)";
            break;
        case 'gym':
            bgColor = "bg-red-900";
            icon = "💪";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(255,0,0,0.1) 15px, rgba(255,0,0,0.1) 30px)";
            break;
        case 'award':
            bgColor = "bg-yellow-800";
            icon = "🏆";
            pattern = "radial-gradient(circle, rgba(255,215,0,0.3) 2px, transparent 2px)";
            break;
        case 'beach':
            bgColor = "bg-cyan-800";
            icon = "🏖️";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 40px)";
            break;
        case 'bill':
            bgColor = "bg-red-800";
            icon = "🧾";
            pattern = "repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)";
            break;
        case 'cafe':
            bgColor = "bg-amber-800";
            icon = "☕";
            pattern = "radial-gradient(circle, rgba(139,69,19,0.2) 1px, transparent 1px)";
            break;
        case 'camera':
            bgColor = "bg-black";
            icon = "📷";
            pattern = "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 5px, transparent 5px, transparent 10px)";
            break;
        case 'contract':
            bgColor = "bg-slate-700";
            icon = "📄";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.05) 8px, rgba(255,255,255,0.05) 16px)";
            break;
        case 'dark':
            bgColor = "bg-black";
            icon = "🌑";
            pattern = "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)";
            break;
        case 'fire':
            bgColor = "bg-red-950";
            icon = "🔥";
            pattern = "repeating-linear-gradient(45deg, rgba(255,69,0,0.3) 0px, rgba(255,69,0,0.3) 10px, transparent 10px, transparent 20px)";
            break;
        case 'glitch':
            bgColor = "bg-purple-950";
            icon = "💫";
            pattern = "repeating-linear-gradient(90deg, rgba(255,0,255,0.1) 0px, rgba(0,255,255,0.1) 1px, transparent 1px, transparent 20px)";
            break;
        case 'handshake':
            bgColor = "bg-blue-800";
            icon = "🤝";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)";
            break;
        case 'law':
            bgColor = "bg-slate-900";
            icon = "⚖️";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(255,255,255,0.05) 15px, rgba(255,255,255,0.05) 30px)";
            break;
        case 'lecture':
            bgColor = "bg-indigo-900";
            icon = "📝";
            pattern = "repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)";
            break;
        case 'light':
            bgColor = "bg-yellow-700";
            icon = "💡";
            pattern = "radial-gradient(circle, rgba(255,255,0,0.4) 10%, transparent 10.5%)";
            break;
        case 'mic':
            bgColor = "bg-fuchsia-900";
            icon = "🎙️";
            pattern = "repeating-radial-gradient(circle at 0 0, transparent 0, rgba(255,0,255,0.1) 10px)";
            break;
        case 'mirror':
            bgColor = "bg-gray-700";
            icon = "🪞";
            pattern = "linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.1) 50%)";
            break;
        case 'movie':
            bgColor = "bg-purple-950";
            icon = "🎞️";
            pattern = "repeating-linear-gradient(0deg, transparent, transparent 25px, rgba(255,255,255,0.1) 25px, rgba(255,255,255,0.1) 50px)";
            break;
        case 'office':
            bgColor = "bg-blue-950";
            icon = "🏛️";
            pattern = "linear-gradient(0deg, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)";
            break;
        case 'people':
            bgColor = "bg-pink-950";
            icon = "👥";
            pattern = "radial-gradient(circle, rgba(255,192,203,0.2) 2px, transparent 2px)";
            break;
        case 'pixel':
            bgColor = "bg-gray-800";
            icon = "🎮";
            pattern = "repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 0, transparent 10px), repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 0, transparent 10px)";
            break;
        case 'run':
            bgColor = "bg-green-700";
            icon = "🏃";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,255,0,0.1) 10px, rgba(0,255,0,0.1) 20px)";
            break;
        case 'sky':
            bgColor = "bg-sky-700";
            icon = "☁️";
            pattern = "radial-gradient(circle, rgba(255,255,255,0.2) 10%, transparent 10.5%)";
            break;
        case 'space':
            bgColor = "bg-indigo-950";
            icon = "🚀";
            pattern = "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)";
            break;
        case 'travel':
            bgColor = "bg-teal-800";
            icon = "✈️";
            pattern = "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,255,255,0.1) 10px, rgba(0,255,255,0.1) 20px)";
            break;
        default:
            bgColor = "bg-gray-800";
            icon = "👾";
    }

    return (
        <div className={`w-full h-full ${bgColor} relative overflow-hidden flex items-center justify-center`}>
             <div className="absolute inset-0 opacity-30" 
                style={{ 
                    backgroundImage: pattern,
                    backgroundSize: type === 'delivery' ? '20px 20px' : '40px 40px' 
                }} 
             />
             <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black to-transparent"></div>
             
             {/* Main Icon with Glitch-like layers */}
             <div className="relative z-10 transition-all duration-500 group-hover:scale-110">
                 <div className="text-9xl transform filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                    {icon}
                 </div>
                 <div className="absolute top-0 left-0 text-9xl opacity-20 text-red-500 mix-blend-color-dodge translate-x-1 animate-pulse">
                     {icon}
                 </div>
                 <div className="absolute top-0 left-0 text-9xl opacity-20 text-blue-500 mix-blend-color-dodge -translate-x-1 animate-pulse delay-75">
                     {icon}
                 </div>
             </div>
             
             <div className="absolute top-6 right-6 text-white/10 font-black text-6xl select-none pointer-events-none">
                 {type?.substring(0, 3).toUpperCase()}
             </div>
        </div>
    )
}
