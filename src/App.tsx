import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveScreen } from './types';
import OpeningScreen from './components/OpeningScreen';
import GiftBoxScreen from './components/GiftBoxScreen';
import MessageSlides from './components/MessageSlides';
import BirthdayTimeline from './components/BirthdayTimeline';
import FinalScreen from './components/FinalScreen';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('opening');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const name = "Ali";

  const handleEnterOpening = (soundOn: boolean) => {
    setAudioEnabled(soundOn);
    setActiveScreen('gift');
  };

  const handleGiftOpened = () => {
    setActiveScreen('slides');
  };

  const handleSlidesCompleted = () => {
    setActiveScreen('timeline');
  };

  const handleTimelineCompleted = () => {
    setActiveScreen('final');
  };

  const handleReplay = () => {
    setActiveScreen('opening');
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-gray-100 font-sans selection:bg-amber-400 selection:text-black">
      <AnimatePresence mode="wait">
        {activeScreen === 'opening' && (
          <motion.div
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <OpeningScreen onEnter={handleEnterOpening} name={name} />
          </motion.div>
        )}

        {activeScreen === 'gift' && (
          <motion.div
            key="gift"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <GiftBoxScreen onOpened={handleGiftOpened} audioEnabled={audioEnabled} />
          </motion.div>
        )}

        {activeScreen === 'slides' && (
          <motion.div
            key="slides"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <MessageSlides onComplete={handleSlidesCompleted} audioEnabled={audioEnabled} />
          </motion.div>
        )}

        {activeScreen === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <BirthdayTimeline onComplete={handleTimelineCompleted} audioEnabled={audioEnabled} />
          </motion.div>
        )}

        {activeScreen === 'final' && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <FinalScreen onReplay={handleReplay} audioEnabled={audioEnabled} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
