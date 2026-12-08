import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BUSINESS, breadcrumbJsonLd, jsonLdString, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/microsoft-partner-lagos-nigeria";

export const metadata: Metadata = pageMetadata({
  title: "Microsoft Partner in Lagos, Nigeria: Microsoft 365 & Azure",
  description:
    "Tekktopia is a Microsoft partner in Lagos, Nigeria: Microsoft 365 licensing, email migration, Teams, SharePoint, Intune and Azure for Nigerian businesses.",
  path: PATH,
  keywords: [
    "Microsoft partner Lagos",
    "Microsoft partner Nigeria",
    "Microsoft 365 partner Lagos",
    "Microsoft 365 partner Nigeria",
    "Microsoft 365 licensing Nigeria",
    "Office 365 Nigeria",
    "Microsoft Teams setup Lagos",
    "Google Workspace to Microsoft 365 migration Nigeria",
    "Azure partner Nigeria",
    "Tekktopia",
  ],
});

const WHAT_WE_DO = [
  { title: "Microsoft 365 licences", body: "The right Business or Enterprise plans for each person, set up and managed for you, with no paying for licences nobody uses." },
  { title: "Email on your own domain", body: "Exchange Online mailboxes like you@yourcompany.com, with spam and phishing protection and proper DKIM and DMARC records." },
  { title: "Moving from Gmail or another provider", body: "Migration from Google Workspace, Gmail, cPanel or on-premises Exchange, with mail, contacts and calendars brought across." },
  { title: "Teams, SharePoint and OneDrive", body: "Chat, meetings and shared files organised the way your teams work, with sensible permissions." },
  { title: "Device and identity security", body: "Intune to manage laptops and phones, and Entra ID for sign-in, multi-factor authentication and access policies." },
  { title: "Azure cloud", body: "Hosting, backup and migration on Microsoft Azure, sized and secured for your workloads." },
];

const QUESTIONS = [
  {
    q: "Is Tekktopia a Microsoft partner?",
    a: "Yes. Tekktopia is a Microsoft partner based in Lagos, Nigeria. We supply and manage Microsoft 365 and Azure for businesses across Nigeria.",
  },
  {
    q: "Can you move our company email from Gmail to Microsoft 365?",
    a: "Yes. We migrate mailboxes, contacts and calendars from Google Workspace, Gmail, cPanel hosting or on-premises Exchange to Microsoft 365, and set up your domain so email keeps flowing during the switch.",
  },
  {
    q: "Do you support businesses outside Lagos?",
    a: "Yes. Microsoft 365 setup and support is delivered remotely anywhere in Nigeria, with on-site visits in Lagos when needed.",
  },
  {
    q: "How do we get started?",
    a: `Tell us how many staff you have and what you use today. Email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}, and we will recommend the right plan and a migration date.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Microsoft Partner in Lagos, Nigeria", path: PATH },
    ]),
    {
      "@type": "Service",
      name: "Microsoft 365 and Azure services",
      serviceType: "Microsoft 365 licensing, migration and management",
      url: `${SITE_URL}${PATH}`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    },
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

const muted = "text-slate-600 dark:text-white/65";
const card = "rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]";

export default function MicrosoftPartnerPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <section className="mx-auto max-w-5xl px-4 pt-36 pb-14 sm:px-6 md:pt-44">
        <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${muted}`}>
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <span>Microsoft Partner</span>
        </nav>
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Microsoft partner in Lagos, Nigeria
        </h1>
        <p className={`mt-6 max-w-3xl text-lg leading-relaxed ${muted}`}>
          Tekktopia is a Microsoft partner. We set up, migrate and manage Microsoft 365 and Azure for businesses
          in Lagos and across Nigeria, so your email, files, meetings and devices just work and stay secure.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1E293B] dark:bg-white dark:text-[#0F172A]">
            Talk to us about Microsoft 365 <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services/m365" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-7 py-3.5 text-sm font-semibold hover:border-orange hover:text-orange dark:border-white/20">
            Microsoft 365 service details
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight">What we do with Microsoft</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {WHAT_WE_DO.map(item => (
            <div key={item.title} className={card}>
              <h3 className="flex items-center gap-2 font-semibold">
                <Check className="h-4 w-4 shrink-0 text-orange" /> {item.title}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight">Why work with Tekktopia</h2>
        <ul className={`mt-6 space-y-3 leading-relaxed ${muted}`}>
          <li>A Lagos company, registered with the CAC (RC {BUSINESS.rcNumber}), working on West Africa Time.</li>
          <li>One team for Microsoft 365, IT support, cybersecurity and custom software, so nothing falls between suppliers.</li>
          <li>Support remotely anywhere in Nigeria, and on site in Lagos.</li>
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-12 pb-28 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight">Common questions</h2>
        <div className="mt-6 space-y-4">
          {QUESTIONS.map(item => (
            <div key={item.q} className={card}>
              <h3 className="font-semibold">{item.q}</h3>
              <p className={`mt-2 leading-relaxed ${muted}`}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
