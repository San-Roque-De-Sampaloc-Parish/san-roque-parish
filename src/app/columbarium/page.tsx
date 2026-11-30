import type { Metadata } from "next";
import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import { COLUMBARIUM_PAGE_QUERY } from "@/sanity/lib/queries/columbarium";
import { PARISH_SETTINGS_QUERY } from "@/sanity/lib/queries/parish";
import { urlFor } from "@/sanity/lib/image";
import { isGoogleMapsEmbedUrl } from "@/lib/googleMaps";
import { ExternalMediaGate } from "@/components/consent/ExternalMediaGate";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQItem } from "@/components/home/FAQSection";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScheduleDisplay } from "@/components/ui/ScheduleDisplay";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { toTelHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: "Columbarium",
  description:
    "A sacred place of remembrance and prayer for departed loved ones at San Roque de Sampaloc Parish.",
  alternates: { canonical: "/columbarium" },
};

const INQUIRY_HREF = "/contact?subject=Columbarium%20Inquiry";

/** Gallery grid spans: lead photo 2x2, and the last tiles widen so no grid cell is left empty. */
function galleryTile(i: number, count: number): string {
  if (i === 0) return "col-span-2 row-span-2";
  const smalls = count - 1;
  const last = i === count - 1;
  const mobile = last && smalls % 2 === 1 ? "col-span-2" : "";
  // Desktop: four slots sit beside the 2x2 lead; fill them exactly.
  const desktop = smalls === 2 ? "md:col-span-1 md:row-span-2" : smalls === 3 && last ? "md:col-span-2" : smalls === 5 && last ? "md:col-span-4" : "";
  return `${mobile} ${desktop}`;
}

export default async function ColumbariumPage() {
  const [{ data: columbarium }, { data: settings }] = await Promise.all([
    sanityFetch({ query: COLUMBARIUM_PAGE_QUERY }),
    sanityFetch({ query: PARISH_SETTINGS_QUERY }),
  ]);

  const hasIntroduction = Boolean(columbarium?.introduction);
  const hasInformation = Boolean(
    columbarium?.locationDescription ||
      columbarium?.generalInformation ||
      columbarium?.availabilityNote
  );
  const nicheOptions = columbarium?.nicheOptions ?? [];
  const hasNicheOptions = nicheOptions.length > 0;
  const hasPricingInfo = Boolean(columbarium?.pricingInfo);
  const reservationTerms = columbarium?.reservationTerms ?? [];
  const hasReservationTerms = reservationTerms.length > 0;
  const hasPricingSection = hasPricingInfo || hasReservationTerms;
  const inquirySteps = columbarium?.inquirySteps ?? [];
  const hasVisitingHours = (columbarium?.visitingHours?.length ?? 0) > 0;
  const hasMap = Boolean(
    settings?.googleMapsEmbedUrl && isGoogleMapsEmbedUrl(settings.googleMapsEmbedUrl)
  );
  const hasVisitingInfo =
    hasVisitingHours ||
    Boolean(columbarium?.accessibilityNotes) ||
    Boolean(settings?.address) ||
    hasMap;
  const introRef = columbarium?.introductionImage?.asset?._ref;
  // The intro photo already shows above; don't repeat it as the gallery lead.
  const gallery = (columbarium?.gallery ?? []).filter((photo) => !introRef || photo.asset?._ref !== introRef);
  const hasGallery = gallery.length > 0;
  const faqs = columbarium?.faqs ?? [];
  const hasFaqs = faqs.length > 0;

  const hasIntroImage = Boolean(columbarium?.introductionImage?.asset);
  const officeTel = settings?.phone ? toTelHref(settings.phone) : null;
  const officeHours = (settings?.officeHours ?? []).map((entry) => entry.time).filter(Boolean).join(", ");
  const hasContacts = Boolean(settings?.phone || settings?.email || (columbarium?.contactNumbers?.length ?? 0) > 0);

  return (
    <>
      <Breadcrumbs items={[{ name: "Columbarium" }]} />
      <PageHero
        eyebrow={columbarium?.eyebrow || "Columbarium"}
        title={columbarium?.title || "A Sacred Place of Remembrance"}
        subtitle={
          columbarium?.heroSubtitle ||
          "A peaceful place of prayer and remembrance for our departed loved ones."
        }
        motif="cross"
        actions={
          <>
            {officeTel && (
              <ButtonLink href={officeTel} variant="gold" className="w-full sm:w-auto">
                Call the Parish Office
              </ButtonLink>
            )}
            <ButtonLink href={INQUIRY_HREF} variant="outline-light" className="w-full sm:w-auto">
              Send an Inquiry
            </ButtonLink>
          </>
        }
        image={
          columbarium?.heroImage?.asset
            ? {
                src: urlFor(columbarium.heroImage).width(800).height(1000).url(),
                alt: columbarium.heroImage.alt ?? "",
              }
            : undefined
        }
      />

      {/* About: CMS-only text and facts; hidden entirely rather than publishing
          an unconfirmed claim about the parish's facility. */}
      {(hasIntroduction || hasInformation) && (
        <Section bg="default">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={hasIntroImage ? "lg:col-span-7" : "max-w-3xl lg:col-span-12"}>
                <h2 className="heading-display">About the Columbarium</h2>
                {hasIntroduction && (
                  <div className="mt-6 text-lg leading-relaxed text-charcoal-light md:text-xl [&_p]:mb-4 [&_p:last-child]:mb-0">
                    <PortableTextRenderer value={columbarium!.introduction} />
                  </div>
                )}
                {(columbarium?.locationDescription || columbarium?.availabilityNote) && (
                  <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {columbarium?.locationDescription && (
                      <div className="rounded-2xl border border-border bg-white p-5">
                        <dt className="text-sm font-semibold text-gold-dark">Location</dt>
                        <dd className="mt-1 text-base text-charcoal">{columbarium.locationDescription}</dd>
                      </div>
                    )}
                    {columbarium?.availabilityNote && (
                      <div className="rounded-2xl bg-parchment p-5">
                        <dt className="text-sm font-semibold text-gold-dark">Availability</dt>
                        <dd className="mt-1 text-base text-charcoal">{columbarium.availabilityNote}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>
              {hasIntroImage && (
                <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src={urlFor(columbarium!.introductionImage!).width(800).height(1000).fit("crop").url()}
                      alt={columbarium!.introductionImage!.alt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 35vw, 384px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {columbarium?.generalInformation && (
              <div className="mt-12 rounded-2xl border border-border bg-white p-7 text-base leading-relaxed text-charcoal-light md:p-10 [&_h3]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-charcoal [&_h4]:mb-4 [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-charcoal [&_li]:mb-2 [&_li]:break-inside-avoid [&_p]:mb-4 [&_p:last-child]:mb-0 sm:[&_ul]:columns-2 sm:[&_ul]:gap-x-10">
                <PortableTextRenderer value={columbarium.generalInformation} />
              </div>
            )}
          </Container>
        </Section>
      )}

      {/* Gallery, early: families see the place before the details. */}
      {hasGallery && (
        <Section bg="warm">
          <Container>
            <SectionHeading title="Photos of the Columbarium" />
            {gallery.length === 1 && (
              <div className="relative mx-auto aspect-[3/2] max-w-4xl overflow-hidden rounded-2xl">
                <Image
                  src={urlFor(gallery[0]).width(1600).height(1067).url()}
                  alt={gallery[0].alt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            {gallery.length === 2 && (
              <div className="grid grid-cols-5 gap-4 md:gap-6">
                <div className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={urlFor(gallery[0]).width(960).height(720).url()} alt={gallery[0].alt ?? ""} fill sizes="(min-width: 768px) 55vw, 60vw" className="object-cover" />
                </div>
                <div className="relative col-span-2 aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image src={urlFor(gallery[1]).width(640).height(853).url()} alt={gallery[1].alt ?? ""} fill sizes="(min-width: 768px) 35vw, 40vw" className="object-cover" />
                </div>
              </div>
            )}
            {gallery.length >= 3 && (
              <div className="grid auto-rows-[140px] grid-cols-2 gap-4 sm:auto-rows-[170px] md:auto-rows-[200px] md:grid-cols-4 md:gap-6">
                {gallery.slice(0, 6).map((photo, i, shown) => (
                  <div key={photo._key} className={`relative overflow-hidden rounded-2xl ${galleryTile(i, shown.length)}`}>
                    <Image
                      src={urlFor(photo).width(800).height(800).url()}
                      alt={photo.alt ?? ""}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 46vw, 90vw" : "(min-width: 768px) 22vw, 45vw"}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </Container>
        </Section>
      )}

      {/* Niches & pricing together: size and price answered in one place, never a product grid or price tag. */}
      {(hasNicheOptions || hasPricingSection) && (
        <Section bg="default">
          <Container>
            <SectionHeading title="Niches &amp; Pricing" subtitle="Each niche holds the cremated remains of family members, close to the parish church." />
            {hasNicheOptions && (
            <div className={`grid grid-cols-1 gap-6 ${nicheOptions.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}>
              {nicheOptions.map((option) => {
                const facts = [
                  { label: "Capacity", value: option.type },
                  { label: "Availability", value: option.availabilityNote },
                  { label: "Price", value: option.priceNote },
                ].filter((fact) => fact.value);
                return (
                  <article key={option._key} className="overflow-hidden rounded-2xl border border-border bg-white">
                    {option.image?.asset && (
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={urlFor(option.image).width(900).height(563).fit("crop").url()}
                          alt={option.image.alt ?? option.name ?? ""}
                          fill
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-7 md:p-8">
                      <h3 className="text-2xl font-semibold text-charcoal">{option.name}</h3>
                      {option.description && (
                        <p className="mt-2 text-base leading-relaxed text-charcoal-light">{option.description}</p>
                      )}
                      {facts.length > 0 && (
                        <dl className="mt-5 divide-y divide-border-light border-t border-border-light">
                          {facts.map((fact) => (
                            <div key={fact.label} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:gap-4">
                              <dt className="shrink-0 text-base font-semibold text-gold-dark sm:w-28">{fact.label}</dt>
                              <dd className="text-base text-charcoal">{fact.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      {option.notes && (
                        <p className="mt-4 text-sm italic leading-relaxed text-charcoal-muted">{option.notes}</p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            )}
            {hasPricingSection && (
            <div className={`mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-white ${hasNicheOptions ? "mt-10" : ""}`}>
              {hasPricingInfo && (
                <div className="px-7 py-10 text-center md:py-12">
                  <p className="text-base font-semibold text-gold-dark">{columbarium!.pricingInfo!.label}</p>
                  <p className="mt-2 font-serif text-5xl font-semibold text-charcoal md:text-6xl">
                    {columbarium!.pricingInfo!.value}
                  </p>
                  {columbarium!.pricingInfo!.note && (
                    <p className="mt-3 text-base text-charcoal-light">{columbarium!.pricingInfo!.note}</p>
                  )}
                </div>
              )}
              {hasReservationTerms && (
                <div className={`bg-ivory-warm px-7 py-8 md:px-10 ${hasPricingInfo ? "border-t border-border" : ""}`}>
                  <h3 className="mb-6 text-center text-lg font-semibold text-charcoal">Reservation &amp; Payment</h3>
                  <dl className={`grid grid-cols-1 gap-6 text-center sm:gap-0 sm:divide-x sm:divide-border ${reservationTerms.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {reservationTerms.map((row) => (
                      <div key={row._key} className="sm:px-6">
                        <dt className="text-base font-semibold text-charcoal-muted">{row.label}</dt>
                        <dd className="mt-1 font-serif text-3xl font-semibold text-charcoal">{row.value}</dd>
                        {row.note && <dd className="mt-2 text-sm leading-relaxed text-charcoal-light">{row.note}</dd>}
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
            )}
          </Container>
        </Section>
      )}

      {/* FAQ */}
      {hasFaqs && (
        <Section bg="default">
          <Container>
            <SectionHeading title="Frequently Asked Questions" />
            <div className="mx-auto max-w-3xl border-t border-charcoal/15">
              {faqs.map((item) => (
                <FAQItem key={item._key} question={item.question} answer={item.answer} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Visiting Information */}
      {hasVisitingInfo && (
        <Section bg="default">
          <Container>
            <SectionHeading title="Visiting Information" />
            <div className="rounded-2xl max-w-none mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 border border-border overflow-hidden bg-white">
              <div className="p-8 md:p-10 space-y-6">
                {settings?.address && (
                  <div>
                    <h3 className="text-sm font-semibold text-gold-dark mb-2">
                      Address
                    </h3>
                    <p className="text-charcoal leading-relaxed">{settings.address}</p>
                  </div>
                )}
                {hasVisitingHours && (
                  <ScheduleDisplay
                    schedules={columbarium!.visitingHours}
                    title="Visiting Hours"
                  />
                )}
                {columbarium?.accessibilityNotes && (
                  <div>
                    <h3 className="text-sm font-semibold text-gold-dark mb-2">
                      Accessibility
                    </h3>
                    <p className="text-base text-charcoal-light leading-relaxed">
                      {columbarium.accessibilityNotes}
                    </p>
                  </div>
                )}
              </div>
              {hasMap ? (
                <div className="relative min-h-[320px] border-t md:border-t-0 md:border-l border-border">
                  <ExternalMediaGate
                    title="Google Map"
                    description="Loading this map connects your browser to Google."
                    primaryLabel="Load Map"
                    secondaryLabel={settings?.googleMapsUrl ? "Get Directions" : undefined}
                    secondaryHref={settings?.googleMapsUrl ?? undefined}
                    variant="box"
                    className="absolute inset-0"
                  >
                    <iframe
                      src={settings!.googleMapsEmbedUrl!}
                      title="San Roque de Sampaloc Parish location on Google Maps"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </ExternalMediaGate>
                </div>
              ) : (
                settings?.googleMapsUrl && (
                  <div className="bg-parchment flex items-center justify-center p-8 md:p-10 min-h-[200px] md:min-h-0 border-t md:border-t-0 md:border-l border-border">
                    <ButtonLink href={settings.googleMapsUrl} variant="outline">
                      Get Directions
                    </ButtonLink>
                  </div>
                )
              )}
            </div>
          </Container>
        </Section>
      )}

      {/* How to inquire + contact: the page's one call to action. */}
      <section className="bg-burgundy-dark py-16 text-white md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="heading-display text-white">How to Inquire</h2>
              {inquirySteps.length > 0 ? (
                <ol className="mt-10 space-y-7">
                  {inquirySteps.map((step, i) => (
                    <li key={step._key} className="flex gap-5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-base font-semibold text-charcoal">
                        {i + 1}
                      </span>
                      <div className="pt-1.5">
                        <p className="text-lg font-semibold text-white">{step.title}</p>
                        {step.description && (
                          <p className="mt-1 text-base leading-relaxed text-white/80">{step.description}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
                  {columbarium?.inquiryNote ||
                    "For current information about the Columbarium, please reach out to the parish office directly."}
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-ivory p-7 text-charcoal md:p-9 lg:sticky lg:top-28">
                <h3 className="text-2xl font-semibold">Talk to the parish office</h3>
                {columbarium?.additionalNotes && (
                  <p className="mt-3 text-base leading-relaxed text-charcoal-light">{columbarium.additionalNotes}</p>
                )}
                {hasContacts && (
                  <div className="mt-6 space-y-1 border-t border-border pt-5">
                    {settings?.phone && (
                      <div>
                        <p className="text-sm font-semibold text-gold-dark">Parish office</p>
                        {officeTel ? (
                          <a href={officeTel} className="link-quiet text-xl">{settings.phone}</a>
                        ) : (
                          <p className="text-xl">{settings.phone}</p>
                        )}
                        {officeHours && <p className="text-base text-charcoal-light">Office hours: {officeHours}</p>}
                      </div>
                    )}
                    {settings?.email && (
                      <div>
                        <a href={`mailto:${settings.email}`} className="link-quiet break-all text-lg">{settings.email}</a>
                      </div>
                    )}
                    {(columbarium?.contactNumbers?.length ?? 0) > 0 && (
                      <div className="pt-3">
                        <p className="text-sm font-semibold text-gold-dark">Columbarium contact numbers</p>
                        <ul className="mt-1 flex flex-wrap gap-x-5">
                          {columbarium!.contactNumbers!.map((number) => {
                            const href = toTelHref(number);
                            return (
                              <li key={number}>
                                {href ? (
                                  <a href={href} className="link-quiet text-base">{number}</a>
                                ) : (
                                  <span className="text-base">{number}</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                <div className="mt-7">
                  <ButtonLink href={INQUIRY_HREF} variant="primary" className="w-full">
                    Send an Inquiry
                  </ButtonLink>
                  {settings?.googleMapsUrl && (
                    <a href={settings.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet mt-3 flex justify-center">
                      Get directions to the church<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

    </>
  );
}
