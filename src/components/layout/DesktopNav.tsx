"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Client only for usePathname: marks the current page the way MobileNav does.
export function DesktopNav({ links }: { links: Array<{ href: string; label: string }> }) {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const current = pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(`${link.href}/`));

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className="relative px-2 xl:px-3 py-2 text-[13px] font-medium uppercase tracking-wider text-(--hdr-link) hover:text-(--hdr-accent) focus-visible:text-(--hdr-accent) aria-[current=page]:text-(--hdr-accent) after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-(--duration-standard) after:ease-(--ease-out) hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100"
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
