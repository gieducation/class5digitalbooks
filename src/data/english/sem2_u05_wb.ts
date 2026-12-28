import type {UnitLesson} from '../../types/curriculum';

export const enC5U05Wb: UnitLesson = {
  id: 'en-c5-u05',
  subject: 'english',
  semester: 'sem2',
  number: 'Unit 5',
  title: 'The Wondrous Women',
  subtitle: 'Vocabulary · Modals · Apology · Comprehension (pp. 63–78)',
  month: 'November',
  pages: '63–78',
  focusBadge: 'can / could',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-women',
      label: 'Wondrous Women',
      emoji: '👑',
      block: {
        type: 'match',
        title: 'Match the Woman with Her Title / Field',
        instruction: 'Connect each inspiring woman to what she is famous for.',
        image: '/images/class5/english/u05-stage.webp',
        pairs: [
          {id: 'w1', left: 'Kalpana Chawla', right: 'First Indian woman in space'},
          {id: 'w2', left: 'Shakunthala Devi', right: 'The Human Computer'},
          {id: 'w3', left: 'Sarojini Naidu', right: 'The Nightingale of India'},
          {id: 'w4', left: 'Mary Kom', right: 'Magnificent Mary (Boxing)'},
          {id: 'w5', left: 'Yamini Krishnamurthy', right: 'Bharatanatyam & Kuchipudi'},
        ],
      },
    },
    {
      id: 'match-expressions',
      label: 'Match Expressions',
      emoji: '💬',
      block: {
        type: 'match',
        title: 'Match the Expression (Page 77 · Q6)',
        instruction: 'Match each function with its correct sentence.',
        image: '/images/class5/english/u05-apology.webp',
        pairs: [
          {id: 'e1', left: 'Apology', right: 'I am very sorry.'},
          {id: 'e2', left: 'Request', right: 'Please, show me the way to the bank.'},
          {id: 'e3', left: 'Asking permission', right: 'Can I use your pencil?'},
          {id: 'e4', left: 'Giving permission', right: 'You can take my eraser.'},
        ],
      },
    },
    {
      id: 'match-glossary',
      label: 'Glossary Match',
      emoji: '📖',
      block: {
        type: 'match',
        title: 'Glossary Meanings (Page 67)',
        instruction: 'Pair each word with its correct meaning.',
        pairs: [
          {id: 'g1', left: 'jubilant', right: 'joyful'},
          {id: 'g2', left: 'logical', right: 'clear and sensible'},
          {id: 'g3', left: 'enthrall', right: 'hold someone’s attention completely'},
          {id: 'g4', left: 'enhance', right: 'increase'},
          {id: 'g5', left: 'magnificent', right: 'very impressive and brilliant'},
        ],
      },
    },
    {
      id: 'quiz-u05',
      label: 'Practice Quiz',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'Unit 5 Practice Quiz (Modals & Facts)',
        image: '/images/class5/english/u05-cricket.webp',
        questions: [
          {
            id: 'q1',
            prompt: 'Clean water is e_s_nti_l for good health.',
            options: ['s, i, a', 's, u, a', 's, e, a', 's, a, e'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'Opposite of “logical”:',
            options: ['unlogical', 'illogical', 'dislogical', 'logicless'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'Rafi can play carroms, but he ____ play chess.',
            options: ['can', 'could', 'can’t', 'couldn’t'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'Last night I was so ill that I ____ sleep.',
            options: ['can', 'can’t', 'couldn’t', 'could'],
            correctIndex: 2,
          },
          {
            id: 'q5',
            prompt: 'Who won the ICC Women’s Cricket World Cup 2025?',
            options: ['Australia', 'South Africa', 'India', 'England'],
            correctIndex: 2,
          },
          {
            id: 'q6',
            prompt: 'Who stopped Jawaharlal Nehru at the 1923 Kakinada Khadi Exhibition?',
            options: ['Sarojini Naidu', 'Durgabai Deshmukh', 'Ameena', 'M.S. Subbulakshmi'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};
