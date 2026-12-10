import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import INSIGHTS, { formatDate, getInsight, insightReadingMinutes, insightWordCount } from "@/lib/insights";
import { ORG_ID, SHARE_IMAGE, SITE_URL, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import { Blocks, Linked, card, muted } from "@/components/content/RichText";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INSIGHTS.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return pageMetadata({
    title: a.metaTitle,
    description: a.description,
    path: `/insights/${a.slug}`,
    keywords: a.keywords,
    publishedTime: a.datePublished,
  });
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();

  const path = `/insights/${a.slug}`;
  const url = `${SITE_URL}${path}`;
  const others = INSIGHTS.filter(o => o.slug !== a.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: a.title,
        description: a.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}${SHARE_IMAGE.url}`,
        datePublished: a.datePublished,
        dateModified: a.datePublished,
        inLanguage: "en-NG",
        articleSection: a.category,
        keywords: a.keywords.join(", "),
        wordCount: insightWordCount(a),
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: a.title, path },
      ]),
    ],
  };

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <article className="mx-auto max-w-3xl px-4 pt-36 pb-12 sm:px-6 md:pt-44">
        <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/insights" className="hover:text-orange">Insights</Link>
        </nav>
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">{a.category}</p>
        <h1 className="font-display text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl">{a.title}</h1>
        <p className={`mt-6 text-sm ${muted}`}>
          By Tekktopia, Lagos
          {" · "}
          <time dateTime={a.datePublished}>{formatDate(a.datePublished)}</time>
          {" · "}
          {insightReadingMinutes(a)} min read
        </p>

        <div className="mt-6 text-lg">
          {a.intro.map(p => (
            <p key={p} className={`mt-5 leading-[1.8] ${muted}`}><Linked text={p} /></p>
          ))}
        </div>

        {a.sections.map(s => (
          <section key={s.heading} className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{s.heading}</h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}

        <section className={`${card} mt-14 p-7 sm:p-9`}>
          <h2 className="font-display text-2xl font-bold tracking-tight">How Tekktopia can help</h2>
          <p className={`mt-4 leading-[1.8] ${muted}`}>{a.help.text}</p>
          <ul className="mt-5 space-y-2 text-sm font-semibold">
            {a.help.links.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex items-center gap-1.5 text-orange underline-offset-4 hover:underline">
                  {l.label} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-blue px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-light"
          >
            Talk to us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </article>

      <section className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">More insights</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map(o => (
            <Link key={o.slug} href={`/insights/${o.slug}`} className={`${card} group transition hover:border-orange`}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange">{o.category}</p>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{o.title}</h3>
            </Link>
          ))}
        </div>
        <Link href="/insights" className={`mt-6 inline-block text-sm ${muted} hover:text-orange`}>
          All insights
        </Link>
      </section>
    </div>
  );
}
