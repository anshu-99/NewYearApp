import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import coupleGodiImg from '../assets/couple-godi.jpg';
import coupleHoldingHandsImg from '../assets/couple-holding-hands.jpg';
import coupleHugImg from '../assets/couple-hug.jpg';
import couplePuchhiImg from '../assets/couple-puchhi.jpg';
import { triggerSoftHaptic, triggerWarmHaptic } from '../utils/haptics';
import { FineHeartIcon, FineLineDivider } from './EditorialAtmosphere';

interface LittleSurpriseViewProps {
  alreadyUnveiled: boolean;
  onUnveiled: () => void;
}

type GestureId = 'hug' | 'puchhi' | 'holding-hands' | 'godi';

interface GestureConfig {
  id: GestureId;
  label: string;
  image: string;
  alt: string;
  eyebrow: string;
  quote: string;
  whisper: string;
  particleMode: 'hearts' | 'blush' | 'embers';
}

const GESTURES: readonly GestureConfig[] = [
  {
    id: 'hug',
    label: 'Hug',
    image: coupleHugImg,
    alt: 'Couple sharing a warm, tight hug under twilight string lights',
    eyebrow: 'Warm Embrace',
    quote: 'Baahon mein aate hi poori duniya ka shor tham jaata hai.',
    whisper: 'Pulling you close until every breath slows down to match mine.',
    particleMode: 'hearts',
  },
  {
    id: 'puchhi',
    label: 'Puchhi',
    image: couplePuchhiImg,
    alt: 'Man giving woman a sweet cheek puchhi beneath string lights',
    eyebrow: 'Sweet Puchhi',
    quote: 'Ek pyaari si puchhi jo seedha tumhare gaalon par muskaan le aaye.',
    whisper: 'Leaning in close for a soft, warm puchhi while you try not to blush.',
    particleMode: 'blush',
  },
  {
    id: 'holding-hands',
    label: 'Holding Hands',
    image: coupleHoldingHandsImg,
    alt: 'Couple holding hands and smiling warmly at each other',
    eyebrow: 'Hand in Hand',
    quote: 'Haath thaam lo toh har raasta aur har naya saal aasaan lagta hai.',
    whisper: 'Fingers intertwined, walking calmly into every day of 2027 together.',
    particleMode: 'embers',
  },
  {
    id: 'godi',
    label: 'Godi me Uthana',
    image: coupleGodiImg,
    alt: 'Man joyfully lifting woman in his arms under evening lights',
    eyebrow: 'Lifted in My Arms',
    quote: 'Tumhare pair zameen par nahi, seedha meri baahon mein hone chahiye.',
    whisper: 'Scooping you off your feet into a breathless laugh and holding you high.',
    particleMode: 'hearts',
  },
];

interface CanvasParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  sway: number;
}

export function LittleSurpriseView({
  alreadyUnveiled,
  onUnveiled,
}: LittleSurpriseViewProps) {
  const [unveiled, setUnveiled] = useState(alreadyUnveiled);
  const [holdProgress, setHoldProgress] = useState(alreadyUnveiled ? 100 : 0);
  const [selectedGesture, setSelectedGesture] = useState<GestureId>('hug');
  const [effectBurstKey, setEffectBurstKey] = useState(1);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeConfig = GESTURES.find((g) => g.id === selectedGesture) ?? GESTURES[0];

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!unveiled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const width = (canvas.width = canvas.offsetWidth || 360);
    const height = (canvas.height = canvas.offsetHeight || 360);
    const mode = activeConfig.particleMode;

    const particles: CanvasParticle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.28 + Math.random() * 0.5),
      vx: (Math.random() - 0.5) * 0.3,
      size: mode === 'hearts' || mode === 'blush' ? 2.2 + Math.random() * 2.2 : 1.5 + Math.random() * 2,
      alpha: 0.3 + Math.random() * 0.55,
      sway: Math.random() * Math.PI * 2,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.sway) * 0.22;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle =
          mode === 'hearts'
            ? '#e7a1ab'
            : mode === 'blush'
              ? '#f2a7b5'
              : '#e7c99b';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, [unveiled, activeConfig.particleMode, effectBurstKey]);

  const stopHold = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!unveiled) {
      setHoldProgress(0);
    }
  };

  const startHold = () => {
    if (unveiled) return;
    void triggerSoftHaptic();
    startRef.current = performance.now();

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / 950) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        setUnveiled(true);
        void triggerWarmHaptic();
        onUnveiled();
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handleInstantUnveil = () => {
    if (unveiled) return;
    void triggerWarmHaptic();
    setHoldProgress(100);
    setUnveiled(true);
    onUnveiled();
  };

  const handleSelectGesture = (id: GestureId) => {
    void triggerWarmHaptic();
    setSelectedGesture(id);
    setEffectBurstKey((k) => k + 1);
  };

  const getGestureAnimation = (id: GestureId) => {
    switch (id) {
      case 'hug':
        return {
          animate: { scale: [1, 1.032, 1.008, 1] },
          transition: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'puchhi':
        return {
          animate: { scale: [1, 1.038, 1.015, 1], rotate: [0, -1, 0.8, 0] },
          transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'holding-hands':
        return {
          animate: { scale: [1, 1.022, 1], x: [-2, 2, -2] },
          transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'godi':
        return {
          initial: { y: 18, scale: 0.96 },
          animate: { y: [-8, 0, -6, 0], scale: [1.035, 1.01, 1.035, 1.01], rotate: [-1.1, 1, -0.7, 0] },
          transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' as const },
        };
    }
  };

  const gestureMotion = getGestureAnimation(selectedGesture);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="pb-28 space-y-6"
    >
      <header className="pt-3 text-center space-y-1.5">
        <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4af7a]">
          Chapter V — A Little Surprise
        </p>
        <h1 className="font-editorial text-4xl italic text-[#f8efe6]">
          Here&apos;s to 2027...
        </h1>
      </header>

      <AnimatePresence mode="wait">
        {!unveiled ? (
          <motion.section
            key="veiled"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45 }}
            className="velvet-panel rounded-2xl p-8 text-center space-y-6 min-h-[420px] flex flex-col items-center justify-center relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              style={{
                opacity: 0.15 + (holdProgress / 100) * 0.6,
                transform: `scale(${0.8 + (holdProgress / 100) * 0.9})`,
              }}
              className="pointer-events-none absolute w-64 h-64 rounded-full bg-radial from-[#d4af7a]/45 via-[#6f2336]/30 to-transparent blur-2xl transition-transform duration-75"
            />

            <div className="relative z-10 space-y-3 max-w-xs">
              <FineHeartIcon className="w-7 h-7 mx-auto text-[#d4af7a]" />
              <h2 className="font-editorial text-3xl italic text-[#f8efe6]">
                A Midnight Vow Kept in Gold
              </h2>
              <p className="text-xs leading-relaxed text-[#c6b3a9]">
                Press and hold gently below to part the twilight veil and choose every moment we
                want to relive in 2027.
              </p>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleInstantUnveil();
                  }
                }}
                aria-label="Press and hold to unveil surprise"
                className="relative overflow-hidden rounded-full border border-[#d4af7a]/60 bg-[#1a0e14]/85 px-8 py-4 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#f8efe6] select-none cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  style={{ width: `${holdProgress}%` }}
                  className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#6f2336] via-[#9d344b] to-[#d4af7a]/85"
                />
                <span className="relative z-10">
                  {holdProgress > 5
                    ? `Unveiling ${Math.round(holdProgress)}%`
                    : 'Hold to Unveil'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleInstantUnveil}
                className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#a38e87] hover:text-[#e7c99b] cursor-pointer"
              >
                Or tap gently to open
              </button>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="unveiled"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {/* Square Frame Matching the 4 Cropped Grid Scenes */}
            <div className="relative overflow-hidden rounded-2xl border border-[#d4af7a]/35 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] bg-[#140b10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeConfig.id}-${effectBurstKey}`}
                  initial={{ opacity: 0.35, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-square w-full overflow-hidden"
                >
                  <motion.img
                    initial={gestureMotion.initial}
                    animate={gestureMotion.animate}
                    transition={gestureMotion.transition}
                    src={activeConfig.image}
                    alt={activeConfig.alt}
                    className="h-full w-full object-cover object-center"
                  />

                  {(selectedGesture === 'puchhi' || selectedGesture === 'hug') && (
                    <motion.div
                      animate={{ opacity: [0.25, 0.52, 0.25], scale: [0.95, 1.06, 0.95] }}
                      transition={{ duration: 2.8, repeat: Infinity }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-radial from-[#e78f9f]/25 via-transparent to-transparent"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {(selectedGesture === 'hug' ||
                selectedGesture === 'puchhi' ||
                selectedGesture === 'godi') && (
                <div
                  key={`gesture-hearts-${effectBurstKey}`}
                  className="pointer-events-none absolute inset-x-0 bottom-24 z-20 flex justify-center"
                >
                  {Array.from({ length: 10 }, (_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ y: 0, x: 0, opacity: 0, scale: 0.5 }}
                      animate={{
                        y: -115 - (idx % 3) * 28,
                        x: (idx - 4.5) * 22,
                        opacity: [0, 0.9, 0],
                        scale: 0.8 + (idx % 3) * 0.2,
                      }}
                      transition={{ duration: 1.9, delay: idx * 0.08, ease: 'easeOut' }}
                      className="absolute text-[#e7a1ab]"
                    >
                      <FineHeartIcon filled className="w-4 h-4" />
                    </motion.div>
                  ))}
                </div>
              )}

              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 z-10 w-full h-full"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#120b10] via-[#120b10]/20 to-transparent"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeConfig.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="absolute bottom-0 inset-x-0 z-20 p-5 text-center space-y-1.5"
                >
                  <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#d4af7a]">
                    {activeConfig.eyebrow}
                  </span>
                  <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#f8efe6]">
                    &ldquo;{activeConfig.quote}&rdquo;
                  </p>
                  <p className="text-[11px] text-[#cbbab0]">{activeConfig.whisper}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Exactly 4 Gesture Options Below Image */}
            <div className="space-y-2.5">
              <p className="text-center font-ui text-[10px] uppercase tracking-[0.22em] text-[#d4af7a]">
                Choose a Moment Together
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {GESTURES.map((gesture) => {
                  const isActive = gesture.id === selectedGesture;
                  return (
                    <motion.button
                      key={gesture.id}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSelectGesture(gesture.id)}
                      aria-pressed={isActive}
                      className={`rounded-xl px-3 py-3 font-ui text-xs font-semibold tracking-[0.04em] transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#6f2336] border border-[#e7c99b]/70 text-[#f8efe6] shadow-[0_8px_20px_-6px_rgba(111,35,54,0.75)]'
                          : 'velvet-panel text-[#d4c3ba] hover:border-[#d4af7a]/45'
                      }`}
                    >
                      {gesture.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="velvet-panel rounded-2xl p-6 sm:p-7 text-center space-y-4">
              <p className="text-sm leading-relaxed text-[#cfc0b7]">
                No matter how fast the new year unfolds, there&apos;s one promise that never changes:
              </p>

              <FineLineDivider />

              <p className="font-serif-title text-xl font-semibold tracking-[0.08em] text-[#e7c99b]">
                HAPPY NEW YEAR 2027. I LOVE YOU ALWAYS.
              </p>

              <p className="text-sm leading-relaxed text-[#cfc0b7]">
                Take care of my favourite person. Because my happiness lives in your smile.
              </p>

              <p className="font-signature text-3xl text-[#e7c99b]">
                Cheers to us, forever yours.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    void triggerSoftHaptic();
                    setUnveiled(false);
                    setHoldProgress(0);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af7a]/40 px-5 py-2 font-ui text-[10px] uppercase tracking-[0.18em] text-[#d4af7a] hover:text-[#f8efe6] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Relive This Moment</span>
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
