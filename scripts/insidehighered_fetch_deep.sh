#!/usr/bin/env bash
# Fetch every page in raw/pages/fetchlist.txt into raw/pages/deep/ and write a
# manifest JSON mapping path -> file -> kind.
set -u
BASE="https://www.insidehighered.com"
LIST="docs/research/insidehighered/raw/pages/deep/fetchlist2.txt"
DEST="docs/research/insidehighered/raw/pages/deep2"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
mkdir -p "$DEST"

manifest="$DEST/manifest2.jsonl"
: > "$manifest"

ok=0; skip=0; fail=0
while IFS='|' read -r path name kind; do
  kind="${kind%$'\r'}"
  [ -z "$path" ] && continue
  file="$DEST/$name.html"
  if [ -s "$file" ]; then
    skip=$((skip+1))
  else
    if curl -sSL -m 60 -A "$UA" -f "$BASE/$path" -o "$file"; then
      ok=$((ok+1))
    else
      rm -f "$file"
      echo "FAIL $path"
      fail=$((fail+1))
      continue
    fi
  fi
  printf '{"path":"%s","file":"%s","kind":"%s"}\n' "$path" "$name" "$kind" >> "$manifest"
done < "$LIST"

echo "ok=$ok skip=$skip fail=$fail"
