"""The program for computers: it serves the app, and progress lands in a file and comes back. python3 tests/program.py"""
import asyncio, json, os, subprocess, sys, tempfile
from playwright.async_api import async_playwright
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); d = tempfile.mkdtemp(); exe = os.path.join(d, 'thistle-learn'); subprocess.run(['go', 'build', '-o', exe, './cmd/thistle-learn'], cwd=root, check=True)
async def main():
    p = subprocess.Popen([exe, '--serve', '--folder', d], stdout=subprocess.PIPE, text=True); u = p.stdout.readline().strip(); errs = []
    try:
        async with async_playwright() as pw:
            b = await pw.chromium.launch(args=['--no-proxy-server']); g = await b.new_page(); g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            await g.goto(u + '#write'); await g.click('[data-x=w3]'); await g.fill('#tx-w3', 'Liebe Anna, hier ist es sehr warm.'); await g.wait_for_timeout(1600); f = json.load(open(os.path.join(d, 'progress.json'), encoding='utf8')); assert 'Liebe Anna' in f['texts']['w3']['text']
            g = await (await b.new_context()).new_page(); await g.goto(u + '#write'); await g.wait_for_timeout(400); await g.click('[data-x=w3]'); assert 'Liebe Anna' in await g.input_value('#tx-w3'); assert not errs, errs
            assert subprocess.run([exe, '--serve'], capture_output=True, text=True).stdout.strip() == u; await b.close()
    finally: p.terminate()
asyncio.run(main()); print('ok   progress is kept in a file, and a second start finds the first')
