import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Gift } from 'lucide-react';
import { playSparkleSound } from '../utils/audioHelper';

interface GiftBoxScreenProps {
  onOpened: () => void;
  audioEnabled: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  speed: number;
  size: number;
  rotation: number;
}

export default function GiftBoxScreen({ onOpened, audioEnabled }: GiftBoxScreenProps) {
  const [isOpenTriggered, setIsOpenTriggered] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleOpen = () => {
    if (isOpenTriggered) return;
    setIsOpenTriggered(true);

    if (audioEnabled) {
      playSparkleSound();
    }

    // Generate burst confetti particles radiating outwards - elegant luxury colors
    const list: Particle[] = [];
    const colors = ['#fbbf24', '#f59e0b', '#fca5a5', '#38bdf8', '#ffffff', '#818cf8', '#a78bfa', '#34d399', '#f3f4f6'];
    
    for (let i = 0; i < 80; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      list.push({
        id: i,
        x: 0,
        y: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: angle,
        speed: speed,
        size: Math.random() * 10 + 5,
        rotation: Math.random() * 360,
      });
    }
    setParticles(list);

    setTimeout(() => {
      onOpened();
    }, 2850);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0d0d0f] px-4">
      {/* Background Atmosphere */}
      <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Decorative radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Title */}
      <div className="text-center z-10 max-w-md mx-auto space-y-4 mb-10">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20"
        >
          Unwrap The Mystery 🎀
        </motion.span>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight"
        >
          Ali, your gift box is ready.
        </motion.h2>
        <p className="text-gray-400 text-sm font-sans">
          Click the glowing golden chest to set free your anniversary wishes.
        </p>
      </div>

      {/* Playful Ambient Sparks */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute left-[15%] top-[35%] text-xl animate-bounce">✨</div>
        <div className="absolute right-[20%] top-[20%] text-lg animate-pulse">🌟</div>
        <div className="absolute left-[25%] bottom-[25%] text-2xl animate-bounce delay-150">⭐</div>
        <div className="absolute right-[15%] bottom-[30%] text-xl animate-pulse delay-300">🎉</div>
      </div>

      {/* Gift Box Container */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          id="gift-box-click-area"
          onClick={handleOpen}
          className="relative group cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={
            isOpenTriggered
              ? {}
              : {
                  y: [0, -8, 0],
                  rotate: [0, -1, 1, -1, 1, 0],
                }
          }
          transition={
            isOpenTriggered
              ? {}
              : {
                  y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 0.5, repeat: Infinity, repeatDelay: 1.8, ease: 'linear' },
                }
          }
        >
          {/* Back light glow */}
          <div
            className={`absolute -inset-6 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 opacity-40 blur-2xl group-hover:opacity-60 transition-opacity duration-500 ${
              isOpenTriggered ? 'scale-150 opacity-0' : 'animate-pulse-glow'
            }`}
          />

          {/* SVG Gift Box - Elegant Gold / Graphite theme */}
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg
              viewBox="0 0 200 200"
              className="w-48 h-48 filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.7)]"
            >
              {/* Box Lid */}
              <motion.g
                id="gift-lid"
                animate={
                  isOpenTriggered
                    ? { y: -80, rotate: -22, opacity: 0, scale: 0.8 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="origin-bottom-left"
              >
                {/* Bow Backing */}
                <path
                  d="M100 45 C80 23, 60 43, 100 45 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="2.5"
                />
                <path
                  d="M100 45 C120 23, 140 43, 100 45 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="2.5"
                />
                {/* Shiny center rib */}
                <circle cx="100" cy="45" r="7" fill="#fbbf24" />

                {/* Lid top rectangle - elegant graphite tone */}
                <rect x="35" y="45" width="130" height="20" rx="3" fill="#1a1a1c" stroke="#fbbf24" strokeWidth="1.5" />
                {/* Lid vertical ribbon */}
                <rect x="91" y="45" width="18" height="20" fill="#fbbf24" />
              </motion.g>

              {/* Box Body */}
              <motion.g
                id="gift-body"
                animate={
                  isOpenTriggered
                    ? { scaleY: 0.9, y: 5, skewX: [0, -2, 2, 0] }
                    : { scaleY: 1, y: 0 }
                }
                transition={{ duration: 0.6 }}
              >
                {/* Main box lower block - graphite dark */}
                <rect x="42" y="65" width="116" height="100" rx="4" fill="#151518" stroke="#fbbf24" strokeWidth="2.0" />
                
                {/* Ribbons */}
                <rect x="91" y="65" width="18" height="100" fill="#fbbf24" />
                <rect x="42" y="105" width="116" height="18" fill="#fbbf24" opacity="0.9" />

                {/* Delicate gold dots */}
                <circle cx="65" cy="85" r="4.5" fill="#f59e0b" />
                <circle cx="135" cy="85" r="4.5" fill="#f59e0b" />
                <circle cx="65" cy="140" r="4.5" fill="#f59e0b" />
                <circle cx="135" cy="140" r="4.5" fill="#f59e0b" />
              </motion.g>
            </svg>

            {/* Simulated Inside Glow Bubble */}
            <AnimatePresence>
              {isOpenTriggered && (
                <motion.div
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: 2.5, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  className="absolute w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-200 to-sky-300 filter blur-xl mix-blend-screen pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* Burst Confetti particles */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-md pointer-events-none"
                style={{
                  width: p.size,
                  height: p.size * (0.4 + Math.random() * 0.6),
                  backgroundColor: p.color,
                  top: '50%',
                  left: '50%',
                  boxShadow: `0 0 6px ${p.color}`,
                }}
                animate={{
                  x: [0, Math.cos(p.angle) * p.speed * 45],
                  y: [0, Math.sin(p.angle) * p.speed * 45 - 160, Math.sin(p.angle) * p.speed * 45 + 220],
                  rotate: [p.rotation, p.rotation + 720],
                  opacity: [1, 1, 0],
                  scale: [1, 1.3, 0.3],
                }}
                transition={{
                  duration: 2.6,
                  ease: [0.1, 0.8, 0.3, 1],
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Shake guidance label */}
        <div className="mt-8 text-center bg-transparent z-10">
          <AnimatePresence mode="wait">
            {!isOpenTriggered ? (
              <motion.div
                key="tap-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="text-amber-400 font-bold text-xs uppercase tracking-widest px-5 py-2 hover:bg-amber-400 hover:text-black transition-colors duration-300 rounded-full border border-amber-400/30 bg-[#0d0d0f]/80 pointer-events-none shadow-[0_0_15px_rgba(251,191,36,0.15)]">
                  👉 Click To Unwrap Present 👈
                </span>
                <span className="text-gray-500 text-[10px] uppercase tracking-widest font-mono">
                  10 PersonalizedSurprises inside
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="open-success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-widest">
                  <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow" />
                  <span>PRESENT OPENED SUCCESSFULLY!</span>
                </div>
                <p className="text-gray-300 text-xs max-w-xs leading-relaxed font-sans">
                  Preparing your beautiful birthday surprises slide by slide...
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative Frame border as seen in the HTML snippet */}
      <div className="absolute inset-0 border-[16px] border-[#0d0d0f] pointer-events-none z-50"></div>
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50"></div>
    </div>
  );
}
