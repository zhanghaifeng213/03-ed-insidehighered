import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import aboutData from "@/components/sites/insidehighered/content/text/about.json";

export default function AboutRoute() {
  return <TextPage data={aboutData as TextData} />;
}
