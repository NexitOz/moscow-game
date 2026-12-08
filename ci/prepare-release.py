#!/usr/bin/env python3
"""Materialize the public runtime from pinned art plus the exact Git checkout."""
from hashlib import sha256
from pathlib import Path, PurePosixPath
from tempfile import NamedTemporaryFile
from urllib.request import urlopen
from zipfile import ZipFile, is_zipfile
import argparse
import re
import shutil
import stat

BASE_RELEASE = "https://github.com/NexitOz/moscow-game/releases/download/v0.49.0/MoscowGame_0.49.0_source.zip"
BASE_SHA = "985df6e909df96da00656bb8e94b5e27ec74f77e29073828ecd955e14b5c7fd8"
BINARY_SUFFIX = frozenset({".png", ".webp", ".mp3"})
SOURCE_SUFFIX = frozenset({".xml", ".js", ".cjs", ".css", ".html", ".md", ".sh", ".java", ".py"})
PRIVATE_NAMES = frozenset({".git", ".env", ".github", "__pycache__", "build", "node_modules", "sdk"})
PRIVATE_SUFFIX = frozenset({".apk", ".idsig", ".mp4", ".p12", ".pem", ".keystore", ".jks"})

def deny(p):
    return any(s in PRIVATE_NAMES or s.startswith(".env.") for s in p.parts) or p.suffix.lower() in PRIVATE_SUFFIX

def public_binary(p):
    return p.suffix.lower() in BINARY_SUFFIX and p.parts[0] in {"assets", "res"}

def public_source(p):
    return p.parts[0] in {"assets", "res", "src", "tests", "ci", "design"} and p.suffix.lower() in SOURCE_SUFFIX or len(p.parts) == 1 and p.suffix.lower() in SOURCE_SUFFIX

def materialize(src, base, dest):
    if sha256(base.read_bytes()).hexdigest() != BASE_SHA or not is_zipfile(base):
        raise SystemExit("Public baseline archive failed integrity verification")
    dest.mkdir(parents=True, exist_ok=False)
    with ZipFile(base) as z:
        for i in z.infolist():
            p = PurePosixPath(i.filename)
            if p.is_absolute() or ".." in p.parts or deny(p) or i.is_dir():
                continue
            if public_binary(p):
                if stat.S_ISLNK(i.external_attr >> 16):
                    raise SystemExit("unexpected symlink in public baseline")
                to = dest.joinpath(*p.parts)
                to.parent.mkdir(parents=True, exist_ok=True)
                with z.open(i) as f, to.open("wb") as w:
                    shutil.copyfileobj(f, w)
    for f in sorted(src.rglob("*")):
        if f.is_symlink() or not f.is_file():
            continue
        p = f.relative_to(src)
        if deny(p) or not (public_binary(p) or public_source(p)):
            continue
        to = dest / p
        to.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(f, to)
    manifest = (dest / "AndroidManifest.xml").read_text()
    version = re.search(r'android:versionName="([0-9]+\.[0-9]+\.[0-9]+)"', manifest)
    if not version or 'package="com.kodraido.zeroline"' not in manifest:
        raise SystemExit("Unexpected Android app manifest")
    return version[1]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=Path("."))
    parser.add_argument("--workspace", type=Path, required=True)
    parser.add_argument("--baseline", type=Path)
    opt = parser.parse_args()
    if opt.baseline:
        print(materialize(opt.source.resolve(), opt.baseline, opt.workspace.resolve()))
        return
    with NamedTemporaryFile(suffix=".zip") as base:
        with urlopen(BASE_RELEASE, timeout=70) as r:
            shutil.copyfileobj(r, base)
        base.flush()
        print(materialize(opt.source.resolve(), Path(base.name), opt.workspace.resolve()))

if __name__ == "__main__":
    main()
