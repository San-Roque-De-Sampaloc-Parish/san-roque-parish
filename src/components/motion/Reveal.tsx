"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DURATION, EASE, STAGGER } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Inline styles GSAP leaves behind are removed once each tween ends, so CSS hovers own the element again.
const CLEAR = "opacity,transform,transformOrigin,clipPath,transition,strokeDasharray,strokeDashoffset";

/**
 * One play-once scroll timeline for a section. Children opt in with data-motion:
 * - text:  eyebrow, heading, lede, CTA row; rises and fades, staggered
 * - item:  rows, cards, figures; rises and fades after the text, staggered
 * - line:  rules and dividers; draws in from the left
 * - image: photo frame; unveils downward while its <img> settles from a slight scale
 * - arch:  arched photo frame; unveils upward, slower (Columbarium signature)
 * - draw:  SVG path with pathLength="1"; stroke draws on
 * - fade:  atmosphere (glows, flames); slow opacity only
 *
 * Markup is fully visible from the server. Hidden states are applied only after JS
 * runs, only without prefers-reduced-motion, and never to a section already on
 * screen when the page loads (that would flash content the reader can already see).
 */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        if (root.getBoundingClientRect().top < window.innerHeight) return;

        const q = gsap.utils.selector(root);
        const pick = (role: string) => q(`[data-motion="${role}"]`);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
          defaults: { ease: EASE.editorial, clearProps: CLEAR },
        });

        const lines = pick("line");
        const images = pick("image");
        const arches = pick("arch");
        const paths = pick("draw");
        const texts = pick("text");
        const items = pick("item");
        const fades = pick("fade");
        // Text waits for the architecture to begin rising when a section has one.
        const textAt = arches.length || paths.length ? 0.4 : 0.1;

        if (lines.length)
          tl.from(lines, { scaleX: 0, transformOrigin: "left center", duration: DURATION.editorial }, 0);
        if (images.length)
          tl.fromTo(
            images,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.cinematic, stagger: STAGGER },
            0.1,
          );
        if (arches.length)
          tl.fromTo(
            arches,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 },
            0,
          );
        const photos = q('[data-motion="image"] img, [data-motion="arch"] img');
        if (photos.length)
          // transition:none stops CSS hover transitions from easing GSAP's per-frame scale.
          tl.fromTo(
            photos,
            { scale: 1.08, transition: "none" },
            { scale: 1, transition: "none", duration: 1.4, ease: EASE.standard },
            0,
          );
        if (paths.length)
          tl.fromTo(
            paths,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.4, ease: EASE.draw, stagger: 0.15 },
            0,
          );
        if (texts.length)
          tl.from(texts, { y: 18, opacity: 0, duration: DURATION.editorial, stagger: STAGGER }, textAt);
        if (items.length)
          tl.from(items, { y: 24, opacity: 0, duration: DURATION.editorial, stagger: STAGGER }, textAt + 0.15);
        if (fades.length)
          tl.from(fades, { opacity: 0, duration: DURATION.cinematic, ease: "power1.out", stagger: 0.12 }, 0.6);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
