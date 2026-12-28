import React from 'react';
import {useMedium} from '../hooks/useMedium';
import {playChime} from '../lib/audio';
import type {StudyMedium} from '../lib/bilingual';

const OPTIONS: {id: StudyMedium; label: string; shortLabel: string; aria: string}[] = [
  {id: 'te', label: 'తెలుగు', shortLabel: 'తెలుగు', aria: 'తెలుగు మాధ్యమం'},
  {id: 'en', label: 'English', shortLabel: 'English', aria: 'English medium'},
  {id: 'both', label: 'రెండూ (Both)', shortLabel: 'రెండూ', aria: 'Both Telugu and English'},
];

export const MediumSwitch: React.FC<{compact?: boolean}> = ({compact = false}) => {
  const {medium, setMedium} = useMedium();

  return (
    <div
      role="radiogroup"
      aria-label="Study medium (మాధ్యమం)"
      className={`grid grid-cols-3 gap-1 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] ${
        compact ? 'p-1' : 'p-1.5'
      }`}
    >
      {OPTIONS.map((opt) => {
        const active = medium === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt.aria}
            onClick={() => {
              if (!active) {
                playChime('tap');
                setMedium(opt.id);
              }
            }}
            className={`flex items-center justify-center rounded-xl font-extrabold transition cursor-pointer whitespace-nowrap ${
              compact ? 'min-h-[36px] px-2 text-xs' : 'min-h-[40px] px-2.5 text-xs sm:text-sm'
            } ${
              active
                ? 'bg-[#1b7a45] text-white shadow-sm'
                : 'text-[#234d3a] hover:bg-white/80'
            }`}
          >
            <span className="sm:hidden">{opt.shortLabel}</span>
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
