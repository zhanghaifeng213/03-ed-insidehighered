"""Extract a compact structural outline of the saved IHE homepage HTML.

Reads docs/research/insidehighered/raw/home.html and writes a section-by-section
outline (headings, links, card text, image urls, key classes) to stdout so it can
be redirected into a page brief file.

Run with:  python -I scripts/insidehighered_outline.py
"""
import re
import sys
from html.parser import HTMLParser

SRC = "docs/research/insidehighered/raw/home.html"
OUT = "docs/research/insidehighered/raw/outline.txt"

with open(SRC, encoding="utf-8") as f:
    html = f.read()

_dest = open(OUT, "w", encoding="utf-8")


def print(*args, **kwargs):  # noqa: A001 - shadow builtin to force utf-8 file output
    _dest.write(" ".join(str(a) for a in args) + "\n")


class Outline(HTMLParser):
    """Print a shallow outline: containers, headings, links, images, text."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.stack = []  # (tag, attrs) entries
        self.capture = None  # tag collecting text
        self.capture_buf = []
        self.max_depth = 44

    def handle_starttag(self, tag, attrs):
        if self.depth < self.max_depth:
            a = dict(attrs)
            ident = ""
            if tag in ("header", "footer", "main", "nav", "section", "aside"):
                ident = tag + " "
            cls = a.get("class", "")
            idv = a.get("id", "")
            show = None
            if tag in ("header", "footer", "main", "nav", "section", "aside"):
                show = f"{tag} id={idv} class={cls[:110]}"
            elif tag in ("h1", "h2", "h3", "h4"):
                show = tag.upper() + " [start]"
            elif tag == "img":
                src = a.get("src", a.get("data-src", ""))
                alt = (a.get("alt") or "")[:70]
                show = f"IMG {a.get('width','?')}x{a.get('height','?')} src={src[:110]} alt={alt}"
            elif tag == "a" and self.depth < self.max_depth:
                show = f"A href={a.get('href','')[:90]} class={cls[:60]}"
            if show:
                print("  " * self.depth + show)
                if tag in ("header", "footer", "main", "nav", "section", "aside"):
                    self.stack.append((tag, idv))
                    self.depth += 1
        if tag in ("h1", "h2", "h3", "h4", "a", "span", "p", "div") and self.capture is None:
            self.capture = tag
            self.capture_buf = []

    def handle_endtag(self, tag):
        if self.capture == tag and self.capture_buf:
            text = re.sub(r"\s+", " ", "".join(self.capture_buf)).strip()
            if text and len(text) > 1:
                print("  " * self.depth + f"    >{text[:150]}")
            self.capture = None
            self.capture_buf = []
        if self.stack and self.depth > 0 and tag in ("header", "footer", "main", "nav", "section", "aside"):
            top = self.stack[-1]
            if (tag, top[1]) == top:
                self.stack.pop()
                self.depth -= 1

    def handle_data(self, data):
        if self.capture is not None:
            self.capture_buf.append(data)


out = Outline()
out.feed(html)
print("DONE")
