import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Award, Heart, Sparkles, Send } from 'lucide-react';

interface BirthdayTimelineProps {
  onComplete: () => void;
  audioEnabled: boolean;
}

export default function BirthdayTimeline({ onComplete }: BirthdayTimelineProps) {
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [aliWish, setAliWish] = useState('');
  const [wishLocked, setWishLocked] = useState(false);

  const handleBlowOutCandle = () => {
    if (isBlownOut) return;
    setIsBlownOut(true);
  };

  const timelineEvents = [
    {
      year: "21/06/2007",
      title: "The Birth of Ali",
      description: "A wonderful light stepped into the world, bringing joy, massive warmth, and unique charisma.",
      icon: <Calendar className="w-4 h-4 text-amber-400" />,
      color: "border-white/5"
    },
    {
      year: "The Growth",
      title: "Unfolding Character",
      description: "Honing core coordinates of kindness, intellect, and spreading infinite positivity.",
      icon: <Heart className="w-4 h-4 text-amber-400" />,
      color: "border-white/5"
    },
    {
      year: "Today (21/06/2026)",
      title: "Chapter 19 begins",
      description: "Stepping into a glorious new milestone of young adulthood with great triumphs ahead.",
      icon: <Award className="w-4 h-4 text-amber-400" />,
      color: "border-white/5"
    }
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0d0d0f] px-6 py-12">
      {/* Background soft lighting */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-amber-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Outer borders */}
      <div className="absolute inset-0 border-[16px] border-[#0d0d0f] pointer-events-none z-50"></div>
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50"></div>

      <div className="relative z-10 w-full max-w-xl flex flex-col gap-10">
        
        {/* Minimalized text block */}
        <div id="timeline-welcome-block" className="text-center space-y-3">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/5 border border-amber-400/10"
          >
            Chapter nineteen • Ali
          </motion.span>
          <h2 className="font-serif text-3.5xl md:text-4.5xl font-bold tracking-tight text-white leading-tight">
            Your Beautiful Journey
          </h2>
        </div>

        {/* Simplistic Timeline Display row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {timelineEvents.map((evt, idx) => (
            <motion.div
              id={`timeline-node-${idx}`}
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * idx, duration: 0.8 }}
              className={`relative p-5 rounded-2xl bg-white/[0.015] border ${evt.color} backdrop-blur-md flex flex-col justify-between shadow-lg`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 font-mono">
                    {evt.year}
                  </span>
                  <div className="p-1.5 rounded-lg bg-[#0d0d0f] border border-white/5">
                    {evt.icon}
                  </div>
                </div>
                <h3 className="font-serif text-sm font-bold text-white">
                  {evt.title}
                </h3>
                <p className="text-gray-400 text-xs font-light leading-relaxed">
                  {evt.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean, Non-cluttered Interactive Candle Box */}
        <motion.div
          id="candle-blow-interactive-box"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative overflow-hidden p-8 rounded-3xl bg-white/[0.01] border border-white/5 backdrop-blur-xl flex flex-col items-center justify-center text-center shadow-xl"
        >
          {/* Subtle warm halo behind candle */}
          <div className="absolute bottom-[-15px] w-36 h-36 bg-amber-500/[0.02] rounded-full blur-xl" />

          {/* Candle presentation block */}
          <div className="relative">
            <svg viewBox="0 0 100 120" className="w-20 h-24 select-none drop-shadow-md">
              {/* Pedestal line */}
              <rect x="20" y="102" width="60" height="4" rx="2" fill="#fbbf24" opacity="0.15" />

              {/* Candle column */}
              <rect x="45" y="48" width="10" height="50" rx="2.5" fill="url(#candleGradient)" />
              {/* Ribbon spiral design */}
              <path d="M45 58 Q50 54, 55 58 M45 74 Q50 70, 55 74 M45 90 Q50 86, 55 90" stroke="#fbbf24" strokeWidth="1.8" fill="none" opacity="0.6" />
              {/* Candle wick */}
              <line x1="50" y1="48" x2="50" y2="38" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Glowing candle flame */}
              <AnimatePresence>
                {!isBlownOut && (
                  <motion.g
                    initial={{ opacity: 0, scale: 0.1 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      scaleY: [1, 1.1, 0.95, 1.05, 1],
                      skewX: [0, -3, 3, -1, 1, 0],
                    }}
                    exit={{
                      scale: 0,
                      opacity: 0,
                      y: -10,
                      transition: { duration: 0.4 }
                    }}
                    id="candle-flame"
                    className="cursor-pointer origin-bottom"
                    style={{ transformOrigin: '50px 38px' }}
                    onClick={handleBlowOutCandle}
                    transition={{
                      scaleY: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                      skewX: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    {/* Outer fire glow */}
                    <path
                      d="M50 8 C40 23, 50 38, 50 38 C50 38, 60 23, 50 8 Z"
                      fill="#f59e0b"
                      opacity="0.85"
                    />
                    {/* Flame warm core */}
                    <path
                      d="M50 14 C44 25, 50 38, 50 38 C50 38, 56 25, 50 14 Z"
                      fill="#fbbf24"
                    />
                    {/* Brightest spark center */}
                    <circle cx="50" cy="30" r="2.5" fill="#ffffff" />
                  </motion.g>
                )}
              </AnimatePresence>

              <defs>
                <linearGradient id="candleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e1e21" />
                  <stop offset="40%" stopColor="#3f3f46" />
                  <stop offset="100%" stopColor="#18181b" />
                </linearGradient>
              </defs>
            </svg>

            {/* Float confirmation on blowout */}
            <AnimatePresence>
              {isBlownOut && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: [0, 0.8, 0], y: -30 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 text-amber-400 font-mono text-[9px] uppercase tracking-widest select-none pointer-events-none"
                >
                  💨 Wish made
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-4 max-w-xs space-y-4">
            <h4 id="candle-interaction-prompt" className="font-serif font-bold text-base text-white">
              {!isBlownOut ? "اضغط على الشمعة لإطفائها وتمني أمنية" : "أمنيتك أصبحت في طريقها للنجوم! ✨"}
            </h4>
            
            {!isBlownOut ? (
              <p className="text-gray-400 text-xs leading-relaxed">
                اضغط مباشرة على لهب الشمعة لتمني أمنية وتجاوزها للمحطة التالية.
              </p>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-300 text-xs leading-relaxed">
                  "أتمنى لك عاماً مليئاً بالنجاح والتألق الكبير، ودائماً محاطاً بالسلام والجمال." 🤍
                </p>

                {/* Silent wishes lock box */}
                {!wishLocked ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (aliWish.trim()) {
                        setWishLocked(true);
                      }
                    }}
                    className="flex flex-col gap-2 p-3 rounded-xl bg-white/[0.015] border border-white/5"
                  >
                    <div className="flex gap-2">
                      <input
                        id="wish-input"
                        type="text"
                        placeholder="اكتب أمنيتك الصامتة هنا..."
                        value={aliWish}
                        onChange={(e) => setAliWish(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs bg-black/50 border border-white/5 rounded-lg focus:outline-none focus:border-amber-400/30 text-gray-200"
                      />
                      <button
                        id="submit-wish-btn"
                        type="submit"
                        className="px-3 bg-amber-400 hover:bg-amber-300 text-black rounded-lg cursor-pointer transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 rounded-xl bg-amber-400/5 border border-amber-400/10"
                  >
                    <p className="text-amber-400 font-serif text-sm font-medium">
                      " {aliWish} " 🌟
                    </p>
                    <span className="text-[9px] uppercase font-mono text-gray-500 mt-1 block tracking-wider">
                      تم حفظ أمنيتك بنجاح وسرية تامة
                    </span>
                  </motion.div>
                )}

                {/* Done button to navigate */}
                <div className="pt-2">
                  <motion.button
                    id="finish-candles-btn"
                    onClick={onComplete}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-white text-black hover:bg-amber-400 transition-colors font-bold text-xs uppercase cursor-pointer"
                  >
                    <span>عرض المفاجأة الكبرى ✨</span>
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
