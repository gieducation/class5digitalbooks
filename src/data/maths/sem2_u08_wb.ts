import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const maC5U08Wb: UnitLesson = {
  id: 'ma-c5-u08',
  subject: 'maths',
  semester: 'sem2',
  number: 'Unit 8',
  title: bi('Measurements', 'కొలతలు'),
  subtitle: bi('Exercises 1–5 · Conversions · Weight & Capacity · Improve Learning (pp. 120–155)', 'అభ్యాసాలు 1–5 · మార్పిడులు · బరువు & పరిమాణం'),
  month: 'Feb – Mar',
  pages: '120–155',
  focusBadge: 'Complete · TB',
  lang: 'en-IN',
  steps: [
    {
      id: 'u08-unit-match',
      label: bi('Match Units', 'ప్రమాణాలు జతపరచు'),
      emoji: '📏',
      block: {
        type: 'match',
        title: bi('Match Conversions & Real-World Weights (TB pp. 122–154)', 'ప్రమాణాల మార్పిడి జతపరచండి'),
        instruction: bi('Pair each measurement with its exact equivalent or suitable unit.', 'ప్రతి కొలతను సరైన జవాబుతో జతపరచండి.'),
        pairs: [
          {id: 'm1', left: bi('1 cm', '1 సెం.మీ.'), right: bi('10 mm', '10 మి.మీ.')},
          {id: 'm2', left: bi('1 m', '1 మీటరు'), right: bi('100 cm', '100 సెం.మీ.')},
          {id: 'm3', left: bi('1 km', '1 కి.మీ.'), right: bi('1000 m', '1000 మీ.')},
          {id: 'm4', left: bi('1 quintal', '1 క్వింటాల్'), right: bi('100 kg', '100 కి.గ్రా.')},
          {id: 'm5', left: bi('1 ton', '1 టన్ను'), right: bi('1000 kg', '1000 కి.గ్రా.')},
          {id: 'm6', left: bi('1 Litre', '1 లీటరు'), right: bi('1000 ml', '1000 మి.లీ.')},
          {id: 'm7', left: bi('Single groundnut', 'వేరుశెనగ గింజ'), right: bi('Milligrams (mg)', 'మిల్లీగ్రాములు (mg)')},
        ],
      },
    },
    {
      id: 'u08-ex123-quiz',
      label: bi('Length Quiz (Ex 1–3)', 'పొడవు క్విజ్ (1–3)'),
      emoji: '📐',
      block: {
        type: 'quiz',
        title: bi('Exercises 1–3: mm, cm, m & km (TB pp. 128–141)', 'అభ్యాసాలు 1–3: పొడవు సమస్యలు'),
        questions: [
          {id: 'l1', prompt: bi('Activity 2: Safety pin is 1 cm 3 mm. In mm = ?', 'పిన్నీసు 1 సెం.మీ. 3 మి.మీ. = ఎన్ని మి.మీ.?'), options: ['10 mm', '13 mm', '31 mm', '103 mm'], correctIndex: 1},
          {id: 'l2', prompt: bi('Ex-1 A(a1): 7 cm 5 mm + 9 cm 6 mm =', '7 సెం.మీ. 5 మి.మీ. + 9 సెం.మీ. 6 మి.మీ. ='), options: ['16 cm 1 mm', '17 cm 1 mm', '17 cm 11 mm', '18 cm'], correctIndex: 1},
          {id: 'l3', prompt: bi('Ex-1 B2: Madhavi garland 80 cm + 60 cm =', '80 సెం.మీ. + 60 సెం.మీ. పూలదండ ='), options: ['120 cm', '130 cm', '140 cm', '160 cm'], correctIndex: 2},
          {id: 'l4', prompt: bi('Ex-1 B5: 18 cm line measured with 2 cm safety pin =', '18 సెం.మీ. రేఖను 2 సెం.మీ. పిన్నీసుతో కొలిస్తే:'), options: ['7 times', '8 times', '9 times', '10 times'], correctIndex: 2},
          {id: 'l5', prompt: bi('Ex-2 E2: 50 m wire − 45 m 70 cm =', '50 మీ. − 45 మీ. 70 సెం.మీ. ='), options: ['4 m 30 cm', '4 m 70 cm', '5 m 30 cm', '5 m 70 cm'], correctIndex: 0},
          {id: 'l6', prompt: bi('Ex-2 E4: 10 m cloth cut into 2 m curtains =', '10 మీ. గుడ్డతో 2 మీ. కర్టెన్లు:'), options: ['4', '5', '6', '8'], correctIndex: 1},
          {id: 'l7', prompt: bi('Ex-3 A(a): 15 km 500 m in metres =', '15 కి.మీ. 500 మీ. = ఎన్ని మీటర్లు?'), options: ['1550 m', '15050 m', '15500 m', '150500 m'], correctIndex: 2},
          {id: 'l8', prompt: bi('Ex-3 B5: Train runs 50 km/hr for 12 hours =', 'గంటకు 50 కి.మీ. వేగంతో 12 గంటల్లో:'), options: ['500 km', '550 km', '600 km', '650 km'], correctIndex: 2},
        ],
      },
    },
    {
      id: 'u08-unit-sort',
      label: bi('Pick ml or L', 'ml లేదా L వేరు'),
      emoji: '🥤',
      block: {
        type: 'sort',
        title: bi('Choose Appropriate Unit: ml or Litre (TB pp. 150–151)', 'సరైన ప్రమాణం ఎంచుకోండి: ml లేదా L'),
        instruction: bi('Sort each item into millilitres (ml) or Litres (L).', 'ప్రతి వస్తువును ml లేదా L సమూహంలో పెట్టండి.'),
        buckets: [
          {id: 'ml', label: bi('Millilitres (ml)', 'మిల్లీలీటర్లు (ml)')},
          {id: 'L', label: bi('Litres (L)', 'లీటర్లు (L)')},
        ],
        items: [
          {id: 'c1', label: bi('Tea in a cup', 'టీ కప్పు'), bucketId: 'ml'},
          {id: 'c2', label: bi('Shampoo sachet', 'షాంపూ ప్యాకెట్'), bucketId: 'ml'},
          {id: 'c3', label: bi('Cough syrup spoon', 'దగ్గు మందు చెంచా'), bucketId: 'ml'},
          {id: 'c4', label: bi('Ant’s payasam', 'చీమ తాగే పాయసం'), bucketId: 'ml'},
          {id: 'c5', label: bi('Overhead water tank', 'నీటి ట్యాంక్'), bucketId: 'L'},
          {id: 'c6', label: bi('Bucket of water', 'బకెట్ నీరు'), bucketId: 'L'},
          {id: 'c7', label: bi('Elephant’s payasam (20)', 'ఏనుగు పాయసం (20)'), bucketId: 'L'},
          {id: 'c8', label: bi('Lion’s payasam (6)', 'సింహం పాయసం (6)'), bucketId: 'L'},
        ],
      },
    },
    {
      id: 'u08-ex45-iyl',
      label: bi('Weight, Cap & IYL', 'బరువు, పరిమాణం & IYL'),
      emoji: '🌟',
      block: {
        type: 'quiz',
        title: bi('Exercises 4–5, Fun Maths & Improve Learning (TB pp. 146–155)', 'అభ్యాసాలు 4–5 & అభ్యసనాన్ని మెరుగుపరచుకోండి'),
        questions: [
          {id: 'w1', prompt: bi('Do these: Weight of a pen ≈ 20 ___', 'కలం బరువు ≈ 20 ___'), options: ['g', 'kg', 'quintal', 'ton'], correctIndex: 0},
          {id: 'w2', prompt: bi('Ex-4 Q5: Subbaiah harvested 120 + 520 + 150 kg veggies =', 'సుబ్బయ్య పండించిన మొత్తం కూరగాయలు:'), options: ['690 kg', '740 kg', '790 kg', '810 kg'], correctIndex: 2},
          {id: 'w3', prompt: bi('Ex-4 Q6: Samson (150 kg) vs Somi Reddy (1 quintal). Difference =', 'శాంసన్ (150 కి.గ్రా.) vs సోమిరెడ్డి (1 క్వింటాల్) తేడా:'), options: ['25 kg', '50 kg', '75 kg', '100 kg'], correctIndex: 1},
          {id: 'w4', prompt: bi('Ex-5 Q5: Cow 3 L 500 ml + Buffalo 5 L 680 ml =', 'ఆవు + గేదె మొత్తం పాలు:'), options: ['8 L 180 ml', '9 L 80 ml', '9 L 180 ml', '9 L 800 ml'], correctIndex: 2},
          {id: 'w5', prompt: bi('Fun Maths: Mug B=700 ml, A is 300 ml more than B. Mug C =', 'సరదా గణితం: మగ్గు B=700 ml అయితే మగ్గు C ='), options: ['900 ml', '1000 ml', '1100 ml', '1200 ml'], correctIndex: 2},
          {id: 'w6', prompt: bi('IYL Q2: Balance 2 kg watermelon with 500 g weight. Add =', '2 కి.గ్రా. పుచ్చకాయకు 500 గ్రా. తో ఎంత కలపాలి?'), options: ['1 kg', '1500 g (1.5 kg)', '2 kg', '2500 g'], correctIndex: 1},
          {id: 'w7', prompt: bi('IYL Q3: Jug (2 L 500 ml) − Mug (250 ml) =', 'జగ్గు − మగ్గు ='), options: ['2 L 150 ml', '2 L 250 ml', '2 L 350 ml', '2 L 750 ml'], correctIndex: 1},
          {id: 'w8', prompt: bi('IYL Q6: 350 ml blue + 1 L 200 ml yellow =', '350 ml + 1 L 200 ml ='), options: ['A) 1350 ml', 'B) 1250 ml', 'C) 1550 ml', 'D) 1050 ml'], correctIndex: 2},
        ],
      },
    },
  ],
};
