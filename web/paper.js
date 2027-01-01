// Reading documents people bring, and making ones they can keep. Nothing leaves the device.
'use strict';
const Paper = (() => {
  const inflate = async b => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()), MAX = 40e6, utf = b => new TextDecoder().decode(b);
  /** The files in a zip, as name → a function that unpacks it. Word, OpenDocument and RBI crates are all zips. */
  function unzip(u) {
    const v = new DataView(u.buffer, u.byteOffset, u.byteLength); let e = u.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('damaged');
    const out = new Map(); let p = v.getUint32(e + 16, true);
    for (let i = v.getUint16(e + 10, true); i-- && v.getUint32(p, true) === 0x02014b50;) {
      const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), full = v.getUint32(p + 24, true), n = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = utf(u.subarray(p + 46, p + 46 + n));
      out.set(name, async () => { if (full > MAX) throw new Error('too big'); const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), b = u.subarray(s, s + size); return how ? await inflate(b) : b; });
      p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return out;
  }
  const tidy = t => t.replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  function xml(s, para, pieces, skip) {
    const d = new DOMParser().parseFromString(s, 'application/xml'); if (d.querySelector('parsererror')) throw new Error('damaged'); const out = [];
    const text = n => { let t = ''; for (const c of n.childNodes) if (c.nodeType === 3) t += pieces.plain ? c.data : ''; else if (skip.includes(c.nodeName)) continue; else if (c.nodeName in pieces) t += pieces[c.nodeName](c); else if (!para.includes(c.nodeName)) t += text(c); return t; };
    const walk = n => { for (const c of n.children) if (skip.includes(c.nodeName)) continue; else if (para.includes(c.nodeName)) out.push(text(c)); else walk(c); }; walk(d); return out.join('\n');
  }
  const word = s => xml(s, ['w:p'], { 'w:t': c => c.textContent, 'w:tab': () => '\t', 'w:br': () => '\n' }, ['w:del', 'mc:Fallback']);
  const odt = s => xml(s, ['text:p', 'text:h'], { plain: 1, 'text:s': c => ' '.repeat(Math.min(200, +c.getAttribute('text:c') || 1)), 'text:tab': () => '\t', 'text:line-break': () => '\n' }, ['office:annotation', 'text:tracked-changes', 'text:note', 'office:automatic-styles', 'office:font-face-decls']);
  function quill(o) { const out = [], go = x => { if (Array.isArray(x)) x.forEach(go); else if (x && typeof x === 'object') { if (Array.isArray(x.runs)) out.push(x.runs.map(r => r.text || '').join('')); else Object.values(x).forEach(go); } }; go(o.body); return out.join('\n'); }
  const html = s => { const d = new DOMParser().parseFromString(s, 'text/html'); d.querySelectorAll('script,style,title').forEach(x => x.remove()); d.querySelectorAll('br').forEach(x => x.replaceWith('\n')); d.querySelectorAll('p,div,h1,h2,h3,h4,li,tr,blockquote,pre').forEach(x => x.append('\n')); return d.body.textContent; };
  /** The words in a file. */
  async function read(f) {
    if (f.size > MAX) throw new Error('That file is over 40 MB.'); const u = new Uint8Array(await f.arrayBuffer()), no = 'That file can\'t be read here. In EDX Quill, save it as a Word document (.docx) and try that.'; let t;
    try {
      if (u[0] === 0x50 && u[1] === 0x4b) { const z = unzip(u), pick = async n => utf(await z.get(n)()), txt = [...z.keys()].find(n => /\.txt$/i.test(n)), inner = [...z.keys()].find(n => /\.docx$/i.test(n)); t = z.has('word/document.xml') ? word(await pick('word/document.xml')) : z.has('content.xml') ? odt(await pick('content.xml')) : txt ? await pick(txt) : inner ? word(utf(await unzip(await z.get(inner)()).get('word/document.xml')())) : null; }
      else if (u[0] === 0xd0 && u[1] === 0xcf || u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44) t = null;
      else { const s = u[0] === 0xff && u[1] === 0xfe ? new TextDecoder('utf-16le').decode(u) : utf(u); if (/^\s*\{\\rtf/.test(s) || s.includes('\0')) t = null; else if (/^\s*\{/.test(s) && /"format"\s*:\s*"edx-quill"/.test(s)) t = quill(JSON.parse(s)); else t = /^\s*<(!doctype|html)/i.test(s) ? html(s) : s; }
    } catch { t = null; }
    if (t == null) throw new Error(no); t = tidy(t); if (!t) throw new Error('There are no words in that file.'); return t.slice(0, 60000);
  }
  let claudeSave; globalThis.claude?.use?.('downloads').then(d => { claudeSave = d; }).catch(() => {});
  /** Saves a file. Gives back false if it couldn't. */
  async function save(name, text, type = 'text/plain') { if (Phone) return Phone.save(name, text, type).catch(() => false); if (claudeSave) { try { await claudeSave.save({ filename: name, data: new Blob([text], { type }) }); return true; } catch { return false; } } if (globalThis.claude) return false; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return true; }
  return { read, save, unzip };
})();
