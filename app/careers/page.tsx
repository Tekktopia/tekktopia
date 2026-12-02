import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CareersPage from "@/components/careers/CareersPage";

export const metadata: Metadata = pageMetadata({
  title: "Careers — Tech Jobs at Tekktopia, Lagos",
  description:
    "Work with Tekktopia, a tech company in Lagos, Nigeria. We're not actively hiring right now, but we'd love to hear from you at hr@tekktopia.com.",
  path: "/careers",
});

export default function Page() {
  return <CareersPage />;
}
