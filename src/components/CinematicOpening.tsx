import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import coupleOpeningImg from '../assets/couple-opening.jpg';
import { APP_SUBTITLE, APP_TAGLINE, APP_TITLE } from '../data/newYearContent';
import { triggerWarmHaptic } from '../utils/haptics';
import { FineHeartIcon, FineLineDivider } from './EditorialAtmosphere';

interface CinematicOpeningProps {
  onEnter: () => void;
}

const HUG_HEARTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: (i - 6.5) * 18 + (i % 2 === 0 ? 6 : -6),
  y: -110 - (i % 4) * 32,
  delay: (i % 5) * 0.07,
  scale: 0.75 + (i % 3) * 0.25,
}));

export function CinematicOpening({ onEnter }: CinematicOpeningProps) {
  const [entering, setEntering] = useState(false);
  const [hugCount, setHugCount] = useState(1);

  const handleAnimatedHug = () => {
    void triggerWarmHaptic();
    setHugCount((c) => c + 1);
  };

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    setHugCount((c) => c + 1);
    void triggerWarmHaptic();
    window.setTimeout(() => {
      onEnter();
    }, 620);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: entering ? 0 : 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-dvh w-full flex flex-col items-center justify-between px-4 py-6 pt-safe pb-safe"
    >
      {/* Top editorial masthead */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.15 }}
        className="w-full max-w-md flex items-center justify-between text-[10px] font-ui uppercase tracking-[0.26em] text-[#e7c99b]/90 px-2"
      >
        <span>New Year Edition</span>
        <span>2027</span>
      </motion.div>

      {/* Full Uncropped Uploaded Illustration + Animated Hug & Rising Hearts */}
      <div className="relative my-3 w-full max-w-sm flex flex-col items-center">
        <motion.button
          type="button"
          onClick={handleAnimatedHug}
          aria-label="Send an animated hug"
          animate={{
            scale: [1, 1.018, 0.992, 1],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileTap={{ scale: 0.97 }}
          className="relative w-full rounded-2xl overflow-hidden border border-[#d4af7a]/35 bg-[#1a0e14]/70 p-2 shadow-[0_28px_64px_-18px_rgba(0,0,0,0.9)] cursor-pointer focus:outline-none"
        >
          {/* Animated warm embrace aura */}
          <motion.div
            key={`aura-${hugCount}`}
            initial={{ opacity: 0.75, scale: 0.85 }}
            animate={{ opacity: [0.65, 0.25, 0.45], scale: [0.95, 1.06, 1] }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-radial from-[#c78289]/30 via-[#6f2336]/15 to-transparent"
          />

          <img
            src={coupleOpeningImg}
            alt="Complete couple illustration beneath twilight string lights"
            className="relative z-10 w-full max-h-[50dvh] object-contain rounded-xl mx-auto"
          />

          {/* Rising fine-line hearts accompanying the animated hug */}
          <AnimatePresence>
            <div
              key={`hug-hearts-${hugCount}`}
              className="pointer-events-none absolute inset-x-0 bottom-16 z-20 flex justify-center"
            >
              {HUG_HEARTS.map((heart) => (
                <motion.div
                  key={heart.id}
                  initial={{ y: 0, x: 0, opacity: 0, scale: 0.4 }}
                  animate={{
                    y: heart.y,
                    x: heart.x,
                    opacity: [0, 0.95, 0.85, 0],
                    scale: heart.scale,
                    rotate: heart.x * 0.25,
                  }}
                  transition={{
                    duration: 2.1,
                    delay: heart.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute text-[#e7a1ab] drop-shadow-[0_0_8px_rgba(212,175,122,0.5)]"
                >
                  <FineHeartIcon filled className="w-4 h-4" />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleAnimatedHug}
          whileTap={{ scale: 0.96 }}
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d4af7a]/35 bg-[#23121a]/70 px-4 py-1.5 font-ui text-[10px] uppercase tracking-[0.2em] text-[#e7c99b] cursor-pointer"
        >
          <FineHeartIcon filled className="w-3 h-3 text-[#c78289]" />
          <span>Tap Picture for a Warm Hug</span>
        </motion.button>
      </div>

      {/* Editorial Title & Threshold */}
      <div className="relative z-10 mx-auto w-full max-w-md px-2 pb-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af7a]"
        >
          {APP_SUBTITLE}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-1.5 font-editorial text-4xl sm:text-5xl font-normal italic tracking-tight text-[#f8efe6] leading-[1.04]"
        >
          {APP_TITLE}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="my-3"
        >
          <FineLineDivider />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.75 }}
          className="font-serif-title italic text-xs sm:text-sm leading-relaxed text-[#dfd0c5] max-w-xs mx-auto"
        >
          &ldquo;{APP_TAGLINE}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-5 flex justify-center"
        >
          <button
            type="button"
            onClick={handleEnter}
            className="group relative inline-flex items-center gap-3 rounded-full border border-[#d4af7a]/55 bg-[#23121a]/85 backdrop-blur-md px-7 py-3.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ece3] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.8)] transition-all hover:border-[#e7c99b] hover:bg-[#331623]/90 active:scale-[0.98] cursor-pointer"
          >
            <span>Open Our 2027 World</span>
            <ArrowRight className="w-4 h-4 text-[#d4af7a] transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
