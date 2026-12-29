import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const maC5U06Wb: UnitLesson = {
  id: 'ma-c5-u06',
  subject: 'maths',
  semester: 'sem2',
  number: 'Unit 6',
  title: bi('Data Handling', 'దత్తాంశ నిర్వహణ'),
  subtitle: bi('Tally · Pictographs · Bar Graphs · Exercise & Project Work', 'గణన · పటచిత్రం · కమ్మీ చిత్రం · అభ్యాసం & ప్రాజెక్టు'),
  month: 'December',
  pages: '40–59',
  focusBadge: 'Practice · TB',
  lang: 'en-IN',
  steps: [
    {
      id: 'ex-pets-quiz',
      label: bi('Exercise · Pets', 'అభ్యాసం · పెంపుడు'),
      emoji: '🐾',
      block: {
        type: 'quiz',
        title: bi('EXERCISE Q1: Rishhan’s Pet Animals Tally (TB pp. 56–57)', 'అభ్యాసం Q1: రిషాన్ పెంపుడు జంతువుల పట్టిక (TB pp. 56–57)'),
        instruction: bi('Cat = 5 · Goat = 10 · Hen = 13 · Dog = 6.', 'పిల్లి = 5 · మేక = 10 · కోడి = 13 · కుక్క = 6.'),
        questions: [
          {id: 'u6p1', prompt: bi('1) Which animal is kept as a pet by MOST students?', '1) ఎక్కువ మంది విద్యార్థుల పెంపుడు జంతువు ఏది?'), options: [bi('Cat (5)', 'పిల్లి (5)'), bi('Goat (10)', 'మేక (10)'), bi('Hen (13)', 'కోడి (13)'), bi('Dog (6)', 'కుక్క (6)')], correctIndex: 2},
          {id: 'u6p2', prompt: bi('2) Which animal is kept as a pet by the LEAST students?', '2) తక్కువ మంది విద్యార్థుల పెంపుడు జంతువు ఏది?'), options: [bi('Cat (5)', 'పిల్లి (5)'), bi('Goat (10)', 'మేక (10)'), bi('Hen (13)', 'కోడి (13)'), bi('Dog (6)', 'కుక్క (6)')], correctIndex: 0},
          {id: 'u6p3', prompt: bi('3) How many students have a Goat as a pet?', '3) ఎంతమంది విద్యార్థులు మేకను పెంచుకుంటున్నారు?'), options: ['5', '6', '10', '13'], correctIndex: 2},
          {id: 'u6p4', prompt: bi('4) How many students have a Dog as a pet?', '4) ఎంతమంది విద్యార్థులు కుక్కను పెంచుకుంటున్నారు?'), options: ['5', '6', '10', '13'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'match-games-bar',
      label: bi('Match Graphs', 'గ్రాఫ్ జతపరచు'),
      emoji: '📊',
      block: {
        type: 'match',
        title: bi('Match Data Values from Pictographs & Bar Graphs', 'పటచిత్రం & కమ్మీ చిత్రం విలువలను జతపరచండి'),
        instruction: bi('Match each game or fisherman with the correct count (TB pp. 44, 46, 50).', 'ప్రతి ఆట లేదా మత్స్యకారుని సరైన సంఖ్యతో జతపరచండి.'),
        image: '/images/class5/maths/u06-bar-games.webp',
        pairs: [
          {id: 'g1', left: bi('Kabaddi (Bar Graph)', 'కబడ్డీ (కమ్మీ చిత్రం)'), right: '20'},
          {id: 'g2', left: bi('Kho-Kho (Bar Graph)', 'ఖో-ఖో (కమ్మీ చిత్రం)'), right: '50'},
          {id: 'g3', left: bi('Tennikoit (Bar Graph)', 'టెన్నికాయిట్ (కమ్మీ చిత్రం)'), right: '10'},
          {id: 'g4', left: bi('Cricket (Bar Graph)', 'క్రికెట్ (కమ్మీ చిత్రం)'), right: '40'},
          {id: 'g5', left: bi('Salman (Fishermen)', 'సాల్మన్ (చేపలు)'), right: '100'},
          {id: 'g6', left: bi('Pochaiah (Fishermen)', 'పోచయ్య (చేపలు)'), right: '90'},
        ],
      },
    },
    {
      id: 'data-quiz',
      label: bi('Data Challenge', 'దత్తాంశ క్విజ్'),
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: bi('Unit 6 Mixed Practice (Rainfall, Tiles, Grocery & Heights)', 'అధ్యాయం 6 సమీక్ష క్విజ్'),
        questions: [
          {id: 'u6q1', prompt: bi('Square Tiles (Ex Q2: White 250, Blue 300*, Black 200, Green 100, Red 150) — Using scale 1 box = 50 tiles, how many symbols for Black (200)? (*Telugu print shows Blue = 170)', 'నలుపు టైల్స్ (200) కోసం 1 బొమ్మ = 50 స్కేలుతో ఎన్ని బొమ్మలు వేయాలి? (*తెలుగు పుస్తకంలో నీలం = 170 అని ముద్రించారు)'), options: ['2', '3', '4', '5'], correctIndex: 2},
          {id: 'u6q2', prompt: bi('Hari’s Grocery (Ex Q3): Rice 60, Wheat 30, Red Gram 40, Sugar 20 bags. Total bags?', 'హరి కిరాణా సంచులు: బియ్యం 60, గోధుమ 30, కందిపప్పు 40, పంచదార 20. మొత్తం?'), options: ['120', '140', '150', '160'], correctIndex: 2},
          {id: 'u6q3', prompt: bi('Monthly Rainfall (2021): Which month had the HIGHEST rainfall (160 mm)?', '2021 నెలవారీ వర్షపాతంలో అత్యధిక వర్షపాతం (160 మి.మీ.) ఏ నెలలో?'), options: [bi('June', 'జూన్'), bi('July', 'జూలై'), bi('August', 'ఆగస్టు'), bi('September', 'సెప్టెంబర్')], correctIndex: 1},
          {id: 'u6q4', prompt: bi('Vivan’s Marks (out of 25): Which subject got the LOWEST marks (13)?', 'వివాన్ మార్కులలో అతి తక్కువ మార్కులు (13) ఏ సబ్జెక్టులో?'), options: [bi('Maths', 'గణితం'), bi('English', 'ఇంగ్లీష్'), bi('Hindi', 'హిందీ'), bi('EVS', 'EVS')], correctIndex: 3},
          {id: 'u6q5', prompt: bi('Friends Heights: Who is the shortest among Rajani (120), Rafi (160), Rani (140), Rosy (110), Ramesh (160)?', 'ఎత్తుల్లో అందరికన్నా పొట్టి ఎవరు?'), options: [bi('Rajani', 'రజని'), bi('Rani', 'రాణి'), bi('Rosy', 'రోజీ'), bi('Ramesh', 'రమేష్')], correctIndex: 2},
          {id: 'u6q6', prompt: bi('Who is known as the Father of Modern Statistics in India?', 'భారతదేశ ఆధునిక సాంఖ్యక శాస్త్ర పితామహుడు ఎవరు?'), options: [bi('Aryabhatta', 'ఆర్యభట్ట'), bi('Ramanujan', 'రామానుజన్'), bi('P.C. Mahalanobis', 'పి.సి. మహలనోబీస్'), bi('Brahmagupta', 'బ్రహ్మగుప్త')], correctIndex: 2},
        ],
      },
    },
    {
      id: 'project-info',
      label: bi('Project Work', 'ప్రాజెక్టు పని'),
      emoji: '🍬',
      block: {
        type: 'info-cards',
        title: bi('Class Activities & Project Work (TB pp. 48, 52, 56)', 'తరగతి కృత్యాలు & ప్రాజెక్టు పని'),
        cards: [
          {emoji: '🍬', title: bi('Project: Favourite Sweet Survey', 'ప్రాజెక్టు: ఇష్టమైన మిఠాయి సర్వే'), subtitle: bi('Ask friends for their favourite sweet, count with tally marks, and draw a pictograph or bar graph!', 'మీ స్నేహితులకు ఇష్టమైన మిఠాయిని సర్వే చేసి, పటచిత్రం లేదా కమ్మీ రేఖాచిత్రం గీయండి.')},
          {emoji: '🌡️', title: bi('Do These: 5 City Temperatures', 'ఇవి చేయండి: 5 నగరాల ఉష్ణోగ్రతలు'), subtitle: bi('Kadapa 30°C · Nellore 35°C · Kurnool 35°C · Vijayawada 25°C · Visakhapatnam 20°C.', 'కడప 30°C · నెల్లూరు 35°C · కర్నూలు 35°C · విజయవాడ 25°C · విశాఖపట్నం 20°C.')},
          {emoji: '🍎', title: bi('Do These: Mangamma’s Fruits', 'ఇవి చేయండి: మంగమ్మ పండ్లు'), subtitle: bi('Mango 20 · Banana 30 · Orange 50 · Apple 20. Try scale 1 fruit = 10 fruits.', 'మామిడి 20 · అరటి 30 · నారింజ 50 · ఆపిల్ 20. స్కేలు 1 పండు = 10.')},
        ],
      },
    },
  ],
};
