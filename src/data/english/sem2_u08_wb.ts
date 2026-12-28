import type {UnitLesson} from '../../types/curriculum';

export const enC5U08Wb: UnitLesson = {
  id: 'en-c5-u08',
  subject: 'english',
  semester: 'sem2',
  number: 'Unit 8',
  title: 'A Birthday Letter',
  subtitle: 'Antonyms · Silent Letters · Adverbs of Frequency (pp. 114–131)',
  month: 'February',
  pages: '114–131',
  focusBadge: 'Silent Letters',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-antonyms',
      label: 'Antonyms',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Match the Antonyms (Page 119)',
        instruction: 'Connect each word with its opposite.',
        image: '/images/class5/english/u08-cover.webp',
        pairs: [
          {id: 'a1', left: 'brave', right: 'timid'},
          {id: 'a2', left: 'wise', right: 'foolish'},
          {id: 'a3', left: 'fortunate', right: 'unfortunate'},
          {id: 'a4', left: 'light', right: 'dark'},
          {id: 'a5', left: 'never', right: 'always'},
        ],
      },
    },
    {
      id: 'match-silent',
      label: 'Silent Letters',
      emoji: '🤫',
      block: {
        type: 'match',
        title: 'Match the Word to Its Silent Letter (pp. 120–121)',
        instruction: 'Pair each word with the letter that is NOT pronounced.',
        pairs: [
          {id: 'sl1', left: 'knight', right: 'k'},
          {id: 'sl2', left: 'Wednesday', right: '1st d'},
          {id: 'sl3', left: 'comb', right: 'b'},
          {id: 'sl4', left: 'autumn', right: 'n'},
          {id: 'sl5', left: 'heir', right: 'h'},
          {id: 'sl6', left: 'castle', right: 't'},
        ],
      },
    },
    {
      id: 'match-q12',
      label: 'Category Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match the Following (Page 131 · Q12)',
        instruction: 'Pair each item with its matching example.',
        image: '/images/class5/english/u08-overcome.webp',
        pairs: [
          {id: 'm1', left: 'Adverb of frequency', right: 'usually'},
          {id: 'm2', left: 'Silent letter - k', right: 'knight'},
          {id: 'm3', left: 'Rhyming word for mat', right: 'cat'},
        ],
      },
    },
    {
      id: 'quiz-u08',
      label: 'Practice Quiz',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'Unit 8 Complete Quiz',
        image: '/images/class5/english/u08-indira.webp',
        questions: [
          {
            id: 'q1',
            prompt: 'Meaning of “fortunate”:',
            options: ['good', 'unlucky', 'lucky', 'bad'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'Opposite of “brave”:',
            options: ['bold', 'timid', 'clever', 'intelligent'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'Silent letter in “knight”:',
            options: ['k', 'n', 'i', 't'],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: 'Silent letter in “Wednesday”:',
            options: ['a', '2nd d', 'n', '1st d'],
            correctIndex: 3,
          },
          {
            id: 'q5',
            prompt: 'Rhyming word for “deep”:',
            options: ['leap', 'soap', 'top', 'map'],
            correctIndex: 0,
          },
          {
            id: 'q6',
            prompt: 'How many players are there in the ground____',
            options: ['!', '.', ',', '?'],
            correctIndex: 3,
          },
        ],
      },
    },
  ],
};
