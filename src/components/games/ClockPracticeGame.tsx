import {Eye, EyeOff} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {useMedium} from '../../hooks/useMedium';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang} from '../../types/curriculum';
import {BiSpeakButton, BiText} from '../BiText';

export interface ClockPracticeTask {
  id: string;
  hour: number;
  minute: number;
  second: number;
  prompt?: string;
}

interface ClockPracticeGameProps {
  title: string;
  instruction: string;
  tasks: ClockPracticeTask[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

function fmtTime(h: number, m: number, s: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${h} : ${pad(m)} : ${pad(s)}`;
}

function AnalogClockSvg({hour, minute, second}: {hour: number; minute: number; second: number}) {
  const cx = 110;
  const cy = 110;
  const r = 92;

  // Hand angles (0° = 12 o'clock)
  const secAngle = second * 6;
  const minAngle = minute * 6 + second * 0.1;
  const hrAngle = (hour % 12) * 30 + minute * 0.5;

  const toXY = (deg: number, len: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {x: cx + Math.cos(rad) * len, y: cy + Math.sin(rad) * len};
  };

  const hrEnd = toXY(hrAngle, 48);
  const minEnd = toXY(minAngle, 67);
  const secEnd = toXY(secAngle, 76);

  return (
    <svg viewBox="0 0 220 220" className="mx-auto h-52 w-52 sm:h-56 sm:w-56 drop-shadow-sm" aria-label={`Clock showing ${fmtTime(hour, minute, second)}`}>
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={r + 8} fill="#1b7a45" />
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#d4e8db" strokeWidth="3" />

      {/* 60 minute ticks */}
      {Array.from({length: 60}).map((_, i) => {
        const isHour = i % 5 === 0;
        const p1 = toXY(i * 6, isHour ? r - 10 : r - 6);
        const p2 = toXY(i * 6, r - 2);
        return (
          <line
            key={i}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={isHour ? '#17302b' : '#9ab3a6'}
            strokeWidth={isHour ? 2.8 : 1.2}
            strokeLinecap="round"
          />
        );
      })}

      {/* 12..1 numerals */}
      {Array.from({length: 12}).map((_, idx) => {
        const num = idx === 0 ? 12 : idx;
        const pos = toXY(idx * 30, r - 22);
        return (
          <text
            key={num}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#17302b"
            fontSize="14"
            fontWeight="800"
          >
            {num}
          </text>
        );
      })}

      {/* Hour hand (short green) */}
      <line
        x1={cx}
        y1={cy}
        x2={hrEnd.x}
        y2={hrEnd.y}
        stroke="#1b7a45"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Minute hand (medium blue) */}
      <line
        x1={cx}
        y1={cy}
        x2={minEnd.x}
        y2={minEnd.y}
        stroke="#2466a8"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Second hand (thin red) */}
      <line
        x1={cx}
        y1={cy}
        x2={secEnd.x}
        y2={secEnd.y}
        stroke="#dc2626"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Center cap */}
      <circle cx={cx} cy={cy} r="6" fill="#ffc83d" stroke="#17302b" strokeWidth="2" />
    </svg>
  );
}

export const ClockPracticeGame: React.FC<ClockPracticeGameProps> = ({
  title,
  instruction,
  tasks,
  lang,
  onComplete,
  onToast,
}) => {
  const {medium} = useMedium();
  const useTe = medium === 'te';
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [shakeOpt, setShakeOpt] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [finished, setFinished] = useState(false);

  const task = tasks[idx] ?? tasks[0];
  const answer = fmtTime(task.hour, task.minute, task.second);

  // Deterministic distractors per clock task (no Math.random flicker on render)
  const options = useMemo(() => {
    const h = task.hour;
    const m = task.minute;
    const s = task.second;
    const alt1 = fmtTime((h % 12) + 1, m, s);
    const alt2 = fmtTime(h, (m + 10) % 60, s);
    const alt3 = fmtTime(h, m, (s + 15) % 60);
    const unique = Array.from(new Set([answer, alt1, alt2, alt3]));
    const shift = idx % unique.length;
    return unique.slice(shift).concat(unique.slice(0, shift));
  }, [task.hour, task.minute, task.second, answer, idx]);

  const handleChoose = (opt: string) => {
    if (finished || picked === answer) return;
    if (opt === answer) {
      setPicked(opt);
      playChime('success');
      if (useTe) {
        speakText(`${task.hour} గంటల ${task.minute} నిమిషాల ${task.second} సెకన్లు`, 'te-IN', onToast);
      } else {
        speakText(`${task.hour} hours ${task.minute} minutes ${task.second} seconds`, 'en-IN', onToast);
      }
      setTimeout(() => {
        if (idx + 1 >= tasks.length) {
          setFinished(true);
          onComplete();
        } else {
          setIdx((p) => p + 1);
          setPicked(null);
        }
      }, 850);
    } else {
      playChime('retry');
      setShakeOpt(opt);
      setTimeout(() => setShakeOpt(null), 350);
    }
  };

  if (finished) {
    return (
      <div className="rounded-[22px] bg-white p-6 text-center shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-3">
        <div className="text-5xl">🕒</div>
        <h3 className="text-2xl font-extrabold text-[#1b7a45]">
          {useTe ? 'శభాష్! అన్ని గడియారాలు సరిగ్గా చదివావు!' : `Well done! All ${tasks.length} clocks read correctly!`}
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
          {useTe ? 'మళ్ళీ ఆడు' : 'Practice again'}
        </button>
      </div>
    );
  }

  const promptText =
    task.prompt ??
    (medium === 'te'
      ? 'ఈ గడియారం చూపుతున్న సమయం (గం : ని : సె) ఎంత?'
      : medium === 'en'
        ? 'What time (H : M : S) does this clock show?'
        : 'What time (H : M : S) does this clock show?\n⟪te⟫ఈ గడియారం చూపుతున్న సమయం (గం : ని : సె) ఎంత?');

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-lg font-extrabold text-[#1b7a45]">
            <BiText text={title} />
          </h3>
          <p className="text-xs sm:text-sm text-[#355246] mt-0.5">
            <BiText text={instruction} />
          </p>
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
            <span>{showKey ? (useTe ? 'దాచు' : 'Hide Key') : useTe ? 'జవాబులు' : 'Answer Key'}</span>
          </button>
          <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-extrabold text-[#1b7a45]">
            {idx + 1} / {tasks.length}
          </span>
        </div>
      </div>

      <div className="rounded-2xl bg-[#f5fbf7] border border-[#d6e8dc] p-4 space-y-2.5">
        <AnalogClockSvg hour={task.hour} minute={task.minute} second={task.second} />
        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-extrabold">
          <span className="inline-flex items-center gap-1 text-[#1b7a45]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1b7a45]" />{' '}
            {medium === 'te' ? 'గంటలు' : medium === 'en' ? 'Hour' : 'Hour (గంటలు)'}
          </span>
          <span className="inline-flex items-center gap-1 text-[#2466a8]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2466a8]" />{' '}
            {medium === 'te' ? 'నిమిషాలు' : medium === 'en' ? 'Minute' : 'Minute (నిమిషాలు)'}
          </span>
          <span className="inline-flex items-center gap-1 text-[#dc2626]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />{' '}
            {medium === 'te' ? 'సెకన్లు' : medium === 'en' ? 'Second' : 'Second (సెకన్లు)'}
          </span>
        </div>
        <div className="flex items-center justify-center gap-2 pt-1">
          <div className="text-sm font-extrabold text-[#17302b] text-center">
            <BiText text={promptText} />
          </div>
          <BiSpeakButton text={promptText} fallbackLang={lang} onToast={onToast} size="sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {options.map((opt) => {
          const isCorrect = opt === answer;
          const isPickedRight = picked === opt && isCorrect;
          const revealKey = showKey && isCorrect;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(opt)}
              className={`rounded-2xl border-2 px-3 py-3.5 text-center text-base sm:text-lg font-extrabold tabular-nums transition cursor-pointer ${
                isPickedRight || revealKey
                  ? 'border-[#1b7a45] bg-[#d6f2de] text-[#114e2b]'
                  : shakeOpt === opt
                    ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                    : 'border-[#cfe0d5] bg-white text-[#17302b] hover:border-[#1b7a45] shadow-[0_3px_0_rgba(27,122,69,0.12)]'
              }`}
            >
              {opt} {(isPickedRight || revealKey) && '✅'}
            </button>
          );
        })}
      </div>

      {showKey && (
        <div className="rounded-xl border border-[#f0c36d] bg-[#fff8e1] px-3 py-2 text-xs font-bold text-[#6d4c00]">
          {useTe ? (
            <>
              💡 కీ: గంటల ముల్లు <strong>{task.hour}</strong>, నిమిషాల ముల్లు <strong>{task.minute}</strong> ({Math.round(task.minute / 5) || 12} వద్ద), సెకన్ల ముల్లు <strong>{task.second}</strong> → <strong>{answer}</strong>
            </>
          ) : (
            <>
              💡 Key: Hour hand at <strong>{task.hour}</strong>, minute hand at <strong>{task.minute}</strong> ({Math.round(task.minute / 5) || 12} mark), second hand at <strong>{task.second}</strong> → <strong>{answer}</strong>
            </>
          )}
        </div>
      )}
    </div>
  );
};
