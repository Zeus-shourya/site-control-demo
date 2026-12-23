/* Site Control: the phone screens for site staff. Every job is photo, tap, send. A photo taken here stays on the phone; it is never uploaded. */
(() => {
  const X = APP, { D, L, t, hi, fd, num, plate, mach, mstat, I, MC, PIC, btn, toast, $ } = X, S = () => X.S;
  const F = {
    material: { n: ['Material arrived', 'सामान आया'], o: ['सामान आया', 'Material arrived'], pic: 'material' }, bill: { n: ['Send a bill', 'बिल भेजें'], o: ['बिल भेजें', 'Send a bill'], pic: 'bill' }, diesel: { n: ['Diesel slip', 'डीज़ल पर्ची'], o: ['डीज़ल पर्ची', 'Diesel slip'], pic: 'diesel' },
    reading: { n: ['Machine reading', 'मशीन रीडिंग'], o: ['मशीन रीडिंग', 'Machine reading'], pic: 'reading' }, breakdown: { n: ['Machine breakdown', 'मशीन खराब'], o: ['मशीन खराब', 'Breakdown'], pic: 'breakdown' }, attendance: { n: ['Attendance sheet', 'हाज़िरी शीट'], o: ['हाज़िरी शीट', 'Attendance'], pic: 'attendance' }
  };
  const USE = [['mat', ['Site material', 'साइट का सामान'], 'other'], ['rep', ['Machine repair', 'मशीन की मरम्मत'], 'breakdown'], ['tool', ['Tools', 'औज़ार'], 'engine'], ['elec', ['Electrical', 'बिजली'], 'battery']];
  const ITEM = [['cement', ['Cement', 'सीमेंट']], ['sand', ['Sand', 'रेत']], ['stone', ['Aggregate', 'गिट्टी']], ['steel', ['Steel', 'सरिया']], ['other', ['Something else', 'कुछ और']]];
  const ISSUE = [['tyre', ['Tyre', 'टायर']], ['oil', ['Oil leak', 'तेल लीक']], ['engine', ['Engine', 'इंजन']], ['battery', ['Battery, wiring', 'बैटरी, तार']], ['brake', ['Brake', 'ब्रेक']], ['other', ['Something else', 'कुछ और']]];
  const steps = f => ({ material: ['photo', 'item', 'qty'], bill: f.v.use === 'rep' ? ['photo', 'use', 'mach', 'amt'] : ['photo', 'use', 'amt'], diesel: ['photo', 'mach', 'litres'], reading: ['mach', 'photo', 'meter'], breakdown: ['mach', 'issue'], attendance: ['photo'], share: ['sheet', 'kind'] }[f.k]);
  const sample = f => ({
    diesel: () => ART.slipPhoto({ no: '4471', date: '23 Dec 2026', plate: 'DM 01 A 1002', litres: '65' }), bill: () => ART.billPhoto({ shop: 'Sample Hardware Store', no: 'SH-780', date: '23 Dec 2026', lines: [['Safety helmet 10 pc', '3,600.00'], ['Hand gloves 12 pair', '600.00']], total: '4,200' }), material: () => ART.truckPhoto(f.v.item || 'tipper'),
    reading: () => { const m = mach(f.v.mach || 'M-02'); return ART.meterPhoto((m.meter + m.per).toFixed(m.unit === 'hr' ? 1 : 0)); }, attendance: () => ART.sheetPhoto(), share: () => ART.billPhoto({ shop: 'Sample Hardware Store', no: 'SH-780', date: '23 Dec 2026', lines: [['Safety helmet 10 pc', '3,600.00'], ['Hand gloves 12 pair', '600.00']], total: '4,200' })
  }[f.k] || (() => ''))();

  const top = (h, back, right = '') => `<header class="pt">${back ? `<button type="button" data-act="${back}" aria-label="${L('Back', 'पीछे')}">${I('left')}</button>` : ''}<div>${h}</div>${right}</header>`;
  const net = () => `<button type="button" class="net ${S().off ? 'no' : ''}" data-act="net" aria-pressed="${S().off}">${I(S().off ? 'nowifi' : 'wifi')}${S().off ? L('No network', 'नेटवर्क नहीं') : L('Online', 'ऑनलाइन')}</button>`;
  const pnav = c => { const n = S().mine.filter(m => ['rej', 'back'].includes(m.st)).length; return `<nav class="pn" aria-label="${L('Menu', 'मेनू')}"><a href="#/"${c === 'home' ? ' aria-current="page"' : ''}>${I('home')}${L('Home', 'होम')}</a><a href="#/mine"${c === 'mine' ? ' aria-current="page"' : ''}>${I('file')}${L('My entries', 'मेरे काम')}${n ? `<b>${n}</b>` : ''}</a></nav>`; };
  const row = m => `<li><span class="mi2">${PIC(F[m.k].pic)}</span><div><strong>${t(m.t)}</strong><small>${m.id ? m.id + ', ' : ''}${fd(m.at)}</small>${m.why && ['rej', 'back'].includes(m.st) ? `<p>${L('Reason', 'कारण')}: ${t(m.why)}</p>` : ''}</div>${X.tag(m.st)}</li>`;

  const home = () => top(`<h1 tabindex="-1">${L('Hello, Ramesh', 'नमस्ते, रमेश')}</h1><p>${L('Sample Bridge Site', 'सैंपल ब्रिज साइट')}</p>`, '', net()) + `<div class="pb"><div class="tiles">${Object.entries(F).map(([k, f], i) => `<button type="button" class="tile${i > 3 ? ' lt' : ''}" data-act="flow:${k}">${PIC(f.pic)}<strong>${t(f.n)}</strong><small lang="${hi() ? 'en' : 'hi'}">${t(f.o)}</small></button>`).join('')}</div>
    <button type="button" class="wa" data-act="flow:share">${PIC('share')}<span><strong>${L('Photo is already in WhatsApp?', 'फोटो WhatsApp में है?')}</strong><small>${L('Share it to this app. No need to type again.', 'वहीं से इस app में Share करें। दोबारा लिखना नहीं पड़ेगा।')}</small></span>${I('right')}</button>
    <h2>${L('My last entries', 'मेरे पिछले काम')}</h2><ul class="mine">${S().mine.slice(0, 3).map(row).join('')}</ul></div>` + pnav('home');
  const mine = () => top(`<h1 tabindex="-1">${L('My entries', 'मेरे काम')}</h1>`, '', net()) + `<div class="pb"><p class="ph1">${L('You see only what you sent.', 'यहां सिर्फ़ आपके भेजे हुए काम दिखते हैं।')}</p><ul class="mine">${S().mine.map(row).join('')}</ul></div>` + pnav('mine');

  const cap = (d, sub) => `<div class="qh"><h1 tabindex="-1">${d}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`;
  const pads = () => `<div class="kp">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'x'].map(k => `<button type="button" data-act="key:${k}"${k === 'x' ? ` aria-label="${L('Erase', 'मिटाएं')}"` : ''}>${k === 'x' ? I('undo') : k}</button>`).join('')}</div>`;
  const number = (q, sub, u, warn, opt) => { const v = S().flow.v.num || ''; return cap(q, sub) + `<div class="nv${v ? '' : ' z'}"><output>${v ? (v.endsWith('.') ? v : num(v, 0) + (/\.0$/.test(v) ? '.0' : '')) : '0'}</output><span>${u}</span></div>${warn ? `<p class="warn">${I('alert')}${warn}</p>` : ''}${pads()}<div class="pf">${opt ? btn(opt, 'send:skip', 'gh lg') : ''}${btn(L('Send', 'भेजें'), 'send', 'sun lg' + (v ? '' : ' off'), 'send')}</div>`; };
  const picks = (list, act) => `<div class="pk">${list.map(([k, n, p]) => `<button type="button" data-act="${act}:${k}">${PIC(p || k)}<strong>${t(n)}</strong></button>`).join('')}</div>`;

  function step(f) {
    const s = steps(f), k = s[f.i], pic = f.shot ? `<img class="photo" src="${f.shot}" alt="${L('Your photo', 'आपकी फोटो')}">` : f.v.shot ? sample(f) : '';
    const Q = { diesel: L('Take a photo of the slip', 'पर्ची की फोटो लें'), bill: L('Take a photo of the bill or QR', 'बिल या QR की फोटो लें'), material: L('Take a photo of the truck and slip', 'गाड़ी और पर्ची की फोटो लें'), reading: L('Take a photo of the meter', 'मीटर की फोटो लें'), attendance: L('Take a photo of the attendance sheet', 'हाज़िरी शीट की फोटो लें') };
    const V = {
      photo: () => pic ? cap(L('Is the photo clear?', 'फोटो साफ़ है?')) + `<div class="sh1">${pic}</div><div class="pf">${btn(L('Take again', 'दोबारा लें'), 'shot:again', 'gh lg', 'camera')}${btn(s.length === 1 ? L('Send', 'भेजें') : L('Yes, clear', 'हां, साफ़ है'), s.length === 1 ? 'send' : 'step:next', 'sun lg', 'check')}</div>`
        : cap(Q[f.k]) + `<div class="cam">${PIC(F[f.k].pic)}<i></i><i></i><i></i><i></i></div><div class="pf v"><label class="b sun lg">${I('camera')}${L('Open the camera', 'कैमरा खोलें')}<input type="file" accept="image/*" capture="environment" data-shot></label>${btn(L('Use a sample photo', 'सैंपल फोटो से देखें'), 'shot:sample', 'gh lg')}</div><p class="tiny">${I('lock')}${L('In this sample your photo stays on your phone.', 'इस सैंपल में आपकी फोटो आपके फोन में ही रहती है।')}</p>`,
      mach: () => { const g = f.k === 'diesel' && f.v.shot === 1 ? mach('M-02') : null, ls = D.MACHINES.filter(m => f.k !== 'diesel' || m.burn); return cap(L('Which machine?', 'कौन सी मशीन?'), g ? '' : L('Tap the picture.', 'तस्वीर दबाएं।')) + (g ? `<div class="gs"><p>${I('eye')}${L('The slip says 1002. Is it this one?', 'पर्ची पर 1002 लिखा है। यही मशीन है?')}</p><button type="button" data-act="mach:M-02">${MC(g.art)}<span><strong>${t(g.s)}</strong>${plate(g)}</span>${btnLook(L('Yes', 'हां'))}</button></div><p class="ph1">${L('Or choose another', 'या दूसरी चुनें')}</p>` : '') + `<div class="pk m">${ls.map(m => `<button type="button" data-act="mach:${m.id}">${MC(m.art)}<strong>${t(m.s)}</strong>${plate(m, 'sm')}</button>`).join('')}</div>`; },
      litres: () => number(L('How many litres?', 'कितने लीटर?'), f.v.shot === 1 ? L('Read from the slip. Correct it if it is wrong.', 'पर्ची से पढ़ा है। ग़लत हो तो ठीक करें।') : '', L('litres', 'लीटर')), item: () => cap(L('What arrived?', 'क्या आया?')) + picks(ITEM, 'pick:item'), use: () => cap(L('What is it for?', 'किस काम का है?')) + picks(USE, 'pick:use'),
      qty: () => number(L('How much?', 'कितना आया?'), L('Write what the slip says. You can skip it.', 'पर्ची पर जो लिखा है वही भरें। छोड़ भी सकते हैं।'), D.MATERIAL[f.v.item]?.u || L('pieces', 'नग'), '', L('I do not know', 'पता नहीं')), amt: () => number(L('How much is the bill?', 'बिल कितने का है?'), f.v.shot === 1 ? L('Read from the photo. Correct it if it is wrong.', 'फोटो से पढ़ा है। ग़लत हो तो ठीक करें।') : L('You can skip it. Head Office will fill it.', 'छोड़ सकते हैं। हेड ऑफिस भर देगा।'), L('rupees', 'रुपये'), '', L('I do not know', 'पता नहीं')),
      meter: () => { const m = mach(f.v.mach), n = +f.v.num || 0; return number(L('What does the meter say?', 'मीटर पर कितना लिखा है?'), L(`Last time: ${num(m.meter, m.unit === 'hr' ? 1 : 0)}`, `पिछली बार: ${num(m.meter, m.unit === 'hr' ? 1 : 0)}`), X.unit(m), n && n < m.meter ? L('This is less than last time. Look at the meter once more.', 'यह पिछली बार से कम है। मीटर एक बार फिर देखें।') : ''); },
      issue: () => cap(L('What is wrong?', 'क्या खराब है?'), t(mach(f.v.mach).s)) + picks(ISSUE, 'issue'),
      sheet: () => cap(L('Share it from WhatsApp', 'WhatsApp से Share करें'), L('Send the photo in your group as you do now. Then press Share and choose Site Control.', 'ग्रुप में फोटो पहले की तरह भेजें। फिर Share दबाकर Site Control चुनें।')) + `<div class="chat"><div class="bub"><div class="th">${sample(f)}</div><p>${L('Helmets and gloves, 4200', 'हेलमेट और दस्ताने, 4200')}</p><small>10:12</small></div><div class="ss"><p>${L('Share with', 'किसके साथ Share करें')}</p><div><span><i></i>${L('Mail', 'मेल')}</span><button type="button" data-act="step:next">${ART.mark}Site Control</button><span><i></i>${L('Files', 'फाइल')}</span><span><i></i>${L('Copy', 'कॉपी')}</span></div></div></div><p class="tiny">${I('alert')}${L('This works on Android phones after the app is added to the home screen. iPhones use the camera button.', 'यह Android फोन पर चलता है, app को home screen पर जोड़ने के बाद। iPhone पर कैमरा बटन इस्तेमाल करें।')}</p>`,
      kind: () => cap(L('What is this photo?', 'यह किसकी फोटो है?'), L('Date and time are filled by themselves.', 'तारीख और समय अपने आप भर गए।')) + `<div class="sh1 s">${sample(f)}</div>` + picks([['bill', F.bill.n, 'bill'], ['diesel', F.diesel.n, 'diesel'], ['material', F.material.n, 'material']], 'kind')
    };
    return top(`<p class="fl1">${f.k === 'share' ? L('From WhatsApp', 'WhatsApp से') : t(F[f.k].n)}</p>`, 'step:back', s.length > 1 ? `<span class="sn">${f.i + 1}/${s.length}</span>` : '') + `<div class="pb fw">${V[k]()}</div>`;
  }
  const btnLook = x => `<em>${I('check')}${x}</em>`;
  const done = f => `<div class="dn ${f.off ? 'off' : ''}"><div>${I(f.off ? 'phone' : 'check')}</div><h1 tabindex="-1">${f.off ? L('Saved on your phone', 'फोन में सेव हो गया') : L('Sent', 'भेज दिया')}</h1><p>${f.off ? L('It will go by itself when the network returns. You do not have to do it again.', 'नेटवर्क आते ही अपने आप चला जाएगा। दोबारा नहीं करना है।') : t(f.msg)}</p><p class="idn">${f.id}</p><div class="pf v">${btn(L('Send one more', 'एक और भेजें'), 'flow:' + (f.k === 'share' ? 'bill' : f.k), 'gh lg', 'plus')}${btn(L('Home', 'होम'), 'home', 'sun lg', 'home')}</div></div>`;

  function view(r) {
    const f = S().flow, body = r.a === 'do' && f ? (f.id ? done(f) : step(f)) : r.a === 'mine' ? mine() : home();
    const tips = [[L('Three taps', 'तीन बार दबाना'), L('Photo, machine, send. Reading and litres are suggested from the photo.', 'फोटो, मशीन, भेजें। लीटर और रीडिंग फोटो से सुझाई जाती है।')], [L('Works without network', 'बिना नेटवर्क भी चलता है'), L('Press "Online" on the phone, send an entry, then switch it back.', 'फोन पर "ऑनलाइन" दबाएं, एक एंट्री भेजें, फिर वापस चालू करें।')], [L('One entry, everyone sees it', 'एक एंट्री, सबको दिखेगी'), L('Send a slip here, then view as Head Office. It is waiting there.', 'यहां से पर्ची भेजें, फिर हेड ऑफिस की screen देखें। वहां जांच के लिए मिलेगी।')]];
    return `<main class="sv"><aside><h2>${L('Site staff, on their own phone', 'साइट स्टाफ, अपने ही फोन पर')}</h2>${tips.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</aside><div class="phone"><div class="scr">${body}</div></div></main>`;
  }

  /* ---------- saving ---------- */
  const next = (list, pre, w = 4) => pre + String(Math.max(...list.map(x => +x.id.replace(/\D/g, ''))) + 1).padStart(w, '0');
  function store(e) {
    const s = S(); s.mine.unshift({ id: e.id, k: e.k, t: e.t, st: s.off ? 'phone' : e.st, at: D.TODAY }); if (s.off) s.queue.push(e); else put(e);
  }
  function put(e) {
    const s = S(); if (e.to === 'purchases') s.purchases.unshift(e.rec); if (e.to === 'slips') s.slips.unshift(e.rec); if (e.to === 'receipts') s.receipts.unshift(e.rec); if (e.to === 'read') s.read[e.rec.m] = e.rec.v; if (e.to === 'mst') s.mst[e.rec.m] = 'down';
    X.log('ram', e.log, e.ref || e.id, e.chg || null);
  }
  function flush() { const s = S(), n = s.queue.length; s.queue.forEach(e => { put(e); const m = s.mine.find(x => x.id === e.id); if (m) m.st = e.st; }); s.queue = []; return n; }
  const ids = (list, pre) => next([...list, ...S().queue.filter(q => q.id.startsWith(pre)).map(q => ({ id: q.id })), { id: pre + '0' }], pre);

  function send(skip) {
    const s = S(), f = s.flow, v = f.v, n = skip ? 0 : +v.num || 0; if (!skip && ['litres', 'meter', 'qty', 'amt'].includes(steps(f)[f.i]) && !n) return toast(L('Enter the number first.', 'पहले नंबर भरें।'));
    const m = v.mach && mach(v.mach), H = ['Head Office will check it.', 'हेड ऑफिस इसे जांच लेगा।']; let e;
    if (f.k === 'diesel') { const id = ids(s.slips, 'DSL-'); e = { id, to: 'slips', st: 'check', t: [`Diesel ${num(n)} litres, ${m.s[0]}`, `डीज़ल ${num(n)} लीटर, ${m.s[1]}`], rec: { id, d: D.TODAY, m: m.id, l: n, by: 'ram', st: 'check', shot: f.shot }, log: ['Sent a diesel slip', 'डीज़ल पर्ची भेजी'], msg: H }; }
    if (f.k === 'bill') { const id = ids(s.purchases, 'PUR-'), smp = v.shot === 1, it = v.use === 'rep' ? [`Repair, ${m.s[0]}`, `मरम्मत, ${m.s[1]}`] : smp ? ['Safety helmets and gloves', 'हेलमेट और दस्ताने'] : USE.find(u => u[0] === v.use)[1]; e = { id, to: 'purchases', st: 'wait', t: it, rec: { id, d: D.TODAY, by: 'ram', it, sup: smp ? 'Sample Hardware Store' : L('To be read from the bill', 'बिल से भरना है'), amt: n, head: v.use, st: 'wait', bill: 1, no: smp ? 'SH-780' : '', m: m ? m.id : undefined, shot: f.shot, lines: smp ? [['Safety helmet 10 pc', '3,600.00'], ['Hand gloves 12 pair', '600.00']] : [] }, log: ['Sent a bill for approval', 'बिल मंज़ूरी के लिए भेजा'], msg: ['The Site Head will approve it.', 'साइट हेड इसे मंज़ूर करेंगे।'] }; if (s.guide === 1) s.gid = id; }
    if (f.k === 'material') { const id = ids(s.receipts, 'MAT-'), it = ITEM.find(x => x[0] === v.item)[1]; e = { id, to: 'receipts', st: 'check', t: [`${it[0]} arrived`, `${it[1]} आया`], rec: { id, d: D.TODAY, k: v.item, n: it, q: n, no: '', by: 'ram', st: 'check' }, log: ['Sent material received', 'आया हुआ सामान भेजा'], msg: H }; }
    if (f.k === 'reading') { const id = 'RDG-' + v.mach.slice(2) + '23'; e = { id, to: 'read', st: 'check', t: [`Reading ${num(n)}, ${m.s[0]}`, `रीडिंग ${num(n)}, ${m.s[1]}`], rec: { m: m.id, v: n }, log: ['Sent a meter reading', 'मीटर रीडिंग भेजी'], msg: H }; }
    if (f.k === 'breakdown') { const is = ISSUE.find(x => x[0] === v.issue)[1]; e = { id: 'BRK-' + v.mach.slice(2) + '23', ref: m.id, to: 'mst', st: 'sent', t: [`${m.s[0]}: ${is[0]}`, `${m.s[1]}: ${is[1]}`], rec: { m: m.id }, log: ['Reported a breakdown', 'मशीन खराब बताई'], chg: is, msg: ['The Site Head and Head Office can see it now.', 'साइट हेड और हेड ऑफिस को अभी दिख गया।'] }; }
    if (f.k === 'attendance') e = { id: 'ATT-DEC', to: '', st: 'sent', t: ['Attendance sheet, December', 'हाज़िरी शीट, दिसंबर'], log: ['Sent the attendance sheet', 'हाज़िरी शीट भेजी'], msg: H };
    e.k = f.k; store(e); f.id = e.id; f.off = s.off; f.msg = e.msg; X.render();
  }

  const A = {
    flow: k => { S().flow = { k, i: 0, v: {} }; X.nav('do/' + k); }, home: () => { S().flow = null; X.nav(''); },
    step: d => { const f = S().flow; if (d === 'back') { if (f.i === 0) return A.home(); f.i--; if (steps(f)[f.i] === 'photo') { delete f.v.shot; delete f.shot; } delete f.v.num; } else { f.i++; pre(f); } X.render(); },
    shot: k => { const f = S().flow; delete f.shot; if (k === 'again') delete f.v.shot; else f.v.shot = 1; X.render(); }, mach: id => { S().flow.v.mach = id; A.step('next'); }, pick: (k, v) => { S().flow.v[k] = v; A.step('next'); }, issue: v => { S().flow.v.issue = v; send(); },
    kind: k => { S().flow = { k, i: 1, v: { shot: k === 'bill' ? 1 : 2 } }; X.nav('do/' + k); }, send: k => send(k === 'skip'),
    key: k => { const v = S().flow.v; let n = v.fresh ? '' : v.num || ''; v.fresh = 0; if (k === 'x') n = v.num ? v.num.slice(0, -1) : ''; else if (k === '.' ? !n.includes('.') : n.replace('.', '').length < 7) n += k === '.' && !n ? '0.' : k; v.num = n.replace(/^0+(?=\d)/, ''); X.render(true); },
    net: () => { const s = S(); s.off = !s.off; if (!s.off) { const n = flush(); toast(n ? L(`Network is back. ${n} sent by itself.`, `नेटवर्क आ गया। ${n} एंट्री अपने आप चली गई।`) : L('Online', 'ऑनलाइन')); } X.render(true); }
  };
  /* Suggest the number from the sample photo; the first key pressed replaces it. */
  function pre(f) { const k = steps(f)[f.i]; if (f.v.shot !== 1) return; const m = f.v.mach && mach(f.v.mach); f.v.num = k === 'litres' ? '65' : k === 'amt' ? '4200' : k === 'meter' ? (m.meter + m.per).toFixed(m.unit === 'hr' ? 1 : 0) : ''; f.v.fresh = 1; }
  document.addEventListener('change', e => { if (e.target.dataset.shot === undefined || !e.target.files[0]) return; const f = S().flow; f.shot = URL.createObjectURL(e.target.files[0]); f.v.shot = 2; X.render(); });

  function sampleBill() { const s = S(); s.flow = { k: 'bill', i: 2, v: { shot: 1, use: 'tool', num: '4200' } }; const g = s.guide; s.guide = 1; const r = X.render; send(); s.guide = g; s.flow = null; return s.gid; }
  window.SITE = { view, act: (k, ...v) => A[k] && A[k](...v), sampleBill };
  X.render();
})();
