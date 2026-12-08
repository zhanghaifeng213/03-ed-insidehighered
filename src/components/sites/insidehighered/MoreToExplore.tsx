import { linkTo } from "./data";
import { categoryChips } from "./data";
import { SectionHeading } from "./shared";

// "More to Explore": rows of white category chips (80px image + centered name).
export function MoreToExplore() {
  return (
    <section className="bg-white px-3 pb-16 pt-2 md:px-12 xl:px-[60px]">
      <SectionHeading title="More to Explore" />
      <div className="flex flex-col gap-10">
        {categoryChips.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-[33px] sm:gap-y-10 lg:grid-cols-4"
          >
            {row.map((chip) => (
              <a
                key={chip.label}
                href={linkTo(chip.href)}
                className="relative flex h-20 items-center overflow-hidden rounded-lg bg-white shadow-[0_4px_14px_rgba(0,0,0,0.2)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chip.image.src}
                  alt={chip.image.alt}
                  width={chip.image.width}
                  height={chip.image.height}
                  loading="lazy"
                  className="absolute left-0 top-0 h-20 w-20 object-cover"
                />
                <span className="flex w-full items-center justify-center pl-[88px] pr-7 text-center text-[1.125rem] font-semibold leading-6 text-[#333333]">
                  {chip.label}
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
