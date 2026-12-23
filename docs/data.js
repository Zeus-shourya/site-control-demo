/* Made-up sample records for the clickable screens. No real company, person, machine or amount is used here.
   Text that people read is stored as [English, Hindi]. */
(() => {
  const TODAY = '2026-12-23';
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const day = n => `2026-12-${String(n).padStart(2, '0')}`;

  const PEOPLE = {
    arv: { n: ['Arvind', 'अरविंद'], r: ['Site Head', 'साइट हेड'] }, ram: { n: ['Ramesh', 'रमेश'], r: ['Site Supervisor', 'साइट सुपरवाइज़र'] },
    sun: { n: ['Sunil', 'सुनील'], r: ['Lab and Store', 'लैब और स्टोर'] }, kav: { n: ['Kavita', 'कविता'], r: ['Site Engineer', 'साइट इंजीनियर'] },
    mee: { n: ['Meena', 'मीना'], r: ['Head Office Purchase', 'हेड ऑफिस खरीद'] }, jos: { n: ['Joseph', 'जोसफ़'], r: ['Head Office Accounts', 'हेड ऑफिस लेखा'] },
    dir: { n: ['Director', 'डायरेक्टर'], r: ['Director', 'डायरेक्टर'] }
  };

  /* unit: meter in hours or km. next/last: service readings. alias: names people really use for the machine. */
  const MACHINES = [
    { id: 'M-01', art: 'excavator', n: ['Excavator, 20 tonne', 'एक्सकेवेटर, 20 टन'], s: ['Excavator', 'एक्सकेवेटर'], plate: 'DM 01 A 1001', alias: ['Poklain', 'Badi machine'], unit: 'hr', own: 1, st: 'work', start: 4061, per: 8, burn: 13.8, every: 250, last: ['2026-11-19', 3968], miss: [6] },
    { id: 'M-02', art: 'backhoe', n: ['Backhoe loader (JCB)', 'बैकहो लोडर (JCB)'], s: ['JCB', 'JCB'], plate: 'DM 01 A 1002', alias: ['JCB 2', 'Purani JCB'], unit: 'hr', own: 1, st: 'work', start: 6112, per: 6, burn: 5.2, every: 250, last: ['2026-11-12', 6050], miss: [9, 17] },
    { id: 'M-03', art: 'roller', n: ['Soil roller, 11 tonne', 'सॉइल रोलर, 11 टन'], s: ['Roller', 'रोलर'], plate: 'DM 01 A 1003', alias: ['Compactor'], unit: 'hr', own: 1, st: 'work', start: 2240, per: 5, burn: 7.1, every: 250, last: ['2026-11-30', 2236], miss: [] },
    { id: 'M-04', art: 'tipper', n: ['Tipper 1', 'टिपर 1'], s: ['Tipper 1', 'टिपर 1'], plate: 'DM 01 A 1004', alias: ['Dumper 1'], unit: 'km', own: 1, st: 'work', start: 58210, per: 92, burn: .31, every: 10000, last: ['2026-09-12', 51900], miss: [4, 5, 11, 12, 18, 19] },
    { id: 'M-05', art: 'tipper', n: ['Tipper 2', 'टिपर 2'], s: ['Tipper 2', 'टिपर 2'], plate: 'DM 01 A 1005', alias: ['Dumper 2'], unit: 'km', own: 1, st: 'idle', since: 15, start: 61480, per: 88, burn: .32, every: 10000, last: null, miss: [3] },
    { id: 'M-06', art: 'mixer', n: ['Transit mixer', 'ट्रांज़िट मिक्सर'], s: ['Mixer', 'मिक्सर'], plate: 'DM 01 A 1006', alias: ['TM', 'Millar gaadi'], unit: 'km', own: 1, st: 'work', start: 33870, per: 58, burn: .44, every: 10000, last: ['2026-08-20', 28650], miss: [8] },
    { id: 'M-07', art: 'crane', n: ['Mobile crane', 'मोबाइल क्रेन'], s: ['Crane', 'क्रेन'], plate: 'DM 01 A 1007', alias: ['Hydra'], unit: 'hr', own: 0, st: 'work', start: 9120, per: 4, burn: 6.4, every: 250, last: null, miss: [2, 10], rent: { by: 'Sample Crane Service', basis: ['Per hour', 'घंटे के हिसाब से'], rate: 1450 } },
    { id: 'M-08', art: 'plant', n: ['Batching plant', 'बैचिंग प्लांट'], s: ['Batching plant', 'बैचिंग प्लांट'], plate: '', alias: ['RMC plant'], unit: 'hr', own: 1, st: 'work', start: 1874, per: 6, burn: 0, every: 500, last: ['2026-10-05', 1610], miss: [] },
    { id: 'M-09', art: 'genset', n: ['Generator, 125 kVA', 'जनरेटर, 125 kVA'], s: ['Generator', 'जनरेटर'], plate: '', alias: ['DG', 'Genset'], unit: 'hr', own: 1, st: 'work', start: 7705, per: 9, burn: 11.6, every: 250, last: ['2026-11-18', 7612], miss: [13] },
    { id: 'M-10', art: 'tanker', n: ['Water tanker', 'पानी का टैंकर'], s: ['Water tanker', 'पानी का टैंकर'], plate: 'DM 01 A 1010', alias: ['Tanker'], unit: 'km', own: 1, st: 'down', since: 21, start: 27340, per: 41, burn: .26, every: 10000, last: ['2026-07-02', 22870], miss: [16] }
  ];

  /* Daily log and diesel slips for 1 to 22 December, generated once from a fixed seed so every visit shows the same numbers. */
  const LOG = {}, SLIPS = []; let sn = 201;
  MACHINES.forEach((m, k) => {
    const r = rng(900 + k * 17); let meter = m.start, tank = 0; LOG[m.id] = [];
    for (let d = 1; d <= 22; d++) {
      const off = m.since && d >= m.since, rest = !off && r() < .07, miss = m.miss.includes(d);
      let run = off || rest ? 0 : m.per * (.72 + r() * .5); run = m.unit === 'hr' ? Math.round(run * 2) / 2 : Math.round(run);
      const open = +meter.toFixed(1), close = +(meter + run).toFixed(1); meter += run; tank += run * m.burn;
      LOG[m.id].push({ d: day(d), open: miss ? null : open, close: miss ? null : close, run: miss ? null : run, note: miss ? 'miss' : off ? m.st : rest ? 'rest' : '' });
      if (m.burn && tank > (m.unit === 'hr' ? 95 : 60) || (d === 22 && tank > 15)) { const l = Math.max(15, Math.round(tank / 5) * 5); SLIPS.push({ id: 'DSL-' + String(sn++).padStart(4, '0'), d: day(d), m: m.id, l, by: d % 3 ? 'ram' : 'sun', st: d >= 21 ? 'check' : 'ok' }); tank -= l; }
    }
    m.meter = +meter.toFixed(1);
  });
  SLIPS.sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0).forEach((s, i, all) => { s.id = 'DSL-' + String(200 + all.length - i).padStart(4, '0'); });

  const DIESEL_MONTHS = [['Jul', 'जुल॰', 7840], ['Aug', 'अग॰', 6310], ['Sep', 'सित॰', 8960], ['Oct', 'अक्टू॰', 10720], ['Nov', 'नव॰', 11100]];
  /* November: total of the slips against the month-end register */
  const DIESEL_NOV = [['M-01', 3050, 3050], ['M-02', 870, 870], ['M-03', 990, 990], ['M-04', 800, 800], ['M-05', 780, 780], ['M-06', 720, 790], ['M-07', 700, 700], ['M-09', 2900, 2900], ['M-10', 290, 290]];

  const HEADS = { mat: ['Material', 'सामान'], rep: ['Repair and service', 'मरम्मत और सर्विस'], tool: ['Tools and small items', 'औज़ार और छोटा सामान'], elec: ['Electrical', 'बिजली'], fuel: ['Diesel', 'डीज़ल'], rent: ['Machine rent', 'मशीन किराया'], site: ['Site expenses', 'साइट खर्च'] };
  /* st: draft, wait (site approval), big (director), appr (approved, payment proof pending), rec (payment recorded), rej, back */
  const P = (id, d, by, it, sup, amt, head, st, x = {}) => ({ id: 'PUR-' + id, d, by, it, sup, amt, head, st, bill: 1, ...x });
  const PURCHASES = [
    P('0152', '2026-12-23', 'ram', ['Binding wire and nails', 'बाइंडिंग वायर और कील'], 'Sample Hardware Store', 3460, 'tool', 'draft', { via: 'share', no: 'SH-771', lines: [['Binding wire 25 kg', '2,150.00'], ['Nails 3 inch 10 kg', '980.00'], ['Cutting blade 2 pc', '330.00']] }),
    P('0151', '2026-12-23', 'sun', ['Shuttering oil, 2 drums', 'शटरिंग ऑयल, 2 ड्रम'], 'Demo Traders', 7800, 'mat', 'wait', { no: 'DT-2210', lines: [['Shuttering oil 20 L x 2', '7,800.00']] }),
    P('0150', '2026-12-22', 'ram', ['Hydraulic hose for JCB', 'JCB का हाइड्रोलिक पाइप'], 'Model Auto Parts', 4650, 'rep', 'wait', { m: 'M-02', no: 'MA-0918', lines: [['Hydraulic hose 1 pc', '4,150.00'], ['Fitting charge', '500.00']] }),
    P('0149', '2026-12-22', 'mee', ['TMT steel 12 mm, 8.2 MT', 'TMT सरिया 12 mm, 8.2 MT'], 'Sample Steel Depot', 483800, 'mat', 'big', { no: 'Quotation 118', q: 1, lines: [['TMT 12 mm 8.2 MT', '4,10,000.00'], ['GST', '73,800.00']] }),
    P('0148', '2026-12-21', 'sun', ['Electric cable 90 m', 'बिजली की केबल 90 मीटर'], 'Example Electricals', 12900, 'elec', 'appr', { no: 'EE-455', lines: [['Copper cable 90 m', '11,700.00'], ['Switch board', '1,200.00']] }),
    P('0147', '2026-12-21', 'ram', ['Water tanker pump repair', 'पानी के टैंकर का पंप ठीक कराया'], 'Model Auto Parts', 6200, 'rep', 'appr', { m: 'M-10', no: 'MA-0911', lines: [['Pump kit', '4,700.00'], ['Labour', '1,500.00']] }),
    P('0146', '2026-12-20', 'ram', ['Tyre puncture and tube', 'टायर पंक्चर और ट्यूब'], 'Highway Tyre Works', 1850, 'rep', 'rec', { m: 'M-04', bill: 0, ref: 'UPI 8841', pd: '2026-12-20' }),
    P('0145', '2026-12-19', 'sun', ['Plywood sheets, 6', 'प्लाईवुड शीट, 6'], 'Sample Hardware Store', 9350, 'mat', 'wait', { no: 'SH-742', dup: 'PUR-0141', lines: [['Plywood 12 mm 6 pc', '9,350.00']] }),
    P('0144', '2026-12-18', 'mee', ['Cement bulker, 28.4 MT', 'सीमेंट बल्कर, 28.4 MT'], 'Model Cement Agency', 196000, 'mat', 'rec', { no: 'MC-3307', ref: 'NEFT 5520', pd: '2026-12-19', tally: 1, lines: [['Bulk cement 28.4 MT', '1,66,102.00'], ['GST', '29,898.00']] }),
    P('0143', '2026-12-17', 'ram', ['Office chairs, 4', 'ऑफिस की कुर्सियां, 4'], 'Demo Traders', 8400, 'site', 'rej', { no: 'DT-2198', why: ['Not needed this month', 'इस महीने ज़रूरत नहीं'], lines: [['Chair 4 pc', '8,400.00']] }),
    P('0142', '2026-12-16', 'sun', ['Sand, 3 trips', 'रेत, 3 ट्रिप'], 'River Sand Suppliers (sample)', 54000, 'mat', 'rec', { no: 'RS-88', ref: 'NEFT 5498', pd: '2026-12-17', tally: 1, lines: [['Sand 3 trips', '54,000.00']] }),
    P('0141', '2026-12-15', 'sun', ['Plywood sheets, 6', 'प्लाईवुड शीट, 6'], 'Sample Hardware Store', 9350, 'mat', 'rec', { no: 'SH-742', ref: 'UPI 8790', pd: '2026-12-15', tally: 1, lines: [['Plywood 12 mm 6 pc', '9,350.00']] }),
    P('0140', '2026-12-12', 'ram', ['Welding rods, 4 packets', 'वेल्डिंग रॉड, 4 पैकेट'], 'Example Electricals', 5240, 'tool', 'rec', { no: 'EE-431', ref: 'UPI 8733', pd: '2026-12-12', tally: 1, lines: [['Welding rod 4 pkt', '5,240.00']] }),
    P('0139', '2026-12-09', 'mee', ['Crane rent, November', 'क्रेन का किराया, नवंबर'], 'Sample Crane Service', 139200, 'rent', 'rec', { m: 'M-07', no: 'CR-61', ref: 'NEFT 5461', pd: '2026-12-10', tally: 1, lines: [['96 hours x 1,450', '1,39,200.00']] }),
    P('0138', '2026-12-05', 'ram', ['Drinking water and mess items', 'पीने का पानी और मेस का सामान'], 'Village General Store', 6730, 'site', 'rec', { bill: 0, ref: 'UPI 8659', pd: '2026-12-05' })
  ];

  const MATERIAL = {
    cement: { n: ['Cement (bulker)', 'सीमेंट (बल्कर)'], u: 'MT', pic: 'cement', cnt: 22.4, on: '2026-11-30', st: 'ok' }, sand: { n: ['Sand', 'रेत'], u: 'm³', pic: 'sand', cnt: 65, on: '2026-11-30', st: 'ok' },
    stone: { n: ['Aggregate 20 mm', 'गिट्टी 20 mm'], u: 'MT', pic: 'stone', cnt: null, on: null, st: 'no' }, steel: { n: ['Steel (TMT)', 'सरिया (TMT)'], u: 'MT', pic: 'steel', cnt: null, on: null, st: 'exp' }
  };
  const RECEIPTS = [
    { id: 'MAT-0088', d: '2026-12-22', k: 'cement', q: 28.4, no: 'WB-5512', by: 'sun', st: 'check' }, { id: 'MAT-0087', d: '2026-12-21', k: 'sand', q: 24, no: 'ETP-90117', by: 'sun', st: 'check' }, { id: 'MAT-0086', d: '2026-12-19', k: 'stone', q: 31.2, no: 'WB-5498', by: 'ram', st: 'ok' },
    { id: 'MAT-0085', d: '2026-12-18', k: 'cement', q: 28.1, no: 'WB-5490', by: 'sun', st: 'ok' }, { id: 'MAT-0084', d: '2026-12-16', k: 'sand', q: 72, no: 'ETP-90088', by: 'sun', st: 'ok' }, { id: 'MAT-0083', d: '2026-12-14', k: 'steel', q: 9.4, no: 'CH-220', by: 'sun', st: 'ok' }, { id: 'MAT-0082', d: '2026-12-11', k: 'cement', q: 28.1, no: 'WB-5461', by: 'sun', st: 'ok' }, { id: 'MAT-0081', d: '2026-12-08', k: 'steel', q: 9.3, no: 'CH-214', by: 'ram', st: 'ok' }
  ];

  const TEAM = [['Arvind', 'अरविंद', 'Site Head', 'साइट हेड'], ['Kavita', 'कविता', 'Site Engineer', 'साइट इंजीनियर'], ['Sunil', 'सुनील', 'Lab and Store', 'लैब और स्टोर'], ['Ramesh', 'रमेश', 'Supervisor', 'सुपरवाइज़र'], ['Vijay', 'विजय', 'Surveyor', 'सर्वेयर'], ['Dinesh', 'दिनेश', 'Operator', 'ऑपरेटर'], ['Imran', 'इमरान', 'Operator', 'ऑपरेटर'], ['Gopal', 'गोपाल', 'Driver', 'ड्राइवर'], ['Harpreet', 'हरप्रीत', 'Mechanic', 'मैकेनिक'], ['Santosh', 'संतोष', 'Helper', 'हेल्पर'], ['Bablu', 'बबलू', 'Cook', 'कुक'], ['Mohan', 'मोहन', 'Guard', 'गार्ड']];
  const ATT = TEAM.map((_, i) => { const r = rng(40 + i * 31), home = i === 7 ? [8, 16] : i === 3 ? [1, 4] : null; return Array.from({ length: 31 }, (_, k) => { const d = k + 1; if (d > 22) return 'f'; if (home && d >= home[0] && d <= home[1]) return 'L'; const v = r(); return v < .035 ? '' : v < .06 ? 'A' : v < .1 ? 'H' : 'P'; }); });
  const LEAVES = [{ id: 'LV-31', who: 5, from: '2027-01-03', to: '2027-01-12', why: ['Going home after 3 months', '3 महीने बाद घर जाना है'], st: 'wait' }, { id: 'LV-30', who: 9, from: '2026-12-27', to: '2026-12-30', why: ['Wedding in the family', 'घर में शादी है'], st: 'wait' }, { id: 'LV-29', who: 7, from: '2026-12-08', to: '2026-12-16', why: ['Going home', 'घर जाना था'], st: 'ok' }, { id: 'LV-28', who: 3, from: '2026-12-01', to: '2026-12-04', why: ['Medical', 'इलाज'], st: 'ok' }];

  const BILLING = { contract: 125000000, ra: [['RA-1', '2026-05-18', 6240000, 1123200, 7020000], ['RA-2', '2026-07-30', 8815000, 1586700, 9910000], ['RA-3', '2026-09-26', 10420000, 1875600, 11730000], ['RA-4', '2026-11-28', 7130000, 1283400, 0]],
    work: [['Piling', 'पाइलिंग', 100, 100], ['Pile caps', 'पाइल कैप', 90, 82], ['Piers', 'पिलर (Pier)', 70, 54], ['Girders cast', 'गर्डर ढलाई', 35, 20], ['Approach road filling', 'अप्रोच रोड भराई', 45, 38], ['Retaining wall', 'रिटेनिंग वॉल', 30, null]] };

  const REGISTERS = [[['Stock register photo', 'स्टॉक रजिस्टर की फोटो'], 'ok', '2026-12-01'], [['Diesel register', 'डीज़ल रजिस्टर'], 'diff', '2026-12-02'], [['Machine logbooks', 'मशीन लॉगबुक'], 'ok', '2026-12-03'], [['Attendance sheet', 'हाज़िरी शीट'], 'ok', '2026-12-01'], [['Royalty slips (ETP)', 'रॉयल्टी पर्ची (ETP)'], 'wait', null]];

  const IMPORT = { file: 'Machine_log_November.xlsx', rows: 256, fresh: 241, old: 9,
    map: [['Dt.', 'Date', 'तारीख'], ['M/c Name', 'Machine', 'मशीन'], ['Op. Rdg', 'Opening meter', 'शुरू की रीडिंग'], ['Cl. Rdg', 'Closing meter', 'आख़िर की रीडिंग'], ['HSD Ltr', 'Diesel (litres)', 'डीज़ल (लीटर)'], ['Remark', 'Note', 'नोट']],
    fix: [{ row: 38, v: ['Machine name "Badi machine"', 'मशीन का नाम "Badi machine"'], s: ['Same as Excavator DM 01 A 1001?', 'यह एक्सकेवेटर DM 01 A 1001 है?'], a: ['Yes, same machine', 'हां, वही मशीन'] }, { row: 71, v: ['Closing 5,871 is less than opening 5,917', 'आख़िर की 5,871, शुरू की 5,917 से कम'], s: ['Typing mistake or meter changed. Ask the site.', 'लिखने की ग़लती या मीटर बदला। साइट से पूछें।'], a: ['Send to site', 'साइट को भेजें'] }, { row: 104, v: ['Reading is blank', 'रीडिंग खाली है'], s: ['It stays blank. It does not become zero.', 'खाली ही रहेगी। शून्य नहीं बनेगी।'], a: ['Keep blank', 'खाली रखें'] }, { row: 139, v: ['Diesel 850 litres in one day', 'एक दिन में डीज़ल 850 लीटर'], s: ['Usual amount is 85 to 120 litres.', 'आम तौर पर 85 से 120 लीटर होता है।'], a: ['Send to site', 'साइट को भेजें'] }, { row: 190, v: ['Reading is blank', 'रीडिंग खाली है'], s: ['It stays blank. It does not become zero.', 'खाली ही रहेगी। शून्य नहीं बनेगी।'], a: ['Keep blank', 'खाली रखें'] }, { row: 233, v: ['Machine name "Dumper"', 'मशीन का नाम "Dumper"'], s: ['Could be Tipper 1 or Tipper 2. Choose one.', 'टिपर 1 या टिपर 2 हो सकता है। चुनें।'], a: ['Tipper 1', 'टिपर 1'] }] };

  const TALLY = [{ p: 'PUR-0144', v: 'Pmt 611', vd: '2026-12-19', party: 'Model Cement Agency', a: 196000, st: 'ok' }, { p: 'PUR-0142', v: 'Pmt 604', vd: '2026-12-17', party: 'River Sand Suppliers (sample)', a: 54000, st: 'ok' }, { p: 'PUR-0141', v: 'Pmt 598', vd: '2026-12-15', party: 'Sample Hardware Store', a: 9350, st: 'ok' }, { p: 'PUR-0140', v: 'Pmt 590', vd: '2026-12-12', party: 'Example Electricals', a: 5240, st: 'ok' }, { p: 'PUR-0139', v: 'Pmt 577', vd: '2026-12-10', party: 'Sample Crane Service', a: 139200, st: 'ok' }, { p: 'PUR-0138', v: 'Pmt 569', vd: '2026-12-06', party: 'Village Gen. Store', a: 6730, st: 'sug' }, { p: 'PUR-0146', v: 'Pmt 613', vd: '2026-12-21', party: 'Highway Tyres', a: 1850, st: 'sug' }, { p: null, v: 'Pmt 608', vd: '2026-12-18', party: 'Sample Fuel Station', a: 71200, st: 'tally' }];

  const AUDIT = [['2026-12-23 09:42', 'ram', ['Shared a bill photo from WhatsApp', 'WhatsApp से बिल की फोटो भेजी'], 'PUR-0152', ['New draft', 'नया ड्राफ़्ट']], ['2026-12-23 09:10', 'sun', ['Sent a bill for approval', 'बिल मंज़ूरी के लिए भेजा'], 'PUR-0151', ['Waiting', 'मंज़ूरी बाकी']], ['2026-12-22 18:35', 'jos', ['Corrected the amount', 'रकम ठीक की'], 'PUR-0148', ['₹12,400 to ₹12,900. Reason: switch board was missed', '₹12,400 से ₹12,900। कारण: स्विच बोर्ड छूट गया था']], ['2026-12-22 18:20', 'arv', ['Approved', 'मंज़ूर किया'], 'PUR-0148', ['Waiting to Approved', 'मंज़ूरी बाकी से मंज़ूर']], ['2026-12-21 17:05', 'ram', ['Reported a breakdown', 'मशीन खराब बताई'], 'M-10', ['Working to Breakdown', 'चालू से खराब']], ['2026-12-20 11:15', 'jos', ['Recorded a payment', 'भुगतान दर्ज किया'], 'PUR-0146', ['UPI 8841', 'UPI 8841']], ['2026-12-18 10:02', 'arv', ['Rejected', 'नामंज़ूर किया'], 'PUR-0143', ['Reason: not needed this month', 'कारण: इस महीने ज़रूरत नहीं']]];

  window.DATA = { TODAY, PEOPLE, MACHINES, LOG, SLIPS, DIESEL_MONTHS, DIESEL_NOV, HEADS, PURCHASES, MATERIAL, RECEIPTS, TEAM, ATT, LEAVES, BILLING, REGISTERS, IMPORT, TALLY, AUDIT };
})();
