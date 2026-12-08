import { TeamPage } from "@/components/sites/insidehighered/TeamPage";
import type { TeamData } from "@/components/sites/insidehighered/TextPage";
import teamData from "@/components/sites/insidehighered/content/text/team.json";

export default function TeamRoute() {
  return <TeamPage data={teamData as TeamData} />;
}
