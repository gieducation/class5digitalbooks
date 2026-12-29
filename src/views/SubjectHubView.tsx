import {BookOpen, ChevronDown, ChevronUp, FileUp, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {BiText} from '../components/BiText';
import {MediumSwitch} from '../components/MediumSwitch';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import {bi} from '../lib/bilingual';
import type {SelfCheckLevel, SemesterId, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  misconceptionCount?: number;
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
}

const META: Record<
  SubjectId,
  {
    title: string;
    subtitle: string;
    emoji: string;
    accent: string;
    batchHint: string;
    sourceBook: string;
    pageCountLabel: string;
  }
> = {
  telugu: {
    title: 'తెలుగు — 5వ తరగతి',
    subtitle: 'తెలుగు · సెమిస్టర్ – 2 (TB & WB సిద్ధంగా ఉంది)',
    emoji: '📖',
    accent: 'from-[#1b7a45] to-[#269658]',
    batchHint: 'Class 5 Sem-2 Telugu TB & WB',
    sourceBook: 'AP SCERT Class 5 Sem-2 Telugu TB & WB PDFs',
    pageCountLabel: 'ఒక్కో పాఠం',
  },
  english: {
    title: 'English — Class 5',
    subtitle: 'English · Semester 2 (TB & WB Ready)',
    emoji: '🔤',
    accent: 'from-[#2466a8] to-[#3480cb]',
    batchHint: 'Class 5 Sem-2 English TB & WB',
    sourceBook: 'AP SCERT Class 5 Sem-2 English TB & WB PDFs',
    pageCountLabel: '1 unit at a time',
  },
  maths: {
    title: 'Maths — 5వ తరగతి (గణితం)',
    subtitle: 'గణితం · సెమిస్టర్ – 2 (TB & WB సిద్ధంగా ఉంది)',
    emoji: '🔢',
    accent: 'from-[#d43f73] to-[#e45c8a]',
    batchHint: 'Class 5 Sem-2 Maths TB & WB',
    sourceBook: 'AP SCERT Class 5 Sem-2 Maths TB & WB PDFs',
    pageCountLabel: '1 unit at a time',
  },
  evs: {
    title: 'EVS — పరిసరాల విజ్ఞానం',
    subtitle: 'పరిసరాల విజ్ఞానం · సెమిస్టర్ – 2 (TB & WB సిద్ధంగా ఉంది)',
    emoji: '🌿',
    accent: 'from-[#0f766e] to-[#14b8a6]',
    batchHint: 'Class 5 Sem-2 EVS TB & WB',
    sourceBook: 'AP SCERT Class 5 Sem-2 EVS TB & WB PDFs',
    pageCountLabel: '1 lesson at a time',
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  misconceptionCount = 0,
  completedMap,
  levels,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const [semester, setSemester] = useState<SemesterId>('sem2');
  const [hubMode, setHubMode] = useState<'tb' | 'wb'>('tb');
  const [showMoreTe, setShowMoreTe] = useState(false);
  const m = META[subject];
  const semLessons = lessons.filter((l) => (l.semester ?? 'sem2') === semester);
  const sem2Count = lessons.filter((l) => (l.semester ?? 'sem2') === 'sem2').length;
  const sem1Count = lessons.filter((l) => l.semester === 'sem1').length;

  const tbReadyCount = semLessons.filter((l) => !!getTextbookLesson(l.id)).length;
  const totalTbSteps = semLessons.reduce((acc, l) => {
    const tb = getTextbookLesson(l.id);
    return acc + (tb ? getTextbookStepCount(l.id) : 0);
  }, 0);
  const doneTbSteps = semLessons.reduce((acc, l) => {
    const tb = getTextbookLesson(l.id);
    if (!tb) return acc;
    return (
      acc +
      tb.steps.filter((s) => s.card.type !== 'continued' && completedMap[`tb:${l.id}:${s.id}`]).length
    );
  }, 0);
  const tbPct = totalTbSteps > 0 ? Math.round((doneTbSteps / totalTbSteps) * 100) : 0;

  const totalSteps = semLessons.reduce((acc, l) => acc + l.steps.length, 0);
  const doneSteps = semLessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Subject Hero Header */}
      <section className={`rounded-[24px] bg-gradient-to-r ${m.accent} p-5 text-white shadow-md`}>
        <div className="flex items-center gap-3.5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            {m.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-tight">{m.title}</h2>
            <p className="text-xs font-medium text-white/90 mt-0.5">
              {semLessons.length > 0
                ? `${semester === 'sem2' ? 'సెమిస్టర్ – 2' : 'సెమిస్టర్ – 1'} · ${semLessons.length} పాఠాలు (TB & WB)`
                : m.subtitle}
            </p>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-white/90 w-7">TB</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-[#9ad0ff] transition-all"
                    style={{width: `${tbPct}%`}}
                  />
                </div>
                <span className="text-[11px] font-extrabold whitespace-nowrap tabular-nums">
                  {tbPct}% ({doneTbSteps}/{totalTbSteps})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-white/90 w-7">WB</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-[#ffc83d] transition-all"
                    style={{width: `${pct}%`}}
                  />
                </div>
                <span className="text-[11px] font-extrabold whitespace-nowrap tabular-nums">
                  {pct}% ({doneSteps}/{totalSteps})
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Semester Switcher (Sem-1 on left, Sem-2 on right; Sem-2 active by default) */}
      <div
        role="tablist"
        aria-label="సెమిస్టర్"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#d6e4dc] bg-white p-1.5 shadow-sm"
      >
        <button
          type="button"
          role="tab"
          aria-selected={semester === 'sem1'}
          onClick={() => setSemester('sem1')}
          className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            semester === 'sem1'
              ? 'bg-[#0d734c] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-[#eef6f1]'
          }`}
        >
          <span>సెమిస్టర్ – 1</span>
          <span className={`text-[11px] tabular-nums ${semester === 'sem1' ? 'text-white/90' : 'text-[#5a7568]'}`}>
            ({sem1Count > 0 ? sem1Count : 'త్వరలో'})
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={semester === 'sem2'}
          onClick={() => setSemester('sem2')}
          className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            semester === 'sem2'
              ? 'bg-[#0d734c] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-[#eef6f1]'
          }`}
        >
          <span>సెమిస్టర్ – 2</span>
          <span className={`text-[11px] tabular-nums ${semester === 'sem2' ? 'text-white/90' : 'text-[#5a7568]'}`}>
            ({sem2Count > 0 ? sem2Count : 'ప్రస్తుతం'})
          </span>
        </button>
      </div>

      {/* 3-way Medium Switch for bilingual subjects (Maths & EVS) */}
      {(subject === 'maths' || subject === 'evs') && (
        <div className="space-y-1">
          <MediumSwitch />
        </div>
      )}

      {/* Textbook / Workbook Mode Switcher */}
      <div
        role="tablist"
        aria-label="పుస్తక విభాగం"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'tb'}
          onClick={() => setHubMode('tb')}
          className={`flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-xl py-2.5 px-2.5 text-center text-xs sm:text-sm font-extrabold leading-tight transition cursor-pointer ${
            hubMode === 'tb'
              ? 'bg-[#2466a8] text-white shadow-sm'
              : 'text-[#2c4f6e] hover:bg-white/70'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span className="min-w-0">పాఠ్యపుస్తకం (TB{tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'wb'}
          onClick={() => setHubMode('wb')}
          className={`flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-xl py-2.5 px-2.5 text-center text-xs sm:text-sm font-extrabold leading-tight transition cursor-pointer ${
            hubMode === 'wb'
              ? 'bg-[#1b7a45] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-white/70'
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" />
          <span className="min-w-0">వర్క్‌బుక్ (WB{semLessons.length > 0 ? ` · ${semLessons.length}` : ''})</span>
        </button>
      </div>

      {/* Compact uniform Front Matter quick bar for all 4 subjects */}
      {subject === 'telugu' && onOpenFrontMatter && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {[
              {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
              {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
              {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
              {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenFrontMatter(item.id)}
                className="flex min-h-[42px] sm:flex-auto min-w-0 items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-3 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer"
              >
                <span className="shrink-0">{item.emoji}</span>
                <span className="break-words">{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowMoreTe((v) => !v)}
              aria-expanded={showMoreTe}
              className="col-span-2 sm:col-span-1 flex min-h-[42px] sm:flex-initial items-center justify-center gap-1 rounded-2xl border border-[#b9dfc6] bg-[#eef8f1] px-3.5 py-2 text-xs font-extrabold leading-tight text-[#1b7a45] hover:bg-[#dff2e6] transition cursor-pointer"
            >
              <span>మరిన్ని</span>
              {showMoreTe ? <ChevronUp className="h-3.5 w-3.5 shrink-0" /> : <ChevronDown className="h-3.5 w-3.5 shrink-0" />}
            </button>
          </div>
          {showMoreTe && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-2xl border border-[#d4e8db] bg-[#f4fbf6] p-2.5">
              {[
                {id: 'preface', emoji: '⚖️', label: 'రాజ్యాంగం & RTE'},
                {id: 'songs', emoji: 'flag', label: 'గీతాలు, ప్రతిజ్ఞ'},
                {id: 'gandhi', emoji: '🕊️', label: 'NEP & గాంధీజీ'},
                {id: 'goals', emoji: '🎯', label: 'పాఠ్య లక్ష్యాలు'},
                {id: 'outcomes', emoji: '🌟', label: 'అభ్యసన ఫలితాలు'},
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenFrontMatter(item.id)}
                  className="flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[#d4e8db] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer"
                >
                  {item.emoji === 'flag' ? (
                    <svg viewBox="0 0 30 20" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
                      <rect width="30" height="6.6667" fill="#FF9933" />
                      <rect y="6.6667" width="30" height="6.6666" fill="#FFFFFF" />
                      <rect y="13.3333" width="30" height="6.6667" fill="#138808" />
                      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
                    </svg>
                  ) : (
                    <span className="shrink-0">{item.emoji}</span>
                  )}
                  <span className="break-words">{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* English / Maths / EVS uniform compact quick front-matter bar */}
      {subject !== 'telugu' && onOpenFrontMatter && (
        <div
          className={`grid gap-2 ${
            subject === 'evs'
              ? 'grid-cols-1 sm:grid-cols-3'
              : subject === 'maths'
                ? 'grid-cols-2 sm:grid-cols-4'
                : 'grid-cols-2 sm:flex sm:flex-wrap'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenFrontMatter(`${subject === 'english' ? 'en' : subject === 'maths' ? 'ma' : 'evs'}-index`)}
            className="flex min-h-[44px] min-w-0 sm:flex-auto items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
          >
            <span className="shrink-0">📑</span>
            <span className="min-w-0">
              {subject === 'english' ? (
                'Contents'
              ) : (
                <BiText text={bi('Contents', 'విషయసూచిక')} />
              )}
            </span>
          </button>
          {subject === 'maths' && (
            <>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('ma-goals')}
                className="flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
              >
                <span className="shrink-0">🎯</span>
                <span className="min-w-0">
                  <BiText text={bi('NEP & Goals', 'NEP లక్ష్యాలు')} />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('ma-mindmap')}
                className="flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
              >
                <span className="shrink-0">🧠</span>
                <span className="min-w-0">
                  <BiText text={bi('Mind Map', 'భావనాపటం')} />
                </span>
              </button>
            </>
          )}
          {subject === 'evs' && (
            <button
              type="button"
              onClick={() => onOpenFrontMatter('evs-mindmap')}
              className="flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
            >
              <span className="shrink-0">🧠</span>
              <span className="min-w-0">
                <BiText text={bi('Mind Map & Posters', 'భావనాపటం & పోస్టర్లు')} />
              </span>
            </button>
          )}
          {subject === 'english' && (
            <>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-goals')}
                className="flex min-h-[44px] min-w-0 sm:flex-auto items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
              >
                <span className="shrink-0">🎯</span>
                <span>NEP & Goals</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-mindmap')}
                className="flex min-h-[44px] min-w-0 sm:flex-auto items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
              >
                <span className="shrink-0">🧠</span>
                <span>Mind Map</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-duties')}
                className="flex min-h-[44px] min-w-0 sm:flex-auto items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
              >
                <span className="shrink-0">⚖️</span>
                <span>Duties & RTE</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onOpenFrontMatter('songs')}
            className="flex min-h-[44px] min-w-0 sm:flex-auto items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2 text-center text-xs font-extrabold leading-tight text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer overflow-hidden"
          >
            <svg viewBox="0 0 30 20" className="h-3 w-[18px] rounded-[2px] shrink-0" aria-hidden="true">
              <rect width="30" height="6.6667" fill="#FF9933" />
              <rect y="6.6667" width="30" height="6.6666" fill="#FFFFFF" />
              <rect y="13.3333" width="30" height="6.6667" fill="#138808" />
              <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
            </svg>
            <span className="min-w-0">
              {subject === 'english' ? (
                'Anthem'
              ) : (
                <BiText text={bi('Songs & Pledge', 'గీతాలు & ప్రతిజ్ఞ')} />
              )}
            </span>
          </button>
        </div>
      )}

      {/* Misconceptions Button */}
      <button
        type="button"
        onClick={() => onOpenMisconceptions(subject)}
        className="w-full flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-left text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
      >
        <span>
          💡 అపోహల పోస్టర్లు{misconceptionCount > 0 ? ` (${misconceptionCount})` : ''}
        </span>
        <span className="rounded-lg bg-white px-2 py-0.5 text-xs border border-[#f2c6d5] whitespace-nowrap shrink-0">
          తెరవండి →
        </span>
      </button>

      {/* Ready state when PDF batches have not been uploaded yet */}
      {semLessons.length === 0 ? (
        <section className="rounded-[24px] border-2 border-dashed border-[#b9d9c6] bg-white p-6 text-center space-y-3 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef8f1] text-[#1b7a45]">
            <FileUp className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#17302b]">
              {semester === 'sem1'
                ? 'సెమిస్టర్ – 1 త్వరలో జోడించబడుతుంది'
                : `${hubMode === 'tb' ? 'పాఠ్యపుస్తకం (TB)' : 'వర్క్‌బుక్ (WB)'} · సెమిస్టర్ – 2 సిద్ధంగా ఉంది`}
            </h3>
            <p className="text-xs font-semibold text-[#4a6658] leading-relaxed max-w-md mx-auto">
              {semester === 'sem1'
                ? 'ముందుగా సెమిస్టర్ – 2 పాఠ్యపుస్తకాలు & వర్క్‌బుక్‌లు పూర్తయిన తర్వాత, సెమిస్టర్ – 1 PDFలు ఇక్కడ జోడిస్తాము.'
                : '5వ తరగతి సెమిస్టర్ – 2 PDFలను ఒక్కొక్కటిగా పంపండి. ప్రతి పేజీ చిత్రం తక్కువ సైజులో క్రాప్ చేసి, ఏమీ వదలకుండా TB & WB రెండూ ఇక్కడ చేర్చుతాము.'}
            </p>
          </div>
          {semester === 'sem2' && (
            <div className="rounded-2xl bg-[#f6fbf7] border border-[#d8ece0] px-4 py-3 text-left text-[11px] font-bold text-[#2b5240] space-y-1 max-w-md mx-auto">
              <p>📘 Source: {m.sourceBook}</p>
              <p>🏷️ Plan: {m.batchHint} · Low-size WebP crops</p>
            </div>
          )}
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {semLessons.map((lesson) => {
            const tbLesson = getTextbookLesson(lesson.id);
            const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
            const tbDone = tbLesson
              ? tbLesson.steps.filter(
                  (s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`],
                ).length
              : 0;
            const lDone = lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;
            const lTotal = lesson.steps.length;
            const isComplete =
              hubMode === 'tb' ? tbTotal > 0 && tbDone >= tbTotal : lDone >= lTotal && lTotal > 0;
            const level = levels[lesson.id];
            const openMode: 'tb' | 'wb' = hubMode === 'tb' && tbLesson ? 'tb' : 'wb';

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson, openMode)}
                className={`group text-left flex flex-col justify-between rounded-[22px] border-2 bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)] hover:-translate-y-0.5 transition cursor-pointer ${
                  hubMode === 'tb' && tbLesson
                    ? 'border-[#b9d7f5] hover:border-[#2466a8]'
                    : 'border-[#cbe4d4] hover:border-[#1b7a45]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={hubMode === 'tb' && tbLesson ? 'text-[#1f5c99]' : 'text-[#1b7a45]'}>
                      {lesson.number} · {lesson.focusBadge}
                    </span>
                    <span className="text-[#5a7568] whitespace-nowrap">{lesson.month}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#17302b] leading-snug group-hover:text-[#1b7a45]">
                    <BiText text={lesson.title} inline />
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4f6a5c] line-clamp-2">
                    <BiText text={hubMode === 'tb' && tbLesson ? tbLesson.subtitle : lesson.subtitle} inline />
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[#e8f2ec] text-[11px] font-extrabold">
                  <span className="text-[#2b5240]">
                    {tbLesson
                      ? tbLesson.partStatus === 'partial'
                        ? 'TB పార్ట్ 1 · WB సిద్ధం'
                        : 'TB & WB సిద్ధం'
                      : 'WB & TB సిద్ధం'}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs tabular-nums whitespace-nowrap">
                    {level && <span title={level}>{LEVEL_EMOJI[level]}</span>}
                    {hubMode === 'tb' && tbLesson ? (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#1f5c99]'}>
                        {tbDone}/{tbTotal} 📘
                      </span>
                    ) : (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#876200]'}>
                        {lDone}/{lTotal} {isComplete ? '✅' : '⭐'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}
    </div>
  );
};
