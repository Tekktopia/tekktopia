import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SERVICES, { getServiceBySlug } from "@/lib/services-data";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { pageMetadata, serviceJsonLd, jsonLdString, LOCAL_KEYWORDS } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return {};
  return pageMetadata({
    title: `${svc.name} in Lagos, Nigeria`,
    description: `${svc.desc} Delivered by Tekktopia, a technology company in Lagos, Nigeria.`,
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
      <ServicePageTemplate slug={slug} />
    </>
  );
}
