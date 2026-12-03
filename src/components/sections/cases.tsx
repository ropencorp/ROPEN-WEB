import { casos, casosNote } from "@/data/casos";
import CaseStudy from "../cases/case-study";

/** #casos: casos de éxito con el mismo formato, uno debajo del otro. */
export default function CasesSection() {
  return (
    <section
      id="casos"
      className="bg-[rgba(14,26,46,.62)] px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)] text-white"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[clamp(56px,8vw,96px)]">
        {casos.map((caso) => (
          <CaseStudy key={caso.id} caso={caso} />
        ))}
      </div>
      {casosNote && (
        <p className="mx-auto mt-[22px] max-w-[1240px] text-sm text-[#9fb0c6]">{casosNote}</p>
      )}
    </section>
  );
}
