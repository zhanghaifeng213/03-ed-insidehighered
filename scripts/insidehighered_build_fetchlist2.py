"""Scan cloned content for every still-uncloned inner URL and build fetchlist2.

Covers: author pages, event detail pages, report detail pages, collection
pages, second-hop article links (article rails), and ?page=2 listing pages.
Writes docs/research/insidehighered/raw/pages/deep/fetchlist2.txt
(path|name|kind) and a clone-state summary."""
import json
import os
import re

BASE = "src/components/sites/insidehighered/content"
OUT_DIR = "docs/research/insidehighered/raw/pages/deep"

deep = json.load(open(os.path.join(BASE, "deep-content.json"), encoding="utf-8"))
known_sections = set(deep["sections"])
known_articles = set(deep["articles"])

links = {"author": set(), "event": set(), "report": set(), "collection": set(), "article": set()}

# author slugs derived from article bylines (author pages render byline names)
def slug_name(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

for article in deep["articles"].values():
    for author in article.get("authors", []):
        if author:
            links["author"].add(f"/author/{slug_name(author)}")


def collect_from(obj):
    def walk(node):
        if isinstance(node, dict):
            for v in node.values():
                walk(v)
        elif isinstance(node, list):
            for v in node:
                walk(v)
        elif isinstance(node, str):
            if node.startswith("https://www.insidehighered.com"):
                links_scan.append(node[len("https://www.insidehighered.com"):])
    links_scan = []
    walk(obj)
    return links_scan


all_paths = []
for fn in ["deep-content.json"]:
    data = json.load(open(os.path.join(BASE, fn), encoding="utf-8"))
    all_paths += collect_from(data)
# homepage data + section/articles/text/events/reports JSONs
for root, _, files in os.walk(BASE):
    for fn in files:
        if fn.endswith(".json") and fn not in ("deep-content.json", "local-routes.json", "deep-manifest.json"):
            data = json.load(open(os.path.join(root, fn), encoding="utf-8"))
            all_paths += collect_from(data)

for path in all_paths:
    path = path.split("?")[0].rstrip("/")
    segs = path.strip("/").split("/")
    if path.startswith("/author/"):
        links["author"].add(path)
    elif path.startswith("/events/") and len(segs) == 3 and segs[1] in ("vendor-webcast", "editorial-webcast", "insider-webcast", "virtual-and-in-person-events"):
        links["event"].add(path)
    elif path.startswith("/reports/") and len(segs) >= 3 and segs[1].isdigit():
        links["report"].add(path)
    elif path.startswith("/collections/"):
        links["collection"].add(path)
    elif re.match(r"^/(?:news|opinion|podcasts)/.*/\d{4}/\d{2}/\d{2}/", path + "/"):
        if path not in known_articles:
            links["article"].add(path)

# collections linked only from the mega menu (not in cloned JSON content)
home = open("docs/research/insidehighered/raw/home.html", encoding="utf-8").read()
for m in re.finditer(r'<a href="(/collections/[^"]+)"', home):
    links["collection"].add(m.group(1).rstrip("/"))

lines = []
for kind in ("author", "event", "report", "collection", "article"):
    for path in sorted(links[kind]):
        slug = path.strip("/").replace("/", "-")[:70]
        prefix = "" if kind == "author" else f"{kind}-"
        lines.append(f"{path}|{prefix}{slug}|{kind}")

out = os.path.join(OUT_DIR, "fetchlist2.txt")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(lines) + "\n")

print("authors:", len(links["author"]), "| event details:", len(links["event"]),
      "| report details:", len(links["report"]), "| collections:", len(links["collection"]),
      "| new articles:", len(links["article"]))
print("total fetches:", len(lines))
