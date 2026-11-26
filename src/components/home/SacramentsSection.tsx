import Link from "next/link";
import { toPlainText } from "@portabletext/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { BlockContent } from "../../../sanity.types";

export function SacramentsSection({
  sacraments,
}: {
  sacraments: Array<{
    _id: string;
    name: string;
    slug: string;
    introduction: BlockContent | null;
  }>;
}) {
  if (sacraments.length === 0) return null;

  return (
    <section className="bg-ivory py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-motion="text" className="lg:col-span-4">
            <p className="mb-3 font-serif text-xl italic text-gold-dark md:text-2xl">Celebrate with us</p>
            <h2 className="heading-display">The Sacraments</h2>
            <p className="lede mt-5">
              Requirements, schedules, and how to arrange each sacrament with the parish office.
            </p>
            <Link href="/mass-sacraments" className="link-quiet mt-4">
              Mass &amp; Sacraments
            </Link>
          </div>

          <ul className="border-t border-charcoal/20 lg:col-span-8">
            {sacraments.map((sac) => {
              const intro = sac.introduction ? toPlainText(sac.introduction) : "";
              return (
                <li
                  key={sac._id}
                  data-motion="item"
                  className="group relative grid grid-cols-[1fr_auto] items-center gap-6 border-b border-charcoal/20 py-6 transition-colors hover:bg-ivory/60 md:px-4 md:py-8"
                >
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-charcoal md:text-4xl">
                      {/* The ::after overlay makes the whole row the click target while the link's name stays just the sacrament. */}
                      <Link
                        href={`/mass-sacraments#${sac.slug}`}
                        className="transition-colors after:absolute after:inset-0 group-hover:text-burgundy focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-burgundy"
                      >
                        {sac.name}
                      </Link>
                    </h3>
                    {intro && (
                      <p className="mt-2 line-clamp-2 max-w-2xl text-base leading-relaxed text-charcoal-light md:text-lg">
                        {intro}
                      </p>
                    )}
                  </div>
                  <svg
                    className="h-6 w-6 text-burgundy transition-transform duration-(--duration-standard) ease-(--ease-out) group-hover:translate-x-1.5 group-focus-within:translate-x-1.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                  </svg>
                </li>
              );
            })}
          </ul>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
