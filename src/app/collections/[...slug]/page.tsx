import { notFound } from "next/navigation";
import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const sections = deepContent.sections as unknown as Record<string, SectionData & { title: string }>;

export function generateStaticParams() {
  return Object.keys(sections)
    .filter((key) => key.startsWith("/collections/"))
    .map((key) => ({ slug: key.replace("/collections/", "").split("/") }));
}

export const dynamicParams = false;

export default async function CollectionRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const section = sections[`/collections/${slug.join("/")}`];
  if (!section) {
    notFound();
  }
  return <SectionPage data={{ cards: section.cards, pager: section.pager }} title={section.title} />;
}
