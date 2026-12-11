// Extra example data for the Mist look of Today, Trends and the home page. It adds to src/data/example.ts and never contradicts it.
// The family is invented. Today in the example is Tuesday, November 24, 2026.
import type { MetricId } from './types';

/** Her usual range for each measure, worked out from her own answers. Used for the shaded "her usual" bands. */
export const usualRange: Partial<Record<MetricId, [number, number]>> = {
  sleep: [7, 8], feeling: [7, 8], pain: [3, 4], meals: [3, 3], fluids: [5, 7], out: [1, 2],
};
/** Her usual in words, as the family would say it. */
export const usualWords: Record<MetricId, string> = {
  sleep: '7 to 8 hours', feeling: '7 to 8', pain: '3 to 4', medicines: 'Both pill times', meals: '3 meals', fluids: '5 to 7 cups', out: 'Most days', falls: 'None',
};
/** Where a change begins in the last 14 days (index, 0 is Nov 11). Drawn as a heavier line from there. */
export const changeFrom: Partial<Record<MetricId, number>> = { sleep: 10, feeling: 10 };
/** Notes written on the charts: [day index, words, how far above (minus) or below the point]. */
export const chartNotes: Partial<Record<MetricId, [number, string, number][]>> = {
  sleep: [[10, 'Short nights begin', -150], [12, 'Lowest, 5 hours', 34]],
  feeling: [[10, 'A point lower', -46]],
};
/** Things that happened on her calls, shown on a lane under the sleep chart: [day index, icon, words]. */
export const callEvents: [number, string, string][] = [[3, 'bowl', 'Two meals'], [5, 'walk', 'Out with a friend'], [10, 'car', 'Drive with Daniel'], [12, 'pill', 'Two answers']];

/** This morning's 6 minute call, topic by topic: [topic, start second, end second]. */
export const callTopics: [string, number, number][] = [
  ['Hello', 0, 20], ['Sleep', 20, 90], ['Feeling', 90, 130], ['Medicines', 130, 170], ['Meals and drinks', 170, 210],
  ['Pain', 210, 240], ['Falls', 240, 255], ['Anything new', 255, 300], ['A story', 300, 345], ['Goodbye', 345, 360],
];
/** Topics the report drew attention to. */
export const callHot = ['Sleep', 'Anything new'];
/** Her words, pinned where she said them: [second, words, topic]. */
export const callPins: [number, string, string][] = [
  [30, 'I was up three times again.', 'Sleep'],
  [150, 'Yes, the morning ones with my tea.', 'Medicines'],
  [272, 'Could someone drive me on Thursday?', 'Anything new'],
  [310, 'I could ice forty buns before the kettle boiled.', 'A story'],
];

/** Her last day on a 24 hour clock, only from what she said and what the family set. Hours are 0 to 24. */
export const lastDay = {
  date: 'Tuesday, November 24',
  now: 9.2,
  sleep: { from: 22.5, to: 5.5, hours: '5.5' },
  marks: [
    { at: 22.5, ring: 'sleep', time: 'About 10:30 PM', text: 'To bed, she said', dy: -6 },
    { at: 2.6, ring: 'sleep', time: 'Up three times', text: 'In her words', dy: -26 },
    { at: 5.5, ring: 'sleep', time: 'About 5:30 AM', text: 'Awake for the day', dy: 4 },
    { at: 8, ring: 'day', kind: 'yes', time: '8:00 AM', text: 'Morning pills, she said yes', dy: -6 },
    { at: 9.07, ring: 'day', kind: 'call', time: '9:04 AM', text: 'Ion’s call, 6 minutes', dy: 30 },
    { at: 18, ring: 'day', kind: 'later', time: '6:00 PM', text: 'Evening pills reminder', dy: 0 },
  ] as { at: number; ring: 'sleep' | 'day'; kind?: 'yes' | 'call' | 'later'; time: string; text: string; dy: number }[],
};

/** When each person in the family read today's report. */
export const seenAt: Record<string, string | null> = { sara: '9:12 AM', daniel: '10:40 AM', priya: null };

/** The headline of the week on Trends, and what changed, in a few words each. */
export const weekLead = {
  headline: ['Sleep is down.', 'Everything else', 'is close to usual.'],
  items: [
    { status: 'changed' as const, icon: 'moon', title: 'Sleep', text: 'About 5.5 hours for four nights' },
    { status: 'little' as const, icon: 'heart', title: 'Feeling', text: 'One point under her usual' },
    { status: 'little' as const, icon: 'pill', title: 'Medicines', text: 'One evening with two answers' },
    { status: 'usual' as const, icon: 'check', title: 'Steady', text: 'Meals, drinks, pain, no falls' },
  ],
};

/** The doctor-visit sheet, as a preview on Trends. Her answers, not a diagnosis. */
export const doctorSheet = {
  title: 'For Maggie’s next visit',
  span: '30 days, Oct 26 to Nov 24',
  noticed: [
    ['Sleep', 'About 7.5 hours most nights. About 5.5 hours for the last four nights. She says she is up three times.'],
    ['Feeling', 'Usually 7 of 10. 6 of 10 since Nov 21.'],
    ['Pain', 'Right knee, steady at 4 of 10.'],
    ['Medicines', 'She said yes at nearly every pill time. One evening has two different answers.'],
  ],
  ask: ['What might help with waking in the night?'],
};

/** The six cards under "How she is" on Today: her latest answer and one plain line. */
export const todayCards: { id: MetricId; value: string; unit: string; caption: string }[] = [
  { id: 'sleep', value: '5.5', unit: 'hours', caption: 'Last night. Under her usual for four nights.' },
  { id: 'feeling', value: '6', unit: 'of 10', caption: 'Her own score. One point under her usual.' },
  { id: 'pain', value: '4', unit: 'of 10', caption: 'Right knee. Same as last week.' },
  { id: 'meals', value: '3', unit: 'meals', caption: 'Yesterday. Tea and toast for breakfast.' },
  { id: 'fluids', value: '6', unit: 'cups', caption: 'Mostly tea and water.' },
  { id: 'out', value: '1', unit: 'time out', caption: 'Out on three days this week.' },
];
/** Words for each "You might" suggestion's time. */
export const mightWhen = ['Tonight', 'This week', 'When you next talk'];
