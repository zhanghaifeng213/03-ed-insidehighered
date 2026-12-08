import { deepParams, DeepRoute } from "@/components/sites/insidehighered/DeepRoute";

export function generateStaticParams() {
  return deepParams("podcasts");
}

export const dynamicParams = false;

export default async function PodcastsDeepRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  return <DeepRoute prefix="podcasts" slug={slug} />;
}
