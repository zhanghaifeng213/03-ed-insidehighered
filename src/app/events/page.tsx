import { EventsPage, type EventItem } from "@/components/sites/insidehighered/EventsPage";
import eventsData from "@/components/sites/insidehighered/content/events.json";

export default function EventsRoute() {
  return <EventsPage events={eventsData.events as EventItem[]} />;
}
