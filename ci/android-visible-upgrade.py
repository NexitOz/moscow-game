#!/usr/bin/env python3
"""Boot the unmodified signed APKs and verify Android-level storage across upgrades.

The stock API 34 WebView in this emulator does not expose HTML controls as
UiAutomator nodes. Read the actual screenshot and tap the recognised buttons.
"""
from io import BytesIO
from pathlib import Path
import csv
import os
import re
import subprocess as sp
import sys
import time
from PIL import Image, ImageOps

PKG = "com.kodraido.zeroline"
DEV = os.environ.get("ANDROID_SERIAL","emulator-5554")
OLD, APK60, APK61, OUT = (Path(s).resolve() for s in sys.argv[1:])
OUT.mkdir(parents=True, exist_ok=True)

def adb(*args, raw=False, timeout=30):
    r = sp.run(["adb","-s",DEV,*map(str,args)], check=True,capture_output=True,timeout=timeout)
    return r.stdout if raw else r.stdout.decode("utf-8","replace").strip()

def frame(label=None):
    raw=adb("exec-out","screencap","-p",raw=True)
    if label:
        (OUT/(label+".png")).write_bytes(raw)
    im=Image.open(BytesIO(raw)).convert("RGB")
    assert im.size==(1280,720),f"unexpected screen geometry {im.size}"
    return im

def scan(im, box, lang="eng", scale=2):
    x,y,x2,y2=box
    image=ImageOps.autocontrast(im.crop(box).convert("L")).resize(((x2-x)*scale,(y2-y)*scale))
    b=BytesIO();image.save(b,format="PNG")
    r=sp.run(["tesseract","stdin","stdout","-l",lang,"--psm","7" if y2-y<110 else "11","-c","tessedit_create_tsv=1"],
              input=b.getvalue(),check=True,capture_output=True,timeout=23)
    rows=csv.DictReader(r.stdout.decode("utf-8").splitlines(),delimiter="\t")
    return [(t["text"].strip(),x+(int(t["left"])+int(t["width"])/2)/scale,
             y+(int(t["top"])+int(t["height"])/2)/scale) for t in rows if t.get("text","").strip()]

def click(x,y):
    adb("shell","input","tap",round(x),round(y))

def verify(word,box,lang="eng",tap=False,timeout=38):
    target=word.casefold()
    last=[]
    end=time.monotonic()+timeout
    while time.monotonic()<end:
        im=frame("latest")
        last=scan(im,box,lang)
        for t,x,y in last:
            if target not in re.sub(r"[^\w]+","",t.casefold()):
                continue
            if tap: click(x,y)
            print(f"Observed Android UI: {word} @ {x:.0f},{y:.0f}",flush=True)
            return
        time.sleep(.4)
    raise AssertionError(f"Android UI did not show {word!r}: {last}")

def launch(path,code,replace=False):
    if replace:
        adb("shell","am","force-stop",PKG)
    assert "Success" in adb("install","--no-streaming",*(["-r"] if replace else []),path,timeout=100)
    info=adb("shell","dumpsys","package",PKG)
    assert re.search(rf"\bversionCode={code}\b",info)
    (OUT/f"package-{code}.txt").write_text(info)
    adb("shell","am","force-stop","com.google.android.apps.nexuslauncher")
    start=adb("shell","am","start","-W","-n",PKG+"/.MainActivity",timeout=75)
    assert "Status: ok" in start and PKG in start, start
    time.sleep(2)

try:
    (OUT/"platform.txt").write_text(adb("shell","getprop","ro.build.fingerprint")+"\n"+adb("shell","dumpsys","webviewupdate"))
    adb("logcat","-c")
    launch(OLD,63)
    # First-use system confirmation: click only if an actual system UI node
    # publishes the observed "Got it" fullscreen hint.
    try:
        sent=adb("shell","uiautomator","dump","/sdcard/zero-line-smoke.xml",timeout=15)
    except sp.SubprocessError:
        sent=""
    if "dumped" in sent:
        ui=adb("shell","cat","/sdcard/zero-line-smoke.xml")
        if "Viewing full screen" in ui and 'text="Got it"' in ui:
            click(746,202)
    verify("пропустить",(1115,666,1260,720),"rus+eng")
    frame("01-live-059-ru")
    click(1098,693)  # EN button at the observed centre of the adjacent fixed button.
    verify("skip",(1180,678,1244,711))
    frame("02-live-059-en")
    for apk,code in [(APK60,64),(APK61,65)]:
        launch(apk,code,replace=True)
        # No language-selection tap after installing either APK. English on
        # first launch proves application-scoped WebView storage survived.
        verify("skip",(1180,678,1244,711))
        frame(f"03-intro-{code}-retained-en")
        verify("skip",(1180,678,1244,711),tap=True)
        verify("settings",(0,70,850,701))
        frame(f"04-menu-{code}")
    print("PASS signed APKs on Android 14: install 0.59, retain EN across 0.60 and 0.61, play visible intros and reach both menus via real touch.",flush=True)
finally:
    try:
        (OUT/"logcat.txt").write_bytes(adb("logcat","-d","-t","1000",raw=True,timeout=18))
    except (OSError,sp.SubprocessError):
        pass
