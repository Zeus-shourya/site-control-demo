/* Small file writers: a real .xlsx (no library) and a safe .csv. rows = array of arrays; the first row is the heading. */
(() => {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ c >>> 1 : c >>> 1; return c >>> 0; });
  const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = crcT[(c ^ x) & 255] ^ c >>> 8; return (c ^ 0xFFFFFFFF) >>> 0; };
  const enc = new TextEncoder();
  const X = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const col = n => { let s = ''; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };

  function zip(files) {
    const parts = [], dir = []; let at = 0;
    const u = (n, size) => { const a = new Uint8Array(size); for (let i = 0; i < size; i++) a[i] = n >>> 8 * i & 255; return a; };
    const join = arr => { const L = arr.reduce((t, a) => t + a.length, 0), o = new Uint8Array(L); let p = 0; for (const a of arr) { o.set(a, p); p += a.length; } return o; };
    for (const [name, text] of files) {
      const nm = enc.encode(name), data = enc.encode(text), c = crc(data);
      const core = join([u(20, 2), u(0x0800, 2), u(0, 2), u(0, 2), u(0x5D97, 2), u(c, 4), u(data.length, 4), u(data.length, 4), u(nm.length, 2), u(0, 2)]);
      const local = join([u(0x04034b50, 4), core, nm, data]);
      dir.push(join([u(0x02014b50, 4), u(20, 2), core, u(0, 2), u(0, 2), u(0, 2), u(0, 4), u(at, 4), nm]));
      parts.push(local); at += local.length;
    }
    const d = join(dir);
    return new Blob([...parts, d, join([u(0x06054b50, 4), u(0, 2), u(0, 2), u(files.length, 2), u(files.length, 2), u(d.length, 4), u(at, 4), u(0, 2)])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  /* Excel refuses a sheet whose name has : \ / ? * [ ] or is longer than 31 letters */
  const tabName = n => String(n).replace(/[:\\/?*[\]]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 31).trim() || 'Sheet1';
  function xlsx(sheet, rows) {
    const w = rows[0].map((_, c) => Math.min(44, Math.max(10, ...rows.slice(0, 400).map(r => String(r[c] ?? '').length + 3))));
    const cell = (v, r, c) => v === null || v === undefined || v === '' ? '' : typeof v === 'number' ? `<c r="${col(c)}${r + 1}"${r ? '' : ' s="1"'}><v>${v}</v></c>` : `<c r="${col(c)}${r + 1}" t="inlineStr"${r ? '' : ' s="1"'}><is><t xml:space="preserve">${X(v)}</t></is></c>`;
    const ns = 'http://schemas.openxmlformats.org/', head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    return zip([
      ['[Content_Types].xml', `${head}<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
      ['_rels/.rels', `${head}<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${ns}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ['xl/workbook.xml', `${head}<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${ns}officeDocument/2006/relationships"><sheets><sheet name="${X(tabName(sheet))}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ['xl/_rels/workbook.xml.rels', `${head}<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${ns}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ns}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ['xl/styles.xml', `${head}<styleSheet xmlns="${ns}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF0C2"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
      ['xl/worksheets/sheet1.xml', `${head}<worksheet xmlns="${ns}spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${w.map((v, i) => `<col min="${i + 1}" max="${i + 1}" width="${v}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r, i) => `<row r="${i + 1}">${r.map((v, c) => cell(v, i, c)).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${col(rows[0].length - 1)}${rows.length}"/></worksheet>`]
    ]);
  }
  /* Text that starts like a formula gets a quote mark in front, so a spreadsheet never runs it. */
  const safe = v => typeof v === 'number' ? v : /^[=+\-@\t\r]/.test(String(v ?? '')) ? "'" + v : v ?? '';
  const csv = rows => new Blob(['\ufeff' + rows.map(r => r.map(v => { const s = String(safe(v)); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  window.FILES = { xlsx, csv, save };
})();
