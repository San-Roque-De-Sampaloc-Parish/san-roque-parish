import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Container } from "@/components/ui/Container";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GivingQrCodes } from "@/components/ui/GivingQrCodes";
import type { PARISH_SETTINGS_QUERY_RESULT } from "../../../sanity.types";
import type { BlockContent } from "../../../sanity.types";

export function SupportParishSection({
  settings,
}: {
  settings: {
    givingInfo: BlockContent | null;
    givingSectionImage?: { asset?: { _ref: string } | null; alt?: string | null } | null;
    givingQrCodes?: NonNullable<PARISH_SETTINGS_QUERY_RESULT>["givingQrCodes"];
  } | null;
}) {
  const photo = settings?.givingSectionImage?.asset ? settings.givingSectionImage : null;

  return (
    <section className={`relative overflow-hidden py-16 md:py-24 ${photo ? "bg-charcoal" : "bg-ivory-warm"}`}>
      {photo && (
        <>
          <Image
            src={urlFor(photo as Parameters<typeof urlFor>[0]).width(2000).height(1100).fit("crop").url()}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* Charcoal tint so the white heading and the ivory card read on any photo. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(30,26,24,0.9) 0%, rgba(30,26,24,0.82) 50%, rgba(30,26,24,0.7) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      <Container className="relative">
        <div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className={`heading-display ${photo ? "text-white" : ""}`}>Support Our Parish</h2>
            <p className={`lede mt-5 ${photo ? "text-white/90" : ""}`}>
              Your generosity sustains our community of faith, enabling us to serve and worship together.
            </p>
            <div className="mt-8">
              <ButtonLink href="/give" variant={photo ? "gold" : "primary"} className="w-full sm:w-auto">
                Support the Parish
              </ButtonLink>
            </div>
          </div>

          {/* Giving details come only from the CMS (verified by the parish office). */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-2xl border border-gold/40 bg-ivory p-7 md:p-10">
              <h3 className="text-2xl font-semibold text-charcoal">How to give</h3>
              <div className="mt-4 text-lg [&_p:last-child]:mb-0">
                {settings?.givingInfo ? (
                  <PortableTextRenderer value={settings.givingInfo} />
                ) : (
                  <p className="leading-relaxed text-charcoal-light">
                    For information about how to support the parish through tithes, offerings, or other contributions, please visit the parish office or contact us directly.
                  </p>
                )}
              </div>
              {settings?.givingQrCodes && (
                <div className="mt-6">
                  <GivingQrCodes codes={settings.givingQrCodes} compact />
                </div>
              )}
              <p className="mt-6 border-t border-border pt-5 text-base text-charcoal-light">
                Questions about giving?{" "}
                <Link href="/contact" className="font-semibold text-burgundy underline underline-offset-4 hover:text-burgundy-light">
                  Contact the parish office
                </Link>
              </p>
            </div>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
