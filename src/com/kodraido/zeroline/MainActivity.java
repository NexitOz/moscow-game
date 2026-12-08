package com.kodraido.zeroline;
import android.app.Activity;
import android.graphics.Color;
import android.view.View;
import android.os.Bundle;
import android.webkit.*;
import java.util.Map;
import java.util.HashMap;
import java.io.InputStream;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;

public final class MainActivity extends Activity {
    private WebView view;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(17,21,15));
        getWindow().setNavigationBarColor(Color.rgb(17,21,15));
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN);
        view = new WebView(this);
        view.setBackgroundColor(Color.rgb(17,21,15));
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        // Static assets always come from the installed APK, never a previous WebView cache.
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        // Play the bundled intro on a fresh WebView without a preceding tap.
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        view.addJavascriptInterface(new MenuHost(this), "GameHost");
        view.setWebChromeClient(new WebChromeClient());
        view.setWebViewClient(new AssetsClient(getAssets()));
        setContentView(view);
        long version = 0;
        try {
            android.content.pm.PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            version = android.os.Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode;
        } catch (android.content.pm.PackageManager.NameNotFoundException ignored) {}
        view.loadUrl("https://" + AssetRoutes.HOST + "/index.html?build=" + version);
    }
    @Override protected void onPause() {
        if (view != null) {
            view.evaluateJavascript("window.handleAppVisibility && window.handleAppVisibility(false)", null);
            view.onPause();
        }
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        if (view != null) {
            view.onResume();
            view.evaluateJavascript("window.handleAppVisibility && window.handleAppVisibility(true)", null);
        }
    }
    @Override public void onBackPressed() {
        if (view == null) { super.onBackPressed(); return; }
        view.evaluateJavascript("window.handleGameBack && window.handleGameBack()", null);
    }
    public static final class MenuHost {
        private final MainActivity owner;
        MenuHost(MainActivity owner) { this.owner = owner; }
        @JavascriptInterface public void closeGame() { owner.runOnUiThread(new CloseTask(owner)); }
    }
    private static final class CloseTask implements Runnable {
        private final MainActivity owner;
        CloseTask(MainActivity owner) { this.owner = owner; }
        @Override public void run() { owner.finishAndRemoveTask(); }
    }
    private static final class AssetsClient extends WebViewClient {
        private final android.content.res.AssetManager assets;
        AssetsClient(android.content.res.AssetManager assets) { this.assets=assets; }
        private WebResourceResponse media(WebResourceRequest req, String assetPath, String mime) {
            try {
                byte[] full;
                try (InputStream input = assets.open(assetPath);
                     ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                    byte[] buf = new byte[16384];
                    int n; while ((n = input.read(buf)) != -1) out.write(buf, 0, n);
                    full = out.toByteArray();
                }
                String range = null;
                for (Map.Entry<String, String> h : req.getRequestHeaders().entrySet()) {
                    if ("range".equalsIgnoreCase(h.getKey())) { range = h.getValue(); break; }
                }
                Map<String,String> headers = new HashMap<>();
                headers.put("Accept-Ranges","bytes");
                headers.put("Cache-Control","no-store");
                if (range!=null && range.matches("bytes=[0-9]+-[0-9]*")) {
                    String[] sides=range.substring(6).split("-", -1);
                    long start=Long.parseLong(sides[0]), end=sides[1].isEmpty()?full.length-1:Math.min(full.length-1,Long.parseLong(sides[1]));
                    if (start> end || start>=full.length) {
                        headers.put("Content-Range","bytes */"+full.length);
                        return new WebResourceResponse(mime,null,416,"Range Not Satisfiable",headers,new ByteArrayInputStream(new byte[0]));
                    }
                    int len=(int)(end-start+1);
                    headers.put("Content-Range","bytes "+start+"-"+end+"/"+full.length);
                    headers.put("Content-Length",Integer.toString(len));
                    return new WebResourceResponse(mime,null,206,"Partial Content",headers,new ByteArrayInputStream(full,(int)start,len));
                }
                headers.put("Content-Length",Integer.toString(full.length));
                return new WebResourceResponse(mime,null,200,"OK",headers,new ByteArrayInputStream(full));
            } catch (IOException | NumberFormatException e) {
                return missing();
            }
        }
        private static WebResourceResponse missing() {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    java.util.Collections.<String,String>emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest req) {
            android.net.Uri uri = req.getUrl();
            return !AssetRoutes.allowsOrigin(uri.getScheme(), uri.getHost(), uri.getPort())
                    || !"/index.html".equals(uri.getPath());
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest req) {
            android.net.Uri uri = req.getUrl();
            String path = uri.getPath();
            String mime = AssetRoutes.mime(uri.getScheme(), uri.getHost(), uri.getPort(), path);
            if (mime == null || !"GET".equals(req.getMethod())) return missing();
            if (AssetRoutes.AUDIO.equals(mime) || AssetRoutes.VIDEO.equals(mime)) return media(req, path.substring(1), mime);
            try {
                String encoding = mime.startsWith("image/") ? null : "UTF-8";
                return new WebResourceResponse(mime, encoding, 200, "OK",
                        java.util.Collections.singletonMap("Cache-Control", "no-store"),
                        assets.open(path.substring(1)));
            } catch (IOException e) {
                return missing();
            }
        }
    }
}
