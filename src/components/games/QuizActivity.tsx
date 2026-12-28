import {Eye, EyeOff} from 'lucide-react';
import React, {useState} from 'react';
import {useMedium} from '../../hooks/useMedium';
import {playChime, speakText} from '../../lib/audio';
import {biSpeak, hasBi} from '../../lib/bilingual';
import type {AppLang, QuizQuestion} from '../../types/curriculum';
import {BiSpeakButton, BiText} from '../BiText';

interface QuizActivityProps {
  title: string;
  instruction?: string;
  questions: QuizQuestion[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const QuizActivity: React.FC<QuizActivityProps> = ({
  title,
  instruction,
  questions,
  lang,
  onComplete,
  onToast,
}) => {
  const {medium} = useMedium();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];
  const isBi = hasBi(title) || hasBi(q?.prompt);
  const useTe = isBi ? medium === 'te' : lang === 'te-IN';

  const handleChoose = (optIdx: number) => {
    if (finished || picked === q.correctIndex) return;
    if (optIdx === q.correctIndex) {
      setPicked(optIdx);
      playChime('success');
      const sp = biSpeak(q.options[optIdx], medium, lang);
      speakText(sp.text, sp.lang, onToast);
      setTimeout(() => {
        if (idx + 1 >= questions.length) {
          setFinished(true);
          onComplete();
        } else {
          setIdx((p) => p + 1);
          setPicked(null);
        }
      }, 800);
    } else {
      playChime('retry');
      setShakeIdx(optIdx);
      setTimeout(() => setShakeIdx(null), 350);
    }
  };

  if (finished) {
    return (
      <div className="rounded-[22px] bg-white p-6 text-center shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-3">
        <div className="text-5xl">🎉</div>
        <h3 className="text-2xl font-extrabold text-[#1b7a45]">
          {useTe ? 'శభాష్! చాలా బాగా చేశావు!' : 'Well done! Quiz complete!'}
        </h3>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setFinished(false);
          }}
          className="rounded-2xl bg-[#ffc83d] px-5 py-2.5 text-sm font-extrabold text-[#4a3200] shadow-[0_3px_0_#d89d00] cursor-pointer"
        >
          {useTe ? 'మళ్ళీ ఆడు' : 'Try again'}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-lg font-extrabold text-[#1b7a45]">
            <BiText text={title} />
          </h3>
          {instruction && (
            <p className="text-sm text-[#355246] mt-0.5">
              <BiText text={instruction} />
            </p>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold border transition cursor-pointer whitespace-nowrap ${
              showKey
                ? 'bg-[#fff3cd] border-[#f0c36d] text-[#6d4c00]'
                : 'bg-[#f6fbf7] border-[#cfe0d5] text-[#2b5240] hover:bg-[#e6f4ea]'
            }`}
            title={useTe ? 'ఉపాధ్యాయుల జవాబుల కీ' : 'Teacher Answer Key'}
          >
            {showKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            <span>
              {showKey ? (useTe ? 'దాచు' : 'Hide Key') : useTe ? 'జవాబులు' : 'Answer Key'}
            </span>
          </button>
          <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-extrabold text-[#1b7a45]">
            {idx + 1} / {questions.length}
          </span>
        </div>
      </div>

      <div className="rounded-2xl bg-[#f5fbf7] p-4 flex items-center gap-3">
        {q.emoji && <span className="text-4xl shrink-0">{q.emoji}</span>}
        <div className="flex-1 text-base sm:text-lg font-extrabold text-[#17302b] whitespace-pre-line">
          <BiText text={q.prompt} />
        </div>
        <BiSpeakButton text={q.prompt} fallbackLang={lang} onToast={onToast} size="sm" />
      </div>

      <div className="space-y-2.5">
        {q.options.map((opt, oi) => {
          const isRight = picked === oi && oi === q.correctIndex;
          const revealRight = showKey && oi === q.correctIndex;
          return (
            <button
              key={oi}
              type="button"
              onClick={() => handleChoose(oi)}
              className={`w-full rounded-2xl border-2 px-4 py-3.5 text-left text-base sm:text-lg font-bold transition cursor-pointer flex items-center justify-between gap-2 ${
                isRight || revealRight
                  ? 'border-[#1b7a45] bg-[#d6f2de] text-[#114e2b]'
                  : shakeIdx === oi
                    ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                    : 'border-[#cfe0d5] bg-white text-[#17302b] hover:border-[#1b7a45] shadow-[0_3px_0_rgba(27,122,69,0.12)]'
              }`}
            >
              <span className="min-w-0">
                <BiText text={opt} />
              </span>
              {(isRight || revealRight) && <span className="shrink-0">{isRight ? '⭐' : '✅'}</span>}
            </button>
          );
        })}
      </div>

      {(showKey || picked === q.correctIndex) && q.explanation && (
        <div className="rounded-xl border border-[#f0c36d] bg-[#fff8e1] px-3.5 py-2.5 text-xs font-bold text-[#6d4c00] leading-relaxed flex items-start gap-2">
          <span className="shrink-0">💡</span>
          <span className="min-w-0 flex-1">
            <BiText text={q.explanation} teClassName="text-[#5e4200] font-semibold" />
          </span>
        </div>
      )}
    </div>
  );
};
