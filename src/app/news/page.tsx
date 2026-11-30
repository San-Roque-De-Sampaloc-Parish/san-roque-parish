import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ANNOUNCEMENTS_LIST_QUERY } from "@/sanity/lib/queries/announcements";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { AnnouncementCard } from "@/components/ui/AnnouncementCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { parseDateString } from "@/lib/dates";
import { categoryLabels } from "@/lib/constants";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Parish News",
  description:
    "Stay updated with the latest announcements and news from San Roque de Sampaloc Parish.",
};

export default async function NewsPage({ searchParams }: PageProps<"/news">) {
  const { data: all } = await sanityFetch({
    query: ANNOUNCEMENTS_LIST_QUERY,
  });

  // Only a known topic filters; anything else in the URL shows all news.
  const requested = (await searchParams).category;
  const active = typeof requested === "string" && Object.hasOwn(categoryLabels, requested) ? requested : null;
  const topics = Object.keys(categoryLabels).filter((key) => all.some((a) => a.category === key));
  const announcements = active ? all.filter((a) => a.category === active) : all;

  const featured = announcements[0] ?? null;
  const rest = announcements.slice(1);

  return (
    <>
      <Breadcrumbs items={[{ name: "News" }]} />
      <PageHero
        title="Parish News"
        subtitle="Announcements, updates, and stories from our parish community."
      />

      <Section bg="default">
        <Container>
          {topics.length > 1 && (
            <nav aria-label="News topics" className="mb-10">
              <ul className="flex flex-wrap gap-3">
                {[{ key: null, label: "All" }, ...topics.map((key) => ({ key, label: categoryLabels[key] }))].map(
                  ({ key, label }) => {
                    const current = key === active;
                    return (
                      <li key={label}>
                        <Link
                          href={key ? `/news?category=${key}` : "/news"}
                          aria-current={current ? "page" : undefined}
                          className={`inline-flex min-h-11 items-center rounded-full border px-5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                            current
                              ? "border-burgundy bg-burgundy text-white"
                              : "border-border bg-white text-charcoal hover:border-burgundy hover:text-burgundy"
                          }`}
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  },
                )}
              </ul>
            </nav>
          )}
          {announcements.length === 0 ? (
            <EmptyState
              message={
                active
                  ? `No ${categoryLabels[active]} announcements at this time.`
                  : "No announcements at this time. Check back soon for parish updates."
              }
              cta={active ? { href: "/news", label: "View All News" } : { href: "/", label: "Return Home" }}
            />
          ) : (
            <ScrollReveal className="max-w-none mx-auto">
              {/* Featured / Latest */}
              {featured && (
                <article
                  className={`rounded-2xl bg-white border border-border overflow-hidden md:flex ${
                    rest.length > 0 ? "mb-10" : ""
                  }`}
                >
                  <div className="md:w-2 bg-burgundy flex-shrink-0" aria-hidden="true" />
                  <div className="p-8 md:p-12 flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-semibold text-white bg-burgundy px-3 py-1">
                        {categoryLabels[featured.category] ?? featured.category}
                      </span>
                      <time
                        dateTime={featured.publishedAt}
                        className="text-sm text-charcoal-muted"
                      >
                        {parseDateString(featured.publishedAt).toLocaleDateString("en-PH", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                          timeZone: "Asia/Manila",
                        })}
                      </time>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-charcoal mb-3 leading-snug">
                      <Link
                        href={`/news/${featured.slug}`}
                        className="hover:text-burgundy transition-colors"
                      >
                        {featured.title}
                      </Link>
                    </h2>
                    {featured.excerpt && (
                      <p className="text-charcoal-light text-base leading-relaxed line-clamp-4 max-w-2xl mb-4">
                        {featured.excerpt}
                      </p>
                    )}
                    <Link
                      href={`/news/${featured.slug}`}
                      className="inline-block text-sm font-semibold text-burgundy hover:text-burgundy-light transition-colors"
                    >
                      Read More &rarr;
                    </Link>
                  </div>
                  {featured.featuredImage?.asset && (
                    <div className="relative aspect-video md:aspect-auto md:w-2/5 flex-shrink-0 bg-parchment">
                      <Image
                        src={urlFor(featured.featuredImage).width(960).height(720).fit("crop").url()}
                        alt={featured.featuredImage.alt ?? ""}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </article>
              )}

              {/* Rest */}
              {rest.length > 0 && (
                <div
                  className={`grid grid-cols-1 items-start gap-6 ${
                    rest.length === 1
                      ? "max-w-sm"
                      : rest.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {rest.map((item) => (
                    <AnnouncementCard key={item._id} announcement={item} />
                  ))}
                </div>
              )}
            </ScrollReveal>
          )}
        </Container>
      </Section>
    </>
  );
}
