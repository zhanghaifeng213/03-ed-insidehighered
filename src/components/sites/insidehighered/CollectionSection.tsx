import { linkTo } from "./data";
import { collection } from "./data";
import { SectionTags } from "./shared";

// Dark #333 series collection (Apprenticeships): intro body, two primary
// stories side by side, then three thumbnail rows.
export function CollectionSection() {
  return (
    <section className="ihe-on-dark bg-[#333333] px-3 py-[60px] text-white md:px-12 md:py-[100px] xl:px-[60px]">
      <h2 className="ihe-heading-line2 ihe-heading-line2--dark">
        <span>{collection.title}</span>
      </h2>
      <div className="font-georgia mb-[46px] max-w-[880px] text-base leading-[26px] text-[#d9d9d9] md:text-lg">
        <p>{collection.body}</p>
      </div>

      <div className="grid gap-[33px] md:grid-cols-2">
        {collection.primary.map((story) => (
          <div key={story.title}>
            <a href={linkTo(story.href)} className="mb-4 block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.image.src}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                loading="lazy"
                className="block w-full"
              />
            </a>
            <SectionTags tags={story.tags} />
            <h3 className="m-0 mb-3 font-arial text-[21px] font-semibold leading-[29px]">
              <a href={linkTo(story.href)}>{story.title}</a>
            </h3>
            <p className="font-georgia m-0 text-base leading-6 text-[#d9d9d9] md:text-lg md:leading-[30px]">{story.lead}</p>
          </div>
        ))}
      </div>

      <div className="mt-[33px]">
        {collection.secondary.map((story) => (
          <div
            key={story.title}
            className="mb-6 flex gap-5 border-b border-[#d9d9d9] pb-6 last:mb-0 last:border-b-0"
          >
            <a href={linkTo(story.href)} className="block shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.image.src}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                loading="lazy"
              />
            </a>
            <div>
              <SectionTags tags={story.tags} />
              <h3 className="m-0 mb-2 font-arial text-[18px] font-semibold leading-6">
                <a href={linkTo(story.href)}>{story.title}</a>
              </h3>
              <p className="font-arial m-0 text-xs leading-[18px] text-[#d9d9d9]">{story.lead}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
