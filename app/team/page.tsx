import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import OurTeamPage from "@/components/team/OurTeamPage";

export const metadata: Metadata = pageMetadata({
  title: "Our Team — Engineers & Designers in Lagos",
  description:
    "Meet the engineers, designers and strategists at Tekktopia, a technology company in Lagos, Nigeria building software and IT systems for African businesses.",
  path: "/team",
});

export default function Page() {
  return <OurTeamPage />;
}
