// Sections of the home page in the Mist look, built at build time from site copy (site.ts) and the example family.
import { CARE_FIRST, CARE_POINTS, DAY, FAQS, GETS, PARENT_POINTS, TOPICS, WHY, sourceLine, type SiteSource } from '@/data/site';
import { getParent, getReport, getTasks, getToday } from '@/lib/loaders';
import { disc, esc, field, ico, label, stripes, wave } from './kit';
import type { Report } from './report';

export async function makeHome(R: Report) {
  const [parent, report, tasks, today] = await Promise.all([getParent(), getReport(), getTasks(), getToday()]);
  const { M, st } = R;
  const her = parent.short;

  const callCard = () => `<div class="call" role="group" aria-label="A sample call, example">
<div class="call-top"><span class="live"><i aria-hidden="true"></i>Ion calling ${her}</span><span class="hs">9:01 AM</span></div>
${wave(44, 7)}
<p class="bub bub--ion"><small>Ion</small>Good morning, ${her}. How did you sleep?</p>
<p class="bub bub--her"><small>${her}</small>${report.quote}</p></div>`;

  const hero = () => `<div class="ph dark heroA mwrap">${field('hero')}
<div class="grid4">
<h1>Know how Mom is really doing, every day.</h1>
<div class="side">
<p class="mlede">A short, friendly phone call each morning. A plain report for the family, in her own words.</p>
<ul class="dotlist" aria-label="What the family gets">${GETS.map((g) => `<li><span>${g.label} <small>${g.text.charAt(0).toLowerCase() + g.text.slice(1)}</small></span><span class="dot" aria-hidden="true"></span></li>`).join('')}</ul>
<a class="bcard" href="#waitlist">Join the waitlist${disc}</a>
</div>
<p class="meta hs"><span>(Any ordinary phone)</span><span>(Nothing to set up)</span><span>(In development)</span></p>
<div class="callwrap"><a class="bcard bcard--glass" href="/app/">See the example app${disc}</a>${callCard()}</div>
</div>${stripes()}</div>`;

  const idea = () => `<section class="sec sec--first mwrap" aria-labelledby="cm-h"><div class="split" style="margin-bottom:56px">
<div style="display:flex;flex-direction:column;gap:28px">${label('The big idea')}<h2 id="cm-h" class="h-xl">One call a day.<br>Her own words.<br><span class="hl">A plain report.</span></h2></div>
<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:18px"><p class="body">${today.callMinutes} minutes on an ordinary phone. Ion asks about the everyday things, listens, asks one gentle follow-up, and moves on. Here is this morning’s example call, topic by topic.</p><p class="aside">(Example call, ${today.short})</p></div></div>
${R.callTimeline()}</section>`;

  function reportCard() {
    const rows: [keyof typeof M, string][] = [['sleep', '5.5 hours'], ['feeling', '6 of 10'], ['pain', '4 of 10'], ['meals', '3 meals']];
    const next = tasks.filter((t) => t.status === 'needs-you');
    return `<article class="report r3" aria-label="A sample family report, example data">
<div class="report-h"><span>${her}, ${today.short.split(' ')[0]} 9:08 AM</span>${R.seenBy()}</div>
<div class="report-b"><h3>${report.headline}</h3>
<div class="r3rows">${rows.map(([id, v]) => `<div class="r3row"><span class="rl">${ico(M[id].ico)}<span><small>${M[id].t}</small><b>${v}</b></span></span>${R.bullet(id, { scale: false, ticks: false })}${st(id)}</div>`).join('')}
<div class="r3row"><span class="rl">${ico('pill')}<span><small>Medicines</small><b>Two answers</b></span></span><span class="r3q">Evening: “I think I’ll leave them tonight.”</span>${st('medicines')}</div></div>
<blockquote class="r3quote">“${report.quote}”</blockquote>
<ul class="next" aria-label="Next steps">${next.map((t, i) => `<li>${ico(t.icon)}${t.title.split(':')[0]}${i === 0 ? '<span class="need">Needs a yes</span>' : ''}</li>`).join('')}</ul>
</div></article>`;
  }

  const anatomy = () => `<section class="sec mwrap" id="see" aria-labelledby="an-h"><div class="split" style="margin-bottom:56px"><div>${label('What the family sees')}</div><div style="display:flex;justify-content:space-between;gap:16px"><h2 id="an-h" class="h-l">Minutes after<br>the call, <span class="hl">this.</span></h2><span class="aside">(Example report)</span></div></div>
<div class="anat">
<ul class="an-notes l">
<li style="top:15%"><b>One headline</b><span>The day in a sentence, written for a tired reader.</span></li>
<li style="top:44%"><b>Beside her usual</b><span>Her answer, the band she usually sits in, and the last six days.</span></li>
<li style="top:76%"><b>Words, not just numbers</b><span>A chip says what changed in plain words.</span></li>
</ul>
<div class="ph dark an-card">${field('band')}${reportCard()}</div>
<ul class="an-notes r">
<li style="top:15%"><b>Who has seen it</b><span>The whole family reads the same report.</span></li>
<li style="top:58%"><b>Her own words</b><span>Kept as she said them.</span></li>
<li style="top:84%"><b>Next steps wait</b><span>Nothing is booked until someone says yes.</span></li>
</ul></div></section>`;

  const houses = (of: number, on: number) => `<div class="pict" style="grid-template-columns:repeat(${Math.ceil(Math.sqrt(of))},16px)" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<span class="${i < on ? 'on' : ''}"></span>`).join('')}</div>`;
  const people = (of: number, on: number) => `<div class="figs" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<svg viewBox="0 0 20 48" aria-hidden="true" focusable="false"><circle cx="10" cy="7" r="6" class="${i < on ? 'fg-on' : 'fg-off'}"/><path d="M2 48V22a8 8 0 0 1 16 0v26Z" class="${i < on ? 'fg-on' : 'fg-off'}"/></svg>`).join('')}</div>`;
  const big = (v: string) => { const m = v.match(/^(\d+)\s*(%|in|million)?\s*(\d+)?$/); if (!m) return esc(v); if (m[2] === 'in') return `${m[1]}<small> in </small>${m[3]}`; if (m[2] === 'million') return `${m[1]}<small>M</small>`; return `${m[1]}<small>${m[2] ?? ''}</small>`; };
  const src = (s: SiteSource) => `<p class="src">${esc(s.name)},<br><a href="${s.href}">${esc(sourceLine(s).slice(s.name.length + 2))}</a></p>`;
  const numbers = () => `<section class="sec mwrap" id="why" aria-labelledby="num-h"><div class="split" style="margin-bottom:40px">
<div>${label('Why it matters')}</div><div style="display:flex;justify-content:space-between;gap:16px"><h2 id="num-h" class="h-m">More parents live alone,<br>and more of us care from afar.</h2><span class="aside">(Sourced)</span></div></div>
<div class="numrow"><p class="big">${big(WHY.alone.value)}</p><div class="txt"><p>${WHY.alone.label}</p><div class="nr-f">${houses(WHY.alone.of, WHY.alone.tinted)}${src(WHY.alone.source)}</div></div></div>
<div class="numrow"><p class="big">${big(WHY.falls.value)}</p><div class="txt"><p>${WHY.falls.label}</p><div class="nr-f">${people(WHY.falls.of, WHY.falls.tinted)}${src(WHY.falls.source)}</div></div></div>
<div class="numrow"><p class="big">${big(WHY.carers.value)}</p><div class="txt"><p>${WHY.carers.label}</p><div class="nr-f">${people(WHY.carers.of, WHY.carers.tinted)}${src(WHY.carers.source)}</div></div></div>
</section>`;

  const DAYICO: Record<string, string> = { call: 'phone', talk: 'chat', report: 'note', yes: 'check', evening: 'bell' };
  const day = () => `<section class="sec mwrap" id="how" aria-labelledby="how-h"><div class="split" style="margin-bottom:56px"><div>${label('How it works')}</div><div style="display:flex;justify-content:space-between;gap:16px"><h2 id="how-h" class="h-l">One morning,<br>start to finish.</h2><span class="aside">(About 8 minutes)</span></div></div>
<ol class="daylist">${DAY.map((d) => `<li class="${d.id === 'yes' ? 'yes' : ''}"><span class="tm">${d.id === 'yes' ? 'After that' : d.time}</span><h3>${d.title}</h3><p>${d.text}</p>${ico(DAYICO[d.id])}</li>`).join('')}</ol></section>`;

  const ALWAYS = ['Sleep', 'Meals and drinks', 'Moving about', 'Medicines', 'Pain'];
  const topics = () => `<section class="sec mwrap" id="asks" aria-labelledby="asks-h" style="padding-top:0;border-top:0">
<div class="ph dark" style="border-radius:14px;overflow:hidden;padding:28px 18px">${field('wide')}
<div class="pathpanel" style="padding:0">
<div style="display:flex;flex-direction:column;justify-content:space-between;gap:40px">${label('What Ion asks about')}<h2 id="asks-h" class="h-xl">Everyday things.<br>Never a test.</h2><p class="hs" style="max-width:360px;font-size:17px">Sleep, meals, pain, medicines and falls are always asked. The rest you can turn on or off.</p></div>
<ul class="topics">${TOPICS.map((t, i) => `<li class="topic${i === 0 ? ' topic--acc' : ''}"><span class="n"><span>${ALWAYS.includes(t.label) ? 'Always' : 'You choose'}</span>${ico(t.icon)}</span><div><h3>${t.label}</h3><p>${t.text}</p></div></li>`).join('')}</ul>
</div></div></section>`;

  const care = () => `<section class="sec mwrap" id="care" aria-labelledby="care-h"><div class="split" style="margin-bottom:48px"><div>${label('For your parent')}</div><div style="display:flex;justify-content:space-between;gap:16px"><h2 id="care-h" class="h-l">Nothing for her<br>to learn.</h2><span class="aside">(Her side of I-on)</span></div></div>
<ul class="parent" style="margin-bottom:80px">${PARENT_POINTS.map((p) => `<li>${ico(p.icon === 'check' ? 'hand' : p.icon)}<div><h3>${p.title}</h3><p class="body-s">${p.text}</p></div></li>`).join('')}</ul>
<div style="margin-bottom:40px">${label('Built with care')}</div>
<ul class="care">
<li class="first">${ico('shield')}<h3>${CARE_FIRST.title}</h3><p class="body-s">${CARE_FIRST.text} <strong style="color:var(--ink)">${CARE_FIRST.strong}</strong></p></li>
${CARE_POINTS.map((c) => `<li>${ico(c.icon === 'clock' ? 'dev' : c.icon)}<h3>${c.title}.</h3><p class="body-s">${c.text}</p></li>`).join('')}
</ul></section>`;

  const faq = () => `<section class="sec mwrap" id="questions" aria-labelledby="faq-h"><div class="split">
<div style="display:flex;flex-direction:column;gap:24px">${label('Questions')}<h2 id="faq-h" class="h-l">Asked by<br>families.</h2></div>
<div class="faq">${FAQS.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}<span class="pm" aria-hidden="true"></span></summary>${f.a.map((p) => `<p>${esc(p)}</p>`).join('')}</details>`).join('')}</div>
</div></section>`;

  return { hero, idea, anatomy, numbers, day, topics, care, faq };
}
