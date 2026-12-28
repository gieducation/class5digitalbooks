import React, {useState} from 'react';
import {useMedium} from '../../hooks/useMedium';
import {playChime} from '../../lib/audio';
import {assetUrl} from '../../lib/assetUrl';
import {bi, biPlain, hasBi, splitBi} from '../../lib/bilingual';
import type {AppLang, ReadingPassage} from '../../types/curriculum';
import {BiSpeakButton, BiText} from '../BiText';

interface ReadingActivityProps {
  title: string;
  passage: ReadingPassage;
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const ReadingActivity: React.FC<ReadingActivityProps> = ({
  title,
  passage,
  lang,
  onComplete,
  onToast,
}) => {
  const {medium} = useMedium();
  const [answered, setAnswered] = useState<Record<string, boolean>>({});
  const [shake, setShake] = useState<string | null>(null);

  const isBiPassage =
    hasBi(passage.title) || passage.lines.some((line) => hasBi(line));

  const combinedSpeakText = isBiPassage
    ? bi(
        [passage.title, ...passage.lines].map((s) => splitBi(s).en).filter(Boolean).join('. '),
        [passage.title, ...passage.lines].map((s) => splitBi(s).te).filter(Boolean).join('. '),
      )
    : `${passage.title}. ${passage.lines.join(' ')}`;

  const pick = (qid: string, oi: number, correctIdx: number) => {
    if (answered[qid]) return;
    if (oi === correctIdx) {
      const next = {...answered, [qid]: true};
      setAnswered(next);
      playChime('success');
      if (Object.keys(next).length === passage.questions.length) {
        onComplete();
      }
    } else {
      playChime('retry');
      setShake(`${qid}-${oi}`);
      setTimeout(() => setShake(null), 350);
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-extrabold text-[#1b7a45] min-w-0">
          <BiText text={title} />
        </h3>
        <BiSpeakButton
          text={combinedSpeakText}
          fallbackLang={lang}
          onToast={onToast}
          size="sm"
          showSpeed
        />
      </div>

      <div className="rounded-2xl border-2 border-[#cbe5d4] bg-[#f4fbf6] p-4 space-y-2">
        <h4 className="text-xl font-extrabold text-[#1b7a45]">
          <BiText text={passage.title} />
        </h4>
        {passage.image && (
          <img
            src={assetUrl(passage.image)}
            alt={biPlain(passage.title, medium)}
            className="mx-auto max-h-48 rounded-xl object-contain bg-white border border-[#dceae1]"
          />
        )}
        <div className="space-y-1.5 text-sm sm:text-base font-semibold leading-relaxed text-[#17302b]">
          {passage.lines.map((line, i) => (
            <p key={i}>
              <BiText text={line} />
            </p>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {passage.questions.map((q) => {
          const ok = !!answered[q.id];
          return (
            <div key={q.id} className="rounded-2xl border border-[#d4e5da] bg-[#fafdfa] p-3 space-y-2">
              <div className="text-sm font-extrabold text-[#17302b]">
                <BiText text={q.prompt} />
              </div>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => pick(q.id, oi, q.correctIndex)}
                    className={`rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition cursor-pointer text-left ${
                      ok && oi === q.correctIndex
                        ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                        : shake === `${q.id}-${oi}`
                          ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                          : 'border-[#c8dfd0] bg-white text-[#17302b]'
                    }`}
                  >
                    <BiText
                      text={opt}
                      teClassName={ok && oi === q.correctIndex ? 'text-[#e6f7ec]' : 'text-[#235c40] font-semibold opacity-95'}
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
