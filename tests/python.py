# The app's own Python against the real one: every script in the Python book, and tests/cases.txt, has to print the same.
# python3 tests/python.py (needs node, and Python 3.13 or later for the same error messages)
import contextlib, io, json, os, subprocess, sys, tempfile
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JS = r'''
const fs=require('fs'),vm=require('vm');globalThis.window=globalThis;vm.runInThisContext(fs.readFileSync('web/py/python.js','utf8'));
if(fs.existsSync('web/books/python.js'))vm.runInThisContext(fs.readFileSync('web/books/python.js','utf8'));
(async()=>{const o=[];for(const s of [...fs.readFileSync('tests/cases.txt','utf8').split('\n====\n'),...(globalThis.BOOKS||[]).flatMap(b=>b.units.flatMap(u=>[u.ex,...u.pr,...u.k.map(k=>k[2])]))]){let t='',e='';try{await new PY.Interp({print:x=>t+=x}).run(s)}catch(x){e=x.kind?[x.kind,x.message,x.line]:'BROKEN '+x.stack}o.push([s,t,e])}console.log(JSON.stringify(o))})()'''
ours = json.loads(subprocess.run(['node', '-e', JS], capture_output=True, text=True, check=True).stdout)
bad = 0; os.chdir(tempfile.mkdtemp()); sys.setrecursionlimit(1000)
for s, out, err in ours:
    for f in os.listdir('.'): os.remove(f)
    b = io.StringIO(); e = ''
    with contextlib.redirect_stdout(b):
        try: exec(compile(s, 'x', 'exec'), {'__name__': '__main__'})
        except SyntaxError as x: e = [type(x).__name__, x.msg, x.lineno]
        except BaseException as x:
            t = x.__traceback__.tb_next
            while t.tb_next: t = t.tb_next
            e = [type(x).__name__, str(x), t.tb_lineno]
    b = b.getvalue()
    if 'random' in s: b = out
    if e and err and e[0] == err[0] and e[0] in ('ModuleNotFoundError',): err = e
    if b != out or e != err: bad += 1; print(f'--- {s}\nreal {b!r} {e}\nours {out!r} {err}\n')
print(f'{len(ours)} scripts, {bad} different'); sys.exit(bool(bad))
