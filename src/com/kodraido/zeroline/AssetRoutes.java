package com.kodraido.zeroline;

import java.util.regex.Pattern;

/** Only resources packaged with the game and served from its existing offline origin. */
final class AssetRoutes {
    static final String HOST = "zeroline.invalid";
    private static final Pattern CODE = Pattern.compile("/[a-z][a-z0-9_-]*\\.(js|css)");
    private static final Pattern ART = Pattern.compile("/art/[a-z][a-z0-9_-]*\\.(png|webp)");
    private static final Pattern SOUND = Pattern.compile("/media/(voice|sound)/[a-z0-9_]+\\.mp3");
    private static final Pattern REEL = Pattern.compile("/media/dance35/(lyra|rita|nora|taya|lida|vika|sonya|mira)\\.mp4");
    private static final Pattern MEET = Pattern.compile("/media/meet39/(porog|lampa|koridor)\\.mp4");
    static final String VIDEO = "video/mp4";
    static final String AUDIO = "audio/mpeg";

    private AssetRoutes() {}

    static boolean allowsOrigin(String scheme, String host, int port) {
        return "https".equals(scheme) && HOST.equals(host) && (port == -1 || port == 443);
    }

    static String mime(String scheme, String host, int port, String path) {
        if (!allowsOrigin(scheme, host, port) || path == null) return null;
        if ("/index.html".equals(path)) return "text/html";
        if ("/media/chronicle.mp3".equals(path) || SOUND.matcher(path).matches()) return AUDIO;
        if (REEL.matcher(path).matches() || MEET.matcher(path).matches()) return VIDEO;
        if ("/media/dance35/reels.js".equals(path)) return "application/javascript";
        if (CODE.matcher(path).matches()) return path.endsWith(".js") ? "application/javascript" : "text/css";
        if (ART.matcher(path).matches()) return path.endsWith(".webp") ? "image/webp" : "image/png";
        return null;
    }
}
