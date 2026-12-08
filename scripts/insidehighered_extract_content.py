"""Extract structured content from fetched IHE pages into JSON files.

Outputs to src/components/sites/insidehighered/content/:
  sections/<name>.json   listing pages (news, categories, opinion hubs, podcasts)
  articles/<name>.json   full article pages
  text/<name>.json       text pages (about, history, terms, ...)
  events.json, reports.json, team.json

Image URLs stay absolute here; scripts/insidehighered_localize_images.py
rewrites them to local paths after downloading.
"""
import json
import os
import re
import sys
from html import unescape
from html.parser import HTMLParser

SRC = "docs/research/insidehighered/raw/pages"
OUT = "src/components/sites/insidehighered/content"

os.makedirs(os.path.join(OUT, "sections"), exist_ok=True)
os.makedirs(os.path.join(OUT, "articles"), exist_ok=True)
os.makedirs(os.path.join(OUT, "text"), exist_ok=True)


def clean(text):
    return unescape(re.sub(r"\s+", " ", text or "")).strip()


def strip_tags(html):
    """Plain text, keeping nothing."""
    html = re.sub(r"<[^>]+>", " ", html)
    return clean(html)


def abs_url(href):
    if not href:
        return href
    if href.startswith("http") or href.startswith("#") or href.startswith("javascript"):
        return href
    return "https://www.insidehighered.com" + href


def attr(pattern, html, name=1):
    m = re.search(pattern, html, re.S)
    return m.group(name) if m else None


# ---------------------------------------------------------------- section pages

def heading_link(html, tag="h2"):
    """First <a href> inside the first <tag> block: returns (href, text) or None."""
    m = re.search(rf"<{tag}[^>]*>(.*?)</{tag}>", html, re.S)
    if not m:
        return None
    inner = m.group(1)
    a = re.search(r'<a href="([^"]+)"[^>]*>(.*?)</a>', inner, re.S)
    if not a:
        return None
    return abs_url(a.group(1)), strip_tags(a.group(2))


def extract_cards(html, limit=None):
    """Cards from views-row chunks."""
    cards = []
    chunks = re.split(r'<div class="views-row">', html)
    for chunk in chunks[1:]:
        chunk = chunk.split("<nav")
        chunk = chunk[0] if chunk else chunk
        card = {}
        img = re.search(
            r'<img[^>]*src="([^"]+)"[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*alt="([^"]*)"',
            chunk, re.S)
        if not img:
            img = re.search(r'<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"', chunk, re.S)
            if img:
                card["image"] = {"src": abs_url(img.group(1)), "alt": unescape(img.group(2))}
        else:
            card["image"] = {
                "src": abs_url(img.group(1)),
                "width": int(img.group(2)),
                "height": int(img.group(3)),
                "alt": unescape(img.group(4)),
            }
        tag_block = re.search(r'class="article-section-tag">(.*?)</div>', chunk, re.S)
        tags = []
        if tag_block:
            for m in re.finditer(r'<a href="([^"]+)"[^>]*>([^<]+)', tag_block.group(1)):
                tags.append({"label": clean(m.group(2)), "href": abs_url(m.group(1))})
        card["tags"] = tags
        title = heading_link(chunk, "h2")
        if title:
            card["titleHref"] = title[0]
            card["title"] = title[1]
        lead = re.search(r'class="content-field_lead[^"]*">\s*<p[^>]*>(.*?)</p>', chunk, re.S)
        if lead:
            card["lead"] = strip_tags(lead.group(1))
        byline = re.search(r'class="list-byline"[^>]*>(.*?)</p>', chunk, re.S)
        if byline:
            card["byline"] = strip_tags(byline.group(1))
        if card.get("title"):
            cards.append(card)
        if limit and len(cards) >= limit:
            break
    return cards


def extract_pager(html):
    nav = re.search(r'<nav[^>]*class="pager"[^>]*>(.*?)</nav>', html, re.S)
    if not nav:
        return None
    block = nav.group(1)
    pages = []
    for m in re.finditer(r'<a href="(\?page=\d+|[^"]*)"[^>]*>((?:(?!</a>).)*?)</a>', block, re.S):
        label = strip_tags(m.group(2))
        href = m.group(1)
        pages.append({"label": label, "href": abs_url(href)})
    return pages[:12]


def do_section(name, html):
    return {
        "cards": extract_cards(html),
        "pager": extract_pager(html),
    }


# ---------------------------------------------------------------- article pages

def balanced_div(html, start_idx):
    """Return substring from start_idx through the closing tag of the div that
    opens at start_idx (start_idx must point at '<div')."""
    depth = 0
    i = start_idx
    for m in re.finditer(r"<div\b|</div>", html[start_idx:], re.S):
        if m.group(0) == "<div":
            depth += 1
        else:
            depth -= 1
        if depth == 0:
            i = start_idx + m.end()
            return html[start_idx:i]
    return html[start_idx:start_idx + 200000]


ALLOWED_TAGS = re.compile(
    r"</?(a|em|strong|b|i|br)\b[^>]*>|<img[^>]*>|<figure[^>]*>|</figure>|<figcaption[^>]*>|</figcaption>",
    re.I)


def simplify_inline(html):
    """Keep only safe inline tags; make links absolute."""
    def fix_href(m):
        return 'href="' + abs_url(m.group(1)) + '"'

    html = re.sub(r'href="([^"]*)"', fix_href, html)
    html = re.sub(r"</?(?!a\b|em\b|strong\b|b\b|i\b|br\b)[a-zA-Z][^>]*>", " ", html)
    html = re.sub(r"\s+", " ", html)
    return html.strip()


def extract_body_blocks(body_html):
    """Walk body HTML: p -> paragraph (html), h2/h3 -> subhead, figure -> image,
    ihe-list widget -> link list."""
    blocks = []
    # ad slots and scripts must not leak in
    body_html = re.sub(r'<div id="js-dfp-tag[^"]*">.*?</div>', " ", body_html, flags=re.S)
    body_html = re.sub(r"<script.*?</script>", " ", body_html, flags=re.S)
    body_html = re.sub(r'<div class="paragraph--type--ad-slot.*?</div>', " ", body_html, flags=re.S)
    # drop inline "Most Popular" cross-link widgets (source-site chrome)
    body_html = re.sub(r'<div class="ihe-list--container.*?</ul>\s*</div>', " ", body_html, flags=re.S)
    for m in re.finditer(r"<(p|h2|h3|figure)\b[^>]*>(.*?)</\1>", body_html, re.S):
        tag, inner = m.group(1).lower(), m.group(2)
        if tag == "figure":
            img = re.search(r'<img[^>]*src="([^"]+)"[^>]*?(?:width="(\d+)")?[^>]*?(?:height="(\d+)")?[^>]*alt="([^"]*)"', inner, re.S)
            caption = re.search(r"<figcaption[^>]*>(.*?)</figcaption>", inner, re.S)
            if img:
                blocks.append({
                    "type": "image",
                    "src": abs_url(img.group(1)),
                    "alt": unescape(img.group(4) or ""),
                    "caption": strip_tags(caption.group(1)) if caption else None,
                })
            continue
        text_html = simplify_inline(inner)
        if not text_html:
            continue
        if tag in ("h2", "h3"):
            blocks.append({"type": tag, "text": strip_tags(inner)})
        else:
            blocks.append({"type": "p", "html": text_html})
    return blocks


def do_article(name, html):
    title = attr(r'<h1 class="node-title[^"]*">(.*?)</h1>', html)
    lead = re.search(r'class="node-lead[^"]*">\s*<p[^>]*>(.*?)</p>', html, re.S)
    authors = re.findall(r'class="ihe-byline__author"[^>]*>([^<]+)</a>', html)
    date_long = attr(r'class="ihe-byline__date-long">([^<]+)<', html)
    date_short = attr(r'class="ihe-byline__date-short">([^<]+)<', html)
    body_start = html.find('class="field field--name-body')
    body_html = ""
    if body_start != -1:
        div_idx = html.rfind("<div", 0, body_start)
        body_html = balanced_div(html, div_idx)
    blocks = extract_body_blocks(body_html)
    # hero image from article--featured-image (img + caption + credit)
    hero = None
    mhero = re.search(r'<div class="article--featured-image">(.*?)</div>\s*</div>', html, re.S)
    if mhero:
        chunk = mhero.group(1)
        img = re.search(r'<img[^>]*src="([^"]+)"[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*alt="([^"]*)"', chunk, re.S)
        if img:
            caption = re.search(r'field--name-field-featured-image-caption[^>]*>\s*<p[^>]*>(.*?)</p>', chunk, re.S)
            credit = re.search(r'field--name-field-source[^>]*>\s*<p[^>]*>(.*?)</p>', chunk, re.S)
            hero = {
                "src": abs_url(img.group(1)),
                "width": int(img.group(2)),
                "height": int(img.group(3)),
                "alt": unescape(img.group(4)),
                "caption": strip_tags(caption.group(1)) if caption else None,
                "credit": strip_tags(credit.group(1)) if credit else None,
            }
    # next story card
    nxt = None
    mnext = re.search(r'<div class="article--next-story">(.*?)<div class="article--more-from-section">', html, re.S)
    if mnext:
        chunk = mnext.group(1)
        t = heading_link(chunk, "h3")
        img = re.search(r'<img[^>]*src="([^"]+)"', chunk)
        if t:
            nxt = {
                "title": t[1],
                "href": t[0],
                "image": abs_url(img.group(1)) if img else None,
            }
    # more-from-section cards
    more = []
    more_label = None
    mmore = re.search(r'<div class="article--more-from-section">(.*?)<footer', html, re.S)
    if mmore:
        chunk = mmore.group(1)
        lbl = re.search(r"<span>More from (.*?)</span>", chunk)
        more_label = clean(lbl.group(1)) if lbl else None
        for row in re.finditer(r'<div class="related-content-item">(.*?)(?=<div class="related-content-item">|$)', chunk, re.S):
            rc = row.group(1)
            t = heading_link(rc, "h3")
            img = re.search(r'<img[^>]*src="([^"]+)"', rc)
            read = re.search(r"(\d+\s*min\s*read)", rc)
            if t:
                more.append({
                    "title": t[1],
                    "href": t[0],
                    "image": abs_url(img.group(1)) if img else None,
                    "readTime": clean(read.group(1)) if read else None,
                })
        more = more[:3]
    return {
        "title": clean(title or ""),
        "lead": strip_tags(lead.group(1)) if lead else None,
        "authors": [clean(a) for a in authors],
        "dateLong": clean(date_long) if date_long else None,
        "dateShort": clean(date_short) if date_short else None,
        "hero": hero,
        "body": blocks,
        "next": nxt,
        "moreLabel": more_label,
        "more": more,
    }


# ---------------------------------------------------------------- text pages

def do_text(name, html):
    title = strip_tags(attr(r"<h1[^>]*>(.*?)</h1>", html))
    # body = node content after h1; take article region if present
    art = re.search(r"<article\b.*?</article>", html, re.S)
    region = art.group(0) if art else html
    region = re.sub(r"<script.*?</script>", " ", region, flags=re.S)
    region = re.sub(r'<div id="js-dfp-tag[^"]*">.*?</div>', " ", region, flags=re.S)
    region = re.sub(r'<div class="paragraph--type--ad-slot.*?</div>', " ", region, flags=re.S)
    blocks = []
    seen_intro_style = False
    for m in re.finditer(r"<(h1|h2|h3|p|li)\b[^>]*>(.*?)</\1>", region, re.S):
        tag, inner = m.group(1).lower(), m.group(2)
        text_html = simplify_inline(inner)
        if not text_html:
            continue
        if tag == "h1" and not seen_intro_style:
            seen_intro_style = True
            continue  # page title handled separately
        if tag in ("h2", "h3"):
            blocks.append({"type": tag, "text": strip_tags(inner)})
        elif tag == "li":
            blocks.append({"type": "li", "html": text_html})
        else:
            blocks.append({"type": "p", "html": text_html})
    return {"title": clean(title or ""), "blocks": blocks}


def do_team(html):
    data = do_text("team", html)
    people = []
    for m in re.finditer(
        r'<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>\s*(?:</[^>]+>\s*)*<[^>]+>\s*([^<]+,\s*[^<]+)<',
        html, re.S):
        people.append({"image": abs_url(m.group(1)), "alt": unescape(m.group(2)), "caption": clean(m.group(3))})
    data["people"] = people
    return data


# ---------------------------------------------------------------- events / reports

def do_events(html):
    events = []
    region = re.search(r"<main\b.*?</main>", html, re.S)
    region = region.group(0) if region else html
    chunks = re.split(r'<div class="card-upcoming-event">', region)
    for raw in chunks[1:]:
        chunk = raw.split("<nav")[0]
        ev = {}
        month = re.search(r'class="event-month"[^>]*>\s*([A-Za-z]+)', chunk)
        day = re.search(r'class="event-day"[^>]*>\s*(\d+)', chunk)
        if month:
            ev["month"] = clean(month.group(1))
        if day:
            ev["day"] = clean(day.group(1))
        etype = re.search(r'<span class="event-type">\s*([^<]+?)\s*</span>', chunk)
        if etype:
            ev["type"] = clean(etype.group(1))
        t = heading_link(chunk, "h2")
        if t:
            ev["href"] = t[0]
            ev["title"] = t[1]
        lead = re.search(r'<div class="event-lead">(.*?)</div>\s*<ul', chunk, re.S)
        if lead:
            paras = re.findall(r"<p[^>]*>(.*?)</p>", lead.group(1), re.S)
            texts = [strip_tags(p) for p in paras if strip_tags(p)]
            if texts:
                ev["lead"] = texts[0]
        when = re.search(r'<ul class="event-datetime">(.*?)</ul>', chunk, re.S)
        if when:
            ev["when"] = [clean(li) for li in re.findall(r"<li>([^<]+)</li>", when.group(1))]
        img = re.search(r'<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"', chunk, re.S)
        if img:
            ev["image"] = {"src": abs_url(img.group(1)), "alt": unescape(img.group(2))}
        reg = re.search(r'<a href="(https://access\.ihenow\.com[^"]+)"[^>]*>\s*Register now', chunk)
        if reg:
            ev["registerHref"] = reg.group(1)
        if ev.get("title"):
            events.append(ev)
    return {"events": events}


def do_reports(html):
    reports = []
    region = re.search(r"<main\b.*?</main>", html, re.S)
    region = region.group(0) if region else html
    for m in re.finditer(r'<div class="views-row">(.*?)(?=<div class="views-row">|<nav)', region, re.S):
        chunk = m.group(1)
        rep = {}
        img = re.search(r'<img[^>]*src="([^"]+)"[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*alt="([^"]*)"', chunk, re.S)
        if img:
            rep["image"] = {"src": abs_url(img.group(1)), "width": int(img.group(2)), "height": int(img.group(3)), "alt": unescape(img.group(4))}
        t = heading_link(chunk, "h2")
        if t:
            rep["href"] = t[0]
            rep["title"] = t[1]
        lead = re.search(r"class=\"content-field_lead[^\"]*\"[^>]*>(.*?)</div>", chunk, re.S)
        if lead:
            rep["lead"] = strip_tags(lead.group(1))
        if rep.get("title"):
            reports.append(rep)
    return {"reports": reports}


# ---------------------------------------------------------------- main

PAGES = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}

SECTION_PAGES = {
    "news": "news", "news-deep-dives": "news/deep-dives", "news-quick-takes": "news/quick-takes",
    "news-government": "news/government", "news-faculty": "news/faculty-issues",
    "news-business": "news/business", "news-students": "news/students",
    "news-admissions": "news/admissions", "news-tech": "news/tech-innovation",
    "news-faculty-hub": "news/faculty", "news-diversity": "news/diversity",
    "news-institutions": "news/institutions", "news-governance": "news/governance",
    "news-workplace": "news/workplace", "news-global": "news/global",
    "student-success": "student-success", "opinion": "opinion",
    "opinion-views": "opinion/views", "opinion-columns": "opinion/columns",
    "opinion-career-advice": "opinion/career-advice", "opinion-letters": "opinion/letters",
    "podcasts": "podcasts",
}
ARTICLE_PAGES = {
    "article-auburn": "auburn-lands-3-big-blows",
    "article-taylor": "black-student-priority-removed",
    "article-snhu": "how-nimble-snhu-disrupted-higher-ed",
}
TEXT_PAGES = ["about", "history", "work-us", "rights", "terms", "privacy"]


def load(name):
    with open(os.path.join(SRC, name + ".html"), encoding="utf-8") as f:
        return f.read()


def dump(path, data):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print("wrote", path)


if __name__ == "__main__":
    for name in SECTION_PAGES:
        data = do_section(name, load(name))
        dump(f"sections/{name}.json", data)

    for name in ARTICLE_PAGES:
        dump(f"articles/{name}.json", do_article(name, load(name)))

    for name in TEXT_PAGES:
        dump(f"text/{name}.json", do_text(name, load(name)))

    dump("text/team.json", do_team(load("team")))
    dump("events.json", do_events(load("events")))
    dump("reports.json", do_reports(load("reports")))
    print("EXTRACTION DONE")
