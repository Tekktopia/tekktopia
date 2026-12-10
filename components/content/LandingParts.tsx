import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/seo";
import { card, Linked, muted } from "@/components/content/RichText";

/** Shared building blocks for the "service in Lagos" landing pages. */

export type QA = { q: string; a: string };

export function faqJsonLd(items: QA[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(item => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
    })),
  };
}

export function LandingHero({
  crumb, eyebrow, title, intro, primary, secondary,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  intro: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-36 pb-14 sm:px-6 md:pt-44">
      <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
        <Link href="/" className="hover:text-orange">Home</Link>
        <span className="mx-2">/</span>
        <span>{crumb}</span>
      </nav>
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-orange">{eyebrow}</p>
      <h1 className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">{title}</h1>
      <p className={`mt-7 max-w-3xl text-lg leading-relaxed ${muted}`}>{intro}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href={primary.href}
          className="inline-flex items-center gap-2 rounded-2xl bg-blue px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-light"
        >
          {primary.label} <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href={secondary.href}
          className="inline-flex items-center gap-2 rounded-2xl border border-border px-8 py-4 text-sm font-semibold transition hover:border-orange dark:border-white/15"
        >
          {secondary.label}
        </Link>
      </div>
    </section>
  );
}

export function Section({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className={`mt-4 max-w-3xl leading-relaxed ${muted}`}><Linked text={intro} /></p>}
      {children}
    </section>
  );
}

export function CardGrid({ items }: { items: { title: string; body: string; href?: string }[] }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {items.map(item =>
        item.href ? (
          <Link key={item.title} href={item.href} className={`${card} group transition hover:border-orange`}>
            <h3 className="flex items-center justify-between gap-3 font-display text-lg font-bold">
              {item.title}
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:rotate-45 group-hover:text-orange group-hover:opacity-100" />
            </h3>
            <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{item.body}</p>
          </Link>
        ) : (
          <div key={item.title} className={card}>
            <h3 className="font-display text-lg font-bold">{item.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${muted}`}><Linked text={item.body} /></p>
          </div>
        ),
      )}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="mt-10 grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.title} className={card}>
          <span className="font-mono text-xs tracking-[0.18em] text-orange">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 font-display text-lg font-bold">{item.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={`mt-6 list-disc space-y-3 pl-5 leading-[1.75] marker:text-orange ${muted}`}>
      {items.map(item => (
        <li key={item} className="pl-1"><Linked text={item} /></li>
      ))}
    </ul>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-3xl">
      {paragraphs.map(p => (
        <p key={p} className={`mt-5 leading-[1.8] ${muted}`}><Linked text={p} /></p>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: QA[] }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">Common questions</h2>
      <div className="mt-8 space-y-4">
        {items.map(item => (
          <div key={item.q} className={card}>
            <h3 className="font-display text-lg font-bold">{item.q}</h3>
            <p className={`mt-2 leading-relaxed ${muted}`}><Linked text={item.a} /></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactCard({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6">
      <div className={`${card} p-8 sm:p-10`}>
        <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
        <ul className={`mt-6 grid gap-4 text-sm sm:grid-cols-2 ${muted}`}>
          <li className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-orange" /> {BUSINESS.addressDisplay}</li>
          <li className="flex items-center gap-3"><Clock className="h-4 w-4 shrink-0 text-orange" /> Monday to Friday, 9 am to 6 pm WAT</li>
          <li className="flex items-center gap-3">
            <Phone className="h-4 w-4 shrink-0 text-orange" />
            <a href={`tel:${BUSINESS.phone}`} className="hover:text-orange">{BUSINESS.phoneDisplay}</a>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="h-4 w-4 shrink-0 text-orange" />
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-orange">{BUSINESS.email}</a>
          </li>
        </ul>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-light"
        >
          Get a free consultation <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
