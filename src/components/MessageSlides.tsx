import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BirthdayMessage } from '../types';

interface MessageSlidesProps {
  onComplete: () => void;
  audioEnabled: boolean;
}

const MESSAGES_DATA: BirthdayMessage[] = [
  {
    id: 1,
    text: "Ali, you are truly a wonderful person 🌟",
    emoji: "🕯️",
    color: "from-amber-950/20 via-[#151518]/90 to-black/80",
    accent: "text-amber-200 border-amber-400/15",
    decoType: "star"
  },
  {
    id: 2,
    text: "Your kindness and unique personality make you so special. 💖",
    emoji: "💖",
    color: "from-[#111113] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "heart"
  },
  {
    id: 3,
    text: "Never forget how much value you bring to the people around you. 💎",
    emoji: "💎",
    color: "from-[#131316] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "crown"
  },
  {
    id: 4,
    text: "You have a beautiful heart and an amazing journey ahead. ✨",
    emoji: "✨",
    color: "from-amber-950/10 via-[#151518]/95 to-black/90",
    accent: "text-amber-300 border-amber-400/10",
    decoType: "sparkle"
  },
  {
    id: 5,
    text: "Keep believing in yourself because you can achieve great things. 🦅",
    emoji: "🦅",
    color: "from-[#111113] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "star"
  },
  {
    id: 6,
    text: "Your smile and energy make the world a warmer place. ⭐",
    emoji: "⭐",
    color: "from-[#131316] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "sparkle"
  },
  {
    id: 7,
    text: "You deserve all the happiness, success, and love in life. 👑",
    emoji: "👑",
    color: "from-amber-950/20 via-[#151518]/90 to-black/80",
    accent: "text-amber-300 border-amber-500/10",
    decoType: "crown"
  },
  {
    id: 8,
    text: "Stay the remarkably incredible person you are. 🎁",
    emoji: "🎁",
    color: "from-[#111113] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "gift"
  },
  {
    id: 9,
    text: "May every single dream you hold become a reality. ✉️",
    emoji: "✉️",
    color: "from-[#131316] via-[#141417] to-black/90",
    accent: "text-amber-200 border-white/5",
    decoType: "star"
  },
  {
    id: 10,
    text: "A new year of your life begins, and I hope it is full of unforgettable triumphs. 🎉",
    emoji: "🎉",
    color: "from-amber-950/25 via-[#151518]/90 to-black/80",
    accent: "text-amber-300 border-amber-400/20",
    decoType: "gift"
  }
];

export default function MessageSlides({ onComplete, audioEnabled }: MessageSlidesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentMsg = MESSAGES_DATA[currentIndex];

  const handleNext = () => {
    if (currentIndex < MESSAGES_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  // Custom animation variants based on card ID
  const getVariants = (msgId: number) => {
    if (msgId % 3 === 0) {
      return {
        enter: {
          scale: 0.92,
          rotate: 3,
          opacity: 0,
        },
        center: {
          scale: 1,
          rotate: 0,
          opacity: 1,
          transition: { type: 'spring', damping: 20, stiffness: 100 }
        },
        exit: {
          scale: 0.9,
          rotate: -3,
          opacity: 0,
          transition: { duration: 0.25 }
        }
      };
    } else if (msgId % 3 === 1) {
      return {
        enter: {
          x: 180,
          opacity: 0,
        },
        center: {
          x: 0,
          opacity: 1,
          transition: { type: 'spring', damping: 22, stiffness: 110 }
        },
        exit: {
          x: -180,
          opacity: 0,
          transition: { duration: 0.25 }
        }
      };
    } else {
      return {
        enter: {
          y: 70,
          opacity: 0,
          scale: 0.98,
        },
        center: {
          y: 0,
          opacity: 1,
          scale: 1,
          transition: { type: 'spring', damping: 18, stiffness: 95 }
        },
        exit: {
          y: -70,
          opacity: 0,
          scale: 0.95,
          transition: { duration: 0.25 }
        }
      };
    }
  };

  const renderFloatingDecorations = (type: string) => {
    const icons: Record<string, string[]> = {
      heart: ['💝', '✨', '💛', '🌟'],
      sparkle: ['✨', '🌟', '💫', '✨'],
      star: ['⭐', '🌟', '✨', '⭐'],
      rose: ['🌹', '🌟', '✨', '🌹'],
      crown: ['👑', '💫', '💎', '👑'],
      gift: ['🎁', '🎊', '🎉', '🎁']
    };

    const activeList = icons[type] || ['✨', '⭐'];

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]">
        <motion.div
          className="absolute text-3xl left-[6%] top-[12%] select-none opacity-[0.12] filter blur-[0.5px]"
          animate={{
            y: [0, -12, 0],
            x: [0, 6, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {activeList[0]}
        </motion.div>
        <motion.div
          className="absolute text-2xl right-[8%] top-[15%] select-none opacity-[0.12]"
          animate={{
            y: [0, -16, 0],
            x: [0, -8, 0],
            rotate: [0, -12, 12, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          {activeList[1]}
        </motion.div>
        <motion.div
          className="absolute text-xl left-[12%] bottom-[12%] select-none opacity-[0.1]"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          {activeList[2]}
        </motion.div>
        <motion.div
          className="absolute text-3xl right-[6%] bottom-[10%] select-none opacity-[0.15] filter blur-[0.5px]"
          animate={{
            y: [0, -14, 0],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          {activeList[3]}
        </motion.div>
      </div>
    );
  };

  const activeVariants = getVariants(currentMsg.id);

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0d0d0f] px-6 py-12">
      {/* Background soft halos */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-amber-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Outer Matte Frame */}
      <div className="absolute inset-0 border-[16px] border-[#0d0d0f] pointer-events-none z-50"></div>
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50"></div>

      <div className="relative z-10 w-full max-w-lg flex flex-col gap-6 items-center">
        {/* Clickable Card Stage */}
        <div className="relative w-full min-h-[350px] flex items-center justify-center">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              id={`message-card-${currentMsg.id}`}
              key={currentMsg.id}
              variants={activeVariants}
              initial="enter"
              animate="center"
              exit="exit"
              onClick={handleNext}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className={`relative overflow-hidden w-full p-8 md:p-12 rounded-[32px] bg-gradient-to-br ${currentMsg.color} border ${currentMsg.accent} shadow-2xl flex flex-col justify-center items-center text-center cursor-pointer select-none transition-shadow duration-300 hover:shadow-amber-500/[0.02]/30`}
            >
              {renderFloatingDecorations(currentMsg.decoType)}

              {/* Big central emoji */}
              <div className="relative mb-8 z-10">
                <div className="absolute -inset-4 rounded-full bg-black/30 opacity-60 blur-md pointer-events-none" />
                <motion.div
                  className="relative text-6xl"
                  animate={{ scale: [1, 1.06, 1], rotate: [-4, 4, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {currentMsg.emoji}
                </motion.div>
              </div>

              {/* Beautiful message text */}
              <blockquote className="relative z-10 max-w-sm">
                <span className="absolute -top-7 -left-3 font-serif text-5xl text-amber-400/10 pointer-events-none select-none">“</span>
                <p className="font-serif text-2xl md:text-3xl text-white font-medium leading-relaxed tracking-normal drop-shadow-md">
                  {currentMsg.text}
                </p>
                <span className="absolute -bottom-8 -right-3 font-serif text-5xl text-amber-400/10 pointer-events-none select-none">”</span>
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Soft hint text replacing progress metrics and action controls */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-gray-500 text-xs font-sans tracking-wide text-center"
        >
          انقر على البطاقة للمتابعة • Click card to next surprise
        </motion.p>
      </div>
    </div>
  );
}
