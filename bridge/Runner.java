package academy;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import javax.tools.*;
public final class Runner {
    public static String run(String source) throws Exception {
        Path dir = Files.createTempDirectory("lesson-");
        Path sourceFile = dir.resolve("Main.java");
        Files.writeString(sourceFile, source, StandardCharsets.UTF_8);
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        PrintStream capture = new PrintStream(buffer, true, StandardCharsets.UTF_8);
        PrintStream oldOut = System.out, oldErr = System.err;
        String status = "ok";
        try {
            System.setOut(capture); System.setErr(capture);
            JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
            if (compiler == null) throw new IllegalStateException("Compilador Java indisponível");
            int result = compiler.run(null, capture, capture, "-encoding", "UTF-8", "-d", dir.toString(), sourceFile.toString());
            if (result != 0) status = "compile_error";
            else try (URLClassLoader loader = new URLClassLoader(new URL[]{dir.toUri().toURL()}, ClassLoader.getPlatformClassLoader())) {
                Class<?> main = Class.forName("Main", true, loader);
                main.getMethod("main", String[].class).invoke(null, (Object) new String[0]);
            } catch (Throwable error) {
                status = "runtime_error";
                Throwable cause = error instanceof java.lang.reflect.InvocationTargetException ? error.getCause() : error;
                cause.printStackTrace(capture);
            }
        } finally {
            System.setOut(oldOut); System.setErr(oldErr); capture.close();
            try (var paths = Files.walk(dir)) { paths.sorted(java.util.Comparator.reverseOrder()).forEach(p -> { try { Files.deleteIfExists(p); } catch (IOException ignored) {} }); }
        }
        return status + "\n" + buffer.toString(StandardCharsets.UTF_8);
    }
}
