// Every book has to be complete, and every script in it has to run. node tests/books.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const c = vm.createContext({ console, setTimeout, clearTimeout, setInterval, clearInterval, TextEncoder, TextDecoder, Math, Date, URL, Promise }); c.globalThis = c; c.window = c;
const load = f => vm.runInContext(fs.readFileSync(f, 'utf8'), c, { filename: f });
for (const f of ['parser', 'interp']) load(`web/rbis/${f}.js`); load('web/py/python.js'); for (const f of ['parser', 'java', 'run']) load(`web/java/${f}.js`); for (const f of fs.readdirSync('web/books').filter(f => f.endsWith('.js')).sort()) load('web/books/' + f);
let bad = 0; const no = (...a) => { bad++; console.log('BAD', ...a); };
async function run(code, lang) { let out = '', err = ''; const I = new (lang === 'python' ? c.PY : lang === 'java' ? c.JAVA : c.RBIS).Interp({ print: t => out += t, error: e => err += e.message }); try { await I.run(code); } catch (e) { err += `${e.message} (line ${e.line}) ${e.hint || ''}`; } return [out, err]; }
const ids = new Set(), show = process.argv.includes('--show'); let n = 0;
for (const b of c.BOOKS) for (const u of b.units) {
  if (ids.has(u.id)) no('two chapters called', u.id); ids.add(u.id); n++;
  for (const k of ['t', 'en', 'can', 'g', 'w', 'd']) if (!u[k]) no(u.id, 'has no', k); if (!b.levels.some(l => l[0] === u.lv)) no(u.id, 'level', u.lv);
  for (const l of u.w.split('\n')) if (l.split('|').length !== 2) no(u.id, 'word', l); for (const r of u.g[2]) if (r.length !== u.g[2][0].length) no(u.id, 'table row', r);
  for (const l of u.d.split('\n')) { const [s, h] = b.code ? [l.slice(0, l.lastIndexOf('|')), l.slice(l.lastIndexOf('|') + 1)] : l.split('|'); if (!h || !(b.code ? /^[^«]*«[^»]+»[^»]*$/ : /^[^{]*\{[^}]+\}[^{]*$/).test(s)) no(u.id, 'gap', l); }
  if (b.code) { const all = [u.ex, ...u.pr, ...u.k.map(k => k[2])]; for (const s of all) { const [o, e] = await run(s, b.run); if (e || !o) no(u.id, e || 'prints nothing', '\n' + s); else if (show) console.log(`--- ${u.id}\n${s}\n=> ${o}`); } for (const k of u.k) if (k[3] && !new RegExp(k[3]).test(k[2])) no(u.id, 'its own solution breaks the rule', k[3]); }
  else { for (const l of u.o.split('\n')) if (l.split('|').length !== 2) no(u.id, 'sentence', l); for (const q of u.r.q) if (q[1].length !== 3 || !(q[2] in q[1])) no(u.id, 'question', q[0]); if (!u.m || u.m.length < 30) no(u.id, 'no model answer'); }
}
for (const b of c.BOOKS) for (const w of b.writing || []) if (!w.m) no(b.id, w.id, 'no model answer');
// English numbers and times, which the trainers make up as they go
const js = fs.readFileSync('web/app.js', 'utf8'), [num, clock] = vm.runInContext(`(()=>{${js.slice(js.indexOf('const WARD='), js.indexOf('const LANG='))};return[numEn,clockEn]})()`, c);
for (const [a, b] of [[num(0), 'zero'], [num(21), 'twenty-one'], [num(105), 'one hundred and five'], [num(342), 'three hundred and forty-two'], [num(1000), 'one thousand'], [num(1005), 'one thousand and five'], [num(9999), 'nine thousand nine hundred and ninety-nine'], [clock(3, 30), 'half past three'], [clock(12, 45), 'quarter to one'], [clock(7, 5), 'five past seven'], [clock(4, 0), "four o'clock"]]) if (a !== b) no('English trainer', a, 'instead of', b);
console.log(`${c.BOOKS.length} books, ${n} chapters, ${bad} problems`); process.exit(bad ? 1 : 0);
