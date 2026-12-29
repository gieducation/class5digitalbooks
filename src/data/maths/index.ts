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

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-mp-01-fractions',
    subject: 'maths',
    subjectLabel: 'Maths · WB p. 63 · Fractions',
    question: 'Which two figures represent the SAME fraction?',
    options: [
      {label: 'A', text: '1 and 2', pct: 9.66},
      {label: 'B', text: '1 and 3', pct: 52.2, isCorrect: true},
      {label: 'C', text: '2 and 3', pct: 9.66},
      {label: 'D', text: '3 and 4', pct: 21.62},
    ],
    mistakeSummary: 'Students struggle to identify figures representing equal fractions when one figure (Figure 4) looks half-shaded visually but is NOT divided into equal parts.',
    explanation: 'Figure 1 (diagonal half of square) and Figure 3 (vertical half of semicircle) each show 1 equal part shaded out of 2 equal parts (1/2). Figure 2 shows 1/4 shaded, and Figure 4 has unequal parts.',
    correctionTips: [
      'Use relatable food sharing examples (like cutting a cake into 4 equal slices) to stress equal-sized parts.',
      'Use fraction circles to shade 1/4 and connect shaded parts (numerator) with total equal parts (denominator).',
      'Compare evenly divided shapes (Figure 3) with unevenly divided shapes (Figure 4) to spot the difference.',
    ],
    visualHint: 'Always check whether ALL parts are equal in size before naming the fraction.',
    image: '/images/class5/maths/mp-fractions.webp',
  },
  {
    id: 'ma-mp-02-perimeter',
    subject: 'maths',
    subjectLabel: 'Maths · WB p. 64 · Perimeter',
    question: 'The figure is made up of a square and rectangle. What is the perimeter of the figure? (5 cm, 3 cm, 2 cm)',
    options: [
      {label: 'A', text: '10 cm', pct: 17},
      {label: 'B', text: '20 cm', pct: 47, isCorrect: true},
      {label: 'C', text: '22 cm', pct: 21},
      {label: 'D', text: '24 cm', pct: 14},
    ],
    mistakeSummary: 'Students confuse the outer boundary of a composite shape with internal/shared edges, or miss outer sides while adding.',
    explanation: 'Perimeter counts ONLY the outermost boundary: 5 + 3 + 1.5 + 2 + 2 + 2 + 1.5 + 3 = 20 cm. Option C (22 cm) wrongly includes the internal shared edge; Option D (24 cm) double-counts shared edges.',
    correctionTips: [
      'Trace ONLY the outer boundary of a composite shape with a finger or coloured pencil — skip internal lines.',
      'Outline composite paper shapes using string, lay the string straight, and measure the total length.',
      'List every outer edge length in order around the shape before adding.',
    ],
    visualHint: 'Internal dotted lines are inside the shape and are NOT part of its perimeter.',
    image: '/images/class5/maths/mp-perimeter.webp',
  },
  {
    id: 'ma-mp-03-square-triangle',
    subject: 'maths',
    subjectLabel: 'Maths · WB p. 65 · Area & Perimeter',
    question: 'A wire forms a square of area 81 sq.cm. The same wire forms an equilateral triangle. What is one side of the triangle?',
    options: [
      {label: 'A', text: '9 cm', pct: 31.9},
      {label: 'B', text: '12 cm', pct: 39.5, isCorrect: true},
      {label: 'C', text: '36 cm', pct: 12.4},
      {label: 'D', text: '81 cm', pct: 11.5},
    ],
    mistakeSummary: 'Students stop halfway after finding the square side (9 cm) or the total wire length / perimeter (36 cm), without dividing by 3 for the triangle.',
    explanation: 'Area = 81 cm² → square side = 9 cm → total wire (perimeter) = 4 × 9 = 36 cm → equilateral triangle side = 36 ÷ 3 = 12 cm.',
    correctionTips: [
      'Clearly separate Area (space inside) from Perimeter (total wire length around the outside).',
      'Use straws or flexible wire of the same length to build a 4-sided square and reshape it into a 3-sided triangle.',
      'Break the problem into 3 steps: (1) Find square side, (2) Find perimeter, (3) Divide by 3 equal triangle sides.',
    ],
    visualHint: 'Same wire = same perimeter: 36 cm wire split into 3 equal sides gives 12 cm each.',
    image: '/images/class5/maths/mp-square-triangle.webp',
  },
  {
    id: 'ma-mp-04-protractor',
    subject: 'maths',
    subjectLabel: 'Maths · WB p. 66 · Protractor',
    question: 'What is the exact measure of the angle shown on the protractor?',
    options: [
      {label: 'A', text: '74°', pct: 12},
      {label: 'B', text: '76°', pct: 44, isCorrect: true},
      {label: 'C', text: '104°', pct: 36},
      {label: 'D', text: '106°', pct: 7},
    ],
    mistakeSummary: 'Students pick the wrong protractor scale (reading outer 104° instead of inner 76°) or misread tick marks between tens.',
    explanation: 'Count upward from the 0° mark on the arm aligned with the baseline: the inner scale reads 76°. Option C (104°) reads the wrong scale (180° − 76°).',
    correctionTips: [
      'Always start counting from 0° on the side where the angle’s base arm lies.',
      'First decide visually whether the angle is Acute (< 90°) or Obtuse (> 90°) — this prevents picking the wrong scale!',
      'Practice aligning paper cut-out angles onto the protractor center point (origin) and baseline.',
    ],
    visualHint: 'Acute angle (< 90°) → pick 76°, never 104°!',
    image: '/images/class5/maths/mp-protractor.webp',
  },
];

export function getMathsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? MATHS_SEM2_LESSONS : MATHS_SEM1_LESSONS;
}
