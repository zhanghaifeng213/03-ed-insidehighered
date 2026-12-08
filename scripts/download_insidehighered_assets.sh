#!/usr/bin/env bash
# Download all images used by the insidehighered.com homepage clone.
# Source URL path -> public/sites/insidehighered/images/<local name>
set -u
BASE="https://www.insidehighered.com"
DEST="public/sites/insidehighered/images"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
mkdir -p "$DEST"

entries=(
  "/themes/custom/ihe/logo.svg|logo.svg"
  "/themes/custom/ihe/assets/images/podcast-show.png|podcast-show.png"
  "/sites/default/files/styles/image_529_x_353/public/2026-12/Auburn_University_color_block.jpg?itok=R4dtI68O|hero-auburn.jpg"
  "/sites/default/files/styles/image_529_x_353/public/2026-12/University_of_louisville_GettyImages-657510492_edit.jpg?itok=HPnRvCTl|hero-louisville.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2025-09/GettyImages-2213974147.jpg?itok=9tNNGPvm|quick-nih.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-12/GettyImages-2232629816.jpg?itok=5MaoXbhw|quick-nccu.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-12/GettyImages-2275813446.jpg?itok=I9h5-n9j|quick-ice.jpg"
  "/sites/default/files/styles/image_416_x_278/public/2026-12/GettyImages-2169342128.jpg?itok=W7KlaR2p|opinion-barista.jpg"
  "/sites/default/files/styles/image_416_x_278/public/2026-02/Tough_Love_logo.jpg?itok=MCZcFynQ|opinion-tough-love.jpg"
  "/sites/default/files/styles/image_416_x_278/public/2026-12/GettyImages-2232311442%20%281%29.jpg?itok=VWtNUmFi|opinion-career.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-12/Empty_Classroom_Orange_Gray_GettyImages-2240820258_edit.jpg?itok=lKGFzK--|deep-colleges.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-11/Good_Bad_AI_Influence_2.jpg?itok=NSw3i10i|deep-ai-witch-hunt.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-11/Student_Library_Laptop_GettyImages-2187877065_edit.jpg?itok=EN8tnEwK|deep-ai-college.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-11/Syllabus_under_light_review.jpg?itok=t2gdOQC2|editors-syllabus.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2025-08/small_world_art__final_.jpg?itok=CuhUUXjB|editors-small-world.jpg"
  "/sites/default/files/styles/image_193_x_129/public/2026-11/GettyImages-1497302622.jpg?itok=Xoy5bZv-|editors-phd.jpg"
  "/sites/default/files/styles/image_305_x_305/public/2023-04/GettyImages-1350474131.jpg?itok=ruXugg9X|res-subscription.jpg"
  "/sites/default/files/styles/image_305_x_305/public/2023-03/Campus_Getty_2.png?itok=zHRKNyLW|res-campus.png"
  "/sites/default/files/styles/image_305_x_305/public/2023-04/GettyImages-1343770970.jpg?itok=kULHz-t_|res-events.jpg"
  "/sites/default/files/styles/image_305_x_305/public/2023-04/GettyImages-1356070782.jpg?itok=c2Xl4uXT|res-data.jpg"
  "/sites/default/files/styles/image_80_x_80/public/2023-07/CampusPodcast.png?itok=RcKDYJeM|podcast-campus.png"
  "/sites/default/files/styles/image_644_x_430/public/2026-06/apprenticeship_story_5_light_cloud.jpg?itok=xObQyvap|coll-wish-list.jpg"
  "/sites/default/files/styles/image_644_x_430/public/2026-05/apprenticeship_story_4_collage_large_s.png?itok=eKmKQnhR|coll-rural.png"
  "/sites/default/files/styles/image_192_x_128/public/2026-04/Apprenticeship_PS_feature.jpg?itok=FHV50_YE|coll-job-education.jpg"
  "/sites/default/files/styles/image_192_x_128/public/2026-03/apprenticeship_story_2_collage_large.png?itok=CeqEcMlM|coll-revolution.png"
  "/sites/default/files/styles/image_192_x_128/public/2026-02/apprenticeship_collage_large_0.jpg?itok=fYtufecB|coll-apprentice.jpg"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Faculty%20Issues_01_B.png?itok=Yi_Roczx|chip-faculty.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Students_01_B.png?itok=yQypw3DF|chip-students.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Diversity_01_B.png?itok=gN663dZU|chip-diversity.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Admissions_01_B.png?itok=npfpsOPN|chip-admissions.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Leadership_01_B.png?itok=b5E65f7U|chip-governance.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Tech-%26-Inno_01_B.png?itok=NaH9x3iv|chip-tech.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Business_02_B.png?itok=Jhf1_gfL|chip-business.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Government_01_B.png?itok=gYx-Py64|chip-government.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Global_01_B.png?itok=w4UKXzGf|chip-global.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Institutions_01_B.png?itok=Pzv6ZW8B|chip-institutions.png"
  "/sites/default/files/styles/image_80_x_80/public/2023-02/Workplace_01_B.png?itok=mBiIYIEv|chip-workplace.png"
)

fail=0
for e in "${entries[@]}"; do
  src="${e%%|*}"
  out="${e##*|}"
  if curl -sS -m 60 -A "$UA" -f "$BASE$src" -o "$DEST/$out"; then
    printf "OK   %-24s %s bytes\n" "$out" "$(wc -c < "$DEST/$out")"
  else
    printf "FAIL %-24s %s\n" "$out" "$src"
    fail=1
  fi
done
exit $fail
