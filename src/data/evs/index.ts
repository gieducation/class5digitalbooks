import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {evsC5L07Wb} from './sem2_l07_wb';
import {evsC5L08Wb} from './sem2_l08_wb';
import {evsC5L09Wb} from './sem2_l09_wb';
import {evsC5L10Wb} from './sem2_l10_wb';
import {evsC5L11Wb} from './sem2_l11_wb';

export const EVS_SEM2_LESSONS: UnitLesson[] = [
  evsC5L07Wb,
  evsC5L08Wb,
  evsC5L09Wb,
  evsC5L10Wb,
  evsC5L11Wb,
];
export const EVS_SEM1_LESSONS: UnitLesson[] = [];

export const EVS_LESSONS: UnitLesson[] = [
  ...EVS_SEM2_LESSONS,
  ...EVS_SEM1_LESSONS,
];

export const EVS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'evs-mp-01-birth-reg',
    subject: 'evs',
    subjectLabel: 'EVS · WB p. 185 · Birth Registration',
    question: "In Ravi's family, a baby girl was born. Where should he go to register her birth?",
    options: [
      {label: 'A', text: 'mandal resource centre', pct: 9},
      {label: 'B', text: 'primary health centre', pct: 30},
      {label: 'C', text: 'municipality office', pct: 53, isCorrect: true},
      {label: 'D', text: 'police station', pct: 4},
    ],
    mistakeSummary: 'Many students think birth registration happens at the primary health centre (where the baby may be born) rather than the municipality office where vital records are maintained.',
    explanation: 'The municipality office (or local Gram Panchayat in villages) maintains official vital records such as births, deaths, and marriages. The primary health centre supports delivery and care, not official registration. (Bar heights measured from the printed 0–60% chart: ~9%, ~30%, ~53%, ~4%.)',
    correctionTips: [
      'Clearly explain that hospitals/PHCs provide medical care, while the municipality office issues official birth certificates.',
      'Use quizzes, discussions, and role-play activities to practice civil registration steps.',
      'Share real-life examples and diagrams showing how vital records (birth, death, marriage) are registered.',
    ],
    visualHint: 'Medical care → PHC / Hospital · Official birth certificate → Municipality Office!',
    image: '/images/class5/evs/mp-birth-reg.webp',
  },
  {
    id: 'evs-mp-02-central-govt',
    subject: 'evs',
    subjectLabel: 'EVS · WB p. 186 · Levels of Government',
    question: "Which of the following examples represents the work done by India's central government?",
    options: [
      {label: 'A', text: 'maintaining law and order in the state of Andhra Pradesh', pct: 23.4},
      {label: 'B', text: 'starting new train lines from Vijayawada to other states', pct: 63.4, isCorrect: true},
      {label: 'C', text: 'providing safe drinking water in Tirupati', pct: 5.8},
      {label: 'D', text: 'constructing a new road in Kakinada', pct: 4.5},
    ],
    mistakeSummary: 'Students confuse state responsibilities (like police/law and order, drinking water, and local roads) with central government duties such as railways across states.',
    explanation: '63.4% correctly chose Option B because Indian Railways connects multiple states and is run by the Central Government. 23.4% chose Option A, unaware that law and order (state police) is a State Government duty. Drinking water (5.8%) and local roads (4.5%) are state/local responsibilities.',
    correctionTips: [
      'Use a simple rule: works connecting multiple states (Railways, Defence, Postal) belong to the Central Government.',
      'Compare with a school: class teacher handles one class (State), while the headmaster handles decisions across classes (Central).',
      'Show different state police uniforms to demonstrate that policing/law and order is managed by individual states.',
    ],
    visualHint: 'Across states (Trains, Defence) → Central Govt · Inside one state (Police, Water, Local roads) → State/Local Govt!',
    image: '/images/class5/evs/mp-central-govt.webp',
  },
];

export function getEvsLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? EVS_SEM2_LESSONS : EVS_SEM1_LESSONS;
}
