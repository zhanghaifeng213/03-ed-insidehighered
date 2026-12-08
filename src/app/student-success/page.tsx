import { SectionPage, type SectionData } from "@/components/sites/insidehighered/SectionPage";
import studentSuccessData from "@/components/sites/insidehighered/content/sections/student-success.json";

export default function StudentSuccessPage() {
  return <SectionPage data={studentSuccessData as SectionData} title="Student Success" />;
}
