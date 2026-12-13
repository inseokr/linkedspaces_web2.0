/** Shared constants for the Hyodo site (hyodo.linkedspaces.com). */

export const SITE_NAME = "Hyodo";
/** App Store subtitle (marketing, ios-app-store-release.md). */
export const TAGLINE = "A quiet check-in, no cameras";
/** App Store promotional text (marketing, ios-app-store-release.md). */
export const DESCRIPTION =
  "Check in without calling. Hyodo stays quiet on a normal day. If a phone has been quiet for too long, it asks her first, and only then lets the family know. No location.";
export const SUPPORT_EMAIL = "yoobin@linkedspaces.com";
export const COMPANY = "LinkedSpaces LLC";

/**
 * Shown at the top of the legal pages. Update when the text changes, and keep
 * in step with the pocketverse hosted pages (src/server/homewatch/pages).
 */
export const LAST_UPDATED = "December 13, 2026";
export const LAST_UPDATED_KO = "2026년 12월 13일";

/** When the stored home locations were deleted (backend release, HOME-66 to HOME-71). */
export const LOCATION_DELETED_ON = "December 12, 2026";
export const LOCATION_DELETED_ON_KO = "2026년 12월 12일";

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
