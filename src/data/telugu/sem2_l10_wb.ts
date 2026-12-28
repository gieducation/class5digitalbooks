import type {UnitLesson} from '../../types/curriculum';

export const teC5L10Wb: UnitLesson = {
  id: 'te-c5-l10',
  subject: 'telugu',
  semester: 'sem2',
  number: 'పాఠం 10',
  title: 'మంచి బహుమతి',
  subtitle: 'పఠనాభిలాష · సామెతలు & అవ్యయాలు (TB సాధన)',
  month: 'మార్చి',
  pages: '49–59',
  focusBadge: 'సామెతలు & అవ్యయాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-meanings',
      label: 'అర్థాల జత',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'మంచి బహుమతి — పదాలు & అర్థాలు (పేజీ 52)',
        instruction: 'సరైన అర్థంతో జత చేయండి.',
        image: '/images/class5/telugu/l10-library.webp',
        pairs: [
          {id: 'm1', left: 'బహుమతి', right: 'కానుక'},
          {id: 'm2', left: 'అహింస', right: 'హింసలేని'},
          {id: 'm3', left: 'సరోవరం', right: 'కొలను / చెరువు'},
          {id: 'm4', left: 'పఠనం', right: 'చదవడం'},
          {id: 'm5', left: 'ఆసక్తి', right: 'తెలుసుకోవాలనే తపన'},
        ],
      },
    },
    {
      id: 'match-proverbs',
      label: 'సామెతల జత',
      emoji: '💡',
      block: {
        type: 'match',
        title: 'సామెతలు జతపరచండి (పేజీ 54)',
        instruction: 'సామెత మొదటి భాగాన్ని రెండో భాగంతో జత చేయండి.',
        pairs: [
          {id: 'p1', left: 'గోరంత దీపం', right: 'కొండంత వెలుగు'},
          {id: 'p2', left: 'పిట్ట కొంచెం', right: 'కూత ఘనం'},
          {id: 'p3', left: 'కోటి విద్యలు', right: 'కూటి కొరకే'},
          {id: 'p4', left: 'పోరు నష్టం', right: 'పొందు లాభం'},
        ],
      },
    },
    {
      id: 'quiz-l10',
      label: 'క్విజ్',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'మంచి బహుమతి — తనిఖీ క్విజ్',
        image: '/images/class5/telugu/l10-jungle-party.webp',
        questions: [
          {
            id: 'q1',
            prompt: '‘పుస్తకాలు శాశ్వత స్నేహితులు’ అని ఎవరు అన్నారు?',
            options: ['మహాత్మాగాంధీ', 'భగత్‌సింగ్', 'డా. అబ్దుల్ కలాం', 'సరోజినీనాయుడు'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'చిన్ను డబ్బును ఏ రూపంలో పంపించింది?',
            options: ['నగదు', 'చెక్', 'డిమాండ్ డ్రాఫ్ట్', 'ఆన్‌లైన్'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: '‘ఆమె అనునిత్యం పుస్తకాలు చదువుతుంది.’ — అవ్యయం ఏది?',
            options: ['ఆమె', 'అనునిత్యం', 'పుస్తకాలు', 'చదువుతుంది'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'భారత జాతీయ డిజిటల్ లైబ్రరీ (NDLI)ను ఎవరు నిర్వహిస్తున్నారు?',
            options: ['IIT మద్రాస్', 'IIT ఖరగ్‌పూర్', 'IIT హైదరాబాద్', 'IIT ఢిల్లీ'],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: 'డా. బి.ఆర్. అంబేద్కర్ సొంత గ్రంథాలయంలో ఎన్ని పుస్తకాలు ఉండేవి?',
            options: ['5 వేలు', '12 వేలు', '25 వేలు', '52 వేలు'],
            correctIndex: 3,
          },
        ],
      },
    },
  ],
};
