import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";

import deepDivesData from "@/components/sites/insidehighered/content/sections/news-deep-dives.json";
import quickTakesData from "@/components/sites/insidehighered/content/sections/news-quick-takes.json";
import governmentData from "@/components/sites/insidehighered/content/sections/news-government.json";
import facultyData from "@/components/sites/insidehighered/content/sections/news-faculty.json";
import businessData from "@/components/sites/insidehighered/content/sections/news-business.json";
import studentsData from "@/components/sites/insidehighered/content/sections/news-students.json";
import admissionsData from "@/components/sites/insidehighered/content/sections/news-admissions.json";
import techData from "@/components/sites/insidehighered/content/sections/news-tech.json";
import facultyHubData from "@/components/sites/insidehighered/content/sections/news-faculty-hub.json";
import diversityData from "@/components/sites/insidehighered/content/sections/news-diversity.json";
import institutionsData from "@/components/sites/insidehighered/content/sections/news-institutions.json";
import governanceData from "@/components/sites/insidehighered/content/sections/news-governance.json";
import workplaceData from "@/components/sites/insidehighered/content/sections/news-workplace.json";
import globalData from "@/components/sites/insidehighered/content/sections/news-global.json";

const SECTIONS: Record<string, { data: SectionData; title: string }> = {
  "deep-dives": { data: deepDivesData as SectionData, title: "Deep Dives" },
  "quick-takes": { data: quickTakesData as SectionData, title: "Quick Takes" },
  government: { data: governmentData as SectionData, title: "Government" },
  "faculty-issues": { data: facultyData as SectionData, title: "Faculty" },
  business: { data: businessData as SectionData, title: "Business" },
  students: { data: studentsData as SectionData, title: "Students" },
  admissions: { data: admissionsData as SectionData, title: "Admissions" },
  "tech-innovation": { data: techData as SectionData, title: "Tech & Innovation" },
  faculty: { data: facultyHubData as SectionData, title: "Faculty" },
  diversity: { data: diversityData as SectionData, title: "Diversity" },
  institutions: { data: institutionsData as SectionData, title: "Institutions" },
  governance: { data: governanceData as SectionData, title: "Governance" },
  workplace: { data: workplaceData as SectionData, title: "Workplace" },
  global: { data: globalData as SectionData, title: "Global" },
};

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export const dynamicParams = false;

export default async function NewsSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const entry = SECTIONS[section];
  return <SectionPage data={entry.data} title={entry.title} />;
}
