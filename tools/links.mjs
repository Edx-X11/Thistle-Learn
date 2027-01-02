// Opens every address in the library and the chapters' lists. Writes what's gone to links.md. node tools/links.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const c = vm.createContext({}); c.window = c; for (const f of ['german', 'library', 'english', 'rbiscript', 'python', 'java']) vm.runInContext(fs.readFileSync(`web/books/${f}.js`, 'utf8'), c);
const all = new Map(); for (const b of c.BOOKS) { for (const x of b.library || []) all.set(x[1], x[0]); for (const l in b.along) for (const x of b.along[l]) all.set(x[2], x[0]); }
const gone = [], unsure = [], head = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0', accept: 'text/html,*/*', 'accept-language': 'en,de' }, list = [...all];
async function look([u, n]) { let e; for (let i = 0; i < 2; i++) try { const r = await fetch(u, { headers: head, signal: AbortSignal.timeout(25000) }); r.body?.cancel(); if (r.ok) return console.log('ok  ', n); if (r.status === 404 || r.status === 410) { console.log('GONE', r.status, n, u); gone.push([n, u, r.status]); return; } e = r.status; } catch (x) { e = x.cause?.code || x.name; } console.log('?   ', e, n, u); (e === 'ENOTFOUND' ? gone : unsure).push([n, u, e]); }
await Promise.all([...Array(8)].map(async () => { while (list.length) await look(list.shift()); }));
const t = (h, xs) => xs.length ? `## ${h}\n\n${xs.map(([n, u, e]) => `- [${n}](${u}): ${e}`).join('\n')}\n\n` : '';
fs.writeFileSync('links.md', t('Gone', gone) + t('Turned the checker away, so look yourself', unsure)); console.log(`${all.size} addresses, ${gone.length} gone, ${unsure.length} unsure`); process.exit(gone.length ? 1 : 0);
