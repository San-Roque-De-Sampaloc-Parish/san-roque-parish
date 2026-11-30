import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { parseDateString } from "@/lib/dates";

type Event = {
  _id: string;
  title: string;
  slug: string;
  startDate: string;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  poster?: { asset?: { _ref: string } | null; alt?: string | null } | null;
};

export function EventCard({
  event,
  interactive = true,
}: {
  event: Event;
  /** Set to false for past/non-actionable events to drop the hover affordance. */
  interactive?: boolean;
}) {
  const startDate = parseDateString(event.startDate);
  const poster = event.poster?.asset ? event.poster : null;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-colors ${
        interactive ? "hover:border-gold/70" : ""
      }`}
    >
      {poster && (
        <div className="relative aspect-video overflow-hidden border-b border-border bg-parchment">
          <Image
            src={urlFor(poster as Parameters<typeof urlFor>[0]).width(800).height(450).fit("crop").url()}
            alt={poster.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={`object-cover ${interactive ? "transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03] motion-reduce:transition-none" : ""}`}
          />
        </div>
      )}
      <div className="flex flex-1">
      <time
        dateTime={event.startDate}
        className="flex w-24 flex-shrink-0 flex-col items-center justify-center border-r border-gold/50 bg-ivory px-3 py-5 text-burgundy md:w-28"
      >
        <span className="font-serif text-5xl font-medium leading-none tabular-nums md:text-6xl">
          {startDate.getDate()}
        </span>
        <span className="mt-2 text-sm font-semibold text-charcoal">
          {startDate.toLocaleDateString("en-PH", { month: "short", year: "numeric" })}
        </span>
      </time>
      <div className="min-w-0 flex-1 p-5 md:p-6">
        <h3 className="mb-3 text-2xl font-semibold leading-snug text-charcoal">
          {/* The ::after overlay makes the whole card the click target. */}
          <Link
            href={`/events/${event.slug}`}
            className="transition-colors after:absolute after:inset-0 group-hover:text-burgundy focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-burgundy"
          >
            {event.title}
          </Link>
        </h3>
        <div className="space-y-1">
          {event.startTime && (
            <p className="flex items-start gap-2 text-base text-charcoal-light">
              <svg className="mt-1 h-4 w-4 flex-shrink-0 text-gold-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {event.startTime}
              {event.endTime && ` – ${event.endTime}`}
            </p>
          )}
          {event.location && (
            <p className="flex items-start gap-2 text-base text-charcoal-light">
              <svg className="mt-1 h-4 w-4 flex-shrink-0 text-gold-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span className="min-w-0">{event.location}</span>
            </p>
          )}
        </div>
      </div>
      </div>
    </article>
  );
}
