import { deepParams, DeepRoute } from "@/components/sites/insidehighered/DeepRoute";

export function generateStaticParams() {
  return deepParams("news");
}

export const dynamicParams = false;

export default async function NewsDeepRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  return <DeepRoute prefix="news" slug={slug} />;
}
