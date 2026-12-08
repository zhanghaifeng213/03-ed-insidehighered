import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import privacyData from "@/components/sites/insidehighered/content/text/privacy.json";

export default function PrivacyRoute() {
  return <TextPage data={privacyData as TextData} />;
}
