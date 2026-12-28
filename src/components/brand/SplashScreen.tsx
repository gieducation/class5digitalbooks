import React from 'react';
import {useDailyPerson, PersonalityPortrait} from '../../features/personality/PersonalityFeature';
import {BRAND} from '../../lib/brand';

interface SplashScreenProps {
  onDismiss: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onDismiss}) => {
  const {person} = useDailyPerson();
  return (
    <div
      onClick={onDismiss}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onDismiss();
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-y-auto overflow-x-hidden bg-gradient-to-b from-white via-[#eef8f1] to-[#d6eddd] cursor-pointer select-none transition-opacity duration-500"
    >
      <div className="flex min-h-full w-full items-center justify-center px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex w-full max-w-[440px] flex-col items-center justify-center text-center md:max-w-[820px] md:flex-row md:gap-8 lg:max-w-[900px] lg:gap-12">
          {/* Portrait & Daily Personality */}
          <div className="flex flex-col items-center md:w-[44%] md:shrink-0">
            <div className="relative my-1.5 w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px]">
              <PersonalityPortrait
                filename={person.filename}
                name={person.nameEn}
                className="mx-auto max-h-[32dvh] w-auto rounded-3xl bg-white/60 object-contain p-2 drop-shadow-md sm:max-h-[36dvh] md:max-h-[min(54dvh,360px)]"
              />
            </div>

            <div className="mt-1.5 max-w-[320px] text-center">
              <p className="text-[11px] font-bold text-[#1b7a45] sm:text-xs">🌟 నేటి మహనీయులు</p>
              <p className="text-lg font-extrabold leading-tight text-[#17302b] sm:text-xl">
                {person.nameTe}
              </p>
              <p className="text-[11px] font-semibold text-[#4a6658] sm:text-xs">{person.nameEn}</p>
              <p className="mt-0.5 text-xs font-medium leading-snug text-[#2d5a43] sm:text-sm">
                {person.lessonTe}
              </p>
            </div>
          </div>

          {/* School Badge, Brand Title, CTA & Credit */}
          <div className="mt-3 flex w-full flex-col items-center md:mt-0 md:flex-1">
            <div className="mb-2.5 flex items-center gap-2.5 rounded-full border border-[#b9dbc4] bg-white/90 px-4 py-1.5 shadow-sm md:mb-4">
              <img
                src={BRAND.logoImg}
                alt="Digital Mana Badi"
                className="h-7 w-7 rounded-lg object-contain sm:h-8 sm:w-8"
              />
              <span className="text-xs font-bold text-[#1b7a45] sm:text-sm">
                {BRAND.schoolName}
              </span>
            </div>

            <div className="flex w-full max-w-[420px] items-center justify-center gap-2 sm:gap-3">
              <img
                src={BRAND.suriImg}
                alt="సూరి"
                className="h-14 w-[20%] max-w-[76px] object-contain mix-blend-multiply sm:h-16 md:h-20"
              />
              <h1 className="min-w-0 flex-1 text-xl font-extrabold tracking-tight text-[#1b7a45] sm:text-3xl">
                {BRAND.appNameEn}
              </h1>
              <img
                src={BRAND.subbuImg}
                alt="సుబ్బు"
                className="h-14 w-[20%] max-w-[76px] object-contain mix-blend-multiply sm:h-16 md:h-20"
              />
            </div>

            <p className="mt-1 text-sm font-semibold text-[#2d5a43] sm:text-base">
              4th Class · Learn • Play • Grow
            </p>
            <p className="mt-1 text-base font-bold text-[#17302b] sm:text-lg">{BRAND.tagline}</p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              className="mt-4 cursor-pointer rounded-2xl bg-[#1b7a45] px-8 py-2.5 text-base font-bold text-white shadow-[0_4px_0_#135832] transition active:translate-y-0.5 active:shadow-none sm:py-3 md:mt-5"
            >
              ప్రారంభించండి →
            </button>

            <div className="mt-3.5 space-y-0.5 text-center md:mt-5">
              <p className="text-xs font-bold text-[#1b7a45]">
                A work by Godavari Creative Space
              </p>
              <p className="text-[10px] font-medium leading-[1.35] text-[#3b6a4f] sm:text-[11px]">
                Created solely for student learning support,
                <br />
                no ownership claimed over AP SCERT content.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
