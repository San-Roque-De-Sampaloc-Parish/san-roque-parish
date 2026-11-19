"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { MobileNav } from "./MobileNav";

export function MobileMenuTrigger({
  links,
}: {
  links: Array<{ href: string; label: string }>;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const wideScreen = window.matchMedia("(min-width: 1024px)");
    const closeOnWideScreen = () => {
      if (wideScreen.matches) setMobileOpen(false);
    };

    wideScreen.addEventListener("change", closeOnWideScreen);
    return () => wideScreen.removeEventListener("change", closeOnWideScreen);
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center -mr-2 text-charcoal hover:text-burgundy transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-panel"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={links}
        pathname={pathname}
        triggerRef={triggerRef}
      />
    </>
  );
}
