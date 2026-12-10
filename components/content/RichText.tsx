import Link from "next/link";
import type { InsightBlock } from "@/lib/insights";

export const muted = "text-slate-600 dark:text-white/65";
export const card =
  "rounded-2xl border border-border bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]";
export const linkClass = "text-orange underline-offset-4 hover:underline";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders text, turning [label](/path) into internal links. */
export function Linked({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(
      <Link key={at} href={m[2]} className={linkClass}>
        {m[1]}
      </Link>,
    );
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Body copy blocks: paragraphs, bulleted lists and numbered lists. */
export function Blocks({ blocks }: { blocks: InsightBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === "string") {
          return (
            <p key={i} className={`mt-5 leading-[1.8] ${muted}`}>
              <Linked text={b} />
            </p>
          );
        }
        if ("list" in b) {
          return (
            <ul key={i} className={`mt-5 list-disc space-y-3 pl-5 leading-[1.75] marker:text-orange ${muted}`}>
              {b.list.map(item => (
                <li key={item} className="pl-1"><Linked text={item} /></li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={i} className={`mt-5 list-decimal space-y-3 pl-5 leading-[1.75] marker:font-semibold marker:text-orange ${muted}`}>
            {b.steps.map(item => (
              <li key={item} className="pl-1"><Linked text={item} /></li>
            ))}
          </ol>
        );
      })}
    </>
  );
}
