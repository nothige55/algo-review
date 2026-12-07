import java.io.*; import java.net.*; import java.lang.reflect.*;
// 컴파일·실행·stdin/stdout 처리를 자바 안에서 하고 JS와는 문자열만 주고받는다. Java 8 소스 호환.
public class Harness {
  static long n, deadline;
  // 사용자 코드의 while/for 조건에 끼워 넣는 마감 검사 (judge.js 가 삽입)
  public static boolean t() {
    if ((++n & 4095) == 0 && System.currentTimeMillis() > deadline) throw new Error("TLE");
    return true;
  }
  // ToolProvider·ServiceLoader를 거치지 않고 javac 진입점을 바로 호출
  public static String compile(String src, String outDir) throws Exception {
    new File(outDir).mkdirs();
    StringWriter sw = new StringWriter();
    int rc = com.sun.tools.javac.Main.compile(new String[]{"-encoding", "UTF-8", "-cp", "/str/", "-d", outDir, src}, new PrintWriter(sw));
    String msg = sw.toString();
    return rc == 0 ? "" : (msg.isEmpty() ? "exit " + rc : msg);
  }
  static class Lim extends ByteArrayOutputStream {
    public synchronized void write(int b) { if (count >= 1000000) throw new Error("OLE"); super.write(b); }
    public synchronized void write(byte[] b, int off, int len) { if (count + len > 1000000) throw new Error("OLE"); super.write(b, off, len); }
  }
  static String special(Throwable e) {
    for (Throwable c = e; c != null; c = c.getCause())
      if (c instanceof Error && ("TLE".equals(c.getMessage()) || "OLE".equals(c.getMessage()))) return c.getMessage();
    return null;
  }
  public static String run(String dir, String cls, String input, int ms) {
    InputStream oldIn = System.in; PrintStream oldOut = System.out;
    Lim out = new Lim();
    n = 0; deadline = System.currentTimeMillis() + ms;
    PrintStream ps = null;
    try {
      ps = new PrintStream(out, true, "UTF-8");
      URLClassLoader cl = new URLClassLoader(new URL[]{ new File(dir).toURI().toURL() }, Harness.class.getClassLoader());
      System.setIn(new ByteArrayInputStream(input.getBytes("UTF-8")));
      System.setOut(ps);
      Method m = cl.loadClass(cls).getMethod("main", String[].class);
      m.invoke(null, (Object) new String[0]);
      ps.flush();
      return "OK\n" + out.toString("UTF-8");
    } catch (Throwable e) {
      String o;
      try { o = out.toString("UTF-8"); } catch (Exception x) { o = ""; }
      String k = special(e);
      if (k != null) return k + "\n" + o;
      Throwable c = e instanceof InvocationTargetException && e.getCause() != null ? e.getCause() : e;
      // CheerpJ 에서 printStackTrace(PrintWriter) 결과가 비어 있어 직접 조립한다
      StringBuilder sb = new StringBuilder(String.valueOf(c));
      for (StackTraceElement el : c.getStackTrace()) sb.append("\n\tat ").append(el);
      return "RE\n" + o + "\n---\n" + sb;
    } finally { System.setIn(oldIn); System.setOut(oldOut); }
  }
}
