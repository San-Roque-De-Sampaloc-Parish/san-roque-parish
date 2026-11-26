import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { parseDateString } from "@/lib/dates";

export function LatestHomilySection({
  homily,
}: {
  homily: {
    _id: string;
    title: string;
    slug: string;
    date: string;
    celebrant: string | null;
    thumbnail?: { asset?: { _ref: string } | null; alt?: string | null } | null;
    description: string | null;
    liturgicalOccasion: string | null;
  } | null;
}) {
  if (!homily) return null;

  const thumbnail = homily.thumbnail?.asset ? homily.thumbnail : null;
  const href = `/homilies/${homily.slug}`;

  return (
    <section className="bg-ivory-warm py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {thumbnail && (
            <div className="relative aspect-3/2 overflow-hidden border border-gold/40 lg:col-span-6">
              <Image
                src={urlFor(thumbnail as Parameters<typeof urlFor>[0]).width(1200).height(800).fit("crop").url()}
                alt={thumbnail.alt ?? ""}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <article className={thumbnail ? "lg:col-span-6" : "lg:col-span-9"}>
            <p className="mb-3 font-serif text-xl italic text-gold-dark md:text-2xl">From the pulpit</p>
            {homily.liturgicalOccasion && (
              <p className="mb-3 text-base font-semibold text-burgundy">{homily.liturgicalOccasion}</p>
            )}
            <h2 className="font-serif text-[clamp(2rem,1.5rem+2vw,3rem)] font-medium leading-[1.08] text-charcoal">
              <Link
                href={href}
                className="transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
              >
                {homily.title}
              </Link>
            </h2>
            <p className="mt-4 text-base text-charcoal-light">
              <time dateTime={homily.date}>
                {parseDateString(homily.date).toLocaleDateString("en-PH", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              {homily.celebrant && <> &middot; {homily.celebrant}</>}
            </p>
            {homily.description && (
              <p className="lede mt-5 line-clamp-4 border-l-2 border-gold/60 pl-5 italic">{homily.description}</p>
            )}
            <div className="mt-6 flex flex-wrap gap-x-8">
              <Link href={href} className="link-quiet" aria-label={`Read the homily: ${homily.title}`}>
                Read the homily
              </Link>
              <Link href="/homilies" className="link-quiet">
                All homilies
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
