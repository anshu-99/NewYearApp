import { useCallback, useEffect, useState } from 'react';
import { KEEPSAKE_BLOOMS } from '../data/newYearContent';

export interface NewYearProgressState {
  startDate: string | null;
  surprisesOpened: number;
  openedEnvelopeIds: string[];
  bloomedFlowerIds: number[];
  favouriteReasons: number[];
  midnightUnveiled: boolean;
}

const STORAGE_KEY = 'naya_saal_2027_editorial_v1';

const DEFAULT_STATE: NewYearProgressState = {
  startDate: null,
  surprisesOpened: 0,
  openedEnvelopeIds: [],
  bloomedFlowerIds: [],
  favouriteReasons: [],
  midnightUnveiled: false,
};

function loadProgress(): NewYearProgressState {
  if (typeof window === 'undefined') {
    return DEFAULT_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<NewYearProgressState>;
    return {
      startDate: typeof parsed.startDate === 'string' ? parsed.startDate : null,
      surprisesOpened: typeof parsed.surprisesOpened === 'number' ? parsed.surprisesOpened : 0,
      openedEnvelopeIds: Array.isArray(parsed.openedEnvelopeIds) ? parsed.openedEnvelopeIds : [],
      bloomedFlowerIds: Array.isArray(parsed.bloomedFlowerIds) ? parsed.bloomedFlowerIds : [],
      favouriteReasons: Array.isArray(parsed.favouriteReasons) ? parsed.favouriteReasons : [],
      midnightUnveiled: typeof parsed.midnightUnveiled === 'boolean' ? parsed.midnightUnveiled : false,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function pickNonRepeatingIndex(length: number, lastIndex: number | null): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (lastIndex !== null && next === lastIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

export function useNewYearProgress() {
  const [progress, setProgress] = useState<NewYearProgressState>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const setStartDate = useCallback((dateIso: string | null) => {
    setProgress((prev) => ({ ...prev, startDate: dateIso }));
  }, []);

  const recordSurpriseOpened = useCallback(() => {
    setProgress((prev) => {
      const nextCount = prev.surprisesOpened + 1;
      const unlockedCount = Math.min(KEEPSAKE_BLOOMS.length, Math.max(4, nextCount + 4));
      const autoFlowerId = KEEPSAKE_BLOOMS[unlockedCount - 1]?.id;
      const nextBloomed =
        autoFlowerId && !prev.bloomedFlowerIds.includes(autoFlowerId)
          ? [...prev.bloomedFlowerIds, autoFlowerId]
          : prev.bloomedFlowerIds;

      return {
        ...prev,
        surprisesOpened: nextCount,
        bloomedFlowerIds: nextBloomed,
      };
    });
  }, []);

  const recordEnvelopeOpened = useCallback((id: string) => {
    setProgress((prev) => {
      const alreadyOpened = prev.openedEnvelopeIds.includes(id);
      return {
        ...prev,
        openedEnvelopeIds: alreadyOpened ? prev.openedEnvelopeIds : [...prev.openedEnvelopeIds, id],
        surprisesOpened: prev.surprisesOpened + 1,
      };
    });
  }, []);

  const bloomFlower = useCallback((flowerId: number) => {
    setProgress((prev) => {
      if (prev.bloomedFlowerIds.includes(flowerId)) return prev;
      return {
        ...prev,
        bloomedFlowerIds: [...prev.bloomedFlowerIds, flowerId],
      };
    });
  }, []);

  const toggleFavouriteReason = useCallback((reasonIndex: number) => {
    setProgress((prev) => {
      const exists = prev.favouriteReasons.includes(reasonIndex);
      return {
        ...prev,
        favouriteReasons: exists
          ? prev.favouriteReasons.filter((i) => i !== reasonIndex)
          : [...prev.favouriteReasons, reasonIndex],
      };
    });
  }, []);

  const markMidnightUnveiled = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      midnightUnveiled: true,
      surprisesOpened: prev.surprisesOpened + 1,
    }));
  }, []);

  const grownFlowerCount = Math.min(
    KEEPSAKE_BLOOMS.length,
    4 + progress.surprisesOpened,
  );

  return {
    progress,
    grownFlowerCount,
    setStartDate,
    recordSurpriseOpened,
    recordEnvelopeOpened,
    bloomFlower,
    toggleFavouriteReason,
    markMidnightUnveiled,
  };
}
