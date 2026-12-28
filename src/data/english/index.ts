import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {enC5U05Wb} from './sem2_u05_wb';
import {enC5U06Wb} from './sem2_u06_wb';
import {enC5U07Wb} from './sem2_u07_wb';
import {enC5U08Wb} from './sem2_u08_wb';

export const ENGLISH_SEM2_LESSONS: UnitLesson[] = [
  enC5U05Wb,
  enC5U06Wb,
  enC5U07Wb,
  enC5U08Wb,
];
export const ENGLISH_SEM1_LESSONS: UnitLesson[] = [];

export const ENGLISH_LESSONS: UnitLesson[] = [
  ...ENGLISH_SEM2_LESSONS,
  ...ENGLISH_SEM1_LESSONS,
];

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getEnglishLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? ENGLISH_SEM2_LESSONS : ENGLISH_SEM1_LESSONS;
}
