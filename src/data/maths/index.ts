import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {maC5U05Wb} from './sem2_u05_wb';
import {maC5U06Wb} from './sem2_u06_wb';
import {maC5U07Wb} from './sem2_u07_wb';
import {maC5U08Wb} from './sem2_u08_wb';
import {maC5U09Wb} from './sem2_u09_wb';

export const MATHS_SEM2_LESSONS: UnitLesson[] = [
  maC5U05Wb,
  maC5U06Wb,
  maC5U07Wb,
  maC5U08Wb,
  maC5U09Wb,
];
export const MATHS_SEM1_LESSONS: UnitLesson[] = [];

export const MATHS_LESSONS: UnitLesson[] = [
  ...MATHS_SEM2_LESSONS,
  ...MATHS_SEM1_LESSONS,
];

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getMathsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? MATHS_SEM2_LESSONS : MATHS_SEM1_LESSONS;
}
