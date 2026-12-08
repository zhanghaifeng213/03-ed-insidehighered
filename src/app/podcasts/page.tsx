import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";
import podcastsData from "@/components/sites/insidehighered/content/sections/podcasts.json";

export default function PodcastsPage() {
  return <SectionPage data={podcastsData as SectionData} title="Podcasts" />;
}
