import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import termsData from "@/components/sites/insidehighered/content/text/terms.json";

export default function TermsRoute() {
  return <TextPage data={termsData as TextData} />;
}
