// The measures shown on Trends, in order. Each one is a question on her daily call.
// Add a question to her calls, add an entry here: it gets a row in the two-week table, a tab and a chart.
import type { MetricId } from './types';

export interface MeasureDef {
  id: MetricId;
  label: string;
  icon: string;
  /** line: a number drawn against her usual band. bars: a count per day. pills: two pill times a day. count: things that should be none. */
  kind: 'line' | 'bars' | 'pills' | 'count';
  /** chart scale: y range and grid step for lines, top of the scale for bars */
  y?: [number, number]; step?: number; hi?: number;
  /** the whole scale, for the small bullet and the dumbbell rows */
  scale?: [number, number];
  /** words after the latest value, and after a weekly figure */
  nowUnit: string; weekUnit: string;
  /** shown in the "this week against last week" rows */
  compare?: boolean;
}

export const MEASURES: MeasureDef[] = [
  { id: 'sleep', label: 'Sleep', icon: 'moon', kind: 'line', y: [4, 9], step: 1, scale: [3, 10], nowUnit: 'hours last night', weekUnit: 'hours a night', compare: true },
  { id: 'feeling', label: 'Feeling', icon: 'heart', kind: 'line', y: [3, 10], step: 1, scale: [0, 10], nowUnit: 'out of 10', weekUnit: 'out of 10', compare: true },
  { id: 'pain', label: 'Pain', icon: 'pain', kind: 'line', y: [0, 8], step: 2, scale: [0, 10], nowUnit: 'out of 10, right knee', weekUnit: 'out of 10', compare: true },
  { id: 'medicines', label: 'Medicines', icon: 'pill', kind: 'pills', nowUnit: 'pill times last night', weekUnit: 'evenings' },
  { id: 'meals', label: 'Meals', icon: 'bowl', kind: 'bars', hi: 4, scale: [0, 4], nowUnit: 'meals yesterday', weekUnit: 'a day', compare: true },
  { id: 'fluids', label: 'Drinks', icon: 'cup', kind: 'bars', hi: 9, scale: [0, 10], nowUnit: 'cups yesterday', weekUnit: 'cups a day', compare: true },
  { id: 'out', label: 'Getting out', icon: 'door', kind: 'bars', hi: 3, scale: [0, 3], nowUnit: 'time out yesterday', weekUnit: 'out of 7' },
  { id: 'falls', label: 'Falls', icon: 'walk', kind: 'count', nowUnit: 'in 14 days', weekUnit: '' },
];
