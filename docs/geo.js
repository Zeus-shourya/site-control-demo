/* Place and time tag on photos.
   Photos of things get it: vehicles, parts, material trucks, meters, site work. Photos of papers never do: bills, slips, RC, insurance, sheets.
   The place is compared with the site's own centre point, so no outside map service is asked. In this sample a real location stays in this browser tab. */
(() => {
  const X = APP, { D, L, t, fd, num, I, who, mach } = X;
  const km = (g, c = D.SITE) => { const r = Math.PI / 180, a = Math.sin((g.la - c.la) * r / 2) ** 2 + Math.cos(g.la * r) * Math.cos(c.la * r) * Math.sin((g.lo - c.lo) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(a)); };
  const pos = g => g.no || g.wait ? '' : `${Math.abs(g.la).toFixed(4)}° ${g.la < 0 ? 'S' : 'N'}, ${Math.abs(g.lo).toFixed(4)}° ${g.lo < 0 ? 'W' : 'E'}`;
  function where(g) {
    if (g.wait) return { k: 'wait', s: L('Finding the place…', 'जगह ढूंढ रहे हैं…') }; if (g.no) return { k: 'no', s: L('Place not found', 'जगह नहीं मिली') }; if (g.real) return { k: 'in', s: L('Your real place', 'आपकी असली जगह') };
    if (km(g, D.PUMP) * 1000 <= D.PUMP.r) return { k: 'in', town: 1, n: L('Sample Fuel Station', 'सैंपल फ्यूल स्टेशन'), s: L('At the petrol pump', 'पेट्रोल पंप पर') };
    const d = km(g); return d * 1000 <= D.SITE.r ? { k: 'in', n: L('Sample Bridge Site', 'सैंपल ब्रिज साइट'), s: L('On the site', 'साइट पर') } : { k: 'out', s: L(`${num(d)} km from the site`, `साइट से ${num(d)} km दूर`) };
  }
  const clock = at => { const [h, m] = at.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const map = k => `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#DCEBD3"/>${k === 'in' ? '<path d="M-4 40C14 30 26 52 44 40s16-16 26-14v16c-10-2-14 4-24 12S14 44-4 56z" fill="#8FC1F2"/>' : '<path d="M4 8h14v12H4zM44 44h16v12H44zM42 6h12v14H42z" fill="#C7CEDD"/><path d="M-4 34h72" stroke="#fff" stroke-width="8"/>'}<path d="M12-4l34 72" stroke="#fff" stroke-width="8"/><path d="M12-4l34 72" stroke="#F0AE00" stroke-width="1.600" stroke-dasharray="5 4"/><path d="M32 10a12 12 0 0 1 12 12c0 10-12 21-12 21S20 32 20 22a12 12 0 0 1 12-12z" fill="#D23340" stroke="#fff" stroke-width="2.200"/><circle cx="32" cy="22" r="4.400" fill="#fff"/></svg>`;
  /* x = { g: {la, lo, ac, at}, d, by, m } */
  const full = x => { const g = x.g, w = where(g), m = x.m && mach(x.m); return `<span class="geo ${w.k}">${w.k === 'no' || w.k === 'wait' ? '' : `<span class="gm">${map(w.town ? 'out' : w.k)}</span>`}<span class="gt"><b>${w.n ? `<span class="g1">${w.n}</span>` : ''}<em>${I(w.k === 'in' ? 'check' : w.k === 'wait' ? 'clock' : 'alert')}${w.s}</em></b>${pos(g) ? `<span>${pos(g)}${g.ac ? ` <i>±${g.ac} ${L('m', 'मीटर')}</i>` : ''}</span>` : ''}<span>${`<i class="g1">${fd(x.d, { weekday: 'short' })},</i> `}${fd(x.d, { day: 'numeric', month: 'short', year: 'numeric' })}${g.at ? ', ' + clock(g.at) : ''}</span><span class="g4">${x.tx ? x.tx + ', ' : m ? `${t(m.s)} ${m.plate || m.id}, ` : ''}${who(x.by)}</span></span></span>`; };
  const mini = x => { const w = where(x.g); return `<span class="geo s ${w.k}">${I('pin')}<span>${w.s}<small>${fd(x.d)}${x.g.at ? ', ' + clock(x.g.at) : ''}</small></span></span>`; };
  /* where the sample phone stands: a few metres around the middle of the site, or at the petrol pump */
  const here = (n = 0, c = D.SITE) => ({ la: +(c.la + .0002 + n * .0001).toFixed(4), lo: +(c.lo - .0002).toFixed(4), ac: 5 + n, at: new Date().toTimeString().slice(0, 5) });
  /* a real photo gets the phone's real place, if the person allows it */
  const locate = done => { const at = new Date().toTimeString().slice(0, 5); if (!navigator.geolocation) return done({ no: 1, at }); navigator.geolocation.getCurrentPosition(p => done({ la: p.coords.latitude, lo: p.coords.longitude, ac: Math.round(p.coords.accuracy), real: 1, at }), () => done({ no: 1, at }), { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }); };
  window.GEO = { km, pos, where, clock, full, mini, here, locate };
})();
