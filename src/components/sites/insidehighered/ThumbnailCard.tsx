import { linkTo } from "./data";
import type { ThumbnailSlide } from "./data";
import { SectionTags } from "./shared";

// Quick Takes / Deep Dives / Editors' Picks card
// (source: article.card-thumbnail — white card, image left, text right).
export function ThumbnailCard({ slide }: { slide: ThumbnailSlide }) {
  return (
    <article className="ihe-card-thumbnail w-[85%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
      <a href={linkTo(slide.href)} className="block self-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.image.src}
          alt={slide.image.alt}
          width={slide.image.width}
          height={slide.image.height}
          loading="lazy"
          className="block w-full"
        />
      </a>
      <div>
        <SectionTags tags={slide.tags} />
        <h3 className="ihe-card-thumbnail--title">
          <a href={linkTo(slide.href)}>{slide.title}</a>
        </h3>
      </div>
    </article>
  );
}
