import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, MailOpen, RotateCcw, X } from 'lucide-react';
import {
  MAIN_NEW_YEAR_LETTER,
  OPEN_WHEN_ENVELOPES,
  type OpenWhenEnvelope,
} from '../data/newYearContent';
import { triggerSoftHaptic, triggerWarmHaptic } from '../utils/haptics';
import { FineLineDivider, WaxMonogramSeal } from './EditorialAtmosphere';

interface LettersBeyondWordsViewProps {
  openedEnvelopeIds: string[];
  onEnvelopeOpened: (id: string) => void;
}

export function LettersBeyondWordsView({
  openedEnvelopeIds,
  onEnvelopeOpened,
}: LettersBeyondWordsViewProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [runId, setRunId] = useState(0);
  const [activeEnvelope, setActiveEnvelope] = useState<OpenWhenEnvelope | null>(null);

  const isComplete = visibleChars >= MAIN_NEW_YEAR_LETTER.length;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= MAIN_NEW_YEAR_LETTER.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 3;
      });
    }, 20);

    return () => window.clearInterval(interval);
  }, [runId]);

  const handleReplay = () => {
    void triggerSoftHaptic();
    setVisibleChars(0);
    setRunId((n) => n + 1);
  };

  const handleRevealAll = () => {
    void triggerSoftHaptic();
    setVisibleChars(MAIN_NEW_YEAR_LETTER.length);
  };

  const handleOpenEnvelope = (envelope: OpenWhenEnvelope) => {
    void triggerWarmHaptic();
    setActiveEnvelope(envelope);
    onEnvelopeOpened(envelope.id);
  };

  const displayedText = MAIN_NEW_YEAR_LETTER.slice(0, visibleChars);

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
          Chapter III — Letters Beyond Words
        </p>
        <h1 className="font-editorial text-4xl italic text-[#f8efe6]">
          Written for 2027
        </h1>
      </header>

      <article className="ivory-stationery rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col items-center space-y-2">
          <WaxMonogramSeal className="w-12 h-12" />
          <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#6f2336]">
            New Year Correspondence
          </span>
        </div>

        <FineLineDivider />

        <div className="font-editorial text-[20px] leading-[1.7] text-[#26141b] whitespace-pre-line min-h-[260px]">
          {displayedText}
          {!isComplete && (
            <span className="inline-block w-0.5 h-5 ml-0.5 align-middle bg-[#6f2336] animate-pulse" />
          )}
        </div>

        {isComplete && (
          <p className="font-signature text-3xl text-[#6f2336] text-right pt-1">
            Forever yours
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 rounded-full bg-[#6f2336] px-5 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f8efe6] shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Read Again</span>
          </button>

          {!isComplete && (
            <button
              type="button"
              onClick={handleRevealAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#6f2336]/35 px-4 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f2336] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Reveal Full Letter</span>
            </button>
          )}
        </div>
      </article>

      <section className="space-y-4">
        <div className="text-center space-y-1">
          <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.26em] text-[#d4af7a]">
            Sealed Dispatches
          </p>
          <h2 className="font-editorial text-3xl italic text-[#f8efe6]">
            Open When You Need Me in 2027
          </h2>
        </div>

        <div className="space-y-2.5">
          {OPEN_WHEN_ENVELOPES.map((envelope, idx) => {
            const isOpened = openedEnvelopeIds.includes(envelope.id);
            return (
              <motion.button
                key={envelope.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => handleOpenEnvelope(envelope)}
                className={`w-full rounded-2xl p-4 text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  envelope.isSecret
                    ? 'bg-gradient-to-r from-[#3b1724]/90 to-[#23121a]/90 border border-[#d4af7a]/50'
                    : 'velvet-panel hover:border-[#d4af7a]/45'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-9 h-9 rounded-full border border-[#d4af7a]/35 flex items-center justify-center font-editorial italic text-base text-[#e7c99b] shrink-0">
                    {envelope.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif-title text-sm font-medium text-[#f5ece3] truncate">
                      {envelope.title}
                    </h3>
                    <p className="text-xs text-[#a38e87] truncate mt-0.5">{envelope.subtitle}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-[#d4af7a] shrink-0">
                  {isOpened && <MailOpen className="w-3.5 h-3.5" />}
                  <span>{isOpened ? 'Opened' : 'Unseal'}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {activeEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0d070a]/80 backdrop-blur-md flex items-center justify-center p-5"
            onClick={() => setActiveEnvelope(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md ivory-stationery rounded-2xl p-6 sm:p-8 text-center space-y-4"
            >
              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#6f2336]/25 flex items-center justify-center text-[#664952] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <WaxMonogramSeal className="w-11 h-11 mx-auto" />

              <span className="block font-ui text-[10px] uppercase tracking-[0.22em] text-[#6f2336]">
                Dispatch {activeEnvelope.number}
              </span>

              <h3 className="font-editorial text-3xl italic text-[#26141b]">
                {activeEnvelope.title}
              </h3>

              {activeEnvelope.highlightQuote && (
                <p className="border-y border-[#6f2336]/20 py-3 font-serif-title italic text-base text-[#6f2336]">
                  &ldquo;{activeEnvelope.highlightQuote}&rdquo;
                </p>
              )}

              <p className="font-serif-title text-[15px] leading-relaxed text-[#26141b]">
                {activeEnvelope.message}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveEnvelope(null)}
                  className="rounded-full bg-[#6f2336] px-6 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f8efe6] cursor-pointer"
                >
                  Keep Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
