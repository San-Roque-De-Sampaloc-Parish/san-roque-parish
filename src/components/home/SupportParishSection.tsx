import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { BlockContent } from "../../../sanity.types";

export function SupportParishSection({
  settings,
}: {
  settings: {
    givingInfo: BlockContent | null;
  } | null;
}) {
  return (
    <section className="bg-ivory-warm py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-motion="text" className="lg:col-span-5">
            <h2 className="heading-display">Support Our Parish</h2>
            <p className="lede mt-5">
              Your generosity sustains our community of faith, enabling us to serve and worship together.
            </p>
            <div className="mt-8">
              <ButtonLink href="/give" variant="primary" className="w-full sm:w-auto">
                Support the Parish
              </ButtonLink>
            </div>
          </div>

          {/* Giving details come only from the CMS (verified by the parish office). */}
          <div data-motion="item" className="lg:col-span-6 lg:col-start-7">
            <div className="border-t-2 border-gold bg-ivory p-7 md:p-10">
              <h3 className="font-serif text-2xl font-medium text-charcoal">How to give</h3>
              <div className="mt-4 text-lg [&_p:last-child]:mb-0">
                {settings?.givingInfo ? (
                  <PortableTextRenderer value={settings.givingInfo} />
                ) : (
                  <p className="leading-relaxed text-charcoal-light">
                    For information about how to support the parish through tithes, offerings, or other contributions, please visit the parish office or contact us directly.
                  </p>
                )}
              </div>
              <p className="mt-6 border-t border-border pt-5 text-base text-charcoal-light">
                Questions about giving?{" "}
                <Link href="/contact" className="font-semibold text-burgundy underline underline-offset-4 hover:text-burgundy-light">
                  Contact the parish office
                </Link>
              </p>
            </div>
          </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
