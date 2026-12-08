import { EventsPage, type EventItem } from "@/components/sites/insidehighered/EventsPage";
import deepContent from "@/components/sites/insidehighered/content/deep-content.json";

const eventsPages = deepContent.eventsPages as unknown as Record<string, { events: EventItem[] }>;

export default function EventsArchiveRoute() {
  const data = eventsPages["/events/archive"];
  return <EventsPage events={data?.events ?? []} />;
}
