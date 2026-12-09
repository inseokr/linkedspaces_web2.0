import LegalPage from "@/hyodo/components/LegalPage";
import { Blocks, inline, parseDoc } from "@/hyodo/lib/markdown";
import * as EN from "@/hyodo/content/en";
import * as KO from "@/hyodo/content/ko";
import { legalPath, SUPPORT_EMAIL, type Locale } from "@/hyodo/lib/site";

export type DocKind = "privacy" | "terms" | "support";

const CONTENT = {
  en: { privacy: EN.PRIVACY, terms: EN.TERMS, support: EN.SUPPORT },
  ko: { privacy: KO.PRIVACY, terms: KO.TERMS, support: KO.SUPPORT },
};

/** Privacy, Terms and Support, rendered from the text copied from the hosted pocketverse pages. */
export default function LegalDoc({
  kind,
  locale,
}: {
  kind: DocKind;
  locale: Locale;
}) {
  const doc = parseDoc(CONTENT[locale][kind]);
  const altHref = legalPath(locale === "ko" ? "en" : "ko", kind);
  const ko = locale === "ko";

  if (kind !== "support") {
    return (
      <LegalPage
        title={doc.title}
        intro={inline(doc.intro)}
        locale={locale}
        altHref={altHref}
      >
        <Blocks blocks={doc.blocks} />
      </LegalPage>
    );
  }

  // Support keeps the site's accordion: a paragraph that starts with a bold
  // question becomes a card; everything else renders as normal text.
  const groups: React.ReactNode[] = [];
  let cards: { q: string; a: string }[] = [];
  const flushCards = () => {
    if (!cards.length) return;
    groups.push(
      <div key={`cards-${groups.length}`} className="mb-4 flex flex-col gap-3">
        {cards.map((c) => (
          <details
            key={c.q}
            className="hw-card group px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[var(--hw-ink)]">
              {c.q}
              <span
                aria-hidden="true"
                className="text-xl leading-none text-[var(--hw-brand-mid)] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 mb-0">{inline(c.a)}</p>
          </details>
        ))}
      </div>,
    );
    cards = [];
  };
  doc.blocks.forEach((b, i) => {
    const lead = b.type === "p" ? b.text.match(/^\*\*(.+?)\*\*\s+(.*)$/) : null;
    if (b.type === "p" && lead) {
      cards.push({ q: lead[1], a: lead[2] });
      return;
    }
    flushCards();
    groups.push(<Blocks key={i} blocks={[b]} />);
  });
  flushCards();

  return (
    <LegalPage
      eyebrow={ko ? "도움말" : "Help"}
      title={doc.title}
      intro={inline(doc.intro)}
      showLastUpdated
      locale={locale}
      altHref={altHref}
    >
      {groups}
      <div className="hw-card mt-8 p-6 text-center">
        <h2 className="!mt-0">{ko ? "문의하기" : "Contact us"}</h2>
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Hyodo support")}`}
          className="hw-button !text-white !no-underline"
        >
          {ko
            ? `${SUPPORT_EMAIL} 으로 이메일 보내기`
            : `Email ${SUPPORT_EMAIL}`}
        </a>
      </div>
    </LegalPage>
  );
}
