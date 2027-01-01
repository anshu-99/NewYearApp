import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, RefreshCw } from 'lucide-react';
import coupleHugImg from '../assets/couple-hug.jpg';
import {
  APP_TITLE,
  DAILY_NEW_YEAR_MESSAGES,
  STORY_CHAPTERS,
} from '../data/newYearContent';
import { triggerSoftHaptic } from '../utils/haptics';
import { FineLineDivider } from './EditorialAtmosphere';
import type { NavTab } from './EditorialNav';

interface LivingStoryViewProps {
  startDate: string | null;
  grownFlowerCount: number;
  onSaveStartDate: (dateIso: string | null) => void;
  onNavigateTab: (tab: NavTab) => void;
  onSurpriseTriggered: () => void;
}

function computeElapsedParts(startIso: string, nowMs: number) {
  const start = new Date(`${startIso}T00:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  const diffMs = Math.max(0, nowMs - start.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const years = Math.floor(days / 365);
  const remainingDays = days % 365;
  return { years, remainingDays, days, hours, minutes, seconds };
}

export function LivingStoryView({
  startDate,
  grownFlowerCount,
  onSaveStartDate,
  onNavigateTab,
  onSurpriseTriggered,
}: LivingStoryViewProps) {
  const [dailyIndex, setDailyIndex] = useState(() =>
    Math.floor(Math.random() * DAILY_NEW_YEAR_MESSAGES.length),
  );
  const [activeChapter, setActiveChapter] = useState(0);
  const [editingDate, setEditingDate] = useState(false);
  const [draftDate, setDraftDate] = useState(startDate ?? '');
  const [todayIso] = useState(() => new Date().toISOString().split('T')[0]);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!startDate) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [startDate]);

  const elapsed = useMemo(() => {
    if (!startDate) return null;
    return computeElapsedParts(startDate, nowMs);
  }, [startDate, nowMs]);

  const handleCycleEpigraph = () => {
    void triggerSoftHaptic();
    setDailyIndex((i) => (i + 1) % DAILY_NEW_YEAR_MESSAGES.length);
  };

  const handleSelectChapter = (idx: number) => {
    void triggerSoftHaptic();
    setActiveChapter(idx);
    onSurpriseTriggered();
  };

  const handleSaveDate = () => {
    void triggerSoftHaptic();
    onSaveStartDate(draftDate.trim() ? draftDate.trim() : null);
    setEditingDate(false);
  };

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
          Chapter I — Living Love Story
        </p>
        <h1 className="font-editorial text-4xl italic text-[#f8efe6]">{APP_TITLE}</h1>
        <p className="font-ui text-[11px] tracking-[0.12em] uppercase text-[#a38e87]">
          {grownFlowerCount} of 12 Months Illuminated
        </p>
      </header>

      {/* Illustrated Hugging Scene — Full-Bleed Spread */}
      <article className="relative overflow-hidden rounded-2xl border border-[#d4af7a]/25 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)]">
        <motion.div
          initial={{ scale: 1.04 }}
          animate={{ scale: [1, 1.018, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="relative aspect-[4/5] w-full overflow-hidden"
        >
          <img
            src={coupleHugImg}
            alt="Illustrated couple sharing an affectionate embrace on a twilight terrace"
            className="h-full w-full object-cover object-[50%_22%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120b10] via-[#120b10]/20 to-transparent"
          />
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
          <span className="font-ui text-[10px] uppercase tracking-[0.25em] text-[#d4af7a]">
            Stepping Into 2027
          </span>
          <p className="font-editorial text-2xl italic leading-snug text-[#f8efe6]">
            &ldquo;Another year begins, and my favourite place is still right beside you.&rdquo;
          </p>
        </div>
      </article>

      {/* Today's 2027 Epigraph */}
      <section className="px-2 space-y-4 text-center">
        <div className="flex items-center justify-between">
          <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c78289]">
            2027 Epigraph
          </span>
          <button
            type="button"
            onClick={handleCycleEpigraph}
            aria-label="Read another New Year note"
            className="inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[#d4af7a] hover:text-[#e7c99b] cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Another</span>
          </button>
        </div>

        <FineLineDivider />

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={dailyIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="font-serif-title italic text-lg leading-relaxed text-[#f2e6da] py-1"
          >
            &ldquo;{DAILY_NEW_YEAR_MESSAGES[dailyIndex]}&rdquo;
          </motion.blockquote>
        </AnimatePresence>

        <FineLineDivider />
      </section>

      {/* Three Acts of 2027 */}
      <section className="velvet-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d4af7a]">
            Three Acts of 2027
          </span>
          <div className="flex items-center gap-2">
            {STORY_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.numeral}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`font-ui text-[11px] px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  activeChapter === idx
                    ? 'bg-[#6f2336] text-[#f8efe6] border border-[#d4af7a]/45'
                    : 'text-[#a38e87] hover:text-[#e7c99b]'
                }`}
              >
                {chap.numeral}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.35 }}
            className="space-y-2.5"
          >
            <h2 className="font-editorial text-2xl italic text-[#f8efe6]">
              {STORY_CHAPTERS[activeChapter].title}
            </h2>
            <p className="text-sm leading-relaxed text-[#cfc0b7]">
              {STORY_CHAPTERS[activeChapter].excerpt}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="pt-2 flex items-center justify-between border-t border-[#d4af7a]/15">
          <button
            type="button"
            onClick={() => {
              void triggerSoftHaptic();
              onNavigateTab('letters');
            }}
            className="inline-flex items-center gap-2 font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e7c99b] hover:text-[#f8efe6] cursor-pointer"
          >
            <span>Turn to Letters</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              void triggerSoftHaptic();
              onNavigateTab('surprise');
            }}
            className="font-ui text-[11px] uppercase tracking-[0.16em] text-[#c78289] hover:text-[#e7c99b] cursor-pointer"
          >
            Midnight Surprise
          </button>
        </div>
      </section>

      {/* Archival Timepiece */}
      <section className="velvet-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar strokeWidth={1.5} className="w-4 h-4 text-[#d4af7a]" />
            <h2 className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#f5ece3]">
              Our Time Into 2027
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setDraftDate(startDate ?? '');
              setEditingDate((v) => !v);
            }}
            className="font-ui text-[11px] uppercase tracking-[0.14em] text-[#d4af7a] underline underline-offset-4 cursor-pointer"
          >
            {startDate ? 'Adjust Date' : 'Set Start Date'}
          </button>
        </div>

        {editingDate && (
          <div className="rounded-xl bg-[#140b10]/85 p-4 border border-[#d4af7a]/25 space-y-3">
            <label htmlFor="love-start-date" className="block text-xs text-[#c6b3a9]">
              Choose the date our story began:
            </label>
            <div className="flex items-center gap-2">
              <input
                id="love-start-date"
                type="date"
                value={draftDate}
                max={todayIso}
                onChange={(e) => setDraftDate(e.target.value)}
                className="flex-1 rounded-lg border border-[#d4af7a]/35 bg-[#1f1219] px-3 py-2 text-xs text-[#f5ece3]"
              />
              <button
                type="button"
                onClick={handleSaveDate}
                className="rounded-lg bg-[#6f2336] border border-[#d4af7a]/40 px-4 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5ece3] cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {elapsed ? (
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: 'Days', value: elapsed.days.toLocaleString() },
                { label: 'Hours', value: String(elapsed.hours).padStart(2, '0') },
                { label: 'Mins', value: String(elapsed.minutes).padStart(2, '0') },
                { label: 'Secs', value: String(elapsed.seconds).padStart(2, '0') },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl bg-[#140b10]/70 border border-[#d4af7a]/20 py-3 px-1"
                >
                  <div className="font-editorial text-2xl text-[#e7c99b] tabular-nums leading-none">
                    {unit.value}
                  </div>
                  <div className="mt-1.5 font-ui text-[9px] uppercase tracking-[0.2em] text-[#a38e87]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center font-serif-title italic text-xs text-[#c6b3a9]">
              {elapsed.years > 0
                ? `${elapsed.years} year${elapsed.years > 1 ? 's' : ''} and ${elapsed.remainingDays} days together into 2027.`
                : `${elapsed.days} days written side by side since ${startDate}.`}
            </p>
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-[#b6a199]">
            Set your wedding or anniversary date to keep a quiet, living measure of every second
            carried into 2027.
          </p>
        )}
      </section>
    </motion.div>
  );
}
