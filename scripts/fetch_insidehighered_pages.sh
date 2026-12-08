#!/usr/bin/env bash
# Fetch all candidate pages for the multi-page clone into raw/pages/.
set -u
BASE="https://www.insidehighered.com"
DEST="docs/research/insidehighered/raw/pages"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
mkdir -p "$DEST"

pages=(
  "news|news"
  "news/deep-dives|news-deep-dives"
  "news/quick-takes|news-quick-takes"
  "news/government|news-government"
  "news/faculty-issues|news-faculty"
  "news/business|news-business"
  "news/students|news-students"
  "news/admissions|news-admissions"
  "news/tech-innovation|news-tech"
  "news/faculty|news-faculty-hub"
  "news/diversity|news-diversity"
  "news/institutions|news-institutions"
  "news/governance|news-governance"
  "news/workplace|news-workplace"
  "news/global|news-global"
  "student-success|student-success"
  "opinion|opinion"
  "opinion/views|opinion-views"
  "opinion/columns|opinion-columns"
  "opinion/career-advice|opinion-career-advice"
  "opinion/letters|opinion-letters"
  "podcasts|podcasts"
  "events|events"
  "reports|reports"
  "search|search"
  "subscription|subscription"
  "about|about"
  "team|team"
  "form/contact|contact"
  "our-history|history"
  "work-us|work-us"
  "marketing-solutions|marketing-solutions"
  "privacy|privacy"
  "terms-of-service|terms"
  "rights-and-permissions|rights"
  "news/faculty/tenure/2026/12/07/auburn-lands-3-big-blows-faculty-professors-say|article-auburn"
  "news/diversity/race-ethnicity/2026/12/04/black-student-priority-removed-taylor-scholarships|article-taylor"
  "news/tech-innovation/teaching-learning/2026/12/07/how-nimble-snhu-disrupted-higher-ed|article-snhu"
)

fail=0
for e in "${pages[@]}"; do
  path="${e%%|*}"
  name="${e##*|}"
  if curl -sS -m 60 -A "$UA" -f "$BASE/$path" -o "$DEST/$name.html"; then
    printf "OK   %-24s %s bytes\n" "$name" "$(wc -c < "$DEST/$name.html")"
  else
    printf "FAIL %-24s %s\n" "$name" "$path"
    fail=1
  fi
done
exit $fail
