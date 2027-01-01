// What a person has done, and keeping it. It's saved in this browser, and also in the program's own folder or,
// inside Claude, in the signed-in person's private storage. Two copies are merged, so neither device loses work.
'use strict';
const Store = (() => {
  const KEY = 'edx-deutsch', fresh = e => ({ e, done: {}, cards: {}, days: {}, words: {}, texts: {}, pages: {}, again: { t: 0, x: [] }, pace: 30 });
  let S = fresh(0), put = null, whole = null, timer, chain = Promise.resolve(); const sent = {};
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const shard = k => { let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 8; };
  // small documents, so that one change doesn't send everything
  function docs(s = S) {
    const o = { main: { done: s.done, days: s.days, pace: s.pace }, again: s.again };
    for (const k in s.cards) (o['c' + shard(k)] ??= {})[k] = s.cards[k];
    for (const [p, f] of [['w_', 'words'], ['t_', 'texts'], ['p_', 'pages']]) for (const k in s[f]) o[p + k] = s[f][k];
    return o;
  }
  function merge(id, e, v) {
    if (e < S.e || !v) return; if (e > S.e) S = { ...fresh(e), pace: S.pace };
    const newer = (f, k) => { if (!S[f][k] || (v.t || 0) > (S[f][k].t || 0)) S[f][k] = v; };
    if (id === 'main') { for (const k in v.done) if (!S.done[k] || v.done[k].p > S.done[k].p) S.done[k] = v.done[k]; for (const k in v.days) S.days[k] = Math.max(S.days[k] || 0, v.days[k]); }
    else if (id === 'again') { if (v.t > S.again.t) S.again = v; }
    else if (/^c\d$/.test(id)) { for (const k in v) if (!S.cards[k] || v[k][2] > S.cards[k][2]) S.cards[k] = v[k]; }
    else if (id.startsWith('w_')) { const k = id.slice(2), a = S.words[k] || []; S.words[k] = [...a, ...v.filter(x => !a.some(y => y[0] === x[0]))]; }
    else if (id.startsWith('t_')) newer('texts', id.slice(2)); else if (id.startsWith('p_')) newer('pages', id.slice(2));
  }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  function push() {
    if (whole) return whole(JSON.stringify(S));
    const o = docs(); for (const id in o) { const j = JSON.stringify(o[id]), mark = j + S.e; if (sent[id] === mark) continue; sent[id] = mark; const b = { e: S.e, j }; chain = chain.then(() => put(id, b)).catch(() => { delete sent[id]; }); }
  }
  function save() { keep(); if (put || whole) { clearTimeout(timer); timer = setTimeout(push, 900); } }
  const load = o => { if (!o?.done || !o.cards) throw new Error('not progress'); const d = docs({ ...fresh(0), ...o }), e = Math.max(S.e, o.e || 0); for (const id in d) merge(id, e, d[id]); save(); };
  const b64 = s => { let r = ''; for (const b of new TextEncoder().encode(s)) r += String.fromCharCode(b); return btoa(r); };
  async function connect(changed) {
    if (Phone) { // the phone apps keep progress in a file of their own, which a browser can't clear away
      try { const r = await Phone.call('get'); if (r.text) load(JSON.parse(r.text)); } catch {}
      whole = j => Phone.call('put', { text: j }).catch(() => {}); push(); return changed();
    }
    if (location.hostname === '127.0.0.1' && globalThis.THISTLE_PROGRAM) try { // the program for computers
      const h = { 'X-Thistle-Learn': '1' }, r = await fetch('api/progress', { headers: h }); if (r.ok) { const t = await r.text(); whole = j => fetch('api/progress', { method: 'PUT', headers: h, body: j, keepalive: j.length < 6e4 }).catch(() => {}); if (t) load(JSON.parse(t)); changed(); } } catch {}
    const use = globalThis.claude?.use; if (!use) return;
    try {
      const [db, user] = await Promise.all([use('db'), use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const base = 'data/users/' + id;
      db.collection(base).onSnapshot(s => {
        const before = JSON.stringify(S); for (const x of s.docs) { const v = x.data(); try { const o = JSON.parse(v.j); merge(x.id, v.e || 0, o); if ((v.e || 0) === S.e) sent[x.id] = v.j + S.e; } catch {} }
        if (!s.metadata?.fromCache && !put) { put = (k, b) => db.doc(base + '/' + k).set(b); push(); } if (JSON.stringify(S) !== before) { keep(); changed(); }
      }, () => {});
    } catch {}
  }
  return { get s() { return S; }, save, flush() { clearTimeout(timer); keep(); if (put || whole) push(); }, connect, load, code: () => b64(JSON.stringify(S)), fromCode: c => load(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.trim()), x => x.charCodeAt(0))))),
    reset() { const old = Object.keys(docs()); S = fresh(Date.now()); save(); if (put) for (const id of old) if (!['main', 'again'].includes(id)) { delete sent[id]; chain = chain.then(() => put(id, { e: S.e, j: id[0] === 'w' ? '[]' : id[0] === 'c' ? '{}' : '{"t":0}' })).catch(() => {}); } } };
})();
