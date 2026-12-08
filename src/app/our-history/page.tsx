import { TextPage, type TextData } from "@/components/sites/insidehighered/TextPage";
import historyData from "@/components/sites/insidehighered/content/text/history.json";

export default function HistoryRoute() {
  return <TextPage data={historyData as TextData} />;
}
