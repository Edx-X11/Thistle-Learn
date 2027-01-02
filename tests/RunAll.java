import java.io.*;
import java.lang.reflect.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import javax.tools.*;

/** Compiles and runs every program of a file with the real Java, each on its own, and writes down what it printed. For tests/java.py. */
public class RunAll {
    static String esc(String s) { return s.replace("\\", "\\\\").replace("\n", "\\n").replace("\t", "\\t").replace("\r", "\\r"); }

    public static void main(String[] a) throws Exception {
        JavaCompiler c = ToolProvider.getSystemJavaCompiler();
        PrintStream real = System.out;
        StringBuilder all = new StringBuilder();
        for (String src : Files.readString(Path.of(a[0])).split("\n====\n")) {
            Map<String, ByteArrayOutputStream> made = new HashMap<>();
            DiagnosticCollector<JavaFileObject> d = new DiagnosticCollector<>();
            JavaFileManager fm = new ForwardingJavaFileManager<>(c.getStandardFileManager(d, null, null)) {
                public JavaFileObject getJavaFileForOutput(Location l, String n, JavaFileObject.Kind k, FileObject s) {
                    return new SimpleJavaFileObject(URI.create("mem:///" + n + ".class"), k) { public OutputStream openOutputStream() { ByteArrayOutputStream o = new ByteArrayOutputStream(); made.put(n, o); return o; } };
                }
            };
            JavaFileObject f = new SimpleJavaFileObject(URI.create("string:///Main.java"), JavaFileObject.Kind.SOURCE) { public CharSequence getCharContent(boolean i) { return src; } };
            String kind = "", msg = "";
            long line = 0;
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            if (!c.getTask(null, fm, d, List.of("-Xlint:none", "-g"), null, List.of(f)).call()) {
                for (var x : d.getDiagnostics()) if (x.getKind() == Diagnostic.Kind.ERROR) { kind = "compile"; msg = x.getMessage(Locale.ENGLISH); line = x.getLineNumber(); break; }
            } else {
                ClassLoader cl = new ClassLoader(RunAll.class.getClassLoader()) {
                    protected Class<?> findClass(String n) throws ClassNotFoundException { ByteArrayOutputStream b = made.get(n); if (b == null) throw new ClassNotFoundException(n); return defineClass(n, b.toByteArray(), 0, b.size()); }
                };
                System.setOut(new PrintStream(out, true, StandardCharsets.UTF_8));
                Throwable[] bad = new Throwable[1];
                Thread t = new Thread(null, () -> {
                    try {
                        Method m = cl.loadClass("Main").getDeclaredMethod("main", String[].class);
                        m.setAccessible(true);
                        m.invoke(null, (Object) new String[0]);
                    } catch (InvocationTargetException e) { bad[0] = e.getCause(); } catch (Throwable e) { bad[0] = e; }
                }, "case", 1 << 20);
                t.start();
                t.join(10000);
                System.out.flush();
                System.setOut(real);
                if (bad[0] != null) {
                    kind = bad[0].getClass().getSimpleName();
                    msg = String.valueOf(bad[0].getMessage());
                    for (var s : bad[0].getStackTrace()) if ("Main.java".equals(s.getFileName())) { line = s.getLineNumber(); break; }
                }
            }
            all.append(kind).append('\t').append(line).append('\t').append(esc(msg)).append('\t').append(esc(out.toString(StandardCharsets.UTF_8))).append('\n');
        }
        Files.writeString(Path.of(a[1]), all);
        System.exit(0);
    }
}
