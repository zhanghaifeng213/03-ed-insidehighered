import { deepParams, DeepRoute } from "@/components/sites/insidehighered/DeepRoute";

export function generateStaticParams() {
  return deepParams("opinion");
}

export const dynamicParams = false;

export default async function OpinionDeepRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  return <DeepRoute prefix="opinion" slug={slug} />;
}
