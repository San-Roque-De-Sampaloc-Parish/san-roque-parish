import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import type { COLUMBARIUM_TEASER_QUERY_RESULT } from "../../../sanity.types";

const INQUIRY_HREF = "/contact?subject=Columbarium%20Inquiry";

export function ColumbariumSection({
  columbarium,
}: {
  columbarium: COLUMBARIUM_TEASER_QUERY_RESULT;
}) {
  if (!columbarium?.title) return null;

  const hasImage = Boolean(columbarium.heroImage?.asset);

  const text = (
    <>
      <p data-motion="text" className="mb-4 font-serif text-xl italic text-gold-light">
        {columbarium.eyebrow || "Columbarium"}
      </p>
      <h2 data-motion="text" className="heading-display text-ivory">{columbarium.title}</h2>
      {columbarium.introduction && (
        <div data-motion="text" className="mt-6 max-w-xl text-lg leading-relaxed [&_a]:text-gold-light [&_p]:mb-3 [&_p]:text-ivory/85">
          <PortableTextRenderer value={columbarium.introduction} />
        </div>
      )}
      {columbarium.locationDescription && (
        <p data-motion="text" className="mt-2 border-l-2 border-gold/70 pl-4 text-base text-ivory/80">
          {columbarium.locationDescription}
        </p>
      )}
      <div data-motion="text" className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
        <ButtonLink href="/columbarium" variant="gold" className="w-full sm:w-auto">
          Learn About the Columbarium
        </ButtonLink>
        <Link
          href={INQUIRY_HREF}
          className="link-quiet link-quiet-light"
        >
          Make an inquiry
        </Link>
      </div>
    </>
  );

  return (
    <section className="overflow-hidden bg-charcoal py-16 text-ivory md:py-24">
      <Container>
        <Reveal>
        {hasImage ? (
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* The arch echoes the niches and the church's own openings. */}
            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="relative aspect-[4/5] p-2">
                {/* Antique gold outline, drawn as SVG so it can trace itself on; static without JS. */}
                <svg
                  className="absolute inset-0 h-full w-full text-gold/40"
                  viewBox="0 0 400 500"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    data-motion="draw"
                    pathLength={1}
                    d="M0.5 499.5V200A199.5 199.5 0 0 1 399.5 200V499.5Z"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
                <div data-motion="arch" className="relative h-full w-full overflow-hidden rounded-t-full">
                  <Image
                    src={urlFor(columbarium.heroImage!).width(1000).height(1250).fit("crop").url()}
                    alt={columbarium.heroImage!.alt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 38vw, (min-width: 448px) 448px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">{text}</div>
          </div>
        ) : (
          <div className="max-w-3xl">{text}</div>
        )}
        </Reveal>
      </Container>
    </section>
  );
}
