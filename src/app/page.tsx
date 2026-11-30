import { sanityFetch } from "@/sanity/lib/live";
import { PARISH_SETTINGS_QUERY } from "@/sanity/lib/queries/parish";
import { MINISTRIES_LIST_QUERY, SACRAMENTS_LIST_QUERY } from "@/sanity/lib/queries/parish";
import { FEATURED_ANNOUNCEMENT_QUERY, ANNOUNCEMENTS_LIST_QUERY } from "@/sanity/lib/queries/announcements";
import { UPCOMING_EVENTS_QUERY } from "@/sanity/lib/queries/events";
import { LATEST_HOMILY_QUERY } from "@/sanity/lib/queries/homilies";
import { FAQS_LIST_QUERY } from "@/sanity/lib/queries/faqs";
import { COLUMBARIUM_TEASER_QUERY } from "@/sanity/lib/queries/columbarium";
import { getPlaceDetails } from "@/lib/google-places";
import { fetchLiveStreamData } from "@/lib/liveStreamFetch";
import { HeroSection } from "@/components/home/HeroSection";
import { MassScheduleSection } from "@/components/home/MassScheduleSection";
import { LiveMassSection } from "@/components/home/LiveMassSection";
import { FeaturedAnnouncementSection } from "@/components/home/FeaturedAnnouncementSection";
import { UpcomingEventsSection } from "@/components/home/UpcomingEventsSection";
import { SacramentsSection } from "@/components/home/SacramentsSection";
import { LatestHomilySection } from "@/components/home/LatestHomilySection";
import { ColumbariumSection } from "@/components/home/ColumbariumSection";
import { MinistriesSection } from "@/components/home/MinistriesSection";
import { PrayerRequestSection } from "@/components/home/PrayerRequestSection";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { SupportParishSection } from "@/components/home/SupportParishSection";
import { VisitContactSection } from "@/components/home/VisitContactSection";

// Only needed because of the Live Mass section's 30s-revalidate fetch
// (see src/lib/liveStreamFetch.ts) — every other section on this page
// still relies on Sanity's on-demand Live Content API revalidation.
export const revalidate = 30;

export default async function HomePage() {
  const [
    { data: settings },
    { data: featuredAnnouncement },
    { data: announcements },
    { data: events },
    { data: sacraments },
    { data: homily },
    { data: ministries },
    { data: faqs },
    { data: columbarium },
    placeDetails,
    liveStreamData,
  ] = await Promise.all([
    sanityFetch({ query: PARISH_SETTINGS_QUERY }),
    sanityFetch({ query: FEATURED_ANNOUNCEMENT_QUERY }),
    sanityFetch({ query: ANNOUNCEMENTS_LIST_QUERY }),
    sanityFetch({ query: UPCOMING_EVENTS_QUERY }),
    sanityFetch({ query: SACRAMENTS_LIST_QUERY }),
    sanityFetch({ query: LATEST_HOMILY_QUERY }),
    sanityFetch({ query: MINISTRIES_LIST_QUERY }),
    sanityFetch({ query: FAQS_LIST_QUERY }),
    sanityFetch({ query: COLUMBARIUM_TEASER_QUERY }),
    getPlaceDetails(),
    fetchLiveStreamData(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />

      <MassScheduleSection settings={settings} />

      <LiveMassSection
        liveStream={liveStreamData?.liveStream}
        facebookPageUrl={liveStreamData?.facebookUrl}
      />

      <FeaturedAnnouncementSection featuredAnnouncement={featuredAnnouncement} announcements={announcements} />

      <UpcomingEventsSection events={events} />

      <SacramentsSection sacraments={sacraments} />

      <LatestHomilySection homily={homily} />

      <ColumbariumSection columbarium={columbarium} />

      <MinistriesSection ministries={ministries} />

      <PrayerRequestSection image={settings?.prayerSectionImage} />

      <GoogleReviewsSection place={placeDetails} />

      <FAQSection faqs={faqs} />

      <SupportParishSection settings={settings} />

      <VisitContactSection settings={settings} />
    </>
  );
}
