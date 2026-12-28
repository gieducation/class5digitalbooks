import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {enC5U05Wb} from './sem2_u05_wb';
import {enC5U06Wb} from './sem2_u06_wb';
import {enC5U07Wb} from './sem2_u07_wb';
import {enC5U08Wb} from './sem2_u08_wb';

export const ENGLISH_SEM2_LESSONS: UnitLesson[] = [
  enC5U05Wb,
  enC5U06Wb,
  enC5U07Wb,
  enC5U08Wb,
];
export const ENGLISH_SEM1_LESSONS: UnitLesson[] = [];

export const ENGLISH_LESSONS: UnitLesson[] = [
  ...ENGLISH_SEM2_LESSONS,
  ...ENGLISH_SEM1_LESSONS,
];

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-c5-mc-01',
    subject: 'english',
    subjectLabel: 'English · Irregular Adverbs (WB p. 112)',
    question: 'Select the correct word to complete the sentence: “They had to push the cupboard ______ to make it move.”',
    options: [
      {label: 'A', text: 'hard', pct: 37.7, isCorrect: true},
      {label: 'B', text: 'herd', pct: 7},
      {label: 'C', text: 'heard', pct: 10},
      {label: 'D', text: 'hardly', pct: 41.3},
    ],
    mistakeSummary: 'Students picked “hardly” (41.3%) instead of “hard” (37.7%), forgetting that “hard” is an irregular adverb that does NOT take “-ly”.',
    explanation: 'While most adverbs add “-ly” (slowly, softly, beautifully), irregular adverbs like hard, fast, good, late, and straight do not. “Hardly” means “almost not at all”.',
    correctionTips: [
      'Revise regular “-ly” adverbs first (walked slowly, spoke softly, danced beautifully).',
      'Highlight irregular adverbs that do not take “-ly”: hard, fast, good, late, straight.',
      'Compare pairs: “I worked hard” (correct) vs “I worked hardly” (incorrect); “drove fast” vs “drove fastly” (incorrect).',
      'Give practice sentences with incorrect “-ly” forms for students to spot and fix.',
    ],
  },
  {
    id: 'en-c5-mc-02',
    subject: 'english',
    subjectLabel: 'English · Subject-Verb Agreement & Tense (WB p. 113)',
    question: 'Which of these correctly completes the sentence? “The army of soldiers ______ deployed to assist with disaster relief.”',
    options: [
      {label: 'A', text: 'were', pct: 49},
      {label: 'B', text: 'was', pct: 26, isCorrect: true},
      {label: 'C', text: 'are', pct: 18},
      {label: 'D', text: 'am', pct: 4},
    ],
    mistakeSummary: '49% chose “were” by matching the plural noun “soldiers” instead of the singular collective noun “army”; only 26% chose “was”.',
    explanation: '“Army” is a collective noun acting as one unit, so it takes a singular verb. “Deployed” signals past tense, making “was” the only correct choice.',
    correctionTips: [
      'Remind students that collective nouns (army, team, group) are singular when acting as one unit.',
      'Underline the real subject (“army”) and ignore distracting plural nouns (“of soldiers”) nearby.',
      'Spot tense clues: “Yesterday, the army was deployed” vs “Every day, the army is ready”.',
    ],
    visualHint: 'The army (singular) of soldiers → was (singular, past tense)',
  },
];

export function getEnglishLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? ENGLISH_SEM2_LESSONS : ENGLISH_SEM1_LESSONS;
}
