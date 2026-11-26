import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/motion/Reveal";

/** Round-headed arch sheltering three lit votive candles. Decorative. */
function VotiveArch({ className = "" }: { className?: string }) {
  const candles = [
    { x: 84, top: 214 },
    { x: 120, top: 196 },
    { x: 156, top: 222 },
  ];
  return (
    <svg className={className} viewBox="0 0 240 320" fill="none" aria-hidden="true">
      <path data-motion="draw" pathLength={1} d="M20 320V120a100 100 0 0 1 200 0v200" stroke="currentColor" strokeWidth="1" />
      <path data-motion="draw" pathLength={1} d="M44 320V122a76 76 0 0 1 152 0v198" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      <path data-motion="draw" pathLength={1} d="M120 4v32M108 16h24" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      {/* Candle glow */}
      <ellipse data-motion="fade" cx="120" cy="214" rx="58" ry="46" fill="currentColor" opacity="0.08" />
      {candles.map(({ x, top }) => (
        <g key={x}>
          <path
            data-motion="fade"
            d={`M${x} ${top - 26}c-6 9-6 15 0 19 6-4 6-10 0-19z`}
            fill="currentColor"
            opacity="0.9"
          />
          <path d={`M${x} ${top - 7}v7`} stroke="currentColor" strokeWidth="0.75" />
          <rect x={x - 11} y={top} width="22" height={292 - top} stroke="currentColor" strokeWidth="1" />
        </g>
      ))}
      <path d="M58 292h124" stroke="currentColor" strokeWidth="1" />
      <path d="M0 320h240" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
    </svg>
  );
}

export function PrayerRequestSection() {
  return (
    <section className="relative overflow-hidden bg-burgundy-dark py-16 text-white md:py-24">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 85% 100%, rgba(184,148,62,0.14) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <Reveal className="container-parish relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-motion="text" className="mb-4 font-serif text-xl italic text-gold-light md:text-2xl">
              We are here for you
            </p>
            <h2 data-motion="text" className="heading-display text-white">Need Prayers?</h2>
            <p data-motion="text" className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              Our parish community is here for you. Reach out and let us lift your
              intentions in prayer.
            </p>
            <div data-motion="text" className="mt-10">
              <ButtonLink href="/prayer-request" variant="gold" className="w-full sm:w-auto">
                Send a Prayer Request
              </ButtonLink>
            </div>
            <figure data-motion="text" className="mt-12 max-w-xl border-t border-gold/40 pt-6">
              <blockquote className="font-serif text-xl italic leading-relaxed text-white/90 md:text-2xl">
                &ldquo;Do not be anxious about anything, but in everything, by prayer and
                petition, with thanksgiving, present your requests to God.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-base text-gold-light">Philippians 4:6</figcaption>
            </figure>
          </div>
          <div className="flex justify-center lg:col-span-4 lg:col-start-9 lg:justify-end">
            <VotiveArch className="h-56 w-auto text-gold-light/80 md:h-72 lg:h-96" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
