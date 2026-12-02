import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CookiesPage from "@/components/legal/CookiesPage";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "How Tekktopia uses cookies on this website and how you can manage them.",
  path: "/cookies",
  keywords: [],
});

export default function Page() {
  return <CookiesPage />;
}
