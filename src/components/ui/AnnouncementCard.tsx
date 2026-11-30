import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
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

export function AnnouncementCard({
  announcement,
}: {
  announcement: Announcement;
}) {
  const image = announcement.featuredImage?.asset ? announcement.featuredImage : null;

  return (
    <article className="rounded-2xl bg-white border border-border card-premium group overflow-hidden">
      {image && (
        <div className="relative aspect-video overflow-hidden bg-parchment">
          <Image
            src={urlFor(image as Parameters<typeof urlFor>[0]).width(720).height(405).fit("crop").url()}
            alt={image.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="p-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm font-semibold text-burgundy">
          {categoryLabels[announcement.category] ?? announcement.category}
        </span>
        <span className="text-charcoal-muted text-[11px]" aria-hidden="true">&middot;</span>
        <time
          dateTime={announcement.publishedAt}
          className="text-sm text-charcoal-muted"
        >
          {parseDateString(announcement.publishedAt).toLocaleDateString("en-PH", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "Asia/Manila",
          })}
        </time>
      </div>
      <h3 className="text-lg font-semibold text-charcoal mb-2 leading-snug">
        <Link
          href={`/news/${announcement.slug}`}
          className="hover:text-burgundy transition-colors"
        >
          {announcement.title}
        </Link>
      </h3>
      {announcement.excerpt && (
        <p className="text-charcoal-light text-sm leading-relaxed line-clamp-3">
          {announcement.excerpt}
        </p>
      )}
      </div>
    </article>
  );
}
