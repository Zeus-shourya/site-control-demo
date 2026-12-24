/* Bills with GST and bills without GST.
   The app looks for proof on the bill: a GST number that passes its own check character, and CGST, SGST or IGST lines with an amount.
   Both found: with GST. None found: without GST. Anything in between is not guessed, Head Office confirms it. */
(() => {
  const X = APP, { D, L, t, fd, num, inr, I, esc, btn, card, head, go, tag, ask, toast, sum, $ } = X, S = () => X.S;
  const AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const STATE = { '01': 'Jammu and Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh', '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh', 10: 'Bihar', 11: 'Sikkim', 12: 'Arunachal Pradesh', 13: 'Nagaland', 14: 'Manipur', 15: 'Mizoram', 16: 'Tripura', 17: 'Meghalaya', 18: 'Assam', 19: 'West Bengal', 20: 'Jharkhand', 21: 'Odisha', 22: 'Chhattisgarh', 23: 'Madhya Pradesh', 24: 'Gujarat', 25: 'Daman and Diu', 26: 'Dadra and Nagar Haveli and Daman and Diu', 27: 'Maharashtra', 28: 'Andhra Pradesh', 29: 'Karnataka', 30: 'Goa', 31: 'Lakshadweep', 32: 'Kerala', 33: 'Tamil Nadu', 34: 'Puducherry', 35: 'Andaman and Nicobar Islands', 36: 'Telangana', 37: 'Andhra Pradesh', 38: 'Ladakh', 97: 'Other Territory', 99: 'Centre' };

  /* ---------- the number: shape, state code, and the last letter that proves the other fourteen ---------- */
  function number(no) {
    const n = String(no || '').toUpperCase().replace(/\s/g, ''); if (n.length !== 15) return { n, ok: false, why: 'len' };
    if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(n)) return { n, ok: false, why: 'form' }; if (!STATE[n.slice(0, 2)]) return { n, ok: false, why: 'state' };
    let s = 0; for (let i = 0; i < 14; i++) { const v = AB.indexOf(n[i]) * (i % 2 ? 2 : 1); s += Math.floor(v / 36) + v % 36; }
    const ok = AB[(36 - s % 36) % 36] === n[14]; return { n, ok, why: ok ? '' : 'check', state: STATE[n.slice(0, 2)] };
  }
  const wrong = w => ({ len: L('A GST number has 15 letters and digits.', 'GST नंबर में 15 अक्षर और अंक होते हैं।'), form: L('A letter stands where a digit should be, or the other way round.', 'जहां अंक होना चाहिए वहां अक्षर है, या उल्टा।'), state: L('The first two digits are not a state code.', 'पहले दो अंक किसी राज्य के नहीं हैं।'), check: L('The last letter does not match. One letter or digit is wrong.', 'आख़िरी अक्षर मेल नहीं खाता। कोई एक अक्षर या अंक ग़लत है।') }[w]);

  /* ---------- reading the words of a bill ---------- */
  const money = s => +s.replace(/,/g, '');
  function read(words) {
    const T = String(words).toUpperCase(), found = [...T.matchAll(/(?:^|[^A-Z0-9])(\d{2}[A-Z0-9]{13})(?![A-Z0-9])/g)].map(m => m[1]).filter(n => /[A-Z]/.test(n));
    const other = found.filter(n => n !== D.OWN), good = other.map(number).find(n => n.ok), bad = !good && other[0] ? number(other[0]) : null, own = found.includes(D.OWN);
    const parts = [...T.matchAll(/\b(CGST|SGST|UTGST|IGST)\b[ @:]*(?:(\d{1,2}(?:\.\d{1,2})?)\s*%)?[^\d\n]*([\d,]+\.\d{2})/g)].map(m => ({ n: m[1], r: +m[2] || 0, a: money(m[3]) }));
    const tax = +sum(parts, p => p.a).toFixed(2), tm = [...T.matchAll(/\bTOTAL\b[^\d\n]*([\d,]+(?:\.\d{1,2})?)/g)].pop(), total = tm ? money(tm[1]) : 0, base = +(total - tax).toFixed(2), rate = sum(parts, p => p.r), adds = tax ? Math.abs(base * rate / 100 - tax) <= 2 : null;
    const comp = /BILL OF SUPPLY|COMPOSITION/.test(T), says = /\bGST\b/.test(T); let k = 'ask', why;
    if (good && tax) k = 'gst'; else if (comp && !tax) { k = 'non'; why = 'comp'; } else if (!other.length && !tax && !says) { k = 'non'; why = 'none'; } else why = bad ? 'bad' : tax ? 'nonum' : says && !other.length ? 'says' : 'notax';
    return { k, why, no: good || bad, good: !!good, own, parts, tax, total, base, rate, adds, comp };
  }

  /* the sample bills: the same words are printed on the picture and given to the reader above */
  function paper(p) {
    const s = D.SUP[p.sup] || {}; return { shop: p.sup, no: p.no || '', date: new Date(p.d + 'T00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), kind: p.q ? 'QUOTATION' : s.k === 'tax' ? 'TAX INVOICE' : s.k === 'comp' ? 'BILL OF SUPPLY' : 'CASH MEMO', gst: s.g || '', buyer: s.k === 'tax' && !p.nob && !p.q ? D.OWN : '', lines: p.lines || [], note: s.k === 'comp' ? 'Composition dealer, no tax charged' : p.say || '', total: num(p.amt) };
  }
  const words = p => { const d = paper(p); return [d.shop, d.kind, d.gst && 'GSTIN ' + (p.gno || p.ocr || d.gst), d.buyer && 'BUYER ' + d.buyer, 'BILL NO. ' + d.no, ...d.lines.map(l => l.join('  ')), d.note, 'TOTAL ' + d.total].filter(Boolean).join('\n'); };
  const pic = p => p.shot ? `<img class="photo" src="${p.shot}" alt="">` : !p.bill && p.art ? ART.sitePhoto(p.art) : ART.billPhoto(paper(p));
  const look = p => p.shot ? { k: 'ask', why: 'real', parts: [], tax: 0, total: p.amt, base: p.amt } : read(words(p));
  /* quote: a quotation, gone: the bill has not come. gk = what Head Office decided */
  const kind = p => p.q ? 'quote' : !p.bill ? 'gone' : p.gk || look(p).k;
  const live = () => S().purchases.filter(p => p.st !== 'rej' && !p.dup), of = k => live().filter(p => kind(p) === k);

  const NAME = { gst: ['With GST', 'GST वाला'], non: ['Without GST', 'बिना GST'], ask: ['Please confirm', 'पक्का करें'], gone: ['Bill not received', 'बिल नहीं मिला'], quote: ['Quotation', 'Quotation'] };
  const chip = p => { const k = kind(p); return `<span class="tag ${{ gst: 'rec', non: 'mute', ask: 'wait', gone: 'no', quote: 'mute' }[k]}">${I({ gst: 'check', non: 'x', ask: 'eye', gone: 'alert', quote: 'file' }[k])}${t(NAME[k])}</span>`; };
  const reason = (r, p) => ({ comp: L('Bill of supply from a composition dealer. No tax is charged.', 'Composition डीलर का "bill of supply" है। Tax नहीं लगा।'), none: L('No GST number and no tax line on the bill.', 'बिल पर न GST नंबर है, न tax की लाइन।'), bad: L('A GST number is there, but one letter was not read clearly.', 'GST नंबर है, पर एक अक्षर साफ़ नहीं पढ़ा गया।'), nonum: L('Tax is written, but there is no GST number.', 'Tax लिखा है, पर GST नंबर नहीं है।'), says: L('The bill says "GST included", but shows no GST number and no tax amount.', 'बिल पर "GST included" लिखा है, पर न GST नंबर है, न tax की रकम।'), notax: L('A GST number is there, but no tax is charged.', 'GST नंबर है, पर tax नहीं लगा।'), real: L('This is your real photo. The sample does not read real bills, so it asks.', 'यह आपकी असली फोटो है। सैंपल असली बिल नहीं पढ़ता, इसलिए पूछ रहा है।') }[r.why] || L(`${r.parts.map(x => `${x.n} ${x.r}%`).join(' + ')}, tax ${inr(Math.round(r.tax))}`, `${r.parts.map(x => `${x.n} ${x.r}%`).join(' + ')}, tax ${inr(Math.round(r.tax))}`)) + (p && p.gk ? ' ' + L('Head Office confirmed this.', 'हेड ऑफिस ने पक्का किया।') : '');

  /* ---------- the two sections ---------- */
  const can = () => S().role === 'ho';
  function split(list) {
    const A = list.filter(p => p.st !== 'rej' && !p.dup), G = k => A.filter(p => kind(p) === k), a = G('gst'), b = G('non'), q = G('ask'), gone = G('gone'), tax = Math.round(sum(a, p => look(p).tax));
    const row = p => { const r = look(p); return `<li><a href="#/purchases/${p.id}"><span class="th">${pic(p)}</span><span class="tx"><strong>${t(p.it)}</strong><small>${esc(p.sup)}, ${fd(p.d)}</small><small>${kind(p) === 'gst' && r.no ? `${r.no.n} · ` : ''}${reason(r)}</small></span><span class="ta">${inr(p.amt)}</span>${I('right')}</a></li>`; };
    const sec = (k, h, list2, note, rep) => `<section class="card gs2 ${k}"><header><div><h2>${h} <span class="cnt z">${list2.length}</span></h2><p class="amt">₹${num(sum(list2, p => p.amt))}</p><p class="sm1">${note}</p></div>${go(I('down') + L('Download', 'Download करें'), 'reports?r=' + rep, 'b gh sm')}</header>${list2.length ? `<ul class="tray">${list2.map(row).join('')}</ul>` : `<div class="none"><p>${L('No bill here.', 'यहां कोई बिल नहीं है।')}</p></div>`}</section>`;
    return (q.length ? card(`${L('With GST or without? Please confirm', 'GST है या नहीं? पक्का करें')} <span class="cnt">${q.length}</span>`, `<ul class="tray">${q.map(p => `<li><button type="button" data-act="open:gst:${p.id}"><span class="th">${pic(p)}</span><span class="tx"><strong>${t(p.it)}</strong><small>${esc(p.sup)}, ${fd(p.d)}</small><small class="why">${reason(look(p))}</small></span><span class="ta">${inr(p.amt)}${can() ? `<span class="lnk">${L('Check', 'जांचें')}</span>` : ''}</span>${I('right')}</button></li>`).join('')}</ul>`) : '') +
      `<div class="g gg">${sec('gst', L('Bills with GST', 'GST वाले बिल'), a, L(`₹${num(tax)} of this is GST`, `इसमें GST ₹${num(tax)} है`), 'gst')}${sec('non', L('Bills without GST', 'बिना GST के बिल'), b, L('No GST is charged on these', 'इन पर GST नहीं लगा है'), 'nog')}</div>` +
      `<p class="fn">${I('eye')}<span>${L('The app puts a bill in "with GST" only when it finds both: a GST number that is correct, and the tax amount. If it is not sure, it asks.', 'App किसी बिल को "GST वाला" तभी मानता है, जब दोनों मिलें: सही GST नंबर और tax की रकम। पक्का न हो तो पूछता है।')}${gone.length ? ' ' + L(`${gone.length} bills have not come yet, so they are in neither section.`, `${gone.length} बिल अभी नहीं आए, इसलिए किसी हिस्से में नहीं हैं।`) : ''} ${btn(L('Check a GST number', 'कोई GST नंबर जांचें'), 'open:gstno', 'txt sm')}</span></p>`;
  }

  /* ---------- what was found on one bill ---------- */
  function proof(p) {
    const k = kind(p), r = look(p); if (k === 'gone' || k === 'quote') return '';
    const li = (ok, a, b) => `<li class="${ok === null ? 'q' : ok ? 'y' : 'n'}">${I(ok === null ? 'eye' : ok ? 'check' : 'x')}<div><strong>${a}</strong><small>${b}</small></div></li>`, n = r.no;
    const rows = r.why === 'real' ? li(null, L('Real photo', 'असली फोटो'), reason(r)) : li(n ? (r.good ? true : null) : false, L('GST number of the supplier', 'सप्लायर का GST नंबर'), n ? r.good ? `<b class="gno">${n.n}</b> ${L(`${n.state}. The number is correct.`, `${n.state}। नंबर सही है।`)}` : `<b class="gno">${n.n}</b> ${wrong(n.why)}` : L('Not on the bill', 'बिल पर नहीं है')) +
      li(r.tax > 0, L('Tax lines', 'Tax की लाइन'), r.tax ? r.parts.map(x => `${x.n} ${x.r}%: ₹${num(x.a, 2)}`).join(', ') : L('Not on the bill', 'बिल पर नहीं है')) +
      (r.tax ? li(r.adds, L('Does the total add up?', 'जोड़ सही है?'), `₹${num(r.base, 2)} + ₹${num(r.tax, 2)} = ₹${num(r.total, 2)}`) + li(r.own ? true : null, L('Our own GST number on the bill', 'बिल पर हमारा GST नंबर'), r.own ? L('Yes', 'है') : L('Missing. Ask the supplier for a corrected bill.', 'नहीं है। सप्लायर से ठीक किया हुआ बिल मांगें।')) : '');
    return card(`${L('GST check', 'GST की जांच')} ${chip(p)}`, `<ul class="prf">${rows}</ul><p class="fn">${I('eye')}${reason(r, p)}</p>`, can() ? btn(k === 'ask' ? L('Confirm', 'पक्का करें') : L('Change', 'बदलें'), 'open:gst:' + p.id, k === 'ask' ? 'pri sm' : 'gh sm') : '');
  }

  const shut = () => `<button class="b txt" value="x">${L('Close', 'बंद करें')}</button>`;
  const live1 = n => n.ok ? `${I('check')}${L(`Correct number, ${n.state}`, `सही नंबर, ${n.state}`)}` : `${I('alert')}${wrong(n.why)}`;
  function box(id) {
    const p = S().purchases.find(y => y.id === id), r = look(p), n = r.no || { n: '' };
    ask(L('With GST or without?', 'GST वाला है या बिना GST?'), `<div class="pdl"><div class="im">${pic(p)}</div><div><p class="mm"><strong>${esc(p.sup)}</strong> ${inr(p.amt)}</p><p class="lead">${reason(r)}</p>${r.why === 'bad' ? `<div class="ocr one"><label>${L('GST number, match it with the photo', 'GST नंबर, फोटो से मिलाकर ठीक करें')}<input data-gn value="${esc(n.n)}" maxlength="15" autocapitalize="characters" spellcheck="false"><small class="lo" data-gr>${live1(number(n.n))}</small></label></div>` : ''}</div></div>`,
      can() ? btn(L('With GST', 'GST वाला'), 'gst:set:gst:' + id, 'pri', 'check') + btn(L('Without GST', 'बिना GST'), 'gst:set:non:' + id, 'gh') + shut() : `<p class="lead">${L('Head Office decides this.', 'यह हेड ऑफिस तय करता है।')}</p>` + shut());
  }
  const tool = () => ask(L('Check a GST number', 'GST नंबर जांचें'), `<p class="lead">${L('Type the number from any bill. The app tells if a letter is wrong.', 'किसी भी बिल का नंबर लिखें। कोई अक्षर ग़लत हो तो app बता देगा।')}</p><div class="ocr one"><label>${L('GST number', 'GST नंबर')}<input data-gn maxlength="15" autocapitalize="characters" spellcheck="false" placeholder="${D.SUP['Model Cement Agency'].g}"><small class="lo" data-gr>${I('eye')}${L('15 letters and digits', '15 अक्षर और अंक')}</small></label></div><p class="fn">${I('alert')}${L('This finds typing mistakes. Whether the number is still active can be seen only on the GST website.', 'इससे लिखने की ग़लती पकड़ी जाती है। नंबर अभी चालू है या नहीं, यह सिर्फ़ GST की website पर दिखता है।')}</p>`, shut());
  document.addEventListener('input', e => { if (e.target.dataset.gn === undefined) return; const n = number(e.target.value), o = $('[data-gr]'); o.className = n.ok ? '' : 'lo'; o.innerHTML = live1(n); });
  const act = {
    set: (k, id) => {
      const p = S().purchases.find(y => y.id === id), f = $('[data-gn]'); if (k === 'gst' && f) { const n = number(f.value); if (!n.ok) return toast(L('Correct the GST number first.', 'पहले GST नंबर ठीक करें।')); p.gno = n.n; }
      p.gk = k; $('#dlg').close(); X.log('jos', k === 'gst' ? ['Put the bill in "with GST"', 'बिल को "GST वाला" माना'] : ['Put the bill in "without GST"', 'बिल को "बिना GST" माना'], id, p.gno ? [p.gno, p.gno] : null); toast(k === 'gst' ? L('Moved to bills with GST.', 'GST वाले बिलों में रखा।') : L('Moved to bills without GST.', 'बिना GST के बिलों में रखा।')); X.render(true);
    }
  };

  /* ---------- the two lists for the accountant ---------- */
  const part = (r, n) => { const a = sum(r.parts.filter(x => x.n === n), x => x.a); return a || ''; };
  X.REP.gst = [L => L('Bills with GST', 'GST वाले बिल'), () => [[L('Date', 'तारीख'), L('Bill no.', 'बिल नंबर'), L('Supplier', 'सप्लायर'), L('GST number', 'GST नंबर'), L('State', 'राज्य'), L('Before tax', 'Tax से पहले'), 'CGST', 'SGST', 'IGST', L('Total', 'कुल'), L('Record', 'रिकॉर्ड')], ...of('gst').map(p => { const r = look(p); return [p.d, p.no || '', p.sup, r.no ? r.no.n : '', r.no && r.no.state || '', r.base, part(r, 'CGST'), part(r, 'SGST'), part(r, 'IGST'), p.amt, p.id]; })]];
  X.REP.nog = [L => L('Bills without GST', 'बिना GST के बिल'), () => [[L('Date', 'तारीख'), L('Bill no.', 'बिल नंबर'), L('Supplier', 'सप्लायर'), L('Item', 'सामान'), L('Amount', 'रकम'), L('Why', 'क्यों'), L('Record', 'रिकॉर्ड')], ...of('non').map(p => [p.d, p.no || '', p.sup, t(p.it), p.amt, reason(look(p), p), p.id])]];
  Object.assign(X.OPEN, { gst: box, gstno: tool }); X.A.gst = (k, ...v) => act[k](...v);
  window.GST = { number, read, words, look, kind, of, split, proof, chip, pic, paper, reason };
})();
