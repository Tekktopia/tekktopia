import type { Metadata } from "next";
import { pageMetadata, jsonLdString } from "@/lib/seo";
import { FAQ_ITEMS } from "@/lib/faq-data";
import FAQPage from "@/components/faq/FAQPage";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Working with a Lagos Tech Company",
  description:
    "Answers about Tekktopia's IT and software services in Lagos and across Nigeria: pricing, project timelines, IT support, Microsoft 365, cloud and data security.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.flatMap(section =>
    section.questions.map(item => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <FAQPage />
    </>
  );
}
