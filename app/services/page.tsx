import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = pageMetadata({
  title: "IT & Software Services in Lagos, Nigeria",
  description:
    "Software development, IT support, cybersecurity, cloud, Microsoft 365, data analytics and IT consultancy from Tekktopia, a tech company in Lagos.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
