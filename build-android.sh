#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
BT="${ANDROID_BUILD_TOOLS:-$PWD/sdk/android-14}"
PL="${ANDROID_JAR:-$PWD/sdk/android-34/android.jar}"
APK="${APK_OUTPUT:-Nulevaya_Liniya_Prolog_0.44.apk}"
PACKED_ASSETS="${APK_ASSETS:-assets}"
mkdir -p build/classes build/dex
rm -f build/base.apk build/aligned.apk build/classes.jar
find build/classes -name "*.class" -delete
"$BT/aapt" package --utf16 -f -M AndroidManifest.xml -I "$PL" -A "$PACKED_ASSETS" -S res -F build/base.apk
if command -v javac >/dev/null; then
  javac -source 8 -target 8 -Xlint:-options -encoding UTF-8 -classpath "$PL" -d build/classes src/com/kodraido/zeroline/*.java
else
  java -m jdk.compiler/com.sun.tools.javac.Main -source 8 -target 8 -Xlint:-options -encoding UTF-8 -classpath "$PL" -d build/classes src/com/kodraido/zeroline/*.java
fi
(cd build/classes && zip -q -r ../classes.jar com)
"$BT/d8" --no-desugaring --min-api 24 --lib "$PL" --output build/dex build/classes.jar
(cd build/dex && "$BT/aapt" add ../base.apk classes.dex)
"$BT/zipalign" -f -p 4 build/base.apk build/aligned.apk
if [ ! -f build/test-signing.jks ]; then keytool -genkeypair -keystore build/test-signing.jks -alias zeroline-test -storepass android -keypass android -dname 'CN=Zero Line Test' -keyalg RSA -keysize 2048 -validity 3650 -noprompt; fi
"$BT/apksigner" sign --ks build/test-signing.jks --ks-pass pass:android --key-pass pass:android --out "$APK" build/aligned.apk
mkdir -p build/route-check
if command -v javac >/dev/null; then
  javac -encoding UTF-8 -classpath build/classes -d build/route-check tests/AssetRoutesProbe.java
else
  java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -classpath build/classes -d build/route-check tests/AssetRoutesProbe.java
fi
python3 verify-android-assets.py "$APK"
"$BT/apksigner" verify --verbose "$APK"
"$BT/aapt" dump badging "$APK" | head -8
