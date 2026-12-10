import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import INSIGHTS, { formatDate, insightReadingMinutes } from "@/lib/insights";
import { ORG_ID, SITE_URL, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import { card, muted } from "@/components/content/RichText";

const PATH = "/insights";

export const metadata: Metadata = pageMetadata({
  title: "Insights: Practical IT Guides for Nigerian Businesses",
  description:
    "Plain-English guides from Tekktopia in Lagos on IT support costs, Microsoft 365, email security, backup, data protection and choosing a software developer.",
  path: PATH,
  keywords: [
    "IT guides Nigeria",
    "IT advice for small business Lagos",
    "Microsoft 365 Nigeria",
    "cybersecurity Nigeria",
    "NDPA compliance",
    "tech company in Lagos",
    "Tekktopia insights",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Insights", path: PATH },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}${PATH}#page`,
      url: `${SITE_URL}${PATH}`,
      name: "Tekktopia Insights",
      inLanguage: "en-NG",
      publisher: { "@id": ORG_ID },
      hasPart: INSIGHTS.map(a => ({
        "@type": "Article",
        headline: a.title,
        url: `${SITE_URL}${PATH}/${a.slug}`,
        datePublished: a.datePublished,
      })),
    },
  ],
};

export default function InsightsPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <section className="mx-auto max-w-5xl px-4 pt-36 pb-12 sm:px-6 md:pt-44">
        <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <span>Insights</span>
        </nav>
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">Insights</p>
        <h1 className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
          Practical IT guides for Nigerian businesses
        </h1>
        <p className={`mt-7 max-w-3xl text-lg leading-relaxed ${muted}`}>
          Straightforward advice from our team in Lagos for business owners and managers: what IT support should
          cost, how to set up Microsoft 365 properly, how to protect your email and your data, and how to choose
          the right people to build your software.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-28 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {INSIGHTS.map(a => (
            <Link key={a.slug} href={`${PATH}/${a.slug}`} className={`${card} group flex flex-col transition hover:border-orange`}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange">{a.category}</p>
              <h2 className="mt-3 font-display text-xl font-bold leading-snug">{a.title}</h2>
              <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{a.description}</p>
              <div className={`mt-auto flex items-center justify-between gap-3 pt-6 text-xs ${muted}`}>
                <span>
                  <time dateTime={a.datePublished}>{formatDate(a.datePublished)}</time>
                  {" · "}
                  {insightReadingMinutes(a)} min read
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:rotate-45 group-hover:text-orange group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
