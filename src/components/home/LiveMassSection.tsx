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
              <h2 id="live-mass-heading" className="text-4xl font-semibold leading-tight md:text-5xl">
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

  // No broadcast: a footnote to the schedule above (same ground), not a band of its own.
  return (
    <section className="bg-ivory-warm pb-10 md:pb-14" aria-labelledby="live-mass-heading">
      <Container>
        <div className="flex flex-col gap-2 border-t border-border pt-6 md:flex-row md:items-baseline md:gap-6">
          <h2 id="live-mass-heading" className="shrink-0 text-2xl font-semibold text-charcoal">
            Live Mass
          </h2>
          <p className="text-base leading-relaxed text-charcoal-light md:text-lg">
            There is no live broadcast at this time.{" "}
            {facebookPageUrl ? (
              <>
                Upcoming livestreams are announced on the{" "}
                <a href={facebookPageUrl} target="_blank" rel="noopener noreferrer" className="link-quiet min-h-0">
                  parish Facebook page<span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </>
            ) : (
              "Please check back for upcoming livestreams."
            )}
          </p>
        </div>
      </Container>
    </section>
  );
}
