import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { breadcrumbJsonLd, jsonLdString, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/projects/almond-gavel-rent-tracker";

export const metadata: Metadata = pageMetadata({
  title: "Case Study: Rent Tracking Software for a Lagos Firm",
  description:
    "How Tekktopia built a rent tracker and client portal for Almond & Gavel in Lagos: tenancy schedules, part payments, automatic reminders and live updates.",
  path: PATH,
  keywords: [
    "rent tracking software Nigeria",
    "property management software Lagos",
    "custom software development Lagos",
    "software company in Lagos",
    "Tekktopia case study",
  ],
});

const FEATURES = [
  {
    title: "Rent schedules from each tenancy",
    body: "Monthly, quarterly, six-monthly or yearly rent is scheduled automatically. Payments clear the oldest rent first, and part payments, credit and reversals are handled.",
  },
  {
    title: "Reminders nobody has to remember",
    body: "Landlords and the firm are emailed a month and two weeks before rent is due. Tenants get reminders before and on the due date, and follow-ups when rent is late. Receipts go out straight away.",
  },
  {
    title: "Live updates everywhere",
    body: "A payment recorded on one screen shows on every open screen within a second, with push alerts on staff and landlords' phones.",
  },
  {
    title: "Each landlord sees only their own",
    body: "Firm admins see every client. Each landlord sees only their own properties, tenants and payments, behind two-step sign-in.",
  },
  {
    title: "Messaging and documents in one place",
    body: "The firm and each landlord message each other with attachments and read receipts, linked to a tenancy, property or payment. Firm staff keep documents in a built-in drive.",
  },
  {
    title: "Runs on the firm's own server",
    body: "The system is self-hosted on Almond & Gavel's own server, so their client data stays with them.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "Almond & Gavel Rent Tracker", path: PATH },
    ]),
    {
      "@type": "Article",
      headline: "Rent tracking software for a Lagos legal and property firm",
      url: `${SITE_URL}${PATH}`,
      datePublished: "2026-12-08",
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: "Custom rent tracking and client portal software built by Tekktopia in Lagos, Nigeria",
    },
  ],
};

const card = "rounded-2xl border border-border bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]";
const muted = "text-slate-600 dark:text-white/60";

export default function AlmondGavelCaseStudy() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <section className="mx-auto max-w-4xl px-4 pt-36 pb-12 sm:px-6 md:pt-44">
        <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/projects" className="hover:text-orange">Projects</Link>
          <span className="mx-2">/</span>
          <span>Almond &amp; Gavel</span>
        </nav>
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">Case study · Web app · 2026</p>
        <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
          Rent tracking software for a Lagos legal and property firm
        </h1>
        <p className={`mt-7 text-lg leading-relaxed ${muted}`}>
          Almond &amp; Gavel manages rent for landlord clients. Tracking who had paid, who was late and who needed a
          reminder was manual work. Tekktopia built them a rent tracker and client portal that does it automatically.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">What we built</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FEATURES.map(f => (
            <div key={f.title} className={card}>
              <h3 className="font-display text-lg font-bold">{f.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">Technology</h2>
        <p className={`mt-4 leading-relaxed ${muted}`}>
          React and TypeScript on the front end, a Node.js (Fastify) API, a PostgreSQL database, and Docker for
          deployment, with email reminders and optional SMS and WhatsApp alerts.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-10 pb-28 sm:px-6">
        <div className={`${card} p-8 sm:p-10`}>
          <h2 className="font-display text-2xl font-black tracking-tight">Need software like this for your business?</h2>
          <p className={`mt-3 ${muted}`}>
            Tekktopia is a <Link href="/tech-company-lagos-nigeria" className="text-orange hover:underline">technology company in Lagos</Link> building{" "}
            <Link href="/services/software-development" className="text-orange hover:underline">custom software</Link> for Nigerian businesses.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-blue px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-light"
          >
            Talk to us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
