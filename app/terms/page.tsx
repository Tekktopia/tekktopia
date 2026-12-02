import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TermsPage from "@/components/legal/TermsPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "The terms and conditions that govern your use of the Tekktopia website and services.",
  path: "/terms",
  keywords: [],
});

export default function Page() {
  return <TermsPage />;
}
