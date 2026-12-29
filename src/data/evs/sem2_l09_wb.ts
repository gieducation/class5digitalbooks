import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsC5L09Wb: UnitLesson = {
  id: 'evs-c5-l09',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 9',
  title: bi('Safety and Emergency Services', 'భద్రతా మరియు అత్యవసర సేవలు'),
  subtitle: bi('Match Helplines · Sort Safe vs Unsafe · Improve Your Learning Quiz (pp. 230–257)', 'హెల్ప్‌లైన్లు · సురక్షిత vs ప్రమాదకర · క్విజ్'),
  month: 'Dec – Jan',
  pages: '230–257',
  focusBadge: 'CG-3 · Safety',
  lang: 'en-IN',
  steps: [
    {
      id: 'l09-helpline-match',
      label: bi('Match Helplines', 'నంబర్ల జతపరచడం'),
      emoji: '📞',
      block: {
        type: 'match',
        title: bi('Match Every Emergency Number to Its Service (TB pp. 236, 250–253)', 'ప్రతి అత్యవసర నంబర్‌ను సరైన సేవతో జతపరచండి'),
        instruction: bi('Connect each toll-free number to the right emergency team.', 'ప్రతి నంబర్‌ను సరైన సేవతో జతపరచండి.'),
        pairs: [
          {id: 'h1', left: '108', right: 'Emergency Ambulance'},
          {id: 'h2', left: '104', right: 'Health Helpline (Doctor Advice)'},
          {id: 'h3', left: '101', right: 'Fire Service'},
          {id: 'h4', left: '100', right: 'AP Police'},
          {id: 'h5', left: '1098', right: 'Childline (Child Help)'},
          {id: 'h6', left: '1930', right: 'Cybercrime / OTP Fraud'},
        ],
      },
    },
    {
      id: 'l09-safety-sort',
      label: bi('Safe vs Unsafe', 'సురక్షితం vs ప్రమాదం'),
      emoji: '⚠️',
      block: {
        type: 'sort',
        title: bi('Sort Actions into Safe or Unsafe (TB pp. 232–245)', 'సురక్షిత vs ప్రమాదకర చర్యలు'),
        instruction: bi('Classify each habit correctly.', 'ప్రతి అలవాటును సరైన వర్గంలో పెట్టండి.'),
        buckets: [
          {id: 'safe', label: bi('Safe ✅', 'సురక్షితం ✅')},
          {id: 'unsafe', label: bi('Unsafe ⚠️', 'ప్రమాదకరం ⚠️')},
        ],
        items: [
          {id: 's1', label: bi('Use a sharpener for pencils', 'పెన్సిల్‌కు షార్పనర్ వాడటం'), bucketId: 'safe'},
          {id: 's2', label: bi('Using mobile while charging', 'ఛార్జింగ్‌లో ఫోన్ వాడటం'), bucketId: 'unsafe'},
          {id: 's3', label: bi('Walking on the footpath', 'ఫుట్‌పాత్‌పై నడవడం'), bucketId: 'safe'},
          {id: 's4', label: bi('Travelling on bus footboard', 'బస్సు ఫుట్‌బోర్డ్‌పై ప్రయాణం'), bucketId: 'unsafe'},
          {id: 's5', label: bi('Wearing a helmet on bike', 'హెల్మెట్ ధరించడం'), bucketId: 'safe'},
          {id: 's6', label: bi('Triple riding on two-wheeler', 'బైక్‌పై ముగ్గురు ప్రయాణం'), bucketId: 'unsafe'},
          {id: 's7', label: bi('Wearing life jacket on boat', 'పడవలో లైఫ్ జాకెట్ వేసుకోవడం'), bucketId: 'safe'},
          {id: 's8', label: bi('Sharing OTP from unknown link', 'తెలియని లింక్‌కు OTP చెప్పడం'), bucketId: 'unsafe'},
        ],
      },
    },
    {
      id: 'l09-quiz',
      label: bi('Improve Learning Quiz', 'క్విజ్'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Improve Your Learning — Safety & Emergency (TB pp. 256–257)', 'భద్రత & అత్యవసర సేవలు — క్విజ్'),
        questions: [
          {id: 'sq1', prompt: bi('1) Which of the following is kept in a First Aid box?', 'ప్రథమ చికిత్స పెట్టెలో ఉంచేది ఏది?'), options: ['Toys', 'Cotton', 'Books', 'Chalk'], correctIndex: 1},
          {id: 'sq2', prompt: bi('2) Why should we not play with matchsticks?', 'అగ్గిపుల్లలతో ఎందుకు ఆడకూడదు?'), options: ['It wastes time', 'It may cause fire accidents', 'It is expensive', 'It makes noise'], correctIndex: 1},
          {id: 'sq3', prompt: bi('3) If someone asks for your OTP online, you should:', 'ఆన్‌లైన్‌లో OTP అడిగితే ఏం చేయాలి?'), options: ['Share it', 'Inform elders', 'Post it online', 'Call friends'], correctIndex: 1},
          {id: 'sq4', prompt: bi('4) Which action can lead to drowning?', 'నీటిలో మునిగిపోయే ప్రమాదం దేని వల్ల?'), options: ['Swimming with elders', 'Deep water without swimming', 'Using a safety jacket', 'Learning from trainer'], correctIndex: 1},
          {id: 'sq5', prompt: bi('5) Which emergency number should be called for child help?', 'పిల్లల సహాయం కోసం ఏ నంబర్‌కు కాల్ చేయాలి?'), options: ['1098', '100', '104', '101'], correctIndex: 0},
          {id: 'sq6', prompt: bi('7) Which toll-free number is for cybercrime complaints?', 'సైబర్ క్రైమ్ ఫిర్యాదులకు ఏ నంబర్?'), options: ['101', '104', '108', '1930'], correctIndex: 3},
          {id: 'sq7', prompt: bi('For how many seconds should we wash hands against COVID-19?', 'COVID-19 నివారణకు ఎన్ని సెకన్లు చేతులు కడుక్కోవాలి?'), options: ['5 seconds', '10 seconds', '20 seconds', '2 seconds'], correctIndex: 2},
          {id: 'sq8', prompt: bi('What should you NOT do for a dog bite?', 'కుక్క కాటుకు ఏం చేయకూడదు?'), options: ['Wash with soap', 'Apply antiseptic', 'Cover with cloth/bandage', 'See doctor immediately'], correctIndex: 2},
        ],
      },
    },
  ],
};
