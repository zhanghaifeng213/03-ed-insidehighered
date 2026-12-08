"""Extract the deep-clone pages (raw/pages/deep/, manifest.jsonl) into
content/deep-content.json (sections + articles keyed by local path) and
content/local-routes.json (every path served locally)."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# reuse the homepage extractor's parsing functions (guarded main)
from insidehighered_extract_content import (  # noqa: E402
    do_article,
    do_events,
    do_section,
    do_text,
    abs_url,
    clean,
    strip_tags,
)

SRC = "docs/research/insidehighered/raw/pages/deep"
OUT = "src/components/sites/insidehighered/content"


def load(name):
    with open(os.path.join(SRC, name + ".html"), encoding="utf-8") as f:
        return f.read()


def prettify(path):
    tail = path.rstrip("/").rsplit("/", 1)[-1]
    words = re.split(r"[-]", tail)
    return " ".join(w.capitalize() for w in words if w)


def article_tags(html, title_idx):
    """Section breadcrumb (ihe-section-path) above the article title."""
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
with open(os.path.join(SRC, "manifest.jsonl"), encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line:
            manifest.append(json.loads(line))

sections = {}
articles = {}
texts = {}
events_pages = {}
local_routes = set([
    "/", "/news", "/student-success", "/opinion", "/podcasts", "/events", "/reports",
    "/search", "/subscription", "/about", "/team", "/our-history", "/work-us",
    "/privacy", "/terms-of-service", "/rights-and-permissions",
    "/events/archive", "/group-subscriptions", "/membership", "/ihe-insider",
    "/author/emma-whitford",
])

for entry in manifest:
    path = "/" + entry["path"].strip("/")
    name = entry["file"]
    kind = entry["kind"]
    html = load(name)
    local_routes.add(path)

    if kind == "taxonomy":
        data = do_section(name, html)
        data["title"] = prettify(path)
        sections[path] = data
    elif kind == "article":
        data = do_article(name, html)
        title_idx = html.find("node-title")
        data["tags"] = article_tags(html, title_idx)
        articles[path] = data
    elif kind == "misc":
        if name == "events-archive":
            events_pages[path] = do_events(html)
        elif name == "author-emma-whitford":
            data = do_section(name, html)
            name_m = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S)
            author = strip_tags(name_m.group(1)) if name_m else "Author"
            data["title"] = author
            sections[path] = data
        else:
            data = do_text(name, html)
            if name == "membership" and (data["title"] in ("Title goes here", "") or len(data["blocks"]) < 2):
                data = {
                    "title": "Membership",
                    "blocks": [
                        {"type": "p", "html": "Membership and account management are handled on the live site."},
                    ],
                }
            texts[name] = data

deep = {"sections": sections, "articles": articles, "texts": texts, "eventsPages": events_pages}
with open(os.path.join(OUT, "deep-content.json"), "w", encoding="utf-8") as f:
    json.dump(deep, f, ensure_ascii=False, indent=0)
with open(os.path.join(OUT, "local-routes.json"), "w", encoding="utf-8") as f:
    json.dump(sorted(local_routes), f, ensure_ascii=False, indent=0)

print("sections:", len(sections), "| articles:", len(articles), "| texts:", len(texts),
      "| eventsPages:", len(events_pages), "| local routes:", len(local_routes))
print("DEEP EXTRACTION DONE")
