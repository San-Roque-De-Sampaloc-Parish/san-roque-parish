import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { parseDateString } from "@/lib/dates";
import { categoryLabels } from "@/lib/constants";

type Announcement = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string;
  publishedAt: string;
  featuredImage?: { asset?: { _ref: string } | null; alt?: string | null } | null;
};

type SanityImage = Parameters<typeof urlFor>[0];

// Publish times are full ISO datetimes; format them in parish time, not the
// server's (UTC on Workers), so a morning post doesn't show yesterday's date.
const TZ = "Asia/Manila";

function formatLong(date: string) {
  return parseDateString(date).toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: TZ,
  });
}

export function FeaturedAnnouncementSection({
  featuredAnnouncement,
  announcements,
}: {
  featuredAnnouncement: Announcement | null;
  announcements: Announcement[];
}) {
  const featured = featuredAnnouncement ?? announcements[0] ?? null;
  if (!featured) return null;

  const rest = announcements.filter((a) => a._id !== featured._id).slice(0, 3);
  const single = rest.length === 0;
  const date = parseDateString(featured.publishedAt);

  return (
    <section className="bg-ivory py-16 md:py-24">
      <Container>
        <div>
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="heading-display">Announcements</h2>
          </div>
          <Link href="/news" className="link-quiet self-start md:self-auto">
            All parish news
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <article
           
            className={`group grid grid-cols-1 content-start gap-y-4 md:grid-cols-[auto_1fr] md:gap-x-10 ${
              single ? "lg:col-span-12 lg:grid-cols-[auto_minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-14" : "lg:col-span-8"
            }`}
          >
            {/* The date is the anchor of a parish notice, so it is set large. */}
            <time
              dateTime={featured.publishedAt}
              className="flex items-baseline gap-3 border-b border-gold/60 pb-4 text-burgundy md:row-span-2 md:flex-col md:items-center md:border-r md:border-b-0 md:pb-0 md:pr-10"
            >
              <span className="font-serif text-5xl font-medium leading-none tabular-nums md:text-8xl">
                {date.toLocaleDateString("en-PH", { day: "numeric", timeZone: TZ })}
              </span>
              <span className="text-base font-semibold text-charcoal md:mt-2">
                {date.toLocaleDateString("en-PH", { month: "short", year: "numeric", timeZone: TZ })}
              </span>
            </time>
            <div>
              {featured.featuredImage?.asset && (
                <div className="relative mb-6 aspect-video overflow-hidden rounded-2xl bg-parchment">
                  <Image
                    src={urlFor(featured.featuredImage as SanityImage).width(1200).height(675).fit("crop").url()}
                    alt={featured.featuredImage.alt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <p className="mb-3 text-base font-semibold text-gold-dark">
                {categoryLabels[featured.category] ?? featured.category}
              </p>
              <h3 className="text-3xl font-semibold leading-tight text-charcoal md:text-[2.5rem]">
                <Link
                  href={`/news/${featured.slug}`}
                  className="transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                >
                  {featured.title}
                </Link>
              </h3>
            </div>
            <div className={`md:col-start-2 ${single ? "lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-end lg:border-l lg:border-border lg:pl-10" : ""}`}>
              {featured.excerpt && <p className="lede mb-3 line-clamp-4">{featured.excerpt}</p>}
              <Link href={`/news/${featured.slug}`} className="link-quiet" aria-label={`Read the announcement: ${featured.title}`}>
                Read the announcement
              </Link>
            </div>
          </article>

          {!single && (
            <ul className="lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
              {rest.map((item) => (
                <li key={item._id} className="flex gap-4 border-t border-border py-5 first:border-t-0 first:pt-0">
                  {item.featuredImage?.asset && (
                    <div className="relative mt-1 aspect-square w-20 flex-shrink-0 self-start overflow-hidden rounded-xl bg-parchment">
                      <Image
                        src={urlFor(item.featuredImage as SanityImage).width(160).height(160).fit("crop").url()}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                  <p className="text-sm font-semibold text-gold-dark">
                    {categoryLabels[item.category] ?? item.category}
                    <span className="mx-2 text-charcoal-muted" aria-hidden="true">/</span>
                    <time dateTime={item.publishedAt} className="font-normal text-charcoal-muted">
                      {formatLong(item.publishedAt)}
                    </time>
                  </p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug text-charcoal">
                    <Link
                      href={`/news/${item.slug}`}
                      className="transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  {item.excerpt && (
                    <p className="mt-2 line-clamp-2 text-base leading-relaxed text-charcoal-light">{item.excerpt}</p>
                  )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        </div>
      </Container>
    </section>
  );
}
