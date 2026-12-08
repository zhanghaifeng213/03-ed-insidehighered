import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const texts = deepContent.texts as unknown as Record<string, TextData>;

export default function GroupSubscriptionsRoute() {
  const data = texts["group-subscriptions"];
  return <TextPage data={data ?? { title: "Group Subscriptions", blocks: [] }} />;
}
