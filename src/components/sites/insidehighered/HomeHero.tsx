import { heroFeatured, heroList, heroMain, linkTo } from "./data";
import { SectionTags } from "./shared";

// Homepage hero: featured story (left), secondary story (middle),
// white list card (right). Column proportions from the source theme:
// 41.67%/max 529 · 25%/max 305 · 33.33%/max 417, gap 34px, side padding 60px.
export function HomeHero() {
  return (
    <section className="mb-[50px] px-3 pt-6 md:px-12 md:pt-12 xl:px-[60px]">
      <div className="flex flex-col gap-5 md:flex-row md:gap-[34px]">
        {/* Column 1: featured story + View All News */}
        <div className="md:w-[41.67%] md:max-w-[529px] md:shrink-0">
          <article>
            <a href={heroFeatured.href} className="mb-2 block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroFeatured.image.src}
                alt={heroFeatured.image.alt}
                width={heroFeatured.image.width}
                height={heroFeatured.image.height}
                loading="eager"
                className="block w-full"
              />
            </a>
            <SectionTags tags={heroFeatured.tags} />
            <h2 className="font-arial text-[26px] font-bold leading-[1.2] text-[#1f2937] md:text-3xl md:leading-[42px]">
              <a href={heroFeatured.href}>{heroFeatured.title}</a>
            </h2>
            <div className="font-georgia mt-3 text-base leading-6 text-[#868686] md:text-lg md:text-[1.125rem] md:leading-7">
              <p>{heroFeatured.lead}</p>
            </div>
          </article>
          <div className="mt-5 border-t border-[#e5e7eb] text-center">
            <a
              href={linkTo("/news")}
              className="mt-5 inline-block rounded-md border-2 border-[#d1d5db] px-3 py-1.5 text-lg text-[#6b7280] transition-all duration-200 ease-in hover:border-black hover:bg-black hover:text-white"
            >
              View All News
            </a>
          </div>
        </div>

        {/* Column 2: secondary story */}
        <div className="md:w-1/4 md:max-w-[305px] md:shrink-0">
          <article className="border-b border-[#d9d9d9] pb-10">
            <a href={heroMain.href} className="mb-2 block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroMain.image.src}
                alt={heroMain.image.alt}
                width={heroMain.image.width}
                height={heroMain.image.height}
                loading="lazy"
                className="block w-full"
              />
            </a>
            <SectionTags tags={heroMain.tags} />
            <h3 className="mb-0 text-[18px] font-semibold leading-6">
              <a href={heroMain.href}>{heroMain.title}</a>
            </h3>
          </article>
        </div>

        {/* Column 3: white list card */}
        <div className="md:w-1/3 md:max-w-[417px] md:min-w-0 md:flex-1">
          <div className="ihe-card-panel px-[20px] pb-10 pt-[32px] md:px-[33px] md:pt-[30px]">
            {heroList.map((item) => (
              <div key={item.title} className="border-b border-[#d9d9d9] py-6 first:pt-0 last:border-b-0">
                <SectionTags tags={item.tags} />
                <h4 className="m-0 text-[17px] font-semibold leading-[24px]">
                  <a href={item.href}>{item.title}</a>
                </h4>
                <p className="mt-3 mb-3 text-base leading-6 text-[#555555] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] [overflow:hidden]">
                  {item.lead}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
