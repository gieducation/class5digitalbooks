import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const maC5U06Tb: TextbookLesson = {
  id: 'ma-c5-u06',
  subject: 'maths',
  semester: 'sem2',
  number: 'Unit 6',
  title: bi('Data Handling', 'దత్తాంశ నిర్వహణ'),
  subtitle: bi(
    'Tally Marks · Pictographs · Bar Graphs · P.C. Mahalanobis',
    'గణన చిహ్నాలు · పటచిత్రాలు · కమ్మీ రేఖాచిత్రాలు · పి.సి. మహలనోబీస్',
  ),
  pages: '40–59',
  focusBadge: 'CG-4 · Data',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-tally',
      label: bi('6.1 Tally Marks', '6.1 గణన చిహ్నాలు'),
      emoji: '📋',
      card: {
        type: 'listen-story',
        title: bi('6.1 Tally Marks — Favourite Flowers (Pages 40–41)', '6.1 గణన చిహ్నాలు — ఇష్టమైన పువ్వులు (పేజీలు 40–41)'),
        image: '/images/class5/maths/u06-classroom-flowers.webp',
        imageAlt: 'Mrs. Lavanya noting students’ favourite flowers on the classroom blackboard',
        prompts: [
          bi('Learning Outcomes (CG-4): Collect information & interpret data · Read & draw a pictograph · Read & draw a bar graph.', 'అభ్యసన ఫలితాలు (CG-4): సమాచారం సేకరించి వ్యాఖ్యానించడం · పటచిత్రం, కమ్మీ రేఖాచిత్రం చదవడం మరియు గీయడం.'),
          bi('Mrs. Lavanya recorded her students’ favourite flowers using Tally Marks (bundles of 5 = 卌): Jasmine = 6, Rose = 14, Marigold = 8, Lily = 2 (Total = 30 students).', 'టీచర్ లావణ్య గణన చిహ్నాలతో (5 కు ఒక కట్ట) నమోదు చేసిన సమాచారం: మల్లె = 6, గులాబి = 14, బంతి = 8, లిల్లీ = 2 (మొత్తం = 30).'),
          bi('Answers: 1) Most liked = Rose (14) · 2) Rose = 14 · 3) Least liked = Lily (2) · 4) Second most = Marigold (8) · 5) Rose − Marigold = 14 − 8 = 6.', 'సమాధానాలు: 1) ఎక్కువ = గులాబి (14) · 2) గులాబి = 14 · 3) తక్కువ = లిల్లీ (2) · 4) రెండవది = బంతి (8) · 5) తేడా = 14 − 8 = 6.'),
        ],
      },
    },
    {
      id: 'tb-picto-flowers',
      label: bi('6.2 Pictograph', '6.2 పటచిత్రం'),
      emoji: '⭐',
      card: {
        type: 'listen-story',
        title: bi('6.2 Pictograph — Scale: ★ = 2 Flowers (Pages 42–43)', '6.2 పటచిత్రము — స్కేలు: ★ = 2 పువ్వులు (పేజీలు 42–43)'),
        image: '/images/class5/maths/u06-pictograph-flowers.webp',
        imageAlt: 'Pictograph showing star symbols for Jasmine, Rose, Marigold and Lily',
        prompts: [
          bi('A pictograph uses pictures or symbols to represent data. Every pictograph has a Scale.', 'పటచిత్రం చిత్రాలు లేదా చిహ్నాల ద్వారా దత్తాంశాన్ని చూపుతుంది. ప్రతి పటచిత్రానికి ఒక స్కేలు ఉంటుంది.'),
          bi('Scale: ★ = 2 flowers → Jasmine (6 ÷ 2 = 3★) · Rose (14 ÷ 2 = 7★) · Marigold (8 ÷ 2 = 4★) · Lily (2 ÷ 2 = 1★).', 'స్కేలు: ★ = 2 పువ్వులు → మల్లె (3★) · గులాబి (7★) · బంతి (4★) · లిల్లీ (1★).'),
        ],
      },
    },
    {
      id: 'tb-picto-games',
      label: bi('School Games', 'పాఠశాల ఆటలు'),
      emoji: '🤸',
      card: {
        type: 'listen-story',
        title: bi('Example: Games in a Model Primary School (Pages 44–45)', 'ఉదాహరణ: ఆటలు — స్కేలు: 1 బొమ్మ = 5 ఆటగాళ్లు (పేజీలు 44–45)'),
        image: '/images/class5/maths/u06-pictograph-games.webp',
        imageAlt: 'Pictograph of Kabaddi, Kho-Kho, Tennikoit and Cricket with 1 face = 5 players',
        prompts: [
          bi('Scale: 1 face = 5 players. Kabaddi = 4 × 5 = 20 · Kho-Kho = 8 × 5 = 40 · Tennikoit = 2 × 5 = 10 · Cricket = 6 × 5 = 30.', 'స్కేలు: 1 చిహ్నం = 5 గురు. కబడ్డీ = 4 × 5 = 20 · ఖో-ఖో = 8 × 5 = 40 · టెన్నికాయిట్ = 2 × 5 = 10 · క్రికెట్ = 6 × 5 = 30.'),
          bi('Answers: 1) Kho-Kho players = 40 · 2) Most liked = Kho-Kho · 3) Liked by 10 players = Tennikoit.', 'సమాధానాలు: 1) ఖో-ఖో = 40 · 2) ఎక్కువ ఇష్టం = ఖో-ఖో · 3) 10 మందికి ఇష్టమైనది = టెన్నికాయిట్.'),
        ],
      },
    },
    {
      id: 'tb-picto-fish',
      label: bi('Tallarevu Fish', 'తాళ్ళరేవు చేపలు'),
      emoji: '🐟',
      card: {
        type: 'listen-story',
        title: bi('Drawing a Pictograph — Tallarevu Fishermen (Pages 46–47)', 'పటచిత్రం గీయడం — తాళ్ళరేవు మత్స్యకారులు (పేజీలు 46–47)'),
        image: '/images/class5/maths/u06-fish-scale.webp',
        imageAlt: 'Table of fish caught by Pochaiah, Salman, Kareem, Lingaiah and Veeresam with scale 1 fish = 10 fish',
        prompts: [
          bi('Scale: 1 fish = 10 fish → Pochaiah = 90 (9 fish) · Salman = 100 (10 fish) · Kareem = 30 (3 fish) · Lingaiah = 80 (8 fish) · Veeresam = 50 (5 fish).', 'స్కేలు: 1 చేప = 10 చేపలు → పోచయ్య 90 (9) · సాల్మన్ 100 (10) · కరీం 30 (3) · లింగయ్య 80 (8) · వీరేశం 50 (5).'),
          bi('Answers: a) Pochaiah caught 90 − 80 = 10 more than Lingaiah · b) Kareem + Veeresam = 30 + 50 = 80 = Lingaiah (Yes!) · c) 5 fish for Veeresam (50 ÷ 10 = 5) · d) 100 fish = 10 pictures.', 'సమాధానాలు: అ) 10 ఎక్కువ · ఆ) 30 + 50 = 80 = లింగయ్య (అవును!) · ఇ) 5 బొమ్మలు · ఈ) 100 చేపలు = 10 బొమ్మలు.'),
        ],
      },
    },
    {
      id: 'tb-uses-picto',
      label: bi('Uses & Rainfall', 'ఉపయోగాలు & వర్షపాతం'),
      emoji: '🌧️',
      card: {
        type: 'listen-story',
        title: bi('Do These (Fruits) & Real-Life Pictographs (Pages 48–49)', 'ఇవి చేయండి (పండ్లు) & నిజజీవిత పటచిత్రాలు (పేజీలు 48–49)'),
        image: '/images/class5/maths/u06-uses-pictographs.webp',
        imageAlt: 'Company yearly profits pictograph and May-December 2021 monthly rainfall pictograph',
        prompts: [
          bi('Do these (Mangamma’s Fruits): Mango = 20, Banana = 30, Orange = 50, Apple = 20. Which scale is easiest among 2, 5, 10? Scale 10 is easiest (2, 3, 5, 2 symbols)!', 'ఇవి చేయండి (మంగమ్మ పండ్లు): మామిడి 20, అరటి 30, నారింజ 50, ఆపిల్ 20. 2, 5, 10 లో స్కేలు 10 సులభం (2, 3, 5, 2 బొమ్మలు)!'),
          bi('(a) Company Profits (Full bag = ₹1 Cr, Half bag = ₹50 Lakh): 2018 = ₹5.5 Cr · 2019 = ₹7 Cr · 2020 = ₹2.5 Cr · 2021 = ₹4 Cr.', '(అ) కంపెనీ లాభాలు (పూర్తి సంచి = ₹1 కోటి, సగం = ₹50 లక్షలు): 2018 = ₹5.5 కో · 2019 = ₹7 కో · 2020 = ₹2.5 కో · 2021 = ₹4 కో.'),
          bi('(b) Average Monthly Rainfall (May–Dec 2021; Full cloud = 20 mm, Half = 10 mm): May 20 · Jun 80 · Jul 160 (highest!) · Aug 150 · Sep 100 · Oct 50 · Nov 40 · Dec 10 mm.', '(ఆ) నెలవారీ వర్షపాతం (మే–డిసెంబర్ 2021; పూర్తి మేఘం = 20 మి.మీ., సగం = 10 మి.మీ.): మే 20 · జూన్ 80 · జూలై 160 (అత్యధికం!) · ఆగస్టు 150 · సెప్టెంబర్ 100 · అక్టోబర్ 50 · నవంబర్ 40 · డిసెంబర్ 10 మి.మీ.'),
        ],
      },
    },
    {
      id: 'tb-bar-graph',
      label: bi('6.3 Bar Graph', '6.3 కమ్మీ రేఖాచిత్రం'),
      emoji: '📊',
      card: {
        type: 'listen-story',
        title: bi('6.3 Bar Graph — Vertical & Horizontal Bars (Pages 50–51)', '6.3 కమ్మీ రేఖాచిత్రం — నిలువు & అడ్డు కమ్మీలు (పేజీలు 50–51)'),
        image: '/images/class5/maths/u06-bar-games.webp',
        imageAlt: 'Vertical and horizontal bar graphs comparing Kabaddi, Kho-Kho, Tennikoit and Cricket with 1 unit = 10 players',
        prompts: [
          bi('A bar graph represents data using rectangular bars of equal width. Every bar graph has a scale (here 1 unit = 10 players).', 'కమ్మీ రేఖాచిత్రం సమాన వెడల్పు గల దీర్ఘచతురస్రాకార కమ్మీలతో దత్తాంశాన్ని చూపుతుంది. స్కేలు: 1 యూనిట్ = 10 ఆటగాళ్లు.'),
          bi('Reading the bars: Kabaddi = 20 · Kho-Kho = 50 · Tennikoit = 10 · Cricket = 40.', 'విలువలు: కబడ్డీ = 20 · ఖో-ఖో = 50 · టెన్నికాయిట్ = 10 · క్రికెట్ = 40.'),
          bi('Answers: a) Total = 120 players · b) Kho-Kho − Tennikoit = 50 − 10 = 40 · c) 40 players = Cricket · d) Twice Tennikoit (20) = Kabaddi.', 'సమాధానాలు: అ) మొత్తం = 120 · ఆ) 50 − 10 = 40 · ఇ) 40 మంది = క్రికెట్ · ఈ) టెన్నికాయిట్‌కు రెట్టింపు (20) = కబడ్డీ.'),
        ],
      },
    },
    {
      id: 'tb-bar-heights',
      label: bi('Draw Bar Graph', 'కమ్మీ చిత్రం గీయండి'),
      emoji: '📏',
      card: {
        type: 'listen-story',
        title: bi('Drawing a Bar Graph — Friends vs Heights & City Temps (Pages 52–53)', 'స్నేహితులు Vs ఎత్తులు & నగర ఉష్ణోగ్రతలు (పేజీలు 52–53)'),
        image: '/images/class5/maths/u06-friends-height.webp',
        imageAlt: 'Bar graph template for Friends vs Heights with Rani drawn at 140 cm and two girls measuring height',
        prompts: [
          bi('Scale: 1 unit = 20 cm. Rajani = 120 cm · Rafi = 160 cm · Rani = 140 cm · Rosy = 110 cm · Ramesh = 160 cm.', 'స్కేలు: 1 యూనిట్ = 20 సెం.మీ. రజని = 120 · రఫీ = 160 · రాణి = 140 · రోజీ = 110 · రమేష్ = 160.'),
          bi('Answers: a) Shortest = Rosy (110 cm) · b) Rafi − Rajani = 160 − 120 = 40 cm · c) Same height as Rafi = Ramesh (160 cm) · d) Rajani − Rosy = 120 − 110 = 10 cm.', 'సమాధానాలు: అ) పొట్టి = రోజీ (110) · ఆ) 40 సెం.మీ. పొట్టి · ఇ) రమేష్ (160) · ఈ) 10 సెం.మీ. ఎత్తు.'),
          bi('Do these (City Temperatures): Kadapa 30°C · Nellore 35°C · Kurnool 35°C · Vijayawada 25°C · Visakhapatnam 20°C.', 'ఇవి చేయండి (నగర ఉష్ణోగ్రతలు): కడప 30°C · నెల్లూరు 35°C · కర్నూలు 35°C · విజయవాడ 25°C · విశాఖపట్నం 20°C.'),
        ],
      },
    },
    {
      id: 'tb-uses-bars',
      label: bi('Uses · Marks & T20', 'మార్కులు & క్రికెట్'),
      emoji: '🏏',
      card: {
        type: 'listen-story',
        title: bi('Uses of Bar Graphs — Marks & T-20 Cricket (Pages 54–55)', 'కమ్మీ రేఖాచిత్రాల ఉపయోగాలు — మార్కులు & టి-20 (పేజీలు 54–55)'),
        image: '/images/class5/maths/u06-uses-bargraphs.webp',
        imageAlt: 'Vivan subject marks bar graph and T-20 cricket runs per over with falling wickets',
        prompts: [
          bi('(a) Vivan’s Marks (out of 25): Maths 18 · English 16 · Hindi 15 · EVS 13 · Painting 20 (highest!).', '(అ) వివాన్ మార్కులు (25 కు): గణితం 18 · ఇంగ్లీష్ 16 · హిందీ 15 · EVS 13 · పెయింటింగ్ 20 (అత్యధికం!).'),
          bi('(b) T-20 Cricket Score: Shows runs scored in each of 20 overs with red dots showing falling wickets!', '(ఆ) టి-20 క్రికెట్ స్కోరు: 20 ఓవర్లలో ప్రతి ఓవర్ పరుగులు మరియు ఎరుపు చుక్కలతో పడిన వికెట్లను చూపుతుంది!'),
        ],
      },
    },
    {
      id: 'tb-improve',
      label: bi('Improve & Scientist', 'అభ్యాసన & శాస్త్రవేత్త'),
      emoji: '👨‍🔬',
      card: {
        type: 'tb-check',
        title: bi('Improve Your Learning (Pages 58–59)', 'అభ్యాసాన్ని మెరుగుపరచుకోండి (పేజీలు 58–59)'),
        subtitle: bi('All 5 questions including Pokemon, Animal Shelter & Subjects bar graphs', 'అన్ని 5 ప్రశ్నలు — పోకీమాన్, జంతు సంరక్షణ & ఇష్టమైన సబ్జెక్టు'),
        items: [
          {
            kind: 'mcq',
            id: 'ma-u06-imp-1',
            number: 1,
            prompt: bi('If 1 balloon represents 12, how many balloons represent 36?', '1 బెలూన్ 12 ని సూచిస్తే ఎన్ని బెలూన్లు 36 ని సూచిస్తాయి?'),
            options: [{label: '2'}, {label: '3'}, {label: '4'}, {label: '6'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'ma-u06-imp-2',
            number: 2,
            prompt: bi('If 6 red squares stand for 24, then 2 red squares stand for:', '6 ఎరుపు చతురస్రాలు 24 అయితే 2 చతురస్రాలు ఎంత?'),
            options: [{label: '4'}, {label: '6'}, {label: '8'}, {label: '12'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'ma-u06-imp-3',
            number: 3,
            prompt: bi('Who has exactly 200 Pokemon cards more than Akshay (50)?', 'అక్షయ్ (50) కంటే సరిగ్గా 200 కార్డులు ఎక్కువ ఎవరి వద్ద ఉన్నాయి?'),
            image: '/images/class5/maths/u06-improve-pokemon.webp',
            options: [{label: bi('Sanya (150)', 'సాన్య (150)')}, {label: bi('Bina (250)', 'బీనా (250)')}, {label: bi('Diya (150)', 'దియా (150)')}, {label: bi('Tilak (200)', 'తిలక్ (200)')}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'ma-u06-imp-4',
            number: 4,
            prompt: bi('Class 4 collected ₹175 (7 pink boxes). How much does 1 pink box represent?', '4వ తరగతి ₹175 (7 పెట్టెలు) సేకరించింది. 1 పెట్టె విలువ ఎంత?'),
            image: '/images/class5/maths/u06-improve-shelter.webp',
            options: [{label: '₹20'}, {label: '₹25'}, {label: '₹50'}, {label: '₹100'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-imp-5',
            number: 5,
            prompt: bi('Favourite Subject Bar Graph (1 box = 10 students): a) Most liked? b) Maths? c) Equally liked? d) English + Telugu? e) Least liked?', 'ఇష్టమైన సబ్జెక్టు గ్రాఫ్: అ) ఎక్కువ? ఆ) గణితం? ఇ) సమానం? ఈ) ఇంగ్లీష్+తెలుగు? ఉ) తక్కువ?'),
            image: '/images/class5/maths/u06-improve-subjects.webp',
            answer: bi('a) Science (60) · b) Maths = 50 · c) Telugu & Social Sciences (40 each) · d) English (30) + Telugu (40) = 70 · e) English (30).', 'అ) సైన్స్ (60) · ఆ) గణితం = 50 · ఇ) తెలుగు & సోషల్ (40) · ఈ) ఇంగ్లీష్ (30) + తెలుగు (40) = 70 · ఉ) ఇంగ్లీష్ (30).'),
          },
        ],
      },
    },
    {
      id: 'tb-mahalanobis',
      label: bi('P.C. Mahalanobis', 'పి.సి. మహలనోబీస్'),
      emoji: '🇮🇳',
      card: {
        type: 'listen-story',
        title: bi('Prasanta Chandra Mahalanobis (29 June 1893 – 28 June 1972)', 'ప్రశాంత చంద్ర మహలనోబీస్ (1893–1972)'),
        image: '/images/class5/maths/u06-mahalanobis.webp',
        imageAlt: 'Portrait of Prasanta Chandra Mahalanobis, father of modern statistics in India',
        prompts: [
          bi('He was a great Indian scientist and statistician who founded the Indian Statistical Institute in Kolkata.', 'ఆయన భారతీయ శాస్త్రవేత్త మరియు సాంఖ్యక శాస్త్రవేత్త. కలకత్తాలో ఇండియన్ స్టాటిస్టికల్ ఇన్‌స్టిట్యూట్ స్థాపించారు.'),
          bi('Mahalanobis is considered the Father of Modern Statistics in India!', 'మహలనోబీస్‌ను భారతదేశంలో ఆధునిక సాంఖ్యక శాస్త్ర పితామహుడిగా పరిగణిస్తారు!'),
        ],
      },
    },
  ],
};
