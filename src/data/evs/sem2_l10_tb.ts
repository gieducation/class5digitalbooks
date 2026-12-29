import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const evsC5L10Tb: TextbookLesson = {
  id: 'evs-c5-l10',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 10',
  title: bi('History of the Indian Freedom Movement', 'భారత స్వాతంత్ర్యోద్యమ చరిత్ర'),
  subtitle: bi(
    '1857 Revolt · Lal-Bal-Pal · Revolutionaries · Telugu & Women Fighters · Gandhi · Post-Independence · Flag & Symbols · Timeline',
    '1857 తిరుగుబాటు · లాల్-బాల్-పాల్ · విప్లవకారులు · తెలుగు & మహిళా సమరయోధులు · గాంధీజీ · జెండా & చిహ్నాలు · కాలక్రమం',
  ),
  pages: '258–277',
  focusBadge: 'CG-1 · CG-2 · CG-4',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-l10-opener',
      label: bi('Grandpa & 1498', 'తాతయ్య & 1498'),
      emoji: '🗺️',
      card: {
        type: 'listen-story',
        title: bi('Lesson 10: Freedom Movement Opener & Foreign Traders (Pages 258–261)', 'పాఠం 10: స్వాతంత్ర్యోద్యమం పరిచయం (పేజీలు 258–261)'),
        image: '/images/class5/evs/l10-opener.webp',
        imageAlt: 'Grandpa Krishna Murthy showing a map to Sashank and Susmitha',
        prompts: [
          bi('Grandpa Krishna Murthy wakes Sashank & Susmitha on August 15th to remember the brave freedom fighters!', 'కృష్ణమూర్తి తాతయ్య శశాంక్, సుస్మితలకు ఆగస్టు 15 ప్రాముఖ్యతను చెప్పారు.'),
          bi('Attracted by India’s wealth, invaders came over land. Vasco da Gama discovered the sea route in 1498! Later Portuguese, Dutch, French & British came for trade.', 'భారత సంపదకు ఆకర్షితులై విదేశీయులు వచ్చారు. 1498లో వాస్కోడగామా సముద్ర మార్గాన్ని కనుగొన్నాడు.'),
          bi('Do You Know! The British used the "Divide and Rule" policy to weaken us and establish their rule.', 'మీకు తెలుసా! బ్రిటిష్ వారు "విభజించు-పాలించు" విధానాన్ని పాటించారు.'),
        ],
      },
    },
    {
      id: 'tb-l10-1857',
      label: bi('1857 & Jhansi', '1857 & ఝాన్సీ'),
      emoji: '⚔️',
      card: {
        type: 'listen-story',
        title: bi('1857 First War of Independence & Rani Lakshmibai (Pages 260–261)', '1857 ప్రథమ స్వాతంత్ర్య సంగ్రామం & రాణి లక్ష్మీబాయి (పేజీలు 260–261)'),
        image: '/images/class5/evs/l10-jhansi.webp',
        imageAlt: 'Rani Lakshmibai of Jhansi riding on horseback with sword and child tied to her back',
        prompts: [
          bi('In 1857, Mangal Pandey (a brave sepoy at Barrackpore) rebelled against the British over cartridges greased with animal fat — sparking the First War of Independence!', '1857లో బారక్‌పూర్‌లో మంగళ్ పాండే తిరుగుబాటుతో ప్రథమ స్వాతంత్ర్య సంగ్రామం మొదలైంది!'),
          bi('Rani Lakshmibai of Jhansi tied her son to her back and fought like a lion: "I will not give up my Jhansi!" Tantia Tope, Nana Sahib & Begum Hazrat Mahal also fought bravely.', 'ఝాన్సీ లక్ష్మీబాయి తన బిడ్డను వీపుకు కట్టుకుని ధైర్యంగా పోరాడారు. తాంతియా తోపే, నానా సాహిబ్, బేగం హజ్రత్ మహల్ పాల్గొన్నారు.'),
        ],
      },
    },
    {
      id: 'tb-l10-lalbalpal',
      label: bi('Lal-Bal-Pal', 'లాల్-బాల్-పాల్'),
      emoji: '📣',
      card: {
        type: 'listen-story',
        title: bi('Lal – Bal – Pal & Home Rule Movement (Pages 260–261)', 'లాల్ – బాల్ – పాల్ (పేజీలు 260–261)'),
        image: '/images/class5/evs/l10-lal-bal-pal.webp',
        imageAlt: 'Portraits of Lala Lajpat Rai, Bal Gangadhar Tilak and Bipin Chandra Pal',
        prompts: [
          bi('Lala Lajpat Rai · Bal Gangadhar Tilak · Bipin Chandra Pal awakened youth across India!', 'లాలా లజపత్ రాయ్ · బాలగంగాధర్ తిలక్ · బిపిన్ చంద్ర పాల్ యువతను మేల్కొలిపారు!'),
          bi('Bal Gangadhar Tilak roared: "Swaraj is my birthright, and I shall have it!" (Home Rule Movement, 1916).', 'తిలక్ నినాదం: "స్వరాజ్యం నా జన్మహక్కు, దానిని నేను సాధించి తీరుతాను!"'),
        ],
      },
    },
    {
      id: 'tb-l10-rev',
      label: bi('Revolutionaries', 'విప్లవకారులు'),
      emoji: '✊',
      card: {
        type: 'listen-story',
        title: bi('Azad, Bhagat Singh & Subhash Chandra Bose (Pages 262–263)', 'ఆజాద్, భగత్ సింగ్ & సుభాష్ చంద్ర బోస్ (పేజీలు 262–263)'),
        image: '/images/class5/evs/l10-revolutionaries.webp',
        imageAlt: 'Portraits of Chandra Shekhar Azad, Bhagat Singh and Subhash Chandra Bose',
        prompts: [
          bi('Chandra Shekhar Azad & Bhagat Singh bravely sacrificed their lives for India’s independence!', 'చంద్రశేఖర్ ఆజాద్, భగత్ సింగ్ దేశం కోసం ప్రాణాలను త్యాగం చేశారు!'),
          bi('Subhash Chandra Bose ("Netaji") formed the Indian National Army (Azad Hind Fauj, 1943) and gave the slogans "Jai Hind!" and "Give me blood, and I will give you freedom!"', 'నేతాజీ సుభాష్ చంద్ర బోస్ ఆజాద్ హింద్ ఫౌజ్ (INA) స్థాపించారు: "జై హింద్!" మరియు "నాకు రక్తం ఇవ్వండి — నేను మీకు స్వాతంత్ర్యం ఇస్తాను!"'),
        ],
      },
    },
    {
      id: 'tb-l10-telugu',
      label: bi('Telugu Fighters', 'తెలుగు యోధులు'),
      emoji: '🌟',
      card: {
        type: 'listen-story',
        title: bi('Telugu Freedom Fighters (Pages 262–265)', 'తెలుగు స్వాతంత్ర్య సమరయోధులు (పేజీలు 262–265)'),
        image: '/images/class5/evs/l10-telugu-fighters.webp',
        imageAlt: 'Portraits of Gadicherla Harisarvottama Rao, Konda Venkatappayya, Duggirala Gopala Krishnayya, Alluri Sitarama Raju and Tanguturi Prakasam Pantulu',
        prompts: [
          bi('Gadicherla Harisarvottama Rao led the Vande Mataram movement · Konda Venkatappayya ("Desabhakta") worked peacefully for freedom.', 'గాడిచర్ల హరిసర్వోత్తమ రావు (వందేమాతరం) · కొండా వెంకటప్పయ్య ("దేశభక్త").'),
          bi('Duggirala Gopala Krishnayya led the Chirala-Perala Movement (1921) against unfair taxes.', 'దుగ్గిరాల గోపాలకృష్ణయ్య చీరాల-పేరాల ఉద్యమాన్ని నడిపించారు.'),
          bi('Alluri Sitarama Raju ("Manyam Veerudu") led the Rampa Rebellion (1922) with tribal people in the Eastern Ghats!', 'అల్లూరి సీతారామరాజు ("మన్యం వీరుడు") 1922 రంపా తిరుగుబాటుకు నాయకత్వం వహించారు!'),
          bi('Tanguturi Prakasam Pantulu ("Andhra Kesari" — Lion of Andhra) bared his chest before British guns: "If you have the courage, shoot me!"', 'టంగుటూరి ప్రకాశం పంతులు ("ఆంధ్ర కేసరి") బ్రిటిష్ తుపాకులకు ఎదురు నిలిచారు!'),
        ],
      },
    },
    {
      id: 'tb-l10-women',
      label: bi('Women Fighters', 'మహిళా యోధులు'),
      emoji: '👩‍🎓',
      card: {
        type: 'listen-story',
        title: bi('Women in the Freedom Movement (Pages 264–267)', 'స్వాతంత్ర్యోద్యమంలో మహిళలు (పేజీలు 264–267)'),
        image: '/images/class5/evs/l10-women-fighters.webp',
        imageAlt: 'Portraits of Duvvuri Subbamma, Durgabai Deshmukh and Ponaka Kanakamma',
        prompts: [
          bi('Duvvuri Subbamma: Went to jail many times for India’s freedom.', 'దువ్వూరి సుబ్బమ్మ: దేశం కోసం అనేకసార్లు జైలుకు వెళ్లారు.'),
          bi('Durgabai Deshmukh: Founded the Andhra Mahila Sabha and worked for women’s empowerment.', 'దుర్గాబాయి దేశ్‌ముఖ్: ఆంధ్ర మహిళా సభను స్థాపించారు.'),
          bi('Ponaka Kanakamma: Started a special school for girls’ education.', 'పొనక కనకమ్మ: బాలికల విద్య కోసం ప్రత్యేక పాఠశాల స్థాపించారు.'),
        ],
      },
    },
    {
      id: 'tb-l10-gandhi',
      label: bi('Gandhi & Preamble', 'గాంధీజీ & పీఠిక'),
      emoji: '🕊️',
      card: {
        type: 'listen-story',
        title: bi('Mahatma Gandhi, Independence & Constitution Preamble (Pages 266–267)', 'మహాత్మా గాంధీ, స్వాతంత్ర్యం & రాజ్యాంగ పీఠిక (పేజీలు 266–267)'),
        image: '/images/class5/evs/l10-gandhi-preamble.webp',
        imageAlt: 'Portrait of Mahatma Gandhi beside the Preamble of the Constitution of India',
        prompts: [
          bi('Mahatma Gandhi ("Father of the Nation") led using truth & non-violence: Non-Cooperation (1920), Salt Satyagraha (1930) & Quit India Movement (1942).', 'మహాత్మా గాంధీ ("జాతిపిత") సత్యం, అహింసలతో సహాయ నిరాకరణ (1920), ఉప్పు సత్యాగ్రహం (1930), క్విట్ ఇండియా (1942) ఉద్యమాలను నడిపారు.'),
          bi('India gained Independence on 15th August 1947! Our Constitution (drafting committee headed by Dr. B. R. Ambedkar) came into effect on 26th January 1950 — Republic Day!', '1947 ఆగస్టు 15న స్వాతంత్ర్యం · 1950 జనవరి 26న రాజ్యాంగం అమలు (గణతంత్ర దినోత్సవం)!'),
          bi('Constitution took 2 years, 11 months & 18 days (adopted 26 Nov 1949; enforced 26 Jan 1950).', 'రాజ్యాంగ రూపకల్పనకు 2 సంవత్సరాల 11 నెలల 18 రోజులు పట్టింది (ఆమోదం: 26 నవంబర్ 1949).'),
        ],
      },
    },
    {
      id: 'tb-l10-leaders',
      label: bi('Nation Builders', 'జాతీయ నాయకులు'),
      emoji: '🇮🇳',
      card: {
        type: 'listen-story',
        title: bi('Post-Independence Leaders (Pages 268–269)', 'స్వాతంత్ర్య అనంతర నాయకులు (పేజీలు 268–269)'),
        image: '/images/class5/evs/l10-leaders.webp',
        imageAlt: 'Portraits of Dr Babu Rajendra Prasad, Jawaharlal Nehru, Sardar Vallabhbhai Patel and Dr B.R. Ambedkar',
        prompts: [
          bi('Dr. Babu Rajendra Prasad: 1st President of India (served 12 years; Champaran movement leader).', 'డా. బాబు రాజేంద్ర ప్రసాద్: మొదటి రాష్ట్రపతి (12 ఏళ్లు).'),
          bi('Jawaharlal Nehru ("Chacha Nehru"): 1st Prime Minister of India. Birthday (Nov 14) = Children’s Day!', 'జవహర్‌లాల్ నెహ్రూ ("చాచా నెహ్రూ"): మొదటి ప్రధాని. నవంబర్ 14 = బాలల దినోత్సవం!'),
          bi('Sardar Vallabhbhai Patel ("Iron Man of India"): 1st Deputy PM & Home Minister; united princely states.', 'సర్దార్ వల్లభభాయ్ పటేల్ ("ఉక్కు మనిషి"): సంస్థానాలను ఏకీకృతం చేశారు.'),
          bi('Dr. B. R. Ambedkar ("Father of the Indian Constitution"): 1st Law Minister; worked for equality & social justice.', 'డా. బి.ఆర్. అంబేద్కర్ ("భారత రాజ్యాంగ పితామహుడు"): మొదటి న్యాయశాఖ మంత్రి.'),
        ],
      },
    },
    {
      id: 'tb-l10-flag',
      label: bi('National Flag', 'జాతీయ జెండా'),
      emoji: '🏳️',
      card: {
        type: 'listen-story',
        title: bi('Indian National Flag — Pingali Venkayya (Pages 270–271)', 'భారత జాతీయ జెండా — పింగళి వెంకయ్య (పేజీలు 270–271)'),
        image: '/images/class5/evs/l10-flag-pingali.webp',
        imageAlt: 'Portrait of Pingali Venkayya and the tallest Indian National Flag flying in Amritsar',
        prompts: [
          bi('Designed by Pingali Venkayya (born in Bhatla Penumarru, Krishna district, Andhra Pradesh)!', 'పింగళి వెంకయ్య (భట్ల పెనుమర్రు, కృష్ణా జిల్లా, AP) రూపొందించారు!'),
          bi('Rectangular shape with length : width ratio 3 : 2. Three colours (Saffron, White, Green) + navy blue Ashoka Chakra with 24 spokes (progress & movement)!', 'నిష్పత్తి 3 : 2. కాషాయం, తెలుపు, ఆకుపచ్చ + 24 ఆకుల అశోక చక్రం!'),
          bi('Do You Know! The tallest National Flag in India measures 418 feet in Amritsar, Punjab!', 'మీకు తెలుసా! భారతదేశంలో అత్యంత ఎత్తైన జాతీయ జెండా 418 అడుగులు (అమృత్‌సర్, పంజాబ్)!'),
        ],
      },
    },
    {
      id: 'tb-l10-symbols',
      label: bi('Symbols & Timeline', 'చిహ్నాలు & కాలక్రమం'),
      emoji: '🦚',
      card: {
        type: 'listen-story',
        title: bi('13 National Symbols & Freedom Struggle Timeline 1857–1947 (Pages 270–273)', '13 జాతీయ చిహ్నాలు & స్వాతంత్ర్య కాలక్రమం 1857–1947 (పేజీలు 270–273)'),
        image: '/images/class5/evs/l10-national-symbols.webp',
        imageAlt: 'National Symbols of India: Emblem, Flag, Peacock, Royal Bengal Tiger, Lotus, Banyan Tree and Indian Rupee symbol',
        prompts: [
          bi('13 Symbols: Emblem (Lion Capital of Ashoka) · Flag (Tiranga) · Anthem (Jana Gana Mana) · Song (Vande Mataram) · Bird (Peacock) · Animal (Royal Bengal Tiger) · Flower (Lotus) · Tree (Banyan) · Fruit (Mango) · River (Ganga) · Currency (₹) · Aquatic (Dolphin) · Heritage (Elephant).', '13 చిహ్నాలు: సింహ రాజముద్ర · త్రివర్ణ జెండా · జనగణమన · వందేమాతరం · నెమలి · పులి · కమలం · మర్రి · మామిడి · గంగ · ₹ · డాల్ఫిన్ · ఏనుగు.'),
          bi('Timeline: 1857 First War · 1905 Vande Mataram · 1916 Home Rule · 1920 Non-Cooperation · 1921 Chirala-Perala · 1922 Rampa Revolt · 1930 Salt Satyagraha · 1942 Quit India · 1943 Azad Hind Fauj · 1947 Aug 15 Independence!', 'కాలక్రమం: 1857 ప్రథమ సంగ్రామం · 1905 వందేమాతరం · 1916 హోమ్ రూల్ · 1920 సహాయ నిరాకరణ · 1921 చీరాల-పేరాల · 1922 రంపా తిరుగుబాటు · 1930 ఉప్పు సత్యాగ్రహం · 1942 క్విట్ ఇండియా · 1943 INA · 1947 స్వాతంత్ర్యం!'),
          bi('Key Words: Freedom, wealth, revolt, swaraj, sacrifices, non-violence, satyagraha, Constitution, unity.', 'కీలక పదాలు: స్వాతంత్ర్యం, సంపద, తిరుగుబాటు, స్వరాజ్యం, అహింస, సత్యాగ్రహం, రాజ్యాంగం, ఐక్యత.'),
        ],
      },
    },
    {
      id: 'tb-l10-iyl',
      label: bi('Improve Learning', 'అభ్యాసాన్ని మెరుగుపరచు'),
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: bi('Improve Your Learning — All 19 Questions (Pages 276–277)', 'అభ్యాసాన్ని మెరుగుపరచుకోండి — 19 ప్రశ్నలు (పేజీలు 276–277)'),
        subtitle: bi('All MCQs & key leader facts', 'బహుళ ఎంపికలు & నాయకుల సమాధానాలు'),
        items: [
          {
            kind: 'reveal-answer',
            id: 'l10-mcqs',
            number: 1,
            prompt: bi('MCQs: 1) Led 1857 Revolt courageously? · 2) "Swaraj is my birthright"? · 3) Led Rampa Rebellion?', '1) 1857? · 2) "స్వరాజ్యం నా జన్మహక్కు"? · 3) రంపా తిరుగుబాటు?'),
            answer: bi('1) B) Rani Lakshmibai · 2) C) Bal Gangadhar Tilak · 3) C) Alluri Sita rama Raju!', '1) B) రాణి లక్ష్మీబాయి · 2) C) బాలగంగాధర్ తిలక్ · 3) C) అల్లూరి సీతారామరాజు!'),
          },
          {
            kind: 'reveal-answer',
            id: 'l10-short',
            number: 2,
            prompt: bi('4) Telugu fighters? · 7) 1st PM of India? · 8) Designed National Flag? · 13) Founded Azad Hind Fauj?', '4) తెలుగు యోధులు? · 7) మొదటి ప్రధాని? · 8) జాతీయ జెండా? · 13) ఆజాద్ హింద్ ఫౌజ్?'),
            answer: bi('4) Alluri Sitarama Raju, Tanguturi Prakasam Pantulu, Duggirala Gopala Krishnayya, Konda Venkatappayya, Gadicherla Harisarvottama Rao · 7) Jawaharlal Nehru · 8) Pingali Venkayya · 13) Subhash Chandra Bose.', '7) జవహర్‌లాల్ నెహ్రూ · 8) పింగళి వెంకయ్య · 13) సుభాష్ చంద్ర బోస్.'),
          },
        ],
      },
    },
  ],
};
