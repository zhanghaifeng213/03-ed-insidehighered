import { linkTo } from "./data";

// Subscription marketing page, reproduced from the source's ihe-sub sections.
export function SubscriptionPage() {
  return (
    <main className="ihe-on-dark overflow-hidden">
      {/* Hero */}
      <section className="bg-[#333333] px-4 py-16 text-center text-white md:py-24">
        <h1 className="font-arial m-0 mb-4 text-[32px] font-bold leading-tight md:text-[44px]">Subscribe Today</h1>
        <p className="font-georgia m-0 mb-2 text-xl text-[#d9d9d9]">Unlimited access to Inside Higher Ed</p>
        <p className="m-0 mb-6 text-lg">
          <span className="font-bold text-white">$119/year</span>{" "}
          <span className="text-[#d9d9d9]">Unlimited access to Inside Higher Ed</span>
        </p>
        <a
          href={linkTo("/subscription")}
          className="inline-block rounded-[5px] bg-[#ee7523] px-9 py-[14px] text-[15px] font-bold tracking-[0.5px] text-white transition-colors duration-150 hover:bg-[#c96a1e]"
        >
          Subscribe Now
        </a>
        <p className="mt-5 text-sm text-[#d9d9d9]">
          Need multiple subscriptions?{" "}
          <a href={linkTo("/group-subscriptions")} className="font-semibold text-[#ee7523] hover:underline">
            See group pricing
          </a>
        </p>
        <p className="font-georgia mt-8 text-base text-[#d9d9d9]">News. Quick Takes. Deep Dives.</p>
      </section>

      {/* Features */}
      <section className="bg-white px-4 py-16 md:px-12">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-arial m-0 mb-8 text-center text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            With a subscription, you&apos;ll have full access to
          </h2>
          <div className="grid items-center gap-10 md:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sites/insidehighered/images/pages/ihe-site-display-intro-files.png"
              alt="Inside Higher Ed article screenshots"
              loading="lazy"
              className="block w-full"
            />
            <p className="m-0 text-lg leading-8 text-[#555555]">
              Accurate and timely journalism covering the U.S. higher education ecosystem, national and state policy
              and on-the-ground campus realities.
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-[#f7f7f5] px-4 py-16 md:px-12">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-arial m-0 mb-2 text-center text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            Get the plan that fits your needs
          </h2>
          <p className="m-0 mb-10 text-center text-base text-[#555555]">
            Choose the subscription that&apos;s right for you.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="relative rounded-lg border border-[#e6e6e4] bg-white p-8 shadow-[0_4px_14px_#d9d9d9]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ee7523] px-4 py-1 text-xs font-bold uppercase text-white">
                Most Popular
              </div>
              <h3 className="font-arial m-0 text-xl font-bold text-[#1a1a1a]">Individual</h3>
              <p className="m-0 mb-4 text-sm text-[#555555]">For a Single Reader</p>
              <p className="m-0 mb-1">
                <span className="text-[40px] font-extrabold leading-none tracking-[-1px] text-[#1a1a1a]">$119</span>{" "}
                <span className="text-[#555555]">/year</span>
              </p>
              <p className="m-0 mb-4 text-sm text-[#888888]">Billed annually</p>
              <p className="m-0 mb-6 text-sm leading-[1.5] text-[#555555]">
                Fast online signup for full access, simple dashboard account management and emailed receipts.
              </p>
              <a
                href={linkTo("/subscription")}
                className="inline-block w-full rounded-[5px] bg-[#ee7523] px-6 py-3 text-center text-[15px] font-bold text-white transition-colors hover:bg-[#c96a1e]"
              >
                Subscribe Now
              </a>
            </div>

            <div className="rounded-lg border border-[#e6e6e4] bg-white p-8">
              <h3 className="font-arial m-0 text-xl font-bold text-[#1a1a1a]">Group</h3>
              <p className="m-0 mb-4 text-sm text-[#555555]">5, 10 or 15 users</p>
              <p className="m-0 mb-1">
                <span className="text-[40px] font-extrabold leading-none tracking-[-1px] text-[#1a1a1a]">From $565</span>{" "}
                <span className="text-[#555555]">/year</span>
              </p>
              <p className="m-0 mb-4 text-sm text-[#888888]">Discounted per-user pricing</p>
              <p className="m-0 mb-6 text-sm leading-[1.5] text-[#555555]">
                Quick online group subscriptions with easy management for payment and updating subscribers anytime.
              </p>
              <a
                href={linkTo("/group-subscriptions")}
                className="inline-block w-full rounded-[5px] border border-[#333333] bg-white px-6 py-3 text-center text-[15px] font-bold text-[#333333] transition-colors hover:border-[#ee7523] hover:text-[#ee7523]"
              >
                See Group Plans
              </a>
            </div>

            <div className="rounded-lg border border-[#e6e6e4] bg-white p-8">
              <h3 className="font-arial m-0 text-xl font-bold text-[#1a1a1a]">Campuswide</h3>
              <p className="m-0 mb-4 text-sm text-[#555555]">16+ users and institutional subscriptions</p>
              <p className="m-0 mb-1">
                <span className="text-[40px] font-extrabold leading-none tracking-[-1px] text-[#1a1a1a]">Custom</span>
              </p>
              <p className="m-0 mb-4 text-sm text-[#888888]">Based on organization type &amp; number of users</p>
              <p className="m-0 mb-6 text-sm leading-[1.5] text-[#555555]">
                Seamless access through IP ranges, email domains or individual email addresses, with dedicated customer
                support.
              </p>
              <a
                href="https://solutions.insidehighered.com/institutional-subscription-library"
                className="inline-block w-full rounded-[5px] border border-[#333333] bg-white px-6 py-3 text-center text-[15px] font-bold text-[#333333] transition-colors hover:border-[#ee7523] hover:text-[#ee7523]"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-white px-4 py-16 md:px-12">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-arial m-0 mb-6 text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            Why subscriptions?
          </h2>
          <p className="m-0 mb-4 text-lg leading-8 text-[#555555]">
            For 20 years, <em>Inside Higher Ed</em> has provided high-quality journalism for the U.S. higher education
            community. The media landscape has changed, and readers now support the newsroom that informs their work.
          </p>
          <p className="m-0 text-lg leading-8 text-[#555555]">
            Our mission hasn&apos;t changed. Subscriptions help sustain it — and maintain editorial independence.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f7f7f5] px-4 py-16 md:px-12">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-arial m-0 mb-6 text-[26px] font-bold leading-[1.2] text-[#1a1a1a] md:text-[32px]">
            Frequently Asked Questions
          </h2>
          <p className="m-0 text-base leading-7 text-[#555555]">
            Questions about billing, access or managing a subscription?{" "}
            <a
              href={linkTo("/membership")}
              className="font-semibold text-[#ee7523] no-underline hover:underline"
            >
              Learn more
            </a>
            .
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#333333] px-4 py-16 text-center text-white md:py-20">
        <h2 className="font-arial m-0 mb-3 text-[28px] font-bold md:text-[36px]">Don&apos;t miss a single story</h2>
        <p className="font-georgia m-0 mb-6 text-lg text-[#d9d9d9]">Get unlimited access to Inside Higher Ed.</p>
        <a
          href={linkTo("/subscription")}
          className="inline-block rounded-[5px] bg-[#ee7523] px-9 py-[14px] text-[15px] font-bold tracking-[0.5px] text-white transition-colors duration-150 hover:bg-[#c96a1e]"
        >
          Subscribe for $119/year
        </a>
        <p className="mt-5 text-sm text-[#d9d9d9]">
          Need multiple subscriptions?{" "}
          <a href={linkTo("/group-subscriptions")} className="font-semibold text-[#ee7523] hover:underline">
            Learn more about group pricing
          </a>
        </p>
      </section>
    </main>
  );
}
