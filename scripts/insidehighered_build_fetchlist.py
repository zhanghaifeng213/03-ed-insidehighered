"""Derive the full fetch list for the deep clone from already-fetched HTML.

Outputs docs/research/insidehighered/raw/pages/fetchlist.txt with lines:
  <path>|<local-name>|<kind>
kinds: taxonomy (section listing), article, misc.
"""
import os
import re

SRC = "docs/research/insidehighered/raw/pages"
BASE = "https://www.insidehighered.com"

# taxonomy prefixes already cloned at level 1 stay; we need level-2 pages
SKIP_LOCAL = set()  # nothing skipped; all taxonomy paths become local

taxonomy = {}
articles = {}
misc = {}

def add(kind, path, name=None):
    path = path.split("?")[0].rstrip("/")
    if not path or path.startswith("http") or " " in path:
        return
    if kind == "taxonomy":
        taxonomy[path] = name or path.replace("/", "-")
    elif kind == "article":
        articles[path] = name
    else:
        misc[path] = name or path.replace("/", "-")

# 1. taxonomy tree from the homepage mega menu + already-fetched listing pages
menu_sources = ["home.html", "news.html", "opinion.html", "student-success.html", "podcasts.html"]
for src in menu_sources:
    p = os.path.join(SRC, src)
    if not os.path.exists(p):
        continue
    html = open(p, encoding="utf-8").read()
    for m in re.finditer(r'<a href="(/(?:news|opinion|student-success|podcasts|shows)/[^"]*)"', html):
        path = m.group(1).rstrip("/")
        # taxonomy pages have <=2 path segments after the section root and no date segment
        segs = path.strip("/").split("/")
        if len(segs) <= 3 and not any(s.isdigit() for s in segs):
            add("taxonomy", path)

# 2. article links from every already-fetched listing page + home
for fn in os.listdir(SRC):
    if not fn.endswith(".html") or fn in menu_sources or os.path.getsize(os.path.join(SRC, fn)) < 10000:
        continue
    html = open(os.path.join(SRC, fn), encoding="utf-8").read()
    for m in re.finditer(r'<a href="(/(?:news|opinion|podcasts)/[a-z0-9-]+(?:/[a-z0-9-]+)*/\d{4}/\d{2}/\d{2}/[a-z0-9-]+)"', html):
        add("article", m.group(1))

# 3. misc finite pages
for path, name in [
    ("form/newsletter", "newsletter"),
    ("group-subscriptions", "group-subscriptions"),
    ("events/archive", "events-archive"),
    ("membership", "membership"),
    ("ihe-insider", "ihe-insider"),
    ("author/emma-whitford", "author-emma-whitford"),
]:
    add("misc", path, name)

lines = []
for path, name in sorted(taxonomy.items()):
    name = name.strip("-")
    lines.append(f"{path}|{name}|taxonomy")
for path in sorted(articles):
    slug = path.rstrip("/").rsplit("/", 1)[-1]
    lines.append(f"{path}|article-{slug[:60]}|article")
for path, name in sorted(misc.items()):
    lines.append(f"{path}|{name}|misc")

out = os.path.join(SRC, "fetchlist.txt")
with open(out, "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")
print("taxonomy:", len(taxonomy), "| articles:", len(articles), "| misc:", len(misc))
print("wrote", out)
