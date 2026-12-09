#!/usr/bin/env python3
"""Exercise the actual install-over, save/load, outfit and local travel path."""
import os
from pathlib import Path
import re
import subprocess as sp
import sys
import time
from xml.etree import ElementTree as ET

PKG = "com.kodraido.zeroline"
DEV = os.environ.get("ANDROID_SERIAL", "emulator-5554")
OLD, NEW, OUT = (Path(s).resolve() for s in sys.argv[1:])
OUT.mkdir(parents=True, exist_ok=True)
READ = Path("/sdcard/zero-line-smoke.xml")

def adb(*args, raw=False, timeout=30):
    r = sp.run(["adb", "-s", DEV, *map(str, args)], check=True,
               capture_output=True, timeout=timeout)
    return r.stdout if raw else r.stdout.decode("utf-8", "replace").strip()

def install(path, code, replace=False):
    args = ["install", "--no-streaming"] + (["-r"] if replace else [])
    result = adb(*args, path, timeout=90)
    if "Success" not in result:
        raise AssertionError(result)
    info = adb("shell", "dumpsys", "package", PKG)
    assert re.search(rf"\bversionCode={code}\b", info), "Wrong installed build"
    (OUT / f"package-{code}.txt").write_text(info)

def launch():
    x = adb("shell", "am", "start", "-W", "-n", PKG + "/.MainActivity")
    assert "Status: ok" in x and PKG in x, x

def shot(label):
    (OUT / (label + ".png")).write_bytes(adb("exec-out", "screencap", "-p", raw=True))

def hierarchy():
    r = adb("shell", "uiautomator", "dump", str(READ), timeout=12)
    if "dumped" not in r:
        raise RuntimeError(r)
    raw = adb("shell", "cat", str(READ), raw=True)
    (OUT / "last-ui.xml").write_bytes(raw)
    return ET.fromstring(raw)

def text(n):
    return " ".join(dict.fromkeys(x.strip() for x in
                    (n.get("text", ""), n.get("content-desc", "")) if x.strip()))

def find(label, *, timeout=32, press=False, contains=False, disabled=False, swipe=False):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            root = hierarchy()
        except (RuntimeError, sp.SubprocessError, ET.ParseError):
            continue
        overlay = next((n for n in root.iter("node") if n.get("package") == "android"
                        and n.get("class") == "android.widget.Button"
                        and text(n) in ("Got it", "Понятно")), None)
        if overlay is not None and any("Viewing full screen" in text(n)
                                       or "Полноэкранный режим" in text(n) for n in root.iter("node")):
            x1,y1,x2,y2 = map(int,re.findall(r"-?\d+", overlay.get("bounds","")))
            adb("shell", "input", "tap", (x1+x2)//2, (y1+y2)//2)
            print("Dismissed Android first-use fullscreen tip.", flush=True)
            continue
        parents = {child:parent for parent in root.iter() for child in parent}
        matches = []
        for n in root.iter("node"):
            content = text(n)
            ok = label in content if contains else content == label or content.endswith(" " + label)
            if not ok or not n.get("package", "").startswith(PKG):
                continue
            dst = n
            if press and n.get("clickable") != "true":
                while dst in parents and dst.get("clickable") != "true":
                    dst = parents[dst]
                if dst.get("clickable") != "true":
                    dst = n  # WebView text sometimes owns the only useful bounds.
            xy = [int(x) for x in re.findall(r"-?\d+", dst.get("bounds", ""))]
            if len(xy) != 4 or xy[2] <= xy[0] or xy[3] <= xy[1]:
                continue
            if press and not disabled and dst.get("enabled") == "false":
                continue
            matches.append((content != label, dst.get("clickable") != "true",
                            (xy[2]-xy[0])*(xy[3]-xy[1]), xy, content))
        if matches:
            _, _, _, (x1,y1,x2,y2), content = min(matches)
            if press:
                print(f"Tap {label}", flush=True)
                adb("shell", "input", "tap", (x1+x2)//2, (y1+y2)//2)
            return content
        if swipe:
            # Scroll the side drawer only; UI resolution is set to 1280x720 in CI.
            adb("shell", "input", "swipe", 1090, 490, 1090, 285, 340)
        else:
            time.sleep(.20)
    raise AssertionError(f"Android UI did not show {label!r}")

def tap(x, **kw):
    return find(x, press=True, **kw)

try:
    (OUT/"platform.txt").write_text(adb("shell","getprop","ro.build.fingerprint")+"\n"+
                                   adb("shell","dumpsys","webviewupdate")+"\n"+
                                   adb("shell","wm","size")+"\n"+adb("shell","wm","density"))
    adb("logcat", "-c")
    install(OLD, 63)
    launch()
    tap("Пропустить")
    tap("Играть")
    tap("Крепкий")
    for choice in ("Ближний бой", "Проворство", "Стойкость"):
        tap(choice, contains=True, swipe=True)
    tap("Готово")
    tap("К выбору")
    tap("Ответить по рации")
    tap("Пропустить")
    find("Площадь трёх вокзалов", contains=True)
    tap("Журнал")
    tap("Проверить караулку", contains=True, swipe=True)
    tap("Забрать всё")
    tap("Вещи")
    tap("Куртка", contains=True, swipe=True)
    tap("Надеть", swipe=True)
    find("Снять", swipe=True)
    shot("01-equipped-059")
    tap("Меню")
    tap("Сохранить в ручной слот", swipe=True)
    adb("shell", "am", "force-stop", PKG)
    install(NEW, 65, replace=True)
    launch()
    find("Пропустить")
    shot("02-launch-061")
    tap("Пропустить")
    tap("Загрузить")
    find("Ручное сохранение", contains=True)
    shot("03-manual-slot-061")
    tap("Ручное сохранение", contains=True)
    find("Площадь трёх вокзалов", contains=True)
    tap("Вещи")
    tap("Куртка", contains=True, swipe=True)
    find("Снять", swipe=True)
    shot("04-equipped-061")
    tap("Журнал")
    tap("Обыскать киоск", contains=True, swipe=True)
    find("Касса киоска", contains=True)
    shot("05-after-touch-route-061")
    print("PASS Android API 34: signed 0.59 → signed 0.61, intro/skip, manual save, location, equipped coat and post-update tap-to-object travel.", flush=True)
finally:
    try:
        shot("latest")
        (OUT/"logcat.txt").write_bytes(adb("logcat", "-d", "-t", "1000", raw=True, timeout=18))
    except (OSError, sp.SubprocessError):
        pass
