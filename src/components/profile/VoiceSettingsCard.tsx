import {Volume2} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useSpeechState} from '../../hooks/useSpeechState';
import {
  getAvailableVoices,
  getBestVoiceLabel,
  getPreferredVoiceURI,
  playChime,
  setPreferredVoiceURI,
  setSpeechRate,
  SPEECH_RATES,
  speakText,
  type SpeechRate,
} from '../../lib/audio';

const SPEED_OPTIONS: {rate: SpeechRate; label: string; sub: string}[] = [
  {rate: 0.5, label: '0.5x', sub: 'నెమ్మది'},
  {rate: 1, label: '1x', sub: 'సాధారణం'},
  {rate: 1.5, label: '1.5x', sub: 'వేగం'},
];

interface VoiceSettingsCardProps {
  onToast?: (msg: string) => void;
}

export const VoiceSettingsCard: React.FC<VoiceSettingsCardProps> = ({onToast}) => {
  const speech = useSpeechState();
  const [teVoices, setTeVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [enVoices, setEnVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [teUri, setTeUri] = useState(() => getPreferredVoiceURI('te-IN'));
  const [enUri, setEnUri] = useState(() => getPreferredVoiceURI('en-IN'));
  const [autoTeLabel, setAutoTeLabel] = useState('');
  const [autoEnLabel, setAutoEnLabel] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const refresh = () => {
      const all = synth.getVoices();
      setTeVoices(getAvailableVoices('te-IN'));
      setEnVoices(getAvailableVoices('en-IN'));
      setAutoTeLabel(getBestVoiceLabel('te-IN'));
      setAutoEnLabel(getBestVoiceLabel('en-IN'));
      if (all.length > 0) setVoicesLoaded(true);
    };
    refresh();
    synth.addEventListener?.('voiceschanged', refresh);
    return () => synth.removeEventListener?.('voiceschanged', refresh);
  }, []);

  const handleTeChange = (uri: string) => {
    setTeUri(uri);
    setPreferredVoiceURI('te-IN', uri);
    setAutoTeLabel(getBestVoiceLabel('te-IN'));
    playChime('tap');
    onToast?.('తెలుగు వాయిస్ సేవ్ అయింది! 🔊');
  };

  const handleEnChange = (uri: string) => {
    setEnUri(uri);
    setPreferredVoiceURI('en-IN', uri);
    setAutoEnLabel(getBestVoiceLabel('en-IN'));
    playChime('tap');
    onToast?.('English voice saved! 🔊');
  };

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <section className="rounded-[22px] border border-[#cde3d5] bg-white p-4 space-y-3.5 shadow-[0_2px_10px_rgba(19,136,8,0.05)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#17302b]">
            <Volume2 className="h-4 w-4 text-[#1b7a45]" />
            <span>వాయిస్ సెట్టింగ్స్ (తెలుగు & English)</span>
          </h3>
          <p className="mt-0.5 text-[11px] font-semibold text-[#526c5f]">
            పిల్లలకు స్పష్టంగా వినిపించే Indian / Google వాయిస్‌లు మరియు నెమ్మదైన వేగం
          </p>
        </div>
      </div>

      {/* Synced 3-option speed picker */}
      <div>
        <p className="mb-1.5 text-[11px] font-extrabold text-[#2b5240]">చదివే వేగం</p>
        <div className="grid grid-cols-3 gap-2">
          {SPEED_OPTIONS.map((opt) => {
            const active = speech.rate === opt.rate;
            return (
              <button
                key={opt.rate}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSpeechRate(opt.rate);
                  playChime('tap');
                  onToast?.(`వేగం: ${opt.label} (${opt.sub})`);
                }}
                className={`rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                  active
                    ? 'border-[#1b7a45] bg-[#1b7a45] text-white shadow-sm'
                    : 'border-[#cde3d5] bg-[#f6fbf7] text-[#17302b] hover:bg-[#e8f5ec]'
                }`}
              >
                <span className="block text-sm font-extrabold tabular-nums">{opt.label}</span>
                <span className={`block text-[10px] font-bold ${active ? 'text-white/90' : 'text-[#526c5f]'}`}>
                  {opt.sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!supported ? (
        <p className="rounded-xl bg-[#fff8dc] px-3 py-2 text-xs font-bold text-[#6b4700]">
          ఈ బ్రౌజర్‌లో ఆడియో వాయిస్ సదుపాయం లేదు. దయచేసి Chrome లో తెరవండి.
        </p>
      ) : (
        <div className="space-y-3">
          {/* Telugu voice selector */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="voice-select-te" className="text-xs font-extrabold text-[#17302b]">
                తెలుగు వాయిస్ (Andhra / Google)
              </label>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    'నమస్తే పిల్లలు! తెలుగు పాఠాలను ఆడుతూ, పాడుతూ నేర్చుకుందాం.',
                    'te-IN',
                    onToast,
                    {sourceId: 'profile-test-te', toggle: true},
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#e6b422] bg-[#fff3cc] px-2.5 py-1 text-[11px] font-extrabold text-[#5a3b00] hover:bg-[#ffe89e] active:scale-95 transition cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>టెస్ట్</span>
              </button>
            </div>
            <select
              id="voice-select-te"
              value={teUri}
              onChange={(e) => handleTeChange(e.target.value)}
              className="w-full rounded-xl border border-[#cde3d5] bg-[#f6fbf7] px-3 py-2 text-xs font-bold text-[#17302b] focus:border-[#1b7a45] focus:bg-white focus:outline-none"
            >
              <option value="">
                Auto (ఉత్తమ తెలుగు వాయిస్){autoTeLabel ? ` · ${autoTeLabel}` : ''}
              </option>
              {teVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            {voicesLoaded && teVoices.length === 0 && (
              <p className="rounded-xl border border-[#f0c766] bg-[#fff8dc] px-3 py-2 text-[11px] font-bold leading-relaxed text-[#6b4700]">
                మీ ఫోన్‌లో తెలుగు వాయిస్ లేదు. ఫోన్‌లో: <strong>Settings → Text-to-speech → Google → Install voice data → తెలుగు</strong> ఇన్‌స్టాల్ చేయండి.
              </p>
            )}
          </div>

          {/* English voice selector */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="voice-select-en" className="text-xs font-extrabold text-[#17302b]">
                English Voice (Indian / Google)
              </label>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    'Hello children! Let us learn English happily together.',
                    'en-IN',
                    onToast,
                    {sourceId: 'profile-test-en', toggle: true},
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#9ec8eb] bg-[#edf6ff] px-2.5 py-1 text-[11px] font-extrabold text-[#184f80] hover:bg-[#dceeff] active:scale-95 transition cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Test</span>
              </button>
            </div>
            <select
              id="voice-select-en"
              value={enUri}
              onChange={(e) => handleEnChange(e.target.value)}
              className="w-full rounded-xl border border-[#cde3d5] bg-[#f6fbf7] px-3 py-2 text-xs font-bold text-[#17302b] focus:border-[#1b7a45] focus:bg-white focus:outline-none"
            >
              <option value="">
                Auto (Best Indian English){autoEnLabel ? ` · ${autoEnLabel}` : ''}
              </option>
              {enVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          {SPEECH_RATES.length > 0 && (
            <p className="text-[10px] font-semibold text-[#5a7568]">
              గమనిక: ఏదైనా సౌండ్ బాక్స్ పక్కనున్న స్పీడ్ బటన్‌తో అన్ని పాఠాలు, పాటల వేగం ఒకేసారి మారుతుంది.
            </p>
          )}
        </div>
      )}
    </section>
  );
};
