# The app's own Java against the real one: every program in the Java book, and tests/java-cases.txt, has to print the same, and
# go wrong in the same line.   python3 tests/java.py (needs node, and a JDK 21 or later)
import json, os, subprocess, sys, tempfile
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JS = r'''
const fs=require('fs'),vm=require('vm');globalThis.window=globalThis;for(const f of ['parser','java','run'])vm.runInThisContext(fs.readFileSync(`web/java/${f}.js`,'utf8'),{filename:f+'.js'});
if(fs.existsSync('web/books/java.js'))vm.runInThisContext(fs.readFileSync('web/books/java.js','utf8'));
(async()=>{const o=[];for(const s of [...fs.readFileSync('tests/java-cases.txt','utf8').trimEnd().split('\n====\n'),...(globalThis.BOOKS||[]).flatMap(b=>b.units.flatMap(u=>[u.ex,...u.pr,...u.k.map(k=>k[2])]))]){let t='',e=null;try{await new JAVA.Interp({print:x=>t+=x}).run(s)}catch(x){e=x.kind?[x.thrown?x.kind:'compile',x.line,String(x.thrown?x.plain:x.message),x.hint||'']:['BROKEN',0,x.stack,'']}o.push([s,t,e])}console.log(JSON.stringify(o))})()'''
ours = json.loads(subprocess.run(['node', '-e', JS], capture_output=True, text=True, check=True).stdout)
d = tempfile.mkdtemp(); open(d + '/in', 'w', encoding='utf8').write('\n====\n'.join(s for s, _, _ in ours)); subprocess.run(['java', 'tests/RunAll.java', d + '/in', d + '/out'], check=True, stderr=subprocess.DEVNULL if 'JAVA_TOOL_OPTIONS' in os.environ else None)
un = lambda s: s.replace('\\\\', '\0').replace('\\n', '\n').replace('\\r', '\r').replace('\\t', '\t').replace('\0', '\\'); bad = 0
real = [l.split('\t') for l in open(d + '/out', encoding='utf8').read().split('\n')[:-1]]; assert len(real) == len(ours), (len(real), len(ours))
for (s, out, err), (kind, line, msg, rout) in zip(ours, real):
    msg, rout = un(msg), un(rout); own = '// own:' in s # a rule of our own, where the real one runs and surprises
    good = own and err and err[0] == 'compile' or (out == rout or kind == 'compile' or '// own output' in s) and ((not err and not kind) or (err and err[0] == kind and (int(line) == (err[1] or 0) or 'No enum constant' in msg) and (kind != 'compile' and (err[2] == msg or kind in ('NullPointerException', 'ClassCastException', 'StackOverflowError')) or kind == 'compile')))
    if kind == 'compile' and err and err[0] == kind and '--words' in sys.argv: print(f'{err[2]!r}\n{msg!r}\n')
    if not good: bad += 1; print(f'--- {s}\nreal {rout!r} {kind} {line} {msg!r}\nours {out!r} {err}\n')
print(f'{len(ours)} programs, {bad} different'); sys.exit(bool(bad))
