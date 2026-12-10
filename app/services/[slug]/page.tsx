import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SERVICES, { getServiceBySlug } from "@/lib/services-data";
import ServicePageTemplate, { type RelatedLink } from "@/components/services/ServicePageTemplate";
import { insightsForService } from "@/lib/insights";
import { pageMetadata, serviceJsonLd, jsonLdString, LOCAL_KEYWORDS } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Lagos landing pages that match a service. */
const LAGOS_PAGES: Record<string, { label: string; href: string }> = {
  "it-support":             { label: "IT support company in Lagos", href: "/it-support-company-lagos" },
  "software-development":   { label: "Software development company in Lagos", href: "/software-development-company-lagos" },
  "mobile-web-development": { label: "Software development company in Lagos", href: "/software-development-company-lagos" },
  "cybersecurity":          { label: "Cybersecurity company in Lagos", href: "/cybersecurity-company-lagos" },
  "m365":                   { label: "Microsoft partner in Lagos, Nigeria", href: "/microsoft-partner-lagos-nigeria" },
};

function relatedLinks(slug: string): RelatedLink[] {
  const links: RelatedLink[] = [];
  const lagos = LAGOS_PAGES[slug];
  if (lagos) links.push({ ...lagos, kind: "Lagos" });
  for (const a of insightsForService(slug)) {
    links.push({ label: a.title, href: `/insights/${a.slug}`, kind: "Guide" });
  }
  return links;
}

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return {};
  return pageMetadata({
    title: `${svc.name} in Lagos, Nigeria`,
    description: `${svc.desc} From Tekktopia in Lagos, Nigeria.`,
    path: `/services/${svc.slug}`,
    keywords: [
      `${svc.name} Lagos`,
      `${svc.name} Nigeria`,
      `${svc.name} company in Lagos`,
      ...svc.tags,
      ...LOCAL_KEYWORDS,
    ],
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(serviceJsonLd(svc.slug, svc.name, `${svc.desc} ${svc.overview}`)) }}
      />
      <ServicePageTemplate slug={slug} related={relatedLinks(slug)} />
    </>
  );
}
