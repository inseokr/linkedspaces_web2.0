import Link from "next/link";
import { LAST_UPDATED, LAST_UPDATED_KO, type Locale } from "@/hyodo/lib/site";

/** Shared shell for Privacy / Terms / Delete account: title, last-updated date, body. */
export default function LegalPage({
  eyebrow = "Legal",
  title,
  intro,
  showLastUpdated = true,
  locale = "en",
  altHref,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  showLastUpdated?: boolean;
  locale?: Locale;
  /** Same page in the other language; shows an EN/KO link when set. */
  altHref?: string;
  children: React.ReactNode;
}) {
  const ko = locale === "ko";
  return (
    <article lang={locale} className="hw-container-narrow pt-10 pb-6 sm:pt-16">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hw-brand-mid)]">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-[2rem] leading-tight font-semibold sm:text-[2.5rem]">
        {title}
      </h1>
      {(showLastUpdated || altHref) && (
        <p className="mt-2 text-sm text-[var(--hw-muted)]">
          {showLastUpdated &&
            (ko
              ? `최종 수정일: ${LAST_UPDATED_KO}`
              : `Last updated: ${LAST_UPDATED}`)}
          {showLastUpdated && altHref && " · "}
          {altHref && (
            <Link
              href={altHref}
              hrefLang={ko ? "en" : "ko"}
              lang={ko ? "en" : "ko"}
              className="font-semibold text-[var(--hw-brand)] hover:underline"
            >
              {ko ? "English" : "한국어"}
            </Link>
          )}
        </p>
      )}
      {intro && (
        <p className="mt-5 text-lg leading-relaxed text-[var(--hw-ink-soft)]">
          {intro}
        </p>
      )}
      <div className="hw-prose mt-6">{children}</div>
    </article>
  );
}
