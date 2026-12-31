// English versions of the club's texts. Times and prices are not repeated here:
// they come from schedule.ts and membership.ts.

import type { Day } from './schedule';
import type { PlanGroup } from './membership';

export const DAYS_EN: Record<Day, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
};

const SESSION_WORDS: [RegExp, string][] = [
  [/Barn Kampsportlek/, 'Martial arts play, children'],
  [/Barn Thaiboxning|Thaiboxning barn/, 'Thai boxing, children'],
  [/Barn BJJ|BJJ barn/i, 'BJJ, children'],
  [/Thaiboxning/, 'Thai boxing'],
  [/Kampsportfys/, 'Martial arts conditioning'],
  [/Dunkardax fys/, 'Dunkardax circuit training'],
  [/NPF Grupp/, 'NPF group'],
  [/Mixgrupp/, 'mixed levels'],
  [/Tävling/, 'competition'],
  [/Sparring alla nivåer/, 'sparring, all levels'],
  [/Sparring/, 'sparring'],
  [/Ungdom/, 'youth'],
  [/Steg/, 'Level'],
];

/** A word that is missing above stays in Swedish. */
export function sessionTitleEn(title: string): string {
  return SESSION_WORDS.reduce((t, [from, to]) => t.replace(from, to), title);
}

const PLAN_TITLES: Record<string, string> = {
  'Årskort': '12 months',
  'Halvår': '6 months',
  'Kvartal': '3 months',
  'Årskort student': '12 months, student',
  'Halvår student': '6 months, student',
  'Ungdomsgrupp 13–16 år': 'Youth group, 13–16 years',
  'Kampsport Barngrupp 7–9 år & 9–12 år': 'Children, 7–9 and 9–12 years',
  'Kampsport Barngrupp 4–6 år': 'Children, 4–6 years',
  'Prova på en vecka': 'Try us for a week',
  'Klippkort 10 gånger': '10 classes',
};

export function planTitleEn(title: string): string {
  return PLAN_TITLES[title] ?? title;
}

const CADENCES: Record<string, string> = {
  '/månad autogiro': 'per month, direct debit',
  '/år swish eller kort': 'per year, Swish or card',
  '/halvår swish eller kort': 'per 6 months, Swish or card',
  '/kvartal swish eller kort': 'per 3 months, Swish or card',
  '/termin swish eller kort': 'per term, Swish or card',
  'swish eller kort': 'in total, Swish or card',
};

export function cadenceEn(cadence: string): string {
  return CADENCES[cadence] ?? cadence;
}

export const PLAN_GROUPS_EN: Record<PlanGroup, string> = {
  voksen: 'Adults',
  ungdom: 'Youth and students',
  barn: 'Children',
  prova: 'Try us',
};

export interface SportEn {
  id: 'thai-boxing' | 'bjj' | 'mma' | 'conditioning';
  title: string;
  description: string;
  levels: { label: string; body: string }[];
}

export const SPORTS_EN: SportEn[] = [
  {
    id: 'thai-boxing',
    title: 'Thai boxing',
    description:
      'Learn the basics of Thai boxing (Muay Thai): punches, kicks, elbows, knees and clinch. A challenging and fun sport where you keep developing and always learn something new.',
    levels: [
      { label: 'Level 1', body: 'For you who have little experience or are completely new to Thai boxing. We go through basic techniques and strategies to build on.' },
      { label: 'Level 2', body: 'For you who have experience and master the basics. You have trained at least two or three terms at level 1 and want to start competing or train techniques at a higher level.' },
      { label: 'Competition and elite', body: 'For active full-contact competitors. Your coach decides when you move up to this group.' },
    ],
  },
  {
    id: 'bjj',
    title: 'BJJ',
    description:
      'Brazilian Jiu-Jitsu is a martial art from Brazil and a form of Jiu-Jitsu. It focuses on ground fighting, submissions and control, using grips and locks to take down and control your opponent. We train in a gi.',
    levels: [
      { label: 'Level 1', body: 'For you who have little experience or are completely new to BJJ. We go through the basics: positions, sweeps and submissions. A good start for building technique and confidence on the mat.' },
      { label: 'Level 2', body: 'For you who have trained at least three terms and master the basics. We work on more advanced techniques and combinations, and you may start competing.' },
      { label: 'Mixed levels', body: 'Levels 1 and 2 train together. The focus is on technique, sparring and learning from each other in an inclusive environment.' },
    ],
  },
  {
    id: 'mma',
    title: 'MMA and SW',
    description:
      'Mixed Martial Arts (MMA) is a full-contact sport with kicks, punches, throws and ground fighting. We train both standing and on the ground (SW).',
    levels: [
      { label: 'Levels 1 and 2', body: 'For you who have some experience or are completely new to MMA. We go through the basics of punches, kicks, clinch, takedowns and ground work, with a focus on technique and safety.' },
      { label: 'Competition', body: 'For you who have trained MMA for at least three terms, or the equivalent standing and on the ground, who master all the techniques well, and who compete or are going to compete in full contact. Your coach decides when you move up to this group.' },
      { label: 'Mixed levels', body: 'Open to levels 1 and 2 and to competitors. The classes are adapted so that both beginners and more experienced members get the right challenge.' },
    ],
  },
  {
    id: 'conditioning',
    title: 'Martial arts conditioning',
    description:
      'Functional strength with elements from martial arts. Effective, fun and challenging, without having to fight anyone. It suits everyone and needs no previous experience.',
    levels: [
      { label: 'Dunkardax', body: '90 minutes of circuit training with elements from martial arts. High tempo, strength and stamina. It suits everyone and needs no previous experience.' },
    ],
  },
];
