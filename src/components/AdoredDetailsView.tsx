import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, ChevronLeft, ChevronRight, Search, Shuffle, Smartphone } from 'lucide-react';
import { HUNDRED_REASONS, SHAKE_MESSAGES } from '../data/newYearContent';
import { pickNonRepeatingIndex } from '../hooks/useNewYearProgress';
import { useShakeDetection } from '../hooks/useShakeDetection';
import { triggerSoftHaptic, triggerWarmHaptic } from '../utils/haptics';
import { FineHeartIcon, FineLineDivider } from './EditorialAtmosphere';

interface AdoredDetailsViewProps {
  favouriteReasons: number[];
  onToggleFavourite: (index: number) => void;
  onSurpriseTriggered: () => void;
}

export function AdoredDetailsView({
  favouriteReasons,
  onToggleFavourite,
  onSurpriseTriggered,
}: AdoredDetailsViewProps) {
  const [mode, setMode] = useState<'folio' | 'whispers'>('folio');
  const [reasonIndex, setReasonIndex] = useState(0);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');

  const [whisperIndex, setWhisperIndex] = useState<number | null>(null);
  const [whisperCount, setWhisperCount] = useState(0);
  const lastWhisperRef = useRef<number | null>(null);

  const revealWhisper = useCallback(() => {
    const nextIdx = pickNonRepeatingIndex(SHAKE_MESSAGES.length, lastWhisperRef.current);
    lastWhisperRef.current = nextIdx;
    setWhisperIndex(nextIdx);
    setWhisperCount((c) => c + 1);
    onSurpriseTriggered();
    void triggerWarmHaptic();
  }, [onSurpriseTriggered]);

  const { permission, requestMotionPermission } = useShakeDetection({
    onShake: revealWhisper,
    enabled: mode === 'whispers',
    threshold: 17,
    cooldownMs: 1500,
  });

  const filteredIndices = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return HUNDRED_REASONS.map((text, idx) => ({ text, idx }))
      .filter((item) => (!showSavedOnly ? true : favouriteReasons.includes(item.idx)))
      .filter((item) => (!q ? true : item.text.toLowerCase().includes(q)))
      .map((item) => item.idx);
  }, [filterQuery, showSavedOnly, favouriteReasons]);

  const activeReasonIndex = filteredIndices.includes(reasonIndex)
    ? reasonIndex
    : (filteredIndices[0] ?? 0);

  const handleNextReason = () => {
    void triggerSoftHaptic();
    if (filteredIndices.length === 0) return;
    const pos = filteredIndices.indexOf(activeReasonIndex);
    setReasonIndex(filteredIndices[(pos + 1) % filteredIndices.length]);
    onSurpriseTriggered();
  };

  const handlePrevReason = () => {
    void triggerSoftHaptic();
    if (filteredIndices.length === 0) return;
    const pos = filteredIndices.indexOf(activeReasonIndex);
    setReasonIndex(
      filteredIndices[(pos - 1 + filteredIndices.length) % filteredIndices.length],
    );
  };

  const handleRandomReason = () => {
    void triggerSoftHaptic();
    if (filteredIndices.length === 0) return;
    const nextPos = pickNonRepeatingIndex(
      filteredIndices.length,
      filteredIndices.indexOf(activeReasonIndex),
    );
    setReasonIndex(filteredIndices[nextPos]);
    onSurpriseTriggered();
  };

  const isSaved = favouriteReasons.includes(activeReasonIndex);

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
          Chapter II — Little Things I Adore
        </p>
        <h1 className="font-editorial text-4xl italic text-[#f8efe6]">
          Choosing You in 2027
        </h1>
      </header>

      <div className="velvet-panel rounded-full p-1 flex items-center">
        <button
          type="button"
          onClick={() => {
            void triggerSoftHaptic();
            setMode('folio');
          }}
          className={`flex-1 rounded-full py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
            mode === 'folio'
              ? 'bg-[#6f2336] text-[#f8efe6] border border-[#d4af7a]/40'
              : 'text-[#a38e87]'
          }`}
        >
          100 Reasons Folio
        </button>
        <button
          type="button"
          onClick={() => {
            void triggerSoftHaptic();
            setMode('whispers');
          }}
          className={`flex-1 rounded-full py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
            mode === 'whispers'
              ? 'bg-[#6f2336] text-[#f8efe6] border border-[#d4af7a]/40'
              : 'text-[#a38e87]'
          }`}
        >
          2027 Whispers ({SHAKE_MESSAGES.length})
        </button>
      </div>

      {mode === 'folio' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex-1 velvet-panel rounded-full px-3.5 py-2 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#d4af7a]" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Search 2027 reasons..."
                aria-label="Search reasons why I love you"
                className="w-full bg-transparent text-xs text-[#f5ece3] placeholder-[#8c7872] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                void triggerSoftHaptic();
                setShowSavedOnly((v) => !v);
              }}
              aria-pressed={showSavedOnly}
              className={`rounded-full px-3.5 py-2 font-ui text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                showSavedOnly
                  ? 'bg-[#6f2336] border-[#d4af7a]/60 text-[#f8efe6]'
                  : 'velvet-panel text-[#c6b3a9]'
              }`}
            >
              Saved ({favouriteReasons.length})
            </button>
          </div>

          <div className="min-h-[245px]">
            <AnimatePresence mode="wait">
              {filteredIndices.length === 0 ? (
                <motion.div
                  key="empty-filter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="velvet-panel rounded-2xl p-8 text-center space-y-2 min-h-[230px] flex flex-col items-center justify-center"
                >
                  <p className="font-editorial text-xl italic text-[#e7c99b]">
                    No entries match that filter yet.
                  </p>
                  <p className="text-xs text-[#a38e87]">
                    Clear the search or bookmark your favourite entries to revisit them here.
                  </p>
                </motion.div>
              ) : (
                <motion.article
                  key={activeReasonIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32 }}
                  className="ivory-stationery rounded-2xl p-7 min-h-[235px] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6f2336]">
                      No. {String(activeReasonIndex + 1).padStart(3, '0')} / {HUNDRED_REASONS.length}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        void triggerSoftHaptic();
                        onToggleFavourite(activeReasonIndex);
                      }}
                      aria-label={isSaved ? 'Remove from saved keepsakes' : 'Bookmark as favourite'}
                      className="inline-flex items-center gap-1 font-ui text-[10px] uppercase tracking-[0.14em] text-[#6f2336] cursor-pointer"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#6f2336]' : ''}`}
                      />
                      <span>{isSaved ? 'Kept' : 'Keep'}</span>
                    </button>
                  </div>

                  <p className="my-5 font-editorial text-2xl sm:text-[26px] italic leading-snug text-[#26141b] text-center">
                    &ldquo;{HUNDRED_REASONS[activeReasonIndex]}&rdquo;
                  </p>

                  <FineLineDivider />
                </motion.article>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrevReason}
              className="velvet-panel rounded-full px-4 py-2.5 font-ui text-[11px] font-medium text-[#dfd0c5] inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#d4af7a]" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleRandomReason}
              className="velvet-panel rounded-full px-4 py-2.5 font-ui text-[11px] font-medium text-[#e7c99b] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Random</span>
            </button>

            <button
              type="button"
              onClick={handleNextReason}
              aria-label="Next reason"
              className="rounded-full bg-[#6f2336] border border-[#d4af7a]/50 px-5 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f8efe6] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#e7c99b]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="velvet-panel rounded-2xl p-4 flex items-start gap-3">
            <Smartphone className="w-4 h-4 text-[#d4af7a] shrink-0 mt-0.5" />
            <div className="space-y-2 flex-1">
              <p className="text-xs leading-relaxed text-[#c6b3a9]">
                {permission === 'granted' &&
                  'Motion detection is active — gently shake your phone or draw a 2027 whisper below.'}
                {permission === 'prompt-needed' &&
                  'Allow device motion on iPhone to draw a note with a gentle shake, or tap below anytime.'}
                {(permission === 'denied' || permission === 'unsupported') &&
                  'Draw a quiet 2027 whisper card below whenever you want a spontaneous reminder.'}
                {permission === 'checking' && 'Checking device motion availability...'}
              </p>
              {permission === 'prompt-needed' && (
                <button
                  type="button"
                  onClick={() => {
                    void requestMotionPermission();
                  }}
                  className="rounded-full border border-[#d4af7a]/50 px-4 py-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-[#e7c99b] cursor-pointer"
                >
                  Enable Motion
                </button>
              )}
            </div>
          </div>

          <div className="velvet-panel rounded-2xl p-7 min-h-[235px] flex flex-col items-center justify-center text-center">
            <AnimatePresence mode="wait">
              {whisperIndex !== null ? (
                <motion.div
                  key={whisperCount}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4"
                >
                  <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.26em] text-[#d4af7a]">
                    Whisper No. {String(whisperCount).padStart(2, '0')}
                  </span>
                  <p className="font-serif-title italic text-xl leading-relaxed text-[#f8efe6]">
                    &ldquo;{SHAKE_MESSAGES[whisperIndex]}&rdquo;
                  </p>
                  <FineLineDivider />
                </motion.div>
              ) : (
                <motion.div
                  key="whisper-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-3"
                >
                  <FineHeartIcon className="w-7 h-7 mx-auto text-[#d4af7a]" />
                  <p className="font-editorial text-xl italic text-[#dfd0c5]">
                    Forty-eight New Year wishes kept in reserve.
                  </p>
                  <p className="text-xs text-[#a38e87]">
                    Draw a card below or shake your phone gently.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={revealWhisper}
              className="rounded-full bg-[#6f2336] border border-[#d4af7a]/55 px-7 py-3.5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#f8efe6] shadow-lg cursor-pointer"
            >
              Draw a Quiet Note
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
