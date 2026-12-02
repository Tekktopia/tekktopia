import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import SERVICES from "@/lib/services-data";
import { BUSINESS, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/tech-company-lagos-nigeria";

export const metadata: Metadata = pageMetadata({
  title: "Tech Company in Lagos, Nigeria — IT & Software Firm",
  description:
    "Looking for a tech company in Lagos or an IT firm in Nigeria? Tekktopia builds software, web and mobile apps and provides managed IT support, cybersecurity, cloud and Microsoft 365 for Nigerian businesses.",
  path: PATH,
});

const REASONS = [
  {
    title: "Headquartered in Lagos",
    body: "Founded in Lagos in 2024, our team works on West Africa Time, understands how Nigerian businesses operate and can be on site when you need us.",
  },
  {
    title: "One partner for all your technology",
    body: "Software, IT support, cloud, cybersecurity, Microsoft 365, data and design under one roof — no juggling five vendors.",
  },
  {
    title: "Trusted beyond Nigeria",
    body: "Serving clients in Nigeria, the United Kingdom and Canada, to international standards.",
  },
  {
    title: "Fast, accountable support",
    body: "Managed IT support with a sub-one-hour first-response target, remote monitoring and on-site capability.",
  },
];

const QUESTIONS = [
  {
    q: "What does a tech company in Lagos like Tekktopia do?",
    a: "We design and build custom software, websites and mobile apps, and we run the technology businesses depend on: IT support and helpdesk, cloud infrastructure, cybersecurity, Microsoft 365, and data analytics. We also advise on digital transformation as an IT consultancy.",
  },
  {
    q: "Do you work with small businesses and startups in Nigeria?",
    a: "Yes. We work with startups building their first product as well as established companies modernising their systems, and we scale the engagement and pricing to your stage.",
  },
  {
    q: "Can you support offices outside Lagos?",
    a: "Yes. Most IT support and all software work can be delivered remotely to any location in Nigeria, and we arrange on-site visits where they are needed.",
  },
  {
    q: "How do I get a quote?",
    a: "Send us a message on our contact page, email info@tekktopia.com or call +234 810 596 3769. We reply within one business day and the first consultation is free.",
  },
];

const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Tech Company in Lagos, Nigeria", path: PATH },
    ]),
    {
      "@type": "FAQPage",
      mainEntity: QUESTIONS.map(item => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const card =
  "rounded-2xl border border-border bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]";
const muted = "text-slate-600 dark:text-white/60";

export default function TechCompanyLagosPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(pageJsonLd) }} />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pt-36 pb-16 sm:px-6 md:pt-44">
        <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <span>Tech Company in Lagos, Nigeria</span>
        </nav>
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">
          Lagos · Nigeria
        </p>
        <h1 className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
          A technology company in Lagos, Nigeria
        </h1>
        <p className={`mt-7 max-w-3xl text-lg leading-relaxed ${muted}`}>
          Tekktopia is a Lagos-based IT and software company. We help Nigerian businesses build
          software, web and mobile apps, and we keep their technology running with managed IT
          support, cybersecurity, cloud and Microsoft 365 services.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-2xl bg-blue px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-light"
          >
            Get a free consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-2xl border border-border px-8 py-4 text-sm font-semibold transition hover:border-orange dark:border-white/15"
          >
            See all services
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
          IT and software services for businesses in Nigeria
        </h2>
        <p className={`mt-4 max-w-3xl ${muted}`}>
          Everything a growing Nigerian company needs from a technology partner, delivered by one team in Lagos.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SERVICES.map(s => (
            <Link key={s.slug} href={`/services/${s.slug}`} className={`${card} group transition hover:border-orange`}>
              <h3 className="flex items-center justify-between font-display text-lg font-bold">
                {s.name} in Lagos
                <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:rotate-45 group-hover:text-orange group-hover:opacity-100" />
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
          Why businesses choose Tekktopia as their Lagos IT partner
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {REASONS.map(r => (
            <div key={r.title} className={card}>
              <h3 className="font-display text-lg font-bold">{r.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
          Common questions
        </h2>
        <div className="mt-8 space-y-4">
          {QUESTIONS.map(item => (
            <div key={item.q} className={card}>
              <h3 className="font-display text-lg font-bold">{item.q}</h3>
              <p className={`mt-2 leading-relaxed ${muted}`}>{item.a}</p>
            </div>
          ))}
        </div>
        <p className={`mt-6 text-sm ${muted}`}>
          More answers on our <Link href="/faq" className="text-orange underline-offset-4 hover:underline">FAQ page</Link>.
        </p>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6">
        <div className={`${card} p-8 sm:p-10`}>
          <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">
            Talk to a tech company in Lagos today
          </h2>
          <ul className={`mt-6 grid gap-4 text-sm sm:grid-cols-2 ${muted}`}>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-orange" /> {BUSINESS.addressDisplay}</li>
            <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-orange" /> Mon – Fri, 9 am – 6 pm WAT</li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-orange" />
              <a href={`tel:${BUSINESS.phone}`} className="hover:text-orange">{BUSINESS.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-orange" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-orange">{BUSINESS.email}</a>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-light"
          >
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
