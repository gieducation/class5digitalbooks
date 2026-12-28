import type {UnitLesson} from '../../types/curriculum';

export const teC5L08Wb: UnitLesson = {
  id: 'te-c5-l08',
  subject: 'telugu',
  semester: 'sem2',
  number: 'పాఠం 8',
  title: 'ఇటిజ్ పండుగ',
  subtitle: 'సంస్కృతీ సంప్రదాయాలు · విభక్తి ప్రత్యయాలు (TB సాధన)',
  month: 'జనవరి',
  pages: '25–36',
  focusBadge: 'విభక్తి ప్రత్యయాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-meanings',
      label: 'అర్థాల జత',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'ఇటిజ్ పండుగ — పదాలు & అర్థాలు (పేజీ 29)',
        instruction: 'ఎడమ పదాన్ని కుడి అర్థంతో జతపరచండి.',
        image: '/images/class5/telugu/l08-procession.webp',
        pairs: [
          {id: 'm1', left: 'తుడుము', right: 'గిరిజన వాయిద్య పరికరం'},
          {id: 'm2', left: 'హేళన', right: 'ఎగతాళి'},
          {id: 'm3', left: 'అటక', right: 'చిన్నమిద్దె'},
          {id: 'm4', left: 'రొడ్డ కనుసు', right: 'గ్రామ ఊరేగింపు'},
          {id: 'm5', left: 'తోరణం', right: 'మామిడాకుల దండ'},
        ],
      },
    },
    {
      id: 'match-vibhakti',
      label: 'విభక్తుల జత',
      emoji: '📐',
      block: {
        type: 'match',
        title: 'విభక్తి ప్రత్యయాలు జతపరచండి (పేజీ 32)',
        instruction: 'విభక్తి ప్రత్యయాన్ని దాని విభక్తి పేరుతో జత చేయండి.',
        pairs: [
          {id: 'v1', left: 'డు, ము, వు, లు', right: 'ప్రథమా విభక్తి'},
          {id: 'v2', left: 'చేత, చే, తోడ, తో', right: 'తృతీయా విభక్తి'},
          {id: 'v3', left: 'కొరకు, కై', right: 'చతుర్థీ విభక్తి'},
          {id: 'v4', left: 'వలన, కంటె, పట్టి', right: 'పంచమీ విభక్తి'},
          {id: 'v5', left: 'కి, కు, యొక్క, లో', right: 'షష్ఠీ విభక్తి'},
          {id: 'v6', left: 'అందు, న', right: 'సప్తమీ విభక్తి'},
        ],
      },
    },
    {
      id: 'quiz-l08',
      label: 'క్విజ్',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'ఇటిజ్ పండుగ — తనిఖీ క్విజ్',
        image: '/images/class5/telugu/l08-dining.webp',
        questions: [
          {
            id: 'q1',
            prompt: '‘పిల్లి’ అనే పదానికి సమానార్థక పదం ఏది?',
            options: ['శునకం', 'అశ్వం', 'మార్జాలం', 'గజం'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'మట్టి ___ బొమ్మలు చేయవచ్చు.',
            options: ['వలన', 'కై', 'తో', 'గురించి'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: '‘పుస్తకం సంచిలో ఉంది.’ — ‘లో’ ఏ విభక్తి?',
            options: ['తృతీయా', 'చతుర్థీ', 'పంచమీ', 'షష్ఠీ'],
            correctIndex: 3,
          },
          {
            id: 'q4',
            prompt: '‘హేళన చేయడం’ అంటే ఏమిటి?',
            options: ['గౌరవంగా మాట్లాడడం', 'అందంగా మాట్లాడడం', 'కోపంగా మాట్లాడడం', 'అవమానకరంగా మాట్లాడడం'],
            correctIndex: 3,
          },
          {
            id: 'q5',
            prompt: 'మహాకుంభమేళా ఎన్ని సంవత్సరాలకు ఒకసారి వస్తుంది?',
            options: ['12 ఏళ్లు', '50 ఏళ్లు', '100 ఏళ్లు', '144 ఏళ్లు'],
            correctIndex: 3,
          },
        ],
      },
    },
  ],
};
