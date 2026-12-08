import { notFound } from "next/navigation";
import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const eventDetails = deepContent.eventDetails as unknown as Record<string, TextData>;

export function generateStaticParams() {
  return Object.keys(eventDetails).map((path) => ({
    slug: path.replace("/events/", "").split("/"),
  }));
}

export const dynamicParams = false;

export default async function EventDetailRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const data = eventDetails[`/events/${slug.join("/")}`];
  if (!data) {
    notFound();
  }
  return <TextPage data={data} />;
}
