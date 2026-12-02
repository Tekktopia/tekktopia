import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = pageMetadata({
  title: "IT & Software Services in Lagos, Nigeria",
  description:
    "Software development, IT support, cybersecurity, cloud computing, Microsoft 365, data analytics, product design and IT consultancy from Tekktopia, a tech company in Lagos, Nigeria.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
