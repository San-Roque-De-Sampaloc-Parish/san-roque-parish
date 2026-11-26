export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  centered = true,
  light = false,
  size = "default",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  centered?: boolean;
  light?: boolean;
  size?: "default" | "large";
}) {
  return (
    <div className={`mb-8 md:mb-10 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`mb-3 font-serif text-lg italic md:text-xl ${
            light ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-medium leading-[1.08] tracking-[-0.01em] ${
          size === "large"
            ? "text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)]"
            : "text-[clamp(2rem,1.5rem+2vw,3rem)]"
        } ${light ? "text-white" : "text-charcoal"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 ${
            size === "large" ? "text-lg md:text-xl" : "text-lg"
          } ${light ? "text-white/70" : "text-charcoal-light"}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-5 h-px w-16 accent-line-animated ${
          centered ? "mx-auto" : ""
        }`}
        style={{
          background: light
            ? "linear-gradient(90deg, transparent, var(--color-gold-light), transparent)"
            : "linear-gradient(90deg, var(--color-gold-dark), var(--color-gold), var(--color-gold-dark))",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
