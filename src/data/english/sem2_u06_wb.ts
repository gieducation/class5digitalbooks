import type {UnitLesson} from '../../types/curriculum';

export const enC5U06Wb: UnitLesson = {
  id: 'en-c5-u06',
  subject: 'english',
  semester: 'sem2',
  number: 'Unit 6',
  title: 'The Wise Judgement',
  subtitle: 'Homophones · Concord · Simple Future (pp. 79–94)',
  month: 'December',
  pages: '79–94',
  focusBadge: 'Homophones & Tenses',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-homophones',
      label: 'Homophones',
      emoji: '🔤',
      block: {
        type: 'match',
        title: 'Match the Homophone Pairs (Page 84)',
        instruction: 'Pair words that sound alike but have different spellings and meanings.',
        pairs: [
          {id: 'h1', left: 'here', right: 'hear'},
          {id: 'h2', left: 'peace', right: 'piece'},
          {id: 'h3', left: 'write', right: 'right'},
          {id: 'h4', left: 'flour', right: 'flower'},
          {id: 'h5', left: 'whole', right: 'hole'},
          {id: 'h6', left: 'brake', right: 'break'},
        ],
      },
    },
    {
      id: 'match-tenses',
      label: 'Tense Match',
      emoji: '⏳',
      block: {
        type: 'match',
        title: 'Match the Tense (Page 94 · Q8)',
        instruction: 'Connect each tense name to its example sentence.',
        image: '/images/class5/english/u06-tenses.webp',
        pairs: [
          {id: 't1', left: 'Simple present tense', right: 'We eat dinner at 8 PM.'},
          {id: 't2', left: 'Simple future tense', right: 'He will help his friend.'},
          {id: 't3', left: 'Simple future negative', right: 'I will not attend the meeting.'},
          {id: 't4', left: 'Simple past tense', right: 'We played cricket yesterday.'},
        ],
      },
    },
    {
      id: 'sort-concord',
      label: 'Singular vs Plural',
      emoji: '🦩',
      block: {
        type: 'sort',
        title: 'Present Tense Subject-Verb Sort (Page 86)',
        instruction: 'Sort sentences by whether the subject takes a singular verb (+s) or plural verb (no s).',
        image: '/images/class5/english/u06-cranes.webp',
        buckets: [
          {id: 'sing', label: 'Singular (+s verb)'},
          {id: 'plur', label: 'Plural (base verb)'},
        ],
        items: [
          {id: 'c1', label: 'The crane eats fish.', bucketId: 'sing'},
          {id: 'c2', label: 'That lady lives nearby.', bucketId: 'sing'},
          {id: 'c3', label: 'Everybody enjoys a good song.', bucketId: 'sing'},
          {id: 'c4', label: 'Cranes eat fish.', bucketId: 'plur'},
          {id: 'c5', label: 'The players practise daily.', bucketId: 'plur'},
          {id: 'c6', label: 'Cats chase rats.', bucketId: 'plur'},
        ],
      },
    },
    {
      id: 'quiz-u06',
      label: 'Practice Quiz',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'Unit 6 Practice Quiz',
        image: '/images/class5/english/u06-coins.webp',
        questions: [
          {
            id: 'q1',
            prompt: 'The fair payment for the smell of food is ____.',
            options: ['two pennies', 'sound of the pennies', 'look of the pennies'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'Both Rupa and Revathi ____ busy at work yesterday.',
            options: ['was', 'is', 'were', 'am'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'One of the cookies ____ nice.',
            options: ['smell', 'smells', 'smelling'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'Opposite of “fair”:',
            options: ['unfair', 'infair', 'imfair', 'fairless'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: 'Homophone for “peace”:',
            options: ['space', 'piece', 'fees', 'fresh'],
            correctIndex: 1,
          },
          {
            id: 'q6',
            prompt: 'We should make decisions ____.',
            options: ['quickly', 'with anger', 'after thinking'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};
