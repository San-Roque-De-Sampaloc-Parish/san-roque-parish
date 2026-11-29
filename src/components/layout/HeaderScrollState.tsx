"use client";

import { useEffect } from "react";

// Sets html[data-scrolled] once the page leaves the top; globals.css swaps the header from transparent to solid on it.
export function HeaderScrollState() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => root.toggleAttribute("data-scrolled", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return null;
}
