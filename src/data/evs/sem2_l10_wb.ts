import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsC5L10Wb: UnitLesson = {
  id: 'evs-c5-l10',
  subject: 'evs',
  semester: 'sem2',
  number: 'Lesson 10',
  title: bi('History of the Indian Freedom Movement', 'భారత స్వాతంత్ర్యోద్యమ చరిత్ర'),
  subtitle: bi('Match Leaders & Titles · Order Timeline · Improve Your Learning Quiz (pp. 258–277)', 'నాయకుల బిరుదులు · కాలక్రమం · క్విజ్'),
  month: 'February',
  pages: '258–277',
  focusBadge: 'CG-1 · CG-2 · CG-4',
  lang: 'en-IN',
  steps: [
    {
      id: 'l10-titles-match',
      label: bi('Match Titles & Leaders', 'బిరుదులు & నాయకులు'),
      emoji: '🇮🇳',
      block: {
        type: 'match',
        title: bi('Match Each Freedom Fighter to Their Title / Work', 'ప్రతి నాయకుడిని బిరుదు / పనితో జతపరచండి'),
        instruction: bi('Connect each great leader to the right title or achievement.', 'ప్రతి నాయకుడిని సరైన బిరుదుతో జతపరచండి.'),
        pairs: [
          {id: 'f1', left: 'Alluri Sitarama Raju', right: 'Manyam Veerudu (Rampa Revolt)'},
          {id: 'f2', left: 'Tanguturi Prakasam Pantulu', right: 'Andhra Kesari'},
          {id: 'f3', left: 'Subhash Chandra Bose', right: 'Netaji (Azad Hind Fauj)'},
          {id: 'f4', left: 'Sardar Vallabhbhai Patel', right: 'Iron Man of India'},
          {id: 'f5', left: 'Dr. B. R. Ambedkar', right: 'Father of the Constitution'},
          {id: 'f6', left: 'Pingali Venkayya', right: 'Designed Indian National Flag'},
        ],
      },
    },
    {
      id: 'l10-quiz',
      label: bi('Freedom Quiz', 'క్విజ్'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi('Improve Your Learning — Freedom Movement (TB pp. 258–277)', 'భారత స్వాతంత్ర్యోద్యమం — క్విజ్'),
        questions: [
          {id: 'fq1', prompt: bi('1) Who led the Revolt of 1857 and became a symbol of courage?', '1857 తిరుగుబాటులో ధైర్యంగా పోరాడినవారు?'), options: ['Mahatma Gandhi', 'Rani Lakshmibai', 'Bal Gangadhar Tilak', 'Jawaharlal Nehru'], correctIndex: 1},
          {id: 'fq2', prompt: bi('2) "Swaraj is my birthright" was given by:', '"స్వరాజ్యం నా జన్మహక్కు" అన్నవారు?'), options: ['Bhagat Singh', 'Subhash Chandra Bose', 'Bal Gangadhar Tilak', 'Alluri Sitarama Raju'], correctIndex: 2},
          {id: 'fq3', prompt: bi('3) The Rampa Rebellion was led by:', 'రంపా తిరుగుబాటుకు నాయకత్వం వహించినవారు?'), options: ['Tanguturi Prakasam Pantulu', 'Duggirala Gopala Krishnayya', 'Alluri Sita rama Raju', 'Potti Sree ramulu'], correctIndex: 2},
          {id: 'fq4', prompt: bi('In which year did Vasco da Gama discover the sea route to India?', 'వాస్కోడగామా భారత సముద్ర మార్గాన్ని ఏ ఏడాది కనుగొన్నాడు?'), options: ['1498', '1857', '1920', '1947'], correctIndex: 0},
          {id: 'fq5', prompt: bi('What is the length : width ratio of our National Flag?', 'మన జాతీయ జెండా పొడవు : వెడల్పు నిష్పత్తి?'), options: ['2 : 1', '3 : 2', '4 : 3', '5 : 3'], correctIndex: 1},
          {id: 'fq6', prompt: bi('How many spokes are inside the Ashoka Chakra?', 'అశోక చక్రంలో ఎన్ని ఆకులు ఉంటాయి?'), options: ['12', '18', '24', '32'], correctIndex: 2},
          {id: 'fq7', prompt: bi('Who founded the Andhra Mahila Sabha?', 'ఆంధ్ర మహిళా సభను స్థాపించినవారు?'), options: ['Duvvuri Subbamma', 'Durgabai Deshmukh', 'Ponaka Kanakamma', 'Rani Lakshmibai'], correctIndex: 1},
          {id: 'fq8', prompt: bi('How long did it take to write the Indian Constitution?', 'భారత రాజ్యాంగాన్ని రాయడానికి ఎంత సమయం పట్టింది?'), options: ['1 yr 6 mo', '2 yrs 11 mo 18 days', '3 yrs 5 mo', '4 yrs'], correctIndex: 1},
          {id: 'fq9', prompt: bi('Which is our National Aquatic Animal?', 'మన జాతీయ జలచరం ఏది?'), options: ['Whale', 'Turtle', 'Dolphin', 'Shark'], correctIndex: 2},
          {id: 'fq10', prompt: bi('In which year did Mahatma Gandhi lead the Quit India Movement?', 'గాంధీజీ క్విట్ ఇండియా ఉద్యమం ఏ ఏడాది జరిగింది?'), options: ['1920', '1930', '1942', '1947'], correctIndex: 2},
        ],
      },
    },
  ],
};
