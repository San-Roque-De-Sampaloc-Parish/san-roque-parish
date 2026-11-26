import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FacebookLiveEmbed } from "@/components/ui/FacebookLiveEmbed";
import { ExternalMediaGate } from "@/components/consent/ExternalMediaGate";
import { getFacebookEmbedUrl } from "@/lib/facebookEmbed";
import type { PARISH_SETTINGS_QUERY_RESULT } from "../../../sanity.types";

export function LiveMassSection({
  liveStream,
  facebookPageUrl,
}: {
  liveStream: NonNullable<PARISH_SETTINGS_QUERY_RESULT>["liveStream"] | undefined;
  facebookPageUrl: string | null | undefined;
}) {
  const isLive = Boolean(liveStream?.isActive && getFacebookEmbedUrl(liveStream?.facebookUrl));

  if (isLive) {
    return (
      <section className="bg-charcoal py-14 text-white md:py-20" aria-labelledby="live-mass-heading">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="mb-4 inline-flex items-center gap-2 text-base font-semibold text-gold-light">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E0484F]" aria-hidden="true" />
                Live now
              </p>
              <h2 id="live-mass-heading" className="font-serif text-4xl font-medium leading-tight md:text-5xl">
                {liveStream!.title || "Live Mass"}
              </h2>
              {liveStream!.description && (
                <p className="mt-5 text-lg leading-relaxed text-white/85">{liveStream!.description}</p>
              )}
              <div className="mt-8">
                <ButtonLink href={liveStream!.facebookUrl!} variant="outline-light">
                  Watch on Facebook
                </ButtonLink>
              </div>
            </div>
            <div className="border border-white/15 lg:col-span-8">
              <ExternalMediaGate
                title="Live Mass"
                description="Loading the live video connects your browser to Facebook."
                primaryLabel="Watch Here"
                secondaryLabel="Watch on Facebook"
                secondaryHref={liveStream!.facebookUrl!}
                variant="video"
              >
                <FacebookLiveEmbed
                  url={liveStream!.facebookUrl}
                  title={liveStream!.title || "Live Mass from San Roque de Sampaloc Parish"}
                />
              </ExternalMediaGate>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  // No broadcast: a slim band, so the page doesn't spend a full screen on "nothing live".
  return (
    <section className="border-y border-border bg-white py-8 md:py-10" aria-labelledby="live-mass-heading">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex items-start gap-4">
            <span className="mt-2.5 h-2.5 w-2.5 flex-shrink-0 rounded-full border-2 border-charcoal-muted" aria-hidden="true" />
            <div>
              <h2 id="live-mass-heading" className="font-serif text-2xl font-medium text-charcoal md:text-3xl">
                Live Mass
              </h2>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-charcoal-light md:text-lg">
                There is no live broadcast at this time. Please check the parish
                Facebook page for upcoming livestreams and announcements.
              </p>
            </div>
          </div>
          {facebookPageUrl && (
            <ButtonLink href={facebookPageUrl} variant="outline" className="w-full flex-shrink-0 md:w-auto">
              Visit Our Facebook Page
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
