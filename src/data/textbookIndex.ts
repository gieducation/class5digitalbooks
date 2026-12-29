import type {TextbookLesson} from '../types/textbook';
import {teC5L06Tb} from './telugu/sem2_l06_tb';
import {teC5L07Tb} from './telugu/sem2_l07_tb';
import {teC5L08Tb} from './telugu/sem2_l08_tb';
import {teC5L09Tb} from './telugu/sem2_l09_tb';
import {teC5L10Tb} from './telugu/sem2_l10_tb';
import {enC5U05Tb} from './english/sem2_u05_tb';
import {enC5U06Tb} from './english/sem2_u06_tb';
import {enC5U07Tb} from './english/sem2_u07_tb';
import {enC5U08Tb} from './english/sem2_u08_tb';
import {maC5U05Tb} from './maths/sem2_u05_tb';
import {maC5U06Tb} from './maths/sem2_u06_tb';
import {maC5U07Tb} from './maths/sem2_u07_tb';
import {maC5U08Tb} from './maths/sem2_u08_tb';
import {maC5U09Tb} from './maths/sem2_u09_tb';
import {evsC5L07Tb} from './evs/sem2_l07_tb';
import {evsC5L08Tb} from './evs/sem2_l08_tb';
import {evsC5L09Tb} from './evs/sem2_l09_tb';
import {evsC5L10Tb} from './evs/sem2_l10_tb';
import {evsC5L11Tb} from './evs/sem2_l11_tb';

/**
 * Central registry linking each Class 5 lesson ID to its paired
 * interactive Textbook module.
 * Languages Sem-2 Complete: Telugu (Lessons 6–10) &
 * English Blossoms-5 (Units 5–8).
 * Non-Languages Sem-2 Complete (All 10 of 10 parts):
 * Maths Units 5–9 (pp. 2–184) & EVS Lessons 7–11 (pp. 186–301).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [teC5L06Tb.id]: teC5L06Tb,
  [teC5L07Tb.id]: teC5L07Tb,
  [teC5L08Tb.id]: teC5L08Tb,
  [teC5L09Tb.id]: teC5L09Tb,
  [teC5L10Tb.id]: teC5L10Tb,
  [enC5U05Tb.id]: enC5U05Tb,
  [enC5U06Tb.id]: enC5U06Tb,
  [enC5U07Tb.id]: enC5U07Tb,
  [enC5U08Tb.id]: enC5U08Tb,
  [maC5U05Tb.id]: maC5U05Tb,
  [maC5U06Tb.id]: maC5U06Tb,
  [maC5U07Tb.id]: maC5U07Tb,
  [maC5U08Tb.id]: maC5U08Tb,
  [maC5U09Tb.id]: maC5U09Tb,
  [evsC5L07Tb.id]: evsC5L07Tb,
  [evsC5L08Tb.id]: evsC5L08Tb,
  [evsC5L09Tb.id]: evsC5L09Tb,
  [evsC5L10Tb.id]: evsC5L10Tb,
  [evsC5L11Tb.id]: evsC5L11Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}
