import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsC5L11Wb: UnitLesson = {
  id: 'evs-c5-l11',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 11',
  title: bi('Earth to Space', 'అవని నుండి అంతరిక్షానికి'),
  subtitle: bi('Match Indian Satellites · Sort Planets & Features · Improve Your Learning Quiz (pp. 278–301)', 'భారత ఉపగ్రహాలు · భ్రమణం vs పరిభ్రమణం · క్విజ్'),
  month: 'March',
  pages: '278–301',
  focusBadge: 'CG-2 · CG-5 · CG-7',
  lang: 'en-IN',
  steps: [
    {
      id: 'l11-sat-match',
      label: bi('Match Indian Satellites', 'ఉపగ్రహాల జతపరచడం'),
      emoji: '🛰️',
      block: {
        type: 'match',
        title: bi('Match Each Indian Artificial Satellite to Its Purpose (TB p. 292)', 'ప్రతి భారత ఉపగ్రహాన్ని దాని ప్రయోజనంతో జతపరచండి'),
        instruction: bi('Connect each ISRO satellite to what it does.', 'ప్రతి ఉపగ్రహాన్ని సరైన పనితో జతపరచండి.'),
        pairs: [
          {id: 'st1', left: 'INSAT', right: 'TV broadcasting & Weather'},
          {id: 'st2', left: 'EDUSAT', right: 'Education'},
          {id: 'st3', left: 'IRNSS', right: 'Navigation'},
          {id: 'st4', left: 'GSAT-7', right: 'Indian Navy Communication'},
          {id: 'st5', left: 'EMISAT', right: 'Defence'},
        ],
      },
    },
    {
      id: 'l11-rot-rev-sort',
      label: bi('Rotation vs Revolution', 'భ్రమణం vs పరిభ్రమణం'),
      emoji: '🔄',
      block: {
        type: 'sort',
        title: bi('Sort Facts: Rotation or Revolution? (TB pp. 286–289)', 'భ్రమణం vs పరిభ్రమణం'),
        instruction: bi('Place each Earth motion fact into the right column.', 'ప్రతి అంశాన్ని సరైన వర్గంలో పెట్టండి.'),
        buckets: [
          {id: 'rot', label: bi('Rotation (Spinning)', 'భ్రమణం (తన చుట్టూ)')},
          {id: 'rev', label: bi('Revolution (Orbit)', 'పరిభ్రమణం (సూర్యుని చుట్టూ)')},
        ],
        items: [
          {id: 'rr1', label: bi('Takes 24 hours', '24 గంటలు పడుతుంది'), bucketId: 'rot'},
          {id: 'rr2', label: bi('Causes day & night', 'పగలు, రాత్రి ఏర్పడతాయి'), bucketId: 'rot'},
          {id: 'rr3', label: bi('Takes 365 ¼ days', '365 ¼ రోజులు పడుతుంది'), bucketId: 'rev'},
          {id: 'rr4', label: bi('Causes seasons', 'ఋతువులు ఏర్పడతాయి'), bucketId: 'rev'},
          {id: 'rr5', label: bi('Like a spinning top', 'తిరిగే బొంగరంలా'), bucketId: 'rot'},
          {id: 'rr6', label: bi('Creates Leap Year (Feb 29)', 'లీపు సంవత్సరానికి కారణం'), bucketId: 'rev'},
        ],
      },
    },
    {
      id: 'l11-quiz',
      label: bi('Space & Earth Quiz', 'క్విజ్'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Improve Your Learning — Earth to Space (TB pp. 298–299)', 'అవని నుండి అంతరిక్షానికి — క్విజ్'),
        questions: [
          {id: 'eq1', prompt: bi('1) What is a model of the Earth called?', 'భూమి యొక్క నమూనాను ఏమంటారు?'), options: ['Map', 'Globe', 'Chart', 'Atlas'], correctIndex: 1},
          {id: 'eq2', prompt: bi('2) Revolution of the Earth causes:', 'భూపరిభ్రమణం వల్ల ఏర్పడేవి?'), options: ['Day and night', 'Seasons', 'Eclipses', 'Wind'], correctIndex: 1},
          {id: 'eq3', prompt: bi('3) Day and night occur because of:', 'పగలు, రాత్రి దేనివల్ల ఏర్పడతాయి?'), options: ['Revolution', 'Rotation', 'Seasons', 'Clouds'], correctIndex: 1},
          {id: 'eq4', prompt: bi('4) India & America have different timings because of:', 'భారతదేశం, అమెరికాలలో సమయ భేదానికి కారణం?'), options: ['Distance from Sun', 'Revolution', 'Rotation', 'Clouds'], correctIndex: 2},
          {id: 'eq5', prompt: bi('5) Celestial bodies revolving around the Sun in fixed paths:', 'సూర్యుని చుట్టూ నిర్ణీత మార్గాల్లో తిరిగేవి?'), options: ['Satellites', 'Planets', 'Stars', 'Comets'], correctIndex: 1},
          {id: 'eq6', prompt: bi('On which date did Chandrayaan-3 land on the Moon’s south pole?', 'చంద్రయాన్-3 చంద్రుని దక్షిణ ధ్రువంపై ఎప్పుడు దిగింది?'), options: ['22 Oct 2008', '22 Jul 2019', '14 Jul 2023', '23 Aug 2023'], correctIndex: 3},
          {id: 'eq7', prompt: bi('Which was India’s FIRST artificial satellite (1975)?', 'భారతదేశ మొదటి కృత్రిమ ఉపగ్రహం ఏది?'), options: ['INSAT', 'EDUSAT', 'Aryabhatta', 'Chandrayaan-1'], correctIndex: 2},
          {id: 'eq8', prompt: bi('How many satellites did ISRO launch in one mission in 2017?', '2017 లో ISRO ఒకేసారి ఎన్ని ఉపగ్రహాలను ప్రయోగించింది?'), options: ['27', '54', '104', '140'], correctIndex: 2},
          {id: 'eq9', prompt: bi('Who was the FIRST Indian astronaut to go to space (1984)?', 'అంతరిక్షంలోకి వెళ్లిన మొదటి భారతీయుడు?'), options: ['Rakesh Sharma', 'Sunita Williams', 'APJ Abdul Kalam', 'Ferdinand Magellan'], correctIndex: 0},
          {id: 'eq10', prompt: bi('12) When it is 1:30 PM in Tokyo, what time is it in Puttaparthi?', 'టోక్యోలో మధ్యాహ్నం 1:30 అయితే పుట్టపర్తిలో సమయం?'), options: ['4:30 AM', '10:00 AM', '1:30 PM', '8:30 PM'], correctIndex: 1},
        ],
      },
    },
  ],
};
