import type {UnitLesson} from '../../types/curriculum';

export const teC5L06Wb: UnitLesson = {
  id: 'te-c5-l06',
  subject: 'telugu',
  semester: 'sem2',
  number: 'పాఠం 6',
  title: 'పెన్నేటి పాట',
  subtitle: 'పర్యావరణం · పాట · కవి: విద్వాన్ విశ్వం (TB సాధన)',
  month: 'నవంబర్',
  pages: '1–12',
  focusBadge: 'కాలాలు & పదాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-meanings',
      label: 'అర్థాల జత',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'పదాలు – అర్థాలు జతపరచండి',
        instruction: 'ఎడమ వైపు పదాన్ని కుడి వైపు సరైన అర్థంతో జత చేయండి.',
        pairs: [
          {id: 'm1', left: 'హోరు', right: 'శబ్దం'},
          {id: 'm2', left: 'నిదానించు', right: 'నెమ్మదిగా'},
          {id: 'm3', left: 'జాలు', right: 'ప్రవాహం'},
          {id: 'm4', left: 'విదారించు', right: 'చీల్చుకుంటూ'},
          {id: 'm5', left: 'పినాకిని', right: 'పెన్నానది'},
          {id: 'm6', left: 'బొక్కసం', right: 'ధనాగారం'},
        ],
      },
    },
    {
      id: 'match-anukarana',
      label: 'అనుకరణ పదాలు',
      emoji: '🔔',
      block: {
        type: 'match',
        title: 'అనుకరణ పదాలను జతపరచండి (పేజీ 5)',
        instruction: 'ధ్వన్యనుకరణ పదాన్ని సరైన నామవాచకంతో జత చేయండి.',
        image: '/images/class5/telugu/l06-bell.webp',
        pairs: [
          {id: 'a1', left: 'గణగణ', right: 'గంటలు'},
          {id: 'a2', left: 'గలగల', right: 'గోదావరి'},
          {id: 'a3', left: 'భగభగ', right: 'మంటలు'},
          {id: 'a4', left: 'చిటపట', right: 'చినుకులు'},
          {id: 'a5', left: 'పకపక', right: 'నవ్వులు'},
          {id: 'a6', left: 'కణకణ', right: 'నిప్పులు'},
        ],
      },
    },
    {
      id: 'sort-tenses',
      label: 'కాలాల వర్గీకరణ',
      emoji: '⏳',
      block: {
        type: 'sort',
        title: 'వాక్యాలను కాలాల ప్రకారం వేరు చేయండి',
        instruction: 'ప్రతి వాక్యాన్ని భూత, వర్తమాన, భవిష్యత్ కాలాల బుట్టలో వేయండి.',
        image: '/images/class5/telugu/l06-reading-boy.webp',
        buckets: [
          {id: 'past', label: 'భూతకాలం', hint: 'జరిగిపోయినది'},
          {id: 'present', label: 'వర్తమానకాలం', hint: 'జరుగుతున్నది'},
          {id: 'future', label: 'భవిష్యత్కాలం', hint: 'జరగబోయేది'},
        ],
        items: [
          {id: 't1', label: 'రవి నిన్న పాఠశాలకు వెళ్ళాడు.', bucketId: 'past'},
          {id: 't2', label: 'మేము పుస్తకం చదువుతున్నాం.', bucketId: 'present'},
          {id: 't3', label: 'రేపు మా బడిలో పోటీ జరగనుంది.', bucketId: 'future'},
          {id: 't4', label: 'గతవారం విహారయాత్రకు వెళ్ళాము.', bucketId: 'past'},
          {id: 't5', label: 'పిల్లలు ఆటలాడుతున్నారు.', bucketId: 'present'},
          {id: 't6', label: 'చందన్ కథల పుస్తకం చదువుతాడు.', bucketId: 'future'},
        ],
      },
    },
    {
      id: 'quiz-l06',
      label: 'క్విజ్',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'పెన్నేటి పాట — తనిఖీ క్విజ్',
        image: '/images/class5/telugu/l06-boats.webp',
        questions: [
          {
            id: 'q1',
            prompt: '‘పెన్నేటి పాట’ గేయాన్ని రాసిన కవి ఎవరు?',
            options: ['విద్వాన్ విశ్వం', 'గిడుగు రామమూర్తి', 'పోతన', 'తిక్కన'],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: 'నదిలో లోతైన ప్రాంతాలలో దిగడాన్ని ఏవిధంగా భావించవచ్చు?',
            options: ['ఉత్సాహంగా', 'ఆనందంగా', 'ప్రమాదకరంగా', 'నిరుత్సాహంగా'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'కింది వానిలో భవిష్యత్ కాలాన్ని సూచించే పదం ఏది?',
            options: ['నిన్న', 'నేడు', 'రేపు', 'మొన్న'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'నాగార్జునసాగర్ ఆనకట్ట ఏ నదిపై నిర్మించబడింది?',
            options: ['గోదావరి', 'కృష్ణా', 'పెన్నా', 'తుంగభద్ర'],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: '‘నైలునది వరప్రసాదం’ అని ఏ దేశాన్ని పిలుస్తారు?',
            options: ['భారతదేశం', 'ఈజిప్ట్', 'జపాన్', 'నేపాల్'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};
