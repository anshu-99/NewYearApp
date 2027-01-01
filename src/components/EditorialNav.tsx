import { motion } from 'framer-motion';
import { BookHeart, FileHeart, Gift, Heart, MoonStar } from 'lucide-react';
import { triggerSoftHaptic } from '../utils/haptics';

export type NavTab = 'story' | 'adored' | 'letters' | 'forever' | 'surprise';

interface EditorialNavProps {
  activeTab: NavTab;
  onSelect: (tab: NavTab) => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: NavTab;
  label: string;
  icon: typeof BookHeart;
}> = [
  { id: 'story', label: 'Story', icon: BookHeart },
  { id: 'adored', label: 'Adored', icon: Heart },
  { id: 'letters', label: 'Letters', icon: FileHeart },
  { id: 'forever', label: 'Forever', icon: MoonStar },
  { id: 'surprise', label: 'Surprise', icon: Gift },
];

export function EditorialNav({ activeTab, onSelect }: EditorialNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-30 pb-safe px-3 pt-1"
    >
      <div className="mx-auto max-w-md rounded-2xl velvet-panel px-1.5 py-1.5 flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                void triggerSoftHaptic();
                onSelect(item.id);
              }}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl min-w-[58px] transition-colors cursor-pointer"
            >
              {isActive && (
                <motion.div
                  layoutId="editorialActiveTabNY"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#6f2336]/65 to-[#3d1421]/75 border border-[#d4af7a]/35"
                />
              )}
              <Icon
                strokeWidth={1.5}
                className={`relative z-10 w-[18px] h-[18px] transition-colors ${
                  isActive ? 'text-[#e7c99b]' : 'text-[#b6a199]'
                }`}
              />
              <span
                className={`relative z-10 mt-1 font-ui text-[10px] tracking-[0.06em] uppercase ${
                  isActive ? 'font-semibold text-[#f5ece3]' : 'font-medium text-[#a38e87]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
