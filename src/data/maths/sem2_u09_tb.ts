import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const maC5U09Tb: TextbookLesson = {
  id: 'ma-c5-u09',
  subject: 'maths',
  semester: 'sem2',
  number: 'Unit 9',
  title: bi('Time', 'కాలం'),
  subtitle: bi(
    'Part 1 (pp. 156–178): AM & PM · 24-Hour Clock · Seconds · Conversions · Leap Year',
    'భాగం 1 (పేజీలు 156–178): AM & PM · 24 గంటల గడియారం · సెకన్లు · మార్పిడి · లీపు సంవత్సరం',
  ),
  pages: '156–178 (of 156–183)',
  focusBadge: 'CG-3 · Part 1',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'Part 7',
  steps: [
    {
      id: 'tb-u09-journey',
      label: bi('Journey & Try These', 'ప్రయాణం'),
      emoji: '🚆',
      card: {
        type: 'listen-story',
        title: bi('Unit 9 Time — Mahitha & Nikhitha’s Journey (Pages 156–157)', 'అధ్యాయం 9 కాలం — మహిత & నిఖిత ప్రయాణం (పేజీలు 156–157)'),
        image: '/images/class5/maths/u09-journey-train.webp',
        imageAlt: 'Father and two sisters at a railway platform near a train',
        prompts: [
          bi('Learning Outcomes (CG-3): AM & PM · 12-hour vs 24-hour clock · Seconds · Leap year vs non-leap year.', 'అభ్యసన ఫలితాలు (CG-3): AM & PM · 12/24 గంటల గడియారం · సెకన్లు · లీపు సంవత్సరం.'),
          bi('1 hour = 60 minutes, so 2 hours = 120 minutes!', '1 గంట = 60 నిమిషాలు, కాబట్టి 2 గంటలు = 120 నిమిషాలు!'),
          bi('Try these: 1) Bus starts 6:30 AM + 2 hrs → Reaches Rajamahendravaram at 8:30 AM. 2) Train starts 3:00 PM + 1 hr 45 min → Reaches Eluru at 4:45 PM.', 'ఇవి చేయండి: 1) 6:30 AM + 2 గం. = 8:30 AM · 2) 3:00 PM + 1 గం. 45 ని. = 4:45 PM.'),
        ],
      },
    },
    {
      id: 'tb-u09-library',
      label: bi('9.1 AM & PM', '9.1 AM & PM'),
      emoji: '📚',
      card: {
        type: 'listen-story',
        title: bi('9.1 AM & PM — Library Timings (Pages 158–159)', '9.1 AM & PM — గ్రంథాలయ సమయాలు (పేజీలు 158–159)'),
        image: '/images/class5/maths/u09-library-board.webp',
        imageAlt: 'Wooden board showing Library Timings 8 AM - 11 AM and 2 PM - 6 PM with student',
        prompts: [
          bi('AM (Ante Meridiem): Before 12 Noon (midnight 12 to before noon 12).', 'AM (Ante Meridiem): మధ్యాహ్నం 12 గంటల ముందు (రాత్రి 12 నుండి మధ్యాహ్నం 12 వరకు).'),
          bi('PM (Post Meridiem): After 12 Noon (noon 12 to before midnight 12).', 'PM (Post Meridiem): మధ్యాహ్నం 12 గంటల తర్వాత (మధ్యాహ్నం 12 నుండి రాత్రి 12 వరకు).'),
        ],
      },
    },
    {
      id: 'tb-u09-act1a',
      label: bi('Activity 1 · Morning', 'కృత్యం 1 · ఉదయం'),
      emoji: '🌅',
      card: {
        type: 'listen-story',
        title: bi('Activity – 1 (a): Morning Routine AM or PM? (Pages 158–159)', 'కృత్యం – 1 (అ): ఉదయం పనులు — AM నా PM నా? (పేజీలు 158–159)'),
        image: '/images/class5/maths/u09-ampm-act1a.webp',
        imageAlt: 'Waking up at 6:00, getting dressed at 7:45 and eating breakfast at 8:00',
        prompts: [
          bi('Waking up (6:00) → AM · Getting dressed (7:45) → AM · Eating breakfast (8:00) → AM.', 'నిద్ర లేవడం (6:00) → AM · తయారవడం (7:45) → AM · అల్పాహారం (8:00) → AM.'),
        ],
      },
    },
    {
      id: 'tb-u09-act1b',
      label: bi('Activity 1 · Day/Night', 'కృత్యం 1 · పగలు/రాత్రి'),
      emoji: '🌙',
      card: {
        type: 'listen-story',
        title: bi('Activity – 1 (b): School to Bedtime — AM or PM? (Pages 160–161)', 'కృత్యం – 1 (ఆ): బడి నుండి నిద్ర వరకు (పేజీలు 160–161)'),
        image: '/images/class5/maths/u09-ampm-act1b.webp',
        imageAlt: 'School at 8:30, lunch at 1:00, play at 4:00, return at 4:30, study at 6:00, sleep at 9:00',
        prompts: [
          bi('School (8:30) → AM · Lunch (1:00) → PM · Play (4:00) → PM · Return home (4:30) → PM · Study (6:00/8:00) → PM · Sleep (9:00) → PM.', 'బడి (8:30) → AM · భోజనం (1:00) → PM · ఆట (4:00) → PM · ఇంటికి (4:30) → PM · చదువు → PM · నిద్ర (9:00) → PM.'),
          bi('Do these: Fill in a table of your own daily activities with Time and AM/PM!', 'ఇవి చేయండి: మీ రోజువారీ పనుల పట్టికను సమయం, AM/PM తో పూర్తి చేయండి!'),
        ],
      },
    },
    {
      id: 'tb-u09-railway',
      label: bi('24-Hour Clock', '24 గంటల గడియారం'),
      emoji: '🚉',
      card: {
        type: 'listen-story',
        title: bi('Digital Clock at a Railway Station (Pages 162–163)', 'రైల్వే స్టేషన్ డిజిటల్ గడియారం (పేజీలు 162–163)'),
        image: '/images/class5/maths/u09-railway-digital.webp',
        imageAlt: 'Raju and his father looking at a railway station digital clock showing 18:06',
        prompts: [
          bi('Railways use the 24-hour clock so there is no confusion between AM and PM!', 'AM, PM గందరగోళం లేకుండా రైల్వేలో 24 గంటల గడియారాన్ని ఉపయోగిస్తారు!'),
          bi('18:06 hours = 18 − 12 = 6:06 PM! (Add 12 for PM hours after 12 noon.)', '18:06 గంటలు = 18 − 12 = 6:06 PM!'),
        ],
      },
    },
    {
      id: 'tb-u09-dial24',
      label: bi('12h ↔ 24h Dial', '12 గం. ↔ 24 గం.'),
      emoji: '🕒',
      card: {
        type: 'listen-story',
        title: bi('12-Hour to 24-Hour Dial & Examples 1–3 (Pages 162–165)', '12–24 గంటల డయల్ & ఉదాహరణలు 1–3 (పేజీలు 162–165)'),
        image: '/images/class5/maths/u09-24h-dial.webp',
        imageAlt: 'Clock face displaying 1 to 12 on the outer ring and 13 to 00 on the inner ring',
        prompts: [
          bi('Table: 1 AM→01:00 · 5 AM→05:00 · 7 AM→07:00 · 10 AM→10:00 · 12 Noon→12:00 · 2 PM→14:00 · 6 PM→18:00 · 9 PM→21:00 · 11 PM→23:00 · 12 Midnight→00:00.', 'పట్టిక: 1 AM→01:00 · 12 మధ్యాహ్నం→12:00 · 2 PM→14:00 · 6 PM→18:00 · 9 PM→21:00 · 11 PM→23:00 · అర్ధరాత్రి 12→00:00.'),
          bi('Ex-1: 3 PM = 15:00 · 9:30 PM = 21:30. Ex-2: Flower shop 8:15 AM + 4h 15m = 12:30 PM. Ex-3: Jahnavi 4:15 PM − 1h 15m = 3:00 PM.', 'ఉదా: 3 PM = 15:00 · 9:30 PM = 21:30 · పూల షాపు = 12:30 PM · జాహ్నవి = 3:00 PM.'),
          bi('Do this match: 9:40 AM↔09:40 · 3:20 PM↔15:20 · 6:25 AM↔06:25 · 6:25 PM↔18:25 · 11:40 PM↔23:40.', 'ఇది చేయండి: 9:40 AM↔09:40 · 3:20 PM↔15:20 · 6:25 AM↔06:25 · 6:25 PM↔18:25 · 11:40 PM↔23:40.'),
        ],
      },
    },
    {
      id: 'tb-u09-trains-ex1',
      label: bi('Trains & Ex – 1', 'రైళ్లు & అభ్యాసం – 1'),
      emoji: '⏱️',
      card: {
        type: 'tb-check',
        title: bi('Vijayawada Trains & EXERCISE – 1 (Pages 166–167)', 'విజయవాడ రైళ్ల పట్టిక & అభ్యాసం – 1 (పేజీలు 166–167)'),
        subtitle: bi('All train durations & 5 exercise questions', 'రైళ్ల ప్రయాణ సమయాలు & 5 ప్రశ్నలు'),
        items: [
          {
            kind: 'reveal-answer',
            id: 'u09-trains',
            number: 1,
            prompt: bi('Train durations: Ratnachal (6:05 AM→12:10 PM) · Tirupati Double Decker (3:55 AM→11:55 PM) · Coramandal (9:55 AM→17:55 PM).', 'రైళ్ల ప్రయాణ సమయం: రత్నాచల్ · తిరుపతి డబుల్ డెక్కర్ · కోరమాండల్.'),
            answer: bi('Ratnachal: 6 h 05 m · Tirupati: 20 h 00 m as printed (likely textbook typo for 3:55 PM→11:55 PM = 8 h 00 m) · Coramandal: 8 h 00 m (17:55 = 5:55 PM).', 'రత్నాచల్: 6 గం. 05 ని. · తిరుపతి: ముద్రణ ప్రకారం 20 గం. (3:55 PM→11:55 PM అయితే 8 గం.) · కోరమాండల్: 8 గం.'),
          },
          {
            kind: 'reveal-answer',
            id: 'u09-ex1-q1',
            number: 2,
            prompt: bi('Ex-1 Q1: Convert to 24-hour digital format: a) 2:25 p.m. · b) 4:30 p.m.', '24 గంటల ఫార్మాట్‌లో రాయండి: a) 2:25 p.m. · b) 4:30 p.m.'),
            image: '/images/class5/maths/u09-ex1-digital.webp',
            answer: bi('a) 14:25 · b) 16:30.', 'a) 14:25 · b) 16:30.'),
          },
          {
            kind: 'reveal-answer',
            id: 'u09-ex1-q25',
            number: 3,
            prompt: bi('2) Sports 10:45 AM to 3:45 PM · 3) 22:00 hrs in 12h · 4) 5:30 PM in 24h · 5) 4:30 PM + 80 min.', '2) క్రీడలు · 3) 22:00 గం. · 4) 5:30 PM · 5) 4:30 PM + 80 ని.'),
            answer: bi('2) 5 hours · 3) 10:00 PM · 4) 17:30 hours · 5) 5:50 PM (80 min = 1 h 20 m)!', '2) 5 గంటలు · 3) 10:00 PM · 4) 17:30 గంటలు · 5) 5:50 PM!'),
          },
        ],
      },
    },
    {
      id: 'tb-u09-second-hand',
      label: bi('Second Hand', 'సెకన్ల ముల్లు'),
      emoji: '⏲️',
      card: {
        type: 'listen-story',
        title: bi('Project Work & Introduction to Second Hand (Pages 168–169)', 'ప్రాజెక్టు & సెకన్ల ముల్లు పరిచయం (పేజీలు 168–169)'),
        image: '/images/class5/maths/u09-sec-clock.webp',
        imageAlt: 'Unlabelled clock face for colouring hour, minute and second hands',
        prompts: [
          bi('Project work: Note the starting time, returning time & hours worked of parents/neighbours.', 'ప్రాజెక్టు: తల్లిదండ్రులు పనికి వెళ్లే సమయం, వచ్చే సమయం నమోదు చేయండి.'),
          bi('Colour the Hour hand black, Minute hand green, and Longest (Second) hand red!', 'గంటల ముల్లు నలుపు, నిమిషాల ముల్లు ఆకుపచ్చ, సెకన్ల ముల్లు ఎరుపు రంగు వేయండి!'),
          bi('Each small tick = 1 second · Each number = × 5 seconds · 1 full round = 12 × 5 = 60 seconds = 1 minute!', 'ఒక చిన్న గీత = 1 సెకను · 1 నిమిషం = 60 సెకన్లు!'),
        ],
      },
    },
    {
      id: 'tb-u09-sec-ex1',
      label: bi('Read Sec · Ex 1', 'సెకన్లు చదవడం'),
      emoji: '🕰️',
      card: {
        type: 'listen-story',
        title: bi('Example 1 — 3:00:10 (Pages 170–171)', 'ఉదాహరణ 1 — 3:00:10 (పేజీలు 170–171)'),
        image: '/images/class5/maths/u09-sec-ex1-pair.webp',
        imageAlt: 'Two analog clocks showing second hand moving from 12 to 2 (10 seconds)',
        prompts: [
          bi('Seconds hand moved from 12 to 2 → 2 × 5 = 10 divisions = 10 seconds!', 'సెకన్ల ముల్లు 12 నుండి 2 వరకు తిరిగింది → 2 × 5 = 10 సెకన్లు!'),
          bi('Time shown on second clock = 3 hours 0 minutes 10 seconds.', 'సమయం = 3 గం. 0 ని. 10 సె.'),
        ],
      },
    },
    {
      id: 'tb-u09-clock-samples',
      label: bi('5:10:15 & 3:25:15', '5:10:15 & 3:25:15'),
      emoji: '🕐',
      card: {
        type: 'listen-story',
        title: bi('Reading hh : mm : ss — 5:10:15 & 3:25:15 (Pages 170–171)', 'సమయం చదవడం — 5:10:15 & 3:25:15 (పేజీలు 170–171)'),
        image: '/images/class5/maths/u09-clock-51015.webp',
        imageAlt: 'Pink rimmed clock showing 5 hours 10 minutes 15 seconds',
        prompts: [
          bi('Top sample clock: 5 hours, 10 minutes (2×5), 15 seconds (3×5) → 5:10:15!', 'పై గడియారం: 5 గం., 10 ని., 15 సె. → 5:10:15!'),
          bi('Example 2 clock: 3 hours, 25 minutes (5×5), 15 seconds (3×5) → 3:25:15!', 'ఉదాహరణ 2 గడియారం: 3 గం., 25 ని., 15 సె. → 3:25:15!'),
        ],
      },
    },
    {
      id: 'tb-u09-clock-32515',
      label: bi('Ex 2 · 3:25:15', 'ఉదా 2 · 3:25:15'),
      emoji: '🕑',
      card: {
        type: 'listen-story',
        title: bi('Example 2 Clock — 3:25:15 (Pages 170–171)', 'ఉదాహరణ 2 గడియారం — 3:25:15 (పేజీలు 170–171)'),
        image: '/images/class5/maths/u09-clock-32515.webp',
        imageAlt: 'Pink rimmed clock showing 3 hours 25 minutes 15 seconds',
        prompts: [
          bi('Hour hand past 3 · Minute hand on 5 (25 min) · Second hand on 3 (15 sec).', 'గంటల ముల్లు 3 దాటి, నిమిషాల ముల్లు 5 పై (25 ని.), సెకన్ల ముల్లు 3 పై (15 సె.).'),
        ],
      },
    },
    {
      id: 'tb-u09-dothis-clock',
      label: bi('Do This Clock', 'గడియారం చదవండి'),
      emoji: '🕖',
      card: {
        type: 'listen-story',
        title: bi('Do This — Read the Exact Time (Pages 170–171)', 'ఇది చేయండి — ఖచ్చితమైన సమయం (పేజీలు 170–171)'),
        image: '/images/class5/maths/u09-dothis-clock.webp',
        imageAlt: 'Pink rimmed clock with hour hand approaching 8, minute hand on 11 and second hand on 4',
        prompts: [
          bi('Hour hand between 7 and 8 → 7 hours!', 'గంటల ముల్లు 7, 8 మధ్య → 7 గంటలు!'),
          bi('Minute hand at 11 → 11 × 5 = 55 minutes!', 'నిమిషాల ముల్లు 11 పై → 55 నిమిషాలు!'),
          bi('Second hand at 4 → 4 × 5 = 20 seconds! Exact Time = 7 : 55 : 20!', 'సెకన్ల ముల్లు 4 పై → 20 సెకన్లు! సమయం = 7 : 55 : 20!'),
        ],
      },
    },
    {
      id: 'tb-u09-conversions',
      label: bi('Convert to Seconds', 'సెకన్లలోకి మార్పిడి'),
      emoji: '🧮',
      card: {
        type: 'listen-story',
        title: bi('Min/Hours → Seconds & Examples 1–3 (Pages 172–177)', 'నిమి./గంటలు → సెకన్లు & ఉదాహరణలు (పేజీలు 172–177)'),
        prompts: [
          bi('1 minute = 60 seconds · 1 hour = 60 minutes = 3600 seconds.', '1 నిమిషం = 60 సెకన్లు · 1 గంట = 60 నిమిషాలు = 3600 సెకన్లు.'),
          bi('Do these (Min→Sec): 8m = 480s · 10m = 600s · 15m = 900s.', 'నిమి. → సె.: 8 = 480 · 10 = 600 · 15 = 900 సె.'),
          bi('Do these (Hr→Sec): 2h = 7200s · 3h = 10,800s · 4h = 14,400s.', 'గం. → సె.: 2 = 7200 · 3 = 10,800 · 4 = 14,400 సె.'),
          bi('Ex-1: 1 h 12 m 10 s = 3600 + 720 + 10 = 4330 s.', 'ఉదా-1: 1 గం. 12 ని. 10 సె. = 4330 సె.'),
          bi('Ex-2 (Ramaiah): 3h 45m + 3h 55m = 6h 100m = 7h 40m.', 'ఉదా-2 (రామయ్య): 7 గం. 40 ని.'),
          bi('Ex-3 (Bhavya): 10h 30m − 9h 45m = 9h 90m − 9h 45m = 45 min.', 'ఉదా-3 (భవ్య): 45 నిమిషాలు.'),
          bi('Do these (p. 176): 1h 10m 12s = 4212 s · 2h 5m 30s = 7530 s.', 'ఇవి చేయండి: 4212 సె. · 7530 సె.'),
          bi('Try These: 1 day = 86,400 s · 1 week = 604,800 s · 30-day month = 2,592,000 s!', 'ప్రయత్నించండి: రోజు = 86,400 సె. · వారం = 604,800 సె. · 30 రోజుల నెల = 2,592,000 సె.!'),
        ],
      },
    },
    {
      id: 'tb-u09-leap',
      label: bi('9.2 Leap Year', '9.2 లీపు సంవత్సరం'),
      emoji: '📅',
      card: {
        type: 'listen-story',
        title: bi('9.2 Leap Year — 2027 vs 2028 Calendars (Page 178)', '9.2 లీపు సంవత్సరం — 2027 vs 2028 క్యాలెండర్లు (పేజీ 178)'),
        image: '/images/class5/maths/u09-leap-calendars.webp',
        imageAlt: 'Full-year calendars for 2027 (365 days) and 2028 (366 days, Feb 29 leap year)',
        prompts: [
          bi('Our former Prime Minister Morarji Desai was born on 29-02-1896 — a Leap Year date!', 'మాజీ ప్రధాని మొరార్జీ దేశాయ్ 29-02-1896 న జన్మించారు — లీపు సంవత్సరం తేదీ!'),
          bi('Normal year (2027): February has 28 days → Total = 365 days.', 'సాధారణ సంవత్సరం (2027): ఫిబ్రవరి = 28 రోజులు → మొత్తం = 365 రోజులు.'),
          bi('Leap year (2028): Every 4 years February gets 29 days → Total = 366 days!', 'లీపు సంవత్సరం (2028): ప్రతి 4 ఏళ్లకు ఫిబ్రవరి = 29 రోజులు → మొత్తం = 366 రోజులు!'),
        ],
      },
    },
    {
      id: 'tb-u09-continued',
      label: bi('Continued in Part 7', 'భాగం 7 లో కొనసాగింపు'),
      emoji: '⏳',
      card: {
        type: 'continued',
        nextPartLabel: 'Part 7 of 10 (Non-Languages TB)',
        pendingPages: '179–184',
        note: bi(
          'Unit 9 Time continues from page 179 (Leap Year Telugu page, remaining exercises, Improve Your Learning) plus the Maths Mind Map (p. 184) in Part 7!',
          'అధ్యాయం 9 కాలం పేజీ 179 నుండి మరియు గణిత భావనాపటం (p. 184) తదుపరి PDF భాగంలో కొనసాగుతాయి.',
        ),
      },
    },
  ],
};
