"""Merge second-round deep2 pages into content/deep-content.json and
regenerate content/local-routes.json. Kinds: author, event, report,
collection, article."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from insidehighered_extract_content import (  # noqa: E402
    do_article,
    do_section,
    do_text,
    abs_url,
    clean,
    strip_tags,
)

SRC = "docs/research/insidehighered/raw/pages/deep2"
OUT = "src/components/sites/insidehighered/content"

deep_path = os.path.join(OUT, "deep-content.json")
deep = json.load(open(deep_path, encoding="utf-8"))
sections = deep["sections"]
articles = deep["articles"]
texts = deep["texts"]
event_details = deep.setdefault("eventDetails", {})
report_details = deep.setdefault("reportDetails", {})

local_routes = set(json.load(open(os.path.join(OUT, "local-routes.json"), encoding="utf-8")))


def load(name):
    with open(os.path.join(SRC, name + ".html"), encoding="utf-8") as f:
        return f.read()


def prettify(path):
    tail = path.rstrip("/").rsplit("/", 1)[-1]
    return " ".join(w.capitalize() for w in re.split(r"[-]", tail) if w)


def article_tags(html, title_idx):
    region = html[:title_idx] if title_idx > 0 else html
    nav = re.search(r'<nav class="ihe-section-path"[^>]*>(.*?)</nav>', region, re.S)
    tags = []
    if nav:
        for m in re.finditer(r'<a class="ihe-section-path__link" href="([^"]+)"[^>]*>([^<]+)', nav.group(1)):
            tags.append({"label": clean(m.group(2)), "href": abs_url(m.group(1))})
    if not tags:
        block = None
        for m in re.finditer(r'class="article-section-tag">(.*?)</div>', region, re.S):
            block = m.group(1)
        if block:
            for m in re.finditer(r'<a href="([^"]+)"[^>]*>([^<]+)', block):
                tags.append({"label": clean(m.group(2)), "href": abs_url(m.group(1))})
    return tags


manifest = []
with open(os.path.join(SRC, "manifest2.jsonl"), encoding="utf-8") as f:
    for line in f:
        line = line.strip().replace("\r", "")
        if line:
            manifest.append(json.loads(line))

counts = {"author": 0, "event": 0, "report": 0, "collection": 0, "article": 0}
for entry in manifest:
    path = "/" + entry["path"].strip("/")
    name = entry["file"]
    kind = entry["kind"]
    html = load(name)
    local_routes.add(path)

    if kind == "author":
        data = do_section(name, html)
        name_m = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S)
        data["title"] = strip_tags(name_m.group(1)) if name_m else prettify(path)
        sections[path] = data
        counts["author"] += 1
    elif kind == "article":
        data = do_article(name, html)
        title_idx = html.find("node-title")
        data["tags"] = article_tags(html, title_idx)
        articles[path] = data
        counts["article"] += 1
    elif kind == "collection":
        data = do_section(name, html)
        data["title"] = prettify(path)
        sections[path] = data
        counts["collection"] += 1
    elif kind == "event":
        data = do_text(name, html)
        data["title"] = data.get("title") or prettify(path)
        event_details[path] = data
        counts["event"] += 1
    elif kind == "report":
        data = do_text(name, html)
        data["title"] = data.get("title") or prettify(path)
        report_details[path] = data
        counts["report"] += 1

with open(deep_path, "w", encoding="utf-8") as f:
    json.dump(deep, f, ensure_ascii=False, indent=0)
with open(os.path.join(OUT, "local-routes.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(sorted(local_routes), f, ensure_ascii=False, indent=0)

print("merged:", counts, "| sections total:", len(sections), "| articles total:", len(articles),
      "| local routes:", len(local_routes))
print("DEEP2 MERGE DONE")
