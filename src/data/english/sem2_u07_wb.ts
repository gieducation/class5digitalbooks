import type {UnitLesson} from '../../types/curriculum';

export const enC5U07Wb: UnitLesson = {
  id: 'en-c5-u07',
  subject: 'english',
  semester: 'sem2',
  number: 'Unit 7',
  title: 'Kabaddi… Kabaddi… Kabaddi…',
  subtitle: 'Synonyms · Prefixes & Suffixes · Linkers · Adverbs (pp. 95–113)',
  month: 'Dec – Jan',
  pages: '95–113',
  focusBadge: 'Linkers & -ly',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-synonyms',
      label: 'Synonyms',
      emoji: '🔤',
      block: {
        type: 'match',
        title: 'Match the Synonyms (Page 100)',
        instruction: 'Connect each word with its similar meaning.',
        image: '/images/class5/english/u07-kids.webp',
        pairs: [
          {id: 's1', left: 'hold', right: 'grip'},
          {id: 's2', left: 'hear', right: 'listen'},
          {id: 's3', left: 'strength', right: 'power'},
          {id: 's4', left: 'shade', right: 'shadow'},
          {id: 's5', left: 'sharp', right: 'keen'},
        ],
      },
    },
    {
      id: 'match-linkers',
      label: 'Linkers Match',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Linker Function (Page 105)',
        instruction: 'Match each sentence linker with its function.',
        pairs: [
          {id: 'l1', left: 'similarly', right: 'similarity'},
          {id: 'l2', left: 'after that', right: 'time'},
          {id: 'l3', left: 'but', right: 'contrast'},
          {id: 'l4', left: 'and', right: 'addition'},
          {id: 'l5', left: 'For example', right: 'example'},
        ],
      },
    },
    {
      id: 'match-parts',
      label: 'Word Match (Q11)',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match the Category (Page 113 · Q11)',
        instruction: 'Connect each grammar label to its example.',
        image: '/images/class5/english/u07-welcome.webp',
        pairs: [
          {id: 'p1', left: 'Adjective', right: 'quick'},
          {id: 'p2', left: 'verb', right: 'sing'},
          {id: 'p3', left: 'Prefix', right: 'unable'},
          {id: 'p4', left: 'Suffix', right: 'government'},
        ],
      },
    },
    {
      id: 'quiz-u07',
      label: 'Practice Quiz',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'Unit 7 Complete Quiz',
        image: '/images/class5/english/u07-pro.webp',
        questions: [
          {
            id: 'q1',
            prompt: 'How many players are on each team in Kabaddi?',
            options: ['5 players', '7 players', '9 players', '11 players'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'Kabaddi has been part of the Asian Games since ____.',
            options: ['1930', '1970', '1990', '2000'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'Tulips are rare and ____common in our area.',
            options: ['dis-', 'in-', 'un-', 'im-'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'The rainbow will ____appear after the rain stops.',
            options: ['re-', 'dis-', 'im-', 'un-'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: 'The garden looks beauti____ in the morning light.',
            options: ['-tion', '-ness', '-ment', '-ful'],
            correctIndex: 3,
          },
          {
            id: 'q6',
            prompt: 'Raju likes cricket ____ kabaddi.',
            options: ['although', 'as well as', 'but', 'such as'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};
