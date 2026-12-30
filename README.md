# Site Control, sample screens

Clickable sample screens for a construction site system. Every name, machine and amount is made up.
Nothing is sent anywhere: what you tap stays in that browser tab.

- `docs/index.html` page shell, `style.css` look, `art.js` drawings, `data.js` sample records
- `app.js` office screens (Director, Site Head, Head Office, Fuel Manager), `site.js` phone screens for site staff and the Fuel Manager
- `gst.js` sorts bills into with GST and without GST: checks the GST number (shape, state code, check letter) and the tax lines, asks when it is not sure
- `album.js` photos with the expense under each one, `geo.js` place and time tag (things yes, papers no; a real location never leaves the browser tab)
- `papers.js` vehicle photos, RC, insurance, pollution, road tax, fitness, permit, last dates and the vehicle report
- `days.js` which machine worked on which day, and the month sheet
- `fuel.js` the fuel tankers: how much was filled (photo of the pump's meter, matched with the bill), which vehicle got how much (tanker's meter before and after), what is left (measuring rod) and what is missing. The tanker's meter is a running total, so any jump between two entries shows as fuel without an entry
- `xlsx.js` writes real .xlsx and .csv files in the browser

All GST numbers in the sample are made up: the fourth letter of the PAN part is X, which no real PAN has.

Preview: `powershell -ExecutionPolicy Bypass -File serve.ps1`, then open http://localhost:4711/

A link ending in `#ABC` (2 to 8 capital letters) shows those letters in front of the name.

Do not put real company records in this folder. It is public.
