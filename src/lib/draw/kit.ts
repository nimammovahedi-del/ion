// Small drawing pieces for the Mist look: icons, labels, chips, the drawn "photo" field and stripes, rings and sparks.
// Everything returns an HTML or SVG string, built once at build time. Colours come from tokens.css through classes.
import type { Status } from '@/data/types';

/** Line icons on a 24 by 24 grid, drawn with the current text colour. */
export const ICONS: Record<string, string> = {
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M9 7.5c0-1.4 1-1.8 1-3.3M14 7.5c0-1.4 1-1.8 1-3.3"/>',
  cup: '<path d="M5 8h12l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H16.6"/>',
  walk: '<circle cx="13" cy="4.5" r="1.6"/><path d="M10 21l2.2-6.2L15 18v3M8.5 11.5 12 8.2l2.6 2.8 3 1M12 8.2l.2 6.6"/>',
  pill: '<path d="M4.6 13.4l8.8-8.8a4.2 4.2 0 0 1 6 6l-8.8 8.8a4.2 4.2 0 0 1-6-6Z"/><path d="M9 9l6 6"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/>',
  pain: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.8 5.8l2.8 2.8M15.4 15.4l2.8 2.8M18.2 5.8l-2.8 2.8M8.6 15.4l-2.8 2.8"/>',
  door: '<path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21M3 21h18"/><circle cx="14.5" cy="12.5" r=".6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  book: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3ZM21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21Z"/>',
  phone: '<path d="M5.5 3.5h3l1.8 4.6-2.3 1.4a11 11 0 0 0 6.5 6.5l1.4-2.3 4.6 1.8v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4Z"/>',
  note: '<path d="M6 3h8.5L19 7.5V21H6Z"/><path d="M14 3v5h5M9 12.5h7M9 16.5h5"/>',
  car: '<path d="M4 16.5V12l2.2-5h11.6L20 12v4.5Z"/><path d="M4 16.5V19M20 16.5V19M4 12h16"/><circle cx="7.5" cy="14.3" r=".6"/><circle cx="16.5" cy="14.3" r=".6"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15Z"/><path d="M10 21h4"/>',
  cart: '<path d="M3 4h2.2l2.4 11h10.8L21 7.5H6.4"/><circle cx="9" cy="19.5" r="1"/><circle cx="17.5" cy="19.5" r="1"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  arrow: '<path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5"/>',
  shield: '<path d="M12 3l7 3v5.2c0 4.8-3 8.3-7 9.8-4-1.5-7-5-7-9.8V6Z"/><path d="M9 12l2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  hand: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v6M14 10.5V7a1.5 1.5 0 0 1 3 0v6.5a7 7 0 0 1-7 7 6 6 0 0 1-5-2.8L3.3 15a1.5 1.5 0 0 1 2.4-1.8L8 15.5"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>',
  print: '<path d="M7 9V3.5h10V9M7 17H4.5V10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v7H17"/><path d="M7 14h10v6.5H7Z"/>',
  dev: '<path d="M4 20h16M6 20V9l6-5 6 5v11"/><path d="M10 20v-5h4v5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
};
// names used in the example data that draw with another icon
const ALIAS: Record<string, string> = { spark: 'pain', home: 'door' };

export const ico = (n: string, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[ALIAS[n] ?? n] ?? ICONS.note}</svg>`;
export const disc = `<span class="disc" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS.arrow}</svg></span>`;
/** The I-on mark: a dot with two arcs, like a voice going out. */
export const logo = `<svg viewBox="0 0 26 26" aria-hidden="true" focusable="false"><circle cx="13" cy="13" r="4.2" fill="currentColor"/><path d="M5.5 13a7.5 7.5 0 0 1 15 0M2 13a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

export const f1 = (n: number) => Math.round(n * 10) / 10;
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A small label with a dot. */
export const label = (s: string, tag = 'p', id?: string) => `<${tag} class="lbl"${id ? ` id="${id}"` : ''}><span class="dot" aria-hidden="true"></span>${s}</${tag}>`;
/** A section heading row: the label on the left, a quiet aside on the right. */
export const secHead = (id: string, t: string, aside?: string, mb = 32) =>
  `<div class="sec-head" style="margin-bottom:${mb}px"><h2 class="lbl" id="${id}"><span class="dot" aria-hidden="true"></span>${t}</h2>${aside ? `<span class="aside">${aside}</span>` : ''}</div>`;

const CHIP: Record<Status, string> = { changed: 'changed', check: 'check', little: 'low', usual: 'usual' };
/** A status chip. It always carries words, never colour alone. */
export const chip = (status: Status, words: string) => `<span class="chip chip--${CHIP[status]}">${words}</span>`;

/* ---------- the drawn "photo" field: blurred shapes, a warm glow, vertical streaks ---------- */
type Shape = [number, number, number, number, string];
const FIELDS: Record<string, { s: Shape[]; g: [number, number, number][] }> = {
  hero: { s: [[0, 34, 18, 44, 'fa'], [20, 26, 14, 50, 'fb'], [38, 12, 22, 66, 'fb'], [60, 16, 16, 56, 'fc'], [75, 10, 22, 66, 'fd'], [0, 78, 100, 30, 'fb']], g: [[66, 52, 240]] },
  wide: { s: [[4, 30, 14, 60, 'fc'], [22, 36, 16, 50, 'fa'], [44, 40, 14, 40, 'fb'], [62, 34, 12, 52, 'fc'], [78, 46, 10, 32, 'fd'], [0, 82, 100, 30, 'fb']], g: [[80, 50, 200]] },
  band: { s: [[0, 20, 22, 70, 'fb'], [24, 10, 18, 80, 'fd'], [48, 30, 20, 60, 'fa'], [70, 0, 30, 100, 'fc']], g: [[86, 60, 180]] },
  foot: { s: [[0, 10, 26, 90, 'fb'], [30, 30, 18, 70, 'fa'], [56, 0, 20, 100, 'fd'], [80, 20, 20, 80, 'fc']], g: [[18, 70, 220]] },
};
export function field(kind: keyof typeof FIELDS & string) {
  const F = FIELDS[kind];
  const s = F.s.map(([l, t, w, h, v]) => `<i style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;background:var(--${v});opacity:.85"></i>`).join('');
  const g = F.g.map(([l, t, z]) => `<b style="left:${l}%;top:${t}%;width:${z}px;height:${z * 0.6}px"></b>`).join('');
  return `<div class="field" aria-hidden="true">${s}${g}</div>`;
}
export const stripes = (hs = [1, 2, 3, 4, 6, 8, 11, 14, 18]) => `<div class="stripes" aria-hidden="true">${hs.map((h) => `<i style="height:${h}px"></i>`).join('')}</div>`;

/** A progress ring with a number in the middle. */
export function ring(pct: number, size = 64, txt = '') {
  const r = size / 2 - 5, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true" focusable="false"><circle class="bgc" cx="${size / 2}" cy="${size / 2}" r="${r}"/><circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-dasharray="${f1(c * pct)} ${f1(c)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>${txt ? `<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="${size * 0.3}" font-weight="600">${txt}</text>` : ''}</svg>`;
}
/** A drawn voice wave. Decoration only. */
export function wave(n = 46, seed = 3) {
  let s = seed, out = '';
  for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const r = s / 233280; const env = Math.sin((Math.PI * i) / n) * 0.7 + 0.3; out += `<span style="height:${Math.round((18 + r * 82) * env)}%"></span>`; }
  return `<div class="wave" aria-hidden="true">${out}</div>`;
}
