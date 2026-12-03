import { proceso } from "@/data/proceso";

/** #proceso: "Cómo trabajamos", los 4 pasos del método. */
export default function ProcessSection() {
  return (
    <section
      id="proceso"
      className="bg-[rgba(14,26,46,.62)] px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)] text-white"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[20ch] bg-gradient-to-b from-white from-30% to-[#9fb6d3] bg-clip-text text-[clamp(30px,3.6vw,44px)] leading-[1.05] text-transparent">
          Cómo trabajamos
        </h2>
        <ol className="mt-[30px] grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {proceso.map((step, i) => (
            <li key={step.title} className="border-t border-white/15 pt-4">
              <span aria-hidden="true" className="font-heading text-[44px] leading-none text-teal">
                {i + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold">
                <span className="sr-only">Paso {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-1.5 text-[15px] text-[#9fb0c6]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
