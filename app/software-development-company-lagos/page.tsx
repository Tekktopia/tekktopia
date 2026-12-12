import type { Metadata } from "next";
import { BUSINESS, SITE_URL, ORG_ID, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import {
  BulletList, CardGrid, ContactCard, FaqList, LandingHero, Prose, Section, Steps, faqJsonLd, type QA,
} from "@/components/content/LandingParts";

const PATH = "/software-development-company-lagos";

export const metadata: Metadata = pageMetadata({
  title: "Software Development Company in Lagos, Nigeria",
  description:
    "Tekktopia is a software development company in Lagos building custom web apps, client portals, APIs and mobile apps for Nigerian businesses, with support after launch.",
  path: PATH,
  keywords: [
    "software development company Lagos",
    "software development company in Lagos",
    "software company in Nigeria",
    "custom software development Nigeria",
    "web app developers Lagos",
    "mobile app developers Nigeria",
    "MVP development Lagos",
    "Tekktopia",
  ],
});

const BUILD = [
  {
    title: "Web applications and portals",
    body: "Client portals, booking systems, dashboards and internal tools that replace spreadsheets, paper forms and long email chains.",
  },
  {
    title: "APIs and integrations",
    body: "Connect your systems to payment gateways, accounting software, SMS and WhatsApp messaging, and the tools your team already uses.",
  },
  {
    title: "Mobile apps",
    body: "Apps for iOS and Android, built to work on the phones and data connections your customers actually have. See [mobile and web development](/services/mobile-web-development).",
  },
  {
    title: "MVPs for startups",
    body: "A focused first version you can put in front of real users quickly, on foundations that will not need throwing away when you grow.",
  },
  {
    title: "Software products",
    body: "Multi-tenant platforms with sign-up, billing, roles and permissions: the same kind of software we build and run for ourselves.",
  },
  {
    title: "Maintenance and support",
    body: "Bug fixes, security updates and improvements after launch, on a retainer with agreed response times. We do not disappear after go-live.",
  },
];

const WORK = [
  {
    title: "Almond & Gavel rent tracker",
    body: "A rent tracker and client portal for a Lagos legal and property firm: automatic rent schedules, reminders, live updates, and a portal where each landlord sees only their own properties. It runs on the firm's own server.",
    href: "/projects/almond-gavel-rent-tracker",
  },
  {
    title: "Schoolivio",
    body: "Our school management software for Nigerian schools: admissions, fees, exams, results, payroll and accounts, with a parent portal and live school bus tracking.",
    href: "/products",
  },
  {
    title: "TopiaDesk",
    body: "Customer support and CRM for African teams, with one inbox for email, WhatsApp, portal and voice requests, and SLA monitoring.",
    href: "/products",
  },
  {
    title: "CribXpert",
    body: "A short-let booking platform for verified apartments and homes across Nigeria, with instant booking confirmation and secure payments.",
    href: "/products",
  },
];

const PROCESS = [
  {
    title: "Discovery",
    body: "We learn your problem, your users and your constraints before writing any code, and agree what the first release must do.",
  },
  {
    title: "Architecture",
    body: "System design, technology choices and a roadmap the whole team can work to, with the reasons written down.",
  },
  {
    title: "Build and test",
    body: "Short cycles with regular demos of working software, automated tests and continuous deployment, so you see progress as it happens.",
  },
  {
    title: "Launch and support",
    body: "A production-ready launch with monitoring, then a documented handover to your team or ongoing support from us.",
  },
];

const NIGERIA = [
  "Payments through local gateways such as Paystack and Flutterwave, with care taken so a dropped connection or power cut mid-payment does not charge a customer twice.",
  "Pages and apps that stay usable on slower mobile data and older phones.",
  "Notifications by email, SMS and WhatsApp, because not every customer reads email.",
  "Personal data handled with the Nigeria Data Protection Act 2023 in mind: access control, encryption and a clear record of where data is hosted.",
  "Hosting that suits you, from cloud platforms to your own server when you want your data to stay with you.",
];

const QUESTIONS: QA[] = [
  {
    q: "How much does custom software cost in Nigeria?",
    a: "It depends on what the software must do, how many types of user it has, what it connects to and how much support you need after launch. We quote after a discovery conversation, and break larger projects into stages so you pay for working software as it is delivered.",
  },
  {
    q: "How long does it take to build an app?",
    a: "A focused MVP can be ready in as little as four weeks. Larger platforms take longer and are delivered in stages, so you can start using the most important parts early.",
  },
  {
    q: "Who owns the code you write for us?",
    a: "Ownership is agreed in writing before work starts. We are happy for the code repository, domain, hosting and app store accounts to be held in your business's name, with access for us, and we document how the system is built and deployed.",
  },
  {
    q: "Do you build mobile apps as well as web apps?",
    a: "Yes. We build web applications and cross-platform mobile apps for iOS and Android, and we design them together so they share the same back end.",
  },
  {
    q: "How do we start?",
    a: `Email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay} with a short description of the problem you want to solve. Our guide on [choosing a software development company in Lagos](/insights/how-to-choose-software-development-company-lagos) covers what to prepare.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Software Development Company in Lagos", path: PATH },
    ]),
    {
      "@type": "Service",
      name: "Custom software development in Lagos",
      serviceType: "Software development",
      url: `${SITE_URL}${PATH}`,
      provider: { "@id": ORG_ID },
      areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    },
    faqJsonLd(QUESTIONS),
  ],
};

export default function SoftwareDevelopmentLagosPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <LandingHero
        crumb="Software Development Company in Lagos"
        eyebrow="Custom software · Lagos"
        title="Software development company in Lagos"
        intro="Tekktopia designs and builds custom software for businesses in Lagos and across Nigeria: web applications, client portals, internal systems, APIs and mobile apps. We work in short cycles with regular demos, test as we go, and stay on to support what we build."
        primary={{ label: "Discuss your project", href: "/contact" }}
        secondary={{ label: "Software development details", href: "/services/software-development" }}
      />

      <Section title="What we build">
        <CardGrid items={BUILD} />
      </Section>

      <Section
        title="Software we have built"
        intro="We would rather show you than tell you. Here is work for a client in Lagos, and products we build and run ourselves."
      >
        <CardGrid items={WORK} />
      </Section>

      <Section title="How we work">
        <Steps items={PROCESS} />
      </Section>

      <Section title="Built for Nigerian conditions">
        <Prose
          paragraphs={[
            "Software that works in a demo can still fail in the real world. When we build for Nigerian businesses and their customers, we plan for local conditions from the start.",
          ]}
        />
        <BulletList items={NIGERIA} />
      </Section>

      <Section title="Technology we use">
        <Prose
          paragraphs={[
            "We choose established, well-supported tools so your software is easy to maintain and easy to hire for: React, Next.js and TypeScript on the front end; Node.js and Python on the server; PostgreSQL for data; Docker and GitHub Actions for deployment; and React Native or Flutter for mobile apps.",
            "Before we build, our [product design](/services/product-design) team can research your users and prototype the screens, so the expensive decisions are tested on paper first. Once the software is live, we can run its [cloud hosting](/services/cloud-computing) and [security](/services/cybersecurity) too.",
          ]}
        />
      </Section>

      <FaqList items={QUESTIONS} />

      <ContactCard title="Talk to a software development company in Lagos" />
    </div>
  );
}
