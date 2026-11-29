package com.offlinearcade.games;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Tiny offline server for 2-player games.
 *  - GET /      serves the games page (so an iPhone can play in Safari)
 *  - /ws        WebSocket relay: every text message is forwarded to the other players
 * Pure Java (no Android classes) so it can also be tested on a computer.
 */
public class LocalServer {

    public interface Assets { byte[] load(String name) throws IOException; }

    private final Assets assets;
    private ServerSocket serverSocket;
    private final List<OutputStream> clients = new CopyOnWriteArrayList<>();
    public int port;

    public LocalServer(Assets assets) { this.assets = assets; }

    public synchronized boolean isRunning() { return serverSocket != null && !serverSocket.isClosed(); }

    public synchronized int start(int preferredPort) throws IOException {
        if (isRunning()) return port;
        for (int p = preferredPort; p < preferredPort + 10 && serverSocket == null; p++) {
            try {
                ServerSocket s = new ServerSocket();
                s.setReuseAddress(true);
                s.bind(new InetSocketAddress(p));
                serverSocket = s;
                port = p;
            } catch (IOException ignored) { }
        }
        if (serverSocket == null) throw new IOException("No free port");
        final ServerSocket s = serverSocket;
        Thread t = new Thread(() -> {
            while (!s.isClosed()) {
                try {
                    final Socket c = s.accept();
                    Thread h = new Thread(() -> handle(c));
                    h.setDaemon(true);
                    h.start();
                } catch (IOException e) { break; }
            }
        });
        t.setDaemon(true);
        t.start();
        return port;
    }

    public synchronized void stop() {
        try { if (serverSocket != null) serverSocket.close(); } catch (IOException ignored) { }
        serverSocket = null;
        for (OutputStream o : clients) { try { o.close(); } catch (IOException ignored) { } }
        clients.clear();
    }

    private static String readLine(InputStream in) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        int c;
        while ((c = in.read()) != -1) {
            if (c == '\n') break;
            if (c != '\r') b.write(c);
            if (b.size() > 8192) break;
        }
        if (c == -1 && b.size() == 0) return null;
        return new String(b.toByteArray(), StandardCharsets.UTF_8);
    }

    private void handle(Socket s) {
        try {
            s.setTcpNoDelay(true);
            InputStream in = new BufferedInputStream(s.getInputStream());
            OutputStream out = s.getOutputStream();
            String req = readLine(in);
            if (req == null) { s.close(); return; }
            Map<String, String> h = new HashMap<>();
            String line;
            while ((line = readLine(in)) != null && !line.isEmpty()) {
                int i = line.indexOf(':');
                if (i > 0) h.put(line.substring(0, i).trim().toLowerCase(Locale.US), line.substring(i + 1).trim());
            }
            String[] parts = req.split(" ");
            String path = parts.length > 1 ? parts[1] : "/";
            int q = path.indexOf('?');
            if (q >= 0) path = path.substring(0, q);

            String upgrade = h.get("upgrade");
            if (upgrade != null && upgrade.equalsIgnoreCase("websocket") && h.containsKey("sec-websocket-key")) {
                webSocket(s, in, out, h.get("sec-websocket-key"));
                return;
            }
            byte[] body;
            String type = "text/html; charset=utf-8";
            String status = "200 OK";
            if (path.equals("/") || path.equals("/index.html")) {
                body = assets.load("index.html");
            } else {
                status = "404 Not Found";
                type = "text/plain";
                body = "Not found".getBytes(StandardCharsets.UTF_8);
            }
            String head = "HTTP/1.1 " + status + "\r\nContent-Type: " + type + "\r\nContent-Length: " + body.length
                    + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
            out.write(head.getBytes(StandardCharsets.UTF_8));
            out.write(body);
            out.flush();
            s.close();
        } catch (Exception e) {
            try { s.close(); } catch (IOException ignored) { }
        }
    }

    private void webSocket(Socket s, InputStream in, OutputStream out, String key) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-1");
        String accept = base64(md.digest((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes(StandardCharsets.UTF_8)));
        out.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: "
                + accept + "\r\n\r\n").getBytes(StandardCharsets.UTF_8));
        out.flush();
        clients.add(out);
        announcePeers();
        try {
            ByteArrayOutputStream msg = new ByteArrayOutputStream();
            while (true) {
                int b0 = in.read();
                if (b0 < 0) break;
                int b1 = in.read();
                if (b1 < 0) break;
                int op = b0 & 0x0F;
                boolean fin = (b0 & 0x80) != 0;
                long len = b1 & 0x7F;
                if (len == 126) {
                    len = ((long) in.read() << 8) | in.read();
                } else if (len == 127) {
                    len = 0;
                    for (int i = 0; i < 8; i++) len = (len << 8) | in.read();
                }
                if (len > (1 << 20)) break;
                byte[] mask = new byte[4];
                boolean masked = (b1 & 0x80) != 0;
                if (masked) readFully(in, mask);
                byte[] p = new byte[(int) len];
                readFully(in, p);
                if (masked) for (int i = 0; i < p.length; i++) p[i] ^= mask[i & 3];
                if (op == 8) break;                         // close
                if (op == 9) { send(out, 10, p); continue; } // ping -> pong
                if (op == 10) continue;                      // pong
                if (op == 1 || op == 0) {
                    msg.write(p);
                    if (fin) {
                        String text = new String(msg.toByteArray(), StandardCharsets.UTF_8);
                        msg.reset();
                        for (OutputStream o : clients) if (o != out) sendText(o, text);
                    }
                }
            }
        } finally {
            clients.remove(out);
            try { s.close(); } catch (IOException ignored) { }
            announcePeers();
        }
    }

    private void announcePeers() {
        String m = "{\"t\":\"peer\",\"n\":" + clients.size() + "}";
        for (OutputStream o : clients) sendText(o, m);
    }

    private void sendText(OutputStream o, String text) {
        try { send(o, 1, text.getBytes(StandardCharsets.UTF_8)); } catch (IOException e) { clients.remove(o); }
    }

    private static void send(OutputStream o, int op, byte[] p) throws IOException {
        synchronized (o) {
            ByteArrayOutputStream f = new ByteArrayOutputStream();
            f.write(0x80 | op);
            if (p.length < 126) {
                f.write(p.length);
            } else if (p.length < 65536) {
                f.write(126); f.write(p.length >> 8); f.write(p.length & 255);
            } else {
                f.write(127);
                for (int i = 7; i >= 0; i--) f.write((int) (((long) p.length >> (8 * i)) & 255));
            }
            f.write(p);
            o.write(f.toByteArray());
            o.flush();
        }
    }

    private static void readFully(InputStream in, byte[] b) throws IOException {
        int off = 0;
        while (off < b.length) {
            int r = in.read(b, off, b.length - off);
            if (r < 0) throw new EOFException();
            off += r;
        }
    }

    private static String base64(byte[] d) {
        String a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < d.length; i += 3) {
            int n = (d[i] & 255) << 16 | (i + 1 < d.length ? (d[i + 1] & 255) << 8 : 0) | (i + 2 < d.length ? (d[i + 2] & 255) : 0);
            sb.append(a.charAt(n >> 18 & 63)).append(a.charAt(n >> 12 & 63))
              .append(i + 1 < d.length ? a.charAt(n >> 6 & 63) : '=')
              .append(i + 2 < d.length ? a.charAt(n & 63) : '=');
        }
        return sb.toString();
    }
}
