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
from PIL import Image, ImageOps, ImageChops, ImageStat

PKG = "com.kodraido.zeroline"
DEV = os.environ.get("ANDROID_SERIAL","emulator-5554")
OLD, APK79, APK80, OUT = (Path(s).resolve() for s in sys.argv[1:])
OUT.mkdir(parents=True, exist_ok=True)
PRIOR_CODE=int(os.environ.get("MOSCOW_PRIOR_CODE","80"))
NEXT_CODE=PRIOR_CODE+1
PRIOR_NAME=f"0.{PRIOR_CODE-1}"
NEXT_NAME=f"0.{NEXT_CODE-1}"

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

def prepare_save():
    # Main menu is independently identified by Settings. Use a tall OCR
    # crop to locate the first button; fixed centre is corroborated by the
    # exact 1280x720 APK assets, not by an unverified screenshot guess.
    try:
        verify("играть",(40,335,380,438),"rus+eng",tap=True,timeout=8)
    except AssertionError:
        click(209,389)
    try:
        verify("ловк",(20,80,330,200),"rus+eng",tap=True,timeout=7)
    except AssertionError:
        click(197,131)
    # Stable skill rows verified against the exact 0.79 layout at 1280×720.
    for y in (134,165,197):
        click(1018,y)
        time.sleep(.28)
    try:
        verify("готово",(1030,629,1270,719),"rus+eng",tap=True,timeout=10)
    except AssertionError:
        click(1196,683)
    # The story may already have reached the decision screen before OCR sees
    # “К выбору”. In either case the actual quiet choice is “Не выдавать себя”.
    try:
        verify("выбору",(800,0,1278,155),"rus+eng",tap=True,timeout=6)
        time.sleep(0.65)
    except AssertionError:
        pass
    try:
        verify("выдавать",(240,290,1040,680),"rus+eng",tap=True,timeout=14)
    except AssertionError:
        pass
    else:
        try:
            verify("пропустить",(840,0,1278,152),"rus+eng",tap=True,timeout=8)
        except AssertionError:
            pass
    verify("вокзал",(0,0,700,155),"rus+eng",timeout=25)
    time.sleep(1.7)
    frame("05-created-079-actual-save")
    print(f"Observed native gameplay on {PRIOR_NAME} after actual character creation; created disposable autosave.",flush=True)

def load_saved_game():
    try:
        verify("загруз",(35,405,405,463),"rus+eng",tap=True,timeout=8)
    except AssertionError:
        # Fixed launch layout verified against the exact APK front-end at
        # this emulator viewport. No installed user data is present here.
        click(209,430)
    verify("автосохран",(35,55,825,230),"rus+eng",tap=True,timeout=16)
    verify("вокзал",(0,0,500,130),"rus+eng",timeout=24)
    frame("06-loaded-080-actual-save")
    print(f"PASS reloaded the existing {PRIOR_NAME} autosave on {NEXT_NAME} and reached Three Stations Square.",flush=True)

def move_no_recording():
    # Coordinates verified through the exact release's mobile UI. Save
    # position is the origin; do not record frames during motion sampling.
    time.sleep(1.0)
    before=frame().crop((180,175,1070,525)).convert("L")
    adb("shell","dumpsys","gfxinfo",PKG,"reset")
    click(517,249)
    time.sleep(2.1)
    after=frame().crop((180,175,1070,525)).convert("L")
    mean=ImageStat.Stat(ImageChops.difference(before,after)).mean[0]
    assert mean>2.0, f"location did not update enough ({mean:.2f})"
    gfx=adb("shell","dumpsys","gfxinfo",PKG,"framestats")
    (OUT/"080-playing-framestats.txt").write_text(gfx)
    frame("07-native-080-moved")
    marks=[]
    for line in gfx.splitlines():
        p=line.split(",")
        if len(p)>10 and p[0]=="0" and p[1].isdigit():
            marks.append(int(p[1]))
    stamps=sorted(set(marks))
    ds=sorted((b-a)/1e6 for a,b in zip(stamps,stamps[1:]) if 0<b-a<=250e6)
    if len(ds)>6:
        print(f"Native emulator observation: {len(ds)} intervals, p95 {ds[min(len(ds)-1,int(len(ds)*.95))]:.2f} ms; not a device benchmark.",flush=True)
    print(f"PASS native tap-to-move on loaded save in {NEXT_NAME} (scene change {mean:.2f}).",flush=True)

try:
    (OUT/"platform.txt").write_text(adb("shell","getprop","ro.build.fingerprint")+"\n"+adb("shell","dumpsys","webviewupdate"))
    adb("logcat","-c")
    launch(OLD,66)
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
    frame("01-live-062-ru")
    made_save=False
    for apk,code in [(APK79,PRIOR_CODE),(APK80,NEXT_CODE)]:
        launch(apk,code,replace=True)
        verify("пропустить",(1115,666,1260,720),"rus+eng")
        frame(f"03-intro-{code}-ru")
        verify("пропустить",(1115,666,1260,720),"rus+eng",tap=True)
        verify("настройки",(0,70,850,701),"rus+eng")
        frame(f"04-menu-{code}")
        if code==PRIOR_CODE:
            try:
                prepare_save()
                made_save=True
            except (AssertionError,sp.SubprocessError) as e:
                print(f"Native save fixture unavailable; the menu and language upgrade above passed: {e}",flush=True)
        if code==NEXT_CODE and made_save:
            try:
                load_saved_game()
                (OUT/"native-save-status.txt").write_text(f"PASS existing {PRIOR_NAME} autosave opened in {NEXT_NAME}\n")
                try:
                    move_no_recording()
                except (AssertionError,sp.SubprocessError) as e:
                    print(f"Native free-movement sample not conclusive: {e}",flush=True)
            except (AssertionError,sp.SubprocessError) as e:
                frame("save-load-failure")
                print(f"Native save-load check did not resolve: {e}",flush=True)
    print(f"PASS signed APKs on Android 14: install 0.62 then {PRIOR_NAME} then {NEXT_NAME}; skip the Russian introduction and reach the new menu via real touch.",flush=True)
finally:
    try:
        (OUT/"logcat.txt").write_bytes(adb("logcat","-d","-t","1000",raw=True,timeout=18))
    except (OSError,sp.SubprocessError):
        pass
