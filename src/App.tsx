import {Search, Volume2, VolumeX} from 'lucide-react';
import React, {lazy, Suspense, useCallback, useEffect, useMemo, useState} from 'react';
import {SuriSubbuGuide} from './features/guide/SuriSubbuGuide';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PWAInstallButton, PWAShareButton} from './components/PWAInstallButton';
import {SignatureFooter} from './components/brand/SignatureFooter';
import {SplashScreen} from './components/brand/SplashScreen';
import {ENGLISH_LESSONS, ENGLISH_MISCONCEPTIONS} from './data/english';
import {EVS_LESSONS, EVS_MISCONCEPTIONS} from './data/evs';
import {MATHS_LESSONS, MATHS_MISCONCEPTIONS} from './data/maths';
import {TELUGU_LESSONS, TELUGU_MISCONCEPTIONS} from './data/telugu';
import {getTextbookLesson} from './data/textbookIndex';
import {useSpeechState} from './hooks/useSpeechState';
import {
  cycleSpeechRate,
  getAvailableVoices,
  isAppMuted,
  setAppMuted,
  playChime,
  stopSpeech,
  type SpeechRate,
} from './lib/audio';
import {BRAND} from './lib/brand';
import type {SelfCheckLevel, SubjectId, UnitLesson} from './types/curriculum';
import {HomeView} from './views/HomeView';
import {SubjectHubView} from './views/SubjectHubView';

const DesaGeethaluView = lazy(() =>
  import('./features/desageethalu/DesaGeethaluView').then((m) => ({default: m.DesaGeethaluView})),
);
const FrontMatterView = lazy(() =>
  import('./views/FrontMatterView').then((m) => ({default: m.FrontMatterView})),
);
const MisconceptionsView = lazy(() =>
  import('./views/MisconceptionsView').then((m) => ({default: m.MisconceptionsView})),
);
const ProfileView = lazy(() =>
  import('./views/ProfileView').then((m) => ({default: m.ProfileView})),
);
const UnitPlayerView = lazy(() =>
  import('./views/UnitPlayerView').then((m) => ({default: m.UnitPlayerView})),
);

const STARS_KEY = 'dmb_class5_v1_stars';
const LEVELS_KEY = 'dmb_class5_v1_levels';
const LAST_LESSON_KEY = 'dmb_class5_v1_last';
const STREAK_KEY = 'dmb_class5_v1_streak';

const HEADER_SPEED_META: Record<
  SpeechRate,
  {label: string; toast: string; title: string; className: string}
> = {
  0.5: {
    label: '0.5x',
    toast: '🐢 వేగం: 0.5x (చాలా నెమ్మది)',
    title: 'వేగం: నెమ్మది (0.5x) — మార్చడానికి నొక్కండి',
    className: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] hover:bg-[#dceeff]',
  },
  1: {
    label: '1x',
    toast: '▶️ వేగం: 1x (పిల్లలకు అనుకూల సాధారణ వేగం)',
    title: 'వేగం: సాధారణం (1x) — మార్చడానికి నొక్కండి',
    className: 'border-[#b9dfc6] bg-[#eef8f1] text-[#1b7a45] hover:bg-[#dff1e5]',
  },
  1.5: {
    label: '1.5x',
    toast: '🐇 వేగం: 1.5x (కొంచెం వేగం)',
    title: 'వేగం: వేగం (1.5x) — మార్చడానికి నొక్కండి',
    className: 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900] hover:bg-[#ffefc2]',
  },
};

interface LastLessonState {
  lessonId: string;
  mode: 'tb' | 'wb';
  updatedAt: number;
}

interface StreakState {
  count: number;
  lastDate: string;
}

function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

type TabId = 'home' | 'telugu' | 'english' | 'maths' | 'evs' | 'desageethalu' | 'profile';
type OverlayView =
  | {kind: 'none'}
  | {kind: 'front-matter'; sectionId: string; subject?: SubjectId}
  | {kind: 'misconceptions'; filter: SubjectId | 'all'}
  | {kind: 'lesson'; lesson: UnitLesson; mode: 'tb' | 'wb'};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [muted, setMuted] = useState(isAppMuted);
  const speech = useSpeechState();
  const [guideVisible, setGuideVisible] = useState(true);
  const [tab, setTab] = useState<TabId>('home');
  const [booksOpen, setBooksOpen] = useState(false);
  const [bookQuery, setBookQuery] = useState('');
  const [overlay, setOverlay] = useState<OverlayView>({kind: 'none'});
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(STARS_KEY, {}),
  );
  const [levels, setLevels] = useState<Record<string, SelfCheckLevel>>(() =>
    loadJson<Record<string, SelfCheckLevel>>(LEVELS_KEY, {}),
  );
  const [lastLesson, setLastLesson] = useState<LastLessonState | null>(() =>
    loadJson<LastLessonState | null>(LAST_LESSON_KEY, null),
  );
  const [streak, setStreak] = useState<StreakState>(() =>
    loadJson<StreakState>(STREAK_KEY, {count: 0, lastDate: ''}),
  );
  const [toast, setToast] = useState<string | null>(null);
  const [missingTeVoice, setMissingTeVoice] = useState(false);
  const [voiceTipDismissed, setVoiceTipDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const check = () => {
      const all = synth.getVoices();
      if (all.length > 0) {
        setMissingTeVoice(getAvailableVoices('te-IN').length === 0);
      }
    };
    check();
    synth.addEventListener?.('voiceschanged', check);
    return () => synth.removeEventListener?.('voiceschanged', check);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STARS_KEY, JSON.stringify(completedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(LEVELS_KEY, JSON.stringify(levels));
    } catch {
      // Ignore storage quota errors
    }
  }, [levels]);

  useEffect(() => {
    try {
      if (lastLesson) {
        localStorage.setItem(LAST_LESSON_KEY, JSON.stringify(lastLesson));
      } else {
        localStorage.removeItem(LAST_LESSON_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastLesson]);

  useEffect(() => {
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
    } catch {
      // Ignore storage quota errors
    }
  }, [streak]);

  // Always silence active speech when navigating between tabs, overlays, or lessons.
  useEffect(() => {
    stopSpeech();
  }, [tab, overlay]);

  const [soundHint, setSoundHint] = useState(false);
  useEffect(() => {
    let timer: number | undefined;
    const hint = () => {
      setSoundHint(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setSoundHint(false), 2000);
    };
    window.addEventListener('dmb-sound-muted', hint);
    return () => {
      window.removeEventListener('dmb-sound-muted', hint);
      window.clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    if (!muted) setSoundHint(false);
  }, [muted]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const allMisconceptions = useMemo(
    () => [
      ...TELUGU_MISCONCEPTIONS,
      ...ENGLISH_MISCONCEPTIONS,
      ...MATHS_MISCONCEPTIONS,
      ...EVS_MISCONCEPTIONS,
    ],
    [],
  );

  const misconceptionCounts = useMemo(
    () => ({
      telugu: TELUGU_MISCONCEPTIONS.length,
      english: ENGLISH_MISCONCEPTIONS.length,
      maths: MATHS_MISCONCEPTIONS.length,
      evs: EVS_MISCONCEPTIONS.length,
    }),
    [],
  );

  const allLessons = useMemo(
    () => [...TELUGU_LESSONS, ...ENGLISH_LESSONS, ...MATHS_LESSONS, ...EVS_LESSONS],
    [],
  );

  const filteredBooksLessons = useMemo(() => {
    const q = bookQuery.trim().toLowerCase();
    if (!q) return [];
    return allLessons.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.number.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.subject.toLowerCase().includes(q) ||
        l.month.toLowerCase().includes(q),
    );
  }, [allLessons, bookQuery]);

  const subjectStats = useMemo(() => {
    const calc = (lessons: UnitLesson[]) => {
      const total = lessons.reduce((sum, l) => sum + l.steps.length, 0);
      const done = lessons.reduce(
        (sum, l) => sum + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
        0,
      );
      const tbTotal = lessons.reduce((sum, l) => {
        const tb = getTextbookLesson(l.id);
        return sum + (tb ? tb.steps.filter((s) => s.card.type !== 'continued').length : 0);
      }, 0);
      const tbDone = lessons.reduce((sum, l) => {
        const tb = getTextbookLesson(l.id);
        if (!tb) return sum;
        return (
          sum +
          tb.steps.filter(
            (s) => s.card.type !== 'continued' && completedMap[`tb:${l.id}:${s.id}`],
          ).length
        );
      }, 0);
      return {done, total, tbDone, tbTotal, lessons: lessons.length};
    };
    return {
      telugu: calc(TELUGU_LESSONS),
      english: calc(ENGLISH_LESSONS),
      maths: calc(MATHS_LESSONS),
      evs: calc(EVS_LESSONS),
    };
  }, [completedMap]);

  const totalDone =
    subjectStats.telugu.done +
    subjectStats.english.done +
    subjectStats.maths.done +
    subjectStats.evs.done;
  const totalSteps =
    subjectStats.telugu.total +
    subjectStats.english.total +
    subjectStats.maths.total +
    subjectStats.evs.total;
  const totalTbDone =
    subjectStats.telugu.tbDone +
    subjectStats.english.tbDone +
    subjectStats.maths.tbDone +
    subjectStats.evs.tbDone;
  const totalTbSteps =
    subjectStats.telugu.tbTotal +
    subjectStats.english.tbTotal +
    subjectStats.maths.tbTotal +
    subjectStats.evs.tbTotal;

  const activeStreakCount = useMemo(() => {
    const today = getLocalDateKey(0);
    const yesterday = getLocalDateKey(-1);
    if (streak.lastDate === today || streak.lastDate === yesterday) return streak.count;
    return 0;
  }, [streak]);

  const lastLessonInfo = useMemo(() => {
    if (!lastLesson) return null;
    const lesson = allLessons.find((l) => l.id === lastLesson.lessonId);
    if (!lesson) return null;
    return {lesson, mode: lastLesson.mode};
  }, [allLessons, lastLesson]);

  const handleMarkStepDone = useCallback((stepKey: string) => {
    setCompletedMap((prev) => (prev[stepKey] ? prev : {...prev, [stepKey]: true}));
    const today = getLocalDateKey(0);
    const yesterday = getLocalDateKey(-1);
    setStreak((prev) => {
      if (prev.lastDate === today) return prev;
      if (prev.lastDate === yesterday) return {count: prev.count + 1, lastDate: today};
      return {count: 1, lastDate: today};
    });
  }, []);

  const handleSetLevel = useCallback(
    (lessonId: string, level: SelfCheckLevel) => {
      setLevels((prev) => ({...prev, [lessonId]: level}));
      playChime('tap');
      showToast('స్వీయ మూల్యాంకనం సేవ్ అయింది! 🌟');
    },
    [showToast],
  );

  const handleResetAll = useCallback(() => {
    setCompletedMap({});
    setLevels({});
    setLastLesson(null);
    setStreak({count: 0, lastDate: ''});
    playChime('tap');
    showToast('ప్రగతి మళ్ళీ మొదటి నుండి ప్రారంభమైంది.');
  }, [showToast]);

  const navigateTab = (next: TabId) => {
    setBooksOpen(false);
    setBookQuery('');
    setTab(next);
    setOverlay({kind: 'none'});
    window.scrollTo({top: 0, behavior: 'smooth'});
    playChime('tap');
  };

  const openSubject = (subject: SubjectId) => {
    setBooksOpen(false);
    setBookQuery('');
    setTab(subject);
    setOverlay({kind: 'none'});
    window.scrollTo({top: 0, behavior: 'smooth'});
    playChime('tap');
  };

  const openLesson = (lesson: UnitLesson, mode: 'tb' | 'wb' = 'wb') => {
    setBooksOpen(false);
    setBookQuery('');
    setLastLesson({lessonId: lesson.id, mode, updatedAt: Date.now()});
    setOverlay({kind: 'lesson', lesson, mode});
    window.scrollTo({top: 0, behavior: 'smooth'});
    playChime('tap');
  };

  const openLessonById = (lessonId: string, mode: 'tb' | 'wb' = 'wb') => {
    const target = allLessons.find((l) => l.id === lessonId);
    if (!target) return;
    setBooksOpen(false);
    setBookQuery('');
    setTab(target.subject);
    setLastLesson({lessonId: target.id, mode, updatedAt: Date.now()});
    setOverlay({kind: 'lesson', lesson: target, mode});
    window.scrollTo({top: 0, behavior: 'smooth'});
    playChime('tap');
  };

  const renderMain = () => {
    if (overlay.kind === 'front-matter') {
      return (
        <FrontMatterView
          initialSectionId={overlay.sectionId}
          subject={overlay.subject}
          onBack={() => setOverlay({kind: 'none'})}
          onOpenLessonById={openLessonById}
        />
      );
    }

    if (overlay.kind === 'misconceptions') {
      return (
        <MisconceptionsView
          posters={allMisconceptions}
          initialFilter={overlay.filter}
          onBack={() => setOverlay({kind: 'none'})}
        />
      );
    }

    if (overlay.kind === 'lesson') {
      return (
        <UnitPlayerView
          lesson={overlay.lesson}
          textbookLesson={getTextbookLesson(overlay.lesson.id)}
          initialMode={overlay.mode}
          completedMap={completedMap}
          level={levels[overlay.lesson.id]}
          onMarkStepDone={handleMarkStepDone}
          onSetLevel={handleSetLevel}
          onBack={() => setOverlay({kind: 'none'})}
          onToast={showToast}
        />
      );
    }

    if (tab === 'telugu') {
      return (
        <SubjectHubView
          subject="telugu"
          lessons={TELUGU_LESSONS}
          misconceptionCount={misconceptionCounts.telugu}
          completedMap={completedMap}
          levels={levels}
          onSelectLesson={openLesson}
          onOpenFrontMatter={(sectionId) => setOverlay({kind: 'front-matter', sectionId, subject: 'telugu'})}
          onOpenMisconceptions={(filter) => setOverlay({kind: 'misconceptions', filter})}
        />
      );
    }

    if (tab === 'english') {
      return (
        <SubjectHubView
          subject="english"
          lessons={ENGLISH_LESSONS}
          misconceptionCount={misconceptionCounts.english}
          completedMap={completedMap}
          levels={levels}
          onSelectLesson={openLesson}
          onOpenFrontMatter={(sectionId) => setOverlay({kind: 'front-matter', sectionId, subject: 'english'})}
          onOpenMisconceptions={(filter) => setOverlay({kind: 'misconceptions', filter})}
        />
      );
    }

    if (tab === 'maths') {
      return (
        <SubjectHubView
          subject="maths"
          lessons={MATHS_LESSONS}
          misconceptionCount={misconceptionCounts.maths}
          completedMap={completedMap}
          levels={levels}
          onSelectLesson={openLesson}
          onOpenFrontMatter={(sectionId) => setOverlay({kind: 'front-matter', sectionId, subject: 'maths'})}
          onOpenMisconceptions={(filter) => setOverlay({kind: 'misconceptions', filter})}
        />
      );
    }

    if (tab === 'evs') {
      return (
        <SubjectHubView
          subject="evs"
          lessons={EVS_LESSONS}
          misconceptionCount={misconceptionCounts.evs}
          completedMap={completedMap}
          levels={levels}
          onSelectLesson={openLesson}
          onOpenFrontMatter={(sectionId) => setOverlay({kind: 'front-matter', sectionId, subject: 'evs'})}
          onOpenMisconceptions={(filter) => setOverlay({kind: 'misconceptions', filter})}
        />
      );
    }

    if (tab === 'desageethalu') return <DesaGeethaluView />;

    if (tab === 'profile') {
      return (
        <ProfileView
          totalDone={totalDone}
          totalSteps={totalSteps}
          totalTbDone={totalTbDone}
          totalTbSteps={totalTbSteps}
          streakDays={activeStreakCount}
          subjectStats={subjectStats}
          levels={levels}
          onResetAll={handleResetAll}
          onToast={showToast}
        />
      );
    }

    return (
      <HomeView
        totalCompleted={totalDone}
        totalSteps={totalSteps}
        totalTbCompleted={totalTbDone}
        totalTbSteps={totalTbSteps}
        totalMisconceptions={allMisconceptions.length}
        streakDays={activeStreakCount}
        lastLesson={lastLessonInfo}
        subjectStats={subjectStats}
        onOpenSubject={openSubject}
        onResumeLesson={(lessonId, mode) => openLessonById(lessonId, mode)}
        onOpenFrontMatter={() => setOverlay({kind: 'front-matter', sectionId: 'cover'})}
        onOpenMisconceptions={() => setOverlay({kind: 'misconceptions', filter: 'all'})}
      />
    );
  };

  const navItems: {id: TabId | 'books'; emoji: string; label: string}[] = [
    {id: 'home', emoji: '🏠', label: 'ఆరంభం'},
    {id: 'books', emoji: '📚', label: 'పాఠ్య పుస్తకాలు'},
    {id: 'desageethalu', emoji: '🇮🇳', label: 'దేశభక్తి గీతాలు'},
    {id: 'profile', emoji: '👤', label: 'నా గురించి'},
  ];

  return (
    <div className="min-h-screen bg-[#f6fbf7] text-[#17302b] flex flex-col">
      {showSplash && <SplashScreen onDismiss={() => setShowSplash(false)} />}

      {/* Sticky Top Header with full-width Indian flag accent stripes */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-sm shadow-[0_2px_10px_rgba(19,136,8,0.08)]">
        <div aria-hidden="true" className="h-[5px] w-full bg-[#FF9933]" />
        <div className="mx-auto flex max-w-[720px] items-center justify-between gap-2 px-3 py-2.5">
          <button
            type="button"
            onClick={() => navigateTab('home')}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <img
              src={BRAND.logoImg}
              alt={BRAND.appName}
              className="h-10 w-10 shrink-0 rounded-xl border border-[#cde3d5] object-contain bg-white"
            />
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-extrabold leading-tight text-[#1b7a45] truncate">
                {BRAND.appName}
              </p>
              <p className="text-[11px] font-semibold text-[#4a6658] truncate">
                {BRAND.appSubtitle}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton />
            <PWAShareButton iconOnly />
            <OfflineIndicator />
            {(() => {
              const speedMeta = HEADER_SPEED_META[speech.rate] ?? HEADER_SPEED_META[1];
              return (
                <button
                  type="button"
                  onClick={() => {
                    const next = cycleSpeechRate();
                    playChime('tap');
                    showToast(HEADER_SPEED_META[next].toast);
                  }}
                  aria-label={`వాయిస్ వేగం ${speedMeta.label} — మార్చడానికి నొక్కండి`}
                  title={speedMeta.title}
                  className={`inline-flex h-9 min-w-[42px] shrink-0 items-center justify-center rounded-full border px-2 text-xs font-extrabold tabular-nums transition active:scale-95 cursor-pointer ${speedMeta.className}`}
                >
                  {speedMeta.label}
                </button>
              );
            })()}
            <div className="relative">
              <button
                type="button"
                aria-label={muted ? 'శబ్దం ఆన్ చేయి' : 'శబ్దం ఆఫ్ చేయి'}
                aria-pressed={muted}
                title={muted ? 'శబ్దం ఆన్' : 'శబ్దం ఆఫ్'}
                onClick={() => {
                  setAppMuted(!muted);
                  setMuted(!muted);
                }}
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border cursor-pointer ${
                  muted
                    ? 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'
                    : 'border-[#cde3d5] bg-[#eef8f1] text-[#1b7a45]'
                }`}
              >
                {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              {muted && soundHint && (
                <div
                  role="status"
                  className="pointer-events-none absolute right-0 top-full z-50 mt-2 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#292524] px-3 py-1.5 text-xs font-semibold text-white shadow-lg"
                >
                  <VolumeX size={14} className="text-[#fca5a5]" /> స్పీకర్ ఆన్ చేయండి
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => navigateTab('profile')}
              className="inline-flex items-center gap-1 rounded-full border-2 border-[#f0c64d] bg-[#fff5d6] px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-extrabold text-[#5c3e00] cursor-pointer tabular-nums"
              aria-label={`మొత్తం నక్షత్రాలు ${totalDone}`}
            >
              <span>⭐</span>
              <span>{totalDone}</span>
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="h-[5px] w-full bg-[#138808]" />
      </header>

      {/* Gentle tip only when device has loaded voices but lacks Telugu TTS */}
      {missingTeVoice && !voiceTipDismissed && (
        <div
          role="status"
          className="mx-auto mt-2 w-full max-w-[720px] px-3"
        >
          <div className="flex items-start justify-between gap-2 rounded-2xl border border-[#f0c766] bg-[#fff8dc] px-3.5 py-2.5 text-xs font-bold text-[#6b4700] shadow-sm">
            <span>
              తెలుగు వాయిస్ కోసం: <strong>Settings → Text-to-speech → Google → Install voice data → తెలుగు</strong> ఇన్‌స్టాల్ చేయండి.
            </span>
            <button
              type="button"
              onClick={() => setVoiceTipDismissed(true)}
              aria-label="సూచన దాచు"
              className="shrink-0 rounded-full px-2 py-0.5 text-sm font-extrabold text-[#6b4700] hover:bg-[#ffefc2] cursor-pointer"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[720px] flex-1 px-3 pt-4 pb-44">
        <Suspense
          fallback={
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-[#dceadf] bg-white p-6 text-sm font-bold text-[#0d734c]">
              లోడ్ అవుతోంది…
            </div>
          }
        >
          {renderMain()}
        </Suspense>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-40 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#17302b] px-5 py-2.5 text-sm font-bold text-white shadow-lg whitespace-nowrap animate-pop-in">
          {toast}
        </div>
      )}

      {booksOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/35 sm:items-center"
          onClick={() => {
            setBooksOpen(false);
            setBookQuery('');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setBooksOpen(false);
              setBookQuery('');
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Class 5 Text Books"
            className="w-full max-w-[420px] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#17302b]">📚 5వ తరగతి పుస్తకాలు</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  setBooksOpen(false);
                  setBookQuery('');
                }}
                className="rounded-full px-3 py-1 text-xl text-[#526c5f] cursor-pointer"
              >
                ×
              </button>
            </div>
            <p className="mb-3 text-sm text-[#526c5f]">పాఠాన్ని వెతకండి లేదా సబ్జెక్టును ఎంచుకోండి</p>

            {/* Quick chapter search */}
            <div className="relative mb-3">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#526c5f]"
              />
              <input
                type="search"
                autoFocus
                value={bookQuery}
                onChange={(e) => setBookQuery(e.target.value)}
                placeholder="పాఠం వెతకండి (ఉదా: Clock, పోతన, EVS, Unit 8)..."
                aria-label="పాఠం వెతకండి"
                className="w-full rounded-xl border border-[#cde3d5] bg-[#f6fbf7] py-2.5 pl-9 pr-3 text-sm font-semibold text-[#17302b] placeholder:text-[#789285] focus:border-[#1b7a45] focus:bg-white focus:outline-none"
              />
            </div>

            {bookQuery.trim() ? (
              <div className="space-y-2">
                {filteredBooksLessons.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#cde3d5] bg-[#f8fcfa] p-4 text-center text-xs font-bold text-[#526c5f]">
                    “{bookQuery}” కోసం పాఠాలు కనిపించలేదు.
                  </p>
                ) : (
                  filteredBooksLessons.map((lesson) => {
                    const subjEmoji =
                      lesson.subject === 'telugu'
                        ? '📖'
                        : lesson.subject === 'english'
                        ? '🔤'
                        : lesson.subject === 'maths'
                        ? '🔢'
                        : '🌿';
                    return (
                      <div
                        key={lesson.id}
                        className="flex items-center gap-2 rounded-xl border border-[#d4e8db] bg-white p-2.5 shadow-[0_1px_4px_rgba(23,48,43,0.04)]"
                      >
                        <span className="text-lg shrink-0">{subjEmoji}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-extrabold uppercase text-[#4a6658]">
                            {lesson.subject} · {lesson.number}
                          </p>
                          <p className="truncate text-xs font-extrabold text-[#17302b]">
                            {lesson.title}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-1">
                          <button
                            type="button"
                            onClick={() => openLessonById(lesson.id, 'tb')}
                            className="rounded-lg bg-[#e6f4ea] px-2.5 py-1.5 text-[11px] font-extrabold text-[#1b7a45] hover:bg-[#d1ebd9] cursor-pointer"
                          >
                            TB
                          </button>
                          <button
                            type="button"
                            onClick={() => openLessonById(lesson.id, 'wb')}
                            className="rounded-lg bg-[#fff3cc] px-2.5 py-1.5 text-[11px] font-extrabold text-[#6b4700] hover:bg-[#ffe59e] cursor-pointer"
                          >
                            WB
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="grid gap-2">
                {(
                  [
                    {id: 'telugu', label: 'తెలుగు (TB & WB)', emoji: '📖', bg: '#fff2dc'},
                    {id: 'english', label: 'English (TB & WB)', emoji: '🔤', bg: '#e7f0ff'},
                    {id: 'maths', label: 'Maths · గణితం (TB & WB)', emoji: '🔢', bg: '#fdebf1'},
                    {id: 'evs', label: 'EVS · పరిసరాల విజ్ఞానం (TB & WB)', emoji: '🌿', bg: '#e6f7f5'},
                  ] as const
                ).map((subject) => {
                  const st = subjectStats[subject.id];
                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => openSubject(subject.id)}
                      className="flex min-h-[52px] items-center gap-3 rounded-xl border border-[#d4e8db] p-3 text-left font-bold hover:bg-[#f6fbf7] transition cursor-pointer"
                    >
                      <span
                        className="rounded-lg p-2 text-xl leading-none"
                        style={{backgroundColor: subject.bg}}
                      >
                        {subject.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-sm text-[#17302b]">{subject.label}</span>
                        <span className="block text-[10px] font-bold text-[#526c5f] tabular-nums">
                          {st.lessons} పాఠాలు · TB {st.tbDone}/{st.tbTotal} · WB {st.done}/{st.total}
                        </span>
                      </div>
                      <span className="ml-auto text-[#526c5f]">›</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {!showSplash && guideVisible && (
        <SuriSubbuGuide
          onHide={() => setGuideVisible(false)}
          page={booksOpen ? 'books' : overlay.kind !== 'none' ? overlay.kind : tab}
        />
      )}

      {/* Bottom navigation and signature strip */}
      <div
        id="suri-guide-footer"
        className="fixed bottom-0 inset-x-0 z-30 flex flex-col bg-[#e6f4ea] pb-[env(safe-area-inset-bottom)]"
      >
        {!showSplash && !guideVisible && (
          <button
            type="button"
            onClick={() => setGuideVisible(true)}
            aria-label="సూరి సుబ్బు సహాయం చూపించు"
            title="సూరి సుబ్బు సహాయం"
            className="absolute bottom-[calc(env(safe-area-inset-bottom)+5px)] right-2 z-10 h-12 w-12 overflow-hidden rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] shadow-lg cursor-pointer"
          >
            <img src={BRAND.suriSubbuImg} alt="" className="h-full w-full object-cover" />
          </button>
        )}
        <nav
          aria-label="ప్రధాన మెనూ"
          className="w-full border-t-2 border-[#d4e8db] bg-white/95 backdrop-blur-sm"
        >
          <div className="mx-auto grid max-w-[720px] grid-cols-4">
            {navItems.map((item) => {
              const active =
                item.id === 'books'
                  ? booksOpen || ['telugu', 'english', 'maths', 'evs'].includes(tab)
                  : tab === item.id && overlay.kind === 'none';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.id === 'books' ? setBooksOpen(true) : navigateTab(item.id)
                  }
                  className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-extrabold transition cursor-pointer ${
                    active ? 'text-[#1b7a45] bg-[#eef8f1]' : 'text-[#526c5f] hover:bg-[#f6fbf7]'
                  }`}
                >
                  {item.id === 'desageethalu' ? (
                    <svg
                      viewBox="0 0 30 20"
                      className="h-[18px] w-[27px] rounded-[2px]"
                      aria-label="Indian flag"
                      role="img"
                    >
                      <rect width="30" height="6.6667" fill="#FF9933" />
                      <rect y="6.6667" width="30" height="6.6666" fill="#FFFFFF" />
                      <rect y="13.3333" width="30" height="6.6667" fill="#138808" />
                      <circle cx="15" cy="10" r="2.8" fill="none" stroke="#000080" strokeWidth="0.45" />
                      {Array.from({length: 24}, (_, i) => (
                        <line
                          key={i}
                          x1="15"
                          y1="10"
                          x2="15"
                          y2="7.2"
                          transform={`rotate(${i * 15} 15 10)`}
                          stroke="#000080"
                          strokeWidth="0.18"
                        />
                      ))}
                      <circle cx="15" cy="10" r="0.55" fill="#000080" />
                    </svg>
                  ) : (
                    <span className="text-lg leading-none">{item.emoji}</span>
                  )}
                  <span className="truncate max-w-full px-1">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div
          className="h-2 w-full bg-[#f6fbf7] border-t border-[#dcece2] pointer-events-none"
          aria-hidden="true"
        />

        <SignatureFooter />
      </div>
    </div>
  );
}
