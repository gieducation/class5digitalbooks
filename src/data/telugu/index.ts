import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {teC5L06Wb} from './sem2_l06_wb';
import {teC5L07Wb} from './sem2_l07_wb';
import {teC5L08Wb} from './sem2_l08_wb';
import {teC5L09Wb} from './sem2_l09_wb';
import {teC5L10Wb} from './sem2_l10_wb';

export const TELUGU_SEM2_LESSONS: UnitLesson[] = [
  teC5L06Wb,
  teC5L07Wb,
  teC5L08Wb,
  teC5L09Wb,
  teC5L10Wb,
];

export const TELUGU_SEM1_LESSONS: UnitLesson[] = [];

export const TELUGU_LESSONS: UnitLesson[] = [
  ...TELUGU_SEM2_LESSONS,
  ...TELUGU_SEM1_LESSONS,
];

export const TELUGU_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getTeluguLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? TELUGU_SEM2_LESSONS : TELUGU_SEM1_LESSONS;
}
