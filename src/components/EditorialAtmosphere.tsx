import { motion } from 'framer-motion';

const AMBIENT_MOTES = [
  { id: 1, left: '10%', top: '18%', size: 2.5, delay: 0, duration: 9 },
  { id: 2, left: '26%', top: '64%', size: 2, delay: 1.5, duration: 11 },
  { id: 3, left: '48%', top: '28%', size: 3, delay: 0.7, duration: 10 },
  { id: 4, left: '72%', top: '52%', size: 2, delay: 2.2, duration: 12 },
  { id: 5, left: '86%', top: '22%', size: 2.5, delay: 1.1, duration: 9.5 },
  { id: 6, left: '62%', top: '82%', size: 2, delay: 2.8, duration: 11.5 },
] as const;

export function EditorialAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      <motion.div
        animate={{ opacity: [0.35, 0.52, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-20 h-96 w-96 rounded-full bg-[#7d2940]/30 blur-3xl"
      />
      <motion.div
        animate={{ opacity: [0.22, 0.38, 0.22], y: [0, -14, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#b9735b]/18 blur-3xl"
      />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#4a1c31]/35 blur-3xl" />

      <div className="absolute inset-0 film-grain opacity-45" />

      {AMBIENT_MOTES.map((mote) => (
        <motion.div
          key={mote.id}
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.65, 0.15],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size * 2,
            height: mote.size * 2,
          }}
          className="absolute rounded-full bg-[#e7c99b] shadow-[0_0_8px_rgba(212,175,122,0.55)]"
        />
      ))}
    </div>
  );
}

export function FineLineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af7a]/40" />
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#d4af7a]/80">
        <path
          d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af7a]/40" />
    </div>
  );
}

export function FineHeartIcon({
  className = 'w-4 h-4',
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8.1 3.7 4.8 7 4.8c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.4 3.3 4.2 6.5-1.7 4.5-9.2 9.2-9.2 9.2z" />
    </svg>
  );
}

export function WaxMonogramSeal({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="waxSealGradNY" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#9d344b" />
          <stop offset="65%" stopColor="#6c1f32" />
          <stop offset="100%" stopColor="#46111f" />
        </radialGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="url(#waxSealGradNY)"
        stroke="#d4af7a"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="none"
        stroke="#e7c99b"
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
      <path
        d="M32 42s-9.5-6-11.6-11.6c-1.4-3.8 1.2-7.8 5.2-7.8 2.5 0 4.6 1.3 6.4 3.3 1.8-2 3.9-3.3 6.4-3.3 4 0 6.6 4 5.2 7.8C41.5 36 32 42 32 42z"
        fill="none"
        stroke="#f3e5d2"
        strokeWidth="1.5"
      />
    </svg>
  );
}
