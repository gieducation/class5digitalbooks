import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const evsC5L09Tb: TextbookLesson = {
  id: 'evs-c5-l09',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 9',
  title: bi('Safety and Emergency Services', 'భద్రతా మరియు అత్యవసర సేవలు'),
  subtitle: bi(
    'Home & School Safety · Fire Drill · Road & Traffic Signs · Water & Disaster Safety · First Aid · Helplines · COVID-19',
    'ఇంటి & పాఠశాల భద్రత · అగ్నిమాపక డ్రిల్ · ట్రాఫిక్ గుర్తులు · నీటి భద్రత · ప్రథమ చికిత్స · 108/104/100/1098/1930 · COVID-19',
  ),
  pages: '230–257',
  focusBadge: 'CG-3 · Safety',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-l09-home',
      label: bi('Safety at Home', 'ఇంటి వద్ద భద్రత'),
      emoji: '🏠',
      card: {
        type: 'listen-story',
        title: bi('Lesson 9: Safety at Home — Seema’s Story (Pages 230–231)', 'పాఠం 9: ఇంటి వద్ద భద్రత — సీమ కథ (పేజీలు 230–231)'),
        image: '/images/class5/evs/l09-home-syrup.webp',
        imageAlt: 'Seema reaching for a colourful syrup bottle on a table while her mother quickly stops her',
        prompts: [
          bi('Safety measures are the steps we take to prevent accidents (unexpected incidents that cause injuries).', 'ప్రమాదాలు జరగకుండా తీసుకునే జాగ్రత్తలనే భద్రతా చర్యలు అంటారు.'),
          bi('It is Sunday: Seema sees a colourful syrup bottle on the table and thinks it tastes sweet. Her mother stops her just in time — medicines can be dangerous if drunk without elders!', 'సీమ రంగు సిరప్ బాటిల్‌ను తియ్యగా ఉంటుందని తాగబోతే తల్లి ఆపింది. పెద్దలు లేకుండా మందులు తాగకూడదు!'),
          bi('Learning Outcomes (CG-3): Safety at home/school/road · Causes of road & water accidents · First Aid box · Emergency helplines 108, 104, 100, 1098, 1930 · Disaster management.', 'అభ్యసన ఫలితాలు: ఇంటి/బడి/రోడ్డు భద్రత, ప్రథమ చికిత్స, అత్యవసర నంబర్లు 108, 104, 100, 1098, 1930, విపత్తు నిర్వహణ.'),
        ],
      },
    },
    {
      id: 'tb-l09-unsafe',
      label: bi('Unsafe at Home', 'ఇంటిలో ప్రమాదాలు'),
      emoji: '⚡',
      card: {
        type: 'listen-story',
        title: bi('Home Hazards & Electricity Safety (Pages 232–233)', 'ఇంటి ప్రమాదాలు & విద్యుత్ భద్రత (పేజీలు 232–233)'),
        image: '/images/class5/evs/l09-unsafe-home.webp',
        imageAlt: 'Four unsafe pictures: using mobile while charging, playing with matchsticks, lighting gas stove and touching damaged switch',
        prompts: [
          bi('4 Unsafe Habits: 1) Using a mobile while charging · 2) Playing with matchsticks · 3) Lighting the gas stove alone · 4) Switching on a damaged switch!', '4 ప్రమాదకర అలవాట్లు: ఛార్జింగ్‌లో ఫోన్ · అగ్గిపుల్లలతో ఆట · ఒంటరిగా గ్యాస్ స్టవ్ · పాడైన స్విచ్!'),
          bi('Home safety rules: Handle blades/scissors carefully · Use rubber gloves for electric appliances · Never leave toys on the floor · Always use a sharpener, not a blade · Be careful around manholes & Diwali crackers under elders’ supervision.', 'ఇంటి భద్రతా నియమాలు: పదునైన వస్తువులతో జాగ్రత్త · రబ్బరు గ్లౌజులు · బొమ్మలు నేలపై వేయకూడదు · పెన్సిల్ షార్పనర్ వాడాలి · పెద్దల సమక్షంలో టపాసులు.'),
          bi('Electricity rules: Never touch wires/plugs or put fingers/sticks in sockets · Stay away from electric boxes/transformers · Tell an adult about broken wires or fallen electric poles!', 'విద్యుత్ నియమాలు: సాకెట్లలో వేళ్లు/పుల్లలు పెట్టకూడదు · ట్రాన్స్‌ఫార్మర్లకు దూరంగా ఉండాలి · తెగిన వైర్లు పెద్దలకు చెప్పాలి.'),
        ],
      },
    },
    {
      id: 'tb-l09-school-fire',
      label: bi('School & Fire Drill', 'పాఠశాల & అగ్ని డ్రిల్'),
      emoji: '🔥',
      card: {
        type: 'listen-story',
        title: bi('Safety at School & Safe Fire Drill — Dial 101 (Pages 234–237)', 'పాఠశాల భద్రత & అగ్నిమాపక డ్రిల్ — డయల్ 101 (పేజీలు 234–237)'),
        image: '/images/class5/evs/l09-fire-drill.webp',
        imageAlt: 'Four illustrated steps of a school fire drill: exit calmly, crawl low in smoke, do not hide, go to assembly point',
        prompts: [
          bi('David’s story: Never put small things like slate pencils, buttons or marbles in nose/ears! Throw waste in the bin & don’t push each other while playing.', 'డేవిడ్ కథ: బలపాలు, బటన్లు, గోళీలు ముక్కు/చెవుల్లో పెట్టుకోకూడదు! చెత్తను డబ్బాలో వేయాలి.'),
          bi('School Safety Plan: Fire extinguishers · Clean water tanks (fix leaks) · Switch boards >6 ft high · Compound wall · Ramp for Children With Special Needs (CWSN)!', 'పాఠశాల భద్రతా ప్రణాళిక: అగ్నిమాపక యంత్రాలు · నీటి ట్యాంక్ శుభ్రత · 6 అడుగుల పైన స్విచ్ బోర్డులు · ప్రహరీ గోడ · CWSN ర్యాంప్!'),
          bi('Do You Know! In case of fire, dial Toll-Free 101! Fire drill: 1) Go quickly & calmly to nearest exit · 2) Crawl low & cover mouth in smoke · 3) Do NOT hide in closet/bathroom · 4) Help others & gather at assembly point!', 'మీకు తెలుసా! అగ్ని ప్రమాదానికి టోల్ ఫ్రీ 101! అగ్ని డ్రిల్: ప్రశాంతంగా బయటకు రండి · పొగలో వంగి నడవండి · దాక్కోవద్దు · అసెంబ్లీ పాయింట్‌కు వెళ్లండి!'),
        ],
      },
    },
    {
      id: 'tb-l09-bus',
      label: bi('Bus & Road Safety', 'బస్సు & రోడ్డు భద్రత'),
      emoji: '🚌',
      card: {
        type: 'listen-story',
        title: bi('Causes of Road Accidents & Bus Safety (Pages 238–239)', 'రోడ్డు ప్రమాద కారణాలు & బస్సు భద్రత (పేజీలు 238–239)'),
        image: '/images/class5/evs/l09-bus-danger.webp',
        imageAlt: 'Two crossed-out bus dangers: putting hands out the window and travelling on the footboard',
        prompts: [
          bi('Never put your hands/head out of a moving bus window! Never travel on the footboard or on top of a bus!', 'బస్సు కిటికీలోంచి చేతులు బయట పెట్టకూడదు! ఫుట్‌బోర్డ్‌పై ప్రయాణించకూడదు!'),
          bi('Always walk on the footpath and cross only at the zebra crossing!', 'ఎప్పుడూ ఫుట్‌పాత్‌పై నడవండి · జీబ్రా క్రాసింగ్ వద్ద మాత్రమే దాటండి!'),
        ],
      },
    },
    {
      id: 'tb-l09-signs',
      label: bi('6 Traffic Signs', '6 ట్రాఫిక్ గుర్తులు'),
      emoji: '⚠️',
      card: {
        type: 'listen-story',
        title: bi('Traffic Signs & Rules (Pages 240–241)', 'ట్రాఫిక్ గుర్తులు & నియమాలు (పేజీలు 240–241)'),
        image: '/images/class5/evs/l09-traffic-signs.webp',
        imageAlt: 'Six triangular warning road signs: Right Hand Curve, Left Hand Curve, Right Hairpin Bend, School Zone, Cross Road and Pedestrian Crossing',
        prompts: [
          bi('Know these 6 signs: 1) Right Hand Curve · 2) Left Hand Curve · 3) Right Hairpin Bend · 4) School Zone · 5) Cross Road · 6) Pedestrian Crossing.', '6 గుర్తులు: కుడి మలుపు · ఎడమ మలుపు · కుడి హెయిర్‌పిన్ మలుపు · పాఠశాల ప్రాంతం · కూడలి · పాదచారుల దారి.'),
          bi('Follow traffic rules: Never ride while talking on mobile · Wear a helmet on two-wheelers · Wear a seat belt in a car · Do not play on roads · Activity Role Play: person talking on mobile while riding!', 'నియమాలు: డ్రైవింగ్‌లో ఫోన్ వాడకండి · హెల్మెట్ పెట్టుకోండి · సీట్ బెల్ట్ ధరించండి · రోడ్డుపై ఆడకండి.'),
        ],
      },
    },
    {
      id: 'tb-l09-helmet',
      label: bi('Helmet & Causes', 'హెల్మెట్ & కారణాలు'),
      emoji: '🪖',
      card: {
        type: 'listen-story',
        title: bi('8 Causes of Road Accidents & Helmet the Life Savior (Pages 240–243)', 'ప్రమాదాల 8 కారణాలు & హెల్మెట్ రక్షణ (పేజీలు 240–243)'),
        image: '/images/class5/evs/l09-road-helmet.webp',
        imageAlt: 'Helmet safety message poster next to unsafe triple-riding bike and overloaded auto',
        prompts: [
          bi('8 Causes of Accidents: 1) Over speeding · 2) Careless driving · 3) Mobile while driving · 4) Overloading passengers · 5) Triple riding (3+ on a bike) · 6) Drunk driving · 7) Not stopping at signal · 8) Ignoring traffic rules.', '8 కారణాలు: అతివేగం · నిర్లక్ష్యం · ఫోన్ · ఓవర్‌లోడింగ్ · ట్రిపుల్ రైడింగ్ · మద్యం · సిగ్నల్ జంపింగ్ · నియమ ఉల్లంఘన.'),
          bi('Helmet — The Life Savior: "Wear a helmet, save your life! A helmet keeps danger away. Safety first — style next!"', 'హెల్మెట్ ప్రాణరక్షకుడు: "హెల్మెట్ ధరించండి — మీ ప్రాణాన్ని కాపాడుకోండి!"'),
        ],
      },
    },
    {
      id: 'tb-l09-water',
      label: bi('Water & Disasters', 'నీరు & విపత్తులు'),
      emoji: '🌊',
      card: {
        type: 'listen-story',
        title: bi('Water Hazards, Boat Safety & Disaster Management (Pages 242–245)', 'నీటి ప్రమాదాలు, పడవ భద్రత & విపత్తు నిర్వహణ (పేజీలు 242–245)'),
        image: '/images/class5/evs/l09-water-disaster.webp',
        imageAlt: 'Overloaded boat, flood rescue team and swimming safety warning at a river',
        prompts: [
          bi('Swimming Safety: Go only with elders who know swimming · Learn from trainers · Never go into deep water or past danger zones!', 'ఈత భద్రత: ఈత తెలిసిన పెద్దలతో మాత్రమే వెళ్లండి · లోతైన నీటిలోకి వెళ్లవద్దు!'),
          bi('Boat Travel Safety: Do NOT travel during floods · Always wear safety jackets · Do not play on boats · Never exceed boat capacity!', 'పడవ భద్రత: వరదలలో వెళ్లవద్దు · లైఫ్ జాకెట్లు ధరించండి · సామర్థ్యానికి మించి ఎక్కవద్దు!'),
          bi('Disaster Management: Follow radio/TV weather alerts during cyclones, earthquakes & floods. Stay in safe places & keep a First-Aid box ready!', 'విపత్తు నిర్వహణ: తుఫాను/వరదల సమయంలో రేడియో, TV హెచ్చరికలు పాటించండి. ప్రథమ చికిత్స పెట్టె సిద్ధంగా ఉంచండి!'),
        ],
      },
    },
    {
      id: 'tb-l09-firstaid',
      label: bi('First-Aid Guide', 'ప్రథమ చికిత్స'),
      emoji: '🩹',
      card: {
        type: 'listen-story',
        title: bi('First-Aid Box & 6 Emergency First-Aid Steps (Pages 246–251)', 'ప్రథమ చికిత్స పెట్టె & 6 అత్యవసర చికిత్సలు (పేజీలు 246–251)'),
        image: '/images/class5/evs/l09-first-aid.webp',
        imageAlt: 'First aid kit, wound cleaning, burn cooling and snake bite care illustrations',
        prompts: [
          bi('First Aid = immediate treatment before reaching a hospital. Box contents: Cotton, tincture of iodine, ointment, medicated plasters, scissors, bandage cloth, antiseptic cream, soap & thermometer! (Do This: Make your own First-Aid Box!)', 'ప్రథమ చికిత్స పెట్టె: దూది, టింక్చర్ అయోడిన్, ఆయింట్‌మెంట్, ప్లాస్టర్లు, కత్తెర, బ్యాండేజ్, యాంటీసెప్టిక్, సబ్బు, థర్మామీటర్!'),
          bi('a) Wounds: Clean with soap/antiseptic & cotton, apply cream/iodine & cover with plaster. · b) Burns: Cool running water; NEVER prick blisters, tie bandage or apply ice/rubber!', 'గాయాలు: సబ్బు/యాంటీసెప్టిక్‌తో శుభ్రం చేసి బ్యాండేజ్. కాలిన గాయాలు: చల్లని నీరు పోయండి; బొబ్బలు చిదపవద్దు, ఐస్ పెట్టవద్దు!'),
          bi('c) Dog bite: Wash with soap & antiseptic, DO NOT cover with cloth/bandage, see doctor immediately (Rabies vaccine!). · d) Snake bite: Calm the victim, tie cloth above bite if trained, keep conscious & rush to doctor.', 'కుక్క కాటు: సబ్బుతో కడిగి, గుడ్డ కట్టకుండా డాక్టర్ వద్దకు (రేబిస్ టీకా!). పాము కాటు: భయపెట్టకుండా పైభాగంలో గుడ్డ కట్టి ఆసుపత్రికి తీసుకెళ్లండి.'),
          bi('e) Scorpion bite: Wash with mild soap, apply cool compress & rush to clinic. · f) Drowning: Gently press stomach to expel water; if trained, give mouth-to-mouth breathing & chest compressions.', 'తేలు కాటు: సబ్బుతో కడిగి చల్లటి పట్టీ వేసి క్లినిక్‌కు తీసుకెళ్లండి. నీటిలో మునిగినప్పుడు: కడుపుపై నొక్కి నీరు బయటకు తీయాలి.'),
        ],
      },
    },
    {
      id: 'tb-l09-helplines',
      label: bi('Emergency Numbers', 'అత్యవసర నంబర్లు'),
      emoji: '📞',
      card: {
        type: 'listen-story',
        title: bi('5 Toll-Free Emergency Helplines + Fire 101 (Pages 250–253)', '5 టోల్-ఫ్రీ అత్యవసర నంబర్లు + ఫైర్ 101 (పేజీలు 250–253)'),
        image: '/images/class5/evs/l09-helplines.webp',
        imageAlt: 'Official badges for 108 Emergency, 104 Health Helpline, 100 AP Police, 1098 Childline and 1930 Cybercrime Helpline',
        prompts: [
          bi('108 — AP Emergency Ambulance (24-hr free emergency help) · 104 — Health Helpline (free medical advice for remote villages).', '108 — అత్యవసర అంబులెన్స్ · 104 — ఆరోగ్య సలహా హెల్ప్‌లైన్.'),
          bi('100 — AP Police (immediate police help in danger) · 101 — Fire Station (fire emergencies!).', '100 — పోలీస్ · 101 — అగ్నిమాపక సేవ.'),
          bi('1098 — Childline (24-hr help for children in distress or abuse) · 1930 — Cybercrime & Financial Fraud Helpline (report unknown links, APKs & OTP scams immediately!).', '1098 — చైల్డ్‌లైన్ (పిల్లల రక్షణ) · 1930 — సైబర్ క్రైమ్/OTP మోసాలు!'),
        ],
      },
    },
    {
      id: 'tb-l09-covid',
      label: bi('COVID-19 Safety', 'COVID-19 జాగ్రత్తలు'),
      emoji: '😷',
      card: {
        type: 'listen-story',
        title: bi('COVID-19 Precautions & Key Words (Pages 254–255)', 'COVID-19 జాగ్రత్తలు & కీలక పదాలు (పేజీలు 254–255)'),
        image: '/images/class5/evs/l09-covid.webp',
        imageAlt: 'SARS-CoV-2 coronavirus icon illustration',
        prompts: [
          bi('COVID-19 is caused by SARS-CoV-2 (became a pandemic in 2020; public health emergency ended May 2023). Symptoms: Fever, cough, difficulty breathing.', 'COVID-19 వైరస్ (SARS-CoV-2): 2020 లో మహమ్మారి; 2023 మేలో అత్యవసర పరిస్థితి ముగిసింది. లక్షణాలు: జ్వరం, దగ్గు, శ్వాస ఇబ్బంది.'),
          bi('Protect Yourself (UNICEF/WHO/IFRC): Wash hands with soap 20+ seconds · Use sanitizer · Don’t touch eyes/nose/mouth · Wear a clean mask · Don’t share cups/bottles · Cough into elbow · Keep 6 feet distance!', 'రక్షణ: 20 సెకన్ల చేతులు కడుక్కోవడం · మాస్క్ · ముఖాన్ని తాకకండి · 6 అడుగుల దూరం · మోచేతితో తుమ్మండి!'),
          bi('Key Words: Safety measures, traffic signs, road safety, accidents, water hazards, first aid, emergency services, disaster management.', 'కీలక పదాలు: భద్రతా చర్యలు, ట్రాఫిక్ గుర్తులు, ప్రమాదాలు, ప్రథమ చికిత్స, అత్యవసర సేవలు, విపత్తు నిర్వహణ.'),
        ],
      },
    },
    {
      id: 'tb-l09-iyl',
      label: bi('Improve Learning', 'అభ్యాసాన్ని మెరుగుపరచు'),
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: bi('Improve Your Learning — All 20 Questions (Pages 256–257)', 'అభ్యాసాన్ని మెరుగుపరచుకోండి — 20 ప్రశ్నలు (పేజీలు 256–257)'),
        subtitle: bi('All 5 MCQs & key safety/cybercrime answers', '5 బహుళ ఎంపికలు & ముఖ్య సమాధానాలు'),
        items: [
          {
            kind: 'reveal-answer',
            id: 'l09-mcqs',
            number: 1,
            prompt: bi('MCQs: 1) Kept in First Aid box? · 2) Why not play with matchsticks? · 3) Unknown OTP ask? · 4) Causes drowning? · 5) Child help number?', 'MCQs: 1) ప్రథమ చికిత్స? · 2) అగ్గిపుల్లలు? · 3) OTP అడిగితే? · 4) మునిగిపోవడం? · 5) పిల్లల హెల్ప్‌లైన్?'),
            answer: bi('1) B) Cotton · 2) B) It may cause fire accidents · 3) B) Inform elders · 4) B) Going into deep water without knowing swimming · 5) A) 1098!', '1) B) దూది · 2) B) అగ్ని ప్రమాదం · 3) B) పెద్దలకు చెప్పాలి · 4) B) ఈత రాకుండా లోతైన నీటిలోకి · 5) A) 1098!'),
          },
          {
            kind: 'reveal-answer',
            id: 'l09-short',
            number: 2,
            prompt: bi('7) Cybercrime number? · 12) Unknown link + OTP? · 13) Fallen electric pole? · 17) School safety plan?', '7) సైబర్ క్రైమ్? · 12) OTP మోసం? · 13) పడిపోయిన విద్యుత్ స్తంభం? · 17) పాఠశాల భద్రత?'),
            answer: bi('7) 1930 · 12) Do NOT click/share OTP; tell elders & report to 1930! · 13) Stay far away, warn others & inform elders/electricity office. · 17) Fire extinguishers, clean tanks, switches >6 ft, compound wall, CWSN ramp.', '7) 1930 · 12) క్లిక్ చేయకండి, OTP చెప్పకండి · 13) దూరంగా ఉండి పెద్దలకు చెప్పండి · 17) ఫైర్ ఎక్స్టింగ్విషర్, గోడ, CWSN ర్యాంప్.'),
          },
        ],
      },
    },
  ],
};
