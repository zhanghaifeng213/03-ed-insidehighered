import { TextPage, type TeamData } from "./TextPage";

// Meet the Team page: intro copy followed by the staff photo grid.
export function TeamPage({ data }: { data: TeamData }) {
  return (
    <TextPage data={{ title: data.title, blocks: data.blocks.filter((b) => b.type !== "li") }}>
      {data.people.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {data.people.map((person) => (
            <figure key={person.caption + person.image} className="m-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.image}
                alt={person.alt || person.caption}
                loading="lazy"
                className="block aspect-square w-full object-cover"
              />
              <figcaption className="mt-2 font-arial text-[15px] leading-6 text-[#333333]">{person.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </TextPage>
  );
}
