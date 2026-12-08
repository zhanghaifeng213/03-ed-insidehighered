import { linkTo } from "./data";
import { opinionColumns, type OpinionEntry } from "./data";
import { SectionHeading, SectionTags } from "./shared";

function OpinionItem({ entry }: { entry: OpinionEntry }) {
  return (
    <div className="border-b border-[#d9d9d9] py-6 first:pt-0 last:border-b-0">
      {entry.image ? (
        <a href={linkTo(entry.href)} className="mb-4 block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={entry.image.src}
            alt={entry.image.alt}
            width={entry.image.width}
            height={entry.image.height}
            loading="lazy"
            className="block w-full"
          />
        </a>
      ) : null}
      <div className="mb-3 font-arial text-[13px] font-bold uppercase leading-[1.54] text-[#333333]">
        Opinion
      </div>
      <SectionTags tags={entry.tags} />
      <h4 className="m-0 text-[17px] font-semibold leading-[24px]">
        <a href={linkTo(entry.href)}>{entry.title}</a>
      </h4>
      <p className="mt-3 mb-3 text-base leading-6 text-[#555555] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] [overflow:hidden]">
        {entry.lead}
      </p>
      <p className="font-arial m-0 mb-0 text-xs leading-[18px] text-[#333333]">{entry.byline}</p>
    </div>
  );
}

// Opinion: three white card columns (Views / Columns / Career Advice), each
// holding a featured article plus two text-only entries.
export function OpinionColumns() {
  return (
    <section className="px-3 md:px-12 xl:px-[60px]">
      <SectionHeading title="Opinion" />
      <div className="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-[37px]">
        {opinionColumns.map((column) => (
          <div key={column.heading} className="ihe-card-panel px-[20px] pb-10 pt-[32px] md:px-[33px] md:pt-[30px]">
            <h3 className="ihe-heading-leftbar mb-6 font-arial text-2xl font-semibold leading-9">
              <a href={linkTo(column.href)}>{column.heading}</a>
            </h3>
            {column.entries.map((entry) => (
              <OpinionItem key={entry.title} entry={entry} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
