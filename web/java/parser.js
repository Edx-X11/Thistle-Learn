// Reads Java into a tree, for the small Java next door. Mistakes are worded the way javac words them.
'use strict';
const JavaParser = (() => {
  class CompileError extends Error { constructor(m, line, hint) { super(m); this.kind = 'Doesn\'t compile'; this.line = line; if (hint) this.hint = hint; } }
  const KW = new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null'.split(' '));
  const PRIM = new Set(['int', 'long', 'double', 'float', 'boolean', 'char', 'byte', 'short']), MODS = new Set('public private protected static final abstract native synchronized transient volatile strictfp default sealed non-sealed'.split(' '));
  const OPS = ['<<=', '...', '->', '::', '++', '--', '&&', '||', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<'];

  function lex(s) {
    const T = []; let i = 0, line = 1; const n = s.length, no = (m, h) => { throw new CompileError(m, line, h); }, esc = () => { const c = s[i++]; if (c === 'u') { while (s[i] === 'u') i++; const h = s.slice(i, i + 4); if (!/^[\da-f]{4}$/i.test(h)) no('illegal unicode escape'); i += 4; return String.fromCharCode(parseInt(h, 16)); } const m = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', s: ' ', '"': '"', "'": "'", '\\': '\\' }[c]; if (m) return m; if (/[0-7]/.test(c)) { let o = c; while (o.length < (c < '4' ? 3 : 2) && /[0-7]/.test(s[i])) o += s[i++]; return String.fromCharCode(parseInt(o, 8)); } no('illegal escape character', 'A backslash in text has to be written twice: \\\\'); };
    while (i < n) {
      const c = s[i]; if (c === '\n') { line++; i++; continue; } if (/\s/.test(c)) { i++; continue; }
      if (s.startsWith('//', i)) { while (i < n && s[i] !== '\n') i++; continue; } if (s.startsWith('/*', i)) { const e = s.indexOf('*/', i + 2); if (e < 0) no('unclosed comment'); line += s.slice(i, e).split('\n').length - 1; i = e + 2; continue; }
      const t = { line, at: i };
      if (/[\p{L}_$]/u.test(c)) { let j = i; while (j < n && /[\p{L}\p{N}_$]/u.test(s[j])) j++; t.v = s.slice(i, j); i = j; if (t.v === 'non' && s.startsWith('-sealed', i)) { t.v = 'non-sealed'; i += 7; } t.t = KW.has(t.v) ? 'kw' : 'id'; }
      else if (/\d/.test(c) || (c === '.' && /\d/.test(s[i + 1] || ''))) {
        const m = /^(0[xX][\da-fA-F_]+|0[bB][01_]+)([lL]?)|^(\d[\d_]*)?(\.[\d_]*)?([eE][+-]?\d+)?([lLfFdD]?)/.exec(s.slice(i, i + 80)); let raw = m[0]; i += raw.length; if (/[\p{L}\d]/u.test(s[i] || '')) no("';' expected"); t.t = 'num'; raw = raw.replace(/_/g, '');
        if (m[1]) { const v = BigInt(raw.replace(/[lL]$/, '')); t.k = m[2] ? 'long' : 'int'; if (v >= (m[2] ? 1n << 64n : 1n << 32n)) no('integer number too large'); t.v = m[2] ? BigInt.asIntN(64, v) : Number(BigInt.asIntN(32, v)); }
        else if (m[4] !== undefined || m[5] || /[fFdD]$/.test(raw)) { t.k = /[fF]$/.test(raw) ? 'float' : 'double'; t.v = parseFloat(raw); }
        else { const long = /[lL]$/.test(raw); raw = raw.replace(/[lL]$/, ''); t.k = long ? 'long' : 'int'; const v = BigInt(/^0[0-7]+$/.test(raw) ? '0o' + raw.slice(1) : raw); if (v > (long ? 1n << 63n : 2147483648n)) no('integer number too large', long ? '' : 'For big numbers use long, and put an L at the end: 3000000000L'); t.v = long ? v : Number(v); }
      } else if (s.startsWith('"""', i)) {
        const at = line; i += 3; while (s[i] === ' ' || s[i] === '\t') i++; if (s[i] !== '\n') no('illegal text block open delimiter sequence, missing line terminator'); i++; line++; let raw = ''; while (i < n && !s.startsWith('"""', i)) { if (s[i] === '\\') raw += s[i++]; if (s[i] === '\n') line++; raw += s[i++]; } if (i >= n) { line = at; no('unclosed text block'); } i += 3;
        const ls = raw.split('\n'), last = ls.length - 1, ind = Math.min(...ls.filter((l, k) => l.trim() || k === last).map(l => /^[ \t]*/.exec(l)[0].length)); const body = ls.map((l, k) => k === last ? l.slice(ind) : l.slice(ind).replace(/[ \t]+$/, '')).join('\n'), sv = [s, i]; s = body; i = 0; let o = ''; while (i < s.length) { if (s[i] === '\\') { i++; if (s[i] === '\n') { i++; continue; } o += esc(); } else o += s[i++]; } [s, i] = sv; t.t = 'str'; t.v = o;
      } else if (c === '"') { i++; let o = ''; while (s[i] !== '"') { if (i >= n || s[i] === '\n') no('unclosed string literal', 'Text starts and ends with " on the same line.'); if (s[i] === '\\') { i++; o += esc(); } else o += s[i++]; } i++; t.t = 'str'; t.v = o; }
      else if (c === "'") { i++; if (s[i] === "'") no('empty character literal'); let o; if (s[i] === '\\') { i++; o = esc(); } else o = s[i++]; if (s[i] !== "'") no('unclosed character literal', 'Single quotes hold one letter. Text goes in double quotes.'); i++; t.t = 'char'; t.v = o; }
      else { const o = OPS.find(o => s.startsWith(o, i)) || ('+-*/%=<>!~?:;,.(){}[]&|^@'.includes(c) ? c : no(`illegal character: '${c}'`, /[“”„]/.test(c) ? 'These are curly quotes. Java wants straight ones: "' : '')); t.t = 'op'; t.v = o; i += o.length; }
      t.end = i; t.last = line; T.push(t);
    }
    T.push({ t: 'eof', v: 'end of file', line, last: line, at: n }); return T;
  }

  function parse(src) {
    const T = lex(src); let p = 0; const cur = () => T[p], is = (v, k = 0) => { const t = T[Math.min(p + k, T.length - 1)]; return t.v === v && t.t !== 'str' && t.t !== 'char'; }, no = (m, t = cur(), h) => { throw new CompileError(m, t.line, h); };
    const next = () => T[p++], eat = v => is(v) ? T[p++] : null, want = v => { if (is(v)) return T[p++]; const q = T[p - 1] || cur(); throw new CompileError(cur().t === 'eof' ? 'reached end of file while parsing' : `'${v}' expected`, cur().t === 'eof' ? cur().line : q.last, cur().t === 'eof' ? 'A closing } is missing somewhere.' : v === ';' ? 'Every instruction ends with a semicolon.' : ''); };
    const id = () => cur().t === 'id' ? next().v : no('<identifier> expected', cur(), cur().t === 'kw' ? `“${cur().v}” is a word of Java itself, so it can't be a name.` : ''), N = (k, line, o) => ({ k, line, ...o });
    const tryIt = f => { const q = p; try { const r = f(); if (r) return r; } catch (e) { if (!(e instanceof CompileError)) throw e; } p = q; return null; };
    // >> and >>> close two or three type lists at once
    function closeAngle() { const t = cur(); if (t.v === '>') { p++; return; } if (t.t === 'op' && (t.v === '>=' || t.v === '>>=' || t.v === '>>>')) { T[p] = { ...t, v: t.v.slice(1), at: t.at + 1 }; return; } no("'>' expected"); }
    function typeArgs() { const a = []; want('<'); if (is('>')) { p++; return a; } do { notes(); if (eat('?')) { if (is('extends') || is('super')) { p++; a.push(type()); } else a.push({ n: 'Object', a: [], d: 0 }); } else a.push(type()); } while (eat(',')); closeAngle(); return a; }
    function notes() { while (is('@') && !is('interface', 1)) { p++; id(); while (eat('.')) id(); if (is('(')) { let d = 0; do { if (is('(')) d++; if (is(')')) d--; next(); } while (d && cur().t !== 'eof'); } } }
    function type(noDims) { const t = cur(); let n, a = []; if (t.t === 'kw' && (PRIM.has(t.v) || t.v === 'void')) { n = next().v; } else { n = id(); if (is('<')) a = typeArgs(); while (is('.') && T[p + 1].t === 'id') { p++; n = id(); a = is('<') ? typeArgs() : []; } } let d = 0; if (!noDims) while (is('[') && is(']', 1)) { p += 2; d++; } return { n, a, d, line: t.line }; }
    const dims = t => { let d = t.d; while (is('[') && is(']', 1)) { p += 2; d++; } return d === t.d ? t : { ...t, d }; };
    function typeParams() { const r = []; if (eat('<')) { do { const n = id(); let b = null; if (eat('extends')) { b = type(); while (eat('&')) type(); } r.push({ n, b }); } while (eat(',')); closeAngle(); } return r; }
    function mods() { const m = { line: cur().line }; for (;;) { notes(); const v = cur().v; if (cur().t === 'str') break; if (MODS.has(v) && !(v === 'default' && (is(':', 1) || is('->', 1))) && !(v === 'sealed' && T[p + 1].t !== 'kw' && T[p + 1].t !== 'id')) { m[v] = true; p++; } else break; } return m; }

    // -------------------------------------------------------------------------------------------- classes
    const isClass = () => is('class') || is('interface') || is('enum') || (is('@') && is('interface', 1)) || (is('record') && T[p + 1].t === 'id' && (is('(', 2) || is('<', 2)));
    function classDecl(m) {
      const line = cur().line, kind = eat('@') ? next().v : next().v, c = N('class', line, { kind, mods: m, name: id(), tp: [], ext: null, impl: [], body: [] }); c.tp = typeParams(); if (kind === 'record') c.comps = params();
      if (eat('extends')) { if (kind === 'interface') do c.impl.push(type()); while (eat(',')); else c.ext = type(); } if (eat('implements')) do c.impl.push(type()); while (eat(',')); if (cur().v === 'permits') { p++; do type(); while (eat(',')); }
      want('{'); if (kind === 'enum') { c.consts = []; while (!is(';') && !is('}')) { notes(); const k = N('const', cur().line, { name: id(), args: is('(') ? args() : [] }); if (is('{')) k.body = body({ name: '' , kind: 'class' }); c.consts.push(k); if (!eat(',')) break; } eat(';'); } members(c); return c;
    }
    function body(c) { want('{'); const o = { kind: 'class', mods: {}, body: [], name: c.name, tp: [], impl: [], ext: null }; members(o); return o.body; }
    function members(c) {
      while (!eat('}')) {
        if (cur().t === 'eof') want('}'); if (eat(';')) continue; const m = mods(), line = cur().line;
        if (is('{')) { c.body.push(N('init', line, { static: !!m.static, b: block() })); continue; } if (isClass()) { c.body.push(classDecl(m)); continue; }
        const tp = typeParams();
        if (cur().t === 'id' && cur().v === c.name && (is('(', 1) || (c.kind === 'record' && is('{', 1)))) { p++; const compact = is('{'); c.body.push(N('ctor', line, { mods: m, compact, ps: compact ? c.comps : params(), b: (throws_(), block()) })); continue; }
        if (cur().t === 'id' && is('(', 1)) no('invalid method declaration; return type required', cur(), 'Write the type of the result before the name, or void if there is none.');
        if (!(cur().t === 'id' || PRIM.has(cur().v) || cur().v === 'void')) no('illegal start of type', cur(), 'Is there a } too many above, or an instruction outside a method?');
        const t = type(); if (is('=') || is(';') || (is('.') || is('('))) no('<identifier> expected', cur(), 'Instructions have to be inside a method.'); const name = id();
        if (is('(')) { const ps = params(), rt = dims(t); throws_(); c.body.push(N('method', line, { mods: m, name, ps, rt, tp, b: is('{') ? block() : (want(';'), null) })); continue; }
        let n = name; for (;;) { const ft = dims(t); c.body.push(N('field', line, { mods: m, name: n, type: ft, init: eat('=') ? init(ft) : null })); if (!eat(',')) break; n = id(); } want(';');
      }
    }
    function throws_() { if (eat('throws')) do type(); while (eat(',')); }
    function params() { const r = []; want('('); if (!is(')')) do { mods(); const t = type(), va = !!eat('...'), n = id(); r.push({ type: va ? { ...dims(t), d: t.d + 1 } : dims(t), name: n, va }); } while (eat(',')); want(')'); return r; }
    const init = t => is('{') ? arrayInit(t) : expr(); function arrayInit(t) { const line = want('{').line, els = [], e = { ...t, d: t.d - 1 }; while (!is('}')) { els.push(init(e)); if (!eat(',')) break; } want('}'); return N('array', line, { type: e, els }); }

    // ----------------------------------------------------------------------------------------- statements
    function block() { const line = want('{').line, b = []; while (!is('}')) { if (cur().t === 'eof') want('}'); b.push(stmt()); } const end = next().line; return N('block', line, { b, end }); }
    const isDecl = () => { const q = p; let ok = false; try { const t = type(); ok = cur().t === 'id' && (is('=', 1) || is(';', 1) || is(',', 1) || is(':', 1) || is('[', 1)) || (cur().t === 'id' && t.n !== 'yield' && !is('instanceof')); } catch { ok = false; } p = q; return ok; };
    function decl(m) { const line = cur().line, t = type(), vs = []; do { const n = id(), vt = dims(t); vs.push({ name: n, type: vt, init: eat('=') ? init(vt) : null, line: T[p - 1].line }); } while (eat(',')); return N('local', line, { type: t, vs, final: !!m.final }); }
    const cond = () => { want('('); const e = expr(); want(')'); return e; };
    function stmt() {
      const t = cur(), line = t.line; if (is('{')) return block(); if (eat(';')) return N('empty', line);
      if (t.t === 'id' && is(':', 1) && !is('::', 1)) { p += 2; return N('label', line, { name: t.v, s: stmt() }); }
      if (t.t === 'kw') switch (t.v) {
        case 'if': { p++; const c = cond(), a = stmt(); return N('if', line, { c, a, b: eat('else') ? stmt() : null }); } case 'while': { p++; const c = cond(); return N('while', line, { c, s: stmt() }); } case 'do': { p++; const s = stmt(); want('while'); const c = cond(); want(';'); return N('do', line, { c, s }); }
        case 'for': { p++; want('('); let i = []; const q = p, m = mods(); if (!is(';')) { if (isDecl()) { const r = p, vt = type(), n = id(); if (eat(':')) { const e = expr(); want(')'); return N('each', line, { type: vt, name: n, e, s: stmt() }); } p = r; i = [decl(m)]; } else { p = q; do { const e = expr(); i.push(N('expr', line, { e })); } while (eat(',')); } } want(';'); const c = is(';') ? null : expr(); want(';'); const u = []; if (!is(')')) do u.push(expr()); while (eat(',')); want(')'); return N('for', line, { i, c, u, s: stmt() }); }
        case 'return': { p++; const e = is(';') ? null : expr(); want(';'); return N('return', line, { e }); } case 'break': case 'continue': { p++; const l = cur().t === 'id' ? next().v : null; want(';'); return N(t.v, line, { l }); } case 'throw': { p++; const e = expr(); want(';'); return N('throw', line, { e }); }
        case 'try': { p++; const rs = []; if (eat('(')) { while (!is(')')) { mods(); if (isDecl()) rs.push(decl({})); else rs.push(N('expr', line, { e: expr() })); if (!eat(';')) break; } want(')'); } const b = block(), cs = []; while (is('catch')) { const l = next().line; want('('); mods(); const ts = [type()]; while (eat('|')) ts.push(type()); const n = id(); want(')'); cs.push({ ts, name: n, b: block(), line: l }); } const f = eat('finally') ? block() : null; if (!cs.length && !f && !rs.length) no("'try' without 'catch', 'finally' or resource declarations", t); return N('try', line, { rs, b, cs, f }); }
        case 'switch': { const e = switch_(); if (is(';') || is('.')) break; return N('switch', line, { sw: e }); } case 'assert': { p++; expr(); if (eat(':')) expr(); want(';'); return N('empty', line); } case 'synchronized': { p++; cond(); return block(); } case 'else': no("illegal start of expression", t, 'This else has no if. Is there a ; or a } too many above it?'); case 'case': case 'default': no('orphaned ' + t.v, t); case 'catch': case 'finally': no(`'${t.v}' without 'try'`, t);
        case 'final': case 'abstract': case 'static': { const m = mods(); if (isClass()) return N('localclass', line, { c: classDecl(m) }); const d = decl(m); want(';'); return d; } case 'class': case 'interface': case 'enum': return N('localclass', line, { c: classDecl({}) }); case 'import': case 'package': no('illegal start of expression', t, 'Imports go at the very top.');
      }
      if (is('@')) notes(); if (isClass()) return N('localclass', line, { c: classDecl(mods()) }); if (cur().v === 'yield' && t.t === 'id' && !is('=', 1) && !is('.', 1) && !is('(', 1)) { p++; const e = expr(); want(';'); return N('yield', line, { e }); } if (cur().v === 'sealed') return N('localclass', line, { c: classDecl(mods()) });
      if ((t.t === 'id' || PRIM.has(t.v)) && isDecl()) { const d = decl({}); want(';'); return d; } const e = expr(); if (!['assign', 'pre', 'post', 'call', 'new', 'newinner', 'switch'].includes(e.k)) no('not a statement', t, e.k === 'name' || e.k === 'field' ? 'Did you forget the brackets ()?' : 'This works something out, but does nothing with it.'); want(';'); return N('expr', line, { e });
    }
    function switch_() {
      const line = want('switch').line, e = cond(), cases = []; want('{'); let arrow = null;
      while (!eat('}')) { if (cur().t === 'eof') want('}'); const l = cur().line, c = { line: l, pats: [], def: false, guard: null }; if (eat('default')) c.def = true; else { want('case'); do { if (is('null')) { p++; c.pats.push({ k: 'null' }); } else if (eat('default')) c.def = true; else { const pt = tryIt(() => { const x = pattern(); return x && (is('->') || is(':') || is(',') || cur().v === 'when') ? x : null; }); if (pt) c.pats.push(pt); else { label = true; try { c.pats.push({ k: 'val', e: ternary() }); } finally { label = false; } } } } while (eat(',')); if (cur().v === 'when') { p++; c.guard = expr(); } }
        if (eat('->')) { arrow = true; c.arrow = true; if (is('{')) c.b = block(); else if (is('throw')) c.b = stmt(); else { c.e = expr(); want(';'); } } else { if (!eat(':')) no(': or -> expected'); c.ss = []; while (!is('case') && !is('default') && !is('}')) { if (cur().t === 'eof') want('}'); c.ss.push(stmt()); } } cases.push(c); }
      return N('switch', line, { e, cases, arrow: !!arrow });
    }
    function pattern() { mods(); const line = cur().line, t = type(); if (eat('(')) { const subs = []; if (!is(')')) do subs.push(pattern()); while (eat(',')); want(')'); if (cur().t === 'id' && cur().v !== 'when') next(); return { k: 'rec', type: t, subs, line }; } if (cur().t === 'id' && cur().v !== 'when') return { k: 'type', type: t, name: id(), line }; return null; }

    // ---------------------------------------------------------------------------------------- expressions
    const ASSIGN = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=', '>>>=']), LEVEL = { '||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7, '>=': 7, instanceof: 7, '<<': 8, '>>': 8, '>>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10 };
    function expr() { const a = ternary(), t = cur(); const op = shiftOp(true); if (op || (t.t === 'op' && ASSIGN.has(t.v))) { const o = op || next().v; if (!['name', 'field', 'index'].includes(a.k)) no('unexpected type', t, 'The left side of = has to be a variable.'); return N('assign', t.line, { op: o, a, b: expr() }); } return a; }
    function ternary() { const c = binary(1); if (is('?')) { const line = next().line, a = lambdaOr(ternary); want(':'); return N('ternary', line, { c, a, b: lambdaOr(ternary) }); } return c; }
    const lambdaOr = f => f();
    // > > that stand together are a shift
    function shiftOp(assign) { if (!is('>')) return null; let s = '', k = 0; while (k < 3 && is('>', k) && (k === 0 || T[p + k].at === T[p + k - 1].end)) { s += '>'; k++; } if (is('>=', k) && T[p + k].at === T[p + k - 1].end && s.length >= 1) { if (!assign) return ''; p += k + 1; return s + '>='; } if (assign || s.length < 2) return null; p += k; return s; }
    function binary(min) {
      let a = unary();
      for (;;) { const t = cur(); let op = t.v, l = t.t === 'op' || t.v === 'instanceof' ? LEVEL[op] : 0; if (t.t === 'op' && (op === '>' || op === '>>' || op === '>>>')) { const q = p, s = op === '>' ? shiftOp(false) : (p++, op); if (s === '') return a; if (s) { if (8 < min) { p = q; return a; } a = N('bin', t.line, { op: s, a, b: binary(9) }); continue; } } if (!l || l < min) return a; p++;
        if (op === 'instanceof') { const pt = tryIt(pattern); a = N('instanceof', t.line, { a, p: pt || { k: 'type', type: type(), name: null } }); continue; } a = N('bin', t.line, { op, a, b: binary(l + 1) }); }
    }
    function unary() {
      const t = cur(); if (t.t === 'op') { if (t.v === '++' || t.v === '--') { p++; return N('pre', t.line, { op: t.v[0], a: unary() }); } if (t.v === '-' && T[p + 1].t === 'num' && !is('.', 2)) { p++; const m = T[p]; if (m.k === 'int' || m.k === 'long') { p++; return post(N('lit', t.line, { v: m.v === 2147483648 ? -2147483648 : -m.v, t: m.k })); } return N('un', t.line, { op: '-', a: unary() }); } if ('+-!~'.includes(t.v)) { p++; return N('un', t.line, { op: t.v, a: unary() }); } if (t.v === '(') { const c = tryIt(() => { p++; const ty = type(); while (eat('&')) type(); if (!eat(')')) return null; const n = cur(); if (PRIM.has(ty.n) && !ty.d) return { ty }; return n.t === 'id' || n.t === 'num' || n.t === 'str' || n.t === 'char' || (n.t === 'kw' && ['new', 'this', 'super', 'true', 'false', 'null', 'switch'].includes(n.v) || (n.t === 'kw' && PRIM.has(n.v))) || n.v === '(' || n.v === '!' || n.v === '~' ? { ty } : null; }); if (c) return N('cast', t.line, { type: c.ty, a: isLambda() ? lambda() : unary() }); } }
      if (t.t === 'eof') want(';'); return post(primary());
    }
    let label = false; // in `case A -> …` the arrow isn't a lambda's
    function isLambda() { if (label) return false; if (cur().t === 'id' && is('->', 1)) return true; if (!is('(')) return false; let d = 0, k = 0; do { const t = T[p + k]; if (!t || t.t === 'eof') return false; if (is('(', k)) d++; if (is(')', k)) d--; k++; } while (d); return is('->', k); }
    function lambda() { const line = cur().line; let ps = []; if (cur().t === 'id') ps = [{ name: id(), type: null }]; else { want('('); if (!is(')')) do { mods(); if (cur().t === 'id' && (is(',', 1) || is(')', 1))) ps.push({ name: id(), type: null }); else { const t = type(); ps.push({ type: t.n === 'var' ? null : t, name: id() }); } } while (eat(',')); want(')'); } want('->'); return N('lambda', line, is('{') ? { ps, b: block() } : { ps, e: expr() }); }
    function args() { const a = []; want('('); if (!is(')')) do a.push(expr()); while (eat(',')); if (!is(')')) { const q = T[p - 1]; no(cur().t === 'eof' ? 'reached end of file while parsing' : "')' or ',' expected", { line: q.last }); } p++; return a; }
    function primary() {
      const t = cur(), line = t.line; if (isLambda()) return lambda();
      if (t.t === 'num') { p++; if (t.v === 2147483648) no('integer number too large', t); return N('lit', line, { v: t.v, t: t.k }); } if (t.t === 'str') { p++; return N('lit', line, { v: t.v, t: 'String' }); } if (t.t === 'char') { p++; return N('lit', line, { v: t.v, t: 'char' }); }
      if (eat('(')) { const e = expr(); want(')'); return N('paren', line, { e }); }
      if (t.t === 'kw') switch (t.v) {
        case 'true': case 'false': p++; return N('lit', line, { v: t.v === 'true', t: 'boolean' }); case 'null': p++; return N('lit', line, { v: null, t: 'null' }); case 'this': p++; return is('(') ? N('call', line, { o: null, name: 'this', args: args(), ctor: 'this' }) : N('this', line);
        case 'super': { p++; if (is('(')) return N('call', line, { o: null, name: 'super', args: args(), ctor: 'super' }); if (eat('::')) return N('ref', line, { o: N('super', line), name: id() }); want('.'); if (is('<')) typeArgs(); const n = id(); return is('(') ? N('call', line, { o: N('super', line), name: n, args: args() }) : N('field', line, { o: N('this', line), name: n }); }
        case 'new': return creator(); case 'switch': return switch_();
        default: if (PRIM.has(t.v) || t.v === 'void') { const ty = type(); if (eat('::')) { want('new'); return N('ref', line, { type: ty, name: 'new' }); } if (eat('.')) { want('class'); return N('classlit', line, { type: ty }); } no("'.class' expected", t); }
      }
      if (t.t === 'id') { const r = tryIt(() => { const ty = type(); if ((ty.a.length || ty.d) && eat('::')) return N('ref', line, { type: ty, name: is('new') ? next().v : id() }); return null; }); if (r) return r; p++; if (is('(')) return N('call', line, { o: null, name: t.v, args: args() }); return N('name', line, { name: t.v }); }
      no(t.v === ')' || t.v === ';' || t.v === '}' ? 'illegal start of expression' : 'illegal start of expression', t);
    }
    function creator() {
      const line = want('new').line; notes(); const t = type(true); if (is('[')) { const ds = []; let d = 0; while (is('[')) { p++; if (is(']')) { p++; d++; } else { ds.push(expr()); want(']'); d++; } } const ty = { ...t, d }; if (is('{')) return arrayInit(ty); if (!ds.length) no('array dimension missing'); return N('newarray', line, { type: ty, ds }); }
      if (!is('(')) no("'(' or '[' expected"); const a = args(), n = N('new', line, { type: t, args: a }); if (is('{')) n.body = body({ name: '' }); return n;
    }
    function post(e) {
      for (;;) { const t = cur(); if (t.t !== 'op') return e; if (eat('.')) { if (is('new')) { const n = creator(); n.outer = e; e = n; continue; } if (is('class')) { p++; e = N('classlit', t.line, { type: { n: e.name, a: [], d: 0 } }); continue; } if (is('this')) { p++; e = N('outerthis', t.line, { name: e.name }); continue; } if (is('super')) { p++; want('.'); const n = id(); e = N('call', t.line, { o: N('super', t.line, { of: e.name }), name: n, args: args() }); continue; } if (is('<')) typeArgs(); const l = cur().line, n = id(); e = is('(') ? N('call', l, { o: e, name: n, args: args() }) : N('field', l, { o: e, name: n }); }
        else if (is('[')) { p++; const i = expr(); want(']'); e = N('index', t.line, { o: e, i }); } else if (t.v === '++' || t.v === '--') { p++; if (!['name', 'field', 'index'].includes(e.k)) no('unexpected type', t); e = N('post', t.line, { op: t.v[0], a: e }); } else if (eat('::')) e = N('ref', t.line, { o: e, name: is('new') ? next().v : id() }); else return e; }
    }
    // the whole file
    const cs = []; notes(); if (eat('package')) { while (!eat(';')) next(); } const imports = []; while (is('import')) { p++; const st = !!eat('static'); let n = id(); while (eat('.')) n += '.' + (eat('*') ? '*' : id()); want(';'); imports.push({ n, st }); }
    while (cur().t !== 'eof') { if (eat(';')) continue; const m = mods(); if (!isClass()) no('class, interface, enum, or record expected', cur(), cs.length ? 'Is there a } too many above?' : 'A program sits inside a class: public class Main { … }'); cs.push(classDecl(m)); } if (!cs.length) throw new CompileError('there is no class here', 1, 'A program sits inside a class: public class Main { … }'); return { classes: cs, imports };
  }
  return { parse, CompileError, PRIM };
})();
