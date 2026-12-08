import { linkTo, type Tag } from "./data";

// Section/category tag pair with the thin underline (first tag bold 13px,
// second 12px, orange fill on hover — .ihe-tag-link rules in globals.css).
export function SectionTags({ tags }: { tags: Tag[] }) {
  return (
    <div className="mb-2 flex items-baseline gap-[12.4px]">
      {tags.map((tag, index) => (
        <a
          key={tag.label}
          href={linkTo(tag.href)}
          className={`ihe-tag-link ${index === 0 ? "ihe-tag-link--primary" : "ihe-tag-link--secondary"}`}
        >
          {tag.label}
        </a>
      ))}
    </div>
  );
}

export function SectionHeading({ title, dark = false }: { title: string; dark?: boolean }) {
  return (
    <h2 className={`ihe-heading-line2 ${dark ? "ihe-heading-line2--dark" : ""}`}>
      <span>{title}</span>
    </h2>
  );
}
