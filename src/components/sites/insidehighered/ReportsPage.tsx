import { linkTo } from "./data";

export interface ReportItem {
  image?: { src: string; width: number; height: number; alt: string };
  title: string;
  href?: string;
  lead?: string;
}

// Reports & white papers: narrow column with cover-image rows.
export function ReportsPage({ reports }: { reports: ReportItem[] }) {
  return (
    <main className="overflow-hidden">
      <h1 className="sr-only">Reports</h1>
      <div className="mx-auto max-w-screen-2xl px-3 py-8 md:px-12 xl:px-[60px]">
        <div className="mx-auto max-w-[857px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#d9d9d9] bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-arial text-sm font-bold uppercase tracking-wide text-[#333333]">Filter &amp; Sort</span>
              <span className="font-arial text-sm font-bold text-[#868686]">Type</span>
              <div className="flex items-center gap-4">
                {["Booklets", "Decision Guide", "Hanover Research", "Special Reports", "Survey", "White Paper"].map(
                  (f) => (
                    <label key={f} className="font-arial flex items-center gap-1.5 text-sm text-[#555555]">
                      <span aria-hidden="true" className="inline-block h-[14px] w-[14px] border border-[#d9d9d9] bg-white" />
                      {f}
                    </label>
                  ),
                )}
              </div>
            </div>
            <div className="font-arial flex items-center gap-3 text-sm text-[#868686]">
              <span className="font-bold uppercase">Sort</span>
              <span>Authored on</span>
              <span className="rounded border border-[#d9d9d9] px-2 py-0.5">Newest First</span>
            </div>
          </div>

          <div>
            {reports.map((report, index) => (
              <article
                key={report.title + index}
                className="flex flex-col gap-6 border-b border-[#d9d9d9] py-8 first:pt-0 last:border-b-0 md:flex-row"
              >
                {report.image ? (
                  <a href={linkTo(report.href ?? "#")} className="block w-full max-w-[310px] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={report.image.src}
                      alt={report.image.alt}
                      width={report.image.width}
                      height={report.image.height}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </a>
                ) : null}
                <div className="min-w-0">
                  <h2 className="m-0 mb-2 font-arial text-[21px] font-semibold leading-[29px]">
                    <a href={linkTo(report.href ?? "#")}>{report.title}</a>
                  </h2>
                  {report.lead ? (
                    <p className="m-0 text-base leading-6 text-[#555555]">{report.lead}</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
