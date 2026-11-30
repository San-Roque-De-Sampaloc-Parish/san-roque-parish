import Link from "next/link";
import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  backLink,
  motif = "none",
  image,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backLink?: { href: string; label: string };
  motif?: "none" | "cross";
  /** Optional photograph shown beside the text on larger screens, below it
   * on smaller ones. When omitted, the hero renders exactly as before. */
  image?: { src: string; alt: string };
  /** Optional buttons shown under the subtitle, for pages whose first job is an action. */
  actions?: React.ReactNode;
}) {
  const compact = Boolean(backLink);

  return (
    <section
      data-hero
      className={`relative bg-burgundy-dark pt-(--header-h) text-white overflow-hidden ${
        compact ? "" : "lg:flex lg:items-center lg:min-h-[48svh]"
      }`}
    >
      {/* Atmospheric wash, echoing the homepage hero at a calmer intensity */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 30%, rgba(107,29,42,0.5) 0%, transparent 55%), radial-gradient(ellipse at 85% 70%, rgba(184,148,62,0.07) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      {motif === "cross" && (
        <svg
          className="absolute right-[6%] top-1/2 -translate-y-1/2 w-40 h-40 md:w-56 md:h-56 text-gold/[0.07] hidden sm:block"
          viewBox="0 0 80 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          aria-hidden="true"
        >
          <path d="M40 5v70M15 30h50" strokeLinecap="round" />
        </svg>
      )}

      <div
        className={`container-parish relative hero-content ${
          compact ? "py-12 md:py-16" : "py-16 md:py-24"
        }`}
      >
        <div className={image ? "lg:grid lg:grid-cols-5 lg:gap-12 lg:items-center" : ""}>
          <div className={image ? "lg:col-span-3" : ""}>
            {backLink && (
              <Link
                href={backLink.href}
                className="mb-6 inline-flex min-h-11 items-center gap-2 text-base text-white/80 transition-colors hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                {backLink.label}
              </Link>
            )}

            {eyebrow && (
              <p className="mb-3 font-serif text-xl italic text-gold-light md:text-2xl">
                {eyebrow}
              </p>
            )}

            <h1
              className={`max-w-3xl font-semibold leading-[1.05] tracking-[-0.035em] ${
                compact
                  ? "text-[clamp(2.25rem,1.7rem+2.2vw,3.25rem)]"
                  : "text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)]"
              }`}
            >
              {title}
            </h1>

            {subtitle && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
                {subtitle}
              </p>
            )}

            {actions ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            ) : (
              <div className="mt-8 h-px w-16 bg-gold/70" aria-hidden="true" />
            )}
          </div>

          {image && (
            <div className="mt-10 lg:mt-0 lg:col-span-2">
              <div className="relative aspect-[4/5] max-w-sm mx-auto lg:max-w-none border border-gold/30 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, (min-width: 640px) 60vw, 85vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
