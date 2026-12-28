import type {UnitLesson} from '../../types/curriculum';

export const teC5L07Wb: UnitLesson = {
  id: 'te-c5-l07',
  subject: 'telugu',
  semester: 'sem2',
  number: 'పాఠం 7',
  title: 'పద్యరత్నాలు',
  subtitle: 'నైతిక విలువలు · 9 పద్యాలు & వ్యాకరణం (TB సాధన)',
  month: 'డిసెంబర్',
  pages: '13–24',
  focusBadge: 'నైతిక విలువలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-poets',
      label: 'కవి-పద్యం జత',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'పద్యం – కవి జతపరచండి',
        instruction: 'ప్రతి పద్య పాదాన్ని ఆ పద్యం రాసిన కవితో జత చేయండి.',
        pairs: [
          {id: 'p1', left: 'అప్పిచ్చువాడు వైద్యుడు', right: 'బద్దెన'},
          {id: 'p2', left: 'ప్రశ్న నుండి పుట్టు పరిణతి', right: 'నార్ల వేంకటేశ్వరరావు'},
          {id: 'p3', left: 'చంపదగిన యట్టి శత్రువు', right: 'వేమన'},
          {id: 'p4', left: 'నిజము మీద భూమి నిలబడి', right: 'పోతులూరి వీరబ్రహ్మం'},
          {id: 'p5', left: 'ఒరులేయవి యొనరించిన', right: 'తిక్కన'},
          {id: 'p6', left: 'చదువని వాడజ్ఞుండగు', right: 'పోతన'},
        ],
      },
    },
    {
      id: 'match-gender',
      label: 'వాచకాల జత',
      emoji: '👩‍🏫',
      block: {
        type: 'match',
        title: 'పురుషవాచకం – స్త్రీవాచకం (పేజీ 20)',
        instruction: 'పురుషవాచక పదాన్ని సరైన స్త్రీవాచక పదంతో జతపరచండి.',
        image: '/images/class5/telugu/l07-teacher-f.webp',
        pairs: [
          {id: 'g1', left: 'ఉపాధ్యాయుడు', right: 'ఉపాధ్యాయిని'},
          {id: 'g2', left: 'నటుడు', right: 'నటి'},
          {id: 'g3', left: 'గాయకుడు', right: 'గాయని'},
          {id: 'g4', left: 'కళాకారుడు', right: 'కళాకారిణి'},
          {id: 'g5', left: 'బుద్ధిమంతుడు', right: 'బుద్ధిమంతురాలు'},
        ],
      },
    },
    {
      id: 'sort-palindromes',
      label: 'భ్రమక పదాలు',
      emoji: '🔄',
      block: {
        type: 'sort',
        title: 'భ్రమక పదాలను గుర్తించండి (పేజీ 18)',
        instruction: 'ఎటునుండి చదివినా ఒకేలా ఉండే పదాలను వేరు చేయండి.',
        buckets: [
          {id: 'yes', label: 'భ్రమక పదాలు', hint: 'ముందు-వెనుక ఒకేలా'},
          {id: 'no', label: 'సాధారణ పదాలు'},
        ],
        items: [
          {id: 'b1', label: 'సంతసం', bucketId: 'yes'},
          {id: 'b2', label: 'వికటకవి', bucketId: 'yes'},
          {id: 'b3', label: 'జలజ', bucketId: 'yes'},
          {id: 'b4', label: 'టమాట', bucketId: 'yes'},
          {id: 'b5', label: 'పుస్తకం', bucketId: 'no'},
          {id: 'b6', label: 'పాఠశాల', bucketId: 'no'},
        ],
      },
    },
    {
      id: 'quiz-l07',
      label: 'క్విజ్',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'పద్యరత్నాలు — తనిఖీ క్విజ్',
        image: '/images/class5/telugu/l07-tree-class.webp',
        questions: [
          {
            id: 'q1',
            prompt: '‘పథం’ అనే పదానికి సరైన అర్థం ఏది?',
            options: ['నిర్ణయం', 'విజయం', 'మార్గం', 'పురోగమనం'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'కింది వానిలో స్త్రీ వాచక పదాన్ని గుర్తించండి.',
            options: ['బుద్ధిమంతురాలు', 'బుద్ధిమంతుడు', 'బుద్ధిగలవారు', 'బుద్ధిమంతులు'],
            correctIndex: 0,
          },
          {
            id: 'q3',
            prompt: 'నక్క, కొంగకు ఇచ్చిన బహుమతి ఏది?',
            options: ['ఎముకముక్క', 'మాంసం', 'చంపకుండా వదిలేయడం', 'కృతజ్ఞతలు చెప్పడం'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: '‘సత్యమొకటి పాప సంహారమును జేయు’ — ఎవరి పద్యం?',
            options: ['పోతులూరి వీరబ్రహ్మం', 'వేమన', 'బద్దెన', 'తిక్కన'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: 'మనిషికి నిజమైన ఆభరణం ఏదని భర్తృహరి చెప్పారు?',
            options: ['నగలు', 'పూలు', 'వాగ్భూషణం (మంచి మాట)', 'దుస్తులు'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};
