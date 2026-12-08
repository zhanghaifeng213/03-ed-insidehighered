import { linkTo } from "./data";
import { SectionTags } from "./shared";
import { NewsletterCard, type ContentTag } from "./SectionPage";

export interface ArticleBodyBlock {
  type: "p" | "h2" | "h3" | "image" | "list";
  html?: string;
  text?: string;
  src?: string;
  alt?: string;
  caption?: string | null;
  title?: string | null;
  items?: { text: string; href: string }[];
}

export interface ArticleData {
  title: string;
  lead?: string | null;
  authors: string[];
  dateLong?: string | null;
  dateShort?: string | null;
  tags?: ContentTag[];
  hero?: {
    src: string;
    width?: number;
    height?: number;
    alt: string;
    caption?: string | null;
    credit?: string | null;
  } | null;
  body: ArticleBodyBlock[];
  next?: { title: string; href: string; image?: string | null } | null;
  moreLabel?: string | null;
  more: { title: string; href: string; image?: string | null; readTime?: string | null }[];
}

function ThumbRow({
  image,
  title,
  href,
  readTime,
}: {
  image?: string | null;
  title: string;
  href: string;
  readTime?: string | null;
}) {
  return (
    <div className="flex gap-[19px] py-5">
      {image ? (
        <a href={linkTo(href)} className="block shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" width={192} height={128} loading="lazy" />
        </a>
      ) : null}
      <div className="min-w-0">
        <h3 className="m-0 font-arial text-[18px] font-semibold leading-6">
          <a href={linkTo(href)}>{title}</a>
        </h3>
        {readTime ? <p className="font-arial m-0 mt-2 text-xs leading-[18px] text-[#868686]">{readTime}</p> : null}
      </div>
    </div>
  );
}

// Article page: title/lead/byline, hero with caption+credit, sanitized body
// blocks, then the source's "Next Story" / "More from" rails.
export function ArticlePage({ data, tags }: { data: ArticleData; tags?: ContentTag[] }) {
  return (
    <main className="overflow-hidden">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-10 px-3 py-8 md:flex-row md:px-12 xl:px-[60px]">
        <article className="min-w-0 md:w-7/12">
          {tags && tags.length > 0 ? <SectionTags tags={tags} /> : null}
          <h1 className="font-arial m-0 mb-3 text-[26px] font-semibold leading-[34px] text-[#333333] md:text-[2.25rem] md:leading-[42px]">
            {data.title}
          </h1>
          {data.lead ? (
            <div className="font-georgia mb-4 text-lg leading-7 text-[#555555]">
              <p>{data.lead}</p>
            </div>
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#d9d9d9] pb-4">
            {data.authors.length > 0 ? (
              <p className="font-arial m-0 text-sm text-[#333333]">
                By{" "}
                {data.authors.map((author, index) => (
                  <span key={author}>
                    {index > 0 ? " and " : ""}
                    <span className="font-semibold">{author}</span>
                  </span>
                ))}
              </p>
            ) : null}
            {data.dateLong ? (
              <p className="font-arial m-0 text-sm text-[#868686]">{data.dateLong}</p>
            ) : null}
          </div>

          {data.hero ? (
            <figure className="m-0 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.hero.src}
                alt={data.hero.alt}
                width={data.hero.width ?? 650}
                height={data.hero.height ?? 433}
                className="block h-auto w-full"
              />
              {data.hero.caption ? (
                <figcaption className="mt-2 text-[13px] leading-5 text-[#555555]">{data.hero.caption}</figcaption>
              ) : null}
              {data.hero.credit ? (
                <p className="m-0 text-[12px] leading-5 text-[#868686]">{data.hero.credit}</p>
              ) : null}
            </figure>
          ) : null}

          <div>
            {data.body.map((block, index) => {
              if (block.type === "p") {
                return (
                  <p
                    key={index}
                    className="mb-5 mt-0 text-[18px] leading-8 text-[#333333]"
                    dangerouslySetInnerHTML={{ __html: block.html ?? "" }}
                  />
                );
              }
              if (block.type === "h2" || block.type === "h3") {
                return (
                  <h2
                    key={index}
                    className="font-arial m-0 mb-4 mt-8 text-[21px] font-semibold leading-[29px]"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "image") {
                return (
                  <figure key={index} className="m-0 mb-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={block.src} alt={block.alt ?? ""} className="block h-auto w-full" />
                    {block.caption ? (
                      <figcaption className="mt-2 text-[13px] leading-5 text-[#555555]">{block.caption}</figcaption>
                    ) : null}
                  </figure>
                );
              }
              if (block.type === "list") {
                return (
                  <div key={index} className="ihe-card-panel my-6 px-6 py-5">
                    {block.title ? (
                      <h2 className="ihe-heading-line2 mt-0">
                        <span>{block.title}</span>
                      </h2>
                    ) : null}
                    <ul className="m-0 list-none space-y-3 p-0">
                      {(block.items ?? []).map((item) => (
                        <li key={item.text} className="border-b border-[#d9d9d9] pb-3 last:border-b-0 last:pb-0">
                          <a href={linkTo(item.href)} className="text-[17px] leading-6 text-[#333333]">
                            {item.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              return null;
            })}
          </div>

          {data.next ? (
            <section className="mt-10">
              <h2 className="ihe-heading-line2">
                <span>Next Story</span>
              </h2>
              <ThumbRow
                image={data.next.image}
                title={data.next.title}
                href={data.next.href}
              />
            </section>
          ) : null}

          {data.more.length > 0 ? (
            <section className="mt-10">
              <h2 className="ihe-heading-line2">
                <span>More from {data.moreLabel}</span>
              </h2>
              <div className="divide-y divide-[#d9d9d9]">
                {data.more.map((item) => (
                  <ThumbRow key={item.title} image={item.image} title={item.title} href={item.href} readTime={item.readTime} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="md:w-5/12">
          <NewsletterCard />
        </aside>
      </div>
    </main>
  );
}
