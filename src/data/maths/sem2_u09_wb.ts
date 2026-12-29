import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const maC5U09Wb: UnitLesson = {
  id: 'ma-c5-u09',
  subject: 'maths',
  semester: 'sem2',
  number: 'Unit 9',
  title: bi('Time (Part 1)', 'కాలం (భాగం 1)'),
  subtitle: bi('AM/PM · 24-Hour Clock · Second Hand Practice · Conversions · Leap Year (pp. 156–178)', 'AM/PM · 24 గం. గడియారం · సెకన్ల ముల్లు · లీపు సంవత్సరం'),
  month: 'March',
  pages: '156–178',
  focusBadge: 'Part 1 · TB',
  lang: 'en-IN',
  steps: [
    {
      id: 'u09-clock-lab',
      label: bi('Clock Practice', 'గడియారం సాధన'),
      emoji: '🕰️',
      block: {
        type: 'clock-practice',
        title: bi('Interactive Clock Practice — Hours, Minutes & Seconds (TB pp. 170–171)', 'గడియారం సాధన — గంటలు, నిమిషాలు, సెకన్లు'),
        instruction: bi('Inspect each textbook clock time showing the hour, minute and second hands!', 'పుస్తకంలోని ప్రతి గడియారం సమయాన్ని పరిశీలించండి!'),
        tasks: [
          {id: 'ck1', hour: 3, minute: 0, second: 10, prompt: bi('Example 1: 3 hours 0 minutes 10 seconds', 'ఉదాహరణ 1: 3 గం. 0 ని. 10 సె.')},
          {id: 'ck2', hour: 5, minute: 10, second: 15, prompt: bi('Sample Clock: 5 hours 10 minutes 15 seconds', 'నమూనా: 5 గం. 10 ని. 15 సె.')},
          {id: 'ck3', hour: 3, minute: 25, second: 15, prompt: bi('Example 2: 3 hours 25 minutes 15 seconds', 'ఉదాహరణ 2: 3 గం. 25 ని. 15 సె.')},
          {id: 'ck4', hour: 7, minute: 55, second: 20, prompt: bi('Do this: 7 hours 55 minutes 20 seconds', 'ఇది చేయండి: 7 గం. 55 ని. 20 సె.')},
        ],
      },
    },
    {
      id: 'u09-match-24h',
      label: bi('Match 12h ↔ 24h', '12 గం. ↔ 24 గం.'),
      emoji: '🚉',
      block: {
        type: 'match',
        title: bi('Do This (p. 164): Match 12-Hour & 24-Hour Times', 'ఇది చేయండి: 12 గంటల & 24 గంటల సమయాలు'),
        instruction: bi('Connect each 12-hour time to its 24-hour railway time.', 'ప్రతి సమయాన్ని సరైన 24 గంటల సమయంతో జతపరచండి.'),
        pairs: [
          {id: 'tm1', left: '9:40 AM', right: '09:40 Hours'},
          {id: 'tm2', left: '3:20 PM', right: '15:20 Hours'},
          {id: 'tm3', left: '6:25 AM', right: '06:25 Hours'},
          {id: 'tm4', left: '6:25 PM', right: '18:25 Hours'},
          {id: 'tm5', left: '11:40 PM', right: '23:40 Hours'},
          {id: 'tm6', left: '12:00 Midnight', right: '00:00 Hours'},
        ],
      },
    },
    {
      id: 'u09-ampm-sort',
      label: bi('Sort AM or PM', 'AM లేదా PM'),
      emoji: '🌅',
      block: {
        type: 'sort',
        title: bi('Activity 1: Daily Routine — AM or PM? (TB pp. 158–161)', 'కృత్యం 1: రోజువారీ పనులు — AM నా PM నా?'),
        instruction: bi('Sort each daily event into AM (before noon) or PM (after noon).', 'ప్రతి పనిని AM లేదా PM సమూహంలో పెట్టండి.'),
        buckets: [
          {id: 'am', label: bi('AM (Morning)', 'AM (ఉదయం)')},
          {id: 'pm', label: bi('PM (Afternoon/Night)', 'PM (మధ్యాహ్నం/రాత్రి)')},
        ],
        items: [
          {id: 'ap1', label: bi('Wake up (6:00)', 'నిద్ర లేవడం (6:00)'), bucketId: 'am'},
          {id: 'ap2', label: bi('Get dressed (7:45)', 'తయారవడం (7:45)'), bucketId: 'am'},
          {id: 'ap3', label: bi('Breakfast (8:00)', 'అల్పాహారం (8:00)'), bucketId: 'am'},
          {id: 'ap4', label: bi('Go to school (8:30)', 'బడికి వెళ్లడం (8:30)'), bucketId: 'am'},
          {id: 'ap5', label: bi('Lunch (1:00)', 'భోజనం (1:00)'), bucketId: 'pm'},
          {id: 'ap6', label: bi('Play games (4:00)', 'ఆటలాడటం (4:00)'), bucketId: 'pm'},
          {id: 'ap7', label: bi('Study at desk (6:00)', 'చదువుకోవడం (6:00)'), bucketId: 'pm'},
          {id: 'ap8', label: bi('Sleep (9:00)', 'నిద్రపోవడం (9:00)'), bucketId: 'pm'},
        ],
      },
    },
    {
      id: 'u09-quiz',
      label: bi('Ex 1, Sec & Leap', 'క్విజ్ · సెకన్లు · లీపు'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Exercise – 1, Conversions & Leap Year (TB pp. 166–178)', 'అభ్యాసం – 1, మార్పిడులు & లీపు సంవత్సరం'),
        questions: [
          {id: 'tq1', prompt: bi('Ex-1 Q1a: 2:25 p.m. in 24-hour clock =', '2:25 p.m. ను 24 గంటల గడియారంలో:'), options: ['02:25', '12:25', '14:25', '16:25'], correctIndex: 2},
          {id: 'tq2', prompt: bi('Ex-1 Q2: Sports 10:45 AM to 3:45 PM. Duration =', '10:45 AM నుండి 3:45 PM వరకు వ్యవధి:'), options: ['4 hours', '5 hours', '5 h 30 m', '6 hours'], correctIndex: 1},
          {id: 'tq3', prompt: bi('Ex-1 Q3: 22:00 hours in 12-hour format =', '22:00 గంటలు = 12 గంటల ఫార్మాట్‌లో:'), options: ['8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'], correctIndex: 2},
          {id: 'tq4', prompt: bi('Ex-1 Q5: Sneha starts 4:30 PM, works 80 min. Finishes =', '4:30 PM + 80 నిమిషాలు ='), options: ['5:30 PM', '5:40 PM', '5:50 PM', '6:00 PM'], correctIndex: 2},
          {id: 'tq5', prompt: bi('Do this clock (p. 170): Exact time shown =', 'ఇది చేయండి గడియారం చూపే సమయం:'), options: ['7:55:20', '8:10:55', '7:50:20', '8:55:20'], correctIndex: 0},
          {id: 'tq6', prompt: bi('Convert 1 hour 12 min 10 sec into seconds =', '1 గం. 12 ని. 10 సె. = ఎన్ని సెకన్లు?'), options: ['3610 s', '4210 s', '4330 s', '4430 s'], correctIndex: 2},
          {id: 'tq7', prompt: bi('Try These: How many seconds in 1 full day?', 'ఒక రోజులో ఎన్ని సెకన్లు ఉంటాయి?'), options: ['3,600 s', '43,200 s', '86,400 s', '90,000 s'], correctIndex: 2},
          {id: 'tq8', prompt: bi('2028 is a Leap Year. How many total days in 2028?', '2028 లీపు సంవత్సరంలో మొత్తం ఎన్ని రోజులు?'), options: ['364 days', '365 days', '366 days', '367 days'], correctIndex: 2},
        ],
      },
    },
  ],
};
