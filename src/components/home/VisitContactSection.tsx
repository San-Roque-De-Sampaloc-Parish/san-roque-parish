import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ExternalMediaGate } from "@/components/consent/ExternalMediaGate";
import { isRedundantScheduleLabel } from "@/lib/schedule";
import { toTelHref } from "@/lib/phone";
import { isGoogleMapsEmbedUrl } from "@/lib/googleMaps";
import type { ScheduleEntry } from "../../../sanity.types";

const labelClass = "mb-2 font-sans text-base font-semibold text-gold-dark";
const contactLinkClass =
  "inline-flex min-h-11 items-center text-lg text-charcoal underline decoration-charcoal/25 underline-offset-4 transition-colors hover:text-burgundy hover:decoration-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy";

export function VisitContactSection({
  settings,
}: {
  settings: {
    address: string | null;
    phone: string | null;
    email: string | null;
    googleMapsUrl: string | null;
    googleMapsEmbedUrl: string | null;
    officeHours: Array<{ _key: string } & ScheduleEntry> | null;
  } | null;
}) {
  if (!settings) return null;

  const hasMap = Boolean(settings.googleMapsEmbedUrl && isGoogleMapsEmbedUrl(settings.googleMapsEmbedUrl));

  return (
    <section id="contact" className="scroll-mt-20 bg-ivory py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-motion="text" className="lg:col-span-5">
            <h2 className="heading-display">Find Us</h2>

            {settings.address && (
              <div className="mt-8">
                <h3 className={labelClass}>Location</h3>
                <p className="font-serif text-2xl leading-snug text-charcoal md:text-[1.75rem]">{settings.address}</p>
                {settings.googleMapsUrl && (
                  <div className="mt-5">
                    <ButtonLink href={settings.googleMapsUrl} variant="primary" className="w-full sm:w-auto">
                      Get Directions
                    </ButtonLink>
                  </div>
                )}
              </div>
            )}

            {(settings.phone || settings.email) && (
              <div className="mt-10 border-t border-border pt-6">
                <h3 className={labelClass}>Contact</h3>
                <ul className="space-y-1">
                  {settings.phone && (
                    <li>
                      {toTelHref(settings.phone) ? (
                        <a href={toTelHref(settings.phone)!} className={contactLinkClass}>
                          {settings.phone}
                        </a>
                      ) : (
                        <span className="text-lg text-charcoal">{settings.phone}</span>
                      )}
                    </li>
                  )}
                  {settings.email && (
                    <li>
                      <a href={`mailto:${settings.email}`} className={`${contactLinkClass} break-all`}>
                        {settings.email}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            )}

            {settings.officeHours && settings.officeHours.length > 0 && (
              <div className="mt-10 border-t border-border pt-6">
                <h3 className={labelClass}>Office Hours</h3>
                <ul className="space-y-2">
                  {settings.officeHours.map((entry) => (
                    <li key={entry._key} className="text-lg text-charcoal">
                      {entry.label && !isRedundantScheduleLabel(entry.label, "Office Hours") && (
                        <span className="font-semibold">{entry.label} </span>
                      )}
                      <span className="tabular-nums">{entry.time}</span>
                      {entry.note && <span className="block text-base italic text-charcoal-muted">{entry.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div data-motion="item" className="lg:col-span-7">
            {hasMap ? (
              <div className="relative h-full min-h-[360px] border border-border bg-parchment md:min-h-[480px]">
                <ExternalMediaGate
                  title="Google Map"
                  description="Loading this map connects your browser to Google."
                  primaryLabel="Load Map"
                  secondaryLabel={settings.googleMapsUrl ? "Get Directions" : undefined}
                  secondaryHref={settings.googleMapsUrl ?? undefined}
                  variant="box"
                  className="h-full min-h-[360px] md:min-h-[480px]"
                >
                  <iframe
                    src={settings.googleMapsEmbedUrl!}
                    title="San Roque de Sampaloc Parish location on Google Maps"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </ExternalMediaGate>
              </div>
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center border border-border bg-parchment p-8">
                <p className="text-base text-charcoal-muted">Map coming soon</p>
              </div>
            )}
          </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
