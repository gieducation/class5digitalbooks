import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {evsC5L07Wb} from './sem2_l07_wb';
import {evsC5L08Wb} from './sem2_l08_wb';
import {evsC5L09Wb} from './sem2_l09_wb';
import {evsC5L10Wb} from './sem2_l10_wb';
import {evsC5L11Wb} from './sem2_l11_wb';

export const EVS_SEM2_LESSONS: UnitLesson[] = [
  evsC5L07Wb,
  evsC5L08Wb,
  evsC5L09Wb,
  evsC5L10Wb,
  evsC5L11Wb,
];
export const EVS_SEM1_LESSONS: UnitLesson[] = [];

export const EVS_LESSONS: UnitLesson[] = [
  ...EVS_SEM2_LESSONS,
  ...EVS_SEM1_LESSONS,
];

export const EVS_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getEvsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? EVS_SEM2_LESSONS : EVS_SEM1_LESSONS;
}
