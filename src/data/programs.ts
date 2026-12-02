export type ProgramId = 'sugar' | 'sleep' | 'stress';

export type Program = {
  id: ProgramId;
  title: string;
  days: number;
  summary: string;
};

/** Launch programs agreed in the MVP spec. Daily content comes later. */
export const PROGRAMS: Program[] = [
  {
    id: 'sugar',
    title: 'Sugar Reset',
    days: 21,
    summary: 'Cut cravings and emotional eating with one small swap a day.',
  },
  {
    id: 'sleep',
    title: 'Sleep Reset',
    days: 21,
    summary: 'Build a wind-down routine that gives you steadier energy and mood.',
  },
  {
    id: 'stress',
    title: 'Stress Reset',
    days: 21,
    summary: 'Short daily practices to calm your mind and break the stress cycle.',
  },
];
