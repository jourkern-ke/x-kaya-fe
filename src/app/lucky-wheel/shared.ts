export const PRIZES = [
  '1.000 IDR',
  '2.000 IDR',
  '5.000 IDR',
  'Try Again',
  '10.000 IDR',
  '25.000 IDR',
];

export const SPIN_DURATION_MS = 2000;
export const MIN_FULL_SPINS = 4;
export const MAX_FULL_SPINS = 6;

export const WHEEL_CENTER_X_PERCENT = 50;
export const WHEEL_CENTER_Y_PERCENT = 53;

export const FRAME_BORDER_GRADIENT =
  'linear-gradient(8.61deg, #EF801F 9.6%, #FDDC13 41.07%, #EF841F 47.45%, #FFEF91 94.24%)';

export type LuckyWinner = {
  id?: string;
  time: string;
  date: string;
  user: string;
  amount: string;
};

export const LUCKY_WINNERS: LuckyWinner[] = [
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '1.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '10.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '1.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '25.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '1.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '1.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '5.000 IDR' },
  { time: '24:24', date: '26/02/2026', user: 'ANH******', amount: '2.000 IDR' },
];
