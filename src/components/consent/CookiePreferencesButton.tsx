"use client";

import { useConsent } from "./ConsentProvider";

export function CookiePreferencesButton() {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={openPreferences} className="inline-flex min-h-11 items-center hover:text-white transition-colors">
      Cookie Preferences
    </button>
  );
}
