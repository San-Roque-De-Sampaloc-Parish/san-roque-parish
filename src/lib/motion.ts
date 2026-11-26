// Motion tokens for GSAP (seconds). CSS counterparts live in globals.css (:root --duration-*, --ease-out).
export const DURATION = {
  fast: 0.2,
  standard: 0.4,
  editorial: 0.8,
  cinematic: 1.2,
} as const;

export const STAGGER = 0.08;

export const EASE = {
  standard: "power2.out",
  editorial: "power3.out",
  draw: "power2.inOut",
} as const;
