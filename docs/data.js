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
    kis: { n: ['Kishan', 'किशन'], r: ['Fuel Manager', 'फ्यूल मैनेजर'] }, dir: { n: ['Director', 'डायरेक्टर'], r: ['Director', 'डायरेक्टर'] }
  };

  /* unit: meter in hours or km. next/last: service readings. alias: names people really use for the machine. */
  const MACHINES = [
    { id: 'M-01', yr: 2021, art: 'excavator', n: ['Excavator, 20 tonne', 'एक्सकेवेटर, 20 टन'], s: ['Excavator', 'एक्सकेवेटर'], plate: 'DM 01 A 1001', alias: ['Poklain', 'Badi machine'], unit: 'hr', own: 1, st: 'work', start: 4061, per: 8, burn: 13.8, every: 250, last: ['2026-11-19', 3968], miss: [6] },
    { id: 'M-02', yr: 2019, art: 'backhoe', n: ['Backhoe loader (JCB)', 'बैकहो लोडर (JCB)'], s: ['JCB', 'JCB'], plate: 'DM 01 A 1002', alias: ['JCB 2', 'Purani JCB'], unit: 'hr', own: 1, st: 'work', start: 6112, per: 6, burn: 5.2, every: 250, last: ['2026-11-12', 6050], miss: [9, 17] },
    { id: 'M-03', yr: 2022, art: 'roller', n: ['Soil roller, 11 tonne', 'सॉइल रोलर, 11 टन'], s: ['Roller', 'रोलर'], plate: 'DM 01 A 1003', alias: ['Compactor'], unit: 'hr', own: 1, st: 'work', start: 2240, per: 5, burn: 7.1, every: 250, last: ['2026-11-30', 2236], miss: [] },
    { id: 'M-04', yr: 2020, art: 'tipper', n: ['Tipper 1', 'टिपर 1'], s: ['Tipper 1', 'टिपर 1'], plate: 'DM 01 A 1004', alias: ['Dumper 1'], unit: 'km', own: 1, st: 'work', start: 58210, per: 92, burn: .31, every: 10000, last: ['2026-09-12', 51900], miss: [4, 5, 11, 12, 18, 19] },
    { id: 'M-05', yr: 2019, art: 'tipper', n: ['Tipper 2', 'टिपर 2'], s: ['Tipper 2', 'टिपर 2'], plate: 'DM 01 A 1005', alias: ['Dumper 2'], unit: 'km', own: 1, st: 'idle', since: 15, start: 61480, per: 88, burn: .32, every: 10000, last: null, miss: [3] },
    { id: 'M-06', yr: 2021, art: 'mixer', n: ['Transit mixer', 'ट्रांज़िट मिक्सर'], s: ['Mixer', 'मिक्सर'], plate: 'DM 01 A 1006', alias: ['TM', 'Millar gaadi'], unit: 'km', own: 1, st: 'work', start: 33870, per: 58, burn: .44, every: 10000, last: ['2026-08-20', 28650], miss: [8] },
    { id: 'M-07', yr: 2017, art: 'crane', n: ['Mobile crane', 'मोबाइल क्रेन'], s: ['Crane', 'क्रेन'], plate: 'DM 01 A 1007', alias: ['Hydra'], unit: 'hr', own: 0, st: 'work', start: 9120, per: 4, burn: 6.4, every: 250, last: null, miss: [2, 10], rent: { by: 'Sample Crane Service', basis: ['Per hour', 'घंटे के हिसाब से'], rate: 1450 } },
    { id: 'M-08', yr: 2020, art: 'plant', n: ['Batching plant', 'बैचिंग प्लांट'], s: ['Batching plant', 'बैचिंग प्लांट'], plate: '', alias: ['RMC plant'], unit: 'hr', own: 1, st: 'work', start: 1874, per: 6, burn: 0, every: 500, last: ['2026-10-05', 1610], miss: [] },
    { id: 'M-09', yr: 2018, art: 'genset', n: ['Generator, 125 kVA', 'जनरेटर, 125 kVA'], s: ['Generator', 'जनरेटर'], plate: '', alias: ['DG', 'Genset'], unit: 'hr', own: 1, st: 'work', start: 7705, per: 9, burn: 11.6, every: 250, last: ['2026-11-18', 7612], miss: [13] },
    { id: 'M-10', yr: 2018, art: 'tanker', n: ['Water tanker', 'पानी का टैंकर'], s: ['Water tanker', 'पानी का टैंकर'], plate: 'DM 01 A 1010', alias: ['Tanker'], unit: 'km', own: 1, st: 'down', since: 21, start: 27340, per: 41, burn: .26, every: 10000, last: ['2026-07-02', 22870], miss: [16] }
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
  [['M-01', 95], ['M-09', 85], ['M-02', 65]].forEach(x => SLIPS.push({ id: '', d: TODAY, m: x[0], l: x[1], by: 'kis', st: 'ok' }));
  SLIPS.sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0).forEach((s, i, all) => { s.id = 'DSL-' + String(200 + all.length - i).padStart(4, '0'); });

  const DIESEL_MONTHS = [['Jul', 'जुल॰', 7840], ['Aug', 'अग॰', 6310], ['Sep', 'सित॰', 8960], ['Oct', 'अक्टू॰', 10720], ['Nov', 'नव॰', 11100]];
  /* November: total of the slips against the month-end register */
  const DIESEL_NOV = [['M-01', 3050, 3050], ['M-02', 870, 870], ['M-03', 990, 990], ['M-04', 800, 800], ['M-05', 780, 780], ['M-06', 720, 790], ['M-07', 700, 700], ['M-09', 2900, 2900], ['M-10', 290, 290]];

  const HEADS = { mat: ['Material', 'सामान'], rep: ['Repair and service', 'मरम्मत और सर्विस'], tool: ['Tools and small items', 'औज़ार और छोटा सामान'], elec: ['Electrical', 'बिजली'], fuel: ['Diesel', 'डीज़ल'], rent: ['Machine rent', 'मशीन किराया'], site: ['Site expenses', 'साइट खर्च'] };
  /* st: draft, wait (site approval), big (director), appr (approved, payment proof pending), rec (payment recorded), rej, back */
  const P = (id, d, by, it, sup, amt, head, st, x = {}) => ({ id: 'PUR-' + id, d, by, it, sup, amt, head, st, bill: 1, ...x });
  const PURCHASES = [
    P('0152', '2026-12-23', 'ram', ['Binding wire and nails', 'बाइंडिंग वायर और कील'], 'Sample Hardware Store', 3460, 'tool', 'draft', { via: 'share', no: 'SH-771', say: 'Rates include GST', lines: [['Binding wire 25 kg', '2,150.00'], ['Nails 3 inch 10 kg', '980.00'], ['Cutting blade 2 pc', '330.00']] }),
    P('0151', '2026-12-23', 'sun', ['Shuttering oil, 2 drums', 'शटरिंग ऑयल, 2 ड्रम'], 'Demo Traders', 7800, 'mat', 'wait', { no: 'DT-2210', lines: [['Shuttering oil 20 L x 2', '7,800.00']] }),
    P('0150', '2026-12-22', 'ram', ['Hydraulic hose for JCB', 'JCB का हाइड्रोलिक पाइप'], 'Model Auto Parts', 4650, 'rep', 'wait', { m: 'M-02', no: 'MA-0918', lines: [['Hydraulic hose 1 pc', '3,516.95'], ['Fitting charge', '423.73'], ['CGST 9%', '354.66'], ['SGST 9%', '354.66']] }),
    P('0149', '2026-12-22', 'mee', ['TMT steel 12 mm, 8.2 MT', 'TMT सरिया 12 mm, 8.2 MT'], 'Sample Steel Depot', 483800, 'mat', 'big', { no: 'Quotation 118', q: 1, lines: [['TMT 12 mm 8.2 MT', '4,10,000.00'], ['CGST 9%', '36,900.00'], ['SGST 9%', '36,900.00']] }),
    P('0148', '2026-12-21', 'sun', ['Electric cable 90 m', 'बिजली की केबल 90 मीटर'], 'Example Electricals', 12900, 'elec', 'appr', { no: 'EE-455', lines: [['Copper cable 90 m', '9,915.25'], ['Switch board', '1,016.95'], ['IGST 18%', '1,967.80']] }),
    P('0147', '2026-12-21', 'ram', ['Water tanker pump repair', 'पानी के टैंकर का पंप ठीक कराया'], 'Model Auto Parts', 6200, 'rep', 'appr', { m: 'M-10', no: 'MA-0911', nob: 1, lines: [['Pump kit', '3,983.05'], ['Labour', '1,271.19'], ['CGST 9%', '472.88'], ['SGST 9%', '472.88']] }),
    P('0146', '2026-12-20', 'ram', ['Tyre puncture and tube', 'टायर पंक्चर और ट्यूब'], 'Highway Tyre Works', 1850, 'rep', 'rec', { m: 'M-04', art: 'tyre', bill: 0, ref: 'UPI 8841', pd: '2026-12-20' }),
    P('0145', '2026-12-19', 'sun', ['Plywood sheets, 6', 'प्लाईवुड शीट, 6'], 'Sample Hardware Store', 9350, 'mat', 'wait', { no: 'SH-742', dup: 'PUR-0141', lines: [['Plywood 12 mm 6 pc', '9,350.00']] }),
    P('0144', '2026-12-18', 'mee', ['Cement bulker, 28.4 MT', 'सीमेंट बल्कर, 28.4 MT'], 'Model Cement Agency', 196000, 'mat', 'rec', { no: 'MC-3307', ref: 'NEFT 5520', pd: '2026-12-19', tally: 1, lines: [['Bulk cement 28.4 MT', '1,66,101.70'], ['CGST 9%', '14,949.15'], ['SGST 9%', '14,949.15']] }),
    P('0143', '2026-12-17', 'ram', ['Office chairs, 4', 'ऑफिस की कुर्सियां, 4'], 'Demo Traders', 8400, 'site', 'rej', { no: 'DT-2198', why: ['Not needed this month', 'इस महीने ज़रूरत नहीं'], lines: [['Chair 4 pc', '8,400.00']] }),
    P('0142', '2026-12-16', 'sun', ['Sand, 3 trips', 'रेत, 3 ट्रिप'], 'River Sand Suppliers (sample)', 54000, 'mat', 'rec', { no: 'RS-88', ref: 'NEFT 5498', pd: '2026-12-17', tally: 1, lines: [['Sand 3 trips', '54,000.00']] }),
    P('0141', '2026-12-15', 'sun', ['Plywood sheets, 6', 'प्लाईवुड शीट, 6'], 'Sample Hardware Store', 9350, 'mat', 'rec', { no: 'SH-742', ref: 'UPI 8790', pd: '2026-12-15', tally: 1, lines: [['Plywood 12 mm 6 pc', '9,350.00']] }),
    P('0140', '2026-12-12', 'ram', ['Welding rods, 4 packets', 'वेल्डिंग रॉड, 4 पैकेट'], 'Example Electricals', 5240, 'tool', 'rec', { no: 'EE-431', ref: 'UPI 8733', pd: '2026-12-12', tally: 1, lines: [['Welding rod 4 pkt', '4,440.68'], ['IGST 18%', '799.32']] }),
    P('0139', '2026-12-09', 'mee', ['Crane rent, November', 'क्रेन का किराया, नवंबर'], 'Sample Crane Service', 139200, 'rent', 'rec', { m: 'M-07', no: 'CR-61', ref: 'NEFT 5461', pd: '2026-12-10', tally: 1, ocr: '27SCSXA90I7M1Z7', lines: [['Crane, 96 hours', '1,17,966.10'], ['CGST 9%', '10,616.95'], ['SGST 9%', '10,616.95']] }),
    P('0138', '2026-12-05', 'ram', ['Drinking water and mess items', 'पीने का पानी और मेस का सामान'], 'Village General Store', 6730, 'site', 'rec', { bill: 0, art: 'mess', ref: 'UPI 8659', pd: '2026-12-05' })
  ];

  /* Suppliers and their GST numbers. All made up: the fourth letter after the state code is X, which no real PAN has. tax = gives a tax invoice, comp = composition dealer, who charges no tax. */
  const OWN = '27SMPXO1000A1ZP', SUP = { 'Model Cement Agency': { k: 'tax', g: '27MCAXM4410K1Z0' }, 'Model Auto Parts': { k: 'tax', g: '27MAPXM2208L1ZN' }, 'Example Electricals': { k: 'tax', g: '24EXEXL7315R1ZG' }, 'Demo Traders': { k: 'comp', g: '27DMTXR5061F1Z2' }, 'Sample Crane Service': { k: 'tax', g: '27SCSXA9017M1Z7' }, 'Sample Steel Depot': { k: 'tax', g: '27SSDXP3392B1ZV' } };

  const MATERIAL = {
    cement: { n: ['Cement (bulker)', 'सीमेंट (बल्कर)'], u: 'MT', pic: 'cement', cnt: 22.4, on: '2026-11-30', st: 'ok' }, sand: { n: ['Sand', 'रेत'], u: 'm³', pic: 'sand', cnt: 65, on: '2026-11-30', st: 'ok' },
    stone: { n: ['Aggregate 20 mm', 'गिट्टी 20 mm'], u: 'MT', pic: 'stone', cnt: null, on: null, st: 'no' }, steel: { n: ['Steel (TMT)', 'सरिया (TMT)'], u: 'MT', pic: 'steel', cnt: null, on: null, st: 'exp' }
  };
  const RECEIPTS = [
    { id: 'MAT-0088', d: '2026-12-22', k: 'cement', q: 28.1, no: 'WB-5512', by: 'sun', st: 'check' }, { id: 'MAT-0087', d: '2026-12-21', k: 'sand', q: 24, no: 'ETP-90117', by: 'sun', st: 'check' }, { id: 'MAT-0086', d: '2026-12-19', k: 'stone', q: 31.2, no: 'WB-5498', by: 'ram', st: 'ok' },
    { id: 'MAT-0085', pur: 'PUR-0144', d: '2026-12-18', k: 'cement', q: 28.4, no: 'WB-5490', by: 'sun', st: 'ok' }, { id: 'MAT-0084', pur: 'PUR-0142', d: '2026-12-16', k: 'sand', q: 72, no: 'ETP-90088', by: 'sun', st: 'ok' }, { id: 'MAT-0083', d: '2026-12-14', k: 'steel', q: 9.4, no: 'CH-220', by: 'sun', st: 'ok' }, { id: 'MAT-0082', d: '2026-12-11', k: 'cement', q: 28.1, no: 'WB-5461', by: 'sun', st: 'ok' }, { id: 'MAT-0081', d: '2026-12-08', k: 'steel', q: 9.3, no: 'CH-214', by: 'ram', st: 'ok' }
  ];

  const TEAM = [['Arvind', 'अरविंद', 'Site Head', 'साइट हेड'], ['Kavita', 'कविता', 'Site Engineer', 'साइट इंजीनियर'], ['Sunil', 'सुनील', 'Lab and Store', 'लैब और स्टोर'], ['Ramesh', 'रमेश', 'Supervisor', 'सुपरवाइज़र'], ['Vijay', 'विजय', 'Surveyor', 'सर्वेयर'], ['Dinesh', 'दिनेश', 'Operator', 'ऑपरेटर'], ['Imran', 'इमरान', 'Operator', 'ऑपरेटर'], ['Gopal', 'गोपाल', 'Driver', 'ड्राइवर'], ['Harpreet', 'हरप्रीत', 'Mechanic', 'मैकेनिक'], ['Santosh', 'संतोष', 'Helper', 'हेल्पर'], ['Bablu', 'बबलू', 'Cook', 'कुक'], ['Mohan', 'मोहन', 'Guard', 'गार्ड'], ['Kishan', 'किशन', 'Fuel Manager', 'फ्यूल मैनेजर']];
  const ATT = TEAM.map((_, i) => { const r = rng(40 + i * 31), home = i === 7 ? [8, 16] : i === 3 ? [1, 4] : null; return Array.from({ length: 31 }, (_, k) => { const d = k + 1; if (d > 22) return 'f'; if (home && d >= home[0] && d <= home[1]) return 'L'; const v = r(); return v < .035 ? '' : v < .06 ? 'A' : v < .1 ? 'H' : 'P'; }); });
  const LEAVES = [{ id: 'LV-31', who: 5, from: '2027-01-03', to: '2027-01-12', why: ['Going home after 3 months', '3 महीने बाद घर जाना है'], st: 'wait' }, { id: 'LV-30', who: 9, from: '2026-12-27', to: '2026-12-30', why: ['Wedding in the family', 'घर में शादी है'], st: 'wait' }, { id: 'LV-29', who: 7, from: '2026-12-08', to: '2026-12-16', why: ['Going home', 'घर जाना था'], st: 'ok' }, { id: 'LV-28', who: 3, from: '2026-12-01', to: '2026-12-04', why: ['Medical', 'इलाज'], st: 'ok' }];

  const BILLING = { contract: 125000000, ra: [['RA-1', '2026-05-18', 6240000, 1123200, 7020000], ['RA-2', '2026-07-30', 8815000, 1586700, 9910000], ['RA-3', '2026-09-26', 10420000, 1875600, 11730000], ['RA-4', '2026-11-28', 7130000, 1283400, 0]],
    work: [['Piling', 'पाइलिंग', 100, 100], ['Pile caps', 'पाइल कैप', 90, 82], ['Piers', 'पिलर (Pier)', 70, 54], ['Girders cast', 'गर्डर ढलाई', 35, 20], ['Approach road filling', 'अप्रोच रोड भराई', 45, 38], ['Retaining wall', 'रिटेनिंग वॉल', 30, null]] };

  const REGISTERS = [[['Stock register photo', 'स्टॉक रजिस्टर की फोटो'], 'ok', '2026-12-01'], [['Diesel register', 'डीज़ल रजिस्टर'], 'diff', '2026-12-02'], [['Machine logbooks', 'मशीन लॉगबुक'], 'ok', '2026-12-03'], [['Attendance sheet', 'हाज़िरी शीट'], 'ok', '2026-12-01'], [['Royalty slips (ETP)', 'रॉयल्टी पर्ची (ETP)'], 'wait', null]];

  const IMPORT = { file: 'Machine_log_November.xlsx', rows: 256, fresh: 241, old: 9,
    map: [['Dt.', 'Date', 'तारीख'], ['M/c Name', 'Machine', 'मशीन'], ['Op. Rdg', 'Opening meter', 'शुरू की रीडिंग'], ['Cl. Rdg', 'Closing meter', 'आख़िर की रीडिंग'], ['HSD Ltr', 'Diesel (litres)', 'डीज़ल (लीटर)'], ['Remark', 'Note', 'नोट']],
    fix: [{ row: 38, v: ['Machine name "Badi machine"', 'मशीन का नाम "Badi machine"'], s: ['Same as Excavator DM 01 A 1001?', 'यह एक्सकेवेटर DM 01 A 1001 है?'], a: ['Yes, same machine', 'हां, वही मशीन'] }, { row: 71, v: ['Closing 5,871 is less than opening 5,917', 'आख़िर की 5,871, शुरू की 5,917 से कम'], s: ['Typing mistake or meter changed. Ask the site.', 'लिखने की ग़लती या मीटर बदला। साइट से पूछें।'], a: ['Send to site', 'साइट को भेजें'] }, { row: 104, v: ['Reading is blank', 'रीडिंग खाली है'], s: ['It stays blank. It does not become zero.', 'खाली ही रहेगी। शून्य नहीं बनेगी।'], a: ['Keep blank', 'खाली रखें'] }, { row: 139, v: ['Diesel 850 litres in one day', 'एक दिन में डीज़ल 850 लीटर'], s: ['Usual amount is 85 to 120 litres.', 'आम तौर पर 85 से 120 लीटर होता है।'], a: ['Send to site', 'साइट को भेजें'] }, { row: 190, v: ['Reading is blank', 'रीडिंग खाली है'], s: ['It stays blank. It does not become zero.', 'खाली ही रहेगी। शून्य नहीं बनेगी।'], a: ['Keep blank', 'खाली रखें'] }, { row: 233, v: ['Machine name "Dumper"', 'मशीन का नाम "Dumper"'], s: ['Could be Tipper 1 or Tipper 2. Choose one.', 'टिपर 1 या टिपर 2 हो सकता है। चुनें।'], a: ['Tipper 1', 'टिपर 1'] }] };

  const TALLY = [{ p: 'PUR-0144', v: 'Pmt 611', vd: '2026-12-19', party: 'Model Cement Agency', a: 196000, st: 'ok' }, { p: 'PUR-0142', v: 'Pmt 604', vd: '2026-12-17', party: 'River Sand Suppliers (sample)', a: 54000, st: 'ok' }, { p: 'PUR-0141', v: 'Pmt 598', vd: '2026-12-15', party: 'Sample Hardware Store', a: 9350, st: 'ok' }, { p: 'PUR-0140', v: 'Pmt 590', vd: '2026-12-12', party: 'Example Electricals', a: 5240, st: 'ok' }, { p: 'PUR-0139', v: 'Pmt 577', vd: '2026-12-10', party: 'Sample Crane Service', a: 139200, st: 'ok' }, { p: 'PUR-0138', v: 'Pmt 569', vd: '2026-12-06', party: 'Village Gen. Store', a: 6730, st: 'sug' }, { p: 'PUR-0146', v: 'Pmt 613', vd: '2026-12-21', party: 'Highway Tyres', a: 1850, st: 'sug' }, { p: null, v: 'Pmt 608', vd: '2026-12-18', party: 'Sample Fuel Station', a: 71200, st: 'tally' }];

  const AUDIT = [['2026-12-23 09:42', 'ram', ['Shared a bill photo from WhatsApp', 'WhatsApp से बिल की फोटो भेजी'], 'PUR-0152', ['New draft', 'नया ड्राफ़्ट']], ['2026-12-23 09:10', 'sun', ['Sent a bill for approval', 'बिल मंज़ूरी के लिए भेजा'], 'PUR-0151', ['Waiting', 'मंज़ूरी बाकी']], ['2026-12-23 09:06', 'kis', ['Gave diesel from the tanker', 'टैंकर से डीज़ल डाला'], 'DSL-0274', ['Excavator, 95 litres', 'एक्सकेवेटर, 95 लीटर']], ['2026-12-23 08:40', 'ram', ["Marked today's machines", 'आज की मशीनें भरीं'], 'DAY-1223', ['8 working, 1 not in use, 1 breakdown', '8 चालू, 1 खाली, 1 खराब']], ['2026-12-23 07:42', 'kis', ['Filled the diesel tanker', 'डीज़ल टैंकर भरा'], 'TNK-0015', ['1,000 litres', '1,000 लीटर']], ['2026-12-22 19:05', 'jos', ['Wrote the expense under a photo', 'फोटो के नीचे खर्च लिखा'], 'PHO-0064', ['₹14,590', '₹14,590']], ['2026-12-22 18:35', 'jos', ['Corrected the amount', 'रकम ठीक की'], 'PUR-0148', ['₹12,400 to ₹12,900. Reason: switch board was missed', '₹12,400 से ₹12,900। कारण: स्विच बोर्ड छूट गया था']], ['2026-12-22 18:20', 'arv', ['Approved', 'मंज़ूर किया'], 'PUR-0148', ['Waiting to Approved', 'मंज़ूरी बाकी से मंज़ूर']], ['2026-12-21 17:05', 'ram', ['Reported a breakdown', 'मशीन खराब बताई'], 'M-10', ['Working to Breakdown', 'चालू से खराब']], ['2026-12-20 11:15', 'jos', ['Recorded a payment', 'भुगतान दर्ज किया'], 'PUR-0146', ['UPI 8841', 'UPI 8841']], ['2026-12-18 10:02', 'arv', ['Rejected', 'नामंज़ूर किया'], 'PUR-0143', ['Reason: not needed this month', 'कारण: इस महीने ज़रूरत नहीं']]];

  /* The site's own middle point and radius in metres (made-up numbers). A photo taken inside it is "on the site". */
  const SITE = { la: 23.4567, lo: 78.9012, r: 600 }, at = (time, a = 0, b = 0, ac = 6) => ({ at: time, la: +(SITE.la + a / 1e4).toFixed(4), lo: +(SITE.lo + b / 1e4).toFixed(4), ac });
  RECEIPTS.forEach((r, i) => { r.g = at(['10:20', '16:45', '11:05', '09:40', '15:10', '12:25', '10:50', '17:15'][i], 9 - i, i - 4, 5 + i % 4); });

  /* Site photos. g = place and time. k 'part' = photo of the parts, asked for with every bill of vehicle parts. exp = the expenses used in what the photo shows: p = bill record, a = the part of that bill used here, n and h = an expense whose bill has not come. */
  const PHOTOS = [
    { id: 'PHO-0064', d: '2026-12-22', g: at('16:10', 14, -6), by: 'kav', k: 'work', art: 'shutter', h: ['Shuttering for pier P3', 'पिलर P3 की शटरिंग'], exp: [{ p: 'PUR-0141' }, { p: 'PUR-0140' }], note: ['First lift, 3 metres high', 'पहली लिफ़्ट, 3 मीटर ऊंची'] },
    { id: 'PHO-0063', d: '2026-12-22', g: at('11:42', 2, -2), by: 'ram', k: 'part', m: 'M-02', art: 'hose', h: ['New hydraulic hose for the JCB', 'JCB का नया हाइड्रोलिक पाइप'], exp: [{ p: 'PUR-0150' }], note: ['The old hose had burst', 'पुराना पाइप फट गया था'] },
    { id: 'PHO-0062', d: '2026-12-21', g: at('17:25', -8, 11, 9), by: 'sun', k: 'work', art: 'board', h: ['New cable and switch board in the lab', 'लैब में नई केबल और स्विच बोर्ड'], exp: [{ p: 'PUR-0148' }] },
    { id: 'PHO-0061', d: '2026-12-21', g: at('15:05', 5, 8), by: 'ram', k: 'part', m: 'M-10', art: 'pump', h: ['Water tanker pump opened for repair', 'पानी के टैंकर का पंप मरम्मत के लिए खोला'], exp: [{ p: 'PUR-0147' }] },
    { id: 'PHO-0060', d: '2026-12-20', g: at('10:30', -31, 24, 8), by: 'kav', k: 'work', art: 'fill', h: ['Approach road filling, second layer', 'अप्रोच रोड की भराई, दूसरी परत'], exp: [] },
    { id: 'PHO-0059', d: '2026-12-20', g: at('13:18', 464, 336, 12), by: 'ram', k: 'part', m: 'M-04', art: 'tyre', h: ['New tube for Tipper 1', 'टिपर 1 का नया ट्यूब'], exp: [{ p: 'PUR-0146' }], note: ['Fitted at the tyre shop on the highway', 'हाईवे की टायर दुकान पर लगवाया'] },
    { id: 'PHO-0058', d: '2026-12-19', g: at('07:55', 9, -11), by: 'kav', k: 'work', art: 'pour', h: ['Concrete in pile cap P2', 'पाइल कैप P2 में कंक्रीट'], exp: [{ p: 'PUR-0144', a: 124225 }, { p: 'PUR-0142', a: 18000 }], note: ['18 MT cement and 1 trip of sand', '18 MT सीमेंट और रेत की 1 ट्रिप'] },
    { id: 'PHO-0057', d: '2026-12-17', g: at('12:40', -12, 15, 7), by: 'kav', k: 'work', art: 'girder', h: ['Steel cage for girder G4', 'गर्डर G4 की सरिया जाली'], exp: [{ n: ['TMT steel 9.4 MT', 'TMT सरिया 9.4 MT'], h: 'mat' }] }
  ];

  /* Vehicle papers. 0 = this machine does not need it, null = needed but not received. till 'life' = one-time tax, 'fit' = runs with the fitness certificate.
     Dates are always the ones printed on the paper. The app never works out a validity by itself, because the rules change. */
  const PAPER_KINDS = { rc: { n: ['RC', 'RC'], f: ['Registration (RC)', 'रजिस्ट्रेशन (RC)'] }, ins: { n: ['Insurance', 'बीमा'], f: ['Insurance', 'बीमा'] }, puc: { n: ['Pollution', 'प्रदूषण'], f: ['Pollution (PUC)', 'प्रदूषण (PUC)'] }, tax: { n: ['Road tax', 'रोड टैक्स'], f: ['Road tax', 'रोड टैक्स'] }, fit: { n: ['Fitness', 'फ़िटनेस'], f: ['Fitness certificate', 'फ़िटनेस सर्टिफ़िकेट'] }, per: { n: ['Permit', 'परमिट'], f: ['Goods permit', 'माल का परमिट'] } };
  const pp = (no, from, till, old) => ({ no, from, till, old: (old || []).map(o => ({ no: o[0], from: o[1], till: o[2] })) });
  const PAPERS = {
    'M-01': { rc: pp('RC-1001', '2021-03-15', '2036-03-14'), ins: pp('SGI-40118', '2026-01-20', '2027-01-19', [['SGI-31870', '2025-01-20', '2026-01-19']]), puc: pp('PUC-77120', '2026-10-05', '2027-04-04', [['PUC-70233', '2026-04-05', '2026-10-04']]), tax: pp('TAX-1001', '2021-03-15', 'life'), fit: 0, per: 0 },
    'M-02': { rc: pp('RC-1002', '2019-08-22', '2034-08-21'), ins: pp('SGI-46507', '2026-08-05', '2027-08-04', [['SGI-38112', '2025-08-05', '2026-08-04']]), puc: pp('PUC-72418', '2026-06-18', '2026-12-17', [['PUC-66950', '2025-12-18', '2026-06-17']]), tax: pp('TAX-1002', '2019-08-22', 'life'), fit: 0, per: 0 },
    'M-03': { rc: pp('RC-1003', '2022-02-10', '2037-02-09'), ins: pp('SGI-40866', '2026-02-08', '2027-02-07', [['SGI-32290', '2025-02-08', '2026-02-07']]), puc: null, tax: pp('TAX-1003', '2022-02-10', 'life'), fit: 0, per: 0 },
    'M-04': { rc: pp('RC-1004', '2020-09-14', 'fit'), ins: pp('SGI-44020', '2026-05-31', '2027-05-30', [['SGI-36004', '2025-05-31', '2026-05-30']]), puc: pp('PUC-64511', '2026-01-09', '2027-01-08', [['PUC-52777', '2025-01-09', '2026-01-08']]), tax: pp('TAX-9014', '2026-10-01', '2026-12-31', [['TAX-8420', '2026-07-01', '2026-09-30']]), fit: pp('FIT-3307', '2025-09-13', '2027-09-12'), per: pp('PER-1180', '2023-02-03', '2028-02-02') },
    'M-05': { rc: pp('RC-1005', '2019-03-21', 'fit'), ins: pp('SGI-39640', '2025-12-15', '2026-12-14', [['SGI-30158', '2024-12-15', '2025-12-14']]), puc: pp('PUC-67904', '2026-03-18', '2027-03-17'), tax: pp('TAX-9015', '2026-10-01', '2026-12-31', [['TAX-8421', '2026-07-01', '2026-09-30']]), fit: pp('FIT-2951', '2025-03-21', '2027-03-20'), per: pp('PER-1092', '2022-04-11', '2027-04-10') },
    'M-06': { rc: pp('RC-1006', '2021-11-16', 'fit'), ins: pp('SGI-48733', '2026-11-16', '2027-11-15', [['SGI-39011', '2025-11-16', '2026-11-15']]), puc: pp('PUC-71066', '2026-05-20', '2027-05-19'), tax: pp('TAX-9016', '2026-10-01', '2027-09-30'), fit: pp('FIT-2804', '2025-01-16', '2027-01-15'), per: pp('PER-1311', '2026-06-01', '2031-05-31') },
    'M-07': { rc: pp('RC-1007', '2017-07-04', '2032-07-03'), ins: pp('SGI-42915', '2026-04-01', '2027-03-31'), puc: pp('PUC-75640', '2026-09-01', '2027-02-28'), tax: null, fit: 0, per: 0 },
    'M-08': { rc: 0, ins: pp('SGI-45102', '2026-07-01', '2027-06-30'), puc: 0, tax: 0, fit: 0, per: 0 },
    'M-09': { rc: 0, ins: pp('SGI-45103', '2026-07-01', '2027-06-30'), puc: 0, tax: 0, fit: 0, per: 0 },
    'M-10': { rc: pp('RC-1010', '2018-07-03', 'fit'), ins: pp('SGI-45388', '2026-07-03', '2027-07-02'), puc: pp('PUC-63027', '2025-12-01', '2026-11-30'), tax: pp('TAX-9020', '2026-10-01', '2026-12-31', [['TAX-8426', '2026-07-01', '2026-09-30']]), fit: pp('FIT-3260', '2026-08-14', '2027-08-13'), per: pp('PER-1204', '2024-08-20', '2029-08-19') }
  };
  /* Anything else kept with a vehicle: [name, valid till or null]. For the driving licence only the date is kept, not its photo. */
  const BUY = [['Purchase bill', 'खरीद का बिल'], null], BOOK = [['Service book', 'सर्विस बुक'], null];
  const OTHER = { 'M-01': [BUY, BOOK], 'M-02': [BUY, BOOK], 'M-03': [BUY], 'M-04': [BUY, BOOK], 'M-05': [BUY], 'M-06': [BUY, BOOK], 'M-07': [[['Rent agreement', 'किराए का agreement'], '2026-12-31']], 'M-08': [BUY], 'M-09': [BUY, BOOK], 'M-10': [BUY] };
  const DRIVER = { 'M-01': [5, '2029-05-14'], 'M-02': [6, '2027-01-11'], 'M-04': [7, '2028-03-02'] };

  /* Why a machine did not work on a day. Used by the daily machine list. */
  const WHY = { none: ['No work for it', 'काम नहीं था'], op: ['Operator away', 'ऑपरेटर नहीं'], fuel: ['No diesel', 'डीज़ल नहीं'], rain: ['Rain', 'बारिश'], paper: ['Papers expired', 'कागज़ खत्म हैं'], fix: ['Under repair', 'मरम्मत में'] };
  MACHINES.forEach((m, k) => { m.ch = 'SMPL-' + (1000 + k + 1) + '-C'; m.en = 'SMPL-' + (1000 + k + 1) + '-E'; const r = rng(70 + k * 13); LOG[m.id].forEach(x => { if (x.note === 'rest') x.why = r() < .6 ? 'none' : 'op'; if (x.note === 'idle') x.why = 'paper'; if (x.note === 'down') x.why = 'fix'; }); });

  PURCHASES.find(p => p.id === 'PUR-0138').g = at('18:20', 6, 3);

  /* Photos of every vehicle, taken once a month on the site: both sides, number plate and chassis plate */
  const VPH = {}; MACHINES.forEach((m, k) => { VPH[m.id] = {}; (m.plate ? ['left', 'right', 'plate', 'chassis'] : ['left', 'chassis']).forEach((v, i) => { const q = 605 + k * 11 + i; VPH[m.id][v] = { d: k < 6 ? '2026-12-01' : '2026-12-02', by: 'ram', g: at(`${String(Math.floor(q / 60)).padStart(2, '0')}:${String(q % 60).padStart(2, '0')}`, k * 3 - 12, 10 - k * 2, 5 + (k + i) % 4) }; }); });

  /* ---------- fuel tankers ----------
     Since 14 December the five machines that never leave the site are filled from the site's own tanker. Road vehicles still go to the pump and bring a slip.
     r0, r1 = the tanker's own meter before and after a filling: a running total that cannot be turned back. q keeps the order of events. bl = litres on the pump's bill. ok = difference that counts as measuring error.
     Sizes: under the Petroleum Act, 1934 a diesel tank above 1,000 litres, or petrol above 30 litres, needs a licence. So the tanker here holds 1,000 and petrol is kept in one small can. */
  const PUMP = { la: 23.5712, lo: 78.9574, r: 250 };
  const TANKS = [
    { id: 'T-1', k: 'hsd', n: ['Diesel tanker', 'डीज़ल टैंकर'], fuel: ['Diesel', 'डीज़ल'], w: ['tanker', 'टैंकर', 'टैंकर'], plate: 'DM 01 A 1011', cap: 1000, r: 36480, dp: 0, ok: 5 },
    { id: 'T-2', k: 'ms', n: ['Petrol can', 'पेट्रोल का डिब्बा'], fuel: ['Petrol', 'पेट्रोल'], w: ['can', 'डिब्बा', 'डिब्बे'], plate: '', can: 1, cap: 25, r: 612, dp: 1, ok: .5 }
  ];
  const SMALL = [
    { id: 'S-01', art: 'bike', n: ['Site motorcycle', 'साइट की मोटरसाइकिल'], s: ['Motorcycle', 'मोटरसाइकिल'], plate: 'DM 01 B 2001', tank: 11, typ: 4.5 },
    { id: 'S-02', art: 'vibrator', n: ['Concrete vibrator', 'कंक्रीट वाइब्रेटर'], s: ['Vibrator', 'वाइब्रेटर'], plate: '', tank: 4, typ: 3 },
    { id: 'S-03', art: 'wpump', n: ['Petrol water pump', 'पेट्रोल वाला पानी का पंप'], s: ['Water pump', 'पानी का पंप'], plate: '', tank: 6, typ: 5 }
  ];
  /* size of each machine's own fuel tank, litres it usually takes at a time, and its usual average (litres an hour or km a litre) */
  Object.entries({ 'M-01': [340, 95, 14], 'M-02': [128, 65, 5.6], 'M-03': [230, 105, 7.1], 'M-04': [300, 80, 3.2], 'M-05': [300, 50, 3], 'M-06': [300, 70, 2.2], 'M-07': [180, 80, 6.5], 'M-09': [250, 90, 10.5], 'M-10': [160, 60, 3.7] }).forEach(([k, v]) => Object.assign(MACHINES.find(m => m.id === k), { tank: v[0], typ: v[1], usual: v[2] }));
  const TANKLOG = [], hm = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`, atPump = n => ({ at: hm(n), la: +(PUMP.la + .0003).toFixed(4), lo: +(PUMP.lo - .0002).toFixed(4), ac: 6 }); let qn = 1;
  {
    const FROM = ['M-01', 'M-02', 'M-03', 'M-07', 'M-09'], IN = { 14: 1000, 17: 805, 20: 890, 23: 1000 }, DIP = { 16: 195, 19: 90, 22: 0 }, LOST = { 19: 25 }, SLOT = [490, 521, 550, 634, 1066]; let r = TANKS[0].r;
    for (let d = 14; d <= 23; d++) {
      const w = d * 5 % 13;
      if (IN[d]) TANKLOG.push({ id: 'TNK-' + String(d === 14 ? 11 : d === 17 ? 12 : d === 20 ? 14 : 15).padStart(4, '0'), tk: 'T-1', k: 'in', d: day(d), q: qn++, l: IN[d], bl: IN[d], no: 'FS-' + (4310 + d * 9), by: 'kis', g: atPump(455 + d % 9), st: d === 23 ? 'check' : 'ok' });
      const A = SLIPS.filter(s => s.d === day(d) && FROM.includes(s.m)).sort((x, y) => x.id < y.id ? -1 : 1); r += LOST[d] || 0;
      A.forEach((s, i) => { const n = (d < 23 && i && i === A.length - 1 ? SLOT[4] : SLOT[i]) + (d === 23 ? [4, -1, -7][i] : w); Object.assign(s, { tk: 'T-1', q: qn++, r0: r, r1: r + s.l, by: 'kis', st: 'ok', g: at(hm(n), i * 4 - 7, 6 - i * 3, 5 + i % 3), g1: at(hm(n + 3 + i % 3), i * 4 - 7, 6 - i * 3, 5 + i % 3) }); r += s.l; });
      if (d in DIP) TANKLOG.push({ id: 'DIP-' + String(d === 16 ? 5 : d === 19 ? 7 : 8).padStart(4, '0'), tk: 'T-1', k: 'dip', d: day(d), q: qn++, l: DIP[d], by: 'kis', w: d === 19 ? 'ram' : 'arv', g: at(hm(1096 + w), 3, 1, 6) });
    }
    SLIPS.filter(s => s.d === day(19) && s.tk).sort((x, y) => x.q - y.q)[0].gp = { why: 'unk', d: day(19) };
    let p = TANKS[1].r; const G = (d, m, l, n) => { TANKLOG.push({ id: 'PET-' + String(qn - 1).padStart(4, '0'), tk: 'T-2', k: 'out', d: day(d), q: qn++, m, l, r0: p, r1: p + l, by: 'kis', g: at(hm(n), 2, 3), g1: at(hm(n + 2), 2, 3) }); p += l; }, N = (d, l, id, no) => TANKLOG.push({ id, tk: 'T-2', k: 'in', d: day(d), q: qn++, l, bl: l, no, by: 'kis', g: atPump(468 + d), st: 'ok' });
    N(12, 25, 'TNK-0010', 'FS-4418'); G(12, 'S-01', 4.5, 575); G(13, 'S-02', 3, 511); G(15, 'S-03', 5, 540); G(16, 'S-02', 3, 498); G(18, 'S-01', 4.5, 602);
    TANKLOG.push({ id: 'DIP-0006', tk: 'T-2', k: 'dip', d: day(18), q: qn++, l: 5, by: 'kis', w: 'arv', g: at('18:24', 3, 1) }); N(19, 20, 'TNK-0013', 'FS-4481'); G(19, 'S-02', 3, 556); G(21, 'S-03', 5, 533); G(22, 'S-01', 4, 610);
  }

  window.DATA = { TANKS, TANKLOG, SMALL, PUMP, TODAY, PEOPLE, MACHINES, LOG, SLIPS, DIESEL_MONTHS, DIESEL_NOV, HEADS, PURCHASES, MATERIAL, RECEIPTS, TEAM, ATT, LEAVES, BILLING, REGISTERS, IMPORT, TALLY, AUDIT, PHOTOS, PAPER_KINDS, PAPERS, OTHER, DRIVER, WHY, SITE, VPH, OWN, SUP };
})();
