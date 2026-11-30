import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroBackgroundMedia } from "@/components/home/HeroBackgroundMedia";
import { splitScheduleTimes } from "@/lib/schedule";
import { toTelHref } from "@/lib/phone";
import type { ScheduleEntry } from "../../../sanity.types";

export function HeroSection({
  settings,
}: {
  settings: {
    parishName: string | null;
    shortDescription: string | null;
    address?: string | null;
    phone?: string | null;
    sundayMassSchedule: Array<{ _key: string } & ScheduleEntry> | null;
  } | null;
}) {
  // A quick answer for the first screen; labels and notes (e.g. language)
  // are in the full schedule directly below.
  const sundayTimes = (settings?.sundayMassSchedule ?? []).flatMap((entry) =>
    entry.time ? splitScheduleTimes(entry.time) : [],
  );

  const phoneHref = settings?.phone ? toTelHref(settings.phone) : null;

  return (
    <section
      data-hero
      className="relative flex min-h-[85svh] items-center overflow-hidden bg-charcoal pt-(--header-h) text-ivory md:min-h-svh"
    >
      {/* Full-bleed background: looping video on tablet/desktop with no
          motion-reduction preference, static poster image otherwise
          (mobile widths, prefers-reduced-motion: reduce, or no JS). See
          HeroBackgroundMedia for why this needs to be a client component. */}
      <div className="hero-media absolute inset-0">
        <HeroBackgroundMedia />
      </div>

      {/* Text-legibility scrim only, no global color wash over the footage.
          Desktop (lg+, 1024px), where the layout splits into the
          asymmetric text-left/reliquary-right composition: neutral,
          horizontal, concentrated behind the left text column and fully
          transparent by the time it reaches the reliquary on the right.
          Below lg (mobile through tablet/portrait widths) the text column
          stacks full-width over the full-bleed image/video, so a top/bottom
          vignette protects the eyebrow/headline and the CTAs instead — the
          two-column split was tried down to 768px, but at tall/narrow
          tablet ratios object-cover has to crop so tightly that the
          reliquary fills nearly the entire visible frame no matter the
          object-position, leaving no clean negative space beside it; the
          full-width stacked treatment reads far more composed at that
          range. */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(17,12,13,0.78) 0%, rgba(17,12,13,0.68) 27%, rgba(17,12,13,0.3) 53%, rgba(17,12,13,0.06) 73%, transparent 85%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(17,12,13,0.68) 0%, rgba(17,12,13,0.65) 35%, rgba(17,12,13,0.64) 58%, rgba(17,12,13,0.7) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-parish relative w-full py-16 lg:py-0">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="hero-rise mb-3 font-serif text-xl italic text-gold-light [animation-delay:80ms] md:text-2xl">
              Welcome to
            </p>
            <h1 className="hero-rise mb-7 [animation-delay:180ms] max-w-3xl text-[clamp(2.75rem,1.8rem+4.2vw,5.25rem)] font-semibold leading-none tracking-[-0.035em] text-white">
              {settings?.parishName ?? "San Roque de Sampaloc Parish"}
            </h1>
            {settings?.shortDescription ? (
              <p className="hero-rise mb-10 max-w-lg text-lg [animation-delay:300ms] leading-relaxed text-white/95 md:text-xl">
                {settings.shortDescription}
              </p>
            ) : (
              <p className="hero-rise mb-10 max-w-lg text-lg [animation-delay:300ms] leading-relaxed text-white/95 md:text-xl">
                A Catholic community of faith, worship, and service in the heart
                of Sampaloc, Manila.
              </p>
            )}
            <div className="hero-rise flex flex-col gap-4 [animation-delay:420ms] sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="#mass-schedule"
                variant="gold"
                className="w-full sm:w-auto"
              >
                Mass Schedule
              </ButtonLink>
              <ButtonLink
                href={settings ? "#contact" : "/contact"}
                variant="outline-light"
                className="w-full sm:w-auto"
              >
                Plan Your Visit
              </ButtonLink>
            </div>
            {(sundayTimes.length > 0 || settings?.address || phoneHref) && (
              <dl className="hero-rise hero-rule relative mt-10 grid max-w-xl grid-cols-1 gap-6 pt-6 [animation-delay:540ms] sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-8">
                {sundayTimes.length > 0 && (
                  <div>
                    <dt className="mb-2 text-base font-semibold text-gold-light">Sunday Masses</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 font-serif text-xl tabular-nums text-white">
                        {sundayTimes.map((time, i) => (
                          <li key={`${time}-${i}`} className="whitespace-nowrap">{time}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {(settings?.address || phoneHref) && (
                  <div className="sm:border-l sm:border-white/25 sm:pl-8">
                    <dt className="mb-2 text-base font-semibold text-gold-light">Find us</dt>
                    {settings?.address && (
                    <dd>
                      <a
                        href="#contact"
                        className="text-lg leading-snug text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                      >
                        {settings.address}
                      </a>
                    </dd>
                    )}
                    {phoneHref && (
                      <dd>
                        <a
                          href={phoneHref}
                          className="inline-flex min-h-11 items-center text-lg tabular-nums text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                        >
                          {settings?.phone}
                        </a>
                      </dd>
                    )}
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      </div>

      {/* Short, crisp seam into the ivory Mass & Confession Schedule section
          below — the footage should stay visually clear almost to the very
          bottom of the hero. */}
      <div
        className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-ivory-warm to-transparent md:h-12"
        aria-hidden="true"
      />
    </section>
  );
}
