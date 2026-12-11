// The charts and small blocks of Today, Trends and the home page in the Mist look.
// makeReport() reads the family's data through the loaders once and returns drawing functions bound to it.
// Each function returns an HTML or SVG string, drawn at build time. No chart library.
import { MEASURES, type MeasureDef } from '@/data/measures';
import type { MetricId, Status } from '@/data/types';
import { getAskTomorrow, getCalendar, getFamily, getMedicines, getMetrics, getReminders, getReportExtras, getToday, getViewer, lastDays, pillCounts, pillDays } from '@/lib/loaders';
import { chip, f1, ico, esc } from './kit';

export interface Measure {
  id: MetricId; def: MeasureDef; t: string; ico: string; v: number[]; usual: number; higher: boolean;
  status: Status; st: string; note: string; range?: [number, number]; scale: [number, number]; usualWords: string;
}
const STATUS_WORDS: Record<Status, string> = { changed: 'Changed', check: 'Check', little: 'A little different', usual: 'As usual' };
const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export async function makeReport() {
  const [metrics, X, today, family, viewer, cal, rems, asks, meds] = await Promise.all([
    getMetrics(), getReportExtras(), getToday(), getFamily(), getViewer(), getCalendar(), getReminders(), getAskTomorrow(), getMedicines(),
  ]);
  const pts14 = lastDays(metrics[0], 14);
  const dates = pts14.map((p) => new Date(p.date + 'T12:00:00Z'));
  const WD = dates.map((d) => d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }));
  const DAYS14 = dates.map((d) => d.getUTCDate());
  const MON = dates.map((d) => d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }));
  const span = `${MON[0]} ${DAYS14[0]} to ${MON[13]} ${DAYS14[13]}`;

  const M = {} as Record<MetricId, Measure>;
  for (const def of MEASURES) {
    const s = metrics.find((m) => m.id === def.id);
    if (!s) continue;
    M[def.id] = {
      id: def.id, def, t: def.label, ico: def.icon, v: lastDays(s, 14).map((p) => p.value ?? 0), usual: s.usual, higher: s.higherIsBetter,
      status: s.status, st: s.statusLabel ?? STATUS_WORDS[s.status], note: s.note, range: X.usualRange[def.id], scale: def.scale ?? [s.min, s.max],
      usualWords: X.usualWords[def.id],
    };
  }
  const st = (id: MetricId) => chip(M[id].status, M[id].st);

  /** How a day compares with her usual, for the table cells: c changed, l a little different, z nothing to see, '' as usual. */
  function cellKind(id: MetricId, i: number) {
    const m = M[id], v = m.v[i];
    if (id === 'falls') return 'z';
    if (id === 'out') return v === 0 ? 'z' : '';
    if (id === 'medicines') return v < 2 ? 'c' : '';
    const off = m.def.kind === 'line' && m.range ? (m.higher ? v < m.range[0] : v > m.range[1]) : (m.higher ? v < m.usual : v > m.usual);
    return off ? (m.status === 'changed' ? 'c' : 'l') : '';
  }

  /* ---------- bullet: her usual band, the last six days as ticks, today as a dot ---------- */
  function bullet(id: MetricId, o: { ticks?: boolean; scale?: boolean } = {}) {
    const m = M[id], [lo, hi] = m.scale, [ra, rb] = m.range ?? [m.usual, m.usual], v = m.v;
    const P = (x: number) => f1(((x - lo) / (hi - lo)) * 100);
    const ticks = o.ticks === false ? '' : v.slice(-7, -1).map((x) => `<i class="bt" style="left:${P(x)}%"></i>`).join('');
    return `<div class="bul${m.status !== 'usual' ? ' is-off' : ''}" role="img" aria-label="${m.t}: today ${v[13]}, her usual ${ra === rb ? ra : `${ra} to ${rb}`}.">
<div class="track"><span class="band" style="left:${P(ra) - (ra === rb ? 1.5 : 0)}%;width:${Math.max(P(rb) - P(ra), 3)}%"></span>${ticks}<b class="bd" style="left:${P(v[13])}%"></b></div>
${o.scale === false ? '' : `<div class="bscale"><span>${lo}</span><span class="bu" style="left:${f1((P(ra) + P(rb)) / 2)}%">Her usual</span><span>${hi}</span></div>`}</div>`;
  }

  /* ---------- the call as a timeline of topics, with her words pinned where she said them ---------- */
  function callTimeline() {
    const P = (s: number) => f1((s / 360) * 100);
    const segs = X.callTopics.map(([t, a, b]) => `<li class="seg${X.callHot.includes(t) ? ' hot' : ''}" style="left:${P(a)}%;width:${P(b - a)}%"><span class="${b - a >= 35 ? '' : 'sr'}">${t}</span><span class="sr">, ${mmss(a)} to ${mmss(b)}</span></li>`).join('');
    const pin = ([s, q, t]: [number, string, string], flip = false) => `<li class="pin${flip ? ' flip' : ''}" style="left:${P(s)}%"><q>${q}</q><small>${mmss(s)}, ${t}</small></li>`;
    const top = X.callPins.filter((_, i) => i % 2 === 0).map((p) => pin(p)).join('');
    const bot = X.callPins.filter((_, i) => i % 2 === 1).map((p) => pin(p, p[0] > 280)).join('');
    return `<figure class="ctl">
<figcaption class="sr">This morning’s call took ${today.callMinutes} minutes. Ion asked about sleep, feeling, medicines, meals and drinks, pain and falls, then anything new and a story. Her words are pinned where she said them.</figcaption>
<ol class="pins top">${top}</ol><ol class="segs">${segs}</ol><ol class="pins bot">${bot}</ol>
<div class="ticks" aria-hidden="true">${[0, 60, 120, 180, 240, 300, 360].map((s) => `<span style="left:${P(s)}%">${mmss(s)}</span>`).join('')}</div></figure>`;
  }

  /* ---------- this week against last week, one row per measure ---------- */
  const mlink = (id: string, inner: string) => `<a class="mlink" href="#m-${id}" data-m="${id}">${inner}</a>`;
  function dumbbells(link = false) {
    const rows = MEASURES.filter((d) => d.compare && M[d.id]).map((d) => {
      const m = M[d.id], [lo, hi] = m.scale, a = avg(m.v.slice(0, 7)), b = avg(m.v.slice(7));
      const P = (x: number) => f1(((x - lo) / (hi - lo)) * 100), [ra, rb] = m.range ?? [m.usual, m.usual];
      const l = Math.min(P(a), P(b)), w = Math.abs(P(a) - P(b));
      const name = `${ico(m.ico)}${m.t}`;
      return `<li class="db${Math.abs(a - b) >= 0.4 ? ' moved' : ''}"><span class="dl">${link ? mlink(d.id, name) : name}</span>
<span class="dtrack" aria-hidden="true"><span class="band" style="left:${P(ra) - (ra === rb ? 1 : 0)}%;width:${Math.max(P(rb) - P(ra), 2)}%"></span><span class="bar" style="left:${l}%;width:${w}%"></span><i class="was" style="left:${P(a)}%"></i><b class="now" style="left:${P(b)}%"></b></span>
<span class="dv"><span>${f1(a)}</span><span class="to">to</span><b>${f1(b)}</b><small>${d.weekUnit}</small></span></li>`;
    }).join('');
    return `<ul class="dbs" aria-label="Average for last week, ${MON[0]} ${DAYS14[0]} to ${DAYS14[6]}, and this week, ${MON[7]} ${DAYS14[7]} to ${DAYS14[13]}">${rows}</ul>
<div class="legend"><span><i class="was-k"></i>Last week</span><span><i class="now-k"></i>This week</span><span><i class="band-k"></i>Her usual</span></div>`;
  }

  /* ---------- pill times as a waffle: two squares a day ---------- */
  function waffle() {
    const days = pillDays(lastDays(metrics.find((m) => m.id === 'medicines')!, 14));
    const c = pillCounts(days);
    const k = (a: string) => (a === 'yes' ? 'yes' : a === 'two' ? 'two' : a === 'later' ? 'later' : 'no');
    const word: Record<string, string> = { yes: 'she said yes', two: 'two different answers', later: 'not asked yet', no: 'she said no or was not sure' };
    const cells = days.map((d, i) => `<li class="w ${k(d.morning)}" title="${WD[i]} ${DAYS14[i]} morning: ${word[k(d.morning)]}"></li><li class="w ${k(d.evening)}" title="${WD[i]} ${DAYS14[i]} evening: ${word[k(d.evening)]}"></li>`).join('');
    return { html: `<ol class="waf" role="img" aria-label="Pill times over 14 days: she said yes to ${c.timesYes} of the ${c.times} she was asked about.${c.two ? ' One evening has two different answers.' : ''} Tonight has not been asked yet.">${cells}</ol>
<div class="legend"><span><i class="yes-k"></i>She said yes</span><span><i class="two-k"></i>Two different answers</span><span><i class="later-k"></i>Not asked yet</span></div>`, counts: c };
  }

  /* ---------- a line with her usual band and notes ---------- */
  function bandLine(id: MetricId, o: { vals?: (number | null)[]; w?: number; h?: number; y?: [number, number]; step?: number; from?: number; notes?: [number, string, number][]; nolab?: boolean; nodots?: boolean; every?: number; labels?: string[]; alt: string; range?: [number, number] }) {
    const v = o.vals ?? M[id].v, n = v.length, w = o.w ?? 960, h = o.h ?? 320, L = 36, R = 18, T = 40, Bm = 36;
    const [lo, hi] = o.y ?? M[id].scale, [ra, rb] = o.range ?? M[id].range ?? [M[id].usual, M[id].usual];
    const Xp = (i: number) => L + (i * (w - L - R)) / (n - 1), Y = (x: number) => T + (1 - (x - lo) / (hi - lo)) * (h - T - Bm);
    let g = '';
    for (let x = lo; x <= hi; x += o.step ?? 1) g += `<line class="grid" x1="${L}" x2="${w - R}" y1="${f1(Y(x))}" y2="${f1(Y(x))}"/><text x="${L - 10}" y="${f1(Y(x) + 4)}" text-anchor="end">${x}</text>`;
    g += `<rect class="uband" x="${L}" y="${f1(Y(rb))}" width="${w - L - R}" height="${f1(Math.max(Y(ra) - Y(rb), 3))}"/>${o.nolab ? '' : `<text class="ulab" x="${w - R - 6}" y="${f1(Y(rb) - 7)}" text-anchor="end">Her usual, ${ra === rb ? ra : `${ra} to ${rb}`}</text>`}`;
    // A missed call leaves a gap in the line rather than a made-up value.
    const pts = v.map((x, i) => (x == null ? null : [f1(Xp(i)), f1(Y(x))]));
    const runs = (from: number) => { const out: number[][][] = [[]]; pts.slice(from).forEach((p) => { if (p) out[out.length - 1].push(p); else if (out[out.length - 1].length) out.push([]); }); return out.filter((r) => r.length > 1); };
    for (const r of runs(0)) g += `<polyline class="ln" points="${r.map((p) => p.join(',')).join(' ')}"/>`;
    if (o.from != null) for (const r of runs(o.from - 1)) g += `<polyline class="lnf" points="${r.map((p) => p.join(',')).join(' ')}"/>`;
    for (const [i, t, dy] of o.notes ?? []) {
      const p = pts[i]; if (!p) continue;
      const [x, y] = p; const ty = f1(y + dy);
      g += `<line class="nl" x1="${x}" y1="${f1(y + (dy < 0 ? -9 : 9))}" x2="${x}" y2="${f1(ty + (dy < 0 ? 6 : -16))}"/><text class="nt" x="${x}" y="${ty}" text-anchor="middle">${t}</text>`;
    }
    pts.forEach((p, i) => { const f = o.from != null && i >= o.from; if (!p || (o.nodots && !f)) return; g += `<circle class="${f ? 'dtf' : 'dt'}" cx="${p[0]}" cy="${p[1]}" r="${f ? 5.5 : 3.8}"/>`; });
    const labs = o.labels ?? v.map((_, i) => `${WD[i]} ${DAYS14[i]}`);
    labs.forEach((t, i) => { if (i % (o.every ?? 1) === 0 || i === n - 1) g += `<text x="${f1(Xp(i))}" y="${h - 8}" text-anchor="middle">${t}</text>`; });
    return `<svg class="chart bandline" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.alt)}">${g}</svg>`;
  }

  /* ---------- a count per day as bars, with her usual as a line ---------- */
  function barChart(id: MetricId, o: { w?: number; h?: number; hi?: number; alt: string }) {
    const m = M[id], vals = m.v, w = o.w ?? 420, h = o.h ?? 150, L = 8, R = 8, T = 22, B = 24;
    const hi = o.hi ?? Math.max(...vals, m.usual) + 1;
    const Xp = (i: number) => L + ((i + 0.5) * (w - L - R)) / vals.length, Y = (v: number) => T + (1 - v / hi) * (h - T - B);
    const bw = ((w - L - R) / vals.length) * 0.56;
    let g = `<line class="grid" x1="${L}" x2="${w - R}" y1="${f1(Y(0))}" y2="${f1(Y(0))}"/>`;
    vals.forEach((v, i) => {
      const k = cellKind(id, i), y = v === 0 ? Y(0) - 2 : Y(v);
      g += `<rect class="${k === 'c' || k === 'l' ? 'barf' : 'bar'}" x="${f1(Xp(i) - bw / 2)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(Y(0) - y)}" rx="3"/>`;
    });
    g += `<line class="u" x1="${L}" x2="${w - R}" y1="${f1(Y(m.usual))}" y2="${f1(Y(m.usual))}"/>`;
    g += `<text x="${L}" y="${h - 6}">${MON[0]} ${DAYS14[0]}</text><text x="${w - R}" y="${h - 6}" text-anchor="end">${MON[13]} ${DAYS14[13]}</text>`;
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.alt)}">${g}</svg>`;
  }

  /** Icons on a lane under a chart: what happened on her calls. */
  const eventsLane = (n = 14) => `<ol class="lane" aria-label="What happened, from her calls">${X.callEvents.map(([i, ic, t]) => `<li style="left:${f1(((i + 0.5) / n) * 100)}%">${ico(ic)}<span>${t}</span></li>`).join('')}</ol>`;

  /* ---------- who has read today's report ---------- */
  const fam = family.map((p) => ({ id: p.id, n: p.short, r: p.relation + (p.id === viewer.id ? ', you' : ''), i: p.short.charAt(0), seen: X.seenAt[p.id] ?? null }));
  const avatar = (p: (typeof fam)[number], big = false) => `<span class="av${big ? ' big' : ''}${p.seen ? '' : ' unseen'}" aria-hidden="true">${p.i}</span>`;
  const seenNames = fam.filter((p) => p.seen).map((p) => p.n);
  const seenBy = () => `<div class="seen"><span class="avs">${fam.map((p) => avatar(p)).join('')}</span><span>Seen by ${seenNames.join(' and ')}</span></div>`;
  const familyList = () => `<ul class="fam">${fam.map((p) => `<li>${avatar(p, true)}<div><b>${p.n}</b><small>${p.r}</small></div><span class="${p.seen ? 'ok' : 'not'}">${p.seen ? `Read today’s report at ${p.seen}` : 'Not read yet'}</span></li>`).join('')}</ul>`;

  /* ---------- the next seven days ---------- */
  function calStrip() {
    const start = new Date(today.iso + 'T12:00:00Z');
    const KIND: Record<string, string> = { call: 'phone', appointment: 'car', visit: 'users', refill: 'pill' };
    const evening = rems.find((r) => r.spokenBy === 'evening-reminder' && r.active);
    const days = Array.from({ length: 7 }, (_, k) => {
      const d = new Date(start.getTime() + k * 86400000), iso = d.toISOString().slice(0, 10);
      const items: [string, string, string, string][] = cal.filter((c) => c.date === iso).map((c) => [
        KIND[c.kind] ?? 'note', c.time ?? c.note ?? '', c.kind === 'call' ? 'Morning call' : c.title,
        c.kind === 'call' && k === 0 ? 'done' : /not yet set|due/i.test(`${c.note ?? ''} ${c.title}`) ? 'need' : '',
      ]);
      if (!items.some((x) => x[2] === 'Morning call')) items.unshift(['phone', '9:00 AM', 'Morning call', '']);
      if (k === 0 && evening) items.push(['bell', evening.when.replace(/^Every day, /, ''), 'Evening pills reminder', '']);
      return { d: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }), n: d.getUTCDate(), today: k === 0, items };
    });
    return `<ol class="cal" aria-label="The next seven days">${days.map((d) => `<li class="${d.today ? 'today' : ''}"><p class="cd"><span>${d.d}</span><b>${d.n}</b></p><ul>${d.items.map(([ic, tm, t, k]) => `<li class="ci ${k}">${ico(ic)}<span><small>${tm}</small>${t}${k === 'need' ? '<em>Needs a yes</em>' : k === 'done' ? '<em class="dn">Done</em>' : ''}</span></li>`).join('')}</ul></li>`).join('')}</ol>`;
  }

  /* ---------- questions for tomorrow's call ---------- */
  function askTomorrow() {
    const q = asks.filter((a) => a.status === 'queued');
    return `<form class="ask" action="/app/ask/" method="get">
<label for="askq">Add a question for tomorrow’s call</label>
<div class="askrow"><input id="askq" name="q" type="text" placeholder="For example, did you enjoy the drive?"><button class="btn btn--acc" type="submit">Add</button></div>
</form>
<ul class="askl">${q.map((a) => `<li><span class="aq">${esc(a.text)}</span><small>Added by ${a.by}</small></li>`).join('')}</ul>
<p class="fine">Ion asks it in its own gentle way. She can skip it.</p>`;
  }

  /* ---------- medicines by the family's own labels ---------- */
  function medsList() {
    const days = pillDays(lastDays(metrics.find((m) => m.id === 'medicines')!, 8)).slice(0, 7);
    const c = pillCounts(days);
    const refill = meds.find((m) => m.refillDaysLeft != null);
    const nm = meds.filter((m) => m.when === 'morning').length, ne = meds.filter((m) => m.when === 'evening').length;
    const evOk = c.eveningYes === c.evenings;
    return `<ul class="meds">
<li><div><b>Morning pills</b><small>${nm} pills, asked on the morning call</small></div><span class="dots" role="img" aria-label="Yes on ${c.morningYes} of the last ${c.mornings} mornings">${days.map((d) => `<i class="${d.morning === 'yes' ? 'y' : 't'}"></i>`).join('')}</span>${chip(c.morningYes === c.mornings ? 'usual' : 'check', c.morningYes === c.mornings ? 'As usual' : 'Check')}</li>
<li><div><b>Evening pills</b><small>${ne} pills, Ion reminds her at 6:00 PM</small></div><span class="dots" role="img" aria-label="Yes on ${c.eveningYes} of the last ${c.evenings} evenings.${c.two ? ' One evening has two different answers.' : ''}">${days.map((d) => `<i class="${d.evening === 'yes' ? 'y' : 't'}"></i>`).join('')}</span>${chip(evOk ? 'usual' : 'check', evOk ? 'As usual' : 'Check')}</li>
${refill ? `<li><div><b>${refill.label}</b><small>About ${refill.refillDaysLeft} days left</small></div><span class="left" role="img" aria-label="About ${refill.refillDaysLeft} of 30 days left"><i style="width:${Math.round(((refill.refillDaysLeft ?? 0) / 30) * 100)}%"></i></span><span class="chip chip--check">Refill by Mon</span></li>` : ''}
</ul>`;
  }

  /* ---------- the doctor-visit sheet, as a preview ---------- */
  function docSheet() {
    const s30 = lastDays(metrics.find((m) => m.id === 'sleep')!, 30);
    const p30 = pillCounts(pillDays(lastDays(metrics.find((m) => m.id === 'medicines')!, 30)));
    const notice = X.doctorSheet.noticed.map(([k, t]) => [k, k === 'Medicines' ? `Yes at ${p30.timesYes} of ${p30.times} pill times she was asked about.${p30.two ? ' One evening has two different answers.' : ''}` : t]);
    const chart = bandLine('sleep', { vals: s30.map((p) => p.value), w: 520, h: 150, y: [4, 9], step: 5, every: 29, labels: s30.map((p) => p.label), from: 27, nodots: true, nolab: true, alt: 'Sleep for 30 days. About 7.5 hours, then about 5.5 for the last four nights.' });
    return `<article class="sheet" aria-label="Preview of the doctor-visit page, example data">
<header><b>${X.doctorSheet.title}</b><span>${X.doctorSheet.span}</span></header>
<p class="sh-l">What the family noticed</p>
<ul>${notice.map(([k, t]) => `<li><b>${k}</b>${t}</li>`).join('')}</ul>
<div class="sh-ch">${chart}</div>
<p class="sh-l">Questions you might ask</p>
<ul>${X.doctorSheet.ask.map((q) => `<li>${q}</li>`).join('')}</ul>
<footer>From I-on daily calls. Her own answers, not a medical record.</footer></article>`;
  }

  /* ---------- her last day on a big 24 hour clock, labelled on the drawing ---------- */
  function bigClock() {
    const D = X.lastDay, W = 860, Hh = 640, cx = W / 2, cy = Hh / 2, R = 236, RS = 160;
    const ang = (h: number) => (h / 24) * Math.PI * 2 - Math.PI / 2;
    const pt = (h: number, r: number) => [f1(cx + Math.cos(ang(h)) * r), f1(cy + Math.sin(ang(h)) * r)];
    const arc = (h1: number, h2: number, r: number) => { const [x1, y1] = pt(h1, r), [x2, y2] = pt(h2, r); const large = (h2 - h1 + 24) % 24 > 12 ? 1 : 0; return `M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2}`; };
    let g = `<circle cx="${cx}" cy="${cy}" r="${R}" class="bc-base"/><path d="${arc(0, D.now, R)}" class="bc-past"/><path d="${arc(D.now, 24, R)}" class="bc-later"/>`;
    for (let h = 0; h < 24; h++) { const big = h % 6 === 0; const [x1, y1] = pt(h, R - 14 - (big ? 8 : 0)), [x2, y2] = pt(h, R - 14); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bc-tk${big ? ' big' : ''}"/>`; }
    ([[0, 'Midnight'], [6, '6 AM'], [12, 'Noon'], [18, '6 PM']] as [number, string][]).forEach(([h, t]) => { const [x, y] = pt(h, h % 12 ? R - 56 : R - 36); g += `<text x="${x}" y="${f1(y + 5)}" text-anchor="middle" class="bc-h">${t}</text>`; });
    g += `<path d="${arc(D.sleep.from, D.sleep.to, RS)}" class="bc-sleep"/>`;
    for (const mk of D.marks) {
      const r = mk.ring === 'sleep' ? RS : R;
      const [mx, my] = pt(mk.at, r), [ex, ey] = pt(mk.at, R + 34);
      const right = Math.cos(ang(mk.at)) >= 0, lx = right ? ex + 18 : ex - 18, ly = ey + mk.dy;
      if (mk.kind) g += `<circle cx="${mx}" cy="${my}" r="${mk.kind === 'call' ? 14 : 10}" class="bc-e e-${mk.kind}"/>`;
      g += `<polyline points="${mx},${my} ${ex},${f1(ly)} ${f1(lx - (right ? 8 : -8))},${f1(ly)}" class="bc-ld"/>`;
      g += `<text x="${f1(lx)}" y="${f1(ly - 3)}" text-anchor="${right ? 'start' : 'end'}" class="bc-t1">${mk.time}</text><text x="${f1(lx)}" y="${f1(ly + 17)}" text-anchor="${right ? 'start' : 'end'}" class="bc-t2">${mk.text}</text>`;
    }
    g += `<text x="${cx}" y="${cy - 56}" text-anchor="middle" class="bc-k">Last night</text><text x="${cx}" y="${cy + 34}" text-anchor="middle" class="bc-big">${D.sleep.hours}</text><text x="${cx}" y="${cy + 64}" text-anchor="middle" class="bc-sm">hours of sleep</text>`;
    const title = `Her last day on a 24 hour clock. ${D.marks.map((m) => `${m.time}: ${m.text}.`).join(' ')} About ${D.sleep.hours} hours of sleep.`;
    return `<figure class="bclock"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-labelledby="bc-t"><title id="bc-t">${esc(title)}</title>${g}</svg>
<figcaption class="bc-key"><span><i class="k-past"></i>So far today</span><span><i class="k-later"></i>Later today</span><span><i class="k-sleep"></i>Sleep, as she told it</span></figcaption>
<ol class="bc-list" aria-hidden="true">${D.marks.map((m) => `<li class="${m.kind ?? 'sl'}"><b>${m.time}</b><span>${m.text}</span></li>`).join('')}</ol></figure>`;
  }

  /** Her pill answers for the last 14 days, day by day. */
  const pill14 = pillDays(lastDays(metrics.find((m) => m.id === 'medicines')!, 14));

  return { M, MEASURES, pill14, WD, DAYS14, MON, span, X, today, st, cellKind, bullet, callTimeline, dumbbells, mlink, waffle, bandLine, barChart, eventsLane, seenBy, familyList, calStrip, askTomorrow, medsList, docSheet, bigClock };
}
export type Report = Awaited<ReturnType<typeof makeReport>>;
