import type { Testimonial as TestimonialData } from "@/data/casos";

/** Testimonio del cliente. No renderiza nada si falta la frase. */
export default function Testimonial({ testimonial }: { testimonial?: TestimonialData }) {
  const quote = testimonial?.quote.trim();
  if (!testimonial || !quote) return null;

  const author = [testimonial.name.trim(), testimonial.role.trim()].filter(Boolean);

  return (
    <figure className="mt-[30px] border-l-[3px] border-teal pl-5">
      <blockquote className="text-lg text-[#dbe6f3]">“{quote}”</blockquote>
      {author.length > 0 && (
        <figcaption className="mt-2.5 text-sm text-[#9fb0c6]">
          {author.length === 2 ? (
            <>
              <b className="font-semibold text-white">{author[0]}</b> · {author[1]}
            </>
          ) : (
            author[0]
          )}
        </figcaption>
      )}
    </figure>
  );
}
