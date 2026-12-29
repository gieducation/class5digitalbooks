import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsC5L07Wb: UnitLesson = {
  id: 'evs-c5-l07',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 7',
  title: bi('Our Government', 'మన ప్రభుత్వం'),
  subtitle: bi('Three Organs · Levels of Govt · Rural vs Urban · Mandal Institutions · Improve Your Learning (pp. 186–207)', 'మూడు అంగాలు · ప్రభుత్వ స్థాయిలు · గ్రామీణ vs పట్టణ · మండల సంస్థలు'),
  month: 'November',
  pages: '186–207',
  focusBadge: 'CG-1 · CG-4',
  lang: 'en-IN',
  steps: [
    {
      id: 'l07-organs-match',
      label: bi('Match Organs & Roles', 'అంగాలు & విధులు'),
      emoji: '⚖️',
      block: {
        type: 'match',
        title: bi('Match the Organ / Institution with Its Role', 'సంస్థ / అంగాన్ని దాని విధితో జతపరచండి'),
        instruction: bi('Connect each body of government to what it does.', 'ప్రతి ప్రభుత్వ అంగాన్ని సరైన పనితో జతపరచండి.'),
        pairs: [
          {id: 'g1', left: 'Legislature', right: 'Makes the laws'},
          {id: 'g2', left: 'Executive', right: 'Implements the laws'},
          {id: 'g3', left: 'Judiciary', right: 'Upholds laws & gives justice'},
          {id: 'g4', left: 'PHC (108)', right: 'Free treatment & vaccines'},
          {id: 'g5', left: 'Tahsildar Office', right: 'Land records & certificates'},
          {id: 'g6', left: 'MEO Office', right: 'Supervises mandal schools'},
        ],
      },
    },
    {
      id: 'l07-rural-urban-sort',
      label: bi('Sort Rural / Urban', 'గ్రామీణ / పట్టణ'),
      emoji: '🏙️',
      block: {
        type: 'sort',
        title: bi('Classify Rural vs Urban Local Bodies (TB pp. 194–200)', 'గ్రామీణ vs పట్టణ స్థానిక సంస్థలు'),
        instruction: bi('Place each local body or leader into Rural or Urban.', 'ప్రతి అంశాన్ని గ్రామీణ లేదా పట్టణ వర్గంలో వేయండి.'),
        buckets: [
          {id: 'rural', label: bi('Rural Local Govt', 'గ్రామీణ స్థానిక ప్రభుత్వం')},
          {id: 'urban', label: bi('Urban Local Govt', 'పట్టణ స్థానిక ప్రభుత్వం')},
        ],
        items: [
          {id: 'ru1', label: bi('Gram Panchayat (Sarpanch)', 'గ్రామ పంచాయతీ (సర్పంచ్)'), bucketId: 'rural'},
          {id: 'ru2', label: bi('Mandal Parishad (MPTC / MPP)', 'మండల పరిషత్ (MPTC/MPP)'), bucketId: 'rural'},
          {id: 'ru3', label: bi('Zilla Parishad (ZPTC)', 'జిల్లా పరిషత్ (ZPTC)'), bucketId: 'rural'},
          {id: 'ru4', label: bi('Municipality (Councillors)', 'మున్సిపాలిటీ (కౌన్సిలర్లు)'), bucketId: 'urban'},
          {id: 'ru5', label: bi('Municipal Corporation (Mayor)', 'మున్సిపల్ కార్పొరేషన్ (మేయర్)'), bucketId: 'urban'},
          {id: 'ru6', label: bi('District Collector', 'జిల్లా కలెక్టర్'), bucketId: 'rural'},
        ],
      },
    },
    {
      id: 'l07-quiz',
      label: bi('Improve Learning Quiz', 'క్విజ్'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Improve Your Learning — Our Government (TB pp. 204–207)', 'మన ప్రభుత్వం — క్విజ్'),
        questions: [
          {id: 'gq1', prompt: bi('1) How many states and union territories are there in India today?', 'ప్రస్తుతం భారతదేశంలో రాష్ట్రాలు మరియు కేంద్రపాలిత ప్రాంతాలు?'), options: ['28, 6', '20, 8', '25, 5', '28, 8'], correctIndex: 3},
          {id: 'gq2', prompt: bi('2) On which date did India get Independence from British rule?', 'భారతదేశానికి స్వాతంత్ర్యం ఎప్పుడు వచ్చింది?'), options: ['14th August 1947', '15th August 1947', '26 January 1950', '26 January 1951'], correctIndex: 1},
          {id: 'gq3', prompt: bi('3) What is the minimum age for a citizen to vote in India?', 'భారతదేశంలో ఓటు వేయడానికి కనీస వయస్సు?'), options: ['16', '17', '18', '19'], correctIndex: 2},
          {id: 'gq4', prompt: bi('How many elected MPs sit in the Lok Sabha?', 'లోక్‌సభలో ఎంతమంది MPలు ఉన్నారు?'), options: ['175', '250', '500', '543'], correctIndex: 3},
          {id: 'gq5', prompt: bi('How many MLAs are in the Andhra Pradesh Assembly?', 'ఆంధ్రప్రదేశ్ శాసనసభలో ఎంతమంది MLAలు ఉన్నారు?'), options: ['119', '150', '175', '200'], correctIndex: 2},
          {id: 'gq6', prompt: bi('Who builds roads between one mandal and another mandal?', 'ఒక మండలం నుండి మరొక మండలానికి రోడ్లు వేసేది?'), options: ['Gram Panchayat', 'Mandal Parishad', 'Zilla Parishad', 'Police Station'], correctIndex: 2},
          {id: 'gq7', prompt: bi('What is the full form of MPTC?', 'MPTC పూర్తి రూపం ఏమిటి?'), options: ['Mandal Public Trust Council', 'Mandal Parishad Territorial Constituency', 'Municipal Town Council', 'Mandal Primary Teaching Centre'], correctIndex: 1},
          {id: 'gq8', prompt: bi('If someone damages a public park, which citizen duty is broken?', 'ప్రభుత్వ పార్కును ధ్వంసం చేస్తే ఏ పౌర బాధ్యత ఉల్లంఘించబడుతుంది?'), options: ['Voting', 'Protecting public property', 'Paying fees', 'Running elections'], correctIndex: 1},
        ],
      },
    },
  ],
};
