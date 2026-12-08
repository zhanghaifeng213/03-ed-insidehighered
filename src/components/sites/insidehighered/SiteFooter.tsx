import { linkTo } from "./data";
import { footerCompany, footerLegal, socialLinks } from "./data";
import { EnvelopeIcon, FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "./icons";

function FooterLinkColumn({ title, columns }: { title: string; columns: { label: string; href: string }[][] }) {
  return (
    <div className="w-full md:w-2/5">
      <h2 className="ihe-heading-line mb-8 text-white">{title}</h2>
      <div className="flex flex-col gap-x-4 sm:flex-row sm:gap-8 md:gap-4">
        {columns.map((links, index) => (
          <ul key={index} className="m-0 w-full list-none p-0 sm:w-1/2">
            {links.map((link) => (
              <li key={link.label} className="mb-[14px]">
                <a href={linkTo(link.href)} className="text-sm leading-6 text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#333333] text-white" role="contentinfo">
      <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-16 md:pb-[72px] md:pt-[79px]">
        <div className="mb-6 flex flex-col justify-between gap-9 border-b border-[#868686] pb-[60px] md:flex-row md:gap-[35px]">
          <FooterLinkColumn title="Company" columns={footerCompany} />
          <div className="w-full md:w-[30%]">
            <h2 className="ihe-heading-line mb-8 text-white">Legal</h2>
            <ul className="m-0 list-none p-0">
              {footerLegal.map((link) => (
                <li key={link.label} className="mb-[14px]">
                  <a href={linkTo(link.href)} className="text-sm leading-6 text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-[30%]">
            <h2 className="ihe-heading-line mb-8 text-white">Newsletter</h2>
            <p className="mb-6 text-sm leading-[1.625] text-[#9ca3af]">
              Create a free account and get higher ed&apos;s most essential news, analysis, and career advice
              delivered to your inbox.
            </p>
            {/* Source opens a newsletter-preferences modal (out of scope); kept as a visual control. */}
            <button
              type="button"
              title="Newsletter preferences are available on insidehighered.com"
              className="inline-flex items-center gap-3 rounded-lg border-[1.2px] border-[#d9d9d9] px-[26px] py-3 font-arial text-base leading-6 text-white transition-all hover:border-[#ee7523]"
            >
              <EnvelopeIcon />
              Sign Up for Newsletters
            </button>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-y-5 md:flex-row md:justify-between">
          <p className="m-0 text-sm leading-6">Copyright © 2026 Inside Higher Ed All rights reserved.</p>
          <ul className="m-0 flex list-none items-center justify-between p-0 text-white md:justify-start md:gap-10 [&>li>a]:hover:text-[#ee7523]">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a href={social.href} aria-label={social.label} title={social.label} target="_blank" rel="nofollow">
                  {social.label.includes("Facebook") ? (
                    <FacebookIcon />
                  ) : social.label.includes("X (Twitter)") ? (
                    <XIcon />
                  ) : social.label.includes("Instagram") ? (
                    <InstagramIcon />
                  ) : (
                    <LinkedInIcon />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
