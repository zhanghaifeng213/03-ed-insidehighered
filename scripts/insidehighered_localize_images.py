"""Download every image referenced by content JSONs and rewrite the JSONs to
local paths under public/sites/insidehighered/images/pages/."""
import json
import os
import re
import subprocess
import sys

BASE = "src/components/sites/insidehighered/content"
IMG_DIR = "public/sites/insidehighered/images/pages"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

os.makedirs(IMG_DIR, exist_ok=True)

# 1. collect unique image URLs
urls = set()
for root, _, files in os.walk(BASE):
    for fn in files:
        p = os.path.join(root, fn)
        data = open(p, encoding="utf-8").read()
        for m in re.finditer(r'https://www\.insidehighered\.com(/sites/default/files/[^"\s\\]+?\.(?:jpg|jpeg|png|gif|webp))', data):
            urls.add(m.group(1))

print("unique urls:", len(urls))


def slugify(path):
    style = path.split("/styles/")[1].split("/")[0] if "/styles/" in path else "files"
    name = path.rsplit("/", 1)[1].split("?")[0]
    stem, ext = os.path.splitext(name)
    stem = re.sub(r"[^a-zA-Z0-9]+", "-", stem).strip("-").lower()
    ext = ext.lower()
    return f"{stem}-{style}{ext}"


# 2. download + build mapping
mapping = {}
fail = 0
debug_shown = 0
for i, url in enumerate(sorted(urls)):
    if debug_shown < 3:
        print("DEBUG url:", repr(url))
        debug_shown += 1
    local = slugify(url)
    if local in mapping.values():
        # collision: prefix with index
        stem, ext = os.path.splitext(local)
        local = f"{stem}-{i}{ext}"
    dest = os.path.join(IMG_DIR, local)
    if not os.path.exists(dest) or os.path.getsize(dest) == 0:
        full_url = "https://www.insidehighered.com" + url
        r = subprocess.run(["curl", "-sSL", "-m", "90", "-A", UA, "-f", full_url, "-o", dest],
                           capture_output=True, text=True)
        if r.returncode != 0:
            print("FAIL", url, "|", (r.stderr or "").strip()[:120])
            fail += 1
            continue
    mapping["https://www.insidehighered.com" + url] = f"/sites/insidehighered/images/pages/{local}"
    if (i + 1) % 25 == 0:
        print(f"  {i+1}/{len(urls)} done")

print("downloaded:", len(mapping), "failed:", fail)

# 3. rewrite JSONs
count = 0
for root, _, files in os.walk(BASE):
    for fn in files:
        if not fn.endswith(".json"):
            continue
        p = os.path.join(root, fn)
        data = open(p, encoding="utf-8").read()
        new = data
        for url, local in mapping.items():
            if url in new:
                new = new.replace(url, local)
        if new != data:
            open(p, "w", encoding="utf-8").write(new)
            count += 1
print("json files updated:", count)
sys.exit(1 if fail else 0)
