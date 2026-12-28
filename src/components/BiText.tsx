import {Pause, Play, Volume2} from 'lucide-react';
import React, {useId} from 'react';
import {useMedium} from '../hooks/useMedium';
import {useSpeechState} from '../hooks/useSpeechState';
import {isSpeechActiveFor, speakText} from '../lib/audio';
import {hasBi, splitBi} from '../lib/bilingual';
import type {AppLang} from '../types/curriculum';
import {SpeakButton} from './SpeakButton';

interface BiTextProps {
  text?: string;
  /** Optional class for the Telugu secondary line in 'both' mode. */
  teClassName?: string;
  /** Render inline (with ' · ') instead of stacked lines when used inside compact pills/buttons. */
  inline?: boolean;
}

export const BiText: React.FC<BiTextProps> = ({
  text,
  teClassName = 'text-[#235c40] font-semibold opacity-95',
  inline = false,
}) => {
  const {medium} = useMedium();
  if (!text) return null;
  if (!hasBi(text)) return <>{text}</>;

  const {en, te} = splitBi(text);
  if (medium === 'te') return <>{te || en}</>;
  if (medium === 'en') return <>{en || te}</>;

  if (inline) {
    return (
      <>
        <span>{en}</span>
        {te && <span className={`ml-1.5 ${teClassName}`}>· {te}</span>}
      </>
    );
  }

  return (
    <span className="block">
      <span className="block">{en}</span>
      {te && <span className={`block mt-0.5 text-[0.9em] leading-snug ${teClassName}`}>{te}</span>}
    </span>
  );
};

interface BiSpeakButtonProps {
  text: string;
  fallbackLang?: AppLang;
  onToast?: (msg: string) => void;
  size?: 'sm' | 'md';
  showSpeed?: boolean;
  labelEn?: string;
  labelTe?: string;
}

const MiniLangSpeak: React.FC<{
  tag: 'EN' | 'TE';
  text: string;
  lang: AppLang;
  onToast?: (msg: string) => void;
}> = ({tag, text, lang, onToast}) => {
  const sourceId = useId();
  const speech = useSpeechState();
  const clean = text.trim();
  const isActive = isSpeechActiveFor(speech, sourceId, clean, lang);
  const isPlaying = isActive && speech.status === 'playing';
  const isPaused = isActive && speech.status === 'paused';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speakText(text, lang, onToast, {sourceId, toggle: true});
      }}
      aria-label={tag === 'TE' ? 'తెలుగులో వినండి' : 'Listen in English'}
      title={tag === 'TE' ? 'తెలుగులో వినండి' : 'Listen in English'}
      aria-pressed={isActive}
      className={`inline-flex items-center gap-1 rounded-xl border px-2 min-h-[36px] text-[11px] font-extrabold active:scale-95 transition whitespace-nowrap shrink-0 cursor-pointer ${
        isPlaying
          ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
          : isPaused
            ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700]'
            : tag === 'TE'
              ? 'bg-[#eaf6ef] border-[#9fd0b4] text-[#155734] hover:bg-[#d7efdf]'
              : 'bg-[#edf5ff] border-[#a6c9eb] text-[#184f80] hover:bg-[#dbeeff]'
      }`}
    >
      {isPlaying ? (
        <Pause className="h-3.5 w-3.5 fill-current shrink-0" />
      ) : isPaused ? (
        <Play className="h-3.5 w-3.5 fill-current shrink-0" />
      ) : (
        <Volume2 className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{tag}</span>
    </button>
  );
};

export const BiSpeakButton: React.FC<BiSpeakButtonProps> = ({
  text,
  fallbackLang = 'en-IN',
  onToast,
  size = 'sm',
  showSpeed = false,
  labelEn,
  labelTe,
}) => {
  const {medium} = useMedium();

  if (!hasBi(text)) {
    return (
      <SpeakButton
        text={text}
        lang={fallbackLang}
        onToast={onToast}
        size={size}
        showSpeed={showSpeed}
        label={fallbackLang === 'te-IN' ? labelTe : labelEn}
      />
    );
  }

  const {en, te} = splitBi(text);

  if (medium === 'te') {
    return (
      <SpeakButton
        text={te || en}
        lang={te ? 'te-IN' : 'en-IN'}
        onToast={onToast}
        size={size}
        showSpeed={showSpeed}
        label={labelTe}
      />
    );
  }

  if (medium === 'en') {
    return (
      <SpeakButton
        text={en || te}
        lang={en ? 'en-IN' : 'te-IN'}
        onToast={onToast}
        size={size}
        showSpeed={showSpeed}
        label={labelEn}
      />
    );
  }

  return (
    <div className="inline-flex items-center gap-1 shrink-0">
      {en && <MiniLangSpeak tag="EN" text={en} lang="en-IN" onToast={onToast} />}
      {te && <MiniLangSpeak tag="TE" text={te} lang="te-IN" onToast={onToast} />}
    </div>
  );
};
