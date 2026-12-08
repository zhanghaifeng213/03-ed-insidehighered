import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";
import opinionData from "@/components/sites/insidehighered/content/sections/opinion.json";

export default function OpinionPage() {
  return <SectionPage data={opinionData as SectionData} title="Opinion" />;
}
