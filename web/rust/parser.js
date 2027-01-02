// Reads Rust and makes a tree of it. The same reader reads the list of what comes with Rust, in std.js.
'use strict';
var RUST = globalThis.RUST ??= {};
(() => {
  class RustError extends Error { constructor(msg, line, code, hint) { super(msg); this.kind = 'compile'; this.line = line; this.code = code || ''; this.hint = hint || ''; } }
  const KW = new Set('as break const continue crate else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while async await dyn'.split(' '));
  const OPS = ['<<=', '>>=', '...', '..=', '::', '->', '=>', '==', '!=', '<=', '>=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|=', '<<', '>>', '..'];
  const ESC = { n: '\n', t: '\t', r: '\r', '0': '\0', '\\': '\\', "'": "'", '"': '"' };
  const INTS = new Set('i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize'.split(' '));

  function lex(s) {
    const o = []; let i = 0, line = 1; const put = (k, v, x) => o.push({ k, v, line, at: i, ...x }), die = (m, h) => { throw new RustError(m, line, '', h); };
    const esc = () => { // behind a backslash
      const c = s[++i]; i++; if (c === 'x') { const h = s.slice(i, i + 2); i += 2; return String.fromCharCode(parseInt(h, 16)); }
      if (c === 'u') { const m = /^\{([0-9a-fA-F_]{1,8})\}/.exec(s.slice(i, i + 12)); if (!m) die('incorrect unicode escape sequence'); i += m[0].length; return String.fromCodePoint(parseInt(m[1].replace(/_/g, ''), 16)); }
      if (c === '\n') { line++; while (/\s/.test(s[i] || 'x')) { if (s[i] === '\n') line++; i++; } return ''; } if (c in ESC) return ESC[c]; die(`unknown character escape: \`${c}\``);
    };
    const text = () => { const l0 = line; let v = ''; i++; for (;;) { if (i >= s.length) throw new RustError('unterminated double quote string', l0, 'E0765'); const c = s[i]; if (c === '"') { i++; return v; } if (c === '\\') v += esc(); else { if (c === '\n') line++; v += c; i++; } } };
    while (i < s.length) {
      const c = s[i];
      if (c === '\n') { line++; i++; continue; } if (/\s/.test(c)) { i++; continue; }
      if (s.startsWith('//', i)) { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (s.startsWith('/*', i)) { let d = 0; const l0 = line; do { if (i >= s.length) throw new RustError('unterminated block comment', l0, 'E0758'); if (s.startsWith('/*', i)) { d++; i += 2; } else if (s.startsWith('*/', i)) { d--; i += 2; } else { if (s[i] === '\n') line++; i++; } } while (d); continue; }
      let m;
      if ((m = /^b?r(#*)"/.exec(s.slice(i, i + 12)))) { const e = s.indexOf('"' + m[1], i + m[0].length); if (e < 0) die('unterminated raw string', ''); const v = s.slice(i + m[0].length, e), l = line; i = e + 1 + m[1].length; o.push({ k: c === 'b' ? 'bstr' : 'str', v, line: l }); line += v.split('\n').length - 1; continue; }
      if (c === '"' || (c === 'b' && s[i + 1] === '"')) { const l = line, b = c === 'b'; if (b) i++; const v = text(); o.push({ k: b ? 'bstr' : 'str', v, line: l }); continue; }
      if (c === "'" || (c === 'b' && s[i + 1] === "'")) {
        const b = c === 'b'; if (b) i++; const t = s.slice(i + 1, i + 3), cp = s[i + 1] === '\\' ? null : String.fromCodePoint(s.codePointAt(i + 1) ?? 32);
        if (cp && s[i + 1 + cp.length] === "'" && cp !== "'") { i += cp.length + 2; put(b ? 'byte' : 'char', cp); continue; }
        if (cp === null) { i++; const v = esc(); if (s[i] !== "'") die('character literal may only contain one codepoint'); i++; put(b ? 'byte' : 'char', v); continue; }
        if ((m = /^'([A-Za-z_]\w*)/.exec(s.slice(i, i + 40)))) { if (s[i + m[0].length] === "'") die('character literal may only contain one codepoint', 'A char in single quotes is one letter. Text goes in "double quotes".'); i += m[0].length; put('life', m[1]); continue; }
        die(t[0] === "'" ? 'empty character literal' : 'unterminated character literal', 'Text goes in "double quotes". Single quotes are for one letter.');
      }
      if (/[0-9]/.test(c)) {
        if (o.at(-1)?.v === '.' && o.at(-1).k === 'p') { m = /^\d+/.exec(s.slice(i)); i += m[0].length; put('num', m[0], { idx: 1 }); continue; }
        m = /^(0x[0-9a-fA-F_]+|0b[01_]+|0o[0-7_]+|\d[\d_]*(\.(?![.\w])|\.\d[\d_]*)?([eE][+-]?\d[\d_]*)?)((?:_?[iuf](?:8|16|32|64|128|size))?)/.exec(s.slice(i)); i += m[0].length; if (/\w/.test(s[i] || ' ')) { const r = /^\w+/.exec(s.slice(i))[0]; die(`invalid suffix \`${r}\` for number literal`); }
        const suf = m[4].replace('_', ''), f = !!(m[2] || m[3]) || suf[0] === 'f'; put('num', m[1].replace(/_/g, ''), { suf, f }); continue;
      }
      if ((m = /^(r#)?[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i, i + 200)))) { i += m[0].length; put(KW.has(m[0]) ? 'kw' : 'id', m[0].replace('r#', '')); continue; }
      const op = OPS.find(x => s.startsWith(x, i)) || c; if (!/[-+*/%^!&|<>=@.,;:#$?~(){}\[\]]/.test(op[0])) die(`unknown start of token: ${c}`, /[“”‘’]/.test(c) ? 'These are curly quotes. Rust wants the straight ones: " and \'' : ''); i += op.length; put('p', op);
    }
    put('end', ''); return o;
  }

  const BIN = { '||': 1, '&&': 2, '==': 3, '!=': 3, '<': 3, '>': 3, '<=': 3, '>=': 3, '|': 4, '^': 5, '&': 6, '<<': 7, '>>': 7, '+': 8, '-': 8, '*': 9, '/': 9, '%': 9 }, ASG = new Set(['=', '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|=', '<<=', '>>=']);
  const BLOCKY = new Set(['if', 'match', 'blk', 'loop', 'while', 'for']);

  class Parser {
    constructor(src) { this.t = lex(src); this.i = 0; this.ids = 0; }
    get c() { return this.t[this.i]; } at(v) { const c = this.c; return c.v === v && (c.k === 'p' || c.k === 'kw'); } peek(n = 1) { return this.t[Math.min(this.i + n, this.t.length - 1)]; }
    eat(v) { if (this.at(v)) { this.i++; return true; } return false; } N(k, x, line) { return { k, line: line ?? this.c.line, id: ++this.ids, ...x }; }
    show(c = this.c) { return c.k === 'end' ? '<eof>' : c.k === 'kw' ? `keyword \`${c.v}\`` : c.k === 'str' ? `"${c.v}"` : `\`${c.k === 'life' ? "'" : ''}${c.v}\``; }
    die(m, h, line) { throw new RustError(m, line ?? this.c.line, '', h); }
    need(v) { if (this.eat(v)) return; const p = this.t[this.i - 1]; if (this.c.k === 'end' && v === '}') this.die('this file contains an unclosed delimiter', 'A { has no } that belongs to it.'); if (v === ';') this.die(`expected \`;\`, found ${this.show()}`, 'The line before needs a semicolon at its end.', p?.line); this.die(`expected \`${v}\`, found ${this.show()}`, v === '=>' ? 'An arm of match looks like this: pattern => value,' : ''); }
    id() { if (this.c.k === 'id') return this.t[this.i++].v; this.die(`expected identifier, found ${this.show()}`, this.c.k === 'kw' ? 'This word belongs to Rust, so it can\'t be a name.' : ''); }
    gt() { const c = this.c; if (c.k === 'p' && c.v[0] === '>') { if (c.v.length === 1) this.i++; else this.t[this.i] = { ...c, v: c.v.slice(1) }; return; } this.need('>'); }
    lt() { const c = this.c; if (c.k === 'p' && c.v === '<<') { this.t[this.i] = { ...c, v: '<' }; return true; } return this.eat('<'); }
    list(end, f) { const o = []; while (!this.at(end)) { if (this.c.k === 'end') this.need(end); o.push(f()); if (!this.eat(',')) break; } if (!this.eat(end)) this.die(`expected one of \`,\` or \`${end}\`, found ${this.show()}`, 'Is there a comma or a closing bracket missing?'); return o; }

    // ---------------------------------------------------------------- types:  path{segs}  ref  tup  arr  slice  fn  dyn  impl  _
    type(noplus) {
      const line = this.c.line; const T = (k, x) => ({ k, line, ...x });
      if (this.eat('&') || this.at('&&')) { if (this.at('&&')) { this.t[this.i] = { ...this.c, v: '&' }; return T('ref', { m: false, t: this.type(1) }); } const l = this.c.k === 'life' ? this.t[this.i++].v : null, m = this.eat('mut'); return T('ref', { m, l, t: this.type(1) }); }
      if (this.eat('(')) { const a = []; let c = false; while (!this.at(')')) { a.push(this.type()); c = this.eat(','); if (!c) break; } this.need(')'); return a.length === 1 && !c ? a[0] : T('tup', { a }); }
      if (this.eat('[')) { const t = this.type(); if (this.eat(';')) { const n = this.expr(); this.need(']'); return T('arr', { t, n }); } this.need(']'); return T('slice', { t }); }
      if (this.eat('!')) return T('never'); if (this.c.k === 'id' && this.c.v === '_') { this.i++; return T('hole'); }
      if (this.eat('dyn')) return T('dyn', { b: this.bounds() }); if (this.eat('impl')) return T('impl', { b: this.bounds() });
      if (this.eat('fn')) { this.need('('); const a = this.list(')', () => { if (this.c.k === 'id' && this.peek().v === ':') this.i += 2; return this.type(); }); return T('fn', { a, r: this.eat('->') ? this.type(1) : null }); }
      if (this.eat('<')) { const s = this.type(); let tr = null; if (this.eat('as')) tr = this.type(); this.gt(); this.need('::'); return T('proj', { s, tr, n: this.id() }); }
      return this.tpath(line);
    }
    tpath(line) {
      const segs = []; do { const n = this.c.k === 'kw' && ['Self', 'self', 'crate', 'super'].includes(this.c.v) ? this.t[this.i++].v : this.c.k === 'id' ? this.id() : this.die(`expected type, found ${this.show()}`); const s = { n, g: [], ls: [], as: {} }; if (this.at('::') && this.peek().v === '<') this.i++;
        if (/^Fn(Mut|Once)?$/.test(n) && this.eat('(')) { s.fn = { a: this.list(')', () => this.type()), r: this.eat('->') ? this.type(1) : null }; } else if (this.lt()) this.gargs(s); segs.push(s); } while (this.eat('::'));
      return { k: 'path', line, segs };
    }
    gargs(s) { while (!(this.c.k === 'p' && this.c.v[0] === '>')) { if (this.c.k === 'life') s.ls.push(this.t[this.i++].v); else if (this.c.k === 'id' && this.peek().v === '=') { const n = this.id(); this.i++; s.as[n] = this.type(); } else if (this.c.k === 'num') s.g.push({ k: 'n', n: +this.t[this.i++].v }); else s.g.push(this.type()); if (!this.eat(',')) break; } this.gt(); }
    bounds() { const o = []; do { if (this.c.k === 'life') { o.push({ life: this.t[this.i++].v }); continue; } const q = this.eat('?'), p = this.eat('('); if (this.eat('for')) { this.lt(); this.gargs({ g: [], ls: [], as: {} }); } if (this.c.k !== 'id' && this.c.k !== 'kw') break; const t = this.tpath(this.c.line); if (p) this.need(')'); if (!q) o.push(t); } while (this.eat('+')); return o; }
    generics() { const o = { ls: [], ps: [], w: [] }; if (!this.lt()) return o; while (!(this.c.k === 'p' && this.c.v[0] === '>')) { if (this.c.k === 'life') { o.ls.push(this.t[this.i++].v); if (this.eat(':')) this.bounds(); } else if (this.eat('const')) { const n = this.id(); this.need(':'); this.type(); o.ps.push({ n, b: [], c: true }); } else { const n = this.id(), b = this.eat(':') ? this.bounds() : []; o.ps.push({ n, b, d: this.eat('=') ? this.type() : null }); } if (!this.eat(',')) break; } this.gt(); return o; }
    where(g) { if (!this.eat('where')) return; while (!this.at('{') && !this.at(';')) { if (this.c.k === 'life') { this.i++; this.need(':'); this.bounds(); } else { const t = this.type(); this.need(':'); g.w.push({ t, b: this.bounds() }); } if (!this.eat(',')) break; } }

    // ---------------------------------------------------------------------------------------------- items
    attrs() { const o = []; while (this.at('#')) { this.i++; this.eat('!'); this.need('['); let d = 1; const n = this.c.v, w = []; while (d) { const c = this.c; if (c.k === 'end') this.need(']'); if (c.k === 'p' && '[('.includes(c.v)) d++; else if (c.k === 'p' && '])'.includes(c.v)) d--; else if (c.k === 'id') w.push(c.v); this.i++; } o.push({ n, w }); } return o; }
    file() { const o = []; for (;;) { const at = this.attrs(); if (this.c.k === 'end') return o; const x = this.item(at); if (!x) this.die(`expected item, found ${this.show()}`, this.at('let') ? 'Lines of a program go inside fn main() { … }' : this.at('}') ? 'There is one } too many.' : 'Outside of functions there can only be things like fn, struct, enum, impl, trait, const and use.'); o.push(x); } }
    item(at = []) {
      const line = this.c.line, s0 = this.i; if (this.eat('pub')) { if (this.at('(')) { while (!this.eat(')')) this.i++; } } const I = (k, x) => ({ k, line, at, ...x }), cf = this.at('const') && this.peek().v === 'fn'; if (cf || (this.at('unsafe') && this.peek().v === 'fn')) this.i++;
      if (this.at('async')) this.die('async is not part of this small Rust');
      if (this.at('fn')) { this.i++; return this.fn(line, at); }
      if (this.eat('struct')) { const n = this.id(), g = this.generics(); this.where(g); if (this.eat(';')) return I('struct', { n, g, fs: [], shape: 'unit' }); if (this.eat('(')) { const fs = this.list(')', () => { this.attrs(); this.pub(); return this.type(); }).map((t, i) => ({ n: String(i), t })); this.where(g); this.need(';'); return I('struct', { n, g, fs, shape: 'tup' }); } this.need('{'); return I('struct', { n, g, fs: this.fields(), shape: 'rec' }); }
      if (this.eat('enum')) { const n = this.id(), g = this.generics(); this.where(g); this.need('{'); const vs = this.list('}', () => { const a = this.attrs(), l = this.c.line, n = this.id(); let fs = [], shape = 'unit'; if (this.eat('(')) { shape = 'tup'; fs = this.list(')', () => this.type()).map((t, i) => ({ n: String(i), t })); } else if (this.eat('{')) { shape = 'rec'; fs = this.fields(); } const d = this.eat('=') ? this.expr() : null; return { n, fs, shape, d, line: l, def: a.some(x => x.n === 'default') }; }); return I('enum', { n, g, vs }); }
      if (this.eat('impl')) { const g = this.generics(); let t = this.type(), tr = null; if (this.eat('for')) { tr = t; t = this.type(); } this.where(g); this.need('{'); return I('impl', { g, tr, t, ...this.members() }); }
      if (this.eat('trait')) { const n = this.id(), g = this.generics(), sup = this.eat(':') ? this.bounds() : []; this.where(g); this.need('{'); return I('trait', { n, g, sup, ...this.members(true) }); }
      if (this.at('const') || this.at('static')) { const st = this.at('static'); this.i++; if (this.eat('mut')) this.die('static mut is not part of this small Rust'); const n = this.id(); if (!this.eat(':')) this.die(`missing type for \`const\` item`, `A const always says its type: const ${n}: i32 = …;`); const t = this.type(); this.need('='); const e = this.expr(); this.need(';'); return I('const', { n, t, e, st }); }
      if (this.eat('type')) { const n = this.id(), g = this.generics(); this.need('='); const t = this.type(); this.need(';'); return I('type', { n, g, t }); }
      if (this.eat('use')) { const o = []; this.usetree([], o); this.need(';'); return I('use', { o }); }
      if (this.eat('mod')) { const n = this.id(); this.need('{'); const a = []; while (!this.at('}')) { const at = this.attrs(); const x = this.item(at); if (!x) this.die(`expected item, found ${this.show()}`); a.push(x); } this.i++; return I('mod', { n, a }); }
      if (this.c.k === 'id' && this.c.v === 'macro_rules') this.die('macro_rules! is not part of this small Rust'); this.i = s0; return null;
    }
    usetree(p, o) { p = [...p]; for (;;) { if (this.eat('{')) { this.list('}', () => this.usetree(p, o)); return; } if (this.eat('*')) { o.push({ p, n: '*', line: this.c.line }); return; } const line = this.c.line, n = ['self', 'crate', 'super'].includes(this.c.v) ? this.t[this.i++].v : this.id(); p.push(n); if (this.eat('::')) continue; const as = this.eat('as') ? this.id() : null; if (n === 'self') p.pop(); o.push({ p, n: as || p.at(-1), line }); return; } }
    pub() { if (this.eat('pub') && this.at('(')) while (!this.eat(')')) this.i++; } fields() { return this.list('}', () => { this.attrs(); this.pub(); const line = this.c.line, n = this.id(); this.need(':'); return { n, t: this.type(), line }; }); }
    members(tr) { const fns = [], ty = {}, cs = []; while (!this.eat('}')) { const at = this.attrs(); this.pub(); if (this.c.k === 'end') this.need('}'); const line = this.c.line; if (this.eat('type')) { const n = this.id(); if (this.eat(':')) this.bounds(); ty[n] = this.eat('=') ? this.type() : null; this.need(';'); } else if (this.at('const') && this.peek().v !== 'fn') { this.i++; const n = this.id(); this.need(':'); const t = this.type(), e = this.eat('=') ? this.expr() : null; this.need(';'); cs.push({ k: 'const', n, t, e, line }); } else { this.eat('const'); if (!this.eat('fn')) this.die(`expected one of \`fn\`, \`const\` or \`type\`, found ${this.show()}`, 'Inside impl and trait there are only functions.'); fns.push(this.fn(line, at, true)); } } return { fns, ty, cs }; }
    fn(line, at, inside) {
      const n = this.id(), g = this.generics(); let self = null; this.need('('); const ps = [];
      if (inside) { const a = this.i; let m = null; if (this.eat('&')) { const l = this.c.k === 'life' ? this.t[this.i++].v : null, mu = this.eat('mut'); if (this.eat('self')) m = { by: mu ? 'mut' : 'ref', l }; } else { const mu = this.eat('mut'); if (this.eat('self')) { m = { by: 'val', m: mu }; if (this.eat(':')) m.t = this.type(); } } if (m) { self = m; if (!this.at(')')) this.need(','); } else this.i = a; }
      ps.push(...this.list(')', () => { const line = this.c.line, p = this.pat(); if (!this.eat(':')) this.die(`expected one of \`:\`, \`@\`, or \`|\`, found ${this.show()}`, 'Every parameter says its type: (name: i32)'); return { p, t: this.type(), line }; }));
      const r = this.eat('->') ? this.type() : null; this.where(g); const f = { k: 'fn', n, g, self, ps, r, line, at, b: null }; if (this.eat(';')) return f; if (!this.at('{')) this.die(`expected one of \`->\`, \`where\`, or \`{\`, found ${this.show()}`); f.b = this.block(); return f;
    }

    // ---------------------------------------------------------------------------------------------- patterns
    pat() { this.eat('|'); const line = this.c.line, a = [this.pat1()]; while (this.at('|')) { this.i++; a.push(this.pat1()); } return a.length === 1 ? a[0] : { k: 'or', a, line }; }
    plit() { const n = this.eat('-'), c = this.c; if (['num', 'str', 'char', 'byte', 'bstr'].includes(c.k) || this.at('true') || this.at('false')) { const e = this.prim(); if (n) e.neg = true; return e; } return null; }
    pat1() {
      const line = this.c.line, P = (k, x) => ({ k, line, ...x });
      if (this.eat('&') || this.at('&&')) { if (this.at('&&')) { this.t[this.i] = { ...this.c, v: '&' }; return P('ref', { p: this.pat1() }); } const m = this.eat('mut'); return P('ref', { m, p: this.pat1() }); }
      if (this.c.k === 'id' && this.c.v === '_') { this.i++; return P('wild'); } if (this.at('..') ) { this.i++; return P('rest'); }
      if (this.eat('(')) { const a = []; let c = false; while (!this.at(')')) { a.push(this.pat()); c = this.eat(','); if (!c) break; } this.need(')'); return a.length === 1 && !c && a[0].k !== 'rest' ? a[0] : P('tup', { a }); }
      if (this.eat('[')) return P('slice', { a: this.list(']', () => this.pat()) }); if (this.at('..=')) { this.i++; return P('range', { a: null, b: this.plit(), inc: true }); }
      const l = this.at('-') || this.c.k !== 'id' ? this.plit() : null; if (l) { for (const op of ['..=', '..']) if (this.eat(op)) return P('range', { a: l, b: this.plit(), inc: op === '..=' }); return P('lit', { e: l }); }
      const ref = this.eat('ref'), mut = this.eat('mut'); if (this.at('box')) this.die('box patterns are experimental'); if (this.c.k !== 'id' && !this.at('Self') && !this.at('self') && !this.at('crate')) this.die(`expected pattern, found ${this.show()}`);
      if (!ref && !mut) { const nx = this.peek().v, up = this.c.v; if (nx === '::' || nx === '(' || nx === '{' || /^[A-Z]/.test(up)) { const e = this.path(line, true); if (this.eat('(')) return P('ts', { e, a: this.list(')', () => this.pat()) }); if (this.at('{') ) { this.i++; let rest = false; const fs = this.list('}', () => { if (this.eat('..')) { rest = true; return null; } const line = this.c.line, r = this.eat('ref'), m = this.eat('mut'); const n = this.c.k === 'num' ? this.t[this.i++].v : this.id(); return this.eat(':') ? { n, p: this.pat(), line } : { n, line, p: { k: 'bind', n, m, ref: r, line } }; }).filter(Boolean); return P('rec', { e, fs, rest }); }
        for (const op of ['..=', '..']) if (this.at(op)) { this.i++; const b = this.plit() || this.path(this.c.line, true); return P('range', { a: e, b, inc: op === '..=' }); } return P('path', { e }); } }
      const n = this.id(); return P('bind', { n, m: mut, ref, sub: this.eat('@') ? this.pat1() : null });
    }

    // ---------------------------------------------------------------------------------------------- blocks and expressions
    block() {
      const line = this.c.line; this.need('{'); const st = []; let e = null; const open = line;
      for (;;) {
        while (this.eat(';')); if (this.at('}')) { const end = this.c.line; this.i++; return this.N('blk', { st, e, end }, line); } if (this.c.k === 'end') this.die('this file contains an unclosed delimiter', `The { in line ${open} has no } that belongs to it.`);
        const at = this.attrs(), l = this.c.line;
        if (this.eat('let')) { const p = this.pat(), t = this.eat(':') ? this.type() : null; let v = null, els = null; if (this.eat('=')) { v = this.expr(); if (this.eat('else')) els = this.block(); } else if (this.c.k === 'p' && ASG.has(this.c.v)) this.die("can't reassign to an uninitialized variable"); if (!this.at(';')) { const p = this.t[this.i - 1]; if (this.c.line === p.line) this.die(`expected one of \`.\`, \`;\`, \`?\`, \`else\`, or an operator, found ${this.show()}`, 'Is a semicolon or an operator missing here?'); this.need(';'); } this.i++; st.push({ k: 'let', p, t, e: v, els, line: l }); continue; }
        const s0 = this.i, isBlk = this.at('unsafe') && this.peek().v === '{'; const it = isBlk || (this.at('const') && this.peek().v === '{') ? null : this.item(at); if (it) { st.push({ k: 'item', i: it, line: l }); continue; } this.i = s0;
        let x = this.expr(false, true); const blocky = BLOCKY.has(x.k) || (x.k === 'mac' && x.br === '{');
        if (this.at('}')) { e = x; if (x.k === 'mac' && x.br === '{' && 0) e = null; continue; } if (this.eat(';')) { st.push({ k: 'ex', e: x, semi: true, line: l }); continue; } if (blocky) { st.push({ k: 'ex', e: x, semi: false, line: l }); continue; }
        const p = this.t[this.i - 1]; if (this.c.line !== p.line) this.need(';'); this.die(`expected one of \`.\`, \`;\`, \`?\`, \`}\`, or an operator, found ${this.show()}`, x.k === 'path' && this.c.k === 'id' ? 'Is this meant to be two instructions, or is something missing between the words?' : 'Is a semicolon or an operator missing here?');
      }
    }
    expr(nos, stmt) { const s = this.nos; this.nos = !!nos; try { return this.assign(stmt); } finally { this.nos = s; } }
    assign(stmt) {
      const line = this.c.line, l = this.range(stmt); if (stmt && BLOCKY.has(l.k) && !l.more) return l; if (this.c.k === 'p' && ASG.has(this.c.v)) { const op = this.t[this.i++].v, al = this.t[this.i - 1].line; const r = this.assign(); return this.N('asg', { op: op.slice(0, -1), l, r, ol: al }, line); } return l;
    }
    starts() { const c = this.c; return !(c.k === 'end' || (c.k === 'p' && [')', ']', '}', ',', ';', '=>', '=', '.'].includes(c.v)) || (this.nos && this.at('{')) || this.at('else')); }
    range(stmt) { const line = this.c.line; if (this.at('..') || this.at('..=')) { const inc = this.t[this.i++].v === '..='; return this.N('range', { a: null, b: this.starts() ? this.bin(1) : null, inc }, line); } const a = this.bin(1, stmt); if (stmt && BLOCKY.has(a.k) && !a.more) return a; if (this.at('..') || this.at('..=')) { const inc = this.t[this.i++].v === '..='; return this.N('range', { a, b: this.starts() ? this.bin(1) : null, inc }, line); } return a; }
    bin(min, stmt) {
      let l = this.unary(stmt); if (stmt && BLOCKY.has(l.k) && !l.more) return l;
      for (;;) { if (this.at('as')) { this.i++; l = this.N('cast', { e: l, t: this.type() }, l.line); if (this.at('<')) this.die('`<` is interpreted as a start of generic arguments for the type, not a comparison', 'Put brackets around the cast: (x as i32) < y'); continue; } const c = this.c, p = c.k === 'p' ? BIN[c.v] : 0; if (!p || p < min) return l; this.i++; const r = this.bin(p + 1); if (p === 3 && (this.c.k === 'p' && BIN[this.c.v] === 3)) this.die('comparison operators cannot be chained', 'Write it as two comparisons with && between them: 1 < x && x < 5'); l = this.N('bin', { op: c.v, l, r, ol: c.line }, l.line); }
    }
    unary(stmt) {
      const line = this.c.line; if (this.eat('-')) { const e = this.unary2(); if (e.k === 'lit' && (e.t === 'int' || e.t === 'float') && !e.neg && !e.more) { e.neg = true; return e; } return this.N('un', { op: '-', e }, line); } if (this.eat('!')) return this.N('un', { op: '!', e: this.unary2() }, line); if (this.eat('*')) return this.N('deref', { e: this.unary2() }, line);
      if (this.at('&&')) { this.t[this.i] = { ...this.c, v: '&' }; return this.N('ref', { m: false, e: this.unary2() }, line); } if (this.eat('&')) { const m = this.eat('mut'); return this.N('ref', { m, e: this.unary2() }, line); }
      return this.post(this.prim(), stmt);
    }
    unary2() { return this.unary(); }
    post(e, stmt) {
      if (stmt && BLOCKY.has(e.k) && !this.at('.') && !this.at('?')) return e;
      for (;;) {
        const line = this.c.line;
        if (this.eat('?')) { e = this.N('try', { e }, line); continue; }
        if (this.eat('.')) { const c = this.c; if (c.k === 'num') { this.i++; e = this.N('field', { e, n: c.v, more: 1 }, e.line); e.fl = c.line; continue; } if (this.at('await')) this.die('async is not part of this small Rust'); const n = this.id(); let g = null; if (this.at('::')) { this.i++; const s = { g: [], ls: [], as: {} }; this.lt(); this.gargs(s); g = s.g; } if (this.eat('(')) { const s = this.nos; this.nos = false; const a = this.list(')', () => this.expr()); this.nos = s; e = this.N('mcall', { e, n, g, a, nl: c.line, more: 1 }, e.line); } else e = this.N('field', { e, n, more: 1, fl: c.line }, e.line); continue; }
        if (this.at('(')) { this.i++; const s = this.nos; this.nos = false; const a = this.list(')', () => this.expr()); this.nos = s; e = this.N('call', { f: e, a, more: 1 }, e.line); continue; }
        if (this.at('[')) { this.i++; const i = this.expr(); this.need(']'); e = this.N('idx', { e, i, more: 1 }, e.line); continue; }
        return e;
      }
    }
    path(line, pat) {
      const segs = []; do { const c = this.c; if (this.at('<')) { if (!segs.length) this.die('expected expression, found `<`'); const s = segs.at(-1); this.lt(); this.gargs(s); continue; } const n = ['Self', 'self', 'crate', 'super'].includes(c.v) && c.k === 'kw' ? this.t[this.i++].v : this.id(); segs.push({ n, g: [], ls: [], as: {}, line: c.line }); } while (this.eat('::')); return this.N('path', { segs }, line);
    }
    cond() { const s = this.nos; this.nos = true; try { return this.assign(); } finally { this.nos = s; } }
    prim() {
      const c = this.c, line = c.line, L = (t, v, x) => { this.i++; return this.N('lit', { t, v, ...x }, line); };
      switch (c.k) {
        case 'num': { if (c.f) return L('float', parseFloat(c.v), { suf: c.suf }); return L('int', BigInt(c.v), { suf: c.suf }); } case 'str': return L('str', c.v); case 'char': return L('char', c.v); case 'byte': return L('int', BigInt(c.v.charCodeAt(0)), { suf: 'u8' }); case 'bstr': return L('bstr', c.v);
        case 'life': { const label = c.v; this.i++; this.need(':'); const e = this.prim(); if (!['loop', 'while', 'for', 'blk'].includes(e.k)) this.die('expected `while`, `for`, `loop` or `{` after a label'); e.label = label; return e; }
        case 'end': this.die('expected expression, found end of file');
      }
      if (this.at('true') || this.at('false')) return L('bool', c.v === 'true');
      if (this.eat('(')) { const s = this.nos; this.nos = false; const a = []; let cm = false; while (!this.at(')')) { a.push(this.expr()); cm = this.eat(','); if (!cm) break; } if (!this.eat(')')) this.die(`expected one of \`)\`, \`,\`, or an operator, found ${this.show()}`); this.nos = s; if (a.length === 1 && !cm) { const e = a[0]; return BLOCKY.has(e.k) || e.k === 'lit' ? this.N('par', { e }, line) : Object.assign(e, { par: 1 }); } return this.N('tup', { a }, line); }
      if (this.eat('[')) { const s = this.nos; this.nos = false; if (this.eat(']')) { this.nos = s; return this.N('arr', { a: [] }, line); } const a = this.expr(); if (this.eat(';')) { const n = this.expr(); this.need(']'); this.nos = s; return this.N('rep', { e: a, n }, line); } this.eat(','); const r = this.N('arr', { a: [a, ...this.list(']', () => this.expr())] }, line); this.nos = s; return r; }
      if (this.at('{')) { const s = this.nos; this.nos = false; const b = this.block(); this.nos = s; return b; } if (this.eat('unsafe')) return this.prim();
      if (this.eat('if')) { const cnd = this.cond(), s = this.nos; this.nos = false; if (!this.at('{')) this.die(`expected \`{\`, found ${this.show()}`, 'The part after the condition goes in { }.'); const t = this.block(); let e = null; if (this.eat('else')) { if (this.at('if')) e = this.prim(); else { if (!this.at('{')) this.die(`expected \`{\`, found ${this.show()}`); e = this.block(); } } this.nos = s; return this.N('if', { c: cnd, t, e }, line); }
      if (this.at('let')) { this.i++; const p = this.pat(); this.need('='); const s = this.nos; this.nos = true; const e = this.bin(3); this.nos = s; return this.N('let', { p, e }, line); }
      if (this.eat('match')) { const e = this.cond(), s = this.nos; this.nos = false; this.need('{'); const arms = []; while (!this.eat('}')) { this.attrs(); const l = this.c.line, p = this.pat(), g = this.eat('if') ? this.expr() : null; this.need('=>'); const b = this.expr(false, true); arms.push({ p, g, b, line: l }); if (!this.eat(',') && !this.at('}') && b.k !== 'blk' && !BLOCKY.has(b.k)) this.die(`expected one of \`,\`, \`.\`, \`?\`, \`}\`, or an operator, found ${this.show()}`, 'The arms of match have a comma between them.', this.c.line !== this.t[this.i - 1].line ? this.t[this.i - 1].line : undefined); } this.nos = s; return this.N('match', { e, arms }, line); }
      if (this.eat('loop')) return this.N('loop', { b: this.body() }, line); if (this.eat('while')) { const e = this.cond(); return this.N('while', { c: e, b: this.body() }, line); } if (this.eat('for')) { const p = this.pat(); this.need('in'); const e = this.cond(); return this.N('for', { p, e, b: this.body() }, line); }
      if (this.eat('return')) return this.N('ret', { e: this.starts() ? this.assign() : null }, line); if (this.eat('break')) { const l = this.c.k === 'life' ? this.t[this.i++].v : null; return this.N('brk', { label: l, e: this.starts() ? this.assign() : null }, line); } if (this.eat('continue')) return this.N('cnt', { label: this.c.k === 'life' ? this.t[this.i++].v : null }, line);
      if (this.at('move') || this.at('|') || this.at('||')) { const mv = this.eat('move'); let ps = []; if (!this.eat('||')) { this.need('|'); while (!this.at('|')) { const p = this.pat1(); ps.push({ p, t: this.eat(':') ? this.type() : null }); if (!this.eat(',')) break; } this.need('|'); } const r = this.eat('->') ? this.type() : null; const b = r ? this.block() : this.expr(this.nos); return this.N('clos', { mv, ps, r, b }, line); }
      if (this.at('<')) { const t = this.type(); return this.N('path', { segs: [{ q: t.s, tr: t.tr, n: '<>', g: [] }, { n: t.n, g: [], ls: [], as: {} }] }, line); }
      if (c.k === 'id' && this.peek().v === '!' && this.peek().k === 'p' && this.peek(2).k === 'p' && '([{'.includes(this.peek(2).v)) return this.mac(line);
      if (c.k === 'id' || ['self', 'Self', 'crate', 'super'].includes(c.v)) { const e = this.path(line); if (this.at('{') && !this.nos && (/^[A-Z]/.test(e.segs.at(-1).n))) { this.i++; const s = this.nos; this.nos = false; let base = null; const fs = this.list('}', () => { if (this.eat('..')) { base = this.expr(); return null; } const l = this.c.line, n = this.c.k === 'num' ? this.t[this.i++].v : this.id(); return { n, line: l, e: this.eat(':') ? this.expr() : this.N('path', { segs: [{ n, g: [], ls: [], as: {} }] }, l) }; }).filter(Boolean); this.nos = s; return this.N('struct', { p: e, fs, base }, line); } return e; }
      this.die(`expected expression, found ${this.show()}`, this.at('else') ? 'else belongs right behind the } of an if.' : '');
    }
    body() { const s = this.nos; this.nos = false; const b = this.block(); this.nos = s; return b; }
    mac(line) {
      const n = this.id(); this.i++; const br = this.t[this.i++].v, end = { '(': ')', '[': ']', '{': '}' }[br], s = this.nos; this.nos = false; let x = {};
      if (n === 'matches') { const e = this.expr(); this.need(','); const p = this.pat(), g = this.eat('if') ? this.expr() : null; this.eat(','); this.need(end); x = { e, p, g }; }
      else if (n === 'vec' && !this.at(end)) { const a = this.expr(); if (this.eat(';')) { const c = this.expr(); this.need(end); x = { rep: [a, c] }; } else { this.eat(','); x = { a: [a, ...this.list(end, () => this.expr())] }; } }
      else x = { a: this.list(end, () => { if (this.c.k === 'id' && this.peek().v === '=' && this.peek().k === 'p') { const nm = this.id(); this.i++; const e = this.expr(); return { name: nm, e }; } return this.expr(); }) };
      this.nos = s; return this.N('mac', { n, br, ...x }, line);
    }
  }
  Object.assign(RUST, { RustError, Parser, INTS, parse: s => new Parser(s).file() });
})();
