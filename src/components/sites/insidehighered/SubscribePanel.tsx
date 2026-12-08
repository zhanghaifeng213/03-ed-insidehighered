import { linkTo } from "./data";
import { BookIcon, FileTextIcon, ShieldIcon, UsersIcon } from "./icons";

const features = [
  {
    icon: BookIcon,
    title: "Daily News & Analysis",
    text: "Quality coverage of U.S. higher education institutions and the people and policies that shape them.",
  },
  {
    icon: UsersIcon,
    title: "Written by Higher Ed Journalists",
    text: "Reporters who build relationships with sources, ask tough questions and are committed to accurate coverage.",
  },
  {
    icon: FileTextIcon,
    title: "Deep Dives & Data",
    text: "Long-form reporting on the trends behind the headlines, grounded in evidence and expert perspectives.",
  },
  {
    icon: ShieldIcon,
    title: "Built for Higher Ed",
    text: "We serve the entire sector by reporting on every type of institution from selective wealthy universities to open-access colleges, their associations and the industries that support them.",
  },
];

// Subscription pitch panel — reproduced 1:1 from the source markup
// (bg #F7F7F5, 3px orange top border, price card + four feature cards).
export function SubscribePanel() {
  return (
    <section className="border-t-[3px] border-[#ee7523] bg-[#f7f7f5] px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-9 md:grid-cols-2 md:gap-14">
        <div className="max-w-[480px]">
          <h2 className="mb-4 text-[26px] font-extrabold leading-[1.2] tracking-[-0.3px] text-[#1a1a1a] md:text-[32px]">
            Higher ed needs rigorous, independent reporting. We deliver it.
          </h2>
          <p className="mb-3 text-base leading-[1.7] text-[#555555]">
            For more than 20 years, <em>Inside Higher Ed</em> has been the most trusted source of news and
            analysis for the higher education community. Subscribe to support our journalism.
          </p>
          <div className="mb-6 flex flex-wrap items-baseline gap-3 rounded-lg border border-[#e6e6e4] bg-white px-6 py-5">
            <span className="text-[44px] font-extrabold leading-none tracking-[-1px] text-[#1a1a1a]">$119</span>
            <span className="text-base font-normal text-[#555555]">/year</span>
          </div>
          <a
            href={linkTo("/subscribe")}
            className="inline-block rounded-[5px] bg-[#ee7523] px-9 py-[14px] text-[15px] font-bold tracking-[0.5px] text-white no-underline transition-colors duration-150 hover:bg-[#c96a1e]"
          >
            Subscribe for $119/year
          </a>
          <p className="mt-3 text-[13px] text-[#888888]">
            Need multiple subscriptions?{" "}
            <a
              href="https://solutions.insidehighered.com/institutional-subscription-library"
              className="font-semibold text-[#ee7523] no-underline hover:underline"
            >
              Ask about group pricing
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-lg border border-[#e6e6e4] bg-white px-6 py-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fdf5ee]">
                <feature.icon className="text-[#ee7523]" />
              </div>
              <div>
                <p className="mb-1 text-[15px] font-bold text-[#1a1a1a]">{feature.title}</p>
                <p className="m-0 text-sm leading-[1.5] text-[#555555]">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
