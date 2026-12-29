import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsC5L08Wb: UnitLesson = {
  id: 'evs-c5-l08',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 8',
  title: bi('Let us Explore an Amazing World', 'అద్భుతమైన ప్రపంచాన్ని చూద్దాం'),
  subtitle: bi('Classify 12 Vehicles · Match 7 Wonders & Travellers · Quiz (pp. 208–229)', '12 వాహనాల వర్గీకరణ · 7 వింతలు & ప్రయాణికులు · క్విజ్'),
  month: 'December',
  pages: '208–229',
  focusBadge: 'CG-1 · CG-2',
  lang: 'en-IN',
  steps: [
    {
      id: 'l08-vehicles-sort',
      label: bi('Classify 12 Vehicles', '12 వాహనాల వర్గీకరణ'),
      emoji: '🚆',
      block: {
        type: 'sort',
        title: bi('Activity (p. 210): Classify Vehicles by Mode of Transport', 'కృత్యం: వాహనాలను రవాణా రకాలలో ఉంచండి'),
        instruction: bi('Sort all 12 textbook vehicles into Road, Water or Air.', '12 వాహనాలను రోడ్డు, జల లేదా వాయు రవాణాలో ఉంచండి.'),
        buckets: [
          {id: 'road', label: bi('Road', 'రోడ్డు')},
          {id: 'water', label: bi('Water', 'నీరు')},
          {id: 'air', label: bi('Air', 'వాయు')},
        ],
        items: [
          {id: 'v1', label: 'Bus', bucketId: 'road'},
          {id: 'v2', label: 'Ship', bucketId: 'water'},
          {id: 'v3', label: 'Bicycle', bucketId: 'road'},
          {id: 'v4', label: 'Aeroplane', bucketId: 'air'},
          {id: 'v5', label: 'Boat', bucketId: 'water'},
          {id: 'v6', label: 'Lorry', bucketId: 'road'},
          {id: 'v7', label: 'Truck', bucketId: 'road'},
          {id: 'v8', label: 'Car', bucketId: 'road'},
          {id: 'v9', label: 'Helicopter', bucketId: 'air'},
          {id: 'v10', label: 'Auto-rickshaw', bucketId: 'road'},
          {id: 'v11', label: 'Submarine', bucketId: 'water'},
          {id: 'v12', label: 'Motor boat', bucketId: 'water'},
        ],
      },
    },
    {
      id: 'l08-wonders-match',
      label: bi('Match 7 Wonders', '7 వింతలు జతపరచు'),
      emoji: '🏛️',
      block: {
        type: 'match',
        title: bi('Match Each Wonder to Its Country (TB p. 222)', 'ప్రతి వింతను దాని దేశంతో జతపరచండి'),
        instruction: bi('Connect each wonder of the world to where it stands.', 'ప్రతి ప్రపంచ వింతను దాని దేశంతో జతపరచండి.'),
        pairs: [
          {id: 'w1', left: 'Taj Mahal', right: 'India'},
          {id: 'w2', left: 'Great Wall', right: 'China'},
          {id: 'w3', left: 'Petra', right: 'Jordan'},
          {id: 'w4', left: 'Christ the Redeemer', right: 'Brazil'},
          {id: 'w5', left: 'Chichen Itza', right: 'Mexico'},
          {id: 'w6', left: 'Colosseum', right: 'Italy'},
          {id: 'w7', left: 'Machu Picchu', right: 'Peru'},
        ],
      },
    },
    {
      id: 'l08-quiz',
      label: bi('Amazing World Quiz', 'క్విజ్'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Amazing World — Check Your Understanding (TB pp. 212–229)', 'అద్భుత ప్రపంచం — క్విజ్'),
        questions: [
          {id: 'aw1', prompt: bi('Which document is permission given by the country you want to visit?', 'మనం వెళ్లే దేశం ఇచ్చే అనుమతి పత్రం ఏది?'), options: ['Passport', 'Visa', 'License', 'Passbook'], correctIndex: 1},
          {id: 'aw2', prompt: bi('In the story, why is Pranuthi travelling to the UK?', 'ప్రణుతి ఎందుకు UK కు వెళుతోంది?'), options: ['Business', 'Badminton', 'Higher studies', 'Visit Taj Mahal'], correctIndex: 2},
          {id: 'aw3', prompt: bi('Which place in Meghalaya receives the highest rainfall on Earth?', 'ప్రపంచంలోనే అత్యధిక వర్షపాతం నమోదయ్యే మేఘాలయ ప్రాంతం?'), options: ['Shillong', 'Mawsynram', 'Agartala', 'Imphal'], correctIndex: 1},
          {id: 'aw4', prompt: bi('Which is the largest mangrove forest in the world?', 'ప్రపంచంలోనే అతిపెద్ద మడ అడవి ఏది?'), options: ['Amazon', 'Western Ghats', 'Sundarbans', 'Seshachalam'], correctIndex: 2},
          {id: 'aw5', prompt: bi('Which two AP rivers originate in the Western Ghats?', 'పశ్చిమ కనుమల్లో పుట్టిన రెండు AP నదులు?'), options: ['Ganga & Yamuna', 'Godavari & Krishna', 'Narmada & Tapti', 'Penna & Vamsadhara'], correctIndex: 1},
          {id: 'aw6', prompt: bi('Which is NOT an example of India’s exports mentioned in the lesson?', 'భారతదేశ ఎగుమతులలో లేనిది ఏది?'), options: ['Mangoes', 'Spices', 'Petrol', 'Cotton clothes'], correctIndex: 2},
          {id: 'aw7', prompt: bi('Which bird is rare and found only in the Andaman & Nicobar Islands?', 'అండమాన్ దీవుల్లో మాత్రమే కనిపించే అరుదైన పక్షి?'), options: ['Peacock', 'Andaman Hornbill', 'Ostrich', 'Penguin'], correctIndex: 1},
          {id: 'aw8', prompt: bi('Which "brother state" is grouped beside the Seven Sister States?', 'ఏడు సోదరీ రాష్ట్రాల పక్కన ఉన్న సోదర రాష్ట్రం?'), options: ['Goa', 'Sikkim', 'Kerala', 'Odisha'], correctIndex: 1},
        ],
      },
    },
  ],
};
