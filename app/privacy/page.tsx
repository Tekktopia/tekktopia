import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PrivacyPage from "@/components/legal/PrivacyPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Tekktopia collects, uses and protects your personal data.",
  path: "/privacy",
  keywords: [],
});

export default function Page() {
  return <PrivacyPage />;
}
