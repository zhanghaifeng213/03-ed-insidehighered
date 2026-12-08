import { ReportsPage, type ReportItem } from "@/components/sites/insidehighered/ReportsPage";
import reportsData from "@/components/sites/insidehighered/content/reports.json";

export default function ReportsRoute() {
  return <ReportsPage reports={reportsData.reports as ReportItem[]} />;
}
