package com.offlinearcade.games;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.wifi.SoftApConfiguration;
import android.net.wifi.WifiConfiguration;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Offline Arcade – a full-screen WebView that plays the games bundled in assets/index.html.
 * For 2-player games this phone can host: it creates its own Wi-Fi network (no internet needed)
 * and runs a tiny local server that other phones join (Android app or iPhone Safari).
 */
public class MainActivity extends Activity {

    private static final int PERM_REQ = 42;
    private WebView web;
    private LocalServer server;
    private WifiManager.LocalOnlyHotspotReservation hotspot;
    private boolean pendingHotspot = false;
    private final Handler ui = new Handler(Looper.getMainLooper());

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);

        Window win = getWindow();
        win.setStatusBarColor(Color.parseColor("#12121c"));
        win.setNavigationBarColor(Color.parseColor("#12121c"));
        win.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#12121c"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // saves best scores (localStorage)
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);                    // ignore system font scaling so boards fit

        web.addJavascriptInterface(new Bridge(), "AndroidHost");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // keep everything inside the app; block any outside links
                return !request.getUrl().toString().startsWith("file:///android_asset/");
            }
        });

        setContentView(web);

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl("file:///android_asset/index.html");
        }
    }

    /** Methods the games page can call (window.AndroidHost.*). */
    class Bridge {
        @JavascriptInterface public boolean isApp() { return true; }

        /** Start the local server; if makeHotspot, also create a private Wi-Fi network. Result -> window.onHostInfo(json). */
        @JavascriptInterface public void startHost(final boolean makeHotspot) { ui.post(() -> doStartHost(makeHotspot)); }

        @JavascriptInterface public void stopHost() { ui.post(MainActivity.this::doStopHost); }

        /** IP of the Wi-Fi router / hotspot this phone is connected to (the host when joining). */
        @JavascriptInterface public String gateway() {
            try {
                WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
                int g = wm.getDhcpInfo().gateway;
                if (g == 0) return "";
                return (g & 255) + "." + (g >> 8 & 255) + "." + (g >> 16 & 255) + "." + (g >> 24 & 255);
            } catch (Exception e) { return ""; }
        }

        @JavascriptInterface public String localIps() { return ipsJson().toString(); }
    }

    private byte[] readAsset(String name) throws IOException {
        try (InputStream in = getAssets().open(name)) {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int r;
            while ((r = in.read(buf)) > 0) b.write(buf, 0, r);
            return b.toByteArray();
        }
    }

    private void doStartHost(boolean makeHotspot) {
        try {
            if (server == null) server = new LocalServer(this::readAsset);
            server.start(8080);
        } catch (Exception e) {
            report(null, null, "error", "Could not start the game server: " + e.getMessage());
            return;
        }
        if (!makeHotspot || Build.VERSION.SDK_INT < 26) { report(null, null, "wifi", null); return; }
        List<String> need = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= 33) {
            if (checkSelfPermission("android.permission.NEARBY_WIFI_DEVICES") != PackageManager.PERMISSION_GRANTED)
                need.add("android.permission.NEARBY_WIFI_DEVICES");
        } else if (checkSelfPermission("android.permission.ACCESS_FINE_LOCATION") != PackageManager.PERMISSION_GRANTED) {
            need.add("android.permission.ACCESS_FINE_LOCATION");
        }
        if (!need.isEmpty()) {
            pendingHotspot = true;
            requestPermissions(need.toArray(new String[0]), PERM_REQ);
            return;
        }
        startHotspot();
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERM_REQ && pendingHotspot) {
            pendingHotspot = false;
            boolean ok = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (ok) startHotspot();
            else report(null, null, "wifi", "Permission was not given, so the app can't create its own Wi-Fi. You can still turn on your phone's hotspot and use “Use current Wi-Fi”.");
        }
    }

    @SuppressLint("MissingPermission")
    private void startHotspot() {
        if (hotspot != null) { reportReservation(hotspot); return; }
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            wm.startLocalOnlyHotspot(new WifiManager.LocalOnlyHotspotCallback() {
                @Override public void onStarted(WifiManager.LocalOnlyHotspotReservation r) { hotspot = r; reportReservation(r); }
                @Override public void onStopped() { hotspot = null; }
                @Override public void onFailed(int reason) {
                    report(null, null, "wifi", "Couldn't create a Wi-Fi network (code " + reason + "). Make sure Wi-Fi and Location are on, "
                            + "or turn on your phone's hotspot and use “Use current Wi-Fi”.");
                }
            }, ui);
        } catch (Exception e) {
            report(null, null, "wifi", "Couldn't create a Wi-Fi network: " + e.getMessage());
        }
    }

    @SuppressWarnings("deprecation")
    private void reportReservation(WifiManager.LocalOnlyHotspotReservation r) {
        String ssid = null, pass = null;
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                SoftApConfiguration c = r.getSoftApConfiguration();
                ssid = c.getSsid();
                pass = c.getPassphrase();
            } else {
                WifiConfiguration wc = r.getWifiConfiguration();
                if (wc != null) { ssid = wc.SSID; pass = wc.preSharedKey; }
            }
        } catch (Exception ignored) { }
        final String fs = unquote(ssid), fp = unquote(pass);
        // the hotspot's IP address can take a moment to appear
        ui.postDelayed(() -> report(fs, fp, "hotspot", null), 900);
    }

    private static String unquote(String s) {
        if (s != null && s.length() >= 2 && s.startsWith("\"") && s.endsWith("\"")) return s.substring(1, s.length() - 1);
        return s;
    }

    private JSONArray ipsJson() {
        JSONArray arr = new JSONArray();
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (InetAddress a : Collections.list(ni.getInetAddresses())) {
                    if (a instanceof Inet4Address && !a.isLoopbackAddress()) {
                        JSONObject o = new JSONObject();
                        o.put("n", ni.getName());
                        o.put("ip", a.getHostAddress());
                        arr.put(o);
                    }
                }
            }
        } catch (Exception ignored) { }
        return arr;
    }

    private void report(String ssid, String pass, String mode, String error) {
        try {
            JSONObject o = new JSONObject();
            o.put("mode", mode);
            o.put("port", server != null ? server.port : 0);
            if (ssid != null) o.put("ssid", ssid);
            if (pass != null) o.put("pass", pass);
            if (error != null) o.put("error", error);
            o.put("ips", ipsJson());
            final String js = "window.onHostInfo&&window.onHostInfo(" + o.toString() + ")";
            ui.post(() -> { if (web != null) web.evaluateJavascript(js, null); });
        } catch (Exception ignored) { }
    }

    private void doStopHost() {
        if (hotspot != null) { try { hotspot.close(); } catch (Exception ignored) { } hotspot = null; }
        if (server != null) server.stop();
    }

    @Override
    protected void onDestroy() {
        doStopHost();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        // inside a game the page keeps a history entry, so Back returns to the menu
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }
}
