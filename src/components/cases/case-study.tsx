import type { CaseStudy as CaseStudyData } from "@/data/casos";
import { cn } from "@/lib/utils";
import CountUp from "./count-up";
import IntegrationTerminal from "./integration-terminal";
import Testimonial from "./testimonial";

/** Un caso: flujo en pasos, cifras, terminal de integración y testimonio (si hay). */
export default function CaseStudy({ caso }: { caso: CaseStudyData }) {
  const titleId = `caso-${caso.id}`;

  return (
    <article aria-labelledby={titleId}>
      <h2
        id={titleId}
        className="max-w-[20ch] bg-gradient-to-b from-white from-30% to-[#9fb6d3] bg-clip-text text-[clamp(30px,3.6vw,44px)] leading-[1.05] text-transparent"
      >
        {caso.title}
      </h2>
      <p className="mt-3.5 max-w-[60ch] text-[17px] text-[#b8c9de]">
        {caso.intro}
      </p>

      <div
        className={cn(
          "mt-[34px] grid items-start gap-10",
          caso.stats.length > 0 && "md:grid-cols-[1.1fr_1fr]",
        )}
      >
        <ol className="max-w-[70ch] border-l-[3px] border-teal">
          {caso.steps.map((step) => (
            <li key={step.title} className="relative pb-[18px] pl-5 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-2 top-[5px] h-[13px] w-[13px] rounded-full border-[3px] border-teal bg-space"
              />
              <b className="block font-semibold">{step.title}</b>
              <span className="text-[15px] text-[#9fb0c6]">{step.text}</span>
            </li>
          ))}
        </ol>

        {caso.stats.length > 0 && (
          <ul className="grid grid-cols-2 gap-3.5">
            {caso.stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-[10px] bg-[rgba(14,26,46,.62)] p-[18px] backdrop-blur-[6px]"
              >
                <strong className="block font-heading text-[34px] font-bold leading-tight text-blue">
                  <CountUp value={stat.value} />
                </strong>
                <small className="text-sm text-[#9fb0c6]">{stat.label}</small>
              </li>
            ))}
          </ul>
        )}
      </div>

      {caso.terminal && <IntegrationTerminal terminal={caso.terminal} />}
      <Testimonial testimonial={caso.testimonial} />
    </article>
  );
}
