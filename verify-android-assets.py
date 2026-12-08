#!/usr/bin/env python3
"""Verify the packaged resources against the same Java route rules the WebView uses."""
from html.parser import HTMLParser
from pathlib import PurePosixPath
from subprocess import run
from zipfile import ZipFile
from urllib.parse import urlparse
import os
import sys

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        ref = values.get("src") if tag == "script" else values.get("href") if tag == "link" else None
        if not ref:
            return
        parsed = urlparse(ref)
        if parsed.scheme or parsed.netloc:
            raise ValueError(f"Boot entry must be local: {ref}")
        self.files.add(parsed.path.lstrip("/"))

with ZipFile(sys.argv[1]) as apk:
    package = {p.removeprefix("assets/") for p in apk.namelist() if p.startswith("assets/") and not p.endswith("/")}
    html = Assets()
    html.feed(apk.read("assets/index.html").decode("utf-8"))
    missing = (html.files | {"index.html", "art/district26.webp", "media/chronicle.mp3"}) - package
    if missing:
        sys.exit("Android boot asset missing from APK: " + ", ".join(sorted(missing)))
    if any(".." in PurePosixPath(p).parts for p in package):
        sys.exit("Unexpected relative APK asset route")
    rows = sorted(package)
    stdin = "".join(f"https\tzeroline.invalid\t-1\t/{p}\n" for p in rows)
    probe = run(
        ["java", "-cp", os.pathsep.join(["build/classes", "build/route-check"]), "com.kodraido.zeroline.AssetRoutesProbe"],
        input=stdin, text=True, capture_output=True, check=True,
    )
    values = probe.stdout.splitlines()
    if len(values) != len(rows):
        sys.exit("Invalid route checker response")
    denied = [p for p, mime in zip(rows, values) if not mime or mime == "-"]
    if denied:
        sys.exit("Android WebView cannot load packaged asset: " + ", ".join(denied))
    print(f"Android WebView routes cover all {len(rows)} packaged assets; start page references are present.")
