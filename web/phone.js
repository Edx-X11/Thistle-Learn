// The phone apps' side of the page: voices, files, storage and the reminder. Everywhere else, Phone is null.
'use strict';
// iPhones before iOS 15.4 don't have at()
for (const C of [Array, String]) if (!C.prototype.at) Object.defineProperty(C.prototype, 'at', { value(n) { return this[n < 0 ? this.length + n : n]; } });
const Phone = (() => {
  const android = globalThis.LearnNative, ios = globalThis.webkit?.messageHandlers?.learn; if (!android && !ios) return null;
  let n = 0; const waiting = new Map();
  globalThis.learnReply = (id, ok, v) => { const w = waiting.get(id); waiting.delete(id); if (w) ok ? w[0](v) : w[1](new Error(v)); };
  const call = (op, args = {}) => new Promise((yes, no) => { const id = ++n; waiting.set(id, [yes, no]); if (android) android.call(id, op, JSON.stringify(args)); else ios.postMessage({ id, op, args }); });
  const P = { call, voices: {},
    /** Lets somebody choose a file. Gives back null if they don't. */
    async open() { const r = await call('open'); return r.blob ? new File([await (await fetch(r.blob)).blob()], r.name) : null; },
    async save(name, text, type) { return !!(await call('save', { name, text, type })).saved; } };
  for (const [k, lang] of [['de', 'de-DE'], ['en', 'en-GB']]) call('voice', { lang }).then(r => { P.voices[k] = !!r.ready; }).catch(() => {});
  return P;
})();
