import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import rightsData from "@/components/sites/insidehighered/content/text/rights.json";

export default function RightsRoute() {
  return <TextPage data={rightsData as TextData} />;
}
