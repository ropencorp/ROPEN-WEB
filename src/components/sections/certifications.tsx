import {
  certMostrarCifras,
  certResumen,
  certificacionesVigentes,
  hayCertificaciones,
} from "@/data/certificaciones";
import CountUp from "../cases/count-up";
import CertBadge from "../certifications/cert-badge";

/**
 * #certificaciones: resumen con fuente (listado de AppExchange) y, cuando Nahuel la
 * confirme, la lista por certificación. Sin nada con fuente, no se muestra.
 */
export default function CertificationsSection() {
  if (!hayCertificaciones()) return null;
  const certs = certificacionesVigentes();

  return (
    <section
      id="certificaciones"
      className="px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)] text-white"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[20ch] bg-gradient-to-b from-white from-30% to-[#9fb6d3] bg-clip-text text-[clamp(30px,3.6vw,44px)] leading-[1.05] text-transparent">
          Un equipo certificado en Salesforce
        </h2>

        {certResumen && (
          <>
            {certMostrarCifras && (
              <ul className="mt-[30px] grid max-w-[640px] grid-cols-1 gap-3.5 sm:grid-cols-2">
                <li className="rounded-[10px] bg-[rgba(14,26,46,.62)] p-[18px] backdrop-blur-[6px]">
                  <strong className="block font-heading text-[40px] font-bold leading-tight text-blue">
                    <CountUp value={certResumen.people} />
                  </strong>
                  <span className="text-[15px] text-[#c9d8ea]">
                    personas certificadas
                  </span>
                </li>
                <li className="rounded-[10px] bg-[rgba(14,26,46,.62)] p-[18px] backdrop-blur-[6px]">
                  <strong className="block font-heading text-[40px] font-bold leading-tight text-blue">
                    <CountUp value={certResumen.certifications} />
                  </strong>
                  <span className="text-[15px] text-[#c9d8ea]">
                    certificaciones
                  </span>
                  <small className="mt-1 block text-[13px] text-[#9fb0c6]">
                    Cuenta solo las alineadas a nuestras competencias en el
                    listado.
                  </small>
                </li>
              </ul>
            )}
            <p className="mt-5 max-w-[60ch] text-[17px] text-[#b8c9de]">
              Certificaciones oficiales de Salesforce, verificables en{" "}
              <a
                href={certResumen.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                nuestro listado de {certResumen.source.name}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              .
            </p>
          </>
        )}

        {certs.length > 0 && (
          <ul className="mt-[30px] grid grid-cols-[repeat(auto-fit,minmax(14em,1fr))] gap-3">
            {certs.map((c) => (
              <li
                key={`${c.name}-${c.holder}`}
                className="flex items-center gap-3 rounded-[10px] border border-white/15 bg-[rgba(14,26,46,.62)] p-3.5 backdrop-blur-[6px] transition-[border-color,box-shadow] duration-250 hover:border-blue hover:shadow-[0_0_24px_rgba(91,138,184,.35)]"
              >
                <CertBadge />
                <div>
                  <b className="block text-[15px]">{c.name}</b>
                  <small className="text-[13px] text-[#9fb0c6]">
                    {c.area} · {c.issuer}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
