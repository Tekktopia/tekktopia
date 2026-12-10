import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PRODUCTS from "@/lib/products";
import { breadcrumbJsonLd, jsonLdString, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Products: Tekktopia Workspace, Schoolivio, TopiaDesk, CribXpert & Apex POB",
  description:
    "Software built and run by Tekktopia in Lagos: Tekktopia Workspace for business email, chat and meetings, Schoolivio for school management, TopiaDesk for customer support and CRM, CribXpert for short-let bookings, and Apex POB for personnel on board and site safety.",
  path: "/products",
  keywords: [
    "Tekktopia Workspace",
    "business email Nigeria",
    "business email on your own domain",
    "team chat and video meetings",
    "school management software Nigeria",
    "Schoolivio",
    "customer support software Nigeria",
    "helpdesk software Africa",
    "TopiaDesk",
    "short-let booking Nigeria",
    "CribXpert",
    "Apex POB",
    "POB system Nigeria",
    "personnel on board software",
    "mustering and headcount software",
    "Tekktopia products",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
    ]),
    ...PRODUCTS.map(p => ({
      "@type": "SoftwareApplication",
      name: p.name,
      ...(p.live === false ? {} : { url: p.url }),
      applicationCategory: p.category,
      operatingSystem: "Web",
      description: p.summary,
      creator: { "@id": `${SITE_URL}/#organization` },
    })),
  ],
};

const card = "rounded-2xl border border-border bg-white/70 p-7 dark:border-white/10 dark:bg-white/[0.03]";
const muted = "text-slate-600 dark:text-white/60";

export default function ProductsPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <section className="mx-auto max-w-5xl px-4 pt-36 pb-12 sm:px-6 md:pt-44">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">Built and run by Tekktopia</p>
        <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">Our products</h1>
        <p className={`mt-6 max-w-3xl text-lg leading-relaxed ${muted}`}>
          Besides building software for clients, we build and run our own.
        </p>
      </section>

      <section className="mx-auto max-w-5xl space-y-6 px-4 pb-28 sm:px-6">
        {PRODUCTS.map(p => (
          <article key={p.name} id={p.slug} className={`${card} scroll-mt-28`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${muted}`}>{p.category}</p>
                <h2 className="mt-2 font-display text-3xl font-black tracking-tight">{p.name}</h2>
              </div>
              {p.live === false ? (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-light"
                >
                  Request a demo <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-light"
                >
                  Visit {p.domain} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
            <p className={`mt-4 max-w-3xl leading-relaxed ${muted}`}>{p.summary}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {p.points.map(pt => (
                <li key={pt} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" /> <span>{pt}</span>
                </li>
              ))}
            </ul>
            {p.trial && <p className={`mt-5 text-sm ${muted}`}>{p.trial}, no credit card required.</p>}
          </article>
        ))}

        <p className={`pt-4 text-center ${muted}`}>
          Want software like this for your business?{" "}
          <Link href="/contact" className="font-semibold text-orange hover:underline">Talk to us</Link>
        </p>
      </section>
    </div>
  );
}
