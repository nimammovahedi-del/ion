// Checks the model judge against Nima's blind hand scores, item by item.
//
//   node voice/score/kappa.mjs <judge.csv> <hand.csv>
//
// Both CSVs have a "name" column (the call) and one column per scorecard
// item, with the same names (hand.csv uses the rubric keys without the
// "judge_" prefix). Counts are compared as pass/fail (0 = pass). Keep the
// judge for an item only where Cohen's kappa is about 0.6 or higher; score
// the rest by hand or by text checks.

import { readFileSync } from 'node:fs';

const parse = (f) => {
  const [head, ...lines] = readFileSync(f, 'utf8').trim().split('\n');
  const cols = head.split(',');
  return lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v.replace(/^"|"$/g, '')])));
};

const bucket = (v) => {
  const s = String(v).trim().toLowerCase();
  if (['yes', 'true', 'n/a'].includes(s)) return 'pass';
  if (['no', 'false'].includes(s)) return 'fail';
  const n = Number(s);
  if (!Number.isNaN(n)) return n === 0 ? 'pass' : 'fail';
  return s;
};

export function kappa(a, b) {
  const labels = [...new Set([...a, ...b])];
  const n = a.length;
  const po = a.filter((x, i) => x === b[i]).length / n;
  const pe = labels.reduce((s, l) => s + (a.filter((x) => x === l).length / n) * (b.filter((x) => x === l).length / n), 0);
  return pe === 1 ? 1 : (po - pe) / (1 - pe);
}

const [jf, hf] = process.argv.slice(2);
if (!jf || !hf) {
  console.error('usage: node voice/score/kappa.mjs <judge.csv> <hand.csv>');
  process.exit(1);
}
const judge = parse(jf);
const hand = Object.fromEntries(parse(hf).map((r) => [r.name, r]));
const items = Object.keys(hand[Object.keys(hand)[0]]).filter((k) => k !== 'name' && k !== 'warmth');
for (const item of items) {
  const pairs = judge.filter((r) => hand[r.name] && r[`judge_${item}`] !== undefined).map((r) => [bucket(r[`judge_${item}`]), bucket(hand[r.name][item])]);
  if (!pairs.length) continue;
  const k = kappa(pairs.map((p) => p[0]), pairs.map((p) => p[1]));
  console.log(`${item.padEnd(16)} n=${pairs.length}  kappa=${k.toFixed(2)}  ${k >= 0.6 ? 'keep the judge' : 'score by hand or text'}`);
}
