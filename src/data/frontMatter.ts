export interface FrontMatterIndexRow {
  sno: string;
  title: string;
  focus: string;
  month?: string;
  page: string;
  lessonId?: string;
}

export interface FrontMatterSection {
  id: string;
  label: string;
  emoji: string;
  title: string;
  subtitle?: string;
  image?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  speakLang?: 'te-IN' | 'en-IN';
  paragraphs?: string[];
  bullets?: {heading?: string; text: string}[];
  verses?: {
    title: string;
    lang: 'te-IN' | 'en-IN';
    lines: string[];
    author?: string;
    audioSrc?: string;
  }[];
  subjectTable?: {sno: string; subject: string; pages: string}[];
  indexRows?: FrontMatterIndexRow[];
  indexNote?: string;
  groupedBullets?: {group: string; items: string[]}[];
  gallery?: {image: string; caption?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '5వ తరగతి · సెమిస్టర్ – 2 (భాషలు)',
    subtitle: 'తెలుగు వికాసం – 5 · English – Blossoms – 5 · Hindi Varnamala',
    image: '/images/class5/front/cover-languages.webp',
    secondaryImage: '/images/class5/front/cover-wb-languages.webp',
    secondaryCaption: 'సాధన (Workbook) — Class 5 Languages Semester–2 · తెలుగు వికాసం (1–54), English Blossoms (55–113), Hindi Varnamala (114–128).',
    speakLang: 'te-IN',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష & SCERT AP (LEAP) 5వ తరగతి సెమిస్టర్ 2 భాషల పాఠ్యపుస్తకం మరియు సాధన పుస్తకం (Workbook).',
      'ప్రచురణ: సమగ్ర శిక్ష & SCERT, ఆంధ్రప్రదేశ్ ప్రభుత్వం, అమరావతి.',
    ],
    subjectTable: [
      {sno: '1', subject: 'తెలుగు వికాసం – 5 (TB / WB)', pages: '1 – 60 / 1 – 54'},
      {sno: '2', subject: 'ENGLISH – BLOSSOMS – 5 (TB / WB)', pages: '61 – 132 / 55 – 113'},
      {sno: '3', subject: 'HINDI VARNAMALA (TB / WB)', pages: '133 – 146 / 114 – 128'},
    ],
  },
  {
    id: 'telugu-talli',
    label: 'మా తెలుగు తల్లి',
    emoji: '🪔',
    title: 'మా తెలుగు తల్లికి మల్లెపూదండ',
    subtitle: 'రచన: శంకరంబాడి సుందరాచారి (పేజీ ii)',
    image: '/desageethalu/telugu-thalli.webp',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'మా తెలుగు తల్లి',
        lang: 'te-IN',
        author: 'శంకరంబాడి సుందరాచారి',
        audioSrc: '/audio/telugu-thalli.mp3',
        lines: [
          'మా తెలుగు తల్లికి మల్లెపూదండ',
          'మా కన్నతల్లికి మంగళారతులు',
          'కడుపులో బంగారు కనుచూపులో కరుణ',
          'చిరునవ్వులో సిరులు దొరలించు మా తల్లి',
          'గలగలా గోదారి కదలిపోతుంటేను',
          'బిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను',
          'బంగారు పంటలే పండుతాయి',
          'మురిపాల ముత్యాలు దొరలుతాయి',
          'అమరావతీ నగర అపురూప శిల్పాలు',
          'త్యాగయ్య గొంతులో తారాదు నాదాలు',
          'తిక్కయ్య కలములో తియ్యందనాలు',
          'నిత్యమై, నిఖిలమై నిలిచియుండేదాక',
          'రుద్రమ్మ భుజశక్తి, మల్లమ్మ పతిభక్తి',
          'తిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి',
          'మా చెవుల రింగుమని మారుమ్రోగేదాక',
          'నీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం',
          'జై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!',
        ],
      },
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'వందేమాతరం, జాతీయ గీతం & ప్రతిజ్ఞ (పేజీలు iii–iv)',
    image: '/images/front/flag.webp',
    secondaryImage: '/images/front/pingali.webp',
    secondaryCaption: 'పింగళి వెంకయ్య (జననం: 1876 ఆగస్టు 2, భట్లపెనుమర్రు, కృష్ణా జిల్లా) — త్రివర్ణ పతాక రూపకర్త.',
    verses: [
      {
        title: 'వందేమాతరం (Vande Mataram)',
        lang: 'te-IN',
        author: 'బంకించంద్ర ఛటర్జీ',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,',
          'సస్యశ్యామలాం మాతరం! వందేమాతరం!',
          'శుభ్రజ్యోత్స్న పులకితయామినీం, ఫుల్ల కుసుమిత ద్రుమదళ శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం, సుఖదాం వరదాం మాతరం! వందేమాతరం!',
        ],
      },
      {
        title: 'జాతీయ గీతం (Our National Anthem)',
        lang: 'en-IN',
        author: 'Rabindranath Tagore · రవీంద్రనాథ్ ఠాగూర్',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'Jana-gana-mana-adhinayaka jaya he',
          'Bharata-bhagya-vidhata',
          'Panjaba-Sindhu-Gujarata-Maratha',
          'Dravida-Utkala-Banga',
          'Vindhya-Himachala-Yamuna-Ganga',
          'uchchala-jaladhi-taranga',
          'Tava Subha name jage, tava subha asisa mage,',
          'gahe tava jaya-gatha.',
          'Jana-gana-mangala-dayaka jaya he',
          'Bharata-bhagya-vidhata.',
          'Jaya he, Jaya he, Jaya he, jaya jaya jaya jaya he.',
        ],
      },
      {
        title: 'ప్రతిజ్ఞ (Pledge)',
        lang: 'te-IN',
        author: 'పైడిమర్రి వెంకట సుబ్బారావు',
        audioSrc: '/audio/pledge-telugu.mp3',
        lines: [
          'భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోను మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.',
          'నా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను. వారి శ్రేయోభివృద్ధులే నా ఆనందానికి మూలం.',
        ],
      },
    ],
  },
  {
    id: 'preface',
    label: 'రాజ్యాంగం & RTE',
    emoji: '⚖️',
    title: 'భారత రాజ్యాంగం — పీఠిక, పౌర విధులు & RTE 2009',
    speakLang: 'te-IN',
    paragraphs: [
      'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, LIBERTY, EQUALITY, FRATERNITY. Adopted on 26th November 1949.',
      'ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం (RTE, 2009 — ఏప్రిల్ 1, 2010 నుండి అమలు): 6 నుండి 14 సంవత్సరాల పిల్లలందరికీ ఉచిత నిర్బంధ ఎలిమెంటరీ విద్య అందించడానికి ఉద్దేశించబడినది.',
    ],
    bullets: [
      {heading: 'పౌర విధులు (విభాగం IV ఎ · అధికరణం 51 A)', text: 'రాజ్యాంగమునకు బద్ధుడై ఉండుట, జాతీయ పతాకము, జాతీయ గీతమును గౌరవించుట.'},
      {text: 'భారత సార్వభౌమత్వం, ఐక్యత, అఖండతను సమర్థించుట మరియు సంరక్షించుట.'},
      {text: 'అడవులు, సరస్సులు, నదులు, అడవి జంతువులతో సహా ప్రకృతి పరిసరాలను కాపాడి అభివృద్ధి చేయుట.'},
      {text: 'ఆరు నుండి పద్నాలుగు సంవత్సరాల వయస్సు కలిగిన పిల్లలకు విద్యావకాశాలు కల్పించుట.'},
    ],
  },
  {
    id: 'gandhi',
    label: 'NEP & గాంధీజీ',
    emoji: '🕊️',
    title: 'NEP-2020, NCF-SE-2023 & గాంధీజీ తలిస్మాన్ (పేజీ v)',
    image: '/images/front/gandhi.webp',
    speakLang: 'te-IN',
    paragraphs: [
      'భాషావిద్య పిల్లల మేధస్సు, భావప్రకటన, సామాజిక, సాంస్కృతిక అభివృద్ధికి మౌలిక ఆధారం. భాష ద్వారా పిల్లలు వినడం, మాట్లాడటం, చదవడం, రాయడం వంటి నైపుణ్యాలను అలవర్చుకొని తమ ఆలోచనలు స్పష్టంగా వ్యక్తపరచగలుగుతారు.',
      'గాంధీజీ తలిస్మాన్ (ఆత్మపరిశీలన సూత్రం): “మీరు చూసిన అత్యంత పేదవాడు, అత్యంత బలహీనుడైన వ్యక్తి ముఖాన్ని గుర్తు చేసుకొని, మీరు తీసుకొనే నిర్ణయం ఆ వ్యక్తికి ఏమైనా ఉపయోగపడుతుందా? అని మీకు మీరే ప్రశ్నించుకోండి.”',
    ],
  },
  {
    id: 'en-duties',
    label: 'Fundamental Duties',
    emoji: '🛡️',
    title: 'Fundamental Duties (Article 51 A) & RTE Act 2009',
    subtitle: 'Constitution of India, Part IV A (Inside Back Cover)',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'Fundamental Duties — It shall be the duty of every citizen of India:',
        items: [
          '(a) To abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem.',
          '(b) To cherish and follow the noble ideals which inspired our national struggle for freedom.',
          '(c) To uphold and protect the sovereignty, unity and integrity of India.',
          '(d) To defend the country and render national service when called upon to do so.',
          '(e) To promote harmony and common brotherhood; to renounce practices derogatory to the dignity of women.',
          '(f) To value and preserve the rich heritage of our composite culture.',
          '(g) To protect and improve forests, lakes, rivers and wild life, and have compassion for living creatures.',
          '(h) To develop scientific temper, humanism and the spirit of inquiry and reform.',
          '(i) To safeguard public property and to abjure violence.',
          '(j) To strive towards excellence in all spheres of individual and collective activity.',
          '(k) Parent or guardian to provide opportunities for education to child aged 6–14 years.',
        ],
      },
      {
        group: 'Right of Children to Free and Compulsory Education (RTE) Act, 2009',
        items: [
          'Free and compulsory elementary education for every child aged 6–14 years (effective 1st April 2010 in AP).',
          'Ensure schools within reach, age-appropriate enrolment, and improved school infrastructure.',
          'No fee, charge, capitation, or test for admission; no detention or expulsion till elementary completion.',
          'No physical punishment or mental harassment; no discrimination against marginalized communities.',
          'Special training and equal facilities for children with special needs.',
        ],
      },
    ],
  },
  {
    id: 'index',
    label: 'విషయసూచిక',
    emoji: '🗂️',
    title: 'తెలుగు వికాసం – 5వ తరగతి · సెమిస్టర్ – 2',
    subtitle: 'విషయసూచిక (పేజీ viii)',
    speakLang: 'te-IN',
    indexRows: [
      {sno: '6', title: 'పెన్నేటి పాట', focus: 'పర్యావరణం · పాట', month: 'నవంబర్', page: '1–12', lessonId: 'te-c5-l06'},
      {sno: '7', title: 'పద్యరత్నాలు', focus: 'నైతిక విలువలు · పద్యాలు', month: 'డిసెంబర్', page: '13–24', lessonId: 'te-c5-l07'},
      {sno: '8', title: 'ఇటిజ్ పండుగ', focus: 'సంస్కృతీ సంప్రదాయాలు · సంభాషణ', month: 'జనవరి', page: '25–36', lessonId: 'te-c5-l08'},
      {sno: '9', title: 'తరిగొండ వేంగమాంబ', focus: 'స్త్రీ శక్తి · వ్యాసం', month: 'ఫిబ్రవరి', page: '37–48', lessonId: 'te-c5-l09'},
      {sno: '10', title: 'మంచి బహుమతి', focus: 'పఠనాభిలాష · సంభాషణ', month: 'మార్చి', page: '49–59', lessonId: 'te-c5-l10'},
    ],
    indexNote: 'తెలుగు వికాసం – 5వ తరగతి సెమిస్టర్ 2 పూర్తి పాఠ్యపుస్తకం (TB: 1–60), సాధన పుస్తకం (WB: 2–52 — పాఠాలు 6–10 అన్నీ పూర్తి) మరియు అపోహల పోస్టర్లు (53–54) సిద్ధంగా ఉన్నాయి.',
  },
  {
    id: 'goals',
    label: 'పాఠ్య లక్ష్యాలు',
    emoji: '🎯',
    title: 'పాఠ్య ప్రణాళిక లక్ష్యాలు (CG-1 నుండి CG-5 · పేజీ vi)',
    speakLang: 'te-IN',
    bullets: [
      {heading: 'CG-1', text: 'మౌఖిక భాషా నైపుణ్యాలను పెంపొందించుకోవడం — వినడం, చర్చించడం, మౌఖిక ప్రదర్శనలు.'},
      {heading: 'CG-2', text: 'పరిచిత, అపరిచిత రచనలను (వచనం, గేయం, కవిత) చదివి అర్థం చేసుకోవడం, వ్యక్తపరచడం.'},
      {heading: 'CG-3', text: 'అర్థం చేసుకున్న విషయాలను సరళమైన, అర్థవంతమైన వాక్యాలలో రాయగలగడం — పోస్టర్లు, కథలు, సంభాషణలు, వ్యాకరణం.'},
      {heading: 'CG-4', text: 'వివిధ వనరుల ద్వారా ఇంటి మరియు పాఠశాల అనుభవాలకు సంబంధించిన విస్తృతమైన పదసంపదను సంపాదించడం.'},
      {heading: 'CG-5', text: 'చదవడంలో ఆసక్తి మరియు అభిరుచిని అభివృద్ధి చేయడం — గ్రంథాలయ పుస్తకాల వినియోగం.'},
    ],
  },
  {
    id: 'outcomes',
    label: 'అభ్యసన ఫలితాలు',
    emoji: '🌟',
    title: 'ఆశించిన అభ్యసన ఫలితాలు (పేజీ vii)',
    speakLang: 'te-IN',
    groupedBullets: [
      {group: '1. వినడం, ఆలోచించి మాట్లాడడం', items: ['విన్న, చూసిన, చదివిన అంశాలను క్రమపద్ధతిలో సొంతమాటల్లో చెప్పడం.', 'గేయాలు, కథలు, సంభాషణలు, చిత్రాల గురించి స్వేచ్ఛగా మాట్లాడడం, ప్రశ్నించడం.']},
      {group: '2. చదవడం, వ్యక్తపరచడం', items: ['గేయం, కథ, సంభాషణ, దరఖాస్తు, ఆత్మకథ, వ్యాసం, పద్యం ధారాళంగా చదవడం.', 'వార్తా పత్రికలు, ప్రకటనలు, పట్టికలు చదివి అర్థం చేసుకోవడం.']},
      {group: '3. పదజాలం', items: ['నూతన పదాలను సందర్భోచితంగా సొంత వాక్యాలలో ఉపయోగించడం.', 'నిఘంటువు ద్వారా అర్థాలు తెలుసుకుని భాషా క్రీడల ద్వారా పదాలు రాయడం.']},
      {group: '4. స్వీయరచన & 5. సృజనాత్మకత', items: ['పాత్రలు, స్థలాలు, సంఘటనలపై సారాంశాలు, అనుభవాలు సొంతంగా రాయడం.', 'గేయాలను పొడిగించడం, ఆహ్వాన పత్రాలు, ప్రకటన బోర్డులు, సంభాషణలు రాయడం.']},
      {group: '6. ప్రశంస & 7. భాషాంశాలు', items: ['ఇతరుల మంచి పనులు, విజయాలను అభినందించడం.', 'నామవాచకాలు, సర్వనామాలు, విశేషణాలు, క్రియ, కాలం, విభక్తి, అవ్యయం, విరామచిహ్నాలు గుర్తించడం.']},
    ],
  },
  {
    id: 'mindmap-te',
    label: 'భావనాపటం',
    emoji: '🧠',
    title: 'తెలుగు — 5వ తరగతి భావనా పటం (పేజీ 60)',
    subtitle: 'CG-1 నుండి CG-5 · పాఠాలు 6 నుండి 10 వరకు',
    image: '/images/class5/front/mindmap-te.webp',
    speakLang: 'te-IN',
    paragraphs: [
      '6. పెన్నేటి పాట · 7. పద్యరత్నాలు · 8. ఇటిజ్ పండుగ · 9. తరిగొండ వేంగమాంబ · 10. మంచి బహుమతి.',
    ],
  },
  {
    id: 'en-index',
    label: 'English Contents',
    emoji: '📑',
    title: 'BLOSSOMS – 5 · English Reader (Semester – 2)',
    subtitle: 'Contents (Page 61)',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '5', title: 'The Wondrous Women', focus: 'Inspirational women · Modals · Apology', month: 'November', page: '63–78', lessonId: 'en-c5-u05'},
      {sno: '6', title: 'The Wise Judgement', focus: 'Homophones · Concord · Simple Future', month: 'December', page: '79–94', lessonId: 'en-c5-u06'},
      {sno: '7', title: 'Kabaddi... Kabaddi... Kabaddi...', focus: 'Synonyms · Prefixes/Suffixes · Linkers · Gilli Danda', month: 'Dec – Jan', page: '95–113', lessonId: 'en-c5-u07'},
      {sno: '8', title: 'A Birthday Letter', focus: 'Antonyms · Silent letters · Punctuation · We Shall Overcome', month: 'February', page: '114–131', lessonId: 'en-c5-u08'},
      {sno: '9', title: 'Revision', focus: 'Year-end practice', month: 'Mar – Apr', page: '—'},
      {sno: '10', title: 'Mind Map', focus: 'CG-1 to CG-4 overview (see Mind Map tab)', month: '—', page: '132'},
    ],
    indexNote: 'All Class 5 Semester 2 English TB units (pp. 63–131), WB Worksheets 5.1–8.9 + Check Points 3 & 4 (WB pp. 56–111), Misconception Posters (pp. 112–113), Mind Map (p. 132), and Hindi Varnamala TB + WB are complete!',
  },
  {
    id: 'en-goals',
    label: 'NEP & Goals',
    emoji: '🎯',
    title: 'National Education Policy 2020 & Domain Goals (Page 62)',
    subtitle: 'Domain: Language and Literacy Development (NCF-SE 2023)',
    speakLang: 'en-IN',
    paragraphs: [
      'This textbook is prepared in accordance with NEP 2020 and NCF-SE 2023, highlighting the key principles and goals of language education. Learning languages strengthens oracy and literacy, builds effective communication skills, supports creative expression, and enhances cultural awareness and respect for diversity.',
    ],
    groupedBullets: [
      {
        group: 'CG-1 · Sustains effective communication skills for day-to-day interactions',
        items: [
          'C-1.1 Listens to poems, stories and conversations, and identifies important ideas in them.',
          'C-1.2 Comprehends narrated/read out stories, and identifies characters, storyline, and key aspects.',
          'C-1.3 Converses meaningfully and coherently.',
          'C-1.4 Makes oral presentations and participates in group discussions.',
        ],
      },
      {
        group: 'CG-2 · Develops fluency in reading and the ability to read with comprehension',
        items: [
          'C-2.1 Develops further phonological awareness by blending phonemes or syllables into words.',
          'C-2.2 Examines the basic structure of the text and recognises words, sentences, and basic punctuation marks.',
          'C-2.3 Reads stories and passages fluently and accurately with appropriate pauses.',
          'C-2.4 Comprehends the meaning of stories, poems, and story posters.',
          'C-2.5 Demonstrates interest in picking up and reading a variety of children’s books.',
        ],
      },
      {
        group: 'CG-3 · Develops the ability to express understanding, experiences, feelings and ideas in writing',
        items: [
          'C-3.1 Writes a paragraph to express understanding and experiences.',
          'C-3.2 Creates simple posters, invites, and instructions, with appropriate information and purpose.',
          'C-3.3 Writes stories, poems, and conversations based on imagination and experiences.',
        ],
      },
      {
        group: 'CG-4 · Develops a wide range of vocabulary in various contexts',
        items: [
          'C-4.1 Discusses meanings of words and develops vocabulary by listening to and reading a variety of texts.',
        ],
      },
    ],
  },
  {
    id: 'en-mindmap',
    label: 'Mind Map',
    emoji: '🧠',
    title: 'English — Class 5 Mind Map (Page 132)',
    subtitle: 'CG-1 to CG-4 · Units 5 to 8',
    image: '/images/class5/front/mindmap-en.webp',
    speakLang: 'en-IN',
    paragraphs: [
      'Unit 5: The Wondrous Women · Unit 6: The Wise Judgement · Unit 7: Kabaddi… Kabaddi… Kabaddi… · Unit 8: A Birthday Letter.',
    ],
  },
  {
    id: 'hi-varnamala',
    label: 'हिन्दी (Hindi)',
    emoji: '🪷',
    title: 'अंकुर — हिंदी वर्णमाला & मात्राएँ (Pages 133–146)',
    subtitle: 'Class 5 · Semester 2 · Hindi–Telugu Bilingual Workbook',
    image: '/images/class5/hindi/cover.webp',
    speakLang: 'te-IN',
    paragraphs: [
      'स्वर (అచ్చులు): अ-అ, आ-ఆ, इ-ఇ, ई-ఈ, उ-ఉ, ऊ-ఊ, ऋ-ఋ/ౠ, ए-ఎ/ఏ, ऐ-ఐ, ओ-ఒ/ఓ, औ-ఔ, अं-అం, अः-అః.',
      'व्यंजन (హల్లులు): क ख ग घ ङ · च छ ज झ ञ · ट ठ ड ढ ण · त थ द ध न · प फ ब भ म · य र ल व श ष स ह · क्ष त्र ज्ञ श्र.',
    ],
    gallery: [
      {image: '/images/class5/hindi/p134-varnamala.webp', caption: 'Page 134 · वर्णमाला (स्वर, व्यंजन, मात्राएँ)'},
      {image: '/images/class5/hindi/p135-matra-a-aa.webp', caption: 'Page 135 · अ, आ (ा) मात्रा — कर, खत, गज, घर | कार, खाना, गाय, घास'},
      {image: '/images/class5/hindi/p136-matra-i-ee.webp', caption: 'Page 136 · इ (ि), ई (ी) मात्रा — चित्र, दिशा, सिर, पिन | टीम, झील, मीन, तीन'},
      {image: '/images/class5/hindi/p137-matra-u-oo.webp', caption: 'Page 137 · उ (ु), ऊ (ू) मात्रा — सुई, पुल, गुरु, खुश | फूल, दूध, पूरब, मूली'},
      {image: '/images/class5/hindi/p138-matra-ru-e.webp', caption: 'Page 138 · ऋ (ृ), ए (े) मात्रा — गृह, वृक्ष, मृग, तृण | रेल, सेब, नेत्र, मेज'},
      {image: '/images/class5/hindi/p139-matra-ai-o.webp', caption: 'Page 139 · ऐ (ै), ओ (ो) मात्रा — बैल, तैर, पैर, मैच | मोती, तोता, मोर, गोल'},
      {image: '/images/class5/hindi/p140-matra-au-am.webp', caption: 'Page 140 · औ (ौ), अं (ं) मात्रा — फौज, पौधा, नौका, नौ | हंस, चंदा, पंखा, रंग'},
      {image: '/images/class5/hindi/p141-matra-ah-act.webp', caption: 'Page 141 · अः (ः) मात्रा — छः, नमः, तपः, हलः & Blackboard Activity'},
      {image: '/images/class5/hindi/p142-practice.webp', caption: 'Page 142 · मात्रा अभ्यास (स्वर मात्राएँ)'},
      {image: '/images/class5/hindi/p143-words-1.webp', caption: 'Page 143 · अ, आ मात्रा शब्द — घर, फल, वन, नल, दाल, बाज, राजा, डाल, नाच, थाल, घास, जाल'},
      {image: '/images/class5/hindi/p144-words-2.webp', caption: 'Page 144 · इ, ई, उ, ऊ मात्रा शब्द — किताब, किसान, चिड़िया, दीदी, नीम, चीता, दुकान, मुकुट, गुलाब, सूरज, झूला, कूड़ा'},
      {image: '/images/class5/hindi/p145-words-3.webp', caption: 'Page 145 · ऋ, ए, ऐ, ओ मात्रा शब्द — वृत्त, पृथ्वी, कृषी, लेखक, देश, खेत, कैमरा, मैना, सैनिक, टोपी, ओखली, पोशाक'},
      {image: '/images/class5/hindi/p146-words-4.webp', caption: 'Page 146 · औ, अं, अः मात्रा शब्द — कौआ, लौकी, तौलिया, पतंग, शंख, बंदर, नमः, तपः, हलः'},
      {image: '/images/class5/hindi/wb/p114.webp', caption: 'WB Page 114 · Hindi Work Book — वर्णमाला Tracing (स्वर & व्यंजन)'},
      {image: '/images/class5/hindi/wb/p115.webp', caption: 'WB Page 115 · बारहखड़ी (గుణింతాలు) Tracing Sample — क, ख, ग (full k–jña across WB pp. 115–128)'},
      {image: '/images/class5/hindi/wb/p117.webp', caption: 'WB Page 117 · Before/After Matra Boxes, Match (गाय, मीन, कर, चित्र, दूध) & Word Fill (किताब, गुलाब, सूरज, दुकान, पतंग)'},
      {image: '/images/class5/hindi/wb/p120.webp', caption: 'WB Page 120 · र Matra Matching & Hindi→Telugu Picture Words (घर, फल, वन, घास, दाल, चीता, मुकुट, टोपी, देश)'},
      {image: '/images/class5/hindi/wb/p123.webp', caption: 'WB Page 123 · Add आ (ा), इ (ि), उ (ु) Matras — कार, खाना, गाय, घास | चित्र, दिशा, सिर, पिन | सुई, पुल, गुरु, खुश'},
      {image: '/images/class5/hindi/wb/p126.webp', caption: 'WB Page 126 · Connect-the-Dots by बारहखड़ी & Colour (Monkey, Fox, Rabbit)'},
    ],
  },
  {
    id: 'ma-index',
    label: 'Maths Contents',
    emoji: '🔢',
    title: 'Maths Magic (గణితంతో గమ్మత్తు) — Class 5 · Semester 2',
    subtitle: 'Non-Languages Textbook (Pages 1–184) · AP SCERT',
    image: '/images/class5/front/cover-nonlang.webp',
    secondaryImage: '/images/class5/front/cover-wb-nonlang.webp',
    secondaryCaption: 'Workbook for CLASS 5 — Non-Languages Semester–2 · Maths Magic WB (pp. 1–66 incl. 4 Misconception Posters) & EVS WB (pp. 67–186).',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '5', title: 'Fractions · భిన్నాలు', focus: 'Proper/Improper/Mixed · Equivalent · Like/Unlike · Add/Sub · Decimals', month: 'Nov – Dec', page: 'TB 2–39 · WB 2–18', lessonId: 'ma-c5-u05'},
      {sno: '6', title: 'Data Handling · దత్తాంశ నిర్వహణ', focus: 'Tally Marks · Pictographs · Bar Graphs · P.C. Mahalanobis', month: 'December', page: 'TB 40–59 · WB 19–26', lessonId: 'ma-c5-u06'},
      {sno: '7', title: 'Geometry · జ్యామితి', focus: 'Point · Line · Angles · Perimeter & Area · Symmetry · Patterns', month: 'Dec – Jan', page: 'TB 60–119 · WB 27–40', lessonId: 'ma-c5-u07'},
      {sno: '8', title: 'Measurements · కొలతలు', focus: 'Length (mm/cm/m/km) · Weight (g/kg/quintal/ton) · Capacity (ml/L)', month: 'Feb – Mar', page: 'TB 120–155 · WB 41–55', lessonId: 'ma-c5-u08'},
      {sno: '9', title: 'Time · కాలం', focus: 'AM/PM · 24-Hour Clock · Seconds · Leap Year · Improve Your Learning', month: 'March', page: 'TB 156–183 · WB 56–62', lessonId: 'ma-c5-u09'},
      {sno: '—', title: 'Misconception Posters & Mind Map', focus: '4 Official Maths Misconception Posters (WB 63–66) + TB Mind Map (184)', month: '—', page: 'WB 63–66 · TB 184'},
    ],
    indexNote: 'All 5 Maths Magic units are 100% COMPLETE for BOTH Textbook (pp. 2–184) and Workbook (pp. 2–62) plus all 4 Misconception Posters (WB pp. 63–66)!',
  },
  {
    id: 'ma-goals',
    label: 'NEP & Goals',
    emoji: '🎯',
    title: 'Maths — NEP 2020 & Curricular Goals (Pages iv–vi)',
    subtitle: 'NCF-SE 2023 · Middle Stage Reference (CG-1 to CG-5)',
    speakLang: 'en-IN',
    paragraphs: [
      '“Mathematics is the study of numbers, shapes, patterns and relationships that help us understand the world around us. We use Mathematics in our daily life while counting, shopping, cooking, playing games and observing nature.” (NEP 2020 & NCF-SE 2023)',
      'గణితం అనేది సంఖ్యలు, ఆకారాలు, నమూనాలు మరియు వాటి మధ్య ఉన్న సంబంధాల అధ్యయనం. ఆనందకరంగా మరియు కృత్యాల ఆధారంగా బోధించినప్పుడు పిల్లల్లో ఆసక్తి, ఆత్మవిశ్వాసం పెరుగుతుంది.',
    ],
    groupedBullets: [
      {
        group: 'CG-1 · Numbers, Place Value, Fractions & Operations',
        items: [
          'C-1.1 Represents numbers using the Indian place value structure, compares whole numbers, and reads names of very large numbers.',
          'C-1.2 Represents and compares commonly used fractions (½, ¼) as parts of unit wholes, on number lines, and as divisions.',
          'C-1.3 Understands arithmetic operations, multiplication tables up to 10 × 10, and applies all four operations to daily life.',
          'C-1.4 Recognises and extends number patterns (odd, even, square, cube, powers of 2 and 10, Virahanka–Fibonacci).',
        ],
      },
      {
        group: 'CG-2 · 2D/3D Shapes, Spatial Relationships & Symmetry',
        items: [
          'C-2.1 Identifies, compares, and analyses attributes of 2D and 3D shapes.',
          'C-2.2 Identifies and builds a 3D object from 2D representations.',
          'C-2.3 Describes location and movement using mathematical vocabulary and maps (najri naksha).',
          'C-2.4 Recognises and creates reflection and rotational symmetry in 2D and 3D shapes.',
          'C-2.5 Discovers, describes, and extends patterns in 2D and 3D shapes.',
        ],
      },
      {
        group: 'CG-3 · Measurement, Units, Perimeter, Area & Volume',
        items: [
          'C-3.1 Measures using non-standard and standard units; appreciates standard units.',
          'C-3.2 Uses appropriate units and tools for the attribute being measured.',
          'C-3.3 Carries out simple unit conversions (e.g., cm to m) and solves daily life problems.',
          'C-3.4 Estimates distance, length, time, perimeter, area, weight, and volume.',
          'C-3.5 Deduces equal areas can have different perimeters and vice versa.',
          'C-3.6 Measures distance, length, perimeter, time, weight, area, and volume.',
        ],
      },
      {
        group: 'CG-4 · Problem-Solving, Puzzles & Computational Thinking',
        items: [
          'C-4.1 Solves puzzles and daily-life problems including word puzzles and magic squares.',
          'C-4.2 Systematically counts and lists permutations/combinations under constraints.',
          'C-4.3 Selects appropriate methods (mental computation, estimation, paper-pencil).',
        ],
      },
      {
        group: 'CG-5 · History of Numeration & Indian Contributions',
        items: [
          'C-5.1 Appreciates tallying, Roman/Mayan/Babylonian systems, development of zero in India, and Indian mathematicians (Aryabhatta, Brahmagupta, Bhaskara, transmission via Al-Khwarizmi, Al-Kindi, Fibonacci).',
        ],
      },
    ],
  },
  {
    id: 'ma-mindmap',
    label: 'Mind Map',
    emoji: '🧠',
    title: 'Maths — Class 5 Semester 2 Mind Map (Page 184)',
    subtitle: 'CG-1 to CG-4 · Units 5 to 9',
    image: '/images/class5/front/mindmap-ma.webp',
    speakLang: 'en-IN',
    paragraphs: [
      'Unit 5: Fractions · Unit 6: Data Handling · Unit 7: Geometry · Unit 8: Measurements · Unit 9: Time.',
    ],
  },
  {
    id: 'evs-index',
    label: 'EVS Contents',
    emoji: '🌿',
    title: 'Environmental Studies (Our World) — Class 5 · Semester 2',
    subtitle: 'పరిసరాల విజ్ఞానం (మన అద్భుత ప్రపంచం) · TB 185–301 · WB 68–186',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '7', title: 'Our Government · మన ప్రభుత్వం', focus: 'Democracy · 3 Organs · Central/State/Local Govt · Citizens’ Duties', month: 'November', page: 'TB 186–207 · WB 68–85', lessonId: 'evs-c5-l07'},
      {sno: '8', title: 'Let us Explore an Amazing World · అద్భుతమైన ప్రపంచాన్ని చూద్దాం', focus: 'Transport · Passport/Visa · India’s Wonders · 7 Wonders · Global Village', month: 'December', page: 'TB 208–229 · WB 86–108', lessonId: 'evs-c5-l08'},
      {sno: '9', title: 'Safety and Emergency Services · భద్రతా మరియు అత్యవసర సేవలు', focus: 'Home/School/Road/Water · First Aid · 108/104/100/1098/1930 · COVID-19', month: 'Dec – Jan', page: 'TB 230–257 · WB 109–136', lessonId: 'evs-c5-l09'},
      {sno: '10', title: 'History of the Indian Freedom Movement · భారత స్వాతంత్ర్యోద్యమ చరిత్ర', focus: '1857 · Lal-Bal-Pal · Telugu & Women Fighters · Gandhi · Flag · Timeline', month: 'February', page: 'TB 258–277 · WB 137–162', lessonId: 'evs-c5-l10'},
      {sno: '11', title: 'Earth to Space · అవని నుండి అంతరిక్షానికి', focus: 'Globe · Lat/Long · DIGIPIN · Rotation/Revolution · Solar System · Chandrayaan', month: 'March', page: 'TB 278–301 · WB 163–184', lessonId: 'evs-c5-l11'},
      {sno: '—', title: 'Misconception Posters & Maps · అపోహల పోస్టర్లు & పటాలు', focus: '2 Official EVS Misconception Posters (WB 185–186) + Mind Map & India Map (TB 300–301)', month: 'Mar – Apr', page: 'WB 185–186 · TB 300–301'},
    ],
    indexNote: 'All 5 EVS lessons are 100% COMPLETE for BOTH Textbook (pp. 186–301) and Workbook (pp. 68–184) plus both official EVS Misconception Posters (WB pp. 185–186) — completing 100% of Class 5 Semester 2 across ALL subjects!',
  },
  {
    id: 'evs-mindmap',
    label: 'Mind Map & Map',
    emoji: '🧠',
    title: 'EVS — Curricular Goals Mind Map & India Map (Pages 300–301)',
    subtitle: 'CG-1 to CG-7 · Lessons 7 to 11 · India Outline & Latitude/Longitude Map',
    image: '/images/class5/front/mindmap-evs.webp',
    secondaryImage: '/images/class5/front/india-outline-map.webp',
    secondaryCaption: 'India Outline Map & States with Latitudes/Longitudes (EVS Textbook Page 301).',
    speakLang: 'en-IN',
    paragraphs: [
      '7. Our Government · 8. Let us Explore an Amazing World · 9. Safety and Emergency Services · 10. History of the Indian Freedom Movement · 11. Earth to Space.',
    ],
  },
];
