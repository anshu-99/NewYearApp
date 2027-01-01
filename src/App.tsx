import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AdoredDetailsView } from './components/AdoredDetailsView';
import { CinematicOpening } from './components/CinematicOpening';
import { EditorialAtmosphere } from './components/EditorialAtmosphere';
import { EditorialNav, type NavTab } from './components/EditorialNav';
import { ForeverMomentsView } from './components/ForeverMomentsView';
import { LettersBeyondWordsView } from './components/LettersBeyondWordsView';
import { LittleSurpriseView } from './components/LittleSurpriseView';
import { LivingStoryView } from './components/LivingStoryView';
import { useNewYearProgress } from './hooks/useNewYearProgress';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>('story');

  const {
    progress,
    grownFlowerCount,
    setStartDate,
    recordSurpriseOpened,
    recordEnvelopeOpened,
    bloomFlower,
    toggleFavouriteReason,
    markMidnightUnveiled,
  } = useNewYearProgress();

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden">
      <EditorialAtmosphere />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <CinematicOpening key="opening" onEnter={() => setHasEntered(true)} />
        ) : (
          <main key="editorial-world" className="relative z-10 mx-auto max-w-md px-4 pt-safe">
            <AnimatePresence mode="wait">
              {activeTab === 'story' && (
                <LivingStoryView
                  key="tab-story"
                  startDate={progress.startDate}
                  grownFlowerCount={grownFlowerCount}
                  onSaveStartDate={setStartDate}
                  onNavigateTab={setActiveTab}
                  onSurpriseTriggered={recordSurpriseOpened}
                />
              )}
              {activeTab === 'adored' && (
                <AdoredDetailsView
                  key="tab-adored"
                  favouriteReasons={progress.favouriteReasons}
                  onToggleFavourite={toggleFavouriteReason}
                  onSurpriseTriggered={recordSurpriseOpened}
                />
              )}
              {activeTab === 'letters' && (
                <LettersBeyondWordsView
                  key="tab-letters"
                  openedEnvelopeIds={progress.openedEnvelopeIds}
                  onEnvelopeOpened={recordEnvelopeOpened}
                />
              )}
              {activeTab === 'forever' && (
                <ForeverMomentsView
                  key="tab-forever"
                  grownFlowerCount={grownFlowerCount}
                  bloomedFlowerIds={progress.bloomedFlowerIds}
                  onBloomFlower={bloomFlower}
                  onSurpriseTriggered={recordSurpriseOpened}
                />
              )}
              {activeTab === 'surprise' && (
                <LittleSurpriseView
                  key="tab-surprise"
                  alreadyUnveiled={progress.midnightUnveiled}
                  onUnveiled={markMidnightUnveiled}
                />
              )}
            </AnimatePresence>
          </main>
        )}
      </AnimatePresence>

      {hasEntered && <EditorialNav activeTab={activeTab} onSelect={setActiveTab} />}
    </div>
  );
}

export default App;
