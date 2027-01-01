// Uses the app from the inside, on a real emulator or simulator, and writes down how it went. Only in test builds.
'use strict';
if (location.search === '?try') addEventListener('load', async () => {
  const out = [], ok = (n, x, more = '') => out.push(`${x ? 'ok ' : 'NOT'} ${n} ${x ? '' : more}`), wait = ms => new Promise(r => setTimeout(r, ms)), on = s => document.querySelector(s), errors = []; addEventListener('error', e => errors.push(e.message));
  try {
    await wait(1500); ok('the bridge is there', !!Phone); await document.fonts.ready; ok('its own letters', document.fonts.check('16px Source')); const light = c => { const [r, g, b] = getComputedStyle(document.body)[c].match(/[\d.]+/g).map(Number); return r + g + b; }; ok('text stands out from the page', getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)' && Math.abs(light('backgroundColor') - light('color')) > 300, getComputedStyle(document.body).backgroundColor); ok('the front page', /Das Alphabet/.test(document.body.textContent));
    const right = p => { p.it.forEach((it, i) => { p.ans[i] = it.k === 'write' ? 'Ich bin hier.' : it.k === 'code' ? it.m : it.k === 'mc' ? String(it.a) : it.a[0]; }); };
    for (const u of ['a0-2', 'rs-7', 'py-14']) { location.hash = u; await wait(300); on('.tabs [data-x=book]').click(); await wait(100); on('[data-a=open-page]').click(); await wait(1500); const p = Object.values(Store.s.pages).find(p => p.u === u && p.st === 'draft'); right(p); on('[data-a=hand]').click(); await wait(2500); ok('a page of ' + u, on('.mark .big')?.textContent === '100%', on('.mark .big')?.textContent); }
    ok('nothing wider than the screen', document.documentElement.scrollWidth <= innerWidth, `${document.documentElement.scrollWidth} in ${innerWidth}`);
    Store.flush(); await wait(600); const r = await Phone.call('get'); ok('progress is in the app\'s own file', JSON.parse(r.text || '{}').done?.['rs-7']?.p === 100);
    const v = await Phone.call('voice'); let said = 'no German voice here'; if (v.ready) { try { await Phone.call('speak', { rate: 1, lines: [{ text: 'Guten Tag!', who: 0 }, { text: 'Hallo!', who: 1 }] }); said = 'it spoke'; } catch (e) { said = 'NOT: ' + e.message; } } else { let no = false; try { await Phone.call('speak', { rate: 1, lines: [{ text: 'Hallo', who: 0 }] }); } catch { no = true; } ok('it says so when there is no voice', no); } out.push('voice: ' + said);
    await Phone.call('copy', { text: 'Grüße' }); ok('copying', true); let odd = false; try { await Phone.call('nonsense'); } catch { odd = true; } ok('unknown requests are turned down', odd);
    location.hash = 'plan'; await wait(300); ok('the reminder is on offer', !!on('[data-a=remind]')); ok('back goes one step', learnBack() === true); await wait(200); ok('and leaves from the front page', learnBack() === false); ok('no errors', !errors.length, errors.join('; '));
  } catch (e) { out.push('NOT finished: ' + e.message + ' ' + e.stack); }
  await Phone.call('result', { text: out.join('\n') + '\n' });
});
