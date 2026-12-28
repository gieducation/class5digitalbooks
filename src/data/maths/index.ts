import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';

export const MATHS_SEM2_LESSONS: UnitLesson[] = [];
export const MATHS_SEM1_LESSONS: UnitLesson[] = [];

export const MATHS_LESSONS: UnitLesson[] = [
  ...MATHS_SEM2_LESSONS,
  ...MATHS_SEM1_LESSONS,
];

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [];

export function getMathsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? MATHS_SEM2_LESSONS : MATHS_SEM1_LESSONS;
}
