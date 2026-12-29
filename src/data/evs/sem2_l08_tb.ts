import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const evsC5L08Tb: TextbookLesson = {
  id: 'evs-c5-l08',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 8',
  title: bi('Let us Explore an Amazing World', 'అద్భుతమైన ప్రపంచాన్ని చూద్దాం'),
  subtitle: bi(
    'Modes of Transport · Passport & Visa · Trade · Tourism · Wonderful Places in India · 7 Wonders · Global Village',
    'రవాణా రకాలు · పాస్‌పోర్ట్ & వీసా · వాణిజ్యం · పర్యాటకం · భారత అద్భుత ప్రదేశాలు · 7 వింతలు · ప్రపంచ గ్రామం',
  ),
  pages: '208–229',
  focusBadge: 'CG-1 · CG-2',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-l08-opener',
      label: bi('Travel & Opener', 'ప్రయాణం & పరిచయం'),
      emoji: '🚌',
      card: {
        type: 'listen-story',
        title: bi('Lesson 8: Let us Explore an Amazing World (Pages 208–209)', 'పాఠం 8: అద్భుతమైన ప్రపంచాన్ని చూద్దాం (పేజీలు 208–209)'),
        image: '/images/class5/evs/l08-bus-window.webp',
        imageAlt: 'Two children smiling and looking out of a bus window at green fields and villages',
        prompts: [
          bi('Have you travelled by bus or train and watched green fields, trees, vehicles and villages pass by the window?', 'బస్సు లేదా రైలు కిటికీ పక్కన కూర్చుని పచ్చని పొలాలు, గ్రామాలు చూడటం ఎంతో ఆనందంగా ఉంటుంది!'),
          bi('Beyond Andhra Pradesh lie snow-covered mountains, endless oceans, dense forests and people speaking different languages. Transport takes us there!', 'మన రాష్ట్రం దాటితే మంచు పర్వతాలు, సముద్రాలు, దట్టమైన అడవులు ఉన్నాయి. రవాణా మనల్ని అక్కడికి చేరుస్తుంది!'),
          bi('Learning Outcomes: Meaning of transport (CG-2) · Wonderful places in India & world (CG-1) · International transport (CG-2) · Modes for people & goods (CG-1) · Global village (CG-2).', 'అభ్యసన ఫలితాలు: రవాణా, అద్భుత ప్రదేశాలు, అంతర్జాతీయ రవాణా, ప్రపంచ గ్రామం.'),
        ],
      },
    },
    {
      id: 'tb-l08-modes',
      label: bi('3 Transport Modes', '3 రవాణా రకాలు'),
      emoji: '🚆',
      card: {
        type: 'listen-story',
        title: bi('Transport & Three Modes of Transport (Pages 210–211)', 'రవాణా & మూడు రవాణా మార్గాలు (పేజీలు 210–211)'),
        image: '/images/class5/evs/l08-transport-modes.webp',
        imageAlt: 'Combined scene showing road transport with bus and tractor, water transport with boats, rail bridge and aeroplane',
        prompts: [
          bi('Transport: The process of moving people or goods easily and quickly from one place to another.', 'రవాణా: ప్రజలను లేదా వస్తువులను ఒక చోట నుండి మరొక చోటికి సులభంగా తరలించే ప్రక్రియ.'),
          bi('3 Main Types: Road Transport (buses, cars, bicycles, trucks) · Water Transport (boats, ships, submarines — great for heavy goods!) · Air Transport (aeroplanes, helicopters — fastest!).', '3 రకాలు: రోడ్డు రవాణా · జల రవాణా (భారీ వస్తువులకు) · వాయు రవాణా (అత్యంత వేగవంతం!).'),
          bi('Activity (p. 210): Classify 12 vehicles into Road, Water & Air: Bus, Ship, Bicycle, Aeroplane, Boat, Lorry, Truck, Car, Helicopter, Auto-rickshaw, Submarine, Motor boat.', 'కృత్యం: 12 వాహనాలను రోడ్డు, నీరు, వాయు రవాణాగా వర్గీకరించండి.'),
        ],
      },
    },
    {
      id: 'tb-l08-intl',
      label: bi('Passport & Visa', 'పాస్‌పోర్ట్ & వీసా'),
      emoji: '🛂',
      card: {
        type: 'listen-story',
        title: bi('International Transport — Passport, Visa & 4 Travellers (Pages 212–213)', 'అంతర్జాతీయ రవాణా — పాస్‌పోర్ట్, వీసా & నలుగురు ప్రయాణికులు (పేజీలు 212–213)'),
        image: '/images/class5/evs/l08-intl-travellers.webp',
        imageAlt: 'Ramana going to Australia, Pranuthi to UK, Peter from Russia visiting Taj Mahal, Kishore going to China',
        prompts: [
          bi('International transport means travelling or sending goods from one country to another.', 'ఒక దేశం నుండి మరొక దేశానికి ప్రయాణించడాన్ని అంతర్జాతీయ రవాణా అంటారు.'),
          bi('Do You Know! Passport = Official identity document given by our country to travel abroad · Visa = Permission document given by the country we want to visit!', 'మీకు తెలుసా! పాస్‌పోర్ట్ = విదేశాలకు వెళ్లే గుర్తింపు పత్రం · వీసా = వెళ్లే దేశం ఇచ్చే అనుమతి పత్రం!'),
          bi('Activity Table (p. 214): 1) Ramana — business — Australia · 2) Pranuthi — higher studies — UK · 3) Peter (Russia) — visit Taj Mahal — India · 4) Kishore — badminton tournament — China.', 'పట్టిక: రమణ (వ్యాపారం/ఆస్ట్రేలియా), ప్రణుతి (ఉన్నత విద్య/UK), పీటర్ (తాజ్‌మహల్/భారతదేశం), కిషోర్ (బ్యాడ్మింటన్/చైనా).'),
        ],
      },
    },
    {
      id: 'tb-l08-trade-tourism',
      label: bi('Trade & Tourism', 'వాణిజ్యం & పర్యాటకం'),
      emoji: '🚢',
      card: {
        type: 'listen-story',
        title: bi('Transport of Goods (Trade) & Tourism (Pages 214–215)', 'వస్తు రవాణా (వాణిజ్యం) & పర్యాటకం (పేజీలు 214–215)'),
        image: '/images/class5/evs/l08-cargo-ship.webp',
        imageAlt: 'Large cargo ship carrying colourful shipping containers across the sea',
        prompts: [
          bi('Export: Selling goods produced in India to other countries (e.g., mangoes, cotton clothes, spices, jewellery).', 'ఎగుమతి (Export): మన దేశం నుండి ఇతర దేశాలకు పంపే వస్తువులు (మామిడి, పత్తి బట్టలు, సుగంధ ద్రవ్యాలు, ఆభరణాలు).'),
          bi('Import: Buying goods we need from other countries (e.g., petrol, electronic goods, toys).', 'దిగుమతి (Import): ఇతర దేశాల నుండి కొనుగోలు చేసే వస్తువులు (పెట్రోల్, ఎలక్ట్రానిక్స్, బొమ్మలు).'),
          bi('3 Types of Tourism: Historical (Taj Mahal, Agra) · Religious (Tirupati) · Nature (Seshachalam Biosphere Reserve).', 'పర్యాటక రకాలు: చారిత్రక (తాజ్‌మహల్) · ఆధ్యాత్మిక (తిరుపతి) · ప్రకృతి (శేషాచలం).'),
        ],
      },
    },
    {
      id: 'tb-l08-ap-andaman',
      label: bi('AP & Andaman', 'AP & అండమాన్'),
      emoji: '🏝️',
      card: {
        type: 'listen-story',
        title: bi('AP Map & 1. Andaman and Nicobar Islands (Pages 216–217)', 'AP మ్యాప్ & 1. అండమాన్ నికోబార్ దీవులు (పేజీలు 216–217)'),
        image: '/images/class5/evs/l08-andaman-pics.webp',
        imageAlt: 'Scenic Andaman Island beach in the Bay of Bengal and children looking at the sea',
        prompts: [
          bi('Island: A piece of land surrounded by water on all sides. Andaman & Nicobar Islands lie in the Bay of Bengal!', 'దీవి: నాలుగు వైపులా నీటితో చుట్టుముట్టబడిన భూభాగం. అండమాన్ దీవులు బంగాళాఖాతంలో ఉన్నాయి!'),
          bi('Rare birds found only here: Andaman Wood Pigeon & Andaman Hornbill. Many freedom fighters were imprisoned in the Cellular Jail here!', 'అరుదైన పక్షులు: అండమాన్ వుడ్ పావురం & హార్న్‌బిల్. స్వాతంత్ర్య సమరయోధులను ఇక్కడి సెల్యులార్ జైలులో బంధించారు!'),
          bi('Think & Discuss: Why are islands like Andaman & Nicobar important for India? (Marine biodiversity, tourism, strategic coast safety!)', 'ఆలోచించండి: అండమాన్ దీవులు భారతదేశానికి ఎందుకు ముఖ్యమైనవి?'),
        ],
      },
    },
    {
      id: 'tb-l08-seven-sisters',
      label: bi('Seven Sisters & AP Map', 'ఏడు సోదరీ రాష్ట్రాలు'),
      emoji: '⛰️',
      card: {
        type: 'listen-story',
        title: bi('Andhra Pradesh Map & 2. The Seven Sister States (Pages 216–219)', 'AP మ్యాప్ & 2. ఈశాన్య ఏడు సోదరీ రాష్ట్రాలు (పేజీలు 216–219)'),
        image: '/images/class5/evs/l08-ap-map.webp',
        imageAlt: 'Map of Andhra Pradesh showing districts, airport and seaport icons',
        prompts: [
          bi('Seven Sister States (Eastern India): Assam (tea), Arunachal Pradesh (sunrise), Meghalaya (heavy rainfall), Manipur (floating lake), Mizoram & Nagaland (colourful festivals), Tripura (palaces & bamboo crafts) + brother state Sikkim!', 'ఏడు సోదరీ రాష్ట్రాలు: అస్సాం (తేయాకు), అరుణాచల్ ప్రదేశ్ (సూర్యోదయం), మేఘాలయ (భారీ వర్షం), మణిపూర్ (తేలే సరస్సు), మిజోరం-నాగాలాండ్ (పండుగలు), త్రిపుర (రాజభవనాలు/వెదురు) + సోదర రాష్ట్రం సిక్కిం!'),
          bi('Do You Know! Mawsynram (East Khasi Hills, Meghalaya) holds the Guinness World Record for the highest average annual rainfall on Earth!', 'మీకు తెలుసా! మేఘాలయలోని మాసిన్‌రామ్ ప్రపంచంలోనే అత్యధిక వర్షపాతం నమోదయ్యే ప్రదేశం (గిన్నిస్ రికార్డ్)!'),
          bi('AP International Airports (Q3): Visakhapatnam, Vijayawada, Tirupati!', 'AP అంతర్జాతీయ విమానాశ్రయాలు: విశాఖపట్నం, విజయవాడ, తిరుపతి!'),
        ],
      },
    },
    {
      id: 'tb-l08-sundarbans',
      label: bi('Sundarbans', 'సుందర్‌బన్స్'),
      emoji: '🐅',
      card: {
        type: 'listen-story',
        title: bi('3. Mangrove Forests — Sundarbans (Pages 218–221)', '3. మడ అడవులు — సుందర్‌బన్స్ (పేజీలు 218–221)'),
        image: '/images/class5/evs/l08-sundarbans.webp',
        imageAlt: 'Sundarbans mangrove forest with breathing roots, Royal Bengal Tiger, crocodiles and boat',
        prompts: [
          bi('Where rivers meet the sea, land turns muddy and salty — mangrove forests grow here!', 'నదులు సముద్రంలో కలిసే బురద, ఉప్పు నేలల్లో మడ అడవులు పెరుగుతాయి.'),
          bi('Sundarbans is the largest mangrove forest in the world! Special roots grow above the ground to breathe air.', 'సుందర్‌బన్స్ ప్రపంచంలోనే అతిపెద్ద మడ అడవి! గాలి పీల్చుకోవడానికి వేర్లు నేలపైన పెరుగుతాయి.'),
          bi('Home to the Royal Bengal Tiger, crocodiles and many species. Mangroves protect coastal areas from floods and storms!', 'రాయల్ బెంగాల్ పులి, మొసళ్లు ఇక్కడ ఉంటాయి. ఇవి తీర ప్రాంతాలను వరదలు, తుఫానుల నుండి రక్షిస్తాయి!'),
        ],
      },
    },
    {
      id: 'tb-l08-ghats',
      label: bi('Western Ghats', 'పశ్చిమ కనుమలు'),
      emoji: '🌿',
      card: {
        type: 'listen-story',
        title: bi('4. Western Ghats — Biodiversity & Rivers (Pages 220–223)', '4. పశ్చిమ కనుమలు — జీవవైవిధ్యం & నదులు (పేజీలు 220–223)'),
        image: '/images/class5/evs/l08-western-ghats.webp',
        imageAlt: 'Map of the Western Ghats along the Arabian Sea with biodiversity, rivers, agriculture, climate and tourism icons',
        prompts: [
          bi('High mountain range running along the Arabian Sea on the western side of India!', 'భారతదేశ పశ్చిమ తీరంలో అరేబియా సముద్రం వెంబడి ఉన్న ఎత్తైన పర్వత శ్రేణి పశ్చిమ కనుమలు.'),
          bi('Important rivers flowing through Andhra Pradesh — the Godavari and the Krishna — originate in the Western Ghats!', 'మన రాష్ట్రంలో ప్రవహించే గోదావరి, కృష్ణా నదులు పశ్చిమ కనుమల్లోనే పుట్టాయి!'),
          bi('Rich in dense forests, rare animals, medicinal plants, agriculture & tribal livelihoods.', 'దట్టమైన అడవులు, ఔషధ మొక్కలు, జంతువులు మరియు గిరిజన జీవనానికి ఇవి ఆధారం.'),
        ],
      },
    },
    {
      id: 'tb-l08-wonders',
      label: bi('7 Wonders', '7 వింతలు'),
      emoji: '🏛️',
      card: {
        type: 'listen-story',
        title: bi('The Seven Wonders of the World (Pages 222–225)', 'ప్రపంచంలోని ఏడు వింతలు (పేజీలు 222–225)'),
        image: '/images/class5/evs/l08-seven-wonders.webp',
        imageAlt: 'Collage of the seven wonders: Great Wall of China, Petra, Christ the Redeemer, Chichen Itza, Colosseum, Taj Mahal and Machu Picchu',
        prompts: [
          bi('1) Great Wall of China (China) · 2) Petra (Jordan) · 3) Christ the Redeemer (Brazil) · 4) Chichen Itza (Mexico).', '1) గ్రేట్ వాల్ ఆఫ్ చైనా · 2) పెట్రా (జోర్డాన్) · 3) క్రైస్ట్ ది రిడీమర్ (బ్రెజిల్) · 4) చిచెన్ ఇట్జా (మెక్సికో).'),
          bi('5) Colosseum (Italy) · 6) Taj Mahal (India!) · 7) Machu Picchu (Peru).', '5) కొలోస్సియం (ఇటలీ) · 6) తాజ్‌మహల్ (భారతదేశం!) · 7) మాచు పిచ్చు (పెరూ).'),
          bi('It is our responsibility to protect these amazing ancient monuments for the future!', 'ఈ పురాతన అద్భుత కట్టడాలను కాపాడటం మనందరి బాధ్యత!'),
        ],
      },
    },
    {
      id: 'tb-l08-global',
      label: bi('Global Village', 'ప్రపంచ గ్రామం'),
      emoji: '🌍',
      card: {
        type: 'listen-story',
        title: bi('Global Village & Key Words (Pages 224–227)', 'ప్రపంచ గ్రామం & కీలక పదాలు (పేజీలు 224–227)'),
        image: '/images/class5/evs/l08-global-village.webp',
        imageAlt: 'Two children connected across the globe using mobile phones, ships and aeroplane',
        prompts: [
          bi('Modern transport (aeroplanes, ships, trains) + communication (mobile phones, internet) make the huge world feel like one small Global Village!', 'ఆధునిక రవాణా, మొబైల్ ఫోన్లు, ఇంటర్నెట్ వల్ల పెద్ద ప్రపంచం ఒక చిన్న ప్రపంచ గ్రామంగా మారింది!'),
          bi('Any event happening in one part of the world becomes known everywhere within moments!', 'ప్రపంచంలో ఎక్కడ ఏది జరిగినా క్షణాల్లో అందరికీ తెలిసిపోతుంది.'),
          bi('Key Words: International transport, trade, tourism, transport of goods, communication, languages, seven wonders, monuments, mangrove forests, western ghats.', 'కీలక పదాలు: అంతర్జాతీయ రవాణా, వాణిజ్యం, పర్యాటకం, సమాచారం, 7 వింతలు, మడ అడవులు, పశ్చిమ కనుమలు.'),
        ],
      },
    },
    {
      id: 'tb-l08-iyl',
      label: bi('Improve Learning', 'అభ్యాసాన్ని మెరుగుపరచు'),
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: bi('Improve Your Learning — All 20 Questions (Pages 226–229)', 'అభ్యాసాన్ని మెరుగుపరచుకోండి — 20 ప్రశ్నలు (పేజీలు 226–229)'),
        subtitle: bi('Check key answers & transport fill-ins', 'ముఖ్య సమాధానాలు & రవాణా ఖాళీలు'),
        items: [
          {
            kind: 'reveal-answer',
            id: 'l08-q1-5',
            number: 1,
            prompt: bi('1) Transport? · 2) Intl transport? · 3) AP international airports? · 4) Largest mangrove forest? · 5) Two Seven Sisters states?', '1) రవాణా? · 2) అంతర్జాతీయ రవాణా? · 3) AP అంతర్జాతీయ విమానాశ్రయాలు? · 4) అతిపెద్ద మడ అడవి? · 5) 2 ఏడు సోదరీ రాష్ట్రాలు?'),
            answer: bi('3) Visakhapatnam, Vijayawada, Tirupati · 4) Sundarbans · 5) E.g., Assam & Meghalaya (also Arunachal Pradesh, Manipur, Mizoram, Nagaland, Tripura).', '3) విశాఖపట్నం, విజయవాడ, తిరుపతి · 4) సుందర్‌బన్స్ · 5) అస్సాం, మేఘాలయ.'),
          },
          {
            kind: 'reveal-answer',
            id: 'l08-q11-14',
            number: 2,
            prompt: bi('11) India to another country? · 12) To Andaman? · 13) Fast fruits to another state? · 14) Sending goods abroad / Going to school / Faraway city?', '11) విదేశాలకు? · 12) అండమాన్? · 13) పండ్లు త్వరగా? · 14) రవాణా రకం చెప్పండి.'),
            answer: bi('11) Air / Ship (Air fastest!) · 12) Ship or Aeroplane · 13) Air transport (or refrigerated truck/train) · 14) Cargo ship or aeroplane / Bicycle or bus / Train or aeroplane.', '11) వాయు/జల · 12) ఓడ/విమానం · 13) వాయు రవాణా · 14) కార్గో ఓడ/విమానం · సైకిల్/బస్సు · రైలు/విమానం.'),
          },
          {
            kind: 'reveal-answer',
            id: 'l08-q15-20',
            number: 3,
            prompt: bi('15) Air vs Water transport (2 diffs). · 16–20) Mangroves protecting coasts, Western Ghats livelihood, protecting Sundarbans, favourite tourist place, bringing countries closer.', '15) వాయు vs జల రవాణా · 16–20) మడ అడవులు, పశ్చిమ కనుమలు, ఇష్టమైన పర్యాటక స్థలం.'),
            answer: bi('Air: fastest, costlier, best for passengers & urgent goods. Water: slower, cheaper, carries huge heavy cargo across oceans!', 'వాయు: అత్యంత వేగవంతం, ఖర్చు ఎక్కువ. జల: నెమ్మదిగా, తక్కువ ఖర్చు, భారీ సరుకులకు ఉత్తమం!'),
          },
        ],
      },
    },
  ],
};
