# insidehighered.com Homepage — Page Brief

Source: https://www.insidehighered.com/ (Drupal 10, custom "ihe" theme, Tailwind utilities, Swiper, mmenu off-canvas).
Captured 2026-12-07. Raw DOM: `raw/home.html`; CSS: `raw/main.css` (456KB), `raw/theme.css`; outline: `raw/outline.txt`.
Screenshots: `docs/design-references/insidehighered/src-*.png`.

## Route map

| Source | Local | Template |
| --- | --- | --- |
| `/` (front page) | `/` | homepage sections (`src/app/page.tsx`) |
| `/news` | `/news` | SectionPage (`sections/news.json`) |
| `/news/deep-dives`, `/news/quick-takes`, `/news/government`, `/news/faculty-issues`, `/news/business`, `/news/students`, `/news/admissions`, `/news/tech-innovation`, `/news/faculty`, `/news/diversity`, `/news/institutions`, `/news/governance`, `/news/workplace`, `/news/global` | same paths | SectionPage via `src/app/news/[section]` (`sections/news-*.json`) |
| `/student-success` | `/student-success` | SectionPage |
| `/opinion` | `/opinion` | SectionPage |
| `/opinion/views`, `/opinion/columns`, `/opinion/career-advice`, `/opinion/letters` | same paths | SectionPage via `src/app/opinion/[section]` |
| `/podcasts` | `/podcasts` | SectionPage |
| `/events` | `/events` | EventsPage (`events.json`) |
| `/reports` | `/reports` | ReportsPage (`reports.json`) |
| `/search` | `/search` | SearchPage (client UI; query hands off to source) |
| `/subscription` | `/subscription` | SubscriptionPage |
| `/about`, `/our-history`, `/work-us`, `/privacy`, `/terms-of-service`, `/rights-and-permissions` | same paths | TextPage (`text/*.json`) |
| `/team` | `/team` | TeamPage (`text/team.json`, 27 staff) |
| 3 representative articles (Auburn tenure, Breonna Taylor scholarships, SNHU book) | same source pathnames | ArticlePage via `src/app/news/[...slug]` (`articles/*.json`) |

Every other source URL (the ~8,000 remaining articles, sub-category indexes, /form/contact, external careers site) keeps pointing at `https://www.insidehighered.com` via the `linkTo()` mapping in `data.ts`.

## Full inner-page expansion (2026-12-08, "所有内页")

- Deep clone round 1: 216 pages (`raw/pages/deep/`) — complete section taxonomy (122 listings), 89 articles, 6 finite pages.
- Deep clone round 2: 605 pages (`raw/pages/deep2/`) — 51 author pages (10 author slugs 404 on the source itself and stay external), 7 event detail pages, 7 report detail pages, 1 collection page (Student Voice 2025), 549 second-hop articles (every article referenced by a cloned page, including "More from"/"Next Story" rails).
- `scripts/insidehighered_extract_deep2.py` merges everything into `content/deep-content.json` (164 sections / 638 articles / 3 texts / event details) and regenerates `content/local-routes.json` (836 local paths, consumed by `linkTo()`).
- Routes: `/news/[...slug]`, `/opinion/[...slug]`, `/podcasts/[...slug]` catch-alls (taxonomy → SectionPage, article → ArticlePage), `/author/[slug]` ×41, `/events/[...slug]` ×7, `/reports/[...slug]` ×7, `/collections/[...slug]`, `/events/archive`, `/group-subscriptions`, `/membership`, `/ihe-insider`.
- 2,115 images localized under `public/sites/insidehighered/images/pages/`.
- Final `npm run check`: exit 0, 0 errors/warnings, **839 static pages** prerendered.

## Still pointing at the source (unavoidable)

- The article archive beyond the cloned set (~8,300 pages of listing pagination and tens of thousands of older articles — the /news pager alone reports 8,322 pages) and `/form/contact` + `/form/newsletter` (Piano-protected 403), plus genuinely external sites (careers, recruiters, solutions, Times Higher Education).

## Design tokens

- Fonts: `'Helvetica Neue', Arial, sans-serif` body; `Arial` headings/UI labels; `Georgia` lead/deck paragraphs. No webfonts.
- Body text: #333; 18px/32px desktop, 16px/26px mobile.
- Colors: orange accent `#EE7523` (hover `#C96A1E`), header/footer bg `#333` (footer/header class says bg-black → #333), near-black text `#1A1A1A`, grays `#555`, `#868686`, `#888`, hairlines `#D9D9D9` / `#E6E6E4`, cream `#FDF5EE`, panel `#F7F7F5`, tan `#FFF6E9`, Tailwind grays: text-gray-800 `#1F2937`, text-gray-500 `#6B7280`, border-gray-300 `#D1D5DB`.
- Container: `.container.max-w-screen-2xl` (Tailwind container; 1536 cap) with 60px side padding desktop, 12–48px below xl.
- Section headings `h2.heading-line2`: Arial 1.5rem/36px w600 #333; text span bg-white pr-[12px] z-10 over 2px #D9D9D9 line (::after right:12px).
- Tag links (`.ihe-tag--item`, `.article-section-tag`): first = Arial 13px w600, second = 12px; both #333 with `box-shadow: inset 0 -1.2px 0 #d9d9d9`; hover: bg #EE7523, white text, px 5px.
- Category nav links: Arial w600 14px #333, pb 3px, orange underline via `box-shadow: inset 0 -1.2px 0 #ee7523`, no text-decoration; row height 70px, space-around.
- Buttons: `.button--primary` bg #333 white text radius .5rem border #D9D9D9, hover border #EE7523 + opacity .95. "View All News": border-2 #D1D5DB rounded-md text-lg #6B7280, hover bg-black text-white.

## Page structure (top → bottom)

1. **Header** `header#header-main` bg #333 (`bg-black` class = #333 in theme). Row 79px desktop / 70px mobile, container px-[60px]/[12px]. Left: logo.svg 90×44. Right (desktop): search icon → `/search`, Subscribe pill (border #D9D9D9, radius ~6px), "Log In", hamburger (2 bars). Mobile: search, Subscribe, Log In, hamburger. Scrolled state: compact black bar, only logo + search visible (sticky).
2. **Category nav** `#block-homemenu` sticky top-[70px] z-20 shadow bg-white px-[28px]: News / Deep Dives / Quick Takes / Government / Faculty / Business / Students / Admissions / Tech & Innovation / Student Success / Career Advice (space-around, 70px tall, orange underlines). Hidden on mobile.
3. **Billboard ad** "Advertisement" label + 970×250 slot (out of scope → neutral gray placeholder).
4. **Hero** `.paragraph--type--home-hero` flex gap-[34px] px-[60px] pt-[48px] mb-[50px]. col1 41.67% max-529: featured card (img 529×353 mb-2, tags Faculty/Tenure, h2 30px/42px w700 #1F2937, Georgia deck #868686 18px) then border-t #E5E7EB + centered "View All News". col2 25% max-305: img 529×353, tags Diversity/Race & Ethnicity, h3.featured-story-title 18px/24px w600; hr mt-4 mb-2. col3 33.33% max-417: white card `.article-lists-wrapper` radius .5rem shadow `0 4px 14px #d9d9d9` padding 30px 33px 40px; 4 entries (article-section-tag, h4 16px w600-ish, lead summary 16px/24px clamp-3) with thin dividers; native ads skipped.
5. **Quick Takes** `.section-content_slider`: h2.heading-line2 + prev/next circular arrows; 3 cards (`.card-thumbnail`: white, radius .5rem, padding 40px 32px, grid 41.2%/58.8% gap 26px, shadow `0 4px 14px rgba(51,51,51,.2)`) — img 192×129 + tag + h3 18px/24px w600. Desktop ≈3 per view; slider (source Swiper).
6. **Subscribe panel**: bg #F7F7F5, border-t-[3px] #EE7523, py-56 px-40; inner max-w-[1100px] grid 2 cols gap-56. Left: h2 32px w800 #1A1A1A, p #555, price card (white, border #E6E6E4, rounded-lg: $119 44px w800 + /year), orange button "Subscribe for $119/year" (hover #C96A1E), group-pricing line 13px #888 + orange link. Right: 4 white cards with 40px cream circle + orange stroke SVG icon, 15px bold title, 14px #555 text. (Exact markup captured — reproduce 1:1.)
7. **Leaderboard ad #1** (970×90 placeholder).
8. **Opinion** `.section-3_column_article_lists`: h2.heading-line2; grid 3 cols gap-[37px]; each column = white card (radius .5rem shadow #d9d9d9, padding 30px 33px 40px) with h3.heading-leftbar (border-left 3px #EE7523 pl-12, 1.5rem w600) linking Views/Columns/Career Advice; entries: first has img 416×278; each has "OPINION" label (13px w700 uppercase) + tags + h4 (17px w600?) + deck (16px/24px, clamp 3) + byline (Arial 12px #333). Dividers #D9D9D9 between entries.
9. **Deep Dives** slider — same pattern as Quick Takes (3 cards).
10. **Leaderboard ad #2**.
11. **Resources** `.section-card_group`: h2.heading-line2; 4 `.card-teaser` slides (max-w 304): img 305×305 square + h3 + p + link (Learn More/Visit Campus/View All). Slider row.
12. **Podcasts** `.section-podcasts`: two white cards side by side (radius .5rem shadow #d9d9d9 padding 32px 20px): show icon 80×80 + h3 (title link), ul of 2 episodes: h5 title 18px w600 + Georgia-ish lead #868686? (lead p 16px). Shows: The Key Podcast (podcast-show.png), Campus (podcast-campus.png). Native ad #3 skipped.
13. **Leaderboard ad #3**.
14. **Editors' Picks** slider — same as Quick Takes (3 cards).
15. **Collection: Apprenticeships** `.section-collection`: dark #333 panel `.collection-teaser` (padding 60px 60px desktop): h2.heading-line2 (span bg #333 white text, line #868686), collection-body Georgia 18px/26px #D9D9D9 (max ~2/3 width); grid: 2 primary articles (644×430 imgs, side-by-side, tags + h3 white 21px? + lead #D9D9D9 Georgia) + 3 `.article-list-with-image` rows (flex img 192×128 + text, dividers #D9D9D9? on dark use subtle border) — text white, leads #D9D9D9.
16. **More to Explore** `.section-vocabulary_section`: h2.heading-line2 mb-[37px]; 3 chip groups (4+4+3) `.card-chips-categories` grid-cols-4 gap-33/40: white cards (radius .5rem shadow `0 4px 14px rgba(0,0,0,.2)`, h-80): img 80×80 left + section-name 16px centered, link → section.
17. **Footer** `footer#footer` bg #333 text-white: `.footer-inner-wrapper` max-w-[1320px] py-79/72 mx-auto; `#footer-top` flex gap-35 border-b #868686 pb-60 mb-24: Company (w-2/5, h2.heading-line white + two ULs), Legal (w-30%), Newsletter (w-30%: tagline 14px #9CA3AF + white envelope button). Links: menu-item mb-14, Arial?, white 14px. `#footer-bottom` flex between: copyright + social icons (FB, X, IG, LinkedIn — white SVGs, gap 40px).

## Interactions

- Sticky: header compacts on scroll (only logo + search); category nav sticks at top-70px with shadow (desktop only).
- Off-canvas menu (hamburger): dark #333 right panel (mmenu dark-contrast): "MENU" label gray uppercase + X close; Subscribe; Find a Job ↗ (orange arrow); divider; NEWS label + categories with orange → arrows: Faculty, Students, Diversity, Admissions, Tech & Innovation, Business, Institutions, Governance, Government, Workplace, Global. Scrollable. Closes on X / overlay click. (Deeper submenu expansion not replicated — disclosed gap.)
- Carousels: arrows scroll rows (scroll-snap), 1 card per view mobile / 3 desktop (resources: 1/2/4).
- Tag link hover: orange bg + white text. button--primary hover: border orange, opacity .95. View All News hover: bg-black. Subscribe panel button hover #C96A1E. Nav card links: whole card clickable via title link (source behavior).
- Cookiebot consent dialog, Piano login/subscription modals, live ads, search page: out of scope.

## Asset map (source → local, all under `/sites/insidehighered/images/`)

37 files downloaded via `scripts/download_insidehighered_assets.sh`: logo.svg, podcast-show.png, hero-auburn/louisville.jpg, quick-{nih,nccu,ice}.jpg, opinion-{barista,tough-love,career}.jpg, deep-{colleges,ai-witch-hunt,ai-college}.jpg, editors-{syllabus,small-world,phd}.jpg, res-{subscription,campus,events,data}, podcast-campus.png, coll-{wish-list,rural,job-education,revolution,apprentice}, chip-*.png ×11. All verified as real images with expected dimensions.

## Remaining gaps / out of scope

- Google ad slots (billboard/leaderboard) rendered as neutral gray placeholders with the "Advertisement" label; native in-feed ads (hero col2 bottom, right rail, podcasts) omitted.
- Cookiebot dialog, Piano paywall/login, newsletter preferences modal, institutional-access tooltip logic not replicated.
- Off-canvas submenu expansion (arrow → submenu page) simplified to the captured top level.
- Live Swiper autoplay/loop behavior replaced by native scroll-snap with arrow controls (same visual result).

## Verification (2026-12-07)

- `npm run check` (lint + typecheck + production build): exit 0, 0 warnings.
- Rendered comparison at 1440px, section by section against source captures (header/nav, billboard, hero, Quick Takes, subscribe panel, Opinion, Deep Dives, Resources, Podcasts, Editors' Picks, collection, More to Explore, footer) — reference PNGs in `docs/design-references/insidehighered/`.
- Functional checks via browser evaluate: off-canvas opens/closes (X + Escape, body scroll lock + restore), header compacts on scroll and restores at top, category nav sticky, mobile slider rows scrollable (desktop rows exactly fit 3 cards, like the source), mobile header shows Search/Subscribe/Log In/Menu as on the source.

## Multi-page expansion (2026-12-08)

- 30+ local routes: every nav/section/opinion landing page, podcasts, events, reports, search, subscription, about/team/history/work-us + legal pages, 3 full articles.
- Content pipeline: `scripts/fetch_insidehighered_pages.sh` → `scripts/insidehighered_page_outlines.py` → `scripts/insidehighered_extract_content.py` (raw HTML → content JSON) → `scripts/insidehighered_localize_images.py` (142 images downloaded, JSON srcs rewritten to `/sites/insidehighered/images/pages/`).
- Rendered spot checks: /news, /news/government, article page, /podcasts, /events, /reports, /subscription, /about, /team, /search, /opinion, /student-success — all render with real content and local assets.
