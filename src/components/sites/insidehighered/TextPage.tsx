import type { ReactNode } from "react";

export interface TextBlock {
  type: "p" | "h2" | "h3" | "li";
  html?: string;
  text?: string;
}

export interface TextData {
  title: string;
  blocks: TextBlock[];
}

export interface TeamData extends TextData {
  people: { image: string; alt: string; caption: string }[];
}

// Consecutive <li> blocks render as one list, like the source's <ul>.
function groupLists(blocks: TextBlock[]): Array<{ kind: "single"; block: TextBlock } | { kind: "list"; items: TextBlock[] }> {
  const groups: Array<{ kind: "single"; block: TextBlock } | { kind: "list"; items: TextBlock[] }> = [];
  for (const block of blocks) {
    const last = groups[groups.length - 1];
    if (block.type === "li") {
      if (last && last.kind === "list") {
        last.items.push(block);
      } else {
        groups.push({ kind: "list", items: [block] });
      }
    } else {
      groups.push({ kind: "single", block });
    }
  }
  return groups;
}

// Generic text page (About, History, Privacy, Terms, ...). Children render
// below the text block, inside the same <main>.
export function TextPage({ data, children }: { data: TextData; children?: ReactNode }) {
  return (
    <main className="overflow-hidden">
      <div className="mx-auto max-w-screen-2xl px-3 py-10 md:px-12 xl:px-[60px]">
        <div className="mx-auto max-w-[857px]">
          <h1 className="font-arial m-0 mb-8 text-[30px] font-semibold leading-[40px] text-[#333333] md:text-[2.25rem] md:leading-[42px]">
            {data.title}
          </h1>
          <div>
            {groupLists(data.blocks).map((group, index) => {
              if (group.kind === "list") {
                return (
                  <ul key={index} className="m-0 mb-5 list-disc pl-6">
                    {group.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="mb-2 text-[17px] leading-7 text-[#333333]"
                        dangerouslySetInnerHTML={{ __html: item.html ?? "" }}
                      />
                    ))}
                  </ul>
                );
              }
              const block = group.block;
              if (block.type === "h2") {
                return (
                  <h2 key={index} className="font-arial m-0 mb-4 mt-8 text-[21px] font-semibold leading-[29px]">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={index} className="font-arial m-0 mb-3 mt-6 text-[18px] font-semibold leading-6">
                    {block.text}
                  </h3>
                );
              }
              return (
                <p
                  key={index}
                  className="mb-5 mt-0 text-[17px] leading-7 text-[#333333]"
                  dangerouslySetInnerHTML={{ __html: block.html ?? "" }}
                />
              );
            })}
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
