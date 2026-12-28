import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';

export const EVS_SEM2_LESSONS: UnitLesson[] = [];
export const EVS_SEM1_LESSONS: UnitLesson[] = [];

export const EVS_LESSONS: UnitLesson[] = [
  ...EVS_SEM2_LESSONS,
  ...EVS_SEM1_LESSONS,
];

export const EVS_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getEvsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? EVS_SEM2_LESSONS : EVS_SEM1_LESSONS;
}
