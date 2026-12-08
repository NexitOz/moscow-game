package com.kodraido.zeroline;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

public final class AssetRoutesProbe {
    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        String line;
        while ((line = in.readLine()) != null) {
            String[] fields = line.split("\t", 4);
            final String mime = AssetRoutes.mime(fields[0], fields[1], Integer.parseInt(fields[2]), fields[3]);
            System.out.println(mime == null ? "-" : mime);
        }
    }
}
