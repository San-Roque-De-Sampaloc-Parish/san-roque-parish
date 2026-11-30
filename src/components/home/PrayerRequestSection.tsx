import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";
import { urlFor } from "@/sanity/lib/image";

type SanityImage = { asset?: { _ref: string } | null; alt?: string | null } | null;

export function PrayerRequestSection({ image }: { image?: SanityImage }) {
  const photo = image?.asset ? image : null;

  return (
    <section className="relative overflow-hidden bg-burgundy-dark py-20 text-white md:py-32">
      {photo && (
        <>
          <Image
            src={urlFor(photo as Parameters<typeof urlFor>[0]).width(2000).height(1100).fit("crop").url()}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* Deep burgundy tint, heaviest behind the text, so white copy stays readable on any photo. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(57,14,22,0.94) 0%, rgba(57,14,22,0.86) 45%, rgba(57,14,22,0.62) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      <Reveal className="container-parish relative">
        <div className="max-w-2xl">
          <h2 data-motion="text" className="heading-display text-white">Need Prayers?</h2>
          <p data-motion="text" className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            Our parish community is here for you. Reach out and let us lift your
            intentions in prayer.
          </p>
          <div data-motion="text" className="mt-10">
            <ButtonLink href="/prayer-request" variant="gold" className="w-full sm:w-auto">
              Send a Prayer Request
            </ButtonLink>
          </div>
          <figure data-motion="text" className="mt-12 max-w-xl border-t border-gold/40 pt-6">
            <blockquote className="font-serif text-xl italic leading-relaxed text-white/95 md:text-2xl">
              &ldquo;Do not be anxious about anything, but in everything, by prayer and
              petition, with thanksgiving, present your requests to God.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-base text-gold-light">Philippians 4:6</figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
