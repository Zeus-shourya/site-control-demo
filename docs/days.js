/* Machines, day by day: which machine worked on a day, which was not in use, which was broken down, and why.
   1 to 22 December comes from the logbook readings. From today it comes from the short list the site sends each morning. */
(() => {
  const X = APP, { D, L, t, hi, fd, num, I, MC, plate, mach, mstat, unit, card, head, go, tip, who, sum } = X, S = () => X.S;
  const TOD = +D.TODAY.slice(8), date = n => `2026-12-${String(n).padStart(2, '0')}`, wd = (n, w = 'narrow') => new Date(date(n) + 'T00:00').toLocaleDateString(hi() ? 'hi-IN' : 'en-IN', { weekday: w });
  const NAME = { work: ['Working', 'काम पर'], idle: ['Not in use', 'काम में नहीं'], down: ['Breakdown', 'खराब'], unk: ['Not known', 'पता नहीं'] }, KEYS = Object.keys(NAME);
  const why = k => k && D.WHY[k] ? t(D.WHY[k]) : '';

  /* what one machine did on one day of December */
  function on(m, n) {
    if (n === TOD) { const st = mstat(m), r = S().read[m.id]; return { st, why: st === 'work' ? '' : S().day.why[m.id] || '', run: r ? +(r - m.meter).toFixed(1) : null }; }
    const x = D.LOG[m.id][n - 1]; return x.note === 'miss' ? { st: 'unk' } : x.note === 'down' ? { st: 'down', why: x.why } : x.run > 0 ? { st: 'work', run: x.run } : { st: 'idle', why: x.why };
  }
  const count = n => { const c = { work: 0, idle: 0, down: 0, unk: 0 }; D.MACHINES.forEach(m => c[on(m, n).st]++); return c; };
  const month = m => { const c = { work: 0, idle: 0, down: 0, unk: 0, whys: {} }; for (let n = 1; n <= TOD; n++) { const x = on(m, n); c[x.st]++; if (x.why) c.whys[x.why] = (c.whys[x.why] || 0) + 1; } return c; };
  const span = n => L(n === 1 ? '1 day' : `${n} days`, `${n} दिन`);

  const views = v => `<div class="seg lk" role="group">${[['day', L('Day by day', 'दिन के हिसाब से')], ['month', L('Whole month', 'पूरा महीना')], ['list', L('Machine list', 'मशीनों की सूची')]].map(([k, n]) => `<a href="#/machines?v=${k}"${k === v ? ' aria-current="true"' : ''}>${n}</a>`).join('')}</div>`;

  /* ---------- one day: the machines stand on three decks ---------- */
  function day(q) {
    const n = Math.min(TOD, Math.max(1, +q.get('d') || TOD)), A = D.MACHINES.map(m => ({ m, ...on(m, n) })), c = count(n), now = n === TOD, d = S().day;
    const bar = i => { const k = count(i), T = [L(`${k.work} working`, `${k.work} काम पर`), ...['idle', 'down', 'unk'].filter(a => k[a]).map(a => `${k[a]} ${t(NAME[a]).toLowerCase()}`)]; return `<a href="#/machines?v=day&d=${i}"${i === n ? ' aria-current="date"' : ''} aria-label="${fd(date(i))}: ${T.join(', ')}" ${tip(T.join(', '), fd(date(i), { weekday: 'long', day: 'numeric', month: 'long' }))}><span>${KEYS.slice().reverse().map(a => k[a] ? `<i class="${a}" style="height:${k[a] * 10}%"></i>` : '').join('')}</span><b>${i}</b><small>${wd(i)}</small></a>`; };
    const deck = k => { const L1 = A.filter(x => x.st === k); return L1.length ? `<section class="card dk ${k}"><header><h2><i class="sq ${k}"></i>${t(NAME[k])} <span class="cnt z">${L1.length}</span></h2></header><div class="yard">${L1.map(x => `<a class="yd ${k === 'work' ? '' : k === 'unk' ? 'idle' : k}" href="#/machines/${x.m.id}">${MC(x.m.art)}<span class="road"></span><span class="lab"><strong>${t(x.m.s)}</strong><small>${k === 'work' ? x.run ? `${num(x.run)} ${unit(x.m)}` : plate(x.m, 'sm') : k === 'unk' ? L('no reading came', 'रीडिंग नहीं आई') : why(x.why)}</small></span></a>`).join('')}</div></section>` : ''; };
    return head(L('Machines', 'मशीनें'), L('Which machine worked on which day, and which one stood idle.', 'किस दिन कौन सी मशीन चली और कौन सी खड़ी रही।'), go(I('down') + L('Download list', 'सूची download करें'), 'reports?r=day', 'b gh')) + views('day') +
      `<section class="card dy"><header><div class="dn2"><a class="b gh${n === 1 ? ' off' : ''}" href="#/machines?v=day&d=${Math.max(1, n - 1)}" aria-label="${L('Day before', 'पिछला दिन')}">${I('left')}</a><h2>${fd(date(n), { weekday: 'long', day: 'numeric', month: 'long' })}${now ? `<em>${L('Today', 'आज')}</em>` : ''}</h2><a class="b gh${now ? ' off' : ''}" href="#/machines?v=day&d=${Math.min(TOD, n + 1)}" aria-label="${L('Next day', 'अगला दिन')}">${I('right')}</a></div><p>${now ? L(`${who(d.by)} sent this at ${GEO.clock(d.at)}. Readings come in the evening.`, `${who(d.by)} ने ${GEO.clock(d.at)} पर भेजा। रीडिंग शाम को आएगी।`) : L('From the logbook readings of that day.', 'उस दिन की लॉगबुक की रीडिंग से।')}</p></header>
      <div class="ds2">${Array.from({ length: TOD }, (_, i) => bar(i + 1)).join('')}</div><div class="key">${KEYS.map(k => `<span><i class="sq ${k}"></i>${t(NAME[k])} <b>${c[k]}</b></span>`).join('')}</div></section><div class="dks">${KEYS.map(deck).join('')}</div>`;
  }

  /* ---------- the whole month, like an attendance sheet ---------- */
  function sheet() {
    const R = D.MACHINES.map(m => ({ m, c: month(m) })), top = [...R].sort((a, b) => b.c.idle + b.c.down - a.c.idle - a.c.down)[0], w = Object.entries(top.c.whys).sort((a, b) => b[1] - a[1])[0], ch = { work: I('check'), idle: '–', down: '×', unk: '?' };
    return head(L('Machines', 'मशीनें'), L('Attendance of the machines: the whole month on one sheet.', 'मशीनों की हाज़िरी: पूरा महीना एक ही शीट में।'), go(I('down') + L('Download', 'Download करें'), 'reports?r=mon', 'b gh')) + views('month') +
      card(L('December', 'दिसंबर'), `<p class="lead big1">${MC(top.m.art)}<span>${L(`${t(top.m.s)} stood still the most: ${span(top.c.idle + top.c.down)}.`, `${t(top.m.s)} सबसे ज़्यादा खड़ी रही: ${span(top.c.idle + top.c.down)}।`)}${w ? ` ${L('Main reason:', 'बड़ी वजह:')} ${why(w[0])}${L('.', '।')}` : ''}</span></p><div class="key">${KEYS.map(k => `<span><i class="d-${k}">${ch[k]}</i>${t(NAME[k])}</span>`).join('')}</div>
      <div class="tw"><table class="ag dg"><thead><tr><th>${L('Machine', 'मशीन')}</th>${Array.from({ length: 31 }, (_, i) => `<th>${i + 1}<small>${wd(i + 1)}</small></th>`).join('')}<th>${L('Worked', 'चली')}</th><th>${L('Idle', 'खड़ी')}</th></tr></thead><tbody>${R.map(({ m, c }) => `<tr><th><a href="#/machines/${m.id}"><strong>${t(m.s)}</strong><small>${m.plate || m.id}</small></a></th>${Array.from({ length: 31 }, (_, i) => { if (i >= TOD) return '<td><i class="af"></i></td>'; const x = on(m, i + 1); return `<td><i class="d-${x.st}" title="${i + 1}: ${t(NAME[x.st])}${x.why ? ', ' + why(x.why) : x.run ? `, ${num(x.run)} ${unit(m)}` : ''}">${ch[x.st]}</i></td>`; }).join('')}<td><b>${c.work}</b></td><td><b>${c.idle + c.down}</b></td></tr>`).join('')}</tbody></table></div><p class="fn">${I('alert')}${L('A question mark means nothing came from the site that day. It is counted neither as worked nor as idle.', '? का मतलब है उस दिन साइट से कुछ नहीं आया। उसे न चला हुआ गिना है, न खड़ा।')}</p>`);
  }

  X.REP.day = [L => L('Machines: worked or not, each day', 'मशीनें: हर दिन चली या खड़ी'), id => [[L('Date', 'तारीख'), L('Machine', 'मशीन'), L('Number', 'नंबर'), L('That day', 'उस दिन'), L('Ran', 'कितनी चली'), L('Unit', 'इकाई'), L('Reason', 'वजह')], ...Array.from({ length: TOD }, (_, i) => TOD - i).flatMap(n => D.MACHINES.filter(m => !id || m.id === id).map(m => { const x = on(m, n); return [date(n), t(m.n), m.plate || m.id, t(NAME[x.st]), x.run || '', x.run ? m.unit === 'hr' ? L('hours', 'घंटे') : 'km' : '', why(x.why)]; }))]];
  X.REP.mon = [L => L('Machines: days worked in the month', 'मशीनें: महीने में कितने दिन चली'), id => [[L('Machine', 'मशीन'), L('Number', 'नंबर'), L('Days worked', 'कितने दिन चली'), L('Not in use', 'काम में नहीं'), L('Breakdown', 'खराब'), L('Not known', 'पता नहीं'), L('Total run', 'कुल चली'), L('Unit', 'इकाई'), L('Why it stood', 'क्यों खड़ी रही')], ...D.MACHINES.filter(m => !id || m.id === id).map(m => { const c = month(m); return [t(m.n), m.plate || m.id, c.work, c.idle, c.down, c.unk, +sum(D.LOG[m.id], x => x.run || 0).toFixed(1), m.unit === 'hr' ? L('hours', 'घंटे') : 'km', Object.entries(c.whys).map(([k, v]) => `${why(k)}: ${span(v)}`).join('; ')]; })]];
  window.DAYS = { on, count, month, day, sheet, views, NAME, why, TOD };
})();
