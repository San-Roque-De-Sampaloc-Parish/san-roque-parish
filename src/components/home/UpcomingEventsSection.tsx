import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { parseDateString } from "@/lib/dates";

type SanityImage = { asset?: { _ref: string } | null; alt?: string | null } | null;

export function UpcomingEventsSection({
  events,
}: {
  events: Array<{
    _id: string;
    title: string;
    slug: string;
    poster?: SanityImage;
    startDate: string;
    startTime: string | null;
    endTime: string | null;
    location: string | null;
  }>;
}) {
  if (events.length === 0) return null;

  const display = events.slice(0, 4);
  // The nearest event's own poster anchors the section, when it has one.
  const lead = display[0];
  const poster = lead.poster?.asset ? lead.poster : null;

  return (
    <section className="bg-ivory-warm py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div data-motion="text">
            <h2 className="heading-display">Upcoming Events</h2>
          </div>
          <Link data-motion="text" href="/events" className="link-quiet self-start md:self-auto">
            Parish calendar
          </Link>
        </div>

        <div className={`grid grid-cols-1 gap-8 ${poster ? "lg:grid-cols-12 lg:gap-12" : ""}`}>
          {poster && (
            <figure className="lg:col-span-5">
              <div data-motion="image" className="relative aspect-4/3 overflow-hidden border border-gold/40 lg:aspect-6/5">
                <Image
                  src={urlFor(poster as Parameters<typeof urlFor>[0]).width(960).height(800).fit("crop").url()}
                  alt={poster.alt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-base text-charcoal-light">
                Next: <span className="font-semibold text-charcoal">{lead.title}</span>
              </figcaption>
            </figure>
          )}
          {/* Ruled rows, like the Sacraments list: the date leads, no boxes. */}
          <ul className={`grid grid-cols-1 content-start border-t border-charcoal/20 ${poster ? "lg:col-span-7" : "md:grid-cols-2 md:gap-x-12 md:border-t-0"}`}>
            {display.map((event) => {
              const date = parseDateString(event.startDate);
              return (
                <li
                  key={event._id}
                  data-motion="item"
                  className={`group relative grid grid-cols-[4.5rem_1fr] items-baseline gap-5 border-b border-charcoal/20 py-6 md:grid-cols-[5.5rem_1fr] ${poster ? "" : "md:border-t md:[&:nth-child(n+3)]:border-t-0"}`}
                >
                  <time dateTime={event.startDate} className="text-burgundy">
                    <span className="block font-serif text-5xl font-medium leading-none tabular-nums">{date.getDate()}</span>
                    <span className="mt-2 block text-sm font-semibold text-charcoal">
                      {date.toLocaleDateString("en-PH", { month: "short", year: "numeric" })}
                    </span>
                  </time>
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl font-medium leading-snug text-charcoal">
                      {/* The ::after overlay makes the whole row the click target. */}
                      <Link
                        href={`/events/${event.slug}`}
                        className="transition-colors after:absolute after:inset-0 group-hover:text-burgundy focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-burgundy"
                      >
                        {event.title}
                      </Link>
                    </h3>
                    {(event.startTime || event.location) && (
                      <p className="mt-2 text-base text-charcoal-light">
                        {event.startTime}
                        {event.endTime && ` – ${event.endTime}`}
                        {event.startTime && event.location && <span className="mx-2 text-gold-dark" aria-hidden="true">·</span>}
                        {event.location}
                      </p>
                    )}
                  </div>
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
