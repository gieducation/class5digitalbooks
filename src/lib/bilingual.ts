import type {AppLang} from '../types/curriculum';

export type StudyMedium = 'te' | 'en' | 'both';

/** Internal separator for inline bilingual strings: English first, Telugu second. */
export const BI_SEP = '\n⟪te⟫';

/** Compose a bilingual string (English + Telugu) compatible with every card & game block. */
export function bi(en: string, te: string): string {
  const e = en.trim();
  const t = te.trim();
  if (!t) return e;
  if (!e) return t;
  return `${e}${BI_SEP}${t}`;
}

export function hasBi(text?: string): boolean {
  return !!text && text.includes(BI_SEP);
}

export function splitBi(text: string): {en: string; te: string} {
  const idx = text.indexOf(BI_SEP);
  if (idx === -1) return {en: text, te: ''};
  return {
    en: text.slice(0, idx).trim(),
    te: text.slice(idx + BI_SEP.length).trim(),
  };
}

/** Return plain single-string text suitable for alt/title/aria-label or single-voice TTS. */
export function biPlain(text: string, medium: StudyMedium): string {
  if (!hasBi(text)) return text;
  const {en, te} = splitBi(text);
  if (medium === 'te') return te || en;
  if (medium === 'en') return en || te;
  return te ? `${en} — ${te}` : en;
}

/** Resolve the best TTS text + voice language for the chosen medium. */
export function biSpeak(
  text: string,
  medium: StudyMedium,
  fallbackLang: AppLang = 'en-IN',
): {text: string; lang: AppLang} {
  if (!hasBi(text)) {
    return {text, lang: fallbackLang};
  }
  const {en, te} = splitBi(text);
  if (medium === 'te' && te) return {text: te, lang: 'te-IN'};
  if (medium === 'en' && en) return {text: en, lang: 'en-IN'};
  // In 'both' mode, default single-tap audio reads English unless only Telugu is present.
  if (en) return {text: en, lang: 'en-IN'};
  return {text: te, lang: 'te-IN'};
}
