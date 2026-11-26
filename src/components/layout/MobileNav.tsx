"use client";

import { useEffect, useRef, useCallback, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function MobileNav({
  open,
  onClose,
  links,
  pathname,
  triggerRef,
}: {
  open: boolean;
  onClose: () => void;
  links: Array<{ href: string; label: string }>;
  pathname: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  // Stays mounted after close until the slide-out animation ends.
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
    } else if (wasOpenRef.current) {
      triggerRef.current?.focus();
      wasOpenRef.current = false;
    }
  }, [open, triggerRef]);

  if (!present) return null;
  const closing = !open;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation" inert={closing}>
      <div
        className={`fixed inset-0 bg-charcoal/50 ${closing ? "animate-[fadeOut_220ms_ease-in_both]" : "animate-[fadeIn_250ms_ease-out]"}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobile-navigation-panel"
        ref={panelRef}
        onAnimationEnd={(e) => {
          if (closing && e.target === e.currentTarget) setPresent(false);
        }}
        className={`fixed inset-y-0 right-0 w-full max-w-xs bg-ivory shadow-2xl flex flex-col ${
          closing
            ? "animate-[slideOutRight_240ms_cubic-bezier(0.55,0,1,0.45)_both]"
            : "animate-[slideInRight_350ms_cubic-bezier(0.22,1,0.36,1)]"
        }`}
      >
        <div className="h-0.5 bg-gold" aria-hidden="true" />
        <div className="flex items-center justify-between px-5 h-16 border-b border-border">
          <span className="text-base font-semibold font-serif text-burgundy">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 items-center justify-center -mr-2 text-charcoal-light hover:text-burgundy transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto overscroll-contain py-6" aria-label="Mobile navigation">
          <div className="px-4 mb-4">
            <Link
              href="/give"
              onClick={onClose}
              className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold uppercase tracking-wider bg-gold text-charcoal hover:bg-gold-light transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Donate
            </Link>
          </div>
          <ul className="space-y-0.5 px-4">
            {links.map((link) => {
              const current = pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-11 items-center border-l-2 px-4 py-3 text-sm font-medium uppercase tracking-wider rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${current ? "border-gold-dark bg-burgundy/5 text-burgundy" : "border-transparent text-charcoal hover:text-burgundy hover:bg-burgundy/5"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-border">
          <p className="text-xs text-charcoal-muted tracking-wide uppercase">San Roque de Sampaloc Parish</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
