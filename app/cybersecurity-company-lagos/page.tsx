import type { Metadata } from "next";
import { BUSINESS, SITE_URL, ORG_ID, breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import {
  BulletList, CardGrid, ContactCard, FaqList, LandingHero, Prose, Section, Steps, faqJsonLd, type QA,
} from "@/components/content/LandingParts";

const PATH = "/cybersecurity-company-lagos";

export const metadata: Metadata = pageMetadata({
  title: "Cybersecurity Company in Lagos: Testing, Monitoring, Compliance",
  description:
    "Tekktopia is a cybersecurity company in Lagos: penetration testing, 24/7 threat monitoring, email and Microsoft 365 security, NDPA compliance support and staff training.",
  path: PATH,
  keywords: [
    "cybersecurity company Lagos",
    "cybersecurity company in Lagos",
    "cybersecurity company Nigeria",
    "penetration testing Lagos",
    "VAPT Nigeria",
    "NDPA compliance Nigeria",
    "email security Nigeria",
    "Tekktopia",
  ],
});

const THREATS = [
  "Business email compromise: criminals pose as a director or supplier to redirect a bank transfer.",
  "Phishing for Microsoft 365 and Google passwords, followed by takeover of the account.",
  "Ransomware that encrypts shared drives and servers, and deletes every backup it can reach.",
  "Weak or reused passwords on admin accounts, VPNs and remote access tools.",
  "Websites, apps and APIs with vulnerabilities that expose customer data.",
  "Lost or stolen laptops and phones holding unencrypted company data.",
];

const SERVICES_LIST = [
  {
    title: "Penetration testing",
    body: "Black-box, white-box and grey-box tests of your networks, websites, apps and APIs, with a report your team can act on.",
  },
  {
    title: "Vulnerability management",
    body: "Continuous scanning, prioritised fixes and a patching programme based on real risk, not the length of a list.",
  },
  {
    title: "24/7 threat monitoring",
    body: "SIEM-based monitoring with real-time alerts, and an incident response team on standby when something looks wrong.",
  },
  {
    title: "Email and Microsoft 365 security",
    body: "SPF, DKIM and DMARC, Defender anti-phishing policies, multi-factor authentication and sign-in rules. See our [Microsoft 365 services](/services/m365).",
  },
  {
    title: "Compliance support",
    body: "Gap analysis and remediation roadmaps for the NDPA and NDPR, ISO 27001, SOC 2 and PCI DSS.",
  },
  {
    title: "Security awareness training",
    body: "Phishing simulations and short, practical training that turn your staff into your first line of defence.",
  },
];

const PROCESS = [
  {
    title: "Scope",
    body: "We agree what is in scope, gather information and map your attack surface before any testing begins.",
  },
  {
    title: "Assess",
    body: "Active penetration testing, vulnerability scanning and configuration reviews of the systems in scope.",
  },
  {
    title: "Report",
    body: "Findings ranked by severity with CVSS scores, explained for management and with step-by-step fixes for your technical team.",
  },
  {
    title: "Fix and re-test",
    body: "We help your team fix what we found, then test again to confirm each weakness is closed.",
  },
];

const QUESTIONS: QA[] = [
  {
    q: "What is penetration testing, and do we need it?",
    a: "A penetration test is an authorised, simulated attack on your systems to find weaknesses before criminals do. It is worth doing before launching a new app or website, after major changes, when a client or regulator asks for evidence of security, and at regular intervals for systems that hold customer data or take payments.",
  },
  {
    q: "Can you help us comply with the Nigeria Data Protection Act?",
    a: "Yes, on the technical side. We assess your systems against the NDPA and NDPR and put the controls in place: access control, multi-factor authentication, encryption, logging, backups and a breach response plan. Your lawyer or compliance adviser handles the legal side, and we work alongside them.",
  },
  {
    q: "Do you offer 24/7 security monitoring?",
    a: "Yes. Our monitoring uses a SIEM to collect and analyse security events in real time, with alerts and an incident response team on standby.",
  },
  {
    q: "We are a small business. Is cybersecurity worth it for us?",
    a: "Small businesses are targeted precisely because they tend to have fewer defences. The most effective protections, such as multi-factor authentication, DMARC, patching, tested backups and staff awareness, are affordable and we can put them in place quickly.",
  },
  {
    q: "How do we get started?",
    a: `Email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}. We will agree a scope with you and start with the checks that matter most for your business.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Cybersecurity Company in Lagos", path: PATH },
    ]),
    {
      "@type": "Service",
      name: "Cybersecurity services in Lagos",
      serviceType: "Cybersecurity",
      url: `${SITE_URL}${PATH}`,
      provider: { "@id": ORG_ID },
      areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    },
    faqJsonLd(QUESTIONS),
  ],
};

export default function CybersecurityLagosPage() {
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <LandingHero
        crumb="Cybersecurity Company in Lagos"
        eyebrow="Cybersecurity · Lagos"
        title="Cybersecurity company in Lagos"
        intro="Tekktopia helps businesses in Lagos and across Nigeria find and fix security weaknesses before attackers do. We test your systems, harden email and Microsoft 365, monitor for threats around the clock and help you meet data protection and security standards."
        primary={{ label: "Request a security assessment", href: "/contact" }}
        secondary={{ label: "Cybersecurity service details", href: "/services/cybersecurity" }}
      />

      <Section title="The threats Nigerian businesses face most">
        <BulletList items={THREATS} />
        <Prose
          paragraphs={[
            "Most of these are stopped by the basics, done consistently. Our job is to find out which basics are missing in your business and fix them in order of risk, rather than selling you tools you do not need.",
          ]}
        />
      </Section>

      <Section title="Our cybersecurity services">
        <CardGrid items={SERVICES_LIST} />
      </Section>

      <Section
        title="How a security engagement works"
        intro="Whether it is a single penetration test or ongoing protection, the work follows the same clear steps."
      >
        <Steps items={PROCESS} />
      </Section>

      <Section title="Data protection in Nigeria">
        <Prose
          paragraphs={[
            "The Nigeria Data Protection Act 2023 requires organisations to keep personal data secure, and to notify the Nigeria Data Protection Commission of qualifying breaches within 72 hours. Security controls such as multi-factor authentication, encryption, access control, logging and tested backups are a large part of meeting that duty.",
            "We carry out gap assessments and put the technical controls in place, working alongside your legal adviser. Our guide to [NDPA compliance basics](/insights/ndpa-compliance-basics-nigerian-businesses) explains what the Act means for your IT in plain language.",
          ]}
        />
      </Section>

      <Section title="Where to start">
        <Prose
          paragraphs={[
            "If you are not sure where you stand, these five steps give the biggest improvement for the effort. We can check each one for you.",
          ]}
        />
        <BulletList
          items={[
            "Turn on multi-factor authentication for every email and cloud account, starting with administrators and finance.",
            "Publish SPF, DKIM and DMARC records so criminals cannot send email as your domain. Our [email security guide](/insights/email-security-phishing-spoofing-nigeria) explains how.",
            "Patch operating systems, software and network equipment on a regular schedule.",
            "Keep backups that ransomware cannot reach, and test that they restore.",
            "Train staff to spot phishing, and require a phone call to confirm any change of bank details.",
          ]}
        />
        <Prose
          paragraphs={[
            "Security works best alongside well-run day-to-day IT. Our [managed IT support](/services/it-support) keeps patching, monitoring and backups on track between security reviews.",
          ]}
        />
      </Section>

      <FaqList items={QUESTIONS} />

      <ContactCard title="Talk to a cybersecurity company in Lagos" />
    </div>
  );
}
