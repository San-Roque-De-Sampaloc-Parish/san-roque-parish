import Image from "next/image";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { PARISH_SETTINGS_QUERY } from "@/sanity/lib/queries/parish";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { CookiePreferencesButton } from "@/components/consent/CookiePreferencesButton";
import { toTelHref } from "@/lib/phone";
import { Reveal } from "@/components/motion/Reveal";

const quickLinks = [
  { href: "/mass-sacraments", label: "Mass & Sacraments" },
  { href: "/live", label: "Live Mass" },
  { href: "/columbarium", label: "Columbarium" },
  { href: "/ministries", label: "Ministries" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/homilies", label: "Homilies" },
  { href: "/contact", label: "Contact" },
];

const footerHeading = "mb-3 font-sans text-base font-semibold text-gold-light";
const footerLink =
  "inline-flex min-h-11 items-center text-base text-white/85 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-(--duration-standard) ease-(--ease-out) hover:text-white hover:decoration-gold-light/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export async function Footer() {
  const { data: settings } = await sanityFetch({ query: PARISH_SETTINGS_QUERY });

  return (
    <footer className="bg-charcoal text-white/75">
      <div
        className="h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)" }}
        aria-hidden="true"
      />

      <Reveal className="container-parish pt-14 pb-12 md:pt-20">
        {/* Masthead */}
        <div data-motion="text" className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <Image
              src="/logo.png"
              alt="Official seal of San Roque de Sampaloc Parish, since 1987"
              width={96}
              height={96}
              className="h-20 w-20 flex-shrink-0 rounded-full ring-1 ring-gold/40 md:h-24 md:w-24"
            />
            <div>
              <p className="font-serif text-3xl font-medium leading-tight text-white md:text-4xl">
                {settings?.parishName ?? "San Roque de Sampaloc Parish"}
              </p>
              <p className="mt-2 text-base text-white/70">A Catholic Parish in the Archdiocese of Manila</p>
            </div>
          </div>
          <Link
            href="/give"
            className="inline-flex min-h-11 items-center justify-center self-start bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wider text-charcoal transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:self-auto"
          >
            Support the Parish
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div data-motion="item" className="lg:col-span-3">
            <h2 className={footerHeading}>Visit</h2>
            {settings?.address && (
              <p className="text-base leading-relaxed text-white/85">{settings.address}</p>
            )}
            <ul className="mt-3 space-y-1">
              {settings?.phone && (
                <li>
                  {toTelHref(settings.phone) ? (
                    <a href={toTelHref(settings.phone)!} className={footerLink}>
                      {settings.phone}
                    </a>
                  ) : (
                    <span className="text-base text-white/85">{settings.phone}</span>
                  )}
                </li>
              )}
              {settings?.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className={`${footerLink} break-all`}>
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <nav data-motion="item" className="lg:col-span-4" aria-label="Footer">
            <h2 className={footerHeading}>Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-motion="item" className="lg:col-span-2">
            <h2 className={footerHeading}>Connect</h2>
            <ul>
              {settings?.facebookUrl && (
                <li>
                  <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    Facebook
                  </a>
                </li>
              )}
              {settings?.youtubeUrl && (
                <li>
                  <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    YouTube
                  </a>
                </li>
              )}
              {settings?.messengerUrl && (
                <li>
                  <a href={settings.messengerUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    Messenger
                  </a>
                </li>
              )}
              {!settings?.facebookUrl && !settings?.youtubeUrl && !settings?.messengerUrl && (
                <li className="text-base italic text-white/60">Coming soon</li>
              )}
            </ul>
          </div>

          {settings?.footerInfo && (
            <div data-motion="item" className="sm:col-span-2 lg:col-span-3">
              <h2 className={footerHeading}>Parish Information</h2>
              <div className="text-base [&_a]:text-gold-light [&_a]:hover:text-white [&_p]:mb-2 [&_p]:text-white/80">
                <PortableTextRenderer value={settings.footerInfo} />
              </div>
            </div>
          )}
        </div>
      </Reveal>

      <div className="border-t border-white/10">
        <div className="container-parish py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center text-sm text-white/70 sm:text-left">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {settings?.parishName ?? "San Roque de Sampaloc Parish"}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Privacy
            </Link>
            <CookiePreferencesButton />
          </p>
        </div>
      </div>
    </footer>
  );
}
