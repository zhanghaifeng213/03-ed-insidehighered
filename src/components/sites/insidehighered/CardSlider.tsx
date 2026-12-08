"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

interface CardSliderProps {
  title: string;
  children: ReactNode;
}

// Horizontal snap carousel with the source's circular arrow buttons sitting on
// the heading rule (Swiper replaced by native scroll — same visual result).
export function CardSlider({ title, children }: CardSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild;
    const step = first instanceof HTMLElement ? first.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <h2 className="ihe-heading-line2">
          <span>{title}</span>
        </h2>
        <div className="absolute right-0 top-0 flex h-[36px] items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label={`Previous ${title}`}
            className="rounded-full border border-[#d9d9d9] bg-white p-[10px] leading-none text-[#868686] hover:text-[#ee7523]"
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label={`Next ${title}`}
            className="rounded-full border border-[#d9d9d9] bg-white p-[10px] leading-none text-[#868686] hover:text-[#ee7523]"
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        className="ihe-no-scrollbar -mx-3 flex snap-x snap-mandatory gap-5 overflow-x-auto px-3 pb-2 md:mx-0 md:px-0"
      >
        {children}
      </div>
    </div>
  );
}
