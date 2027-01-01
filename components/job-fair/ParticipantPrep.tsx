import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import { InfoIcon } from "@/components/ui/Icons";

export function ParticipantPrep() {
  const { prepSection, prepItems } = JOB_FAIR_CONFIG;

  return (
    <section
      id="prepare"
      aria-labelledby="jf-prep-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {prepSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{prepSection.eyebrow}</span>
            </div>
            <h2
              id="jf-prep-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {prepSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
              {prepSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.18)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
            <p>{prepSection.notice}</p>
          </div>
        </div>

        <ol className="mt-12 divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.14)]">
          {prepItems.map((item) => {
            const isOfficial = item.category.startsWith("Official");
            return (
              <li
                key={item.id}
                className="grid gap-3 py-5 md:grid-cols-[72px_1fr_auto] md:items-start md:gap-6"
              >
                <span className="tabular-nums font-mono text-[13px] text-[rgba(243,242,238,0.5)]">
                  {item.index}
                </span>
                <div className="space-y-1">
                  <h3 className="text-[18px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                    {item.title}
                  </h3>
                  <p className="max-w-[65ch] text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                    {item.description}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[11px] ${
                    isOfficial
                      ? "border-[rgba(250,187,5,0.4)] bg-[#111111] text-[#FABB05]"
                      : "border-[rgba(243,242,238,0.12)] bg-[#111111] text-[rgba(243,242,238,0.72)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: GDG_ACCENTS[item.accent].hex }}
                  />
                  {item.category}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
