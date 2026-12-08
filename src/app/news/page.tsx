import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";
import newsData from "@/components/sites/insidehighered/content/sections/news.json";

export default function NewsPage() {
  return <SectionPage data={newsData as SectionData} title="News" />;
}
