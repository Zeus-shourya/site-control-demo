/* Vehicle papers: photos of every vehicle, its RC, insurance, pollution, road tax, fitness and permit, what runs out when, and the full report.
   Every date is the one printed on the paper and confirmed by a person. The app never works out a validity by itself. */
(() => {
  const X = APP, { D, L, t, fd, num, I, MC, esc, btn, plate, mach, card, head, go, ask, toast, $ } = X, S = () => X.S;
  const K = D.PAPER_KINDS, KEYS = Object.keys(K), SOON = 30, RANK = ['over', 'miss', 'soon', 'ok'];
  const dt = d => new Date(d + 'T00:00'), left = d => Math.round((dt(d) - dt(D.TODAY)) / 864e5), full = d => fd(d, { day: 'numeric', month: 'short', year: 'numeric' });
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const onPaper = d => !d ? '' : d === 'life' ? 'One-time' : d === 'fit' ? 'With fitness' : dt(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const get = (m, k) => S().papers[m.id][k], name = (k, f = 'n') => t(K[k][f]);

  /* ---------- the state of one paper: over, soon, miss, ok or na ---------- */
  function state(m, k) {
    const p = get(m, k), o = { m, k, p: p || null, pend: p ? p.pend : null };
    if (p === 0) return { ...o, st: 'na', s: L('Not needed', 'ज़रूरत नहीं') };
    if (!p || !p.till) return { ...o, st: 'miss', s: L('Not received', 'नहीं मिला') };
    if (p.till === 'life') return { ...o, st: 'ok', s: L('One-time, paid', 'एक बार का, भर दिया') };
    if (p.till === 'fit') return { ...o, st: 'ok', s: L('Runs with fitness', 'फ़िटनेस के साथ') };
    const n = left(p.till), st = n < 0 ? 'over' : n <= SOON ? 'soon' : 'ok';
    return { ...o, n, d: p.till, st, s: n < 0 ? L(`Expired ${-n} ${n < -1 ? 'days' : 'day'} ago`, `${-n} दिन पहले खत्म`) : n === 0 ? L('Last day today', 'आज आख़िरी दिन') : st === 'soon' ? L(`${n} ${n > 1 ? 'days' : 'day'} left`, `${n} दिन बाकी`) : full(p.till) };
  }
  const every = () => D.MACHINES.flatMap(m => KEYS.map(k => state(m, k))), items = () => every().filter(x => x.st !== 'na'), of = st => items().filter(x => x.st === st), fresh = () => every().filter(x => x.pend);
  const pair = x => `${name(x.k)}, ${t(x.m.s)}`;
  function brief(m) {
    const A = KEYS.map(k => state(m, k)).filter(x => x.st !== 'na'), w = RANK.find(r => A.some(x => x.st === r)) || 'ok', g = A.filter(x => x.st === w), ks = g.map(x => name(x.k)).join(', ');
    return { st: w, s: w === 'over' ? L(`${ks}: expired`, `${ks}: खत्म`) : w === 'miss' ? L(`${ks}: not received`, `${ks}: नहीं मिला`) : w === 'soon' ? `${ks}: ${g[0].s}` : L('All in order', 'सब ठीक') };
  }
  const warn = m => { const A = KEYS.map(k => state(m, k)).filter(x => x.st === 'over'); return A.length ? `<p class="warn mw">${I('alert')}<span>${A.map(x => L(`${name(x.k, 'f')} expired on ${fd(x.d)}.`, `${name(x.k, 'f')} ${fd(x.d)} को खत्म हो गया।`)).join(' ')} ${L('Do not send it on the road until the new one comes.', 'नया आने तक इसे सड़क पर न भेजें।')}</span>${go(L('See papers', 'कागज़ देखें'), `machines/${m.id}/docs`)}</p>` : ''; };

  /* ---------- the road ahead: expired papers behind the truck, coming dates in front, each on a kilometre stone ---------- */
  function road() {
    const G = []; items().filter(x => x.d).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0).forEach(x => { const g = G[G.length - 1]; if (g && g.d === x.d) g.a.push(x); else G.push({ d: x.d, st: x.st, a: [x] }); });
    const past = G.filter(g => g.st === 'over'), next = G.filter(g => g.st !== 'over').slice(0, Math.max(4, 8 - past.length));
    const one = g => { const by = {}; g.a.forEach(x => (by[x.k] = by[x.k] || []).push(t(x.m.s))); const n = g.a[0].n;
      return `<li><button type="button" class="km ${g.st}" data-act="${g.a.length > 1 ? 'open:due:' + g.d : `open:paper:${g.a[0].m.id}:${g.a[0].k}`}"><i>${g.a.length > 1 ? L(`${g.a.length} papers`, `${g.a.length} कागज़`) : I(g.st === 'over' ? 'alert' : g.st === 'soon' ? 'clock' : 'check')}</i><b>${fd(g.d)}</b><em>${n < 0 ? L(`${-n} days ago`, `${-n} दिन पहले`) : n === 0 ? L('today', 'आज') : L(`in ${n} days`, `${n} दिन बाद`)}</em></button><span class="road"></span><p>${Object.entries(by).map(([k, v]) => `<strong>${name(k)}</strong>${v.join(', ')}`).join('<br>')}</p></li>`; };
    return `<ol class="way">${past.map(one).join('')}<li class="now"><div>${MC('tipper')}</div><span class="road"></span><p><strong>${L('Today', 'आज')}</strong>${fd(D.TODAY)}</p></li>${next.map(one).join('')}</ol>`;
  }

  /* ---------- the page: every vehicle against every paper ---------- */
  const cell = x => x.st === 'na' ? `<span class="na">–<span class="vh">${x.s}</span></span>` : `<button type="button" class="pc ${x.st}" data-act="open:paper:${x.m.id}:${x.k}"><b>${x.s}</b>${['over', 'soon'].includes(x.st) ? `<small>${full(x.d)}</small>` : ''}${x.pend ? `<em>${L('New photo came', 'नई फोटो आई')}</em>` : ''}</button>`;
  function page(q) {
    const f = q.get('f') || 'all', N = fresh(), T = [['all', L('All vehicles', 'सारी गाड़ियां'), D.MACHINES.length], ['over', L('Expired', 'खत्म हो गए'), of('over').length], ['soon', L('Within 30 days', '30 दिन में खत्म'), of('soon').length], ['miss', L('Not received', 'नहीं मिले'), of('miss').length], ...(N.length ? [['new', L('New photos', 'नई फोटो'), N.length]] : [])];
    const rows = D.MACHINES.filter(m => f === 'all' || KEYS.some(k => { const x = state(m, k); return f === 'new' ? x.pend : x.st === f; })), miss = of('miss');
    return head(L('Vehicle papers', 'गाड़ियों के कागज़'), L('Photos, RC, insurance, pollution, road tax, fitness and permit of every vehicle on this site.', 'इस साइट की हर गाड़ी की फोटो, RC, बीमा, प्रदूषण, रोड टैक्स, फ़िटनेस और परमिट।'), go(I('down') + L('Full report', 'पूरी रिपोर्ट'), 'reports?r=veh', 'b pri')) +
      (N.length ? card(`${L('New papers from the site', 'साइट से आए नए कागज़')} <span class="cnt">${N.length}</span>`, `<ul class="tray">${N.map(x => `<li><button type="button" data-act="open:paper:${x.m.id}:${x.k}"><span class="th">${photo(x.m, x.k, x.pend)}</span><span class="tx"><strong>${pair(x)}</strong><small>${L(`Sent by ${X.who(x.pend.by)}, ${fd(x.pend.d)}`, `${X.who(x.pend.by)} ने ${fd(x.pend.d)} को भेजा`)}</small></span><span class="ta">${S().role === 'ho' ? L('Check the date', 'तारीख जांचें') : L('With Head Office', 'हेड ऑफिस के पास')}</span>${I('right')}</button></li>`).join('')}</ul>`) : '') +
      card(L('Which paper runs out when', 'कौन सा कागज़ कब खत्म'), road() + (miss.length ? `<p class="fn">${I('alert')}${L(`${miss.length} papers have not come yet, so their dates are not known: ${miss.map(pair).join('; ')}.`, `${miss.length} कागज़ अभी नहीं मिले, इसलिए उनकी तारीख पता नहीं: ${miss.map(pair).join('; ')}।`)}</p>` : ''), '', 'wc') +
      `<div class="tabs2" role="group">${T.map(x => `<a href="#/papers?f=${x[0]}"${x[0] === f ? ' aria-current="true"' : ''}>${x[1]} <span>${x[2]}</span></a>`).join('')}</div>` +
      card('', rows.length ? `<div class="tw"><table class="pm"><thead><tr><th>${L('Vehicle', 'गाड़ी')}</th>${KEYS.map(k => `<th>${name(k)}</th>`).join('')}</tr></thead><tbody>${rows.map(m => `<tr><th scope="row"><a href="#/machines/${m.id}/docs">${MC(m.art)}<span><strong>${t(m.s)}</strong>${plate(m, 'sm')}</span></a></th>${KEYS.map(k => `<td data-l="${name(k)}">${cell(state(m, k))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="fn">${I('clock')}${L('A reminder comes 30, 15 and 7 days before a paper runs out. A dash means this machine does not need that paper.', 'कागज़ खत्म होने से 30, 15 और 7 दिन पहले याद दिलाया जाएगा। – का मतलब है, इस मशीन को यह कागज़ नहीं चाहिए।')}</p>` : `<div class="none">${I('okc')}<p>${L('Nothing here. All papers are in order.', 'यहां कुछ नहीं है। सारे कागज़ ठीक हैं।')}</p></div>`);
  }

  /* ---------- one vehicle: its photos, papers and details ---------- */
  const VIEW = { left: ['Left side', 'बाईं तरफ़'], right: ['Right side', 'दाईं तरफ़'], plate: ['Number plate', 'नंबर प्लेट'], chassis: ['Chassis plate', 'चेसिस प्लेट'] }, views = m => m.plate ? Object.keys(VIEW) : ['left', 'chassis'];
  const vpic = (m, v) => { const p = S().vph[m.id][v]; return p.shot ? `<img class="photo" src="${p.shot}" alt="">` : ART.vehPhoto(m, v); };
  const photo = (m, k, p) => p && p.shot ? `<img class="photo" src="${p.shot}" alt="">` : p && p.no ? ART.paperPhoto({ k, plate: m.plate || m.id, no: p.no, from: onPaper(p.from), till: onPaper(p.till), by: k === 'ins' ? 'Sample General Insurance' : '' }) : `<span class="noph">${I('camera')}</span>`;
  const flag = x => `<span class="tag ${{ over: 'no', miss: 'no', soon: 'wait', ok: 'ok', na: 'mute' }[x.st]}">${I({ over: 'alert', miss: 'x', soon: 'clock', ok: 'check', na: 'check' }[x.st])}${x.s}</span>`;
  function tab(m) {
    const A = KEYS.map(k => state(m, k)), need = A.filter(x => x.st !== 'na'), no = A.filter(x => x.st === 'na'), dr = D.DRIVER[m.id], w = dr && D.TEAM[dr[0]];
    return card(L('Photos of this vehicle', 'इस गाड़ी की फोटो'), `<div class="vp">${views(m).map(v => `<figure><button type="button" class="im" data-act="open:vph:${m.id}:${v}" aria-label="${t(VIEW[v])}">${vpic(m, v)}${GEO.full({ ...S().vph[m.id][v], m: m.id })}</button><figcaption>${t(VIEW[v])}</figcaption></figure>`).join('')}</div><p class="fn">${I('pin')}${L('Place, date and time go on the photo by themselves. Nobody can type or change them. Papers and bills do not get this tag.', 'जगह, तारीख और समय फोटो पर अपने आप लगते हैं। इन्हें कोई लिख या बदल नहीं सकता। कागज़ और बिल पर यह tag नहीं लगता।')}</p>`, btn(L('PDF with photos', 'फोटो के साथ PDF'), 'pp:file:' + m.id, 'gh sm', 'print')) +
      card(L('Papers', 'कागज़'), `<div class="vd">${need.map(x => `<button type="button" class="${x.st}" data-act="open:paper:${m.id}:${x.k}"><span class="im">${photo(m, x.k, x.p)}</span><span class="cx"><strong>${name(x.k, 'f')}</strong>${flag(x)}<small>${x.p && x.p.no ? x.p.no : L('Add a photo', 'फोटो जोड़ें')}${x.d && x.st !== 'ok' ? `, ${full(x.d)}` : ''}</small></span></button>`).join('')}</div>${no.length ? `<p class="fn">${I('check', 'gy')}${L(`This machine does not need: ${no.map(x => name(x.k)).join(', ')}.`, `इस मशीन को ये नहीं चाहिए: ${no.map(x => name(x.k)).join(', ')}।`)}</p>` : ''}`) +
      `<div class="g two">${card(L('Other papers', 'बाकी कागज़'), `<ul class="docs">${(D.OTHER[m.id] || []).map(o => `<li>${I('file')}<strong>${t(o[0])}</strong><span class="${o[1] && left(o[1]) <= SOON ? 'soon' : 'ok'}">${o[1] ? L(`Till ${full(o[1])}`, `${full(o[1])} तक`) : L('On record', 'रिकॉर्ड में है')}</span></li>`).join('')}${dr ? `<li>${I('people')}<strong>${L(`Licence: ${w[0]}`, `लाइसेंस: ${w[1]}`)}<small>${L('Only the date is kept, not the photo', 'सिर्फ़ तारीख रखी है, फोटो नहीं')}</small></strong><span class="${left(dr[1]) <= SOON ? 'soon' : 'ok'}">${L(`Till ${full(dr[1])}`, `${full(dr[1])} तक`)}</span></li>` : ''}</ul>`)}
      ${card(L('Vehicle details', 'गाड़ी की जानकारी'), `<dl class="facts tp">${[[L('Number', 'नंबर'), m.plate || m.id], [L('Year', 'साल'), m.yr], [L('Chassis number', 'चेसिस नंबर'), m.ch], [L('Engine number', 'इंजन नंबर'), m.en], [L('Owner', 'मालिक'), m.own ? L('Our company', 'अपनी कंपनी') : m.rent.by]].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`)}</div>`;
  }

  /* ---------- one paper: view, or check and save a new one (Head Office only) ---------- */
  const shut = () => `<button class="b txt" value="x">${L('Close', 'बंद करें')}</button>`;
  function next(m, k) {
    const x = dt(D.TODAY), q = { rc: [5, 0], ins: [1, 0], puc: [0, 6], fit: [m.yr <= 2018 ? 1 : 2, 0], per: [5, 0] }[k], no = { rc: 'RC-', ins: 'SGI-5', puc: 'PUC-8', tax: 'TAX-9', fit: 'FIT-3', per: 'PER-1' }[k] + (4100 + D.MACHINES.indexOf(m) * 17);
    if (k === 'tax') return { no, from: '2027-01-01', till: '2027-03-31' };
    x.setFullYear(x.getFullYear() + q[0]); x.setMonth(x.getMonth() + q[1]); x.setDate(x.getDate() - 1); return { no, from: D.TODAY, till: iso(x) };
  }
  function view(id, k) {
    const m = mach(id), x = state(m, k), p = x.p, ho = S().role === 'ho'; if (x.pend && ho) return check(id, k);
    ask(name(k, 'f'), `<div class="pdl"><div class="im">${photo(m, k, p)}</div><div><p class="mm">${MC(m.art)}<strong>${t(m.s)}</strong>${plate(m, 'sm')}</p><p>${flag(x)}${x.pend ? `<span class="tag rec">${I('eye')}${L('New photo with Head Office', 'नई फोटो हेड ऑफिस के पास')}</span>` : ''}</p>${p && p.no ? `<dl class="facts">${[[L('Paper number', 'कागज़ का नंबर'), p.no], [L('From', 'कब से'), full(p.from)], [L('Till', 'कब तक'), x.d ? full(x.d) : x.s]].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>` : `<p class="lead">${m.own ? L('This paper is not on record. Ask the site for a photo.', 'यह कागज़ रिकॉर्ड में नहीं है। साइट से फोटो मांगें।') : L(`Rented vehicle. Ask ${m.rent.by} for a copy.`, `किराए की गाड़ी है। ${m.rent.by} से copy मांगें।`)}</p>`}</div></div>${p && p.old && p.old.length ? `<h3 class="oh">${L('Earlier papers', 'पुराने कागज़')}</h3><ul class="old">${p.old.map(o => `<li>${I('file')}<strong>${o.no}</strong><span>${full(o.from)} – ${full(o.till)}</span></li>`).join('')}</ul>` : ''}`,
      (ho ? btn(L('Add the new paper', 'नया कागज़ जोड़ें'), `pp:new:${id}:${k}`, 'pri', 'upload') : '') + shut());
  }
  function check(id, k) {
    const m = mach(id), cur = get(m, k), n = cur && cur.pend ? cur.pend : next(m, k), ok = !!n.till;
    ask(`${name(k, 'f')}, ${t(m.s)}`, `<p class="lead">${ok ? L('This was read from the photo. Match it with the paper once, then save.', 'यह फोटो से पढ़ा है। एक बार कागज़ से मिला लें, फिर सेव करें।') : L('Look at the photo and fill the dates.', 'फोटो देखकर तारीख भरें।')}</p><div class="pdl"><div class="im">${photo(m, k, n)}</div><div class="ocr one"><label>${L('Paper number', 'कागज़ का नंबर')}<input data-pp="no" value="${esc(n.no || '')}">${ok ? `<small>${I('check')}${L('Read clearly', 'साफ़ पढ़ा गया')}</small>` : ''}</label><label>${L('Valid from', 'कब से')}<input type="date" data-pp="from" value="${n.from || ''}"></label><label>${L('Valid till, as printed', 'कब तक, जैसा छपा है')}<input type="date" data-pp="till" value="${n.till || ''}">${ok ? `<small class="lo">${I('eye')}${L('Please check this one', 'इसे ज़रूर देखें')}</small>` : ''}</label></div></div>`,
      btn(L('Correct, save', 'सही है, सेव करें'), `pp:save:${id}:${k}`, 'pri', 'check') + shut());
  }
  const big = (id, v) => { const m = mach(id); ask(`${t(m.s)}: ${t(VIEW[v])}`, `<div class="im fp">${vpic(m, v)}${GEO.full({ ...S().vph[id][v], m: id })}</div>`, shut()); };
  function due(d) { const A = items().filter(x => x.d === d); ask(L(`${full(d)}: ${A.length} papers`, `${full(d)}: ${A.length} कागज़`), `<ul class="tray">${A.map(x => `<li><button type="button" data-act="open:paper:${x.m.id}:${x.k}"><span class="ti">${MC(x.m.art)}</span><span class="tx"><strong>${name(x.k, 'f')}</strong><small>${t(x.m.s)} ${x.m.plate || x.m.id}</small></span><span class="ta">${flag(x)}</span>${I('right')}</button></li>`).join('')}</ul>`, shut()); }
  const act = {
    new: (id, k) => check(id, k),
    save: (id, k) => {
      const v = n => $(`[data-pp="${n}"]`).value.trim(), m = mach(id), no = v('no'), from = v('from'), till = v('till'), cur = get(m, k) || {}, new1 = cur.pend || {};
      if (!till) return toast(L('Fill the date till which it is valid.', 'कागज़ कब तक का है, वह तारीख भरें।')); if (till < D.TODAY) return toast(L('This date is already over. Look at the paper once more.', 'यह तारीख निकल चुकी है। कागज़ एक बार फिर देखें।')); if (from && from > till) return toast(L('"From" is after "till". Look once more.', '"कब से", "कब तक" के बाद की है। एक बार फिर देखें।'));
      S().papers[id][k] = { no: no || '–', from: from || D.TODAY, till, shot: new1.shot, old: [...(cur.no ? [{ no: cur.no, from: cur.from, till: ['life', 'fit'].includes(cur.till) ? D.TODAY : cur.till }] : []), ...(cur.old || [])] };
      $('#dlg').close(); X.log('jos', ['Saved a new vehicle paper', 'गाड़ी का नया कागज़ सेव किया'], id, [`${K[k].f[0]} till ${onPaper(till)}`, `${K[k].f[1]}, ${dt(till).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric' })} तक`]);
      toast(L('Saved. The old paper stays in the history.', 'सेव हो गया। पुराना कागज़ इतिहास में रहेगा।')); X.render(true);
    },
    file: id => { $('#print').innerHTML = file(id); print(); }
  };
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('#dlg input')) return; e.preventDefault(); const b = $('#dlg .acts .pri'); if (b) b.click(); });

  /* ---------- lines for the first page and the work list ---------- */
  const attn = () => { const o = of('over'), s = of('soon'); return [[o.length, L('Vehicle papers expired', 'गाड़ी के कागज़ खत्म'), o.map(pair).join('; '), 'papers?f=over'], [s.length, L('Papers run out within 30 days', 'कागज़ 30 दिन में खत्म होंगे'), [...new Set(s.map(x => t(x.m.s)))].join(', '), 'papers?f=soon']]; };

  /* ---------- reports ---------- */
  const val = x => x.st === 'na' || x.st === 'miss' || !x.d ? x.s : x.d, todo = m => KEYS.map(k => state(m, k)).filter(x => ['over', 'miss', 'soon'].includes(x.st)).map(x => `${name(x.k)}: ${x.s}`).join('; ') || L('All in order', 'सब ठीक');
  X.REP.veh = [L => L('Vehicles: RC, insurance, pollution, all papers', 'गाड़ियां: RC, बीमा, प्रदूषण, सारे कागज़'), id => [[L('Vehicle', 'गाड़ी'), L('Number', 'नंबर'), L('To be done', 'क्या बाकी है'), L('RC till', 'RC कब तक'), L('Insurance till', 'बीमा कब तक'), L('Pollution till', 'प्रदूषण कब तक'), L('Road tax till', 'रोड टैक्स कब तक'), L('Fitness till', 'फ़िटनेस कब तक'), L('Permit till', 'परमिट कब तक'), L('RC no.', 'RC नंबर'), L('Insurance no.', 'बीमा नंबर'), L('Pollution (PUC) no.', 'प्रदूषण (PUC) नंबर'), L('Year', 'साल'), L('Chassis no.', 'चेसिस नंबर'), L('Engine no.', 'इंजन नंबर'), L('Owner', 'मालिक')],
    ...D.MACHINES.filter(m => !id || m.id === id).map(m => { const x = Object.fromEntries(KEYS.map(k => [k, state(m, k)])), no = k => x[k].p && x[k].p.no || ''; return [t(m.n), m.plate || m.id, todo(m), ...KEYS.map(k => val(x[k])), no('rc'), no('ins'), no('puc'), String(m.yr), m.ch, m.en, m.own ? L('Our company', 'अपनी कंपनी') : m.rent.by]; })]];
  X.REP.pap = [L => L('Papers by last date', 'कागज़, आख़िरी तारीख के क्रम से'), id => [[L('Vehicle', 'गाड़ी'), L('Number', 'नंबर'), L('Paper', 'कागज़'), L('Paper no.', 'कागज़ का नंबर'), L('From', 'कब से'), L('Till', 'कब तक'), L('Days left', 'कितने दिन बाकी'), L('Status', 'स्थिति')],
    ...items().filter(x => !id || x.m.id === id).sort((a, b) => (a.st === 'miss' ? '1' : a.d || '9').localeCompare(b.st === 'miss' ? '1' : b.d || '9')).map(x => [t(x.m.n), x.m.plate || x.m.id, name(x.k, 'f'), x.p && x.p.no || '', x.p && x.p.from || '', val(x), x.d ? x.n : '', { over: L('Expired', 'खत्म'), soon: L('Within 30 days', '30 दिन में खत्म'), miss: L('Not received', 'नहीं मिला'), ok: L('In order', 'ठीक') }[x.st]])]];

  /* One printed page for each vehicle: four photos, all papers with dates, and the photo of each paper */
  const file = id => D.MACHINES.filter(m => !id || m.id === id).map(m => { const A = KEYS.map(k => state(m, k)); return `<section class="vf"><header><h1>${t(m.n)}</h1><b>${m.plate || m.id}</b><p>${L('Sample Bridge Site. Sample data. As on', 'सैंपल ब्रिज साइट। सैंपल data। स्थिति:')} ${full(D.TODAY)}</p></header><div class="vt"><div class="vi">${views(m).map(v => `<figure><div class="im">${vpic(m, v)}${GEO.full({ ...S().vph[m.id][v], m: m.id })}</div><figcaption>${t(VIEW[v])}</figcaption></figure>`).join('')}</div><div><p>${[[L('Year', 'साल'), m.yr], [L('Chassis', 'चेसिस'), m.ch], [L('Engine', 'इंजन'), m.en], [L('Owner', 'मालिक'), m.own ? L('Our company', 'अपनी कंपनी') : m.rent.by]].map(r => `${r[0]}: <b>${r[1]}</b>`).join(' &nbsp; ')}</p><table><thead><tr>${[L('Paper', 'कागज़'), L('Number', 'नंबर'), L('From', 'कब से'), L('Till', 'कब तक'), L('Status', 'स्थिति')].map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${A.map(x => `<tr class="${x.st}"><td>${name(x.k, 'f')}</td><td>${x.p && x.p.no || '–'}</td><td>${x.p && x.p.from ? full(x.p.from) : '–'}</td><td>${x.d ? full(x.d) : '–'}</td><td>${x.st === 'ok' && x.d ? L('In order', 'ठीक') : x.s}</td></tr>`).join('')}</tbody></table></div></div><div class="vi pp">${A.filter(x => x.p && x.p.no).map(x => `<figure>${photo(m, x.k, x.p)}<figcaption>${name(x.k, 'f')}</figcaption></figure>`).join('')}</div></section>`; }).join('');

  X.PAGE.papers = [['Vehicle papers', 'गाड़ी के कागज़'], 'papers', ['Papers', 'कागज़']]; X.R.papers = page;
  Object.assign(X.OPEN, { paper: view, due, vph: big }); X.A.pp = (k, ...v) => act[k](...v);
  window.DOCS = { VIEW, views, vpic, state, items, of, fresh, brief, warn, tab, attn, next, name, photo, KEYS, pair };
})();
