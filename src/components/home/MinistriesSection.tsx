import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

type Ministry = {
  _id: string;
  name: string;
  slug: string;
  coordinator: string | null;
  image?: { asset?: { _ref: string } | null; alt?: string | null } | null;
};

function MinistryFigure({ ministry, lead = false }: { ministry: Ministry; lead?: boolean }) {
  const image = ministry.image?.asset ? ministry.image : null;
  const [w, h] = lead ? [960, 1200] : [720, 540];

  return (
    <Link
      href={`/ministries#${ministry.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
    >
      <span data-motion="image" className={`relative block overflow-hidden bg-parchment ${lead ? "aspect-4/3 lg:aspect-4/5" : "aspect-4/3"}`}>
        {image ? (
          <Image
            src={urlFor(image as Parameters<typeof urlFor>[0]).width(w).height(h).fit("crop").url()}
            alt=""
            fill
            sizes={lead ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
          />
        ) : (
          <svg className="absolute inset-0 m-auto h-12 w-12 text-gold/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1} aria-hidden="true">
            <path d="M12 2v20M6 8h12" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <span className="mt-4 block border-t border-gold/50 pt-3">
        <span
          className={`block font-serif font-medium leading-snug text-charcoal transition-colors group-hover:text-burgundy ${
            lead ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
          }`}
        >
          {ministry.name}
        </span>
        {ministry.coordinator && (
          <span className="mt-1 block text-base text-charcoal-light">Coordinator: {ministry.coordinator}</span>
        )}
      </span>
    </Link>
  );
}

export function MinistriesSection({ ministries }: { ministries: Ministry[] }) {
  if (ministries.length === 0) return null;

  const [lead, ...rest] = ministries.slice(0, 7);

  return (
    <section className="bg-ivory py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div data-motion="text">
            <p className="mb-3 font-serif text-xl italic text-gold-dark md:text-2xl">Serve the Lord</p>
            <h2 className="heading-display">Our Ministries</h2>
          </div>
          <Link data-motion="text" href="/ministries" className="link-quiet self-start md:self-auto">
            All ministries and how to join
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
          <li data-motion="item" className="lg:col-span-6">
            <MinistryFigure ministry={lead} lead />
          </li>
          {rest.length > 0 && (
            <li className="lg:col-span-6">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
                {rest.map((ministry) => (
                  <li key={ministry._id} data-motion="item">
                    <MinistryFigure ministry={ministry} />
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
        </Reveal>
      </Container>
    </section>
  );
}
