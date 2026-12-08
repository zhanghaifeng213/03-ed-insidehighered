import { notFound } from "next/navigation";
import { SectionPage, type SectionData } from "./SectionPage";
import { ArticlePage, type ArticleData } from "./ArticlePage";
import deepContent from "./content/deep-content.json";

interface DeepSection extends SectionData {
  title: string;
}

const sections = deepContent.sections as unknown as Record<string, DeepSection>;
const articles = deepContent.articles as unknown as Record<string, ArticleData>;

// Shared lookup for the deep-clone catch-all routes: a path either maps to a
// section listing or to a full article, both served from deep-content.json.
export function DeepRoute({ prefix, slug }: { prefix: string; slug: string[] }) {
  const path = `/${prefix}/${slug.join("/")}`;
  const section = sections[path];
  if (section) {
    return <SectionPage data={{ cards: section.cards, pager: section.pager }} title={section.title} />;
  }
  const article = articles[path];
  if (article) {
    return <ArticlePage data={article} tags={article.tags ?? []} />;
  }
  notFound();
}

export function deepParams(prefix: string): Array<{ slug: string[] }> {
  const keys = [
    ...Object.keys(sections),
    ...Object.keys(articles),
  ].filter((key) => key.startsWith(`/${prefix}/`));
  return keys.map((key) => ({ slug: key.slice(prefix.length + 2).split("/") }));
}
