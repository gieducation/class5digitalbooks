import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {stopSpeech} from '../lib/audio';
import type {StudyMedium} from '../lib/bilingual';

const MEDIUM_KEY = 'dmb_class5_v1_medium';

interface MediumContextValue {
  medium: StudyMedium;
  setMedium: (next: StudyMedium) => void;
}

const MediumContext = createContext<MediumContextValue>({
  medium: 'both',
  setMedium: () => {},
});

function loadInitialMedium(): StudyMedium {
  try {
    const raw = localStorage.getItem(MEDIUM_KEY);
    if (raw === 'te' || raw === 'en' || raw === 'both') return raw;
  } catch {
    // Ignore storage access errors
  }
  return 'both';
}

export const MediumProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [medium, setMediumState] = useState<StudyMedium>(loadInitialMedium);

  const setMedium = useCallback((next: StudyMedium) => {
    stopSpeech();
    setMediumState(next);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(MEDIUM_KEY, medium);
    } catch {
      // Ignore storage quota errors
    }
  }, [medium]);

  return (
    <MediumContext.Provider value={{medium, setMedium}}>
      {children}
    </MediumContext.Provider>
  );
};

export function useMedium(): MediumContextValue {
  return useContext(MediumContext);
}
