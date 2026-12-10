// Sections of Today and Trends in the Mist look. Built at build time from the loaders.
import { MEASURES } from '@/data/measures';
import type { MetricId } from '@/data/types';
import { getHerWords, getReport, getTasks } from '@/lib/loaders';
import { chip, esc, ico, label, ring, secHead, wave, f1 } from './kit';
import type { Report } from './report';

export async function makeApp(R: Report) {
  const [report, tasks, words] = await Promise.all([getReport(), getTasks(), getHerWords()]);
  const { M, X, WD, DAYS14, MON, today, st } = R;
  const need = tasks.filter((t) => t.status === 'needs-you');

  /* ---------- Today ---------- */
  const todayAside = () => `<div class="glassbox"><p class="k">This morning’s call</p><p class="v">${today.callTime}</p><p class="k" style="margin-top:6px">${today.callMinutes} minutes, ${today.short}</p>${wave(30, 5)}</div>
<a class="glassbox ringbox gb-link" href="#ny-h">${ring(1 / 6, 72, '1')}<div style="flex:1"><p class="k">To watch today</p><p class="v" style="font-size:26px">Her sleep</p><p class="k" style="margin-top:6px">${need.length} things wait for a yes</p></div></a>`;

  const quotes = () => `<ul class="quotes">${report.quotes.map((q) => `<li><q>${esc(q.text)}</q><small>${esc(q.about)}</small></li>`).join('')}</ul>`;
  const glance = () => `<section class="sec mwrap glance" style="margin-top:56px" aria-labelledby="gl-h">
<div class="sec-head" style="margin-bottom:8px"><h2 class="lbl" id="gl-h"><span class="dot" aria-hidden="true"></span>Her last day at a glance</h2><span class="aside">(${X.lastDay.date})</span></div>
<div class="glance-g">${R.bigClock()}
<div class="glance-r"><h3 class="h-l">${report.headline.replace('short nights', '<span class="hl">short nights</span>')}</h3><p class="body">${report.said}</p>${quotes()}${R.seenBy()}</div>
</div></section>`;

  const healthCards = () => `<ul class="cards">${X.todayCards.map((c) => { const m = M[c.id]; return `<li class="hcard h3c${m.status === 'changed' ? ' is-changed' : ''}"><div class="top2"><span>${ico(m.ico)}${m.t}</span>${st(c.id)}</div><p class="val"><b>${c.value}</b><small>${c.unit}</small></p>${R.bullet(c.id)}<p class="cap">${c.caption}</p></li>`; }).join('')}</ul>
<div class="legend"><span><i class="band-k"></i>Her usual</span><span><i class="tick-k"></i>The last six days</span><span><i class="now-k"></i>Today</span></div>`;

  const needsYou = () => `<ul class="tasks">${need.map((t, i) => `<li class="task${i === 0 ? ' first' : ''}"><span class="n"><span>${t.due ?? 'This week'}</span>${ico(t.icon)}</span><h3>${esc(t.title)}</h3><p>${esc(t.detail)}</p><div class="acts">${t.actions.map((a) => `<a class="btn${a.kind === 'primary' ? '' : ' btn--line'}" href="/app/tasks/">${esc(a.label)}</a>`).join('')}</div></li>`).join('')}</ul>`;

  const youMight = () => `<ol class="might">${report.suggestions.map((s, i) => `<li><span class="n">${X.mightWhen[i] ?? ''}</span><h3>${esc(s.text)}</h3><p>${esc(s.why)}</p><a href="${s.href}">${esc(s.link)}${ico('arrow')}</a></li>`).join('')}</ol>`;

  function weekTable() {
    const ids: MetricId[] = ['sleep', 'feeling', 'medicines', 'meals', 'pain', 'out'];
    return `<div class="tbox"><table class="tbl" style="min-width:760px"><caption class="sr">The last seven days beside her usual. Example data.</caption><thead><tr><th scope="col" style="text-align:left;padding-left:14px">Measure</th>${WD.slice(7).map((d, i) => `<th scope="col" class="${i === 6 ? 'today' : ''}">${d} ${DAYS14[7 + i]}</th>`).join('')}<th scope="col" style="text-align:right;padding-right:14px">This week</th></tr></thead><tbody>${ids.map((id) => `<tr><th scope="row"><span>${ico(M[id].ico)}${M[id].t}</span></th>${M[id].v.slice(7).map((x, j) => `<td><span class="cell ${R.cellKind(id, 7 + j)}">${id === 'medicines' ? (x === 2 ? 'Both' : '1 of 2') : x}</span></td>`).join('')}<td class="st">${st(id)}</td></tr>`).join('')}</tbody></table></div>
<div class="legend"><span><i></i>Close to her usual</span><span><i class="l"></i>A little different</span><span><i class="c"></i>Changed, worth a look</span></div>`;
  }

  const todayBody = () => glance()
    + `<section class="sec mwrap" aria-labelledby="hs-h">${secHead('hs-h', 'How she is', '(Each answer on her own usual band)')}${healthCards()}</section>`
    + `<section class="sec mwrap" aria-labelledby="ny-h">${secHead('ny-h', 'Needs you', '(Nothing is booked until someone in the family says yes)')}${needsYou()}</section>`
    + `<section class="sec mwrap" aria-labelledby="cu-h"><div class="sec-head" style="margin-bottom:24px"><h2 class="lbl" id="cu-h"><span class="dot" aria-hidden="true"></span>Coming up</h2><a class="aside" href="/app/calendar/" style="min-height:44px;display:inline-flex;align-items:center">(Open the calendar)</a></div>${R.calStrip()}</section>`
    + `<section class="sec mwrap" aria-labelledby="md-h"><div class="duo"><div><div class="sec-head" style="margin-bottom:20px"><h2 class="lbl" id="md-h"><span class="dot" aria-hidden="true"></span>Medicines</h2><a class="aside" href="/app/medicines/" style="min-height:44px;display:inline-flex;align-items:center">(By the family’s own labels)</a></div>${R.medsList()}</div><div>${secHead('at-h', 'Ask tomorrow', '(On tomorrow’s morning call)', 20)}<div class="askbox">${R.askTomorrow()}</div></div></div></section>`
    + `<section class="sec mwrap" aria-labelledby="wk-h"><div class="sec-head" style="margin-bottom:28px"><h2 class="lbl" id="wk-h"><span class="dot" aria-hidden="true"></span>This week at a glance</h2><a class="aside" href="/app/trends/" style="min-height:44px;display:inline-flex;align-items:center">(See all trends)</a></div>${weekTable()}</section>`
    + `<section class="sec mwrap" aria-labelledby="mi-h">${secHead('mi-h', 'You might', '(Suggestions, never advice)', 36)}${youMight()}</section>`;

  /* ---------- Trends ---------- */
  const trendsAside = () => `<a class="glassbox gb-link" href="#one-h"><span><span class="k" style="display:block">Showing</span><span class="v" style="display:block;font-size:26px;margin-top:4px">The last 14 days</span><span class="k" style="display:block;margin-top:6px">${R.span}</span></span></a>
<a class="glassbox gb-link" href="/app/trends/doctor-visit/"><span><span class="k" style="display:block">For her next appointment</span><span class="v" style="display:block;font-size:24px;margin-top:4px">Doctor-visit page</span></span>${ico('print')}</a>`;

  const lead = () => `<section class="sec mwrap" style="margin-top:56px" aria-labelledby="tw-h"><div class="lead">
<div style="display:flex;flex-direction:column;gap:24px">${label('This week', 'h2', 'tw-h')}<p class="h-l">${X.weekLead.headline.join('<br>')}</p><ul class="chg">${X.weekLead.items.map((c) => `<li class="${c.status === 'changed' ? 'c' : c.status === 'little' ? 'l' : ''}">${ico(c.icon)}<span><b>${c.title}</b>${c.text}</span></li>`).join('')}</ul></div>
<div style="display:flex;flex-direction:column;gap:18px"><div style="display:flex;justify-content:space-between;gap:16px"><span>This week against last week</span><span class="aside">(Averages. Select one to look closer)</span></div>${R.dumbbells(true)}</div></div></section>`;

  function grid() {
    const defs = MEASURES.filter((d) => M[d.id]);
    return `<div class="tbox"><table class="tbl"><caption class="sr">Every answer for 14 days, ${R.span}, beside her usual. Example data.</caption><thead><tr><th scope="col" style="text-align:left;padding-left:14px">Measure</th>${DAYS14.map((d, i) => `<th scope="col" class="${i === 13 ? 'today' : ''}">${WD[i]}<br>${d}</th>`).join('')}<th scope="col" style="text-align:right;padding-right:14px">Her usual</th></tr></thead><tbody>${defs.map((d) => `<tr><th scope="row">${R.mlink(d.id, `<span>${ico(d.icon)}${d.label}</span>`)}</th>${M[d.id].v.map((x, j) => `<td><span class="cell ${R.cellKind(d.id, j)}">${d.id === 'medicines' ? (x === 2 ? 'Both' : '1') : x}</span></td>`).join('')}<td class="st" style="color:var(--muted);white-space:nowrap">${M[d.id].usualWords}</td></tr>`).join('')}</tbody></table></div>
<div class="legend"><span><i></i>Close to her usual</span><span><i class="l"></i>A little different</span><span><i class="c"></i>Changed, worth a look</span><span>Medicines: pill times she said yes to, of 2. Select a measure to look closer.</span></div>`;
  }

  const wkFigure = (id: MetricId): [string, string] => {
    const v = M[id].v, a = v.slice(0, 7), b = v.slice(7);
    const avg = (x: number[]) => f1(x.reduce((p, q) => p + q, 0) / x.length);
    if (id === 'out') return [`${a.filter((x) => x > 0).length} days`, `${b.filter((x) => x > 0).length} days`];
    if (id === 'falls') return [a.some((x) => x > 0) ? String(a.reduce((p, q) => p + q, 0)) : 'None', b.some((x) => x > 0) ? String(b.reduce((p, q) => p + q, 0)) : 'None'];
    return [String(avg(a)), String(avg(b))];
  };
  const latest = (id: MetricId) => {
    const v = M[id].v[13];
    if (id === 'medicines') return `${v} of 2`;
    if (id === 'falls') return M[id].v.some((x) => x > 0) ? String(M[id].v.reduce((p, q) => p + q, 0)) : 'None';
    return String(v);
  };
  const herWordsFor = (id: MetricId) => words.filter((w) => w.metric === id).sort((a, b) => b.date.localeCompare(a.date))
    .find((w) => !(id === 'medicines' && !w.source)) ?? words.find((w) => w.metric === id);

  function panel(id: MetricId) {
    const d = MEASURES.find((x) => x.id === id)!, m = M[id];
    let chart = '';
    const alt = `${m.t} for 14 days. ${m.note}`;
    if (d.kind === 'line') chart = R.bandLine(id, { w: 880, h: 330, y: d.y, step: d.step, from: X.changeFrom[id], notes: X.chartNotes[id], alt });
    if (d.kind === 'bars') chart = R.barChart(id, { w: 880, h: 240, hi: d.hi, alt });
    if (d.kind === 'pills') chart = `<div class="pillbig"><div class="pb-rows" aria-hidden="true"><span>Morning</span><span>Evening</span></div><div>${R.waffle().html}</div></div><div class="pb-days" aria-hidden="true"><span>${WD[0]} ${DAYS14[0]}</span><span>${WD[13]} ${DAYS14[13]}</span></div>`;
    if (d.kind === 'count') chart = `<ol class="nofall" aria-label="No falls on any of the 14 days">${DAYS14.map((dd, i) => `<li><span>${ico(M[id].v[i] ? 'walk' : 'check')}</span><small>${WD[i]} ${dd}</small></li>`).join('')}</ol>`;
    let wk = wkFigure(id);
    if (id === 'medicines') {
      const ev = (days: typeof R.pill14) => { const asked = days.filter((x) => x.evening !== 'later' && x.evening !== 'no-call'); return `${asked.filter((x) => x.evening === 'yes').length} of ${asked.length}`; };
      wk = [ev(R.pill14.slice(0, 7)), ev(R.pill14.slice(7))];
    }
    const w = herWordsFor(id);
    return `<div class="mp mp-${id}" id="m-${id}"><div class="mp-side"><p class="bt-k">${ico(d.icon)}${d.label}</p><p class="mp-v">${latest(id)}<small>${d.nowUnit}</small></p>
<dl><div><dt>Her usual</dt><dd>${m.usualWords}</dd></div><div><dt>Last week</dt><dd>${wk?.[0] ?? ''} <small>${d.weekUnit}</small></dd></div><div><dt>This week</dt><dd><b>${wk?.[1] ?? ''}</b> <small>${d.weekUnit}</small></dd></div><div><dt>Status</dt><dd>${st(id)}</dd></div></dl>
<p class="body-s">${m.note}</p>${w ? `<blockquote class="pq">“${esc(w.text)}”<small>${w.day.replace(/^(\w+) /, (x, a) => ({ Mon: 'Monday ', Tue: 'Tuesday ', Wed: 'Wednesday ', Thu: 'Thursday ', Fri: 'Friday ', Sat: 'Saturday ', Sun: 'Sunday ' } as Record<string, string>)[a] ?? x)}, ${w.source ? `on the ${w.source}` : 'on the call'}</small></blockquote>` : ''}</div>
<div class="mp-chart">${chart}${id === 'sleep' ? R.eventsLane() : ''}</div></div>`;
  }
  const addPanel = () => `<div class="mp mp-add" id="m-add"><div class="mp-side"><p class="bt-k">${ico('plus')}Add a measure</p><p class="h-s">Every question on her call can get its own tab.</p><p class="body-s">Add a question, choose how her answers are shown, and it appears here, in the two-week table and on the Today page. Her usual is worked out from her own answers over the first two weeks.</p></div>
<form class="addm" action="/app/settings/" method="get"><label for="nq">The question Ion asks</label><input id="nq" name="q" type="text" placeholder="For example, did you get out into the garden today?">
<fieldset><legend>Show her answers as</legend>
<label class="opt"><input type="radio" name="kind" value="number" checked><span><b>A number</b><small>Hours, cups, a score out of 10. Drawn as a line against her usual.</small></span></label>
<label class="opt"><input type="radio" name="kind" value="yes-no"><span><b>Yes or no</b><small>Drawn as a row of days, like pill times.</small></span></label>
<label class="opt"><input type="radio" name="kind" value="words"><span><b>Her words only</b><small>Kept as she said them, no chart.</small></span></label>
</fieldset><button class="btn btn--acc" type="submit">Add to her calls</button><p class="fine">Example only: this opens Call settings. Ion asks it in its own gentle way. She can always skip it.</p></form></div>`;
  function switcher() {
    const defs = MEASURES.filter((d) => M[d.id]);
    const tabs = defs.map((d, i) => `<input type="radio" name="ms" id="ms-${d.id}"${i === 0 ? ' checked' : ''}><label for="ms-${d.id}">${ico(d.icon)}${d.label}${M[d.id].status !== 'usual' ? '<i class="tdot" aria-hidden="true"></i><span class="sr"> (changed)</span>' : ''}</label>`).join('')
      + `<input type="radio" name="ms" id="ms-add"><label for="ms-add" class="addtab">${ico('plus')}Add a measure</label>`;
    const css = defs.map((d) => d.id as string).concat('add').map((id) => `#ms-${id}:checked~.mpanels .mp-${id}`).join(',') + '{display:grid}';
    return `<style>${css}</style><div class="msw"><fieldset class="mtabs"><legend class="sr">Choose a measure</legend>${tabs}<div class="mpanels">${defs.map((d) => panel(d.id)).join('')}${addPanel()}</div></fieldset></div>`;
  }
  const wordsSec = () => {
    const list = [...words].filter((w) => w.date >= '2026-11-21').sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
    return `<section class="sec mwrap" aria-labelledby="wd-h"><div class="lead">
<div style="display:flex;flex-direction:column;gap:24px">${label('Her words', 'h2', 'wd-h')}<p class="h-l">Kept as she<br>said them.</p><p class="body-s" style="max-width:420px">Every answer is kept in her own words, so you can read the day, not only the number.</p></div>
<div><table class="words"><caption class="sr">Her words from recent calls, newest first</caption><thead><tr><th scope="col">Day</th><th scope="col">About</th><th scope="col">She said</th></tr></thead><tbody>${list.map((w) => `<tr><td class="d">${w.day}</td><td class="m">${M[w.metric]?.t ?? w.metric}</td><td class="q">“${esc(w.text)}”${w.source ? `<small class="src"> ${w.source}</small>` : ''}</td></tr>`).join('')}</tbody></table></div>
</div></section>`;
  };
  const doc = () => `<section class="sec mwrap" id="doc" aria-labelledby="dc-h"><div class="lead">
<div style="display:flex;flex-direction:column;gap:24px">${label('For her next appointment', 'h2', 'dc-h')}<p class="h-l">Thirty days<br>on one sheet.</p><p class="body-s" style="max-width:420px">A plain summary to print or show on a phone. Her answers, not a diagnosis.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn--acc" href="/app/trends/doctor-visit/">${ico('print')}Open the doctor-visit page</a></div></div>
<div>${R.docSheet()}</div></div></section>`;

  const trendsBody = () => lead()
    + `<section class="sec mwrap" aria-labelledby="gr-h">${secHead('gr-h', 'Two weeks, every answer', '(Scroll sideways on a small screen)', 28)}${grid()}</section>`
    + `<section class="sec mwrap" aria-labelledby="one-h">${secHead('one-h', 'One measure at a time', `(${MEASURES.length} measures from her calls)`, 20)}${switcher()}</section>`
    + wordsSec() + doc();

  return { todayAside, todayBody, trendsAside, trendsBody, chip, MON };
}
