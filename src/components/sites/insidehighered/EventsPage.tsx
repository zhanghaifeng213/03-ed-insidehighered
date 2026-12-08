import { linkTo } from "./data";

export interface EventItem {
  month?: string;
  day?: string;
  type?: string;
  title: string;
  href?: string;
  lead?: string;
  when?: string[];
  image?: { src: string; width: number; height: number; alt: string };
  registerHref?: string;
}

// Events & Webinars listing: date badge, type chip, title, description,
// schedule and a Register button per event.
export function EventsPage({ events }: { events: EventItem[] }) {
  return (
    <main className="overflow-hidden">
      <h1 className="sr-only">Events &amp; Webinars</h1>
      <div className="mx-auto max-w-screen-2xl px-3 py-8 md:px-12 xl:px-[60px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#d9d9d9] bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-arial text-sm font-bold uppercase tracking-wide text-[#333333]">Filter &amp; Sort</span>
            <span className="font-arial text-sm font-bold text-[#868686]">Event Type</span>
            <div className="flex items-center gap-4">
              {["Insider Webcast", "Vendor Webcast", "Virtual and In-Person Events", "Editorial Webcast"].map((f) => (
                <label key={f} className="font-arial flex items-center gap-1.5 text-sm text-[#555555]">
                  <span aria-hidden="true" className="inline-block h-[14px] w-[14px] border border-[#d9d9d9] bg-white" />
                  {f}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div>
          {events.map((event, index) => (
            <article
              key={event.title + index}
              className="flex flex-col gap-6 border-b border-[#d9d9d9] py-8 first:pt-0 last:border-b-0 md:flex-row"
            >
              <div className="flex items-center gap-4 md:w-[170px] md:shrink-0 md:flex-col md:items-start">
                <div className="border border-[#d9d9d9] px-4 py-2 text-center">
                  {event.month ? (
                    <div className="font-arial text-sm font-bold uppercase text-[#ee7523]">{event.month}</div>
                  ) : null}
                  {event.day ? <div className="font-arial text-2xl font-bold text-[#333333]">{event.day}</div> : null}
                </div>
                {event.registerHref ? (
                  <a
                    href={event.registerHref}
                    className="inline-block rounded-lg border border-[#d9d9d9] bg-[#333333] px-4 py-2 font-arial text-sm font-semibold text-white transition-all hover:border-[#ee7523] hover:opacity-95"
                  >
                    Register now
                  </a>
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                {event.type ? (
                  <div className="font-arial mb-2 text-[13px] font-bold uppercase leading-[1.54] text-[#333333]">
                    {event.type}
                  </div>
                ) : null}
                <h2 className="m-0 mb-2 font-arial text-[21px] font-semibold leading-[29px]">
                  {event.href ? <a href={linkTo(event.href)}>{event.title}</a> : event.title}
                </h2>
                {event.lead ? <p className="m-0 mb-3 text-base leading-6 text-[#555555]">{event.lead}</p> : null}
                {event.when && event.when.length > 0 ? (
                  <ul className="font-arial m-0 flex list-none flex-wrap gap-x-4 p-0 text-sm text-[#868686]">
                    {event.when.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {event.image ? (
                <div className="shrink-0 md:w-[252px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={event.image.src}
                    alt={event.image.alt}
                    width={event.image.width}
                    height={event.image.height}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={linkTo("/events/archive")}
            className="inline-block rounded-lg border border-[#d9d9d9] bg-[#333333] px-5 py-3 font-arial text-[15px] font-semibold text-white transition-all hover:border-[#ee7523] hover:opacity-95"
          >
            View Past Events &amp; Webinars
          </a>
        </div>
      </div>
    </main>
  );
}
