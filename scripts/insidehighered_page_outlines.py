"""Extract structural outlines for all fetched IHE pages.

Reads docs/research/insidehighered/raw/pages/*.html and writes one outline per
page into raw/pages/outlines/<name>.txt using the same shallow-outline logic as
scripts/insidehighered_outline.py (deeper cap, focused on main/footer content).
"""
import os
import re
from html.parser import HTMLParser

SRC_DIR = "docs/research/insidehighered/raw/pages"
OUT_DIR = os.path.join(SRC_DIR, "outlines")

os.makedirs(OUT_DIR, exist_ok=True)


class Outline(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.capture = None
        self.capture_buf = []
        self.max_depth = 40
        self.lines = []

    def handle_starttag(self, tag, attrs):
        if self.depth >= self.max_depth:
            if self.capture is None and tag in ("h1", "h2", "h3", "h4", "a", "span", "p", "div"):
                self.capture = tag
                self.capture_buf = []
            return
        a = dict(attrs)
        cls = a.get("class", "")
        idv = a.get("id", "")
        show = None
        if tag in ("header", "footer", "main", "nav", "section", "aside", "article"):
            show = f"{tag} id={idv} class={cls[:100]}"
        elif tag in ("h1", "h2", "h3", "h4", "h5"):
            show = tag.upper() + " [start]"
        elif tag == "img":
            src = a.get("src", a.get("data-src", ""))
            alt = (a.get("alt") or "")[:60]
            show = f"IMG {a.get('width','?')}x{a.get('height','?')} src={src[:100]} alt={alt}"
        elif tag == "a":
            show = f"A href={a.get('href','')[:80]} class={cls[:50]}"
        if show:
            self.lines.append("  " * self.depth + show)
            if tag in ("header", "footer", "main", "nav", "section", "aside", "article"):
                self.depth += 1
        if self.capture is None and tag in ("h1", "h2", "h3", "h4", "h5", "a", "span", "p", "div"):
            self.capture = tag
            self.capture_buf = []

    def handle_endtag(self, tag):
        if self.capture == tag and self.capture_buf:
            text = re.sub(r"\s+", " ", "".join(self.capture_buf)).strip()
            if text and len(text) > 1:
                self.lines.append("  " * self.depth + f"    >{text[:130]}")
            self.capture = None
            self.capture_buf = []
        if tag in ("header", "footer", "main", "nav", "section", "aside", "article") and self.depth > 0:
            self.depth -= 1

    def handle_data(self, data):
        if self.capture is not None:
            self.capture_buf.append(data)


for name in sorted(os.listdir(SRC_DIR)):
    if not name.endswith(".html"):
        continue
    path = os.path.join(SRC_DIR, name)
    if os.path.getsize(path) < 10000:
        continue
    with open(path, encoding="utf-8") as f:
        html = f.read()
    parser = Outline()
    parser.feed(html)
    out_path = os.path.join(OUT_DIR, name.replace(".html", ".txt"))
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(parser.lines) + "\nDONE\n")
    print(f"{name}: {len(parser.lines)} outline lines")
print("ALL DONE")
