import Image from "next/image";
import Link from "next/link";
import { MobileMenuTrigger } from "./MobileMenuTrigger";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/mass-sacraments", label: "Sacraments" },
  { href: "/ministries", label: "Ministries" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/homilies", label: "Homilies" },
  { href: "/contact", label: "Contact" },
];

// The mobile drawer has room for more items than the desktop bar, which is
// already near its practical width limit at the 1024px breakpoint where it
// first appears (see docs/DECISIONS.md). Live Mass and Columbarium are
// reachable here and from the footer's Quick Links instead of forcing more
// items into the desktop bar.
const mobileNavLinks = [
  ...navLinks.slice(0, 1),
  { href: "/live", label: "Live Mass" },
  ...navLinks.slice(1, 3),
  { href: "/columbarium", label: "Columbarium" },
  ...navLinks.slice(3),
];

export function Header() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div
        className="h-0.5"
        style={{ background: "linear-gradient(90deg, var(--color-gold-dark), var(--color-gold), var(--color-gold-light), var(--color-gold), var(--color-gold-dark))" }}
        aria-hidden="true"
      />
      <div className="site-header-bar relative isolate border-b border-(--hdr-border) bg-(--hdr-bg) backdrop-blur-(--hdr-blur)">
        <div className="container-parish flex items-center justify-between h-16 md:h-[4.5rem]">
          <Link href="/" className="flex items-center gap-3 group">
            {/* Official parish seal; decorative here because the name is set beside it. */}
            <Image
              src="/logo.png"
              alt=""
              width={48}
              height={48}
              priority
              className="h-10 w-10 flex-shrink-0 rounded-full md:h-12 md:w-12"
            />
            <div className="flex flex-col">
              <span className="whitespace-nowrap text-base md:text-lg font-semibold font-serif text-(--hdr-brand) leading-tight group-hover:text-(--hdr-accent)">
                San Roque Parish
              </span>
              <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.15em] text-(--hdr-muted) hidden sm:block leading-none">
                Sampaloc, Manila
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-2 xl:px-3 py-2 text-[13px] font-medium uppercase tracking-wider text-(--hdr-link) hover:text-(--hdr-accent) focus-visible:text-(--hdr-accent) after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-(--duration-standard) after:ease-(--ease-out) hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/give"
              className="ml-2 xl:ml-3 inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wider bg-gold text-charcoal hover:bg-gold-light hover:shadow-[0_6px_16px_-8px_rgb(122_101_41/0.7)] active:scale-[0.97] transition-[background-color,box-shadow,transform] duration-(--duration-fast) ease-(--ease-out) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Donate
            </Link>
          </nav>

          <MobileMenuTrigger links={mobileNavLinks} />
        </div>
      </div>
    </header>
  );
}
