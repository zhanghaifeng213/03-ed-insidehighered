import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import workUsData from "@/components/sites/insidehighered/content/text/work-us.json";

export default function WorkUsRoute() {
  return <TextPage data={workUsData as TextData} />;
}
