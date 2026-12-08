import { linkTo } from "./data";
import { SectionTags } from "./shared";

export interface ContentImage {
  src: string;
  width?: number;
  height?: number;
  alt: string;
}

export interface ContentTag {
  label: string;
  href: string;
}

export interface SectionCard {
  image?: ContentImage;
  tags: ContentTag[];
  title: string;
  titleHref: string;
  lead?: string;
  byline?: string;
}

export interface PagerLink {
  label: string;
  href: string;
}

export interface SectionData {
  cards: SectionCard[];
  pager: PagerLink[] | null;
}

export function CardList({ cards }: { cards: SectionCard[] }) {
  return (
    <div>
      {cards.map((card, index) => (
        <article
          key={card.title + index}
          className={`flex flex-col gap-5 border-b border-[#d9d9d9] py-6 first:pt-0 last:border-b-0 md:flex-row md:py-8 ${
            card.image ? "" : "md:items-center"
          }`}
        >
          {card.image ? (
            <a href={linkTo(card.titleHref || card.tags[0]?.href || "#")} className="block shrink-0 md:w-[305px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image.src}
                alt={card.image.alt}
                width={card.image.width ?? 305}
                height={card.image.height ?? 203}
                loading="lazy"
                className="block h-auto w-full"
              />
            </a>
          ) : null}
          <div className="min-w-0 md:flex-1">
            <SectionTags tags={card.tags} />
            <h2 className="m-0 mb-2 font-arial text-[21px] font-semibold leading-[29px]">
              <a href={linkTo(card.titleHref || "#")}>{card.title}</a>
            </h2>
            {card.lead ? (
              <p className="m-0 text-base leading-6 text-[#555555] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] [overflow:hidden]">
                {card.lead}
              </p>
            ) : null}
            {card.byline ? (
              <p className="font-arial mt-3 mb-0 text-xs leading-[18px] text-[#333333]">{card.byline}</p>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function FilterBar({
  filterLabel,
  filters,
  sortLabel,
}: {
  filterLabel: string;
  filters: string[];
  sortLabel: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#d9d9d9] bg-white px-4 py-3">
      <div className="flex flex-wrap items-center gap-4">
        <span className="font-arial text-sm font-bold uppercase tracking-wide text-[#333333]">Filter &amp; Sort</span>
        <span className="font-arial text-sm font-bold text-[#868686]">{filterLabel}</span>
        <div className="flex items-center gap-4">
          {filters.map((f) => (
            <label key={f} className="font-arial flex items-center gap-1.5 text-sm text-[#555555]">
              <span aria-hidden="true" className="inline-block h-[14px] w-[14px] border border-[#d9d9d9] bg-white" />
              {f}
            </label>
          ))}
        </div>
      </div>
      <div className="font-arial flex items-center gap-3 text-sm text-[#868686]">
        <span className="font-bold uppercase">Sort by {sortLabel}</span>
        <span>Authored on</span>
        <span className="rounded border border-[#d9d9d9] px-2 py-0.5">Descending</span>
      </div>
    </div>
  );
}

export function NewsletterCard() {
  return (
    <div className="ihe-card-panel p-6">
      <h4 className="m-0 mb-3 font-arial text-xl font-semibold leading-7">Sign up for Newsletters</h4>
      <p className="m-0 mb-4 text-sm leading-6 text-[#555555]">
        Subscribe for free to Inside Higher Ed&apos;s newsletters, featuring the latest news, opinion and great new
        career advice delivered to your inbox daily.
      </p>
      <a
        href={linkTo("/form/newsletter")}
        className="inline-block rounded-lg border border-[#d9d9d9] bg-[#333333] px-4 py-2 font-arial text-[15px] font-semibold text-white transition-all hover:border-[#ee7523] hover:opacity-95"
      >
        Sign Up
      </a>
    </div>
  );
}

export function Pager({ pages }: { pages: PagerLink[] }) {
  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center gap-2">
      {pages.map((page, index) => {
        const current = page.label.toLowerCase().includes("current");
        return (
          <a
            key={index}
            href={linkTo(page.href)}
            aria-current={current ? "page" : undefined}
            className={`font-arial border border-[#d9d9d9] px-3 py-1.5 text-sm ${
              current ? "bg-[#333333] text-white" : "bg-white text-[#333333] hover:border-[#ee7523]"
            }`}
          >
            {page.label}
          </a>
        );
      })}
    </nav>
  );
}

// Listing page shared by every news/opinion/podcast section on the source site:
// filter bar, stacked article cards, pagination and a newsletter sidebar.
export function SectionPage({ data, title }: { data: SectionData; title: string }) {
  return (
    <main className="overflow-hidden">
      <h1 className="sr-only">{title}</h1>
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-10 px-3 py-8 md:flex-row md:px-12 xl:px-[60px]">
        <div className="min-w-0 md:w-7/12">
          <FilterBar filterLabel="Type" filters={["Article", "Podcast", "Report"]} sortLabel="Date" />
          <CardList cards={data.cards} />
          {data.pager ? <Pager pages={data.pager} /> : null}
        </div>
        <aside className="md:w-5/12">
          <NewsletterCard />
        </aside>
      </div>
    </main>
  );
}
