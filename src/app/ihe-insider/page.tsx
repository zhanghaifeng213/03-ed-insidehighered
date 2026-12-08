import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const texts = deepContent.texts as unknown as Record<string, TextData>;

export default function InsiderRoute() {
  const data = texts["ihe-insider"];
  return <TextPage data={data ?? { title: "Insider Dashboard", blocks: [] }} />;
}
