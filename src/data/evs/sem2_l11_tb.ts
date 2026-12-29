import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const evsC5L11Tb: TextbookLesson = {
  id: 'evs-c5-l11',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 11',
  title: bi('Earth to Space', 'అవని నుండి అంతరిక్షానికి'),
  subtitle: bi(
    'Shape of Earth · Globe · Latitudes & Longitudes · DIGIPIN · Time Zones · Rotation & Revolution · Solar System · Satellites · Chandrayaan',
    'భూమి ఆకారం · గ్లోబ్ · అక్షాంశాలు & రేఖాంశాలు · DIGIPIN · భ్రమణం & పరిభ్రమణం · సౌర కుటుంబం · ఉపగ్రహాలు · చంద్రయాన్',
  ),
  pages: '278–301',
  focusBadge: 'CG-2 · CG-5 · CG-7',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-l11-dream',
      label: bi('Chintu’s Dream', 'చింటు కల'),
      emoji: '🌙',
      card: {
        type: 'listen-story',
        title: bi('Lesson 11: Earth to Space — Chintu’s Dream (Pages 278–279)', 'పాఠం 11: అవని నుండి అంతరిక్షానికి — చింటు కల (పేజీలు 278–279)'),
        image: '/images/class5/evs/l11-chintu-dream.webp',
        imageAlt: 'Chintu sleeping and dreaming of the Moon and a small child standing on a round Earth',
        prompts: [
          bi('Chintu asks the Moon in his dream: "Our teacher says Earth is round, but it looks flat to me!" Moon smiles: "Just like me and the Sun, Earth is round — you see only a small part of it!"', 'చింటు కలలో చంద్రుడు చెప్పాడు: "భూమి గుండ్రంగానే ఉంటుంది — నువ్వు దానిలో చిన్న భాగం మాత్రమే చూస్తున్నావు!"'),
          bi('Learning Outcomes: Shape of Earth (CG-7) · Latitudes & Longitudes (CG-5) · Rotation & Revolution (CG-7) · Solar System (CG-7) · Artificial Satellites (CG-2).', 'అభ్యసన ఫలితాలు: భూమి ఆకారం, అక్షాంశ-రేఖాంశాలు, భ్రమణం-పరిభ్రమణం, సౌర కుటుంబం, కృత్రిమ ఉపగ్రహాలు.'),
        ],
      },
    },
    {
      id: 'tb-l11-earth-globe',
      label: bi('Earth & Globe', 'భూమి & గ్లోబ్'),
      emoji: '🌍',
      card: {
        type: 'listen-story',
        title: bi('Shape of the Earth, Rakesh Sharma & Globe (Pages 280–281)', 'భూమి ఆకారం, రాకేష్ శర్మ & గ్లోబ్ (పేజీలు 280–281)'),
        image: '/images/class5/evs/l11-earth-globe.webp',
        imageAlt: 'Satellite image of blue Earth, Indian astronaut Rakesh Sharma and a classroom globe',
        prompts: [
          bi('Ferdinand Magellan sailed for years and returned to his starting point — proving Earth is round! Satellite photos confirm it.', 'ఫెర్డినాండ్ మాగెల్లాన్ సముద్ర యాత్ర ద్వారా భూమి గుండ్రంగా ఉందని నిరూపించాడు.'),
          bi('Do You Know! Earth looks blue from space because of water! Wing Commander Rakesh Sharma (1984) was the 1st Indian astronaut to see Earth from space. He replied to PM Indira Gandhi: "Saare Jahaan Se Achha!"', 'మీకు తెలుసా! రాకేష్ శర్మ (1984) అంతరిక్షంలోకి వెళ్లిన మొదటి భారతీయుడు: "సారే జహాఁ సే అచ్ఛా!"'),
          bi('Activity (Pot & shell): A tiny piece of a round pot looks flat — just like Earth! Globe = round model of Earth (¾ water = oceans & seas; ¼ land = 7 continents).', 'గ్లోబ్ = భూమి యొక్క నమూనా! ¾ నీరు (మహాసముద్రాలు), ¼ భూమి (7 ఖండాలు).'),
        ],
      },
    },
    {
      id: 'tb-l11-latlong',
      label: bi('Latitudes & Longitudes', 'అక్షాంశాలు & రేఖాంశాలు'),
      emoji: '🌐',
      card: {
        type: 'listen-story',
        title: bi('Latitudes, Longitudes & Hemispheres (Pages 282–283)', 'అక్షాంశాలు, రేఖాంశాలు & అర్ధగోళాలు (పేజీలు 282–283)'),
        image: '/images/class5/evs/l11-lat-long.webp',
        imageAlt: 'Globe diagrams showing Equator, Northern and Southern Hemispheres, Prime Meridian and Eastern and Western Hemispheres',
        prompts: [
          bi('Latitudes = horizontal imaginary lines · Longitudes = vertical imaginary lines. Together they help us find the exact location of any place on Earth!', 'అక్షాంశాలు = అడ్డు ఊహా రేఖలు · రేఖాంశాలు = నిలువు ఊహా రేఖలు. ఇవి ఏ ప్రదేశానికైనా ఖచ్చితమైన స్థానాన్ని చూపుతాయి!'),
          bi('Equator divides Earth into Northern Hemisphere (where India lies!) and Southern Hemisphere.', 'భూమధ్యరేఖ భూమిని ఉత్తర (భారతదేశం ఇక్కడ ఉంది!) & దక్షిణ అర్ధగోళాలుగా విభజిస్తుంది.'),
          bi('Greenwich Meridian (Prime Meridian) divides Earth into Eastern Hemisphere and Western Hemisphere.', 'గ్రీనిచ్ రేఖ (ప్రైమ్ మెరిడియన్) తూర్పు & పశ్చిమ అర్ధగోళాలుగా విభజిస్తుంది.'),
        ],
      },
    },
    {
      id: 'tb-l11-digipin',
      label: bi('DIGIPIN', 'డిజిపిన్ (DIGIPIN)'),
      emoji: '📍',
      card: {
        type: 'listen-story',
        title: bi('Do You Know! DIGIPIN Digital Address (Pages 284–285)', 'మీకు తెలుసా! DIGIPIN డిజిటల్ చిరునామా (పేజీలు 284–285)'),
        image: '/images/class5/evs/l11-digipin.webp',
        imageAlt: 'Find DIGIPIN location pin logo',
        prompts: [
          bi('DIGIPIN is a 10-character alphanumeric digital address for every place in India — like a name tag for your home or school!', 'DIGIPIN అనేది భారతదేశంలోని ప్రతి స్థలానికి 10 అక్షరాల డిజిటల్ చిరునామా!'),
          bi('It helps postmen, ambulances & delivery teams find your exact location quickly in villages and cities!', 'ఇది పోస్ట్‌మ్యాన్, అంబులెన్స్, డెలివరీ వాళ్లకు మీ ఇల్లు/బడిని త్వరగా చేరుకోవడానికి సహాయపడుతుంది!'),
        ],
      },
    },
    {
      id: 'tb-l11-clocks',
      label: bi('World Time Zones', 'ప్రపంచ సమయాలు'),
      emoji: '🕒',
      card: {
        type: 'listen-story',
        title: bi('Day & Night Across the World — 4 City Clocks (Pages 284–287)', 'ప్రపంచ వ్యాప్తంగా సమయం తేడాలు — 4 నగరాల గడియారాలు (పేజీలు 284–287)'),
        image: '/images/class5/evs/l11-world-clocks.webp',
        imageAlt: 'Four clocks showing India 10:00 AM, Tokyo 1:30 PM, London 4:30 AM and San Francisco 8:30 PM',
        prompts: [
          bi('Chintu in India calls his Aunt in America at 10:00 AM Sunday — Aunt is sitting in moonlight! Why? Because Earth keeps rotating!', 'చింటు భారతదేశంలో ఉదయం 10 గంటలకు ఫోన్ చేస్తే అమెరికాలో రాత్రి వెన్నెల! ఎందుకంటే భూమి తిరుగుతూనే ఉంటుంది!'),
          bi('Table (p. 286): India (Puttaparthi) = 10:00 AM · Japan (Tokyo) = 1:30 PM · England (London) = 4:30 AM · America (San Francisco) = 8:30 PM.', 'పట్టిక: భారతదేశం (పుట్టపర్తి) 10:00 AM · టోక్యో 1:30 PM · లండన్ 4:30 AM · శాన్ ఫ్రాన్సిస్కో 8:30 PM.'),
        ],
      },
    },
    {
      id: 'tb-l11-rotation',
      label: bi('Rotation & Revolution', 'భ్రమణం & పరిభ్రమణం'),
      emoji: '🔄',
      card: {
        type: 'listen-story',
        title: bi('Rotation (Day/Night) & Revolution (Seasons) (Pages 286–289)', 'భ్రమణం (పగలు-రాత్రి) & పరిభ్రమణం (ఋతువులు) (పేజీలు 286–289)'),
        image: '/images/class5/evs/l11-rotation-rev.webp',
        imageAlt: 'Spinning top compared with Earth rotation on axis and Earth revolution around the Sun',
        prompts: [
          bi('Rotation: Like a spinning top, Earth spins on its tilted imaginary axis once every 24 hours → causes DAY and NIGHT!', 'భ్రమణం: బొంగరంలా భూమి తన అక్షం చుట్టూ 24 గంటల్లో ఒకసారి తిరగడం వల్ల పగలు, రాత్రి ఏర్పడతాయి!'),
          bi('Revolution: While spinning, Earth moves around the Sun in 365 ¼ days → causes SEASONS!', 'పరిభ్రమణం: భూమి సూర్యుని చుట్టూ 365 ¼ రోజుల్లో ఒకసారి తిరగడం వల్ల ఋతువులు ఏర్పడతాయి!'),
          bi('Leap Year connection: Those four extra ¼ days add up to 1 full extra day every 4 years → February 29 (366 days)!', 'లీపు సంవత్సరం: 4 ఏళ్లకు ¼ × 4 = 1 రోజు ఫిబ్రవరికి కలుపుతాం → 366 రోజులు!'),
        ],
      },
    },
    {
      id: 'tb-l11-demo',
      label: bi('Torch & Globe Demo', 'టార్చ్ & గ్లోబ్ ప్రయోగం'),
      emoji: '🔦',
      card: {
        type: 'listen-story',
        title: bi('Role-Play, Torch–Globe Day/Night Demo & Telescope (Pages 288–289)', 'పాత్రపోషణ, టార్చ్–గ్లోబ్ ప్రయోగం & టెలిస్కోప్ (పేజీలు 288–289)'),
        image: '/images/class5/evs/l11-daynight-demo.webp',
        imageAlt: 'Teacher shining a torch on a spinning globe while students observe day and night',
        prompts: [
          bi('Role-Play: One student = Sun (stands still), another = Earth (spins & says "Day" facing Sun, "Night" facing away while walking around Sun)!', 'పాత్రపోషణ: ఒక విద్యార్థి సూర్యుడు, మరొకరు భూమిలా తిరుగుతూ పగలు/రాత్రి చూపుతారు!'),
          bi('Demo: Shine a torch on a globe. Lit side = Day, dark side = Night. Slowly rotate the globe to watch parts move into light! Use an astronomical telescope to observe stars & planets.', 'ప్రయోగం: గ్లోబ్‌పై టార్చ్ వేసి నెమ్మదిగా తిప్పితే పగలు-రాత్రి మారతాయి. నక్షత్రాలను టెలిస్కోప్‌తో చూడవచ్చు.'),
        ],
      },
    },
    {
      id: 'tb-l11-solar',
      label: bi('Solar System', 'సౌర కుటుంబం'),
      emoji: '🪐',
      card: {
        type: 'listen-story',
        title: bi('The Solar System — Sun & 8 Planets (Pages 290–291)', 'సౌర కుటుంబం — సూర్యుడు & 8 గ్రహాలు (పేజీలు 290–291)'),
        image: '/images/class5/evs/l11-solar-system.webp',
        imageAlt: 'The Sun and eight planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune',
        prompts: [
          bi('Solar System: The Sun, 8 planets revolving around it, their satellites, asteroids & comets!', 'సూర్యుడు, 8 గ్రహాలు, ఉపగ్రహాలు, తోకచుక్కలు అన్నీ కలిసి సౌర కుటుంబం.'),
          bi('8 Planets in order: 1. Mercury (nearest!) · 2. Venus · 3. Earth (3rd!) · 4. Mars · 5. Jupiter · 6. Saturn · 7. Uranus · 8. Neptune (farthest!).', '8 గ్రహాలు: బుధుడు (సమీపం), శుక్రుడు, భూమి (3వది), కుజుడు, బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్ (దూరం).'),
          bi('Activity (p. 290): Sun gives us heat & light! Position of Earth = 3rd from Sun. Nearest = Mercury. Farthest = Neptune.', 'సూర్యుడు వేడి, వెలుతురు ఇస్తాడు!'),
        ],
      },
    },
    {
      id: 'tb-l11-stars',
      label: bi('Constellations', 'నక్షత్ర రాశులు'),
      emoji: '✨',
      card: {
        type: 'listen-story',
        title: bi('Constellation — Ursa Major (Great Bear) (Pages 290–291)', 'నక్షత్ర రాశి — సప్తర్షి మండలం (గ్రేట్ బేర్) (పేజీలు 290–291)'),
        image: '/images/class5/evs/l11-constellation.webp',
        imageAlt: 'Night sky showing the Ursa Major constellation stars connected by lines',
        prompts: [
          bi('Do You Know! A group of stars that appears to form a pattern or shape is called a Constellation!', 'మీకు తెలుసా! ఆకారాన్ని ఏర్పరిచే నక్షత్రాల సమూహాన్ని నక్షత్ర రాశి (Constellation) అంటారు!'),
          bi('Example: Ursa Major (Great Bear / సప్తర్షి మండలం).', 'ఉదాహరణ: గ్రేట్ బేర్ (Ursa Major / సప్తర్షి మండలం).'),
        ],
      },
    },
    {
      id: 'tb-l11-satellites',
      label: bi('Satellites & ISRO', 'ఉపగ్రహాలు & ISRO'),
      emoji: '🛰️',
      card: {
        type: 'listen-story',
        title: bi('Natural & Artificial Satellites — ISRO Record (Pages 292–293)', 'సహజ & కృత్రిమ ఉపగ్రహాలు — ISRO రికార్డు (పేజీలు 292–293)'),
        image: '/images/class5/evs/l11-satellites.webp',
        imageAlt: 'Moon orbiting Earth as a natural satellite beside an artificial satellite orbiting Earth',
        prompts: [
          bi('1. Natural Satellite: The Moon revolves around Earth in 27 days!', '1. సహజ ఉపగ్రహం: చంద్రుడు భూమి చుట్టూ 27 రోజుల్లో తిరుగుతాడు!'),
          bi('2. Artificial Satellites: Man-made objects launched by rockets. Aryabhatta (1975) was India’s 1st satellite!', '2. కృత్రిమ ఉపగ్రహాలు: మానవులు తయారు చేసినవి. ఆర్యభట్ట (1975) భారతదేశ మొదటి ఉపగ్రహం!'),
          bi('Indian Satellites Table: INSAT (TV & weather) · EDUSAT (Education) · IRNSS (Navigation) · GSAT-7 (Indian Navy communication) · EMISAT (Defence).', 'భారత ఉపగ్రహాలు: INSAT (TV/వాతావరణం) · EDUSAT (విద్య) · IRNSS (నావిగేషన్) · GSAT-7 (నౌకాదళం) · EMISAT (రక్షణ).'),
          bi('Do You Know! ISRO set a world record launching 104 satellites in a single mission in 2017 (and over 400 foreign satellites)!', 'మీకు తెలుసా! ISRO 2017 లో ఒకేసారి 104 ఉపగ్రహాలను ప్రయోగించి ప్రపంచ రికార్డ్ సృష్టించింది!'),
        ],
      },
    },
    {
      id: 'tb-l11-chandrayaan',
      label: bi('Chandrayaan 1–3', 'చంద్రయాన్ 1–3'),
      emoji: '🚀',
      card: {
        type: 'listen-story',
        title: bi('Mission Chandrayaan — 1, 2 & 3 (Pages 292–295)', 'మిషన్ చంద్రయాన్ — 1, 2 & 3 (పేజీలు 292–295)'),
        image: '/images/class5/evs/l11-chandrayaan.webp',
        imageAlt: 'GSLV Mark III rocket, Lunar Orbiter, Vikram lander and Pragyan rover',
        prompts: [
          bi('Chandrayaan-1 (22 Oct 2008): India’s 1st lunar mission from SDSC Sriharikota, Tirupati dist., Andhra Pradesh!', 'చంద్రయాన్-1 (22 అక్టోబర్ 2008): శ్రీహరికోట (తిరుపతి జిల్లా, AP) నుండి ప్రయోగం!'),
          bi('Chandrayaan-2 (22 Jul 2019): Orbiter + Vikram lander + Pragyan rover (launched by GSLV Mk III-M1).', 'చంద్రయాన్-2 (22 జూలై 2019): ఆర్బిటర్ + విక్రమ్ ల్యాండర్ + ప్రజ్ఞాన్ రోవర్.'),
          bi('Chandrayaan-3 (launched 14 Jul 2023 → landed 23 Aug 2023!): Soft landing on the Moon’s SOUTH POLE — India became the 1st nation on Earth to do it!', 'చంద్రయాన్-3 (ప్రయోగం: 14 జూలై 2023 → ల్యాండింగ్: 23 ఆగస్టు 2023): చంద్రుని దక్షిణ ధ్రువంపై దిగిన మొదటి దేశం భారతదేశం!'),
        ],
      },
    },
    {
      id: 'tb-l11-heroes',
      label: bi('Sunita & Kalam', 'సునీత & కలాం'),
      emoji: '👨‍🚀',
      card: {
        type: 'listen-story',
        title: bi('Sunita Williams & Dr. APJ Abdul Kalam (Pages 294–297)', 'సునీతా విలియమ్స్ & డా. APJ అబ్దుల్ కలాం (పేజీలు 294–297)'),
        image: '/images/class5/evs/l11-sunita-kalam.webp',
        imageAlt: 'Portraits of astronaut Sunita Williams and scientist Dr APJ Abdul Kalam',
        prompts: [
          bi('Sunita Williams: Astronaut of Indian origin who conducted experiments on the International Space Station (ISS) & performed spacewalks!', 'సునీతా విలియమ్స్: ISS లో ప్రయోగాలు చేసి స్పేస్‌వాక్ చేసిన భారత సంతతి వ్యోమగామి!'),
          bi('Dr. APJ Abdul Kalam ("Missile Man of India"): Project Director for India’s 1st Satellite Launch Vehicle (SLV-III, 1980). Led Agni, Prithvi, Akash, Trishul & Nag missiles!', 'డా. APJ అబ్దుల్ కలాం ("మిస్సైల్ మ్యాన్"): SLV-III (1980), అగ్ని, పృథ్వీ, ఆకాశ్, త్రిశూల్, నాగ్ క్షిపణులు!'),
          bi('Key Words: Earth, globe, axis, latitude, longitude, equator, prime meridian, rotation, revolution, solar system, celestial bodies, planets, satellites, space.', 'కీలక పదాలు: భూమి, గ్లోబ్, అక్షం, అక్షాంశం, రేఖాంశం, భూమధ్యరేఖ, భ్రమణం, పరిభ్రమణం, సౌర కుటుంబం, ఉపగ్రహం.'),
        ],
      },
    },
    {
      id: 'tb-l11-iyl',
      label: bi('Improve Learning', 'అభ్యాసాన్ని మెరుగుపరచు'),
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: bi('Improve Your Learning — All 18 Questions (Pages 298–299)', 'అభ్యాసాన్ని మెరుగుపరచుకోండి — 18 ప్రశ్నలు (పేజీలు 298–299)'),
        subtitle: bi('All 5 MCQs, Tokyo time check & space science Q&A', '5 బహుళ ఎంపికలు & ముఖ్య సమాధానాలు'),
        items: [
          {
            kind: 'reveal-answer',
            id: 'l11-mcqs',
            number: 1,
            prompt: bi('MCQs: 1) Model of Earth? · 2) Revolution causes? · 3) Day & night caused by? · 4) Different timings in India & America? · 5) Bodies orbiting Sun?', '1) భూమి నమూనా? · 2) పరిభ్రమణం వల్ల? · 3) పగలు-రాత్రి? · 4) సమయం తేడాలు? · 5) సూర్యుని చుట్టూ తిరిగేవి?'),
            answer: bi('1) B) Globe · 2) B) Seasons · 3) B) Rotation · 4) C) Rotation · 5) B) Planets!', '1) B) గ్లోబ్ · 2) B) ఋతువులు · 3) B) భ్రమణం · 4) C) భ్రమణం · 5) B) గ్రహాలు!'),
          },
          {
            kind: 'reveal-answer',
            id: 'l11-short',
            number: 2,
            prompt: bi('7) 8 planets? · 10) India & America hemispheres? · 11) If Earth stopped rotating? · 12) Lunch 1:30 PM Tokyo → Puttaparthi?', '7) 8 గ్రహాలు? · 10) అర్ధగోళాలు? · 11) భ్రమణం ఆగిపోతే? · 12) టోక్యో 1:30 PM → పుట్టపర్తి?'),
            answer: bi('7) Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune · 10) India: Northern & Eastern · America: Northern & Western · 11) One half always day (hot), other half always night (freezing)! · 12) 10:00 AM — morning classes at school!', '10) భారతదేశం: ఉత్తర-తూర్పు · అమెరికా: ఉత్తర-పశ్చిమ · 12) ఉదయం 10:00 AM — పాఠశాల సమయం!'),
          },
        ],
      },
    },
  ],
};
