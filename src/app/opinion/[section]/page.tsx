import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";

import viewsData from "@/components/sites/insidehighered/content/sections/opinion-views.json";
import columnsData from "@/components/sites/insidehighered/content/sections/opinion-columns.json";
import careerAdviceData from "@/components/sites/insidehighered/content/sections/opinion-career-advice.json";
import lettersData from "@/components/sites/insidehighered/content/sections/opinion-letters.json";

const SECTIONS: Record<string, { data: SectionData; title: string }> = {
  views: { data: viewsData as SectionData, title: "Views" },
  columns: { data: columnsData as SectionData, title: "Columns" },
  "career-advice": { data: careerAdviceData as SectionData, title: "Career Advice" },
  letters: { data: lettersData as SectionData, title: "Letters" },
};

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export const dynamicParams = false;

export default async function OpinionSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const entry = SECTIONS[section];
  return <SectionPage data={entry.data} title={entry.title} />;
}
