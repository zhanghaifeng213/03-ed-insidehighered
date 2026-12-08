import { resources } from "./data";
import { CardSlider } from "./CardSlider";

// Resources: four square-image teaser cards in a slider row.
export function ResourcesSlider() {
  return (
    <section className="px-3 md:px-12 xl:px-[60px]">
      <CardSlider title="Resources">
        {resources.map((card) => (
          <div
            key={card.title}
            className="w-[85%] max-w-[304px] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[304px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.image.src}
              alt={card.image.alt}
              width={card.image.width}
              height={card.image.height}
              loading="lazy"
              className="block w-full"
            />
            <div className="mt-4">
              <h3 className="mb-2 font-arial text-[21px] font-semibold leading-[29px]">{card.title}</h3>
              <p className="mb-3 mt-0 text-base leading-6 text-[#555555]">{card.text}</p>
              <a
                href={card.href}
                className="font-arial text-[15px] font-semibold text-[#333333] underline decoration-[#d9d9d9] underline-offset-4 hover:text-[#ee7523]"
              >
                {card.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </CardSlider>
    </section>
  );
}
