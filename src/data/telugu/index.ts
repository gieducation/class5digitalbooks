import type {MisconceptionPoster, SemesterId, UnitLesson} from '../../types/curriculum';
import {teC5L06Wb} from './sem2_l06_wb';
import {teC5L07Wb} from './sem2_l07_wb';
import {teC5L08Wb} from './sem2_l08_wb';
import {teC5L09Wb} from './sem2_l09_wb';
import {teC5L10Wb} from './sem2_l10_wb';

export const TELUGU_SEM2_LESSONS: UnitLesson[] = [
  teC5L06Wb,
  teC5L07Wb,
  teC5L08Wb,
  teC5L09Wb,
  teC5L10Wb,
];

export const TELUGU_SEM1_LESSONS: UnitLesson[] = [];

export const TELUGU_LESSONS: UnitLesson[] = [
  ...TELUGU_SEM2_LESSONS,
  ...TELUGU_SEM1_LESSONS,
];

export const TELUGU_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'te-c5-mc-01',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · లింగం – వాచకం (WB పేజీ 53)',
    question: 'ఖాళీని పూరించుటకు సరైన సమాధానం గుర్తించండి: “స్త్రీలను సంబోధించే పదాలను ______ అంటారు.”',
    options: [
      {label: 'A', text: 'మహాత్ములు', pct: 21.9},
      {label: 'B', text: 'నయనాలు', pct: 10.4},
      {label: 'C', text: 'మాలతీ వాచకాలు', pct: 14},
      {label: 'D', text: 'మహతీ వాచకాలు', pct: 45.6, isCorrect: true},
    ],
    mistakeSummary: 'స్త్రీలను సంబోధించే పదాలను ఏమంటారో గుర్తించడంలో విద్యార్థులు పొరపాటు పడ్డారు.',
    explanation: 'ఈ ప్రశ్నకు సరైన సమాధానం ఆప్షన్ D “మహతీ వాచకాలు” (45.6%). విద్యార్థులకు స్త్రీలను సంబోధించే పదాల పేరు తెలియకపోవడం వల్ల A (21.9%), B (10.4%), C (14%) ఆప్షన్లను ఎంచుకున్నారు.',
    correctionTips: [
      'లింగము – వాచకము అవగాహనలోని లోపాలను ఉదాహరణలతో సరిచేయాలి.',
      'స్త్రీలను, వారి విశేషణాలను; పురుషులను, వారి విశేషణాలను తరగతి గదిలో స్పష్టంగా వివరించాలి.',
      'మహతీ వాచకములు, మహాద్వాచకములు ఉదాహరణలతో చార్టులు తయారుచేసి గోడలపై అంటించాలి.',
      'క్రాస్‌వర్డ్, పదబంధాలు, వర్డ్ స్కావెంజర్ కృత్యాల ద్వారా ప్రత్యేక పదజాలాన్ని గుర్తుపెట్టుకునేలా చేయాలి.',
    ],
  },
  {
    id: 'te-c5-mc-02',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · ఒకే అక్షరం – ఒకే శబ్దం (WB పేజీ 54)',
    question: 'కింది వానిలో మొదటి అక్షరం ఒకే శబ్దంతో మొదలయ్యే పదాలను గుర్తించండి.',
    options: [
      {label: 'A', text: 'బొమ్మలు, కమ్మలు', pct: 17.8},
      {label: 'B', text: 'దుకాణం, ప్రాకారం', pct: 4.1},
      {label: 'C', text: 'జాలువారు, జామకాయ', pct: 66.3, isCorrect: true},
      {label: 'D', text: 'నత్తనడక, పామునడక', pct: 5.9},
    ],
    mistakeSummary: 'విద్యార్థులు ఒకే అక్షరంతో, ఒకే శబ్దంతో మొదలయ్యే పదాలను ప్రాస పదాల నుండి వేరు చేసి గుర్తించలేకపోయారు.',
    explanation: 'సరైన సమాధానం ఆప్షన్ C “జాలువారు, జామకాయ” (66.3%) — రెండూ ‘జా’ అనే ఒకే అక్షరం, ఒకే శబ్దంతో మొదలవుతాయి. 17.8% మంది ప్రాస పదాలైన ‘బొమ్మలు, కమ్మలు’ ఎంచుకున్నారు; 5.9% మంది చివర ‘నడక’ ఉన్న ‘నత్తనడక, పామునడక’ ఎంచుకున్నారు.',
    correctionTips: [
      'ప్రాస పదాలకు, ఒకే అక్షరంతో మొదలయ్యే పదాలకు, ఒకే శబ్దంతో మొదలయ్యే పదాలకు మధ్య తేడాను స్పష్టంగా వివరించాలి.',
      'బోర్డుపై ఇలాంటి జతలు ఇచ్చి విద్యార్థులచే గుర్తించే సాధన చేయించాలి.',
      'ఒకే అక్షరంతో మొదలై శబ్ద భేదం ఉన్న, శబ్ద భేదం లేని పదాలను ఇంటిపనిగా రాసి చదివించాలి.',
    ],
    visualHint: 'సుధ – సుమ (ఒకే అక్షరం, ఒకే శబ్దం) · సృజన – స్రవంతి (ఒకే అక్షరం, వేరు శబ్దం)',
  },
];

export function getTeluguLessons(semester: SemesterId): UnitLesson[] {
  return semester === 'sem2' ? TELUGU_SEM2_LESSONS : TELUGU_SEM1_LESSONS;
}
