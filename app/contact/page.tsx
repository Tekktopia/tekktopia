import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — IT Company in Lagos, Nigeria",
  description:
    "Talk to Tekktopia, a technology company in Lagos, Nigeria. Call +234 810 596 3769 or email info@tekktopia.com about software, IT support, cloud or cybersecurity. We reply within 24 hours.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
