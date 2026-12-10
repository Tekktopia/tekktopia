import type { Metadata } from "next";
import { BUSINESS, SITE_URL, ORG_ID, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import {
  BulletList, CardGrid, ContactCard, FaqList, LandingHero, Prose, Section, Steps, faqJsonLd, type QA,
} from "@/components/content/LandingParts";

const PATH = "/it-support-company-lagos";

export const metadata: Metadata = pageMetadata({
  title: "IT Support Company in Lagos: Managed IT and Helpdesk",
  description:
    "Managed IT support in Lagos from Tekktopia: a 24/7 helpdesk with an under-one-hour first-response target, remote monitoring, patching and on-site engineers.",
  path: PATH,
  keywords: [
    "IT support company Lagos",
    "IT support company in Lagos",
    "managed IT services Lagos",
    "managed IT services Nigeria",
    "IT helpdesk Lagos",
    "outsourced IT support Nigeria",
    "IT company in Lagos",
    "Tekktopia",
  ],
});

const COVERS = [
  {
    title: "24/7 helpdesk",
    body: "Reach us by phone, email or chat at any hour. Our first-response target is under 60 minutes, and a person, not an autoresponder, picks up your request.",
  },
  {
    title: "Remote monitoring",
    body: "Monitoring on your servers, network and laptops warns us about failing disks, full storage, offline devices and missed updates, often before anyone in the office notices.",
  },
  {
    title: "On-site engineers",
    body: "When a problem needs hands, our field engineers come to your office in Lagos. We also support sites in other major Nigerian cities.",
  },
  {
    title: "Patch management",
    body: "Operating system and software updates applied on a schedule, so known security holes are closed without disrupting the working day.",
  },
  {
    title: "Asset and licence records",
    body: "A full inventory of every device, licence and piece of network equipment, so you always know what you have, who has it and what it costs.",
  },
  {
    title: "Monthly reporting",
    body: "A report every month on requests, response times and system health, with recommendations in plain language and no surprises.",
  },
];

const LAGOS = [
  "Traffic. Most problems are solved remotely in minutes, so you are not waiting for an engineer to get across the city. Visits are kept for the jobs that genuinely need someone on site.",
  "Power. We check that servers and network equipment sit on UPS units that shut them down cleanly, because outages and generator changeovers are behind many hardware faults and corrupted files.",
  "Internet. We can set up a second connection from a different provider that takes over automatically, so a fibre cut does not stop email, calls and card payments.",
  "Hybrid teams. Many teams split their week between the office and home. We secure and support company laptops wherever they are, using Microsoft Intune and remote support tools.",
];

const ONBOARDING = [
  {
    title: "Onboarding",
    body: "We document your environment, record admin access securely, install monitoring and brief the team on how your business works.",
  },
  {
    title: "Stabilise",
    body: "We clear outstanding issues, apply missing patches, check that backups actually restore and fix anything urgent first.",
  },
  {
    title: "Monitor",
    body: "Round-the-clock monitoring goes live with alerts and escalation, and your staff get one number and one email address for help.",
  },
  {
    title: "Review",
    body: "Monthly service reviews track response times and system health, and set out improvements in order of value to your business.",
  },
];

const QUESTIONS: QA[] = [
  {
    q: "How quickly do you respond to IT support requests?",
    a: "Our helpdesk is available 24/7 and our first-response target is under 60 minutes. Problems that stop people working are prioritised, and an engineer visits your office in Lagos when an issue cannot be fixed remotely.",
  },
  {
    q: "Do you only support businesses in Lagos?",
    a: "No. We support businesses remotely anywhere in Nigeria, and our field engineers handle on-site work in Lagos and other major Nigerian cities.",
  },
  {
    q: "How is managed IT support priced?",
    a: "Usually as a monthly fee based on the number of users and devices, the hours of cover you need and the on-site time included. Projects such as office moves or migrations are quoted separately. We give you an itemised quote after a free assessment. Our guide to [IT support costs in Lagos](/insights/it-support-cost-small-business-lagos) explains what drives the price.",
  },
  {
    q: "Can you work alongside our own IT staff?",
    a: "Yes. We can cover evenings and weekends, take routine helpdesk requests, or bring specialist help with Microsoft 365, security or cloud, while your team looks after day-to-day work.",
  },
  {
    q: "How do we get started?",
    a: `Call ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}. We will arrange a free assessment of your current setup and recommend the right level of support.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "IT Support Company in Lagos", path: PATH },
    ]),
    {
      "@type": "Service",
      name: "Managed IT support and helpdesk in Lagos",
      serviceType: "Managed IT support",
      url: `${SITE_URL}${PATH}`,
      provider: { "@id": ORG_ID },
      areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    },
    faqJsonLd(QUESTIONS),
  ],
};

export default function ItSupportLagosPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <LandingHero
        crumb="IT Support Company in Lagos"
        eyebrow="Managed IT · Lagos"
        title="IT support company in Lagos"
        intro="Tekktopia provides managed IT support and helpdesk services to businesses in Lagos. We look after your laptops, network, email, Microsoft 365 and servers, fix problems quickly and work to stop them happening in the first place, so your team can get on with their jobs."
        primary={{ label: "Book a free IT assessment", href: "/contact" }}
        secondary={{ label: "IT support service details", href: "/services/it-support" }}
      />

      <Section
        title="What our managed IT support covers"
        intro="One monthly agreement for the day-to-day running of your technology, with a team that knows your setup."
      >
        <CardGrid items={COVERS} />
      </Section>

      <Section title="Support built for how Lagos works">
        <Prose paragraphs={["Running IT in Lagos has its own challenges. We plan for them rather than treating them as surprises."]} />
        <BulletList items={LAGOS} />
      </Section>

      <Section
        title="How we take on a new client"
        intro="Taking over IT support should be calm and orderly. This is how the first weeks go."
      >
        <Steps items={ONBOARDING} />
      </Section>

      <Section title="Who we support">
        <Prose
          paragraphs={[
            "Our managed IT support suits small and medium-sized businesses without an in-house IT team, and companies with one or two IT staff who need cover for evenings and weekends, extra hands during busy periods or specialist skills.",
            "Because the same team also handles [Microsoft 365](/services/m365), [cybersecurity](/services/cybersecurity) and [cloud computing](/services/cloud-computing), you deal with one partner instead of several suppliers pointing at each other when something goes wrong. If you are moving email or setting up Microsoft 365 for the first time, see our [Microsoft 365 setup checklist](/insights/microsoft-365-setup-checklist-nigerian-smes).",
            "We are a Lagos company, registered with the CAC (RC 7466800) and working on West Africa Time, so the people answering your call understand how businesses here operate.",
          ]}
        />
      </Section>

      <Section title="What good IT support should give you">
        <BulletList
          items={[
            "A single place to ask for help, and a clear target for how quickly someone responds.",
            "Systems that are patched, monitored and backed up without you having to ask.",
            "Admin passwords, network details and licence records documented and owned by your business.",
            "A monthly report showing what was done and what needs attention next.",
            "Honest advice on what to fix first, and what can wait.",
          ]}
        />
      </Section>

      <FaqList items={QUESTIONS} />

      <ContactCard title="Talk to an IT support company in Lagos" />
    </div>
  );
}
