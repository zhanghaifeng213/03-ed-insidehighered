import { linkTo } from "./data";
import { podcasts } from "./data";

// Two podcast show cards, each with an 80px show icon and two episodes.
export function PodcastsSection() {
  return (
    <section className="px-3 md:px-12 xl:px-[60px]">
      <div className="flex flex-col gap-10 md:flex-row md:gap-5">
        {podcasts.map((show) => (
          <div key={show.title} className="ihe-card-panel flex-1 px-5 py-8 md:px-8">
            <div className="mb-4 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={show.image.src}
                alt={show.image.alt}
                width={show.image.width}
                height={show.image.height}
                loading="lazy"
              />
              <h3 className="m-0 font-arial text-2xl font-semibold leading-9">
                <a href={linkTo(show.href)}>{show.title}</a>
              </h3>
            </div>
            <ul className="m-0 list-none p-0">
              {show.episodes.map((episode) => (
                <li key={episode.title} className="mb-6 last:mb-0">
                  <h5 className="m-0 font-arial text-[18px] font-semibold leading-6">
                    <a href={linkTo(episode.href)}>{episode.title}</a>
                  </h5>
                  <p className="font-georgia mt-2 mb-0 text-base leading-6 text-[#555555]">{episode.lead}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
