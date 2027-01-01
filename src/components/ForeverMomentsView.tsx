import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Play, RotateCcw, Star } from 'lucide-react';
import {
  INDIAN_LANGUAGES,
  INTERNATIONAL_LANGUAGES,
  KEEPSAKE_BLOOMS,
  UNIVERSE_STARS,
  type KeepsakeBloom,
  type LanguageNewYearPhrase,
} from '../data/newYearContent';
import { triggerSoftHaptic } from '../utils/haptics';
import { FineLineDivider } from './EditorialAtmosphere';

interface ForeverMomentsViewProps {
  grownFlowerCount: number;
  bloomedFlowerIds: number[];
  onBloomFlower: (id: number) => void;
  onSurpriseTriggered: () => void;
}

type CelestialSelection = 'her' | 'me' | 'moon';

const TOTAL_PHRASES = INTERNATIONAL_LANGUAGES.length + INDIAN_LANGUAGES.length;

function FineBotanicalEmblem({
  color,
  selected,
}: {
  color: string;
  selected: boolean;
}) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
      <motion.g
        animate={{ scale: selected ? 1.15 : 0.95, rotate: selected ? 12 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: '24px 24px' }}
      >
        {angles.map((angle) => (
          <ellipse
            key={angle}
            cx="24"
            cy="13"
            rx="4.2"
            ry="8.5"
            fill="none"
            stroke={color}
            strokeWidth="1.25"
            opacity={selected ? 0.95 : 0.65}
            transform={`rotate(${angle} 24 24)`}
          />
        ))}
        <circle cx="24" cy="24" r="3.2" fill={color} opacity={selected ? 0.95 : 0.7} />
      </motion.g>
    </svg>
  );
}

function LanguageSpecimen({
  item,
  revealed,
  active,
}: {
  item: LanguageNewYearPhrase;
  revealed: boolean;
  active: boolean;
}) {
  return (
    <motion.div
      animate={{
        opacity: revealed ? 1 : 0.2,
        scale: active ? 1.03 : 1,
      }}
      transition={{ duration: 0.3 }}
      className={`rounded-xl p-3.5 text-center border transition-colors ${
        active
          ? 'bg-[#6f2336]/55 border-[#d4af7a]/60'
          : 'bg-[#1a0f15]/70 border-[#d4af7a]/18'
      }`}
    >
      <p dir={item.dir ?? 'ltr'} className="font-multilingual text-sm font-medium text-[#f5ece3]">
        {item.phrase}
      </p>
      <p dir={item.dir ?? 'ltr'} className="font-multilingual text-xs text-[#d4af7a] mt-0.5">
        {item.loveNote}
      </p>
      <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#a38e87]">
        {item.language}
      </p>
    </motion.div>
  );
}

export function ForeverMomentsView({
  grownFlowerCount,
  bloomedFlowerIds,
  onBloomFlower,
  onSurpriseTriggered,
}: ForeverMomentsViewProps) {
  const unlockedBlooms = KEEPSAKE_BLOOMS.slice(0, grownFlowerCount);
  const [selectedBloom, setSelectedBloom] = useState<KeepsakeBloom>(KEEPSAKE_BLOOMS[0]);

  const [celestial, setCelestial] = useState<CelestialSelection>('her');
  const [tappedCelestials, setTappedCelestials] = useState<Set<CelestialSelection>>(
    () => new Set(['her']),
  );

  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [revealedCount, setRevealedCount] = useState<number>(TOTAL_PHRASES);

  useEffect(() => {
    if (!isPlayingAll) return;
    const timer = window.setTimeout(() => {
      setRevealedCount((c) => {
        const next = c + 1;
        if (next >= TOTAL_PHRASES) setIsPlayingAll(false);
        return Math.min(next, TOTAL_PHRASES);
      });
    }, 320);
    return () => window.clearTimeout(timer);
  }, [isPlayingAll, revealedCount]);

  const handleSelectBloom = (bloom: KeepsakeBloom) => {
    void triggerSoftHaptic();
    setSelectedBloom(bloom);
    onBloomFlower(bloom.id);
  };

  const handleSelectCelestial = (target: CelestialSelection) => {
    void triggerSoftHaptic();
    setCelestial(target);
    if (!tappedCelestials.has(target)) {
      const next = new Set(tappedCelestials);
      next.add(target);
      setTappedCelestials(next);
      onSurpriseTriggered();
    }
  };

  const activeCelestial =
    celestial === 'her'
      ? UNIVERSE_STARS.herStar
      : celestial === 'me'
        ? UNIVERSE_STARS.myStar
        : UNIVERSE_STARS.moon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="pb-28 space-y-8"
    >
      <header className="pt-3 text-center space-y-1.5">
        <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4af7a]">
          Chapter IV — Moments That Feel Like Forever
        </p>
        <h1 className="font-editorial text-4xl italic text-[#f8efe6]">
          2027 Skies &amp; Keepsakes
        </h1>
      </header>

      <section className="space-y-4">
        <div className="relative h-64 rounded-2xl overflow-hidden border border-[#d4af7a]/25 bg-gradient-to-b from-[#110a14] via-[#1c101e] to-[#2c1522] shadow-xl">
          <svg viewBox="0 0 300 200" className="pointer-events-none absolute inset-0 w-full h-full">
            <line
              x1="78"
              y1="106"
              x2="196"
              y2="86"
              stroke="rgba(212, 175, 122, 0.38)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          </svg>

          <button
            type="button"
            onClick={() => handleSelectCelestial('moon')}
            aria-label="Tap your moon"
            className={`absolute top-5 right-6 w-14 h-14 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer ${
              celestial === 'moon'
                ? 'bg-[#e7c99b]/15 ring-1 ring-[#e7c99b]'
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <Moon strokeWidth={1.3} className="w-6 h-6 text-[#e7c99b]" />
            <span className="mt-1 font-ui text-[9px] uppercase tracking-[0.12em] text-[#d4af7a]">
              Moon
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectCelestial('her')}
            aria-label="Tap her glowing star"
            className="absolute left-[24%] top-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer"
          >
            <span
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                celestial === 'her'
                  ? 'bg-[#c78289]/25 ring-1 ring-[#e7c99b] shadow-[0_0_24px_rgba(199,130,137,0.45)]'
                  : 'bg-white/5'
              }`}
            >
              <Star strokeWidth={1.3} className="w-5 h-5 text-[#f5ece3]" />
            </span>
            <span className="mt-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-[#e7c99b]">
              Her Star
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectCelestial('me')}
            aria-label="Tap my glowing star"
            className="absolute left-[66%] top-[43%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer"
          >
            <span
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                celestial === 'me'
                  ? 'bg-[#d4af7a]/20 ring-1 ring-[#e7c99b] shadow-[0_0_24px_rgba(212,175,122,0.4)]'
                  : 'bg-white/5'
              }`}
            >
              <Star strokeWidth={1.3} className="w-5 h-5 text-[#d4af7a]" />
            </span>
            <span className="mt-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-[#c6b3a9]">
              My Star
            </span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={celestial}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="velvet-panel rounded-2xl p-5 text-center space-y-2"
          >
            <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af7a]">
              {activeCelestial.name}
            </span>
            <p className="font-serif-title italic text-base leading-relaxed text-[#f5ece3]">
              &ldquo;{activeCelestial.message}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>
      </section>

      <FineLineDivider />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d4af7a]">
              Botanical Keepsakes
            </p>
            <h2 className="font-editorial text-3xl italic text-[#f8efe6]">
              Twelve Months of 2027
            </h2>
          </div>
          <span className="font-ui text-[11px] text-[#c6b3a9]">
            {unlockedBlooms.length} / {KEEPSAKE_BLOOMS.length}
          </span>
        </div>

        <div className="relative h-72 rounded-2xl velvet-panel overflow-hidden">
          {unlockedBlooms.map((bloom) => {
            const isSelected =
              bloomedFlowerIds.includes(bloom.id) || selectedBloom.id === bloom.id;
            return (
              <button
                key={bloom.id}
                type="button"
                onClick={() => handleSelectBloom(bloom)}
                style={{
                  left: `${bloom.xPercent}%`,
                  top: `${bloom.yPercent}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`Tap ${bloom.month} ${bloom.name}`}
                className="absolute cursor-pointer focus:outline-none"
              >
                <FineBotanicalEmblem color={bloom.accentColor} selected={isSelected} />
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBloom.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="velvet-panel rounded-2xl p-5 text-center space-y-2"
          >
            <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#d4af7a]">
              {selectedBloom.month} — {selectedBloom.name}
            </span>
            <p className="font-serif-title italic text-base leading-relaxed text-[#f5ece3]">
              &ldquo;{selectedBloom.message}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>
      </section>

      <FineLineDivider />

      <section className="space-y-4">
        <div className="text-center space-y-2">
          <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d4af7a]">
            Across Twenty Tongues
          </p>
          <h2 className="font-editorial text-3xl italic text-[#f8efe6]">
            Happy New Year in Twenty Languages
          </h2>
          <div className="flex justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                void triggerSoftHaptic();
                setRevealedCount(1);
                setIsPlayingAll(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6f2336] border border-[#d4af7a]/45 px-4 py-2 font-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f8efe6] cursor-pointer"
            >
              <Play className="w-3 h-3" />
              <span>{isPlayingAll ? `Unfolding (${revealedCount}/20)` : 'Unfold Sequence'}</span>
            </button>
            {revealedCount < TOTAL_PHRASES && (
              <button
                type="button"
                onClick={() => {
                  setIsPlayingAll(false);
                  setRevealedCount(TOTAL_PHRASES);
                }}
                className="inline-flex items-center gap-1 rounded-full velvet-panel px-4 py-2 font-ui text-[10px] uppercase tracking-[0.14em] text-[#e7c99b] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Show All</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#c78289]">
            International
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {INTERNATIONAL_LANGUAGES.map((item, idx) => (
              <LanguageSpecimen
                key={item.language}
                item={item}
                revealed={idx < revealedCount}
                active={isPlayingAll && idx === revealedCount - 1}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <h3 className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#c78289]">
            Indian Languages
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {INDIAN_LANGUAGES.map((item, idx) => {
              const globalIdx = INTERNATIONAL_LANGUAGES.length + idx;
              return (
                <LanguageSpecimen
                  key={item.language}
                  item={item}
                  revealed={globalIdx < revealedCount}
                  active={isPlayingAll && globalIdx === revealedCount - 1}
                />
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
