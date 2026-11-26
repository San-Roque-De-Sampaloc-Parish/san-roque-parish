import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EventCard } from "@/components/ui/EventCard";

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
            <p className="mb-3 font-serif text-xl italic text-gold-dark md:text-2xl">Parish life</p>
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
          <ul className={`grid grid-cols-1 gap-5 ${poster ? "content-start lg:col-span-7" : "md:grid-cols-2"}`}>
            {display.map((event) => (
              <li key={event._id} data-motion="item">
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
