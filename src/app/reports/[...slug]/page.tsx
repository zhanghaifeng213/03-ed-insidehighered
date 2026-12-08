import { notFound } from "next/navigation";
import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const reportDetails = deepContent.reportDetails as unknown as Record<string, TextData>;

export function generateStaticParams() {
  return Object.keys(reportDetails).map((path) => ({
    slug: path.replace("/reports/", "").split("/"),
  }));
}

export const dynamicParams = false;

export default async function ReportDetailRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const data = reportDetails[`/reports/${slug.join("/")}`];
  if (!data) {
    notFound();
  }
  return <TextPage data={data} />;
}
