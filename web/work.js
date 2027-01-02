// The workbook: a page of exercises, handed in, then compared with the answers. No marking happens before that.
'use strict';
const shuf = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lines = s => s.split('\n'), pairs = s => lines(s).map(l => l.split('|'));
/** Runs a script with nothing but the language: no files, no network, no page. It's stopped after 4 seconds. */
async function runCode(code, lang, ms = 4000) {
  let out = '', err = '', I, slow = false; const add = t => { out += t; if (out.length > 20000) { out = out.slice(0, 20000) + '\n…'; I.stop(); } }, say = e => { err ||= `${e.kind || 'Error'}: ${e.message}${e.line ? ` (line ${e.line})` : ''}${e.hint ? '\n' + e.hint : ''}`; };
  I = new (lang === 'python' ? PY : lang === 'java' ? JAVA : RBIS).Interp({ print: add, error: say }); const t = setTimeout(() => { slow = true; I.stop(); }, ms); try { await I.run(code); } catch (e) { if (e.slow) slow = true; else say(e); } clearTimeout(t); I.stop();
  return { out: out.replace(/\s+$/, ''), err: slow ? 'Stopped after 4 seconds. Is there a loop that never ends?' : err };
}
const Work = (() => {
  const soft = s => soft1(s) || String(s).trim(), soft1 = s => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[„“”"!?;…]/g, '').replace(/[,.](?!\d)/g, '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const hard = s => String(s).replace(/[“”„]/g, '"').replace(/\s+/g, ''), out = s => lines(String(s).trim()).map(l => l.trimEnd()).join('\n');
  // "don't" counts as "do not", whichever of the two the book has
  const long = s => soft(s).replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have'), is = s => long(s).replace(/\b(he|she|it|that|there|who|what|where|how)'s\b/g, '$1 is').replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 would');
  const same = (it, a) => it.k === 'mc' ? +a === it.a && a !== '' : it.k === 'out' ? out(a) === out(it.a[0]) : it.a.some(x => it.cd ? hard(x) === hard(a) : soft(x) === soft(a) || is(x) === is(a));
  function gap(l, code) {
    const i = l.lastIndexOf('|'), s = l.slice(0, i), m = s.match(code ? /«([^»]+)»/ : /\{([^}]+)\}/), a = code ? [m[1]] : m[1].split('/');
    return { k: 'gap', pre: s.slice(0, m.index), post: s.slice(m.index + m[0].length), en: l.slice(i + 1), a, ...(code ? { cd: 1 } : {}) };
  }
  const plain = it => it.k === 'gap' ? it.pre + it.a[0] + it.post : it.k === 'mc' ? it.o[it.a] : it.a[0];
  const name = it => it.q || it.c || it.pre + '…' + it.post;
  /** A new page for a chapter. old: things missed in other chapters. */
  async function page(b, u, words, old, text) {
    const it = [], put = (p, xs) => { for (const x of xs) it.push({ ...x, p }); };
    if (b.code) {
      put('Fill the gaps', lines(u.d).map(l => gap(l, true)));
      const o = []; for (const c of u.pr) o.push({ k: 'out', c, a: [(await runCode(c, b.run)).out] }); put('What does it print?', o);
      const k = []; for (const [q, c, m, use] of u.k) k.push({ k: 'code', q, c, m, use, x: (await runCode(m, b.run)).out }); put('Write a script', k);
    } else {
      const ok = words.filter(w => /^[\p{L} ’'-]+(, |$)/u.test(w[0]) && !/[…(]/.test(w[0]) && words.filter(x => x[1] === w[1]).length === 1);
      put(b.genders ? 'Words, with der, die or das' : 'Which word is it?', shuf(ok).slice(0, 6).map(w => ({ k: 'in', q: w[1], a: [w[0].replace(/, (-\S*|¨-\S*)$/, ''), ...(b.lang === 'en' ? [w[0].replace(/^(an?|the|to) /, '')] : [])] })));
      put('Fill the gaps', shuf(lines(u.d)).map(l => gap(l))); put(b.lang === 'de' ? 'Say it in German' : 'Make the sentence', pairs(u.o).map(([g, e]) => ({ k: 'in', long: 1, q: e, a: g.split('=') })));
      put('Read and answer', u.r.q.map(([q, o, a]) => ({ k: 'mc', q, o, a })));
    }
    put('From earlier chapters', shuf(old.filter(x => x.u !== u.id && x.b === b.id)).slice(0, 4).map(x => ({ ...x.it, old: 1 })));
    if (!b.code) put('Your own text', [{ k: 'write', q: u.say, m: u.m }]);
    const now = Date.now(), w = it.findIndex(x => x.k === 'write'), ans = {}; it.forEach((x, i) => { if (x.k === 'code') ans[i] = x.c; }); if (w >= 0 && text) ans[w] = text;
    return { id: `${u.id}_${now.toString(36)}`, u: u.id, b: b.id, ...(b.run ? { run: b.run } : {}), st: 'draft', t0: now, t: now, it, ans, ok: {}, fix: {}, done: {}, ck: {}, out: {} };
  }
  /** Checks one script: it has to print the same thing, and use what the task asks for. */
  async function script(it, code, lang) { const r = await runCode(code, lang); const used = !it.use || new RegExp(it.use).test(code.replace(lang === 'python' ? /#.*$/gm : /\/\/.*$|\/\*[\s\S]*?\*\//gm, '')); return { ...r, used, ok: !r.err && out(r.out) === out(it.x) && used }; }
  async function handIn(p) {
    let n = 0, good = 0; for (let i = 0; i < p.it.length; i++) { const it = p.it[i], a = p.ans[i] ?? ''; if (it.k === 'write') continue; n++; if (it.k === 'code') { const r = await script(it, a, p.run); p.out[i] = { out: r.out, err: r.err, used: r.used }; p.ok[i] = r.ok; } else p.ok[i] = String(a).trim() !== '' && same(it, a); if (p.ok[i]) good++; }
    p.st = 'done'; p.t = p.t1 = Date.now(); p.p = Math.round(good / n * 100); return p;
  }
  const score = p => { const ks = p.it.map((x, i) => i).filter(i => p.it[i].k !== 'write'); return p.p = Math.round(ks.filter(i => p.ok[i]).length / ks.length * 100); };
  const missed = p => p.it.map((x, i) => i).filter(i => p.it[i].k !== 'write' && !p.ok[i]);
  return { page, handIn, same, script, gap, plain, name, score, missed, soft, hard };
})();
