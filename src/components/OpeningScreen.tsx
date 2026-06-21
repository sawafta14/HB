import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gift } from 'lucide-react';

interface OpeningScreenProps {
  onEnter: (soundEnabled: boolean) => void;
  name: string;
}

export default function OpeningScreen({ onEnter, name }: OpeningScreenProps) {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  // Generate randomized elegant warm-colored sparkles on mount
  useEffect(() => {
    const items = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      delay: Math.random() * 5,
    }));
    setSparkles(items);
  }, []);

  const handleStart = () => {
    onEnter(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0d0d0f] text-gray-200 px-6 py-12">
      {/* Soft luxurious background radial lights */}
      <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-amber-500/[0.04] rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-blue-500/[0.04] rounded-full blur-[110px] pointer-events-none" />

      {/* Sparkling universe background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute rounded-full bg-amber-400"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: sparkle.size,
              height: sparkle.size,
              boxShadow: '0 0 6px rgba(251, 191, 36, 0.4)',
            }}
            animate={{
              scale: [0.4, 1.2, 0.4],
              opacity: [0.15, 0.8, 0.15],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: sparkle.delay,
            }}
          />
        ))}
      </div>

      {/* Very clean elegant title block */}
      <motion.div
        id="opening-card"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-lg w-full text-center space-y-10"
      >
        {/* Minimal Centered Icon */}
        <div className="flex justify-center">
          <motion.div
            className="flex items-center justify-center w-16 h-16 rounded-full bg-white/[0.02] border border-white/10 shadow-[0_0_20px_rgba(251,191,36,0.05)] text-amber-400"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-7 h-7" />
          </motion.div>
        </div>

        {/* Minimalized Typography Greeting block */}
        <div className="space-y-4">
          <h1 className="font-serif text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
            Happy Birthday, <span className="text-amber-400 font-bold underline decoration-amber-500/35 decoration-wavy underline-offset-8">{name}</span>! 🎉
          </h1>
          <p className="text-gray-400 font-sans text-sm max-w-sm mx-auto tracking-wide leading-relaxed font-light">
            Press start to unlock your private interactive birthday surprises.
          </p>
        </div>

        {/* Start Button */}
        <div>
          <motion.button
            id="enter-portal-btn"
            onClick={handleStart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white text-black hover:bg-amber-400 transition-all duration-300 font-bold text-xs uppercase tracking-widest shadow-xl cursor-pointer"
          >
            <Gift className="w-4 h-4" />
            <span>Open Present</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Decorative Outer Slate Frame */}
      <div className="absolute inset-0 border-[16px] border-[#0d0d0f] pointer-events-none z-50"></div>
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50"></div>
    </div>
  );
}
