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
export const LAST_UPDATED = "[RELEASE DATE: fill in on release day]";
export const LAST_UPDATED_KO = "[출시일: 출시 당일 입력]";

/**
 * Release-day facts for the privacy policy. Fill both in (EN and KO) before
 * this goes live, in step with pocketverse src/server/homewatch/pages (HOME-72):
 * - the date the stored home locations were deleted (backend release day);
 * - the longest MongoDB Atlas snapshot retention (owner to confirm).
 * While they hold the bracketed text, the pages show it as a visible placeholder.
 */
export const LOCATION_DELETED_ON = "[RELEASE DATE: fill in on release day]";
export const LOCATION_DELETED_ON_KO = "[출시일: 출시 당일 입력]";
export const BACKUP_RETENTION_DAYS =
  "[N days: owner to confirm Atlas snapshot policy]";
export const BACKUP_RETENTION_DAYS_KO =
  "[N일: Atlas 스냅샷 보관 기간을 확인한 뒤 입력]";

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
