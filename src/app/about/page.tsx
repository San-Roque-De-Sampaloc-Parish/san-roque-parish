import type { Metadata } from "next";
import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import { PARISH_SETTINGS_QUERY, CLERGY_LIST_QUERY } from "@/sanity/lib/queries/parish";
import { urlFor } from "@/sanity/lib/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScheduleDisplay } from "@/components/ui/ScheduleDisplay";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { toTelHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about San Roque de Sampaloc Parish — our community, leadership, and mission.",
};

export default async function AboutPage() {
  const [{ data: settings }, { data: clergy }] = await Promise.all([
    sanityFetch({ query: PARISH_SETTINGS_QUERY }),
    sanityFetch({ query: CLERGY_LIST_QUERY }),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ name: "About" }]} />
      <PageHero
        title="About Our Parish"
        subtitle="A Catholic community of faith, worship, and service in Sampaloc, Manila."
      />

      {/* Our Story: shown only when the parish has written something or added a photo */}
      {(settings?.shortDescription || settings?.aboutStory || settings?.aboutImage?.asset) && (
      <Section bg="default">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className={settings.aboutImage?.asset ? "lg:col-span-7" : "max-w-3xl lg:col-span-12"}>
              <h2 className="heading-display">Our Story</h2>
              {settings.shortDescription && <p className="lede mt-5">{settings.shortDescription}</p>}
              {settings.aboutStory && (
                <div className="prose-parish mt-6 text-charcoal-light [&_p]:mb-4 [&_p]:leading-relaxed">
                  <PortableTextRenderer value={settings.aboutStory} />
                </div>
              )}
              <div className="mt-8">
                <ButtonLink href="/mass-sacraments" variant="outline">
                  View Mass Schedule
                </ButtonLink>
              </div>
            </div>

            {settings.aboutImage?.asset && (
              <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
                <div className="relative aspect-[4/5] rounded-t-full border border-gold/40 p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-t-full">
                    <Image
                      src={urlFor(settings.aboutImage).width(800).height(1000).fit("crop").url()}
                      alt={settings.aboutImage.alt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 35vw, 384px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </Section>
      )}

      {/* Clergy / Leadership */}
      {clergy.length > 0 && (
        <>
          <ScrollReveal>
        <Section bg="warm">
          <Container>
            <SectionHeading
              title="Our Clergy"
              subtitle="The priests and leaders who serve our parish community."
            />

            <div
              className={`grid grid-cols-1 gap-8 ${
                clergy.length === 1 ? "mx-auto max-w-md" : clergy.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {clergy.map((member) => {
                const hasPhoto = member.photo?.asset;

                return (
                  <article key={member._id} className="rounded-2xl overflow-hidden border border-border bg-white">
                    <div className="relative aspect-[4/5] bg-parchment">
                      {hasPhoto ? (
                        <Image
                          src={urlFor(member.photo!).width(640).height(800).fit("crop").url()}
                          alt={member.photo!.alt ?? member.name}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <svg
                          className="absolute inset-0 m-auto h-16 w-16 text-burgundy/20"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                          />
                        </svg>
                      )}
                    </div>
                    <div className="p-7 md:p-8">
                      <p className="mb-2 text-base font-semibold text-gold-dark">{member.position}</p>
                      <h3 className="mb-4 text-2xl font-semibold text-charcoal md:text-3xl">{member.name}</h3>
                      {member.biography && (
                        <div className="text-base leading-relaxed text-charcoal-light">
                          <PortableTextRenderer value={member.biography} />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </Section>
          </ScrollReveal>
        </>
      )}

      {/* Parish Information */}
      {(settings?.address || settings?.phone || settings?.email || settings?.officeHours) && (
        <ScrollReveal delay={80}>
        <Section bg="default">
          <Container>
            <SectionHeading
              title="Parish Information"
            />

            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {(settings.address || settings.phone || settings.email) && (
                  <div className="rounded-2xl bg-white border border-border p-8">
                    <h3 className="text-sm font-semibold text-gold-dark mb-5">
                      Contact Details
                    </h3>
                    <div className="space-y-3">
                      {settings.address && (
                        <div>
                          <p className="text-sm text-charcoal-muted mb-1">Address</p>
                          <p className="text-base text-charcoal">{settings.address}</p>
                        </div>
                      )}
                      {settings.phone && (
                        <div>
                          <p className="text-sm text-charcoal-muted mb-1">Phone</p>
                          {toTelHref(settings.phone) ? (
                            <a href={toTelHref(settings.phone)!} className="text-base text-burgundy hover:text-burgundy-light transition-colors">
                              {settings.phone}
                            </a>
                          ) : (
                            <p className="text-base text-charcoal">{settings.phone}</p>
                          )}
                        </div>
                      )}
                      {settings.email && (
                        <div>
                          <p className="text-sm text-charcoal-muted mb-1">Email</p>
                          <a href={`mailto:${settings.email}`} className="break-all text-base text-burgundy hover:text-burgundy-light transition-colors">
                            {settings.email}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {settings.officeHours && settings.officeHours.length > 0 && (
                  <div className="rounded-2xl bg-white border border-border p-8">
                    <ScheduleDisplay schedules={settings.officeHours} title="Office Hours" />
                  </div>
                )}
              </div>

              <div className="text-center mt-10">
                <ButtonLink href="/contact" variant="outline">
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </Container>
        </Section>
        </ScrollReveal>
      )}
    </>
  );
}
