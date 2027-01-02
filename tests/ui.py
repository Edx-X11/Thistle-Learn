"""Uses Thistle Learn in a real browser the way a person would. python3 tests/ui.py [folder for pictures]"""
import asyncio, functools, http.server, io, json, os, sys, threading, zipfile
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); SHOTS = sys.argv[1] if len(sys.argv) > 1 else None; bad = 0
def ok(name, good, more=''):
    global bad; print('ok  ' if good else 'BAD ', name, '' if good else more); bad += not good
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def packed(**files):
    b = io.BytesIO(); z = zipfile.ZipFile(b, 'w', zipfile.ZIP_DEFLATED); [z.writestr(k, v) for k, v in files.items()]; z.close(); return b.getvalue()
W = '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Meine Mutter heißt </w:t></w:r><w:del><w:r><w:delText>falsch</w:delText></w:r></w:del><w:r><w:t>Anna &lt;3.</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Zelle</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:body></w:document>'
O = '<office:document-content xmlns:office="o" xmlns:text="t"><office:body><office:text><text:h>Titel</text:h><text:p>Zwei<text:s text:c="2"/>Hunde<office:annotation><text:p>no</text:p></office:annotation></text:p></office:text></office:body></office:document-content>'
Q = json.dumps({'format': 'edx-quill', 'version': 1, 'body': [{'type': 'paragraph', 'runs': [{'text': 'Ich bin '}, {'text': 'hier', 'marks': ['bold']}]}, {'type': 'pageBreak'}, {'type': 'paragraph', 'runs': [{'text': 'Ende'}]}]})
FILES = [('a.docx', packed(**{'word/document.xml': W}), 'Meine Mutter heißt Anna <3.\nZelle'), ('b.odt', packed(**{'content.xml': O}), 'Titel\nZwei  Hunde'), ('c.quill.json', Q.encode(), 'Ich bin hier\nEnde'), ('d.html', b'<!doctype html><title>x</title><p>Eins</p><script>1</script><p>Zwei</p>', 'Eins\nZwei'), ('e.txt', '\ufeffGrüße'.encode(), 'Grüße'), ('f.rbicrate', packed(**{'rbi-crate.json': '{}', 'files/Brief.txt': 'Aus der Kiste'}), 'Aus der Kiste')]
RIGHT = "() => { const p = Object.values(Store.s.pages).find(p => p.st === 'draft' && p.u === location.hash.slice(1)); return p.it.map(it => it.k === 'write' ? 'Hallo, ich bin Sam und das ist mein Text.' : it.k === 'code' ? it.m : it.k === 'mc' ? String(it.a) : it.a[0]); }"
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=os.path.join(ROOT, 'web'))); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}/index.html'
    async with async_playwright() as p:
        b = await p.chromium.launch(); c = await b.new_context(viewport={'width': 390, 'height': 844}, color_scheme='dark', accept_downloads=True); g = await c.new_page(); errs = []
        g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); g.set_default_timeout(8000)
        async def go(h): await g.goto(U + h); await g.wait_for_timeout(40)
        async def wide(where): w = await g.evaluate('document.documentElement.scrollWidth'); w > 390 and ok(where + ' fits a phone', False, w)
        async def page(u): await go('#' + u); await g.click('.tabs [data-x=book]'); await g.click('[data-a=open-page]'); await g.wait_for_selector('.paper')
        async def fill(answers):
            for i, a in enumerate(answers):
                if await g.locator(f'input[type=radio][data-p="{i}"]').count(): a == '' or await g.check(f'input[data-p="{i}"][value="{a}"]')
                else: await g.fill(f'[data-p="{i}"]', a)
        async def hand(): await g.click('[data-a=hand]'); await g.wait_for_selector('.mark', timeout=15000); return await g.inner_text('.mark .big')
        await go(''); units = await g.evaluate('BOOKS.flatMap(b => b.units.map(u => u.id))'); wrong = []
        for u in units:
            for t in ('words', 'grammar', 'text', 'practice'):
                await go('#' + u); x = g.locator(f'.tabs [data-x={t}]')
                if await x.count(): await x.click(); await wide(f'{u} {t}')
            await page(u); await wide(u + ' page')
            await fill(await g.evaluate(RIGHT)); s = await hand(); await wide(u + ' compared')
            if s != '100%': wrong.append((u, s))
        ok(f'{len(units)} workbook pages, done right, all get 100%', not wrong, wrong); ok('every chapter is done', await g.evaluate('Object.values(Store.s.done).filter(d => d.p >= 80).length') == len(units))
        await go('#folder'); ok('the folder holds the pages of this book', await g.locator('.task').count() in (40, 35, 18))
        # a page with mistakes, put right
        c2 = await b.new_context(viewport={'width': 390, 'height': 844}, color_scheme='light'); g0, g = g, await c2.new_page(); g.on('pageerror', lambda e: errs.append(str(e))); g.set_default_timeout(8000)
        await page('a1-4'); a = await g.evaluate(RIGHT); bads = list(a); bads[0] = 'das falsche Wort'; bads[7] = 'xxx'; bads[-1] = ''
        ok('no answers in sight before handing in', 'One good answer' not in await g.content()); await fill(bads); await g.reload(); await g.click('.tabs [data-x=book]'); await g.click('[data-a=open-page]'); ok('a half-done page is still there after closing', await g.input_value('[data-p="0"]') == 'das falsche Wort')
        await g.click('[data-a=hand]'); ok('it asks before taking a page with gaps', await g.locator('[data-a=unsure]').count() == 1); s = await hand(); ok('two mistakes of 20', s == '90%', s)
        await g.fill('[data-f="0"]', 'nope'); await g.click('#c0 [data-a=fix]'); ok('a wrong correction is turned down', 'Not yet' in await g.inner_text('#c0')); await g.fill('[data-f="0"]', a[0]); await g.keyboard.press('Enter'); await g.wait_for_timeout(50); ok('a right one is taken', 'Put right' in await g.inner_text('#c0'))
        await g.click('#c7 [data-a=fix]'); await g.fill('[data-f="7"]', a[7]); await g.click('#c7 [data-a=fix]'); ok('everything put right', 'put everything right' in await g.inner_text('.mark'))
        if SHOTS: os.makedirs(SHOTS, exist_ok=True); await g.screenshot(path=SHOTS + '/compare.png')
        async with g.expect_download() as d: await g.click('[data-a=keep]')
        doc = open(await (await d.value).path(), encoding='utf8').read(); ok('the page saves as a document', 'Meine Familie' in doc and 'das falsche Wort' in doc)
        await page('a1-5'); ok('what was missed comes back in another chapter', 'From earlier chapters' in await g.inner_text('.paper')); w = await g.evaluate("Object.values(Store.s.pages).find(p => p.st === 'draft').it.findIndex(i => i.k === 'write')")
        for n, data, want in FILES:
            async with g.expect_file_chooser() as f: await g.click('[data-a=upload]')
            await (await f.value).set_files({'name': n, 'mimeType': 'application/octet-stream', 'buffer': data}); await g.wait_for_timeout(150); got = await g.input_value(f'#w{w}'); ok('reads ' + n, got == want, repr(got))
        for n, data in (('old.doc', b'\xd0\xcf\x11\xe0rest'), ('broken.docx', b'PK\x03\x04nope'), ('x.pdf', b'%PDF-1.7')):
            async with g.expect_file_chooser() as f: await g.click('[data-a=upload]')
            await (await f.value).set_files({'name': n, 'mimeType': 'application/octet-stream', 'buffer': data}); await g.wait_for_timeout(150); ok('says so about ' + n, "can't be read" in await g.inner_text('.paper') and await g.input_value(f'#w{w}') == FILES[-1][2])
        # scripts
        await go2(g, U, '#rs-1'); await g.fill('#ex', 'while true { }'); await g.click('[data-a=run]'); await g.wait_for_selector('text=Stopped after 4 seconds', timeout=9000); ok('a loop that never ends is stopped', True)
        await g.fill('#ex', 'print("<img src=x onerror=alert(1)>")\nprint(nope)'); await g.click('[data-a=run]'); await g.wait_for_timeout(400); ok('output is only ever text, and errors say where', await g.locator('.outbox img').count() == 0 and 'line 2' in await g.inner_text('.outbox'), await g.inner_text('.outbox'))
        await page('rs-1'); a = await g.evaluate(RIGHT); a[-1] = 'print("Total: 15")'; await fill(a); s = await hand(); ok('printing the right thing the wrong way doesn\'t count', s != '100%' and 'not made the way' in await g.inner_text('.paper'), s); await g.click('[data-a=own]'); ok('but a person can overrule it', await g.inner_text('.mark .big') == '100%')
        await go2(g, U, '#py-1'); await g.fill('#ex', 'while True: pass'); await g.click('[data-a=run]'); await g.wait_for_selector('text=Stopped after 4 seconds', timeout=9000); ok('in Python too', True)
        await g.fill('#ex', 'print(1)\nprnt(2)'); await g.click('[data-a=run]'); await g.wait_for_timeout(300); ok('a Python error says what and where', "NameError: name 'prnt' is not defined (line 2)" in await g.inner_text('.outbox'), await g.inner_text('.outbox'))
        await go2(g, U, '#jv-1'); await g.fill('#ex', 'public class Main {\n  public static void main(String[] a) {\n    while (true) { }\n  }\n}'); await g.click('[data-a=run]'); await g.wait_for_selector('text=Stopped after 4 seconds', timeout=12000); ok('and in Java', True)
        await g.fill('#ex', 'public class Main {\n  public static void main(String[] a) {\n    int x = "hi"\n  }\n}'); await g.click('[data-a=run]'); await g.wait_for_timeout(300); ok('Java finds a missing semicolon', "';' expected (line 3)" in await g.inner_text('.outbox'), await g.inner_text('.outbox'))
        for h in ('#rs-3', '#py-5', '#jv-11'): await go2(g, U, h); await g.fill('#ex', 'if x < 3 && "<b>":\n\t7 # //'); r = await g.evaluate("(()=>{const t=document.querySelector('#ex'),q=t.previousElementSibling,a=getComputedStyle(t),b=getComputedStyle(q);return [q.textContent===t.value+'\\n',q.querySelectorAll('i').length>2,['fontSize','fontFamily','lineHeight','paddingLeft','paddingTop','tabSize'].every(k=>a[k]===b[k])]})()"); ok('colours sit behind the script ' + h, all(r), str(r))
        await g.fill('#ex', 'public class Main {\n  public static void main(String[] a) {\n    int x = "hi";\n  }\n}'); await g.click('[data-a=run]'); await g.wait_for_timeout(300); ok('and the wrong type', "String cannot be converted to int (line 3)" in await g.inner_text('.outbox'), await g.inner_text('.outbox'))
        # the English book: its own numbers, prices and clock, and short forms count as long ones
        ok('short forms, and what stays wrong', await g.evaluate("[[\"don't go\",'do not go',1],['I am here',\"I'm here\",1],[\"it's\",'its',0],[\"dogs'\",\"dog's\",0],[';',',',0],[';',';',1],[\"she can't\",'she cannot',1]].filter(([a,b,w])=>Work.same({k:'in',a:[a]},b)!=w).length") == 0)
        await go2(g, U, '#e-a0-2'); await g.click('.tabs [data-x=practice]'); await g.click('[data-a=tr][data-x="num:20"]'); ok('a trainer in English', not __import__('re').search('zwei|drei|zehn|German', await g.inner_text('main')), await g.inner_text('main')); await g.click('[data-a=quit]')
        # words, warm-ups, writing, library
        await go2(g, U, '#review'); await g.fill('#ownw', '# a note\nclosure\ta function that remembers\nfoo = bar\nbroken'); await g.click('[data-a=ownadd]'); ok('own words go in', '2 added' in await g.inner_text('main'))
        async with g.expect_download() as d: await g.click('[data-a=anki]')
        t = open(await (await d.value).path(), encoding='utf8').read(); ok('and out again for Anki', t.startswith('#separator:tab') and 'foo\tbar' in t)
        await g.click('[data-a=rstart]'); await g.click('#show'); await g.click('[data-a=gr][data-x="2"]'); ok('a card is put away', await g.locator('#show').count() == 1)
        await go2(g, U, '#a0-7'); await g.click('.tabs [data-x=practice]'); await g.click('[data-a=prac]'); n = 0
        while await g.locator('.ex .bar').count() and n < 60:
            n += 1
            if await g.locator('[data-a=pick]').count(): await g.locator('[data-a=pick]').first.click()
            elif await g.locator('[data-a=tile]').count(): await g.locator('[data-a=tile]').first.click(); await g.click('[data-a=check]')
            else: await g.fill('#ans', 'x'); await g.keyboard.press('Enter')
            await g.click('[data-a=next]')
        ok('a warm-up runs to its end', await g.locator('[data-a=tobook]').count() == 1, n)
        await go2(g, U, '#write'); await g.click('[data-x=w10]'); ok('no model answer before you have written', await g.locator('[data-a=reveal]').is_disabled()); await g.fill('#tx-w10', 'Ich finde, dass Handys in der Schule nicht stören, wenn sie aus sind.'); await g.click('[data-a=reveal]'); ok('then both texts side by side', await g.locator('.side').count() == 1)
        await go2(g, U, '#library'); await g.click('[data-a=libl][data-x=A0]'); await g.click('[data-a=libk][data-x=Grammar]'); await g.fill('#libq', 'duo'); await g.wait_for_timeout(50); ok('the library filters', await g.locator('.lib li').count() == 1 and await g.evaluate("document.activeElement.id") == 'libq')
        # progress moves to another device, and two devices merge
        code = await g.evaluate('Store.code()'); c3 = await b.new_context(viewport={'width': 1200, 'height': 860}, color_scheme='dark'); h = await c3.new_page(); h.on('pageerror', lambda e: errs.append(str(e))); await h.goto(U + '#plan'); await h.fill('#imp', code); await h.click('[data-a=imp]'); ok('progress moves over', await h.evaluate('Object.keys(Store.s.pages).length') == await g.evaluate('Object.keys(Store.s.pages).length')); await h.fill('#imp', 'rubbish'); await h.click('[data-a=imp]'); ok('a broken code changes nothing', 'not complete' in await h.inner_text('main') and await h.evaluate('Object.keys(Store.s.pages).length') > 0)
        old = {'e': 0, 'done': {'a1-1': {'p': 95, 'd': '2027-01-01'}}, 'cards': {'hallo': [2, 20000, 5]}, 'days': {}, 'words': {}, 'texts': {'a1-1': {'text': 'Alt', 't': 1}}, 'pace': 60}
        c4 = await b.new_context(); await c4.add_init_script(f"localStorage.getItem('edx-deutsch')||localStorage.setItem('edx-deutsch', {json.dumps(json.dumps(old))})"); k = await c4.new_page(); k.on('pageerror', lambda e: errs.append(str(e))); await k.goto(U + '#a1-1'); await k.click('.tabs [data-x=book]'); await k.click('[data-a=open-page]'); await k.wait_for_selector('.paper'); ok('what was saved in EDX Deutsch is still here', await k.evaluate("Store.s.done['a1-1'].p") == 95 and 'Alt' in await k.evaluate("[...document.querySelectorAll('.paper textarea')].map(t => t.value).join()"))
        if SHOTS:
            await g.goto(U); await g.wait_for_timeout(200); await h.goto(U + '#plan'); await h.click('[data-a=rs1]'); await h.click('[data-a=rs2]')
            for n, u in (('home', '#lessons'), ('library', '#library')): await h.goto(U + u); await h.wait_for_timeout(250); await h.screenshot(path=f'{SHOTS}/{n}.png')
            await h.goto(U + '#rs-5'); await h.click('[data-a=run]'); await h.wait_for_timeout(300); await h.evaluate("document.querySelector('.two').scrollIntoView()"); await h.screenshot(path=SHOTS + '/rbiscript.png')
            await h.goto(U + '#a2-3'); await h.click('.tabs [data-x=book]'); await h.click('[data-a=open-page]'); await h.wait_for_selector('.paper'); a = await h.evaluate(RIGHT); a[1] = 'der Koffern'; a[8] = 'hat'; a[-1] = 'Letztes Jahr bin ich nach Hamburg gefahren. Ich bin im Zug eingeschlafen und erst in Kiel aufgewacht! Dort habe ich eine Stunde gewartet. Am Ende war es trotzdem ein schöner Tag.'; g1, g = g, h; await fill(a); await h.screenshot(path=SHOTS + '/page.png'); await hand(); await h.evaluate("document.querySelector('.paper section').scrollIntoView()"); await h.screenshot(path=SHOTS + '/workbook.png'); await h.evaluate("document.querySelector('li.write').scrollIntoView()"); await h.screenshot(path=SHOTS + '/writing.png'); g = g1
        ok('nothing went wrong on the page', not errs, errs[:5]); await b.close()
async def go2(g, U, h): await g.goto(U + h); await g.wait_for_timeout(60)
asyncio.run(main()); print(f'{bad} problems'); sys.exit(1 if bad else 0)
