import type { ReactNode } from "react";
import Link from "next/link";
import { legalPath } from "@/hyodo/lib/site";

/**
 * Minimal renderer for the hosted legal pages (src/hyodo/content/*.ts), which
 * are copied verbatim from pocketverse so the facts and wording stay identical.
 * It supports only what those pages use: # and ## headings, paragraphs,
 * "- " lists, tables, **bold**, *italic* and [links](url).
 */

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; rows: string[][] };

export type Doc = { title: string; intro: string; blocks: Block[] };

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

export function parseDoc(md: string): Doc {
  const lines = md.split("\n");
  let title = "";
  const blocks: Block[] = [];
  let para: string[] = [];
  let i = 0;

  const flush = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };

  for (; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) {
      flush();
    } else if (line.startsWith("# ")) {
      title = line.slice(2).trim();
    } else if (line.startsWith("## ")) {
      flush();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
    } else if (/^_.*_/.test(line) && !blocks.length) {
      // "_Last updated: ..._ · language links": rendered by LegalPage instead.
    } else if (line.startsWith("- ")) {
      flush();
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2).trim());
        i++;
      }
      i--;
      blocks.push({ type: "ul", items });
    } else if (line.startsWith("|")) {
      flush();
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|[\s|:-]+\|?$/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      i--;
      blocks.push({ type: "table", rows: rows.slice(1) }); // drop header row
    } else {
      para.push(line.trim());
    }
  }
  flush();

  // The first paragraph is the intro shown under the title.
  const first = blocks[0];
  const intro = first?.type === "p" ? first.text : "";
  return { title, intro, blocks: intro ? blocks.slice(1) : blocks };
}

/** Hosted-page links ("/homewatch/privacy?lang=ko") -> site links ("/ko/privacy"). */
function mapHref(href: string): string {
  const m = href.match(/^\/homewatch\/(privacy|terms|support)(\?lang=ko)?$/);
  return m ? legalPath(m[2] ? "ko" : "en", m[1]) : href;
}

export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={key++}>{inline(m[1])}</strong>);
    } else if (m[2] !== undefined) {
      out.push(<em key={key++}>{m[2]}</em>);
    } else {
      const href = mapHref(m[4]);
      out.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href}>
            {m[3]}
          </Link>
        ) : (
          <a key={key++} href={href}>
            {m[3]}
          </a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}>{inline(b.text)}</h2>;
          case "p":
            return <p key={i}>{inline(b.text)}</p>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ul>
            );
          case "table":
            return (
              <dl key={i} className="hw-data-list">
                {b.rows.map((r, j) => (
                  <div key={j}>
                    <dt>{inline(r[0])}</dt>
                    <dd>{inline(r[1])}</dd>
                  </div>
                ))}
              </dl>
            );
        }
      })}
    </>
  );
}
