/** Shared constants for the Hyodo site (hyodo.linkedspaces.com). */

export const SITE_NAME = "Hyodo";
/** App Store subtitle (marketing, ios-app-store-release.md). */
export const TAGLINE = "A quiet check-in, no cameras";
/** App Store promotional text (marketing, ios-app-store-release.md). */
export const DESCRIPTION =
  "Check in without calling. Hyodo stays quiet on a normal day, and sends a home inactivity alert only if a phone sits unused at home for too long.";
export const SUPPORT_EMAIL = "yoobin@linkedspaces.com";
export const COMPANY = "LinkedSpaces LLC";

/**
 * Shown at the top of the legal pages. Update when the text changes, and keep
 * in step with the pocketverse hosted pages (src/server/homewatch/pages).
 */
export const LAST_UPDATED = "December 8, 2026";
export const LAST_UPDATED_KO = "2026년 12월 8일";

export type Locale = "en" | "ko";

/** Store links. Leave null until the listing is live; the badge shows "Coming soon". */
export const APP_STORE_URL: string | null = null;
export const PLAY_STORE_URL: string | null = null;

export const NAV_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
  { href: "/delete-account", label: "Delete account" },
] as const;

/** Path of a legal page in the given language, e.g. ("ko", "privacy") -> "/ko/privacy". */
export function legalPath(locale: Locale, page: string): string {
  return locale === "ko" ? `/ko/${page}` : `/${page}`;
}
