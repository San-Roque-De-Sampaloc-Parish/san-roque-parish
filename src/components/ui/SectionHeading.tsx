export function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
  size = "default",
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  size?: "default" | "large";
}) {
  return (
    <div className={`mb-8 md:mb-10 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-semibold leading-[1.08] tracking-[-0.03em] ${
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
    </div>
  );
}
